import { NextRequest, NextResponse } from 'next/server'
import { createServerClient } from '@supabase/ssr'
import { createHmac, timingSafeEqual } from 'crypto'
import { getPlanFromPaddlePriceId } from '@/lib/paddle'

interface PaddleEvent {
  event_id?: string
  event_type: string
  occurred_at?: string
  data: Record<string, unknown>
}

interface PaddleItem {
  price?: { id?: string }
  price_id?: string
}

type BillingStatus = 'active' | 'trialing' | 'past_due' | 'paused' | 'canceled' | 'unknown'

function billingStatusFromEvent(eventType: string, status: unknown): BillingStatus | null {
  if (typeof status === 'string' && ['active', 'trialing', 'past_due', 'paused', 'canceled'].includes(status)) {
    return status as BillingStatus
  }

  if (eventType === 'subscription.canceled') return 'canceled'
  if (eventType === 'subscription.past_due') return 'past_due'
  if (eventType === 'subscription.paused') return 'paused'
  if (eventType === 'subscription.activated') return 'active'
  return null
}

function safeEqual(left: string, right: string): boolean {
  const leftBuffer = Buffer.from(left)
  const rightBuffer = Buffer.from(right)
  return leftBuffer.length === rightBuffer.length && timingSafeEqual(leftBuffer, rightBuffer)
}

function verifyPaddleSignature(rawBody: string, signature: string | null, secret: string): boolean {
  if (!signature || !secret) return false

  const parts: Record<string, string> = {}
  for (const part of signature.split(';')) {
    const [key, val] = part.split('=')
    if (key && val) parts[key] = val
  }

  const ts = parts.ts
  const h1 = parts.h1
  if (!ts || !h1 || !/^\d+$/.test(ts)) return false
  if (Math.abs(Date.now() / 1000 - Number(ts)) > 300) return false

  const computed = createHmac('sha256', secret).update(`${ts}:${rawBody}`).digest('hex')
  return safeEqual(computed, h1)
}

function companyTokenIsValid(companyId: string, token: string | undefined, secret: string): boolean {
  if (!token) return false
  const expected = createHmac('sha256', secret).update(companyId).digest('hex')
  return safeEqual(expected, token)
}

function planFromEvent(data: Record<string, unknown>) {
  const items = Array.isArray(data.items) ? data.items as PaddleItem[] : []
  for (const item of items) {
    const plan = getPlanFromPaddlePriceId(item.price?.id || item.price_id)
    if (plan) return plan
  }
  return null
}

export async function POST(request: NextRequest) {
  const body = await request.text()
  const signature = request.headers.get('paddle-signature')
  const webhookSecret = process.env.PADDLE_WEBHOOK_SECRET

  if (!webhookSecret) return NextResponse.json({ error: 'Webhook secret not configured' }, { status: 500 })
  if (!verifyPaddleSignature(body, signature, webhookSecret)) {
    return NextResponse.json({ error: 'Invalid signature' }, { status: 401 })
  }

  let event: PaddleEvent
  try {
    event = JSON.parse(body)
  } catch {
    return NextResponse.json({ error: 'Invalid JSON' }, { status: 400 })
  }

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!,
    { cookies: { getAll: () => [], setAll: () => {} } }
  )

  if (event.event_id) {
    // Dedupe is best-effort only. A failed dedupe lookup must NEVER block
    // plan activation: on 2026-11-02/03 every Paddle webhook for Katie
    // Carney / Yaboo Fence Co. failed here with HTTP 500
    // "Database lookup failed", so 5 paid Pro subscriptions never
    // activated the customer's plan. If the lookup fails, log it and
    // continue; the plan update below is idempotent, so a later retry
    // re-applying the same event is harmless.
    const { data: processedEvent, error: lookupError } = await supabase
      .from('paddle_webhook_events')
      .select('event_id')
      .eq('event_id', event.event_id)
      .maybeSingle()
    if (processedEvent) return NextResponse.json({ received: true, duplicate: true })
    if (lookupError) {
      console.error(`Paddle dedupe lookup failed for event ${event.event_id}:`, lookupError.code, lookupError.message)
    }
  }

  const data = event.data
  const customData = data.custom_data as Record<string, string> | null
  const subscriptionId = (data.subscription_id || data.id) as string | undefined
  const customerId = data.customer_id as string | undefined
  let companyId: string | null = null

  if (subscriptionId || customerId) {
    const filters = [
      subscriptionId?.startsWith('sub_') ? `paddle_subscription_id.eq.${subscriptionId}` : null,
      customerId?.startsWith('ctm_') ? `paddle_customer_id.eq.${customerId}` : null,
    ].filter(Boolean).join(',')
    if (filters) {
      const { data: existingCompany } = await supabase
        .from('companies')
        .select('id')
        .or(filters)
        .maybeSingle()
      companyId = existingCompany?.id || null
    }
  }

  if (!companyId && customData?.company_id && companyTokenIsValid(customData.company_id, customData.company_token, webhookSecret)) {
    companyId = customData.company_id
  }

  const subscriptionEvents = [
    'subscription.created', 'subscription.updated', 'subscription.activated',
    'subscription.trialing', 'subscription.past_due', 'subscription.paused',
    'subscription.canceled', 'transaction.completed',
  ]
  if (subscriptionEvents.includes(event.event_type) && !companyId) {
    console.error(`Paddle event ${event.event_id || event.event_type} has no verified company association`)
    return NextResponse.json({ error: 'Invalid company metadata' }, { status: 400 })
  }

  const billingStatus = billingStatusFromEvent(event.event_type, data.status)

  // Guard against duplicate subscriptions: Paddle matches a company by
  // customer_id as well as subscription_id, so a canceled / past_due /
  // paused event for a DUPLICATE subscription would otherwise downgrade
  // or overwrite the company's real (kept) subscription. Only apply a
  // downgrade/status change when the event is for the stored subscription
  // (or when no subscription is stored yet).
  let storedSubscriptionId: string | null = null
  if (companyId) {
    const { data: storedCompany } = await supabase
      .from('companies')
      .select('paddle_subscription_id')
      .eq('id', companyId)
      .maybeSingle()
    storedSubscriptionId = (storedCompany?.paddle_subscription_id as string | null) || null
  }
  const isDuplicateSubscriptionEvent =
    !!subscriptionId && !!storedSubscriptionId && subscriptionId !== storedSubscriptionId

  if (billingStatus === 'canceled') {
    if (isDuplicateSubscriptionEvent) {
      console.error(`Ignoring canceled event for duplicate subscription ${subscriptionId} (stored: ${storedSubscriptionId})`)
    } else {
      const { error } = await supabase
        .from('companies')
        .update({
          plan_tier: 'trial',
          paddle_subscription_id: null,
          billing_status: 'canceled',
          billing_status_updated_at: event.occurred_at || new Date().toISOString(),
        })
        .eq('id', companyId!)
      if (error) return NextResponse.json({ error: 'Database update failed' }, { status: 500 })
    }
  } else if (billingStatus === 'past_due' || billingStatus === 'paused') {
    if (isDuplicateSubscriptionEvent) {
      console.error(`Ignoring ${billingStatus} event for duplicate subscription ${subscriptionId} (stored: ${storedSubscriptionId})`)
    } else {
      const { error } = await supabase
        .from('companies')
        .update({
          paddle_customer_id: customerId || null,
          paddle_subscription_id: subscriptionId || null,
          billing_status: billingStatus,
          billing_status_updated_at: event.occurred_at || new Date().toISOString(),
        })
        .eq('id', companyId!)
      if (error) return NextResponse.json({ error: 'Database update failed' }, { status: 500 })
    }
  } else if (event.event_type === 'subscription.created' || event.event_type === 'subscription.updated' || event.event_type === 'subscription.activated' || event.event_type === 'subscription.trialing' || event.event_type === 'transaction.completed') {
    const status = data.status as string | undefined
    if (event.event_type === 'transaction.completed' || status === 'active' || status === 'trialing') {
      const plan = planFromEvent(data)
      if (!plan) {
        console.error(`Paddle event ${event.event_id || event.event_type} contains no configured price`)
        return NextResponse.json({ error: 'Unknown Paddle price' }, { status: 400 })
      }

      const { error } = await supabase
        .from('companies')
        .update({
          paddle_customer_id: customerId || null,
          paddle_subscription_id: subscriptionId || null,
          plan_tier: plan,
          billing_status: billingStatus || 'active',
          billing_status_updated_at: event.occurred_at || new Date().toISOString(),
        })
        .eq('id', companyId!)
      if (error) return NextResponse.json({ error: 'Database update failed' }, { status: 500 })
    }
  } else if (event.event_type === 'transaction.payment_failed') {
    console.error(`Paddle payment failed for transaction ${String(data.id || 'unknown')}`)
  }

  if (event.event_id) {
    // Recording the event is also best-effort: the plan update above
    // already succeeded at this point, so failing to record the event
    // must not turn a successful activation into a Paddle retry.
    const { error: eventError } = await supabase.from('paddle_webhook_events').insert({
      event_id: event.event_id,
      event_type: event.event_type,
      occurred_at: event.occurred_at || new Date().toISOString(),
    })
    if (eventError) {
      console.error('Failed to register Paddle event:', eventError.code, eventError.message)
    }
  }

  return NextResponse.json({ received: true })
}

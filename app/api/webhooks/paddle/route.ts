import { NextRequest, NextResponse } from 'next/server'
import { createServerClient } from '@supabase/ssr'
import { createHmac, timingSafeEqual } from 'crypto'

interface PaddleEvent {
  event_type: string
  data: Record<string, unknown>
}

function verifyPaddleSignature(rawBody: string, signature: string | null, secret: string): boolean {
  if (!signature || !secret) return false

  const parts: Record<string, string> = {}
  for (const part of signature.split(';')) {
    const [key, val] = part.split('=')
    if (key && val) parts[key] = val
  }

  const ts = parts['ts']
  const h1 = parts['h1']
  if (!ts || !h1) return false

  const age = Math.abs(Date.now() / 1000 - parseInt(ts, 10))
  if (age > 300) return false

  const signedPayload = `${ts}:${rawBody}`
  const computed = createHmac('sha256', secret).update(signedPayload).digest('hex')

  try {
    return timingSafeEqual(Buffer.from(computed), Buffer.from(h1))
  } catch {
    return false
  }
}

export async function POST(request: NextRequest) {
  const body = await request.text()
  const signature = request.headers.get('paddle-signature')
  const webhookSecret = process.env.PADDLE_WEBHOOK_SECRET

  if (webhookSecret && !verifyPaddleSignature(body, signature, webhookSecret)) {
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

  const data = event.data

  switch (event.event_type) {
    case 'subscription.created':
    case 'subscription.updated': {
      const customData = data.custom_data as Record<string, string> | null
      const companyId = customData?.company_id
      const planKey = customData?.plan_key || 'starter'
      const status = data.status as string

      if (companyId && (status === 'active' || status === 'trialing')) {
        await supabase
          .from('companies')
          .update({
            paddle_customer_id: data.customer_id as string,
            paddle_subscription_id: data.id as string,
            plan_tier: planKey,
          })
          .eq('id', companyId)
      }
      break
    }

    case 'subscription.canceled': {
      const customData = data.custom_data as Record<string, string> | null
      const companyId = customData?.company_id

      if (companyId) {
        await supabase
          .from('companies')
          .update({ plan_tier: 'trial', paddle_subscription_id: null })
          .eq('id', companyId)
      }
      break
    }

    case 'transaction.completed': {
      const subscriptionId = data.subscription_id as string | null
      if (subscriptionId) {
        const customData = data.custom_data as Record<string, string> | null
        const companyId = customData?.company_id
        const planKey = customData?.plan_key || 'starter'

        if (companyId) {
          await supabase
            .from('companies')
            .update({
              paddle_customer_id: data.customer_id as string,
              paddle_subscription_id: subscriptionId,
              plan_tier: planKey,
            })
            .eq('id', companyId)
        }
      }
      break
    }

    case 'transaction.payment_failed': {
      const transactionId = data.id as string
      console.error(`Paddle payment failed for transaction ${transactionId}`)
      break
    }
  }

  return NextResponse.json({ received: true })
}

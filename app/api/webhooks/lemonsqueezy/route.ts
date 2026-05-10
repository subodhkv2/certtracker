import { NextRequest, NextResponse } from 'next/server'
import { createServerClient } from '@supabase/ssr'
import crypto from 'crypto'

function verifySignature(body: string, signature: string, secret: string): boolean {
  const hmac = crypto.createHmac('sha256', secret).update(body).digest('hex')
  try {
    return crypto.timingSafeEqual(Buffer.from(hmac), Buffer.from(signature))
  } catch {
    return false
  }
}

export async function POST(request: NextRequest) {
  const body = await request.text()
  const signature = request.headers.get('x-signature')

  if (!signature || !verifySignature(body, signature, process.env.LEMONSQUEEZY_WEBHOOK_SECRET!)) {
    return NextResponse.json({ error: 'Invalid signature' }, { status: 400 })
  }

  const event = JSON.parse(body)
  const eventName = event.meta.event_name
  const customData = event.meta.custom_data

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!,
    { cookies: { getAll: () => [], setAll: () => {} } }
  )

  switch (eventName) {
    case 'subscription_created':
    case 'subscription_updated': {
      const companyId = customData?.company_id
      const planKey = customData?.plan_key || 'starter'
      const subscriptionId = String(event.data.id)
      const status = event.data.attributes.status

      if (companyId && (status === 'active' || status === 'trialing')) {
        await supabase
          .from('companies')
          .update({
            ls_customer_id: String(event.data.attributes.customer_id),
            ls_subscription_id: subscriptionId,
            plan_tier: planKey,
          })
          .eq('id', companyId)
      }
      break
    }

    case 'subscription_cancelled':
    case 'subscription_expired': {
      const companyId = customData?.company_id

      if (companyId) {
        await supabase
          .from('companies')
          .update({
            plan_tier: 'trial',
            ls_subscription_id: null,
          })
          .eq('id', companyId)
      }
      break
    }

    case 'subscription_payment_failed': {
      console.error(`Payment failed for subscription ${event.data.id}`)
      break
    }
  }

  return NextResponse.json({ received: true })
}

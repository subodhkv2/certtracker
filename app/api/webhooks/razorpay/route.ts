import { NextRequest, NextResponse } from 'next/server'
import { createServerClient } from '@supabase/ssr'
import crypto from 'crypto'

function verifySignature(body: string, signature: string, secret: string): boolean {
  const expected = crypto.createHmac('sha256', secret).update(body).digest('hex')
  return expected === signature
}

export async function POST(request: NextRequest) {
  const body = await request.text()
  const signature = request.headers.get('x-razorpay-signature')

  if (!signature || !verifySignature(body, signature, process.env.RAZORPAY_WEBHOOK_SECRET!)) {
    console.error('Webhook signature verification failed')
    return NextResponse.json({ error: 'Invalid signature' }, { status: 400 })
  }

  const event = JSON.parse(body)

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!,
    { cookies: { getAll: () => [], setAll: () => {} } }
  )

  switch (event.event) {
    case 'subscription.activated': {
      const subscription = event.payload.subscription.entity
      const companyId = subscription.notes?.company_id
      const planKey = subscription.notes?.plan_key || 'starter'

      if (companyId) {
        await supabase
          .from('companies')
          .update({
            razorpay_customer_id: subscription.customer_id || null,
            razorpay_subscription_id: subscription.id,
            plan_tier: planKey,
          })
          .eq('id', companyId)
      }
      break
    }

    case 'subscription.charged': {
      const subscription = event.payload.subscription.entity
      const companyId = subscription.notes?.company_id
      const planKey = subscription.notes?.plan_key || 'starter'

      if (companyId) {
        await supabase
          .from('companies')
          .update({ plan_tier: planKey })
          .eq('id', companyId)
          .eq('plan_tier', 'trial')
      }
      break
    }

    case 'subscription.cancelled': {
      const subscription = event.payload.subscription.entity
      const companyId = subscription.notes?.company_id

      if (companyId) {
        await supabase
          .from('companies')
          .update({
            plan_tier: 'trial',
            razorpay_subscription_id: null,
          })
          .eq('id', companyId)
      }
      break
    }

    case 'payment.failed': {
      const payment = event.payload.payment.entity
      console.error(`Payment failed for subscription ${payment.subscription_id}`)
      break
    }
  }

  return NextResponse.json({ received: true })
}

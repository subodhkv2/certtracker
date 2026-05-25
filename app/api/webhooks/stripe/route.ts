import { NextRequest, NextResponse } from 'next/server'
import { createServerClient } from '@supabase/ssr'
import { stripe } from '@/lib/stripe'
import type Stripe from 'stripe'

export async function POST(request: NextRequest) {
  const body = await request.text()
  const sig = request.headers.get('stripe-signature')

  let event: Stripe.Event
  try {
    event = stripe.webhooks.constructEvent(body, sig!, process.env.STRIPE_WEBHOOK_SECRET!)
  } catch {
    return NextResponse.json({ error: 'Invalid signature' }, { status: 400 })
  }

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!,
    { cookies: { getAll: () => [], setAll: () => {} } }
  )

  switch (event.type) {
    case 'checkout.session.completed': {
      const session = event.data.object as Stripe.Checkout.Session
      const companyId = session.metadata?.company_id
      const planKey = session.metadata?.plan_key || 'starter'

      if (companyId) {
        await supabase
          .from('companies')
          .update({
            stripe_customer_id: session.customer as string,
            stripe_subscription_id: session.subscription as string,
            plan_tier: planKey,
          })
          .eq('id', companyId)
      }
      break
    }

    case 'customer.subscription.updated': {
      const subscription = event.data.object as Stripe.Subscription
      const companyId = subscription.metadata?.company_id
      const planKey = subscription.metadata?.plan_key || 'starter'

      if (companyId && (subscription.status === 'active' || subscription.status === 'trialing')) {
        await supabase
          .from('companies')
          .update({ plan_tier: planKey })
          .eq('id', companyId)
      }
      break
    }

    case 'customer.subscription.deleted': {
      const subscription = event.data.object as Stripe.Subscription
      const companyId = subscription.metadata?.company_id

      if (companyId) {
        await supabase
          .from('companies')
          .update({ plan_tier: 'trial', stripe_subscription_id: null })
          .eq('id', companyId)
      }
      break
    }

    case 'invoice.payment_failed': {
      const invoice = event.data.object as Stripe.Invoice
      console.error(`Payment failed for invoice ${invoice.id}`)
      break
    }
  }

  return NextResponse.json({ received: true })
}

import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { stripe, PLANS, getStripePriceId, type PlanKey } from '@/lib/stripe'

export async function POST(request: NextRequest) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const { data: profile } = await supabase
    .from('profiles')
    .select('company_id, role')
    .eq('id', user.id)
    .single()

  if (!profile) {
    return NextResponse.json({ error: 'Profile not found' }, { status: 404 })
  }

  if (profile.role !== 'admin') {
    return NextResponse.json({ error: 'Only admins can manage billing' }, { status: 403 })
  }

  const { planKey, interval = 'monthly' } = await request.json() as { planKey: PlanKey; interval?: 'monthly' | 'annual' }

  if (!PLANS[planKey]) {
    return NextResponse.json({ error: 'Invalid plan' }, { status: 400 })
  }

  const priceId = getStripePriceId(planKey, interval)
  if (!priceId) {
    return NextResponse.json({ error: 'Plan not configured' }, { status: 500 })
  }

  const { data: company } = await supabase
    .from('companies')
    .select('stripe_customer_id')
    .eq('id', profile.company_id)
    .single()

  try {
    const sessionParams: Record<string, unknown> = {
      mode: 'subscription',
      line_items: [{ price: priceId, quantity: 1 }],
      success_url: `${process.env.NEXT_PUBLIC_APP_URL}/settings?billing=success`,
      cancel_url: `${process.env.NEXT_PUBLIC_APP_URL}/settings`,
      metadata: { company_id: profile.company_id, plan_key: planKey },
      subscription_data: {
        metadata: { company_id: profile.company_id, plan_key: planKey },
      },
    }

    if (company?.stripe_customer_id) {
      sessionParams.customer = company.stripe_customer_id
    } else {
      sessionParams.customer_email = user.email
    }

    const session = await stripe.checkout.sessions.create(sessionParams as Parameters<typeof stripe.checkout.sessions.create>[0])
    return NextResponse.json({ url: session.url })
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Checkout failed'
    return NextResponse.json({ error: message }, { status: 500 })
  }
}

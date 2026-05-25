import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { stripe } from '@/lib/stripe'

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

  const { data: company } = await supabase
    .from('companies')
    .select('stripe_subscription_id, stripe_customer_id')
    .eq('id', profile.company_id)
    .single()

  if (!company?.stripe_subscription_id) {
    return NextResponse.json({ error: 'No subscription found' }, { status: 404 })
  }

  const { action } = await request.json()

  if (action === 'cancel') {
    await stripe.subscriptions.update(company.stripe_subscription_id, {
      cancel_at_period_end: true,
    })
    await supabase
      .from('companies')
      .update({ plan_tier: 'trial', stripe_subscription_id: null })
      .eq('id', profile.company_id)
    return NextResponse.json({ cancelled: true })
  }

  const subscription = await stripe.subscriptions.retrieve(company.stripe_subscription_id, {
    expand: ['items'],
  })

  const periodEnd = subscription.items.data[0]?.current_period_end
  return NextResponse.json({
    status: subscription.status,
    currentPeriodEnd: periodEnd ? new Date(periodEnd * 1000).toISOString() : null,
  })
}

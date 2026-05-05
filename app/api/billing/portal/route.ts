import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { getRazorpay } from '@/lib/razorpay'

export async function POST(request: NextRequest) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const { data: profile } = await supabase
    .from('profiles')
    .select('company_id')
    .eq('id', user.id)
    .single()

  if (!profile) {
    return NextResponse.json({ error: 'Profile not found' }, { status: 404 })
  }

  const { data: company } = await supabase
    .from('companies')
    .select('razorpay_subscription_id')
    .eq('id', profile.company_id)
    .single()

  if (!company?.razorpay_subscription_id) {
    return NextResponse.json({ error: 'No subscription found' }, { status: 404 })
  }

  const { action } = await request.json()

  if (action === 'cancel') {
    await getRazorpay().subscriptions.cancel(company.razorpay_subscription_id)
    await supabase
      .from('companies')
      .update({ plan_tier: 'trial', razorpay_subscription_id: null })
      .eq('id', profile.company_id)
    return NextResponse.json({ cancelled: true })
  }

  const subscription = await getRazorpay().subscriptions.fetch(
    company.razorpay_subscription_id
  )

  return NextResponse.json({
    status: subscription.status,
    current_end: subscription.current_end,
    plan_id: subscription.plan_id,
  })
}

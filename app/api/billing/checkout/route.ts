import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { getRazorpay, PLANS, type PlanKey } from '@/lib/razorpay'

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

  const { planKey } = await request.json() as { planKey: PlanKey }

  if (!PLANS[planKey]) {
    return NextResponse.json({ error: 'Invalid plan' }, { status: 400 })
  }

  const planId = process.env[`RAZORPAY_PLAN_ID_${planKey.toUpperCase()}`]
  if (!planId) {
    return NextResponse.json({ error: 'Plan not configured' }, { status: 500 })
  }

  const subscription = await getRazorpay().subscriptions.create({
    plan_id: planId,
    total_count: 12,
    quantity: 1,
    notes: {
      company_id: profile.company_id,
      plan_key: planKey,
    },
  })

  return NextResponse.json({
    subscriptionId: subscription.id,
    keyId: process.env.RAZORPAY_KEY_ID,
    planName: PLANS[planKey].name,
    amount: PLANS[planKey].price,
  })
}

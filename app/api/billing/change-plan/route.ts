import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { PLANS, getPaddlePriceId, type PlanKey } from '@/lib/paddle'

const ORDER: PlanKey[] = ['starter', 'pro', 'business', 'fleet']

// In-app plan switching for paid customers (audit F10). Upgrades are
// prorated immediately; downgrades apply at the next billing period.
// The plan on the account itself is flipped by the Paddle webhook
// (subscription.updated) — this route never writes plan_tier directly,
// so a Paddle rejection fails closed with no money moved.
export async function POST(request: NextRequest) {
  try {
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
      return NextResponse.json({ error: 'admin_required', message: 'Only admins can manage billing.' }, { status: 403 })
    }
    const { planKey, interval = 'monthly' } = (await request.json()) as {
      planKey: PlanKey
      interval?: 'monthly' | 'annual'
    }
    if (!PLANS[planKey]) {
      return NextResponse.json({ error: 'Invalid plan' }, { status: 400 })
    }
    const { data: company } = await supabase
      .from('companies')
      .select('id, plan_tier, paddle_subscription_id')
      .eq('id', profile.company_id)
      .single()
    if (!company?.paddle_subscription_id) {
      return NextResponse.json({ error: 'No active subscription. Subscribe from the billing page first.' }, { status: 400 })
    }
    const apiKey = process.env.PADDLE_API_KEY
    if (!apiKey) {
      return NextResponse.json({ error: 'Billing is not configured' }, { status: 500 })
    }
    const subRes = await fetch(`https://api.paddle.com/subscriptions/${company.paddle_subscription_id}`, {
      headers: { Authorization: `Bearer ${apiKey}` },
    })
    if (!subRes.ok) {
      return NextResponse.json({ error: 'Could not read the current subscription.' }, { status: 502 })
    }
    const sub = (await subRes.json()) as { status?: string }
    if (sub.status !== 'active' && sub.status !== 'trialing') {
      return NextResponse.json({ error: 'Subscription is not active. Please use the billing portal instead.' }, { status: 400 })
    }
    const priceId = getPaddlePriceId(planKey, interval)
    if (!priceId) {
      return NextResponse.json({ error: 'Plan not configured' }, { status: 500 })
    }
    const currentIdx = ORDER.indexOf(company.plan_tier as PlanKey)
    const targetIdx = ORDER.indexOf(planKey)
    const proration = targetIdx > currentIdx ? 'prorated_immediately' : 'prorated_next_billing_period'
    const upRes = await fetch(`https://api.paddle.com/subscriptions/${company.paddle_subscription_id}`, {
      method: 'PATCH',
      headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        items: [{ price: { id: priceId }, quantity: 1 }],
        proration_billing_mode: proration,
      }),
    })
    if (!upRes.ok) {
      const detail = await upRes.text()
      return NextResponse.json({ error: 'Paddle rejected the plan change.', detail: detail.slice(0, 300) }, { status: 502 })
    }
    return NextResponse.json({
      ok: true,
      planKey,
      interval,
      proration,
      note: 'Paddle accepted the change. Your account plan updates once Paddle confirms it.',
    })
  } catch {
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

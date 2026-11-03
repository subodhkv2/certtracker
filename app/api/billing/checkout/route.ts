import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { PLANS, getPaddlePriceId, type PlanKey } from '@/lib/paddle'
import { createHmac } from 'crypto'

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
    return NextResponse.json({ error: 'admin_required', message: 'Only admins can manage billing. Ask your company admin to upgrade the plan.' }, { status: 403 })
  }

  const { planKey, interval = 'monthly' } = await request.json() as { planKey: PlanKey; interval?: 'monthly' | 'annual' }

  if (!PLANS[planKey]) {
    return NextResponse.json({ error: 'Invalid plan' }, { status: 400 })
  }

  const priceId = getPaddlePriceId(planKey, interval)
  if (!priceId) {
    return NextResponse.json({ error: 'Plan not configured' }, { status: 500 })
  }

  const metadataSecret = process.env.PADDLE_WEBHOOK_SECRET
  if (!metadataSecret) {
    return NextResponse.json({ error: 'Billing is not configured' }, { status: 500 })
  }
  const companyToken = createHmac('sha256', metadataSecret)
    .update(profile.company_id)
    .digest('hex')

  return NextResponse.json({
    priceId,
    companyId: profile.company_id,
    email: user.email,
    planKey,
    companyToken,
  })
  } catch {
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

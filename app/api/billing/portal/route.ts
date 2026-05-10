import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { initLemonSqueezy } from '@/lib/lemonsqueezy'
import { getSubscription, cancelSubscription } from '@lemonsqueezy/lemonsqueezy.js'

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
    .select('ls_subscription_id')
    .eq('id', profile.company_id)
    .single()

  if (!company?.ls_subscription_id) {
    return NextResponse.json({ error: 'No subscription found' }, { status: 404 })
  }

  initLemonSqueezy()

  const { action } = await request.json()

  if (action === 'cancel') {
    await cancelSubscription(company.ls_subscription_id)
    await supabase
      .from('companies')
      .update({ plan_tier: 'trial', ls_subscription_id: null })
      .eq('id', profile.company_id)
    return NextResponse.json({ cancelled: true })
  }

  const { data } = await getSubscription(company.ls_subscription_id)

  return NextResponse.json({
    status: data?.data.attributes.status,
    renewsAt: data?.data.attributes.renews_at,
    urls: data?.data.attributes.urls,
  })
}

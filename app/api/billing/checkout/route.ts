import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { initLemonSqueezy, PLANS, type PlanKey } from '@/lib/lemonsqueezy'
import { createCheckout } from '@lemonsqueezy/lemonsqueezy.js'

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

  const envSuffix = interval === 'annual' ? `${planKey.toUpperCase()}_ANNUAL` : planKey.toUpperCase()
  const variantId = process.env[`LEMONSQUEEZY_VARIANT_ID_${envSuffix}`]
  if (!variantId) {
    return NextResponse.json({ error: 'Plan not configured' }, { status: 500 })
  }

  initLemonSqueezy()

  const { data, error } = await createCheckout(
    process.env.LEMONSQUEEZY_STORE_ID!,
    variantId,
    {
      checkoutData: {
        email: user.email ?? undefined,
        custom: {
          company_id: profile.company_id,
          plan_key: planKey,
        },
      },
      productOptions: {
        redirectUrl: `${process.env.NEXT_PUBLIC_APP_URL}/settings?billing=success`,
      },
    }
  )

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }

  return NextResponse.json({ url: data?.data.attributes.url })
}

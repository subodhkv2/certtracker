import { NextRequest, NextResponse } from 'next/server'
import { createServerClient } from '@supabase/ssr'
import { timingSafeEqual } from 'crypto'
import { getPlanFromPaddlePriceId } from '@/lib/paddle'

// Daily safety net for the Nov 2026 Katie incident: if a Paddle webhook
// was ever delayed or lost, a paid subscription sitting on a trial-tier
// company gets fixed here within 24h — before a customer has to complain.
// Only ever upgrades trial -> paid. Never auto-downgrades: a paid company
// whose Paddle status looks off is logged for a human to check.
export async function GET(request: NextRequest) {
  const authHeader = request.headers.get('authorization')
  const cronSecret = process.env.CRON_SECRET
  if (!cronSecret || !authHeader) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }
  const expected = `Bearer ${cronSecret}`
  const isValid = authHeader.length === expected.length && timingSafeEqual(Buffer.from(authHeader), Buffer.from(expected))
  if (!isValid) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const apiKey = process.env.PADDLE_API_KEY
  if (!apiKey) {
    return NextResponse.json({ error: 'Paddle API key not configured' }, { status: 500 })
  }

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!,
    { cookies: { getAll: () => [], setAll: () => {} } }
  )

  const { data: companies, error } = await supabase
    .from('companies')
    .select('id, name, plan_tier, paddle_subscription_id')
    .not('paddle_subscription_id', 'is', null)
  if (error) {
    return NextResponse.json({ error: 'Company lookup failed' }, { status: 500 })
  }

  let checked = 0
  let fixed = 0
  const notes: string[] = []
  for (const company of companies ?? []) {
    checked += 1
    try {
      const res = await fetch(`https://api.paddle.com/subscriptions/${company.paddle_subscription_id}`, {
        headers: { Authorization: `Bearer ${apiKey}` },
      })
      if (!res.ok) {
        notes.push(`${company.name}: paddle lookup ${res.status}`)
        continue
      }
      const sub = (await res.json()) as { status?: string; items?: { price?: { id?: string } }[] }
      if (sub.status !== 'active' && sub.status !== 'trialing') {
        notes.push(`${company.name}: paddle status ${sub.status}, left alone`)
        continue
      }
      const plan = getPlanFromPaddlePriceId(sub.items?.[0]?.price?.id)
      if (!plan) {
        notes.push(`${company.name}: unknown price id, left alone`)
        continue
      }
      if (company.plan_tier === 'trial') {
        const { error: upErr } = await supabase.from('companies').update({ plan_tier: plan }).eq('id', company.id)
        if (upErr) notes.push(`${company.name}: fix failed ${upErr.message}`)
        else {
          fixed += 1
          notes.push(`${company.name}: trial -> ${plan} (reconciled)`)
        }
      } else if (company.plan_tier !== plan) {
        notes.push(`${company.name}: db ${company.plan_tier} vs paddle ${plan}, left alone`)
      }
    } catch (e) {
      notes.push(`${company.name}: ${e instanceof Error ? e.message : 'unknown error'}`)
    }
  }
  return NextResponse.json({ checked, fixed, notes: notes.slice(0, 50) })
}

import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'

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
    .select('paddle_subscription_id, paddle_customer_id')
    .eq('id', profile.company_id)
    .single()

  if (!company?.paddle_subscription_id) {
    return NextResponse.json({ error: 'No subscription found' }, { status: 404 })
  }

  let action: string
  try {
    const body = await request.json()
    action = body.action
  } catch {
    return NextResponse.json({ error: 'Invalid request body' }, { status: 400 })
  }

  if (action === 'manage') {
    if (!company.paddle_customer_id) {
      return NextResponse.json({ error: 'No billing customer found' }, { status: 404 })
    }
    try {
      const res = await fetch(
        `https://api.paddle.com/customers/${company.paddle_customer_id}/portal-sessions`,
        {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${process.env.PADDLE_API_KEY}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ subscription_ids: [company.paddle_subscription_id] }),
        }
      )
      const result = await res.json() as {
        data?: { urls?: { general?: { overview?: string } } }
        error?: { detail?: string }
      }
      if (!res.ok || !result.data?.urls?.general?.overview) {
        return NextResponse.json({ error: result.error?.detail || 'Failed to open billing portal' }, { status: 500 })
      }
      return NextResponse.json({ url: result.data.urls.general.overview })
    } catch {
      return NextResponse.json({ error: 'Failed to open billing portal' }, { status: 500 })
    }
  }

  if (action === 'cancel') {
    try {
      const res = await fetch(
        `https://api.paddle.com/subscriptions/${company.paddle_subscription_id}/cancel`,
        {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${process.env.PADDLE_API_KEY}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ effective_from: 'next_billing_period' }),
        }
      )

      if (!res.ok) {
        const err = await res.json()
        return NextResponse.json({ error: err.error?.detail || 'Failed to cancel' }, { status: 500 })
      }

      const result = await res.json() as { data?: { scheduled_change?: { effective_at?: string } } }
      return NextResponse.json({
        cancelled: true,
        effectiveAt: result.data?.scheduled_change?.effective_at || null,
      })
    } catch {
      return NextResponse.json({ error: 'Failed to cancel subscription' }, { status: 500 })
    }
  }

  return NextResponse.json({ error: 'Unknown action' }, { status: 400 })
}

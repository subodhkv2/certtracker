import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { createServerClient } from '@supabase/ssr'
import { getEffectivePlanTier } from '@/lib/owner'
import crypto from 'crypto'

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

  if (!profile || profile.role !== 'admin') {
    return NextResponse.json({ error: 'Admin access required' }, { status: 403 })
  }

  const { data: company } = await supabase
    .from('companies')
    .select('plan_tier')
    .eq('id', profile.company_id)
    .single()

  const effectiveTier = getEffectivePlanTier(company?.plan_tier || 'trial', user.email)
  if (!['pro', 'business', 'enterprise', 'fleet'].includes(effectiveTier)) {
    return NextResponse.json({ error: 'This feature requires a Pro or Business plan' }, { status: 403 })
  }

  let employeeId: string
  try {
    const body = await request.json()
    employeeId = body.employeeId
  } catch {
    return NextResponse.json({ error: 'Invalid request body' }, { status: 400 })
  }

  if (!employeeId) {
    return NextResponse.json({ error: 'Employee ID required' }, { status: 400 })
  }

  const { data: emp } = await supabase
    .from('employees')
    .select('id')
    .eq('id', employeeId)
    .eq('company_id', profile.company_id)
    .single()

  if (!emp) {
    return NextResponse.json({ error: 'Employee not found' }, { status: 404 })
  }

  const token = crypto.randomBytes(16).toString('hex')
  const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString()

  const serviceSupabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!,
    { cookies: { getAll: () => [], setAll: () => {} } }
  )

  const { error } = await serviceSupabase
    .from('upload_tokens')
    .insert({
      employee_id: employeeId,
      company_id: profile.company_id,
      token,
      expires_at: expiresAt,
    })

  if (error) {
    return NextResponse.json({ error: 'Failed to create upload token' }, { status: 500 })
  }

  const url = `${process.env.NEXT_PUBLIC_APP_URL}/upload/${token}`

  return NextResponse.json({ url, expiresAt })
}

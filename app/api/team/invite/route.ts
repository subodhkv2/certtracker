import { NextRequest, NextResponse } from 'next/server'
import { createServerClient } from '@supabase/ssr'
import { createClient } from '@/lib/supabase/server'

export async function POST(request: NextRequest) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const { data: profile } = await supabase
    .from('profiles')
    .select('company_id, role')
    .eq('id', user.id)
    .single()
  if (!profile || profile.role !== 'admin') {
    return NextResponse.json({ error: 'Only admins can invite team members' }, { status: 403 })
  }

  let email: string
  let role: 'admin' | 'viewer'
  try {
    const body = await request.json()
    email = String(body.email || '').trim().toLowerCase()
    role = body.role === 'admin' ? 'admin' : 'viewer'
  } catch {
    return NextResponse.json({ error: 'Invalid request body' }, { status: 400 })
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ error: 'Enter a valid email address' }, { status: 400 })
  }

  const service = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!,
    { cookies: { getAll: () => [], setAll: () => {} } }
  )

  const { data: existingProfile } = await service
    .from('profiles')
    .select('id')
    .ilike('email', email)
    .maybeSingle()
  if (existingProfile) return NextResponse.json({ error: 'This email already has an account' }, { status: 409 })

  const { error: pendingError } = await service.from('team_invitations').upsert({
    company_id: profile.company_id,
    email,
    role,
    invited_by: user.id,
  }, { onConflict: 'email' })
  if (pendingError) return NextResponse.json({ error: 'Could not create invitation' }, { status: 500 })

  const { error: inviteError } = await service.auth.admin.inviteUserByEmail(email, {
    redirectTo: `${process.env.NEXT_PUBLIC_APP_URL}/auth/callback?next=/dashboard`,
  })
  if (inviteError) {
    await service.from('team_invitations').delete().eq('email', email)
    return NextResponse.json({ error: inviteError.message }, { status: 400 })
  }

  return NextResponse.json({ invited: true })
}

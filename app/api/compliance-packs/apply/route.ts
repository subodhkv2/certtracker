import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'

// POST /api/compliance-packs/apply
// Body: { packId: string } — marks the pack as applied for the company.
// (Admin only; RLS enforces.)
//
// Defect 16 (found live 10 Nov 2026): this handler used to live in
// app/api/compliance-packs/route.ts, whose own comment already said
// "POST /api/compliance-packs/apply" — but in the Next.js App Router a
// POST in route.ts only serves POST /api/compliance-packs. The page POSTs
// to /apply, got Next.js's 404 HTML page, and res.json() threw
// "Unexpected token '<', "<!DOCTYPE "... is not valid JSON". The handler
// is moved here unchanged; the page's URL was correct all along.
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
    return NextResponse.json({ error: 'Admins only' }, { status: 403 })
  }

  const { packId } = await request.json()
  if (!packId) {
    return NextResponse.json({ error: 'packId required' }, { status: 400 })
  }

  const { data: pack } = await supabase
    .from('compliance_packs')
    .select('id')
    .eq('id', packId)
    .eq('is_active', true)
    .single()

  if (!pack) {
    return NextResponse.json({ error: 'Pack not found' }, { status: 404 })
  }

  const { error } = await supabase
    .from('company_packs')
    .upsert(
      { company_id: profile.company_id, pack_id: packId },
      { onConflict: 'company_id,pack_id' }
    )

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }

  return NextResponse.json({ ok: true })
}

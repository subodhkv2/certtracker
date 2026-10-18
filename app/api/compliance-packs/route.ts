import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'

type PackItemRow = {
  is_required: boolean
  sort_order: number
  notes: string | null
  cert_type: {
    id: string
    name: string
    description: string | null
    typical_validity_months: number | null
  } | null
}

type PackRow = {
  id: string
  industry: string
  slug: string
  name: string
  description: string | null
  items: PackItemRow[]
}

// GET /api/compliance-packs
// Returns all active packs with their items, plus the current company's
// coverage (which required cert types already have at least one valid cert)
// and which packs the company has applied.
export async function GET() {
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

  const { data: company } = await supabase
    .from('companies')
    .select('industry')
    .eq('id', profile.company_id)
    .single()

  // All active packs with items + cert type details
  const { data: packsRaw, error: packsError } = await supabase
    .from('compliance_packs')
    .select(`
      id, industry, slug, name, description,
      items:compliance_pack_items(
        is_required, sort_order, notes,
        cert_type:cert_types(id, name, description, typical_validity_months)
      )
    `)
    .eq('is_active', true)
    .order('name')

  if (packsError) {
    return NextResponse.json({ error: packsError.message }, { status: 500 })
  }

  const packs = (packsRaw || []) as unknown as PackRow[]

  // Which packs has this company applied?
  const { data: applied } = await supabase
    .from('company_packs')
    .select('pack_id, applied_at')
    .eq('company_id', profile.company_id)

  const appliedMap = new Map((applied || []).map(a => [a.pack_id, a.applied_at]))

  // Which cert types does the company already track (at least one non-expired cert)?
  const today = new Date().toISOString().split('T')[0]
  const { data: tracked } = await supabase
    .from('certifications')
    .select('cert_type_id')
    .eq('company_id', profile.company_id)
    .gte('expiry_date', today)
    .not('cert_type_id', 'is', null)

  const trackedSet = new Set((tracked || []).map(t => t.cert_type_id))

  // Attach coverage + applied state to each pack
  const result = packs.map((pack) => {
    const items = [...(pack.items || [])].sort((a, b) => a.sort_order - b.sort_order)
    const required = items.filter((i) => i.is_required)
    const requiredTracked = required.filter((i) => i.cert_type && trackedSet.has(i.cert_type.id)).length
    return {
      id: pack.id,
      industry: pack.industry,
      slug: pack.slug,
      name: pack.name,
      description: pack.description,
      isCompanyIndustry: company?.industry === pack.industry,
      appliedAt: appliedMap.get(pack.id) || null,
      coverage: {
        requiredTotal: required.length,
        requiredTracked,
        total: items.length,
      },
      items: items.map((i) => ({
        certTypeId: i.cert_type?.id,
        name: i.cert_type?.name,
        description: i.cert_type?.description,
        typicalValidityMonths: i.cert_type?.typical_validity_months,
        isRequired: i.is_required,
        notes: i.notes,
        tracked: i.cert_type ? trackedSet.has(i.cert_type.id) : false,
      })),
    }
  })

  // Company's industry pack first
  result.sort((a, b) =>
    (b.isCompanyIndustry ? 1 : 0) - (a.isCompanyIndustry ? 1 : 0)
  )

  return NextResponse.json({ packs: result })
}

// POST /api/compliance-packs/apply
// Body: { packId: string } — marks the pack as applied for the company.
// (Admin only; RLS enforces.)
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

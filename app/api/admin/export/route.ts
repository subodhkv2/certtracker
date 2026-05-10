import { NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { createServerClient } from '@supabase/ssr'

export async function POST() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  const ownerEmails = (process.env.OWNER_EMAIL || '').split(',').map(e => e.trim().toLowerCase())
  if (!user || !ownerEmails.includes(user.email?.toLowerCase() || '')) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const serviceClient = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!,
    { cookies: { getAll: () => [], setAll: () => {} } }
  )

  const [companiesRes, profilesRes, employeesRes, certsRes] = await Promise.all([
    serviceClient.from('companies').select('*'),
    serviceClient.from('profiles').select('*'),
    serviceClient.from('employees').select('id, company_id, status'),
    serviceClient.from('certifications').select('id, company_id, expiry_date'),
  ])

  const companies = companiesRes.data || []
  const profiles = profilesRes.data || []
  const employees = employeesRes.data || []
  const certs = certsRes.data || []

  const profileMap = new Map<string, { full_name: string; email: string }>()
  profiles.forEach(p => {
    if (!profileMap.has(p.company_id)) {
      profileMap.set(p.company_id, { full_name: p.full_name, email: p.email })
    }
  })

  const now = new Date()
  const thirtyDays = new Date(now.getTime() + 30 * 24 * 60 * 60 * 1000)

  const empCounts = new Map<string, number>()
  employees.forEach(e => {
    if (e.status === 'active') empCounts.set(e.company_id, (empCounts.get(e.company_id) || 0) + 1)
  })

  const certCounts = new Map<string, number>()
  const expiringCounts = new Map<string, number>()
  certs.forEach(c => {
    certCounts.set(c.company_id, (certCounts.get(c.company_id) || 0) + 1)
    const exp = new Date(c.expiry_date)
    if (exp <= thirtyDays && exp >= now) {
      expiringCounts.set(c.company_id, (expiringCounts.get(c.company_id) || 0) + 1)
    }
  })

  const header = 'Company,Owner Name,Owner Email,Industry,Plan,Trial Expires,Employees,Certifications,Expiring Soon,Signup Date'
  const rows = companies.map(c => {
    const profile = profileMap.get(c.id)
    const isTrial = c.plan_tier === 'trial'
    return [
      `"${c.name.replace(/"/g, '""')}"`,
      `"${(profile?.full_name || '').replace(/"/g, '""')}"`,
      profile?.email || '',
      c.industry,
      c.plan_tier,
      isTrial ? new Date(c.trial_ends_at).toISOString().slice(0, 10) : '',
      empCounts.get(c.id) || 0,
      certCounts.get(c.id) || 0,
      expiringCounts.get(c.id) || 0,
      new Date(c.created_at).toISOString().slice(0, 10),
    ].join(',')
  })

  const csv = [header, ...rows].join('\n')

  return new NextResponse(csv, {
    headers: {
      'Content-Type': 'text/csv',
      'Content-Disposition': `attachment; filename="certtracker-customers-${new Date().toISOString().slice(0, 10)}.csv"`,
    },
  })
}

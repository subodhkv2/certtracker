import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { getCertStatus } from '@/types'
import { getEffectivePlanTier } from '@/lib/owner'
import { fetchAllRows } from '@/lib/supabase/fetch-all'

export async function GET(request: NextRequest) {
  const supabase = await createClient()

  const { data: { user } } = await supabase.auth.getUser()
  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const { data: profile } = await supabase
    .from('profiles')
    .select('company_id')
    .eq('id', user.id)
    .single()

  if (!profile) {
    return NextResponse.json({ error: 'Profile not found' }, { status: 404 })
  }

  const { data: company } = await supabase
    .from('companies')
    .select('plan_tier')
    .eq('id', profile.company_id)
    .single()

  const effectiveTier = getEffectivePlanTier(company?.plan_tier || 'trial', user.email)
  if (!['pro', 'business', 'enterprise', 'fleet'].includes(effectiveTier)) {
    return NextResponse.json({ error: 'CSV export requires Pro plan or above' }, { status: 403 })
  }

  const { searchParams } = new URL(request.url)
  const statusFilter = searchParams.get('status') || 'all'
  const fromDate = searchParams.get('from') || ''
  const toDate = searchParams.get('to') || ''
  const locationFilter = searchParams.get('location') || ''

  const { data: certsData, error: certsError } = await fetchAllRows((from, to) => supabase
    .from('certifications')
    .select('*, employee:employees(first_name, last_name, job_title, location, email, phone, employee_code), cert_type:cert_types(name)')
    .eq('company_id', profile.company_id)
    .order('expiry_date', { ascending: true })
    .range(from, to))

  if (certsError) {
    return NextResponse.json({ error: 'Failed to fetch certifications' }, { status: 500 })
  }

  let certs = certsData || []

  if (statusFilter !== 'all') {
    certs = certs.filter(c => getCertStatus(c.expiry_date) === statusFilter)
  }
  if (fromDate) {
    certs = certs.filter(c => c.expiry_date >= fromDate)
  }
  if (toDate) {
    certs = certs.filter(c => c.expiry_date <= toDate)
  }
  if (locationFilter) {
    certs = certs.filter(c => {
      const emp = c.employee as { location: string | null } | null
      return emp?.location === locationFilter
    })
  }

  const headers = ['Employee ID', 'Employee', 'Email', 'Phone', 'Job Title', 'Location', 'Certification', 'Issue Date', 'Expiry Date', 'Status']
  const rows = certs.map(cert => {
    const employee = cert.employee as { first_name: string; last_name: string; job_title: string | null; location: string | null; email: string | null; phone: string | null; employee_code: string | null } | null
    const certType = cert.cert_type as { name: string } | null
    const status = getCertStatus(cert.expiry_date)
    return [
      employee?.employee_code || '',
      employee ? `${employee.first_name} ${employee.last_name}` : '',
      employee?.email || '',
      employee?.phone || '',
      employee?.job_title || '',
      employee?.location || '',
      certType?.name || cert.custom_name || '',
      cert.issue_date,
      cert.expiry_date,
      status === 'valid' ? 'Valid' : status === 'expiring_soon' ? 'Expiring Soon' : 'Expired',
    ]
  })

  function escapeCsv(val: string): string {
    const safe = /^[=+\-@\t\r]/.test(val) ? `'${val}` : val
    return `"${safe.replace(/"/g, '""')}"`
  }

  const csvContent = [
    headers.map(escapeCsv).join(','),
    ...rows.map(row => row.map(escapeCsv).join(',')),
  ].join('\n')

  return new NextResponse(csvContent, {
    headers: {
      'Content-Type': 'text/csv',
      'Content-Disposition': `attachment; filename="certifications-export-${new Date().toISOString().split('T')[0]}.csv"`,
    },
  })
}

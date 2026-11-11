import fs from 'fs'
import path from 'path'
import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { getCertStatus } from '@/types'
import { getEffectivePlanTier } from '@/lib/owner'
import { fetchAllRows } from '@/lib/supabase/fetch-all'
import { buildComplianceReportPdf } from '@/lib/pdf-compliance-report'

function readLogoDataUrl(name: string): string {
  const buf = fs.readFileSync(path.join(process.cwd(), 'public', name))
  return `data:image/png;base64,${buf.toString('base64')}`
}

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

  const { data: planData } = await supabase
    .from('companies')
    .select('plan_tier')
    .eq('id', profile.company_id)
    .single()

  const planTier = getEffectivePlanTier(planData?.plan_tier || 'trial', user.email)
  const isAdvanced = ['pro', 'business', 'enterprise', 'fleet'].includes(planTier)
  const isBusiness = ['business', 'enterprise', 'fleet'].includes(planTier)

  const { searchParams } = new URL(request.url)
  const statusFilter = isAdvanced ? (searchParams.get('status') || 'all') : 'all'
  const fromDate = isAdvanced ? (searchParams.get('from') || '') : ''
  const toDate = isAdvanced ? (searchParams.get('to') || '') : ''
  const locationFilter = isBusiness ? (searchParams.get('location') || '') : ''

  const [companyRes, certsRes] = await Promise.all([
    supabase.from('companies').select('name, industry').eq('id', profile.company_id).single(),
    fetchAllRows((from, to) => supabase
      .from('certifications')
      .select('*, employee:employees(first_name, last_name, job_title, location, employee_code), cert_type:cert_types(name)')
      .eq('company_id', profile.company_id)
      .order('expiry_date', { ascending: true })
      .range(from, to)),
  ])

  if (certsRes.error) {
    return NextResponse.json({ error: 'Failed to fetch certifications' }, { status: 500 })
  }

  const company = companyRes.data
  let certs = certsRes.data || []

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

  const reportTitle = statusFilter === 'expiring_soon'
    ? 'Expiring Certifications Report'
    : statusFilter === 'expired'
      ? 'Expired Certifications Report'
      : 'Compliance Report'

  let filterLine = ''
  if (statusFilter !== 'all') filterLine += `Status: ${statusFilter}  `
  if (fromDate || toDate) filterLine += `Date range: ${fromDate || '...'} to ${toDate || '...'} `
  if (locationFilter) filterLine += `Location: ${locationFilter}`

  const generatedDate = new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })

  const doc = buildComplianceReportPdf(
    {
      reportTitle,
      companyName: company?.name || 'Company',
      industry: company?.industry || 'N/A',
      generatedDate,
      filterLine: filterLine ? filterLine.trim() : null,
      certs: certs.map((cert) => {
        const employee = cert.employee as { first_name: string; last_name: string; job_title: string | null; location: string | null; employee_code: string | null } | null
        const certType = cert.cert_type as { name: string } | null
        return {
          id: employee?.employee_code || '-',
          employeeName: employee ? `${employee.first_name} ${employee.last_name}` : 'N/A',
          title: employee?.job_title || '-',
          location: employee?.location || '-',
          certification: certType?.name || cert.custom_name || 'N/A',
          issued: cert.issue_date || null,
          expires: cert.expiry_date || null,
          status: getCertStatus(cert.expiry_date),
        }
      }),
    },
    {
      logo: readLogoDataUrl('logo-pdf.png'),
      logoIcon: readLogoDataUrl('logo-icon-pdf.png'),
      logoDark: readLogoDataUrl('logo-dark-pdf.png'),
    },
  )

  const pdfBuffer = doc.output('arraybuffer')

  return new NextResponse(pdfBuffer, {
    headers: {
      'Content-Type': 'application/pdf',
      'Content-Disposition': `attachment; filename="${reportTitle.toLowerCase().replace(/\s+/g, '-')}-${new Date().toISOString().split('T')[0]}.pdf"`,
    },
  })
}

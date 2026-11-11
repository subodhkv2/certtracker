import fs from 'fs'
import path from 'path'
import { NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { getCertStatus } from '@/types'
import { getEffectivePlanTier } from '@/lib/owner'
import { fetchAllRows } from '@/lib/supabase/fetch-all'
import { buildAuditPackagePdf } from '@/lib/pdf-audit-package'

function readLogoDataUrl(name: string): string {
  const buf = fs.readFileSync(path.join(process.cwd(), 'public', name))
  return `data:image/png;base64,${buf.toString('base64')}`
}

export async function GET() {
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
  if (!isAdvanced) {
    return NextResponse.json({ error: 'Audit Defense Package requires a Pro plan or higher' }, { status: 403 })
  }

  const [companyRes, certsRes, employeesRes, sessionsRes] = await Promise.all([
    supabase.from('companies').select('name, industry').eq('id', profile.company_id).single(),
    fetchAllRows((from, to) => supabase
      .from('certifications')
      .select('*, employee:employees(first_name, last_name, job_title, location, employee_code), cert_type:cert_types(name)')
      .eq('company_id', profile.company_id)
      .order('expiry_date', { ascending: true })
      .range(from, to)),
    fetchAllRows((from, to) => supabase
      .from('employees')
      .select('id, first_name, last_name, job_title, location, employee_code, status')
      .eq('company_id', profile.company_id)
      .order('last_name', { ascending: true })
      .range(from, to)),
    fetchAllRows((from, to) => supabase
      .from('training_sessions')
      .select('id, starts_at, ends_at, location, instructor, status, course:training_courses(name)')
      .eq('company_id', profile.company_id)
      .order('starts_at', { ascending: false })
      .range(from, to)),
  ])

  if (certsRes.error) {
    return NextResponse.json({ error: 'Failed to fetch certifications' }, { status: 500 })
  }

  const company = companyRes.data
  const certs = certsRes.data || []
  const employees = employeesRes.data || []
  const sessions = sessionsRes.data || []

  const generatedAt = new Date().toLocaleString('en-US', {
    year: 'numeric', month: 'long', day: 'numeric',
    hour: 'numeric', minute: '2-digit',
  })

  const doc = buildAuditPackagePdf(
    {
      companyName: company?.name || 'Company',
      industry: company?.industry || 'N/A',
      generatedAt,
      preparedBy: user.email || 'N/A',
      employees: employees.length,
      certs: certs.map((cert) => {
        const employee = cert.employee as { first_name: string; last_name: string; job_title: string | null } | null
        const certType = cert.cert_type as { name: string } | null
        return {
          employeeName: employee ? `${employee.first_name} ${employee.last_name}` : 'N/A',
          title: employee?.job_title || '-',
          certification: certType?.name || cert.custom_name || 'N/A',
          issued: cert.issue_date || null,
          expires: cert.expiry_date || null,
          status: getCertStatus(cert.expiry_date),
        }
      }),
      sessions: sessions.map((s) => {
        const course = (Array.isArray(s.course) ? s.course[0] : s.course) as { name: string } | null
        return {
          course: course?.name || 'N/A',
          date: s.starts_at || null,
          location: s.location || '-',
          instructor: s.instructor || '-',
          status: s.status || '',
        }
      }),
    },
    {
      logo: readLogoDataUrl('logo-pdf.png'),
      logoIcon: readLogoDataUrl('logo-icon-pdf.png'),
    },
  )

  const pdfBuffer = doc.output('arraybuffer')
  const dateStr = new Date().toISOString().split('T')[0]

  return new NextResponse(pdfBuffer, {
    headers: {
      'Content-Type': 'application/pdf',
      'Content-Disposition': `attachment; filename="audit-defense-package-${dateStr}.pdf"`,
    },
  })
}

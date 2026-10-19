import { NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { getCertStatus } from '@/types'
import { getEffectivePlanTier } from '@/lib/owner'
import jsPDF from 'jspdf'
import autoTable from 'jspdf-autotable'
import { fetchAllRows } from '@/lib/supabase/fetch-all'

const NAVY: [number, number, number] = [30, 58, 122]

function addFooter(doc: jsPDF, generatedAt: string) {
  const pageCount = doc.getNumberOfPages()
  const pageWidth = doc.internal.pageSize.getWidth()
  const pageHeight = doc.internal.pageSize.getHeight()
  const footerY = pageHeight - 12
  for (let i = 1; i <= pageCount; i++) {
    doc.setPage(i)
    doc.setDrawColor(200, 200, 200)
    doc.line(14, footerY - 5, pageWidth - 14, footerY - 5)
    doc.setFillColor(...NAVY)
    doc.roundedRect(14, footerY - 3.5, 4, 4.5, 0.8, 0.8, 'F')
    doc.setFillColor(255, 255, 255)
    doc.circle(16, footerY - 1.5, 0.6, 'F')
    doc.rect(15.6, footerY - 1.5, 0.8, 1.5, 'F')
    doc.setFontSize(8)
    doc.setFont('helvetica', 'bold')
    doc.setTextColor(...NAVY)
    doc.text('CertTracker', 20, footerY)
    doc.setFont('helvetica', 'normal')
    doc.setFontSize(7)
    doc.setTextColor(120, 120, 120)
    doc.text(`Audit package generated ${generatedAt}`, 20, footerY + 3.5)
    doc.setFontSize(8)
    doc.setTextColor(150, 150, 150)
    doc.text(`Page ${i} of ${pageCount}`, pageWidth - 14, footerY, { align: 'right' })
  }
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

  const valid = certs.filter(c => getCertStatus(c.expiry_date) === 'valid')
  const expiring = certs.filter(c => getCertStatus(c.expiry_date) === 'expiring_soon')
  const expired = certs.filter(c => getCertStatus(c.expiry_date) === 'expired')
  const complianceRate = certs.length > 0 ? Math.round((valid.length / certs.length) * 100) : 100
  const completedSessions = sessions.filter(s => s.status === 'completed')

  const doc = new jsPDF()
  const pageWidth = doc.internal.pageSize.getWidth()

  // ---- Cover ----
  doc.setFillColor(...NAVY)
  doc.rect(0, 0, pageWidth, 90, 'F')
  doc.setTextColor(255, 255, 255)
  doc.setFontSize(28)
  doc.setFont('helvetica', 'bold')
  doc.text('Audit Defense Package', 14, 35)
  doc.setFontSize(14)
  doc.setFont('helvetica', 'normal')
  doc.text(company?.name || 'Company', 14, 50)
  doc.setFontSize(11)
  doc.text(`Industry: ${company?.industry || 'N/A'}`, 14, 60)
  doc.text(`Generated: ${generatedAt}`, 14, 68)
  doc.text(`Prepared by: ${user.email}`, 14, 76)

  doc.setTextColor(60, 60, 60)
  doc.setFontSize(11)
  let y = 105
  doc.setFont('helvetica', 'bold')
  doc.text('What is this package?', 14, y)
  doc.setFont('helvetica', 'normal')
  doc.setFontSize(10)
  const introLines = doc.splitTextToSize(
    'This package contains a point-in-time snapshot of your organization\u2019s certification and training compliance records. ' +
    'Present it to FMCSA, OSHA, health department, or client auditors as evidence of a controlled compliance program. ' +
    'Each page carries a generation timestamp for audit-trail integrity.',
    pageWidth - 28
  )
  doc.text(introLines, 14, y + 8)

  // ---- Section 1: Executive summary ----
  doc.addPage()
  y = 20
  doc.setFontSize(16)
  doc.setFont('helvetica', 'bold')
  doc.setTextColor(...NAVY)
  doc.text('1. Executive Compliance Summary', 14, y)
  y += 10

  autoTable(doc, {
    startY: y,
    body: [
      ['Compliance rate', `${complianceRate}%`],
      ['Total employees', `${employees.length}`],
      ['Total certifications on file', `${certs.length}`],
      ['Valid certifications', `${valid.length}`],
      ['Expiring within 90 days', `${expiring.length}`],
      ['Expired certifications', `${expired.length}`],
      ['Training sessions completed', `${completedSessions.length}`],
      ['Training sessions on record', `${sessions.length}`],
    ],
    styles: { fontSize: 10, cellPadding: 4 },
    columnStyles: { 0: { fontStyle: 'bold', cellWidth: 70 }, 1: { fontStyle: 'bold' } },
    theme: 'striped',
  })
  // @ts-expect-error jspdf-autotable adds lastAutoTable
  y = doc.lastAutoTable.finalY + 14

  // ---- Section 2: Certification register ----
  doc.setFontSize(16)
  doc.setFont('helvetica', 'bold')
  doc.setTextColor(...NAVY)
  doc.text('2. Certification Register', 14, y)
  y += 4

  autoTable(doc, {
    startY: y,
    head: [['Employee', 'Title', 'Certification', 'Issued', 'Expires', 'Status']],
    body: certs.map(cert => {
      const employee = cert.employee as { first_name: string; last_name: string; job_title: string | null } | null
      const certType = cert.cert_type as { name: string } | null
      const status = getCertStatus(cert.expiry_date)
      return [
        employee ? `${employee.first_name} ${employee.last_name}` : 'N/A',
        employee?.job_title || '-',
        certType?.name || cert.custom_name || 'N/A',
        cert.issue_date || '-',
        cert.expiry_date || '-',
        status === 'valid' ? 'VALID' : status === 'expiring_soon' ? 'EXPIRING' : 'EXPIRED',
      ]
    }),
    styles: { fontSize: 8, cellPadding: 3 },
    headStyles: { fillColor: NAVY, textColor: [255, 255, 255] },
    didParseCell: function (data) {
      if (data.section === 'body' && data.column.index === 5) {
        const val = data.cell.raw as string
        data.cell.styles.textColor = val === 'EXPIRED' ? [220, 38, 38] : val === 'EXPIRING' ? [217, 119, 6] : [22, 163, 74]
        data.cell.styles.fontStyle = 'bold'
      }
    },
  })
  // @ts-expect-error jspdf-autotable adds lastAutoTable
  y = doc.lastAutoTable.finalY + 14

  // ---- Section 3: Action required ----
  if (y > 240) { doc.addPage(); y = 20 }
  doc.setFontSize(16)
  doc.setFont('helvetica', 'bold')
  doc.setTextColor(...NAVY)
  doc.text('3. Action Required', 14, y)
  y += 4

  const actionItems = [...expired, ...expiring]
  if (actionItems.length === 0) {
    doc.setFontSize(10)
    doc.setFont('helvetica', 'normal')
    doc.setTextColor(22, 163, 74)
    doc.text('No action required — every certification on file is currently valid.', 14, y + 8)
    y += 16
  } else {
    autoTable(doc, {
      startY: y,
      head: [['Employee', 'Certification', 'Expires', 'Status']],
      body: actionItems.map(cert => {
        const employee = cert.employee as { first_name: string; last_name: string } | null
        const certType = cert.cert_type as { name: string } | null
        const status = getCertStatus(cert.expiry_date)
        return [
          employee ? `${employee.first_name} ${employee.last_name}` : 'N/A',
          certType?.name || cert.custom_name || 'N/A',
          cert.expiry_date || '-',
          status === 'expiring_soon' ? 'EXPIRING' : 'EXPIRED',
        ]
      }),
      styles: { fontSize: 8, cellPadding: 3 },
      headStyles: { fillColor: [180, 35, 35], textColor: [255, 255, 255] },
    })
    // @ts-expect-error jspdf-autotable adds lastAutoTable
    y = doc.lastAutoTable.finalY + 14
  }

  // ---- Section 4: Training records ----
  if (y > 240) { doc.addPage(); y = 20 }
  doc.setFontSize(16)
  doc.setFont('helvetica', 'bold')
  doc.setTextColor(...NAVY)
  doc.text('4. Training Records', 14, y)
  y += 4

  if (sessions.length === 0) {
    doc.setFontSize(10)
    doc.setFont('helvetica', 'normal')
    doc.setTextColor(100, 100, 100)
    doc.text('No training sessions recorded yet.', 14, y + 8)
  } else {
    autoTable(doc, {
      startY: y,
      head: [['Course', 'Date', 'Location', 'Instructor', 'Status']],
      body: sessions.slice(0, 100).map(s => {
        const course = (Array.isArray(s.course) ? s.course[0] : s.course) as { name: string } | null
        return [
          course?.name || 'N/A',
          s.starts_at ? new Date(s.starts_at).toLocaleDateString('en-US') : '-',
          s.location || '-',
          s.instructor || '-',
          (s.status || '').toUpperCase(),
        ]
      }),
      styles: { fontSize: 8, cellPadding: 3 },
      headStyles: { fillColor: NAVY, textColor: [255, 255, 255] },
    })
  }

  addFooter(doc, generatedAt)

  const pdfBuffer = doc.output('arraybuffer')
  const dateStr = new Date().toISOString().split('T')[0]

  return new NextResponse(pdfBuffer, {
    headers: {
      'Content-Type': 'application/pdf',
      'Content-Disposition': `attachment; filename="audit-defense-package-${dateStr}.pdf"`,
    },
  })
}

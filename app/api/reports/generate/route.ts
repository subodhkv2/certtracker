import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { getCertStatus } from '@/types'
import { getEffectivePlanTier } from '@/lib/owner'
import jsPDF from 'jspdf'
import autoTable from 'jspdf-autotable'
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

  const doc = new jsPDF()
  const pageWidth = doc.internal.pageSize.getWidth()

  doc.setFillColor(30, 58, 122)
  doc.rect(0, 0, pageWidth, 40, 'F')
  doc.setTextColor(255, 255, 255)
  doc.setFontSize(22)

  const reportTitle = statusFilter === 'expiring_soon'
    ? 'Expiring Certifications Report'
    : statusFilter === 'expired'
      ? 'Expired Certifications Report'
      : 'Compliance Report'
  doc.text(reportTitle, 14, 20)
  doc.setFontSize(12)
  doc.text(company?.name || 'Company', 14, 30)

  doc.setTextColor(100, 100, 100)
  doc.setFontSize(10)
  doc.text(`Generated: ${new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}`, 14, 50)
  doc.text(`Industry: ${company?.industry || 'N/A'}`, 14, 56)

  const valid = certs.filter(c => getCertStatus(c.expiry_date) === 'valid').length
  const expiring = certs.filter(c => getCertStatus(c.expiry_date) === 'expiring_soon').length
  const expired = certs.filter(c => getCertStatus(c.expiry_date) === 'expired').length

  doc.text(`Total: ${certs.length}  |  Valid: ${valid}  |  Expiring Soon: ${expiring}  |  Expired: ${expired}`, 14, 62)

  let filterLine = ''
  if (statusFilter !== 'all') filterLine += `Status: ${statusFilter}  `
  if (fromDate || toDate) filterLine += `Date range: ${fromDate || '...'} to ${toDate || '...'} `
  if (locationFilter) filterLine += `Location: ${locationFilter}`
  if (filterLine) {
    doc.setFontSize(9)
    doc.setTextColor(80, 80, 80)
    doc.text(`Filters: ${filterLine.trim()}`, 14, 68)
  }

  const tableStartY = filterLine ? 74 : 68

  const tableData = certs.map(cert => {
    const employee = cert.employee as { first_name: string; last_name: string; job_title: string | null; location: string | null; employee_code: string | null } | null
    const certType = cert.cert_type as { name: string } | null
    const status = getCertStatus(cert.expiry_date)
    return [
      employee?.employee_code || '-',
      employee ? `${employee.first_name} ${employee.last_name}` : 'N/A',
      employee?.job_title || '-',
      employee?.location || '-',
      certType?.name || cert.custom_name || 'N/A',
      cert.issue_date,
      cert.expiry_date,
      status === 'valid' ? 'VALID' : status === 'expiring_soon' ? 'EXPIRING' : 'EXPIRED',
    ]
  })

  autoTable(doc, {
    startY: tableStartY,
    head: [['ID', 'Employee', 'Title', 'Location', 'Certification', 'Issued', 'Expires', 'Status']],
    body: tableData,
    styles: { fontSize: 8, cellPadding: 3 },
    headStyles: { fillColor: [30, 58, 122], textColor: [255, 255, 255] },
    columnStyles: {
      7: {
        fontStyle: 'bold',
      },
    },
    didParseCell: function (data) {
      if (data.section === 'body' && data.column.index === 7) {
        const val = data.cell.raw as string
        if (val === 'EXPIRED') {
          data.cell.styles.textColor = [220, 38, 38]
        } else if (val === 'EXPIRING') {
          data.cell.styles.textColor = [217, 119, 6]
        } else {
          data.cell.styles.textColor = [22, 163, 74]
        }
      }
    },
  })

  const pageCount = doc.getNumberOfPages()
  const pageHeight = doc.internal.pageSize.getHeight()
  const footerY = pageHeight - 12

  for (let i = 1; i <= pageCount; i++) {
    doc.setPage(i)

    doc.setDrawColor(200, 200, 200)
    doc.line(14, footerY - 5, pageWidth - 14, footerY - 5)

    // Shield icon
    doc.setFillColor(30, 58, 122)
    doc.roundedRect(14, footerY - 3.5, 4, 4.5, 0.8, 0.8, 'F')
    doc.setFillColor(255, 255, 255)
    doc.circle(16, footerY - 1.5, 0.6, 'F')
    doc.rect(15.6, footerY - 1.5, 0.8, 1.5, 'F')

    // "CertTracker" brand name
    doc.setFontSize(8)
    doc.setFont('helvetica', 'bold')
    doc.setTextColor(30, 58, 122)
    doc.text('CertTracker', 20, footerY)

    // Website URL
    doc.setFont('helvetica', 'normal')
    doc.setFontSize(7)
    doc.setTextColor(120, 120, 120)
    doc.text('getcerttracker.com', 20, footerY + 3.5)

    // Page number — right aligned
    doc.setFontSize(8)
    doc.setFont('helvetica', 'normal')
    doc.setTextColor(150, 150, 150)
    doc.text(`Page ${i} of ${pageCount}`, pageWidth - 14, footerY, { align: 'right' })
  }

  const pdfBuffer = doc.output('arraybuffer')

  return new NextResponse(pdfBuffer, {
    headers: {
      'Content-Type': 'application/pdf',
      'Content-Disposition': `attachment; filename="${reportTitle.toLowerCase().replace(/\s+/g, '-')}-${new Date().toISOString().split('T')[0]}.pdf"`,
    },
  })
}

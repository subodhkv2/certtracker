import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { getCertStatus } from '@/types'
import jsPDF from 'jspdf'
import autoTable from 'jspdf-autotable'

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

  const [companyRes, certsRes] = await Promise.all([
    supabase.from('companies').select('name, industry').eq('id', profile.company_id).single(),
    supabase
      .from('certifications')
      .select('*, employee:employees(first_name, last_name, job_title), cert_type:cert_types(name)')
      .eq('company_id', profile.company_id)
      .order('expiry_date', { ascending: true }),
  ])

  const company = companyRes.data
  const certs = certsRes.data || []

  const doc = new jsPDF()
  const pageWidth = doc.internal.pageSize.getWidth()

  doc.setFillColor(30, 58, 122)
  doc.rect(0, 0, pageWidth, 40, 'F')
  doc.setTextColor(255, 255, 255)
  doc.setFontSize(22)
  doc.text('Compliance Report', 14, 20)
  doc.setFontSize(12)
  doc.text(company?.name || 'Company', 14, 30)

  doc.setTextColor(100, 100, 100)
  doc.setFontSize(10)
  doc.text(`Generated: ${new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}`, 14, 50)
  doc.text(`Industry: ${company?.industry || 'N/A'}`, 14, 56)
  doc.text(`Total Certifications: ${certs.length}`, 14, 62)

  const valid = certs.filter(c => getCertStatus(c.expiry_date) === 'valid').length
  const expiring = certs.filter(c => getCertStatus(c.expiry_date) === 'expiring_soon').length
  const expired = certs.filter(c => getCertStatus(c.expiry_date) === 'expired').length

  doc.text(`Valid: ${valid}  |  Expiring Soon: ${expiring}  |  Expired: ${expired}`, 14, 68)

  const tableData = certs.map(cert => {
    const employee = cert.employee as { first_name: string; last_name: string; job_title: string | null } | null
    const certType = cert.cert_type as { name: string } | null
    const status = getCertStatus(cert.expiry_date)
    return [
      employee ? `${employee.first_name} ${employee.last_name}` : 'N/A',
      employee?.job_title || '-',
      certType?.name || cert.custom_name || 'N/A',
      cert.issue_date,
      cert.expiry_date,
      status === 'valid' ? 'VALID' : status === 'expiring_soon' ? 'EXPIRING' : 'EXPIRED',
    ]
  })

  autoTable(doc, {
    startY: 76,
    head: [['Employee', 'Title', 'Certification', 'Issued', 'Expires', 'Status']],
    body: tableData,
    styles: { fontSize: 8, cellPadding: 3 },
    headStyles: { fillColor: [30, 58, 122], textColor: [255, 255, 255] },
    columnStyles: {
      5: {
        fontStyle: 'bold',
      },
    },
    didParseCell: function (data) {
      if (data.section === 'body' && data.column.index === 5) {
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
  for (let i = 1; i <= pageCount; i++) {
    doc.setPage(i)
    doc.setFontSize(8)
    doc.setTextColor(150, 150, 150)
    doc.text(
      `CertTracker Compliance Report - Page ${i} of ${pageCount}`,
      pageWidth / 2,
      doc.internal.pageSize.getHeight() - 10,
      { align: 'center' }
    )
  }

  const pdfBuffer = doc.output('arraybuffer')

  return new NextResponse(pdfBuffer, {
    headers: {
      'Content-Type': 'application/pdf',
      'Content-Disposition': `attachment; filename="compliance-report-${new Date().toISOString().split('T')[0]}.pdf"`,
    },
  })
}

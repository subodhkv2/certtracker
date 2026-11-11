/**
 * Pure builder for the Compliance Report PDF.
 *
 * Takes PLAIN data (statuses pre-computed as strings by the route via the
 * existing getCertStatus) plus logo data URLs, and returns the built
 * jsPDF doc. No Supabase, no Next.js, no '@/types' imports.
 *
 * The route keeps its title logic, tier gating, filters and filename
 * logic; it passes the resolved reportTitle / filterLine in.
 */
import jsPDF from 'jspdf'
import autoTable from 'jspdf-autotable'
import {
  AMBER,
  CONTENT_WIDTH,
  EMERALD,
  INDIGO,
  MARGIN,
  RED,
  SLATE_700,
  addFooter,
  formatDate,
  titleCase,
  type PdfLogos,
} from './pdf-brand'
import type { CertStatus } from './pdf-audit-package'

export interface ComplianceReportCert {
  id: string
  employeeName: string
  title: string
  location: string
  certification: string
  issued: string | null
  expires: string | null
  status: CertStatus
}

export interface ComplianceReportData {
  /** Resolved by the route: 'Compliance Report' / 'Expiring Certifications Report' / 'Expired Certifications Report'. */
  reportTitle: string
  companyName: string
  industry: string
  /** Already formatted, e.g. "November 11, 2026". Also used in the footer stamp. */
  generatedDate: string
  /** Resolved filter line (e.g. "Status: expired  Date range: ..."), or null when no filters apply. */
  filterLine: string | null
  certs: ComplianceReportCert[]
}

export function buildComplianceReportPdf(data: ComplianceReportData, logos: PdfLogos): jsPDF {
  const doc = new jsPDF()
  const pageWidth = doc.internal.pageSize.getWidth()

  const valid = data.certs.filter((c) => c.status === 'valid').length
  const expiring = data.certs.filter((c) => c.status === 'expiring_soon').length
  const expired = data.certs.filter((c) => c.status === 'expired').length

  // ---- Indigo band: real white-wordmark logo lockup + title + company ----
  const bandH = 48
  doc.setFillColor(...INDIGO)
  doc.rect(0, 0, pageWidth, bandH, 'F')
  const logoW = 38
  const logoH = (logoW * 640) / 2389
  // White-wordmark lockup for the dark band; fall back to the standard
  // lockup only if the dark variant was not supplied.
  doc.addImage(logos.logoDark ?? logos.logo, 'PNG', MARGIN, 9, logoW, logoH)
  doc.setTextColor(255, 255, 255)
  doc.setFontSize(22)
  doc.setFont('helvetica', 'bold')
  doc.text(data.reportTitle, MARGIN, 32)
  doc.setFontSize(12)
  doc.setFont('helvetica', 'normal')
  doc.text(data.companyName || 'Company', MARGIN, 41)

  // ---- Meta ----
  let y = bandH + 12
  doc.setTextColor(...SLATE_700)
  doc.setFontSize(10)
  doc.text(`Generated: ${data.generatedDate}`, MARGIN, y)
  y += 6
  doc.text(`Industry: ${titleCase(data.industry)}`, MARGIN, y)
  y += 6
  doc.text(
    `Total: ${data.certs.length}  |  Valid: ${valid}  |  Expiring Soon: ${expiring}  |  Expired: ${expired}`,
    MARGIN,
    y,
  )
  y += 6

  let tableStartY = y
  if (data.filterLine) {
    doc.setFontSize(9)
    doc.setTextColor(80, 80, 80)
    doc.text(`Filters: ${data.filterLine}`, MARGIN, y)
    tableStartY = y + 6
  }

  // ---- Register table ----
  autoTable(doc, {
    startY: tableStartY,
    head: [['ID', 'Employee', 'Title', 'Location', 'Certification', 'Issued', 'Expires', 'Status']],
    body: data.certs.map((cert) => [
      cert.id,
      cert.employeeName,
      cert.title,
      cert.location,
      cert.certification,
      formatDate(cert.issued),
      formatDate(cert.expires),
      cert.status === 'valid' ? 'VALID' : cert.status === 'expiring_soon' ? 'EXPIRING' : 'EXPIRED',
    ]),
    styles: { fontSize: 8, cellPadding: 3 },
    headStyles: { fillColor: INDIGO, textColor: [255, 255, 255] },
    columnStyles: { 7: { fontStyle: 'bold' } },
    didParseCell: function (d) {
      if (d.section === 'body' && d.column.index === 7) {
        const val = d.cell.raw as string
        d.cell.styles.textColor = val === 'EXPIRED' ? RED : val === 'EXPIRING' ? AMBER : EMERALD
      }
    },
  })

  addFooter(doc, { generatedAt: data.generatedDate, logos })
  return doc
}

/**
 * Pure builder for the Audit Defense Package PDF.
 *
 * Takes PLAIN data (statuses pre-computed as strings by the route via the
 * existing getCertStatus) plus logo data URLs, and returns the built
 * jsPDF doc. No Supabase, no Next.js, no '@/types' imports.
 */
import jsPDF from 'jspdf'
import autoTable from 'jspdf-autotable'
import {
  AMBER,
  CONTENT_WIDTH,
  EMERALD,
  EMERALD_SOFT,
  INDIGO,
  MARGIN,
  PANEL,
  RED,
  RED_DARK,
  SLATE_700,
  SLATE_900,
  addFooter,
  formatDate,
  sectionHeading,
  softPanel,
  titleCase,
  type PdfLogos,
} from './pdf-brand'

export type CertStatus = 'valid' | 'expiring_soon' | 'expired'

export interface AuditPackageCert {
  employeeName: string
  title: string
  certification: string
  issued: string | null
  expires: string | null
  status: CertStatus
}

export interface AuditPackageSession {
  course: string
  /** Raw starts_at value; formatted inside the builder. */
  date: string | null
  location: string
  instructor: string
  status: string
}

export interface AuditPackageData {
  companyName: string
  industry: string
  generatedAt: string
  preparedBy: string
  employees: number
  certs: AuditPackageCert[]
  sessions: AuditPackageSession[]
}

const INTRO_TEXT =
  'This package contains a point-in-time snapshot of your organization\u2019s certification and training compliance records. ' +
  'Present it to FMCSA, OSHA, health department, or client auditors as evidence of a controlled compliance program. ' +
  'Each page carries a generation timestamp for audit-trail integrity.'

export function buildAuditPackagePdf(data: AuditPackageData, logos: PdfLogos): jsPDF {
  const doc = new jsPDF()

  const valid = data.certs.filter((c) => c.status === 'valid')
  const expiring = data.certs.filter((c) => c.status === 'expiring_soon')
  const expired = data.certs.filter((c) => c.status === 'expired')
  const complianceRate =
    data.certs.length > 0 ? Math.round((valid.length / data.certs.length) * 100) : 100
  const completedSessions = data.sessions.filter((s) => s.status === 'completed')
  const rateColor = complianceRate === 100 ? EMERALD : expired.length > 0 ? RED : AMBER

  // ---- Header (white): real logo lockup + title + company ----
  const logoW = 38
  const logoH = (logoW * 640) / 2389
  doc.addImage(logos.logo, 'PNG', MARGIN, 12, logoW, logoH)
  doc.setFontSize(26)
  doc.setFont('helvetica', 'bold')
  doc.setTextColor(...SLATE_900)
  doc.text('Audit Defense Package', MARGIN, 32)
  doc.setFontSize(13)
  doc.setFont('helvetica', 'normal')
  doc.setTextColor(...SLATE_700)
  doc.text(data.companyName || 'Company', MARGIN, 40)

  // ---- Meta panel ----
  const metaY = 46
  const metaH = 24
  softPanel(doc, MARGIN, metaY, CONTENT_WIDTH, metaH)
  const metaRows: Array<[string, string]> = [
    ['Industry', titleCase(data.industry)],
    ['Generated', data.generatedAt],
    ['Prepared by', data.preparedBy],
  ]
  doc.setFontSize(10)
  metaRows.forEach(([label, value], i) => {
    const rowY = metaY + 8 + i * 6.5
    doc.setFont('helvetica', 'bold')
    doc.setTextColor(...SLATE_700)
    doc.text(label, MARGIN + 4, rowY)
    doc.setFont('helvetica', 'normal')
    doc.setTextColor(...SLATE_900)
    doc.text(value, MARGIN + 36, rowY)
  })

  // ---- Intro ----
  let y = metaY + metaH + 10
  doc.setFontSize(11)
  doc.setFont('helvetica', 'bold')
  doc.setTextColor(...SLATE_900)
  doc.text('What is this package?', MARGIN, y)
  doc.setFont('helvetica', 'normal')
  doc.setFontSize(10)
  doc.setTextColor(...SLATE_700)
  const introLines = doc.splitTextToSize(INTRO_TEXT, CONTENT_WIDTH)
  doc.text(introLines, MARGIN, y + 6)
  y = y + 6 + introLines.length * 4.6 + 8

  // ---- Section 1: Executive summary (flows on page 1 — no forced break) ----
  y = sectionHeading(doc, '1. Executive Compliance Summary', y)
  autoTable(doc, {
    startY: y,
    head: [['Metric', 'Value']],
    body: [
      ['Compliance rate', `${complianceRate}%`],
      ['Total employees', `${data.employees}`],
      ['Total certifications on file', `${data.certs.length}`],
      ['Valid certifications', `${valid.length}`],
      ['Expiring within 90 days', `${expiring.length}`],
      ['Expired certifications', `${expired.length}`],
      ['Training sessions completed', `${completedSessions.length}`],
      ['Training sessions on record', `${data.sessions.length}`],
    ],
    styles: { fontSize: 10, cellPadding: 3.5 },
    headStyles: { fillColor: INDIGO, textColor: [255, 255, 255] },
    columnStyles: { 0: { fontStyle: 'bold', cellWidth: 70 }, 1: { fontStyle: 'bold' } },
    didParseCell: function (d) {
      // Tint only the compliance-rate value: emerald at 100%, red when
      // anything is expired, otherwise amber.
      if (d.section === 'body' && d.row.index === 0 && d.column.index === 1) {
        d.cell.styles.textColor = rateColor
      }
    },
  })
  // @ts-expect-error jspdf-autotable adds lastAutoTable
  y = doc.lastAutoTable.finalY + 12

  // ---- Section 2: Certification register ----
  if (y > 245) {
    doc.addPage()
    y = 20
  }
  y = sectionHeading(doc, '2. Certification Register', y)
  autoTable(doc, {
    startY: y,
    head: [['Employee', 'Title', 'Certification', 'Issued', 'Expires', 'Status']],
    body: data.certs.map((cert) => [
      cert.employeeName,
      cert.title,
      cert.certification,
      formatDate(cert.issued),
      formatDate(cert.expires),
      cert.status === 'valid' ? 'VALID' : cert.status === 'expiring_soon' ? 'EXPIRING' : 'EXPIRED',
    ]),
    styles: { fontSize: 8, cellPadding: 3 },
    headStyles: { fillColor: INDIGO, textColor: [255, 255, 255] },
    didParseCell: function (d) {
      if (d.section === 'body' && d.column.index === 5) {
        const val = d.cell.raw as string
        d.cell.styles.textColor = val === 'EXPIRED' ? RED : val === 'EXPIRING' ? AMBER : EMERALD
        d.cell.styles.fontStyle = 'bold'
      }
    },
  })
  // @ts-expect-error jspdf-autotable adds lastAutoTable
  y = doc.lastAutoTable.finalY + 12

  // ---- Section 3: Action required ----
  if (y > 245) {
    doc.addPage()
    y = 20
  }
  y = sectionHeading(doc, '3. Action Required', y)
  const actionItems = [...expired, ...expiring]
  if (actionItems.length === 0) {
    softPanel(doc, MARGIN, y, CONTENT_WIDTH, 12, EMERALD_SOFT)
    doc.setFontSize(10)
    doc.setFont('helvetica', 'bold')
    doc.setTextColor(...EMERALD)
    doc.text('No action required — every certification on file is currently valid.', MARGIN + 4, y + 7.5)
    y += 12 + 12
  } else {
    autoTable(doc, {
      startY: y,
      head: [['Employee', 'Certification', 'Expires', 'Status']],
      body: actionItems.map((cert) => [
        cert.employeeName,
        cert.certification,
        formatDate(cert.expires),
        cert.status === 'expiring_soon' ? 'EXPIRING' : 'EXPIRED',
      ]),
      styles: { fontSize: 8, cellPadding: 3 },
      headStyles: { fillColor: RED_DARK, textColor: [255, 255, 255] },
      didParseCell: function (d) {
        if (d.section === 'body' && d.column.index === 3) {
          const val = d.cell.raw as string
          d.cell.styles.textColor = val === 'EXPIRED' ? RED : AMBER
          d.cell.styles.fontStyle = 'bold'
        }
      },
    })
    // @ts-expect-error jspdf-autotable adds lastAutoTable
    y = doc.lastAutoTable.finalY + 12
  }

  // ---- Section 4: Training records ----
  if (y > 245) {
    doc.addPage()
    y = 20
  }
  y = sectionHeading(doc, '4. Training Records', y)
  if (data.sessions.length === 0) {
    softPanel(doc, MARGIN, y, CONTENT_WIDTH, 12, PANEL)
    doc.setFontSize(10)
    doc.setFont('helvetica', 'normal')
    doc.setTextColor(...SLATE_700)
    doc.text('No training sessions recorded yet.', MARGIN + 4, y + 7.5)
  } else {
    autoTable(doc, {
      startY: y,
      head: [['Course', 'Date', 'Location', 'Instructor', 'Status']],
      body: data.sessions.slice(0, 100).map((s) => [
        s.course,
        formatDate(s.date),
        s.location,
        s.instructor,
        (s.status || '').toUpperCase(),
      ]),
      styles: { fontSize: 8, cellPadding: 3 },
      headStyles: { fillColor: INDIGO, textColor: [255, 255, 255] },
    })
  }

  addFooter(doc, { generatedAt: data.generatedAt, logos })
  return doc
}

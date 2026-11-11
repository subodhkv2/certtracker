/**
 * Shared brand system for the CertTracker PDF downloads.
 *
 * Pure helpers only: no I/O, no Supabase, no Next.js imports. The routes
 * read the logo files with `fs` and pass base64 data URLs in; the builders
 * take those URLs as parameters and stay pure.
 *
 * Palette is the site design system: indigo-600 #4f46e5 primary, slate
 * text scale, #f4f5fa page tint. Status colours (emerald/amber/red) are
 * unchanged — they already match the dashboard severity tints.
 *
 * All sizes in mm (jsPDF default unit). A4 page, 14 mm side margins.
 */
import type { jsPDF } from 'jspdf'

export const INDIGO: [number, number, number] = [79, 70, 229]
export const SLATE_900: [number, number, number] = [15, 23, 42]
export const SLATE_700: [number, number, number] = [51, 65, 85]
export const SLATE_500: [number, number, number] = [100, 116, 139]
export const PANEL: [number, number, number] = [244, 245, 250]
export const EMERALD: [number, number, number] = [22, 163, 74]
export const EMERALD_SOFT: [number, number, number] = [220, 252, 231]
export const AMBER: [number, number, number] = [217, 119, 6]
export const RED: [number, number, number] = [220, 38, 38]
export const RED_DARK: [number, number, number] = [180, 35, 35]
export const WHITE: [number, number, number] = [255, 255, 255]
export const RULE_GREY: [number, number, number] = [200, 200, 200]

export const MARGIN = 14
export const PAGE_WIDTH = 210
export const PAGE_HEIGHT = 297
export const CONTENT_WIDTH = PAGE_WIDTH - MARGIN * 2

export interface PdfLogos {
  /** Full lockup for light backgrounds (public/logo.png). */
  logo: string
  /** C-ring tile alone (public/logo-icon.png). Used in the footer. */
  logoIcon: string
  /** White-wordmark lockup for dark bands (public/logo-dark.png). */
  logoDark?: string
}

/** "Jun 10, 2026". Date-only ISO strings parse as local dates (no UTC-midnight shift). Returns '-' for empty/invalid input. */
export function formatDate(value: string | null | undefined): string {
  if (!value) return '-'
  let d: Date
  const dateOnly = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value)
  if (dateOnly) {
    d = new Date(Number(dateOnly[1]), Number(dateOnly[2]) - 1, Number(dateOnly[3]))
  } else {
    d = new Date(value)
  }
  if (Number.isNaN(d.getTime())) return '-'
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
}

/** "other" -> "Other", "food-service" -> "Food Service", "trucking & transportation" -> "Trucking & Transportation". */
export function titleCase(value: string | null | undefined): string {
  if (!value) return 'N/A'
  return value
    .split(/[\s-]+/)
    .filter(Boolean)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase())
    .join(' ')
}

/** Soft rounded panel. Returns nothing; draw content on top afterwards. */
export function softPanel(
  doc: jsPDF,
  x: number,
  y: number,
  w: number,
  h: number,
  fill: [number, number, number] = PANEL,
): void {
  doc.setFillColor(...fill)
  doc.roundedRect(x, y, w, h, 2, 2, 'F')
}

/**
 * Section heading: slate-900 bold 15pt + a short indigo rule underneath.
 * Returns the y position for the content that follows.
 */
export function sectionHeading(doc: jsPDF, text: string, y: number): number {
  doc.setFontSize(15)
  doc.setFont('helvetica', 'bold')
  doc.setTextColor(...SLATE_900)
  doc.text(text, MARGIN, y)
  doc.setDrawColor(...INDIGO)
  doc.setLineWidth(0.7)
  doc.line(MARGIN, y + 2.5, MARGIN + 12, y + 2.5)
  return y + 11
}

export interface FooterOptions {
  generatedAt: string
  logos: PdfLogos
}

/**
 * Shared footer, applied AFTER all content is drawn (page count known).
 * Real logo-icon + "CertTracker" in indigo bold + getcerttracker.com on
 * the left; "Page X of Y" + generated timestamp on the right.
 */
export function addFooter(doc: jsPDF, opts: FooterOptions): void {
  const pageCount = doc.getNumberOfPages()
  const pageWidth = doc.internal.pageSize.getWidth()
  const pageHeight = doc.internal.pageSize.getHeight()
  const footerY = pageHeight - 12
  for (let i = 1; i <= pageCount; i++) {
    doc.setPage(i)
    doc.setDrawColor(...RULE_GREY)
    doc.setLineWidth(0.2)
    doc.line(MARGIN, footerY - 5, pageWidth - MARGIN, footerY - 5)
    // Real logo mark (C-ring tile), 5 x 5 mm.
    doc.addImage(opts.logos.logoIcon, 'PNG', MARGIN, footerY - 3.5, 5, 5)
    doc.setFontSize(8)
    doc.setFont('helvetica', 'bold')
    doc.setTextColor(...INDIGO)
    doc.text('CertTracker', MARGIN + 7, footerY)
    doc.setFont('helvetica', 'normal')
    doc.setFontSize(7)
    doc.setTextColor(...SLATE_500)
    doc.text('getcerttracker.com', MARGIN + 7, footerY + 3.5)
    doc.setFontSize(8)
    doc.setTextColor(...SLATE_500)
    doc.text(`Page ${i} of ${pageCount}`, pageWidth - MARGIN, footerY, { align: 'right' })
    doc.setFontSize(7)
    doc.text(`Generated ${opts.generatedAt}`, pageWidth - MARGIN, footerY + 3.5, { align: 'right' })
  }
}

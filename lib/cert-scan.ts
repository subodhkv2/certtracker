/**
 * Certificate scan extraction — turns raw OCR text into structured cert data.
 * 100% local, no API keys. Designed so an AI-vision provider can be plugged
 * in later behind the same interface.
 */

export type ExtractedCert = {
  /** Raw OCR text (truncated) */
  text: string
  /** Suggested expiry date YYYY-MM-DD, or null */
  expiryDate: string | null
  /** Suggested issue date YYYY-MM-DD, or null */
  issueDate: string | null
  /** Suggested cert type id, or null */
  certTypeId: string | null
  /** Suggested cert type name (for display even when id unknown) */
  certTypeName: string | null
  /** 0-100 confidence in the extraction */
  confidence: number
  /** All dates found in the text (YYYY-MM-DD) */
  allDates: string[]
}

export type CertTypeRef = {
  id: string
  name: string
  typical_validity_months: number | null
}

// Matches 12/31/2026, 12-31-2026, 12.31.2026, 31/12/2026 etc.
const DATE_RE = /\b(\d{1,2})[\/\-.](\d{1,2})[\/\-.](\d{2,4})\b/g

// Labeled expiry patterns: "Expires: 12/31/2026", "Valid through 12-31-26", "Exp Date 12.31.2026"
const EXPIRY_LABEL_RE =
  /(?:expir(?:es|ation|y(?:\s*date)?)?|valid\s+(?:through|thru|until|to)|exp\.?(?:\s*date)?|expiration\s*date|end\s*date)\s*:?\s*(\d{1,2}[\/\-.]\d{1,2}[\/\-.]\d{2,4})/i

// Labeled issue patterns: "Issued: 01/15/2024", "Issue Date 01-15-24", "Effective 01.15.2024"
const ISSUE_LABEL_RE =
  /(?:issu(?:ed?|ance)(?:\s*date|\s*on)?|effective(?:\s*date)?|start\s*date|date\s*of\s*issue)\s*:?\s*(\d{1,2}[\/\-.]\d{1,2}[\/\-.]\d{2,4})/i

function normalizeDate(m1: string, m2: string, m3: string): string | null {
  let month = parseInt(m1, 10)
  let day = parseInt(m2, 10)
  let year = parseInt(m3, 10)
  if (year < 100) year += year < 50 ? 2000 : 1900

  // Handle DD/MM vs MM/DD ambiguity: if first > 12, swap
  if (month > 12 && day <= 12) {
    ;[month, day] = [day, month]
  }
  if (month < 1 || month > 12 || day < 1 || day > 31) return null
  if (year < 1990 || year > 2060) return null

  const d = new Date(Date.UTC(year, month - 1, day))
  // Validate the date actually exists (e.g. not Feb 31)
  if (d.getUTCMonth() !== month - 1 || d.getUTCDate() !== day) return null

  return `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`
}

function parseDateStr(s: string): string | null {
  const m = s.match(/^(\d{1,2})[\/\-.](\d{1,2})[\/\-.](\d{2,4})$/)
  if (!m) return null
  return normalizeDate(m[1], m[2], m[3])
}

/** Extract all valid dates from OCR text, normalized to YYYY-MM-DD. */
export function extractAllDates(text: string): string[] {
  const found = new Set<string>()
  let m: RegExpExecArray | null
  DATE_RE.lastIndex = 0
  while ((m = DATE_RE.exec(text)) !== null) {
    const n = normalizeDate(m[1], m[2], m[3])
    if (n) found.add(n)
  }
  return [...found].sort()
}

function extractLabeled(text: string, re: RegExp): string | null {
  const m = text.match(re)
  if (!m) return null
  return parseDateStr(m[1])
}

/**
 * Suggest cert type by keyword matching against known cert types.
 * Returns the best match or null.
 */
export function suggestCertType(
  text: string,
  certTypes: CertTypeRef[]
): { id: string; name: string } | null {
  const lower = text.toLowerCase()
  let best: { id: string; name: string; score: number } | null = null

  for (const ct of certTypes) {
    const name = ct.name.toLowerCase()
    // Build keyword set from the cert type name (words >= 4 chars, minus stopwords)
    const stopwords = new Set(['with', 'from', 'license', 'certification', 'certificate', 'training', 'card'])
    const keywords = name
      .replace(/[^a-z0-9\s]/g, ' ')
      .split(/\s+/)
      .filter(w => w.length >= 4 && !stopwords.has(w))

    // Acronym match: "CDL" in text matches "Commercial Driver's License (CDL)"
    const acronym = name.match(/\(([A-Z]{2,})\)/)
    let score = 0
    for (const kw of keywords) {
      if (lower.includes(kw)) score += kw.length // longer keywords weigh more
    }
    if (acronym && lower.includes(acronym[1].toLowerCase())) score += 20

    if (score > 0 && (!best || score > best.score)) {
      best = { id: ct.id, name: ct.name, score }
    }
  }

  return best ? { id: best.id, name: best.name } : null
}

/** Full extraction pipeline: OCR text + cert types -> structured suggestion. */
export function extractCertData(
  rawText: string,
  certTypes: CertTypeRef[]
): ExtractedCert {
  const text = rawText.slice(0, 4000)
  const allDates = extractAllDates(text)

  let expiryDate = extractLabeled(text, EXPIRY_LABEL_RE)
  let issueDate = extractLabeled(text, ISSUE_LABEL_RE)

  // Fallback heuristic: if no labeled expiry, the latest future date is
  // usually the expiry; the earliest past date is usually the issue date.
  const today = new Date().toISOString().split('T')[0]
  if (!expiryDate && allDates.length > 0) {
    const future = allDates.filter(d => d >= today)
    if (future.length > 0) expiryDate = future[future.length - 1]
  }
  if (!issueDate && allDates.length > 0) {
    const past = allDates.filter(d => d < today)
    if (past.length > 0) issueDate = past[0]
    // Don't let issue == expiry when only one date exists
    if (issueDate && issueDate === expiryDate) issueDate = null
  }

  const suggestion = suggestCertType(text, certTypes)

  // Confidence: labeled dates + type match = high; heuristics = medium/low
  let confidence = 0
  if (expiryDate) confidence += EXPIRY_LABEL_RE.test(text) ? 40 : 20
  if (issueDate) confidence += ISSUE_LABEL_RE.test(text) ? 20 : 10
  if (suggestion) confidence += 30
  confidence = Math.min(95, confidence)

  return {
    text,
    expiryDate,
    issueDate,
    certTypeId: suggestion?.id || null,
    certTypeName: suggestion?.name || null,
    confidence,
    allDates,
  }
}

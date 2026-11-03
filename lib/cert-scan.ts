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

// Month-name dates: "01 January 2028", "January 1, 2028", "1 Jan 2028" —
// common on real certificates, which the numeric-only regex misses entirely.
const MONTHS: Record<string, number> = {
  january: 1, jan: 1, february: 2, feb: 2, march: 3, mar: 3, april: 4, apr: 4,
  may: 5, june: 6, jun: 6, july: 7, jul: 7, august: 8, aug: 8,
  september: 9, sep: 9, sept: 9, october: 10, oct: 10, november: 11, nov: 11,
  december: 12, dec: 12,
}
const MONTH_NAME_DMY_RE = new RegExp(`\\b(\\d{1,2})\\s+(${Object.keys(MONTHS).join('|')})\\.?\\s*,?\\s+(\\d{4})\\b`, 'gi')
const MONTH_NAME_MDY_RE = new RegExp(`\\b(${Object.keys(MONTHS).join('|')})\\.?\\s+(\\d{1,2}),?\\s+(\\d{4})\\b`, 'gi')

export function extractMonthNameDates(text: string): string[] {
  const found = new Set<string>()
  for (const re of [MONTH_NAME_DMY_RE, MONTH_NAME_MDY_RE]) {
    re.lastIndex = 0
    let m: RegExpExecArray | null
    while ((m = re.exec(text)) !== null) {
      let normalized: string | null = null
      if (m.length === 4 && /^\d/.test(m[1])) {
        const month = MONTHS[m[2].toLowerCase()]
        normalized = month ? normalizeDate(String(month), m[1], m[3]) : null
        // normalizeDate expects (month, day, year) as (m1, m2, m3) in MM/DD order
        if (!normalized) {
          // Fall back to direct construction: month/day/year already known
          const y = parseInt(m[3], 10)
          const d = parseInt(m[1], 10)
          if (month >= 1 && month <= 12 && d >= 1 && d <= 31 && y >= 1990 && y <= 2060) {
            const dt = new Date(Date.UTC(y, month - 1, d))
            if (dt.getUTCMonth() === month - 1 && dt.getUTCDate() === d) {
              normalized = `${y}-${String(month).padStart(2, '0')}-${String(d).padStart(2, '0')}`
            }
          }
        }
      } else if (m.length === 4) {
        const month = MONTHS[m[1].toLowerCase()]
        const d = parseInt(m[2], 10)
        const y = parseInt(m[3], 10)
        if (month >= 1 && month <= 12 && d >= 1 && d <= 31 && y >= 1990 && y <= 2060) {
          const dt = new Date(Date.UTC(y, month - 1, d))
          if (dt.getUTCMonth() === month - 1 && dt.getUTCDate() === d) {
            normalized = `${y}-${String(month).padStart(2, '0')}-${String(d).padStart(2, '0')}`
          }
        }
      }
      if (normalized) found.add(normalized)
    }
  }
  return [...found].sort()
}

function extractLabeledMonthName(text: string, labelRe: RegExp): string | null {
  // Look for "Expiry ... <month-name date>" / "Issue ... <month-name date>".
  // Must return the FIRST date after the label in text order, not the
  // earliest date in the sorted set (which could be a later label's date).
  const labelMatch = text.match(labelRe)
  if (!labelMatch || labelMatch.index === undefined) return null
  const rest = text.slice(labelMatch.index, labelMatch.index + 120)
  let best: { index: number; date: string } | null = null
  for (const re of [MONTH_NAME_DMY_RE, MONTH_NAME_MDY_RE]) {
    re.lastIndex = 0
    const m = re.exec(rest)
    if (m && m.index !== undefined) {
      const dates = extractMonthNameDates(m[0])
      if (dates.length > 0 && (!best || m.index < best.index)) {
        best = { index: m.index, date: dates[0] }
      }
    }
  }
  return best ? best.date : null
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
  for (const d of extractMonthNameDates(text)) found.add(d)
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
  if (!expiryDate) {
    const labelOnly = /(?:expir(?:es|ation|y(?:\s*date)?)?|valid\s+(?:through|thru|until|to)|exp\.?(?:\s*date)?|expiration\s*date|end\s*date)/i
    expiryDate = extractLabeledMonthName(text, labelOnly)
  }
  if (!issueDate) {
    const labelOnly = /(?:issu(?:ed?|ance)(?:\s*date|\s*on)?|effective(?:\s*date)?|start\s*date|date\s*of\s*issue)/i
    issueDate = extractLabeledMonthName(text, labelOnly)
  }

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

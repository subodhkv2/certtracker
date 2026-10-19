import { describe, it, expect } from 'vitest'
import { extractAllDates, suggestCertType, extractCertData } from '@/lib/cert-scan'

const certTypes = [
  { id: '1', name: "Commercial Driver's License (CDL)", typical_validity_months: 48 },
  { id: '2', name: 'DOT Medical Card', typical_validity_months: 24 },
  { id: '3', name: 'OSHA 30-Hour', typical_validity_months: null },
]

describe('extractAllDates', () => {
  it('finds MM/DD/YYYY dates', () => {
    expect(extractAllDates('Expires 12/31/2026')).toEqual(['2026-12-31'])
  })

  it('handles 2-digit years', () => {
    expect(extractAllDates('Exp: 01-15-27')).toEqual(['2027-01-15'])
  })

  it('rejects impossible dates', () => {
    expect(extractAllDates('Date: 13/45/2026')).toEqual([])
  })

  it('handles DD/MM by swapping when month > 12', () => {
    expect(extractAllDates('Valid: 25/12/2025')).toEqual(['2025-12-25'])
  })
})

describe('suggestCertType', () => {
  it('matches CDL by acronym', () => {
    const r = suggestCertType('COMMERCIAL DRIVERS LICENSE CDL CLASS A', certTypes)
    expect(r?.id).toBe('1')
  })

  it('matches DOT Medical Card by keywords', () => {
    const r = suggestCertType('Medical Examiners Certificate DOT physical', certTypes)
    expect(r?.id).toBe('2')
  })

  it('returns null when nothing matches', () => {
    expect(suggestCertType('Birthday party invitation', certTypes)).toBeNull()
  })
})

describe('extractCertData', () => {
  it('extracts labeled expiry and issue dates', () => {
    const r = extractCertData(
      'COMMERCIAL DRIVERS LICENSE\nIssued: 01/15/2024\nExpires: 01/15/2028',
      certTypes
    )
    expect(r.expiryDate).toBe('2028-01-15')
    expect(r.issueDate).toBe('2024-01-15')
    expect(r.certTypeId).toBe('1')
    expect(r.confidence).toBeGreaterThan(50)
  })

  it('falls back to latest future date as expiry', () => {
    const r = extractCertData('Certificate valid 03/10/2020 through 03/10/2030', certTypes)
    expect(r.expiryDate).toBe('2030-03-10')
  })

  it('never sets issue == expiry from a single date', () => {
    const r = extractCertData('Expires 06/30/2027', certTypes)
    expect(r.expiryDate).toBe('2027-06-30')
    expect(r.issueDate).toBeNull()
  })
})

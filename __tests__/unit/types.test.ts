import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest'
import { getCertStatus, getDaysUntilExpiry, PLAN_LIMITS } from '@/types'

describe('getCertStatus', () => {
  beforeEach(() => {
    vi.useFakeTimers()
    vi.setSystemTime(new Date('2025-06-15T12:00:00Z'))
  })

  afterEach(() => {
    vi.useRealTimers()
  })

  it('returns "expired" for a date in the past', () => {
    expect(getCertStatus('2025-06-14')).toBe('expired')
  })

  it('returns "expired" for a date far in the past', () => {
    expect(getCertStatus('2024-01-01')).toBe('expired')
  })

  it('returns "expiring_soon" for a date exactly 90 days away', () => {
    expect(getCertStatus('2025-09-13')).toBe('expiring_soon')
  })

  it('returns "expiring_soon" for a date 1 day away', () => {
    expect(getCertStatus('2025-06-16')).toBe('expiring_soon')
  })

  it('returns "expiring_soon" for a date expiring today (0 days)', () => {
    expect(getCertStatus('2025-06-15')).toBe('expiring_soon')
  })

  it('returns "valid" for a date 91 days away', () => {
    expect(getCertStatus('2025-09-14')).toBe('valid')
  })

  it('returns "valid" for a date 365 days away', () => {
    expect(getCertStatus('2026-06-15')).toBe('valid')
  })
})

describe('getDaysUntilExpiry', () => {
  beforeEach(() => {
    vi.useFakeTimers()
    vi.setSystemTime(new Date('2025-06-15T12:00:00Z'))
  })

  afterEach(() => {
    vi.useRealTimers()
  })

  it('returns negative number for an expired cert', () => {
    expect(getDaysUntilExpiry('2025-06-10')).toBeLessThan(0)
  })

  it('returns 0 for a cert expiring today', () => {
    expect(Math.abs(getDaysUntilExpiry('2025-06-15'))).toBe(0)
  })

  it('returns positive number for a future expiry', () => {
    expect(getDaysUntilExpiry('2025-06-20')).toBeGreaterThan(0)
  })

  it('returns correct value for exactly 30 days out', () => {
    expect(getDaysUntilExpiry('2025-07-15')).toBe(30)
  })
})

describe('PLAN_LIMITS', () => {
  it('has limits for all 5 plan tiers', () => {
    expect(Object.keys(PLAN_LIMITS)).toHaveLength(5)
    expect(PLAN_LIMITS).toHaveProperty('trial')
    expect(PLAN_LIMITS).toHaveProperty('starter')
    expect(PLAN_LIMITS).toHaveProperty('pro')
    expect(PLAN_LIMITS).toHaveProperty('business')
    expect(PLAN_LIMITS).toHaveProperty('enterprise')
  })

  it('trial limit is 10', () => {
    expect(PLAN_LIMITS.trial).toBe(10)
  })

  it('business and enterprise plans are unlimited', () => {
    expect(PLAN_LIMITS.business).toBe(Infinity)
    expect(PLAN_LIMITS.enterprise).toBe(Infinity)
  })

  it('limits increase with tier', () => {
    expect(PLAN_LIMITS.trial).toBeLessThan(PLAN_LIMITS.starter)
    expect(PLAN_LIMITS.starter).toBeLessThan(PLAN_LIMITS.pro)
    expect(PLAN_LIMITS.pro).toBeLessThan(PLAN_LIMITS.business)
    expect(PLAN_LIMITS.business).toBeLessThanOrEqual(PLAN_LIMITS.enterprise)
  })
})

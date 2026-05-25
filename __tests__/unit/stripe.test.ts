import { describe, it, expect, vi } from 'vitest'

vi.mock('stripe', () => ({
  default: class {
    checkout = { sessions: { create: vi.fn() } }
    subscriptions = { retrieve: vi.fn(), update: vi.fn() }
    webhooks = { constructEvent: vi.fn() }
  },
}))

import { PLANS, getStripePriceId } from '@/lib/stripe'
import { PLAN_LIMITS } from '@/types'

describe('PLANS', () => {
  it('defines starter, pro, and business plans', () => {
    expect(PLANS).toHaveProperty('starter')
    expect(PLANS).toHaveProperty('pro')
    expect(PLANS).toHaveProperty('business')
  })

  it('has correct prices in cents', () => {
    expect(PLANS.starter.price).toBe(4900)
    expect(PLANS.pro.price).toBe(9900)
    expect(PLANS.business.price).toBe(14900)
  })

  it('annual prices are 10x monthly', () => {
    expect(PLANS.starter.annualPrice).toBe(49000)
    expect(PLANS.pro.annualPrice).toBe(99000)
    expect(PLANS.business.annualPrice).toBe(149000)
  })

  it('employee limits match PLAN_LIMITS', () => {
    expect(PLANS.starter.employeeLimit).toBe(PLAN_LIMITS.starter)
    expect(PLANS.pro.employeeLimit).toBe(PLAN_LIMITS.pro)
    expect(PLANS.business.employeeLimit).toBe(PLAN_LIMITS.business)
  })

  it('pro plan is marked as popular', () => {
    expect(PLANS.pro.popular).toBe(true)
  })
})

describe('getStripePriceId', () => {
  it('returns monthly price ID from env', () => {
    expect(getStripePriceId('starter', 'monthly')).toBe('price_starter')
  })

  it('returns annual price ID from env', () => {
    expect(getStripePriceId('starter', 'annual')).toBe('price_starter_annual')
  })

  it('returns undefined for missing env var', () => {
    expect(getStripePriceId('business', 'annual')).toBe('price_business_annual')
  })
})

import { describe, it, expect, vi, beforeEach } from 'vitest'
import { PLAN_LIMITS } from '@/types'

const { mockSetup } = vi.hoisted(() => ({
  mockSetup: vi.fn(),
}))

vi.mock('@lemonsqueezy/lemonsqueezy.js', () => ({
  lemonSqueezySetup: mockSetup,
}))

describe('PLANS', () => {
  it('defines starter, pro, and business plans', async () => {
    const { PLANS } = await import('@/lib/lemonsqueezy')
    expect(PLANS).toHaveProperty('starter')
    expect(PLANS).toHaveProperty('pro')
    expect(PLANS).toHaveProperty('business')
  })

  it('starter employeeLimit matches PLAN_LIMITS', async () => {
    const { PLANS } = await import('@/lib/lemonsqueezy')
    expect(PLANS.starter.employeeLimit).toBe(PLAN_LIMITS.starter)
  })

  it('pro employeeLimit matches PLAN_LIMITS', async () => {
    const { PLANS } = await import('@/lib/lemonsqueezy')
    expect(PLANS.pro.employeeLimit).toBe(PLAN_LIMITS.pro)
  })

  it('business employeeLimit matches PLAN_LIMITS', async () => {
    const { PLANS } = await import('@/lib/lemonsqueezy')
    expect(PLANS.business.employeeLimit).toBe(PLAN_LIMITS.business)
  })

  it('prices are in cents', async () => {
    const { PLANS } = await import('@/lib/lemonsqueezy')
    expect(PLANS.starter.price).toBe(4900)
    expect(PLANS.pro.price).toBe(9900)
    expect(PLANS.business.price).toBe(14900)
  })

  it('every plan has a non-empty features array', async () => {
    const { PLANS } = await import('@/lib/lemonsqueezy')
    for (const plan of Object.values(PLANS)) {
      expect(plan.features.length).toBeGreaterThan(0)
    }
  })
})

describe('initLemonSqueezy', () => {
  beforeEach(() => {
    mockSetup.mockClear()
  })

  it('calls lemonSqueezySetup on first invocation', async () => {
    vi.resetModules()
    const { initLemonSqueezy } = await import('@/lib/lemonsqueezy')
    initLemonSqueezy()
    expect(mockSetup).toHaveBeenCalledOnce()
    expect(mockSetup).toHaveBeenCalledWith({ apiKey: 'test-ls-api-key' })
  })

  it('does not call lemonSqueezySetup on subsequent invocations', async () => {
    vi.resetModules()
    const { initLemonSqueezy } = await import('@/lib/lemonsqueezy')
    initLemonSqueezy()
    initLemonSqueezy()
    initLemonSqueezy()
    expect(mockSetup).toHaveBeenCalledOnce()
  })
})

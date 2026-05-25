import { describe, it, expect, vi, beforeEach } from 'vitest'
import { NextRequest } from 'next/server'

const { mockCreateClient, mockSubscriptionsRetrieve, mockSubscriptionsUpdate } = vi.hoisted(() => ({
  mockCreateClient: vi.fn(),
  mockSubscriptionsRetrieve: vi.fn(),
  mockSubscriptionsUpdate: vi.fn(),
}))

vi.mock('@/lib/supabase/server', () => ({
  createClient: mockCreateClient,
}))

vi.mock('stripe', () => ({
  default: class {
    subscriptions = { retrieve: mockSubscriptionsRetrieve, update: mockSubscriptionsUpdate }
  },
}))

import { POST } from '@/app/api/billing/portal/route'

function makeRequest(body: Record<string, unknown>): NextRequest {
  return new NextRequest('http://localhost/api/billing/portal', {
    method: 'POST',
    body: JSON.stringify(body),
    headers: { 'Content-Type': 'application/json' },
  })
}

function createChainableMock(result: { data: unknown }) {
  const chain = {
    select: vi.fn().mockReturnThis(),
    eq: vi.fn().mockReturnThis(),
    update: vi.fn().mockReturnThis(),
    single: vi.fn().mockResolvedValue(result),
  }
  return chain
}

describe('POST /api/billing/portal', () => {
  beforeEach(() => {
    mockCreateClient.mockReset()
    mockSubscriptionsRetrieve.mockReset()
    mockSubscriptionsUpdate.mockReset()
  })

  it('returns 401 when user is not authenticated', async () => {
    mockCreateClient.mockResolvedValue({
      auth: { getUser: vi.fn().mockResolvedValue({ data: { user: null } }) },
      from: vi.fn(),
    })
    const res = await POST(makeRequest({}))
    expect(res.status).toBe(401)
  })

  it('returns 404 when profile not found', async () => {
    const profileChain = createChainableMock({ data: null })
    mockCreateClient.mockResolvedValue({
      auth: { getUser: vi.fn().mockResolvedValue({ data: { user: { id: 'u1' } } }) },
      from: vi.fn().mockReturnValue(profileChain),
    })
    const res = await POST(makeRequest({}))
    expect(res.status).toBe(404)
  })

  it('returns 404 when company has no subscription', async () => {
    const callCount = { n: 0 }
    const profileChain = createChainableMock({ data: { company_id: 'c1', role: 'admin' } })
    const companyChain = createChainableMock({ data: { stripe_subscription_id: null } })

    mockCreateClient.mockResolvedValue({
      auth: { getUser: vi.fn().mockResolvedValue({ data: { user: { id: 'u1' } } }) },
      from: vi.fn(() => {
        callCount.n++
        return callCount.n === 1 ? profileChain : companyChain
      }),
    })

    const res = await POST(makeRequest({}))
    expect(res.status).toBe(404)
  })

  it('cancels subscription and resets company to trial', async () => {
    const callCount = { n: 0 }
    const profileChain = createChainableMock({ data: { company_id: 'c1', role: 'admin' } })
    const companyChain = createChainableMock({ data: { stripe_subscription_id: 'sub_123', stripe_customer_id: 'cus_123' } })
    const updateChain = {
      update: vi.fn().mockReturnThis(),
      eq: vi.fn().mockResolvedValue({ data: null }),
    }

    mockCreateClient.mockResolvedValue({
      auth: { getUser: vi.fn().mockResolvedValue({ data: { user: { id: 'u1' } } }) },
      from: vi.fn(() => {
        callCount.n++
        if (callCount.n === 1) return profileChain
        if (callCount.n === 2) return companyChain
        return updateChain
      }),
    })
    mockSubscriptionsUpdate.mockResolvedValue({})

    const res = await POST(makeRequest({ action: 'cancel' }))
    const json = await res.json()

    expect(json.cancelled).toBe(true)
    expect(mockSubscriptionsUpdate).toHaveBeenCalledWith('sub_123', { cancel_at_period_end: true })
    expect(updateChain.update).toHaveBeenCalledWith({
      plan_tier: 'trial',
      stripe_subscription_id: null,
    })
  })

  it('returns subscription status for non-cancel action', async () => {
    const callCount = { n: 0 }
    const profileChain = createChainableMock({ data: { company_id: 'c1', role: 'admin' } })
    const companyChain = createChainableMock({ data: { stripe_subscription_id: 'sub_123', stripe_customer_id: 'cus_123' } })

    mockCreateClient.mockResolvedValue({
      auth: { getUser: vi.fn().mockResolvedValue({ data: { user: { id: 'u1' } } }) },
      from: vi.fn(() => {
        callCount.n++
        return callCount.n === 1 ? profileChain : companyChain
      }),
    })
    mockSubscriptionsRetrieve.mockResolvedValue({
      status: 'active',
      items: { data: [{ current_period_end: 1752624000 }] },
    })

    const res = await POST(makeRequest({ action: 'status' }))
    const json = await res.json()

    expect(json.status).toBe('active')
    expect(json.currentPeriodEnd).toBeDefined()
  })
})

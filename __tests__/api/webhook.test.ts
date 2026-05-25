import { describe, it, expect, vi, beforeEach } from 'vitest'
import { NextRequest } from 'next/server'

const { mockFrom, mockConstructEvent } = vi.hoisted(() => ({
  mockFrom: vi.fn(),
  mockConstructEvent: vi.fn(),
}))

vi.mock('@supabase/ssr', () => ({
  createServerClient: vi.fn(() => ({
    from: mockFrom,
  })),
}))

vi.mock('stripe', () => ({
  default: class {
    webhooks = { constructEvent: mockConstructEvent }
  },
}))

import { POST } from '@/app/api/webhooks/stripe/route'

function makeRequest(body: string): NextRequest {
  return new NextRequest('http://localhost/api/webhooks/stripe', {
    method: 'POST',
    body,
    headers: {
      'Content-Type': 'application/json',
      'stripe-signature': 'sig_test',
    },
  })
}

describe('POST /api/webhooks/stripe', () => {
  let mockUpdateChain: { update: ReturnType<typeof vi.fn>; eq: ReturnType<typeof vi.fn> }

  beforeEach(() => {
    mockUpdateChain = {
      update: vi.fn(),
      eq: vi.fn().mockResolvedValue({ data: null, error: null }),
    }
    mockUpdateChain.update.mockReturnValue(mockUpdateChain)
    mockFrom.mockReturnValue(mockUpdateChain)
    mockFrom.mockClear()
    mockConstructEvent.mockReset()
  })

  it('returns 400 when signature is invalid', async () => {
    mockConstructEvent.mockImplementation(() => { throw new Error('Invalid signature') })
    const res = await POST(makeRequest('{}'))
    expect(res.status).toBe(400)
  })

  it('updates company on checkout.session.completed', async () => {
    mockConstructEvent.mockReturnValue({
      type: 'checkout.session.completed',
      data: {
        object: {
          metadata: { company_id: 'comp-123', plan_key: 'pro' },
          customer: 'cus_123',
          subscription: 'sub_456',
        },
      },
    })

    const res = await POST(makeRequest('{}'))
    const json = await res.json()

    expect(res.status).toBe(200)
    expect(json.received).toBe(true)
    expect(mockFrom).toHaveBeenCalledWith('companies')
    expect(mockUpdateChain.update).toHaveBeenCalledWith({
      stripe_customer_id: 'cus_123',
      stripe_subscription_id: 'sub_456',
      plan_tier: 'pro',
    })
  })

  it('updates plan on customer.subscription.updated with active status', async () => {
    mockConstructEvent.mockReturnValue({
      type: 'customer.subscription.updated',
      data: {
        object: {
          metadata: { company_id: 'comp-123', plan_key: 'business' },
          status: 'active',
        },
      },
    })

    await POST(makeRequest('{}'))
    expect(mockUpdateChain.update).toHaveBeenCalledWith({ plan_tier: 'business' })
  })

  it('updates plan on customer.subscription.updated with trialing status', async () => {
    mockConstructEvent.mockReturnValue({
      type: 'customer.subscription.updated',
      data: {
        object: {
          metadata: { company_id: 'comp-123', plan_key: 'pro' },
          status: 'trialing',
        },
      },
    })

    await POST(makeRequest('{}'))
    expect(mockUpdateChain.update).toHaveBeenCalledWith({ plan_tier: 'pro' })
  })

  it('does NOT update company when subscription status is past_due', async () => {
    mockConstructEvent.mockReturnValue({
      type: 'customer.subscription.updated',
      data: {
        object: {
          metadata: { company_id: 'comp-123', plan_key: 'pro' },
          status: 'past_due',
        },
      },
    })

    await POST(makeRequest('{}'))
    expect(mockUpdateChain.update).not.toHaveBeenCalled()
  })

  it('resets company to trial on customer.subscription.deleted', async () => {
    mockConstructEvent.mockReturnValue({
      type: 'customer.subscription.deleted',
      data: {
        object: {
          metadata: { company_id: 'comp-123' },
        },
      },
    })

    await POST(makeRequest('{}'))
    expect(mockUpdateChain.update).toHaveBeenCalledWith({
      plan_tier: 'trial',
      stripe_subscription_id: null,
    })
  })

  it('handles invoice.payment_failed without error', async () => {
    mockConstructEvent.mockReturnValue({
      type: 'invoice.payment_failed',
      data: {
        object: {
          subscription: 'sub_123',
        },
      },
    })

    const res = await POST(makeRequest('{}'))
    expect(res.status).toBe(200)
  })

  it('defaults to starter when plan_key is missing from metadata', async () => {
    mockConstructEvent.mockReturnValue({
      type: 'checkout.session.completed',
      data: {
        object: {
          metadata: { company_id: 'comp-123' },
          customer: 'cus_123',
          subscription: 'sub_456',
        },
      },
    })

    await POST(makeRequest('{}'))
    expect(mockUpdateChain.update).toHaveBeenCalledWith(
      expect.objectContaining({ plan_tier: 'starter' })
    )
  })

  it('does nothing when metadata has no company_id', async () => {
    mockConstructEvent.mockReturnValue({
      type: 'checkout.session.completed',
      data: {
        object: {
          metadata: {},
          customer: 'cus_123',
          subscription: 'sub_456',
        },
      },
    })

    const res = await POST(makeRequest('{}'))
    expect(res.status).toBe(200)
    expect(mockUpdateChain.update).not.toHaveBeenCalled()
  })
})

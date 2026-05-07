import { describe, it, expect, vi, beforeEach } from 'vitest'
import { NextRequest } from 'next/server'
import crypto from 'crypto'

const { mockFrom } = vi.hoisted(() => ({
  mockFrom: vi.fn(),
}))

vi.mock('@supabase/ssr', () => ({
  createServerClient: vi.fn(() => ({
    from: mockFrom,
  })),
}))

import { POST } from '@/app/api/webhooks/lemonsqueezy/route'

function signPayload(body: string): string {
  return crypto
    .createHmac('sha256', process.env.LEMONSQUEEZY_WEBHOOK_SECRET!)
    .update(body)
    .digest('hex')
}

function makeWebhookBody(eventName: string, overrides: {
  customData?: Record<string, string>
  status?: string
  customerId?: number
  subscriptionId?: number
} = {}) {
  return JSON.stringify({
    meta: {
      event_name: eventName,
      custom_data: overrides.customData || { company_id: 'comp-123', plan_key: 'pro' },
    },
    data: {
      id: overrides.subscriptionId || 999,
      attributes: {
        customer_id: overrides.customerId || 555,
        status: overrides.status || 'active',
      },
    },
  })
}

function makeRequest(body: string, signature?: string): NextRequest {
  const headers: Record<string, string> = { 'Content-Type': 'application/json' }
  if (signature) headers['x-signature'] = signature
  return new NextRequest('http://localhost/api/webhooks/lemonsqueezy', {
    method: 'POST',
    body,
    headers,
  })
}

describe('POST /api/webhooks/lemonsqueezy', () => {
  let mockUpdateChain: { update: ReturnType<typeof vi.fn>; eq: ReturnType<typeof vi.fn> }

  beforeEach(() => {
    mockUpdateChain = {
      update: vi.fn(),
      eq: vi.fn().mockResolvedValue({ data: null, error: null }),
    }
    mockUpdateChain.update.mockReturnValue(mockUpdateChain)
    mockFrom.mockReturnValue(mockUpdateChain)
    mockFrom.mockClear()
  })

  it('returns 400 when x-signature header is missing', async () => {
    const body = makeWebhookBody('subscription_created')
    const res = await POST(makeRequest(body))
    expect(res.status).toBe(400)
  })

  it('returns 400 when signature is invalid', async () => {
    const body = makeWebhookBody('subscription_created')
    const res = await POST(makeRequest(body, 'invalid-signature'))
    expect(res.status).toBe(400)
  })

  it('updates company on subscription_created with active status', async () => {
    const body = makeWebhookBody('subscription_created', { status: 'active' })
    const sig = signPayload(body)
    const res = await POST(makeRequest(body, sig))
    const json = await res.json()

    expect(res.status).toBe(200)
    expect(json.received).toBe(true)
    expect(mockFrom).toHaveBeenCalledWith('companies')
    expect(mockUpdateChain.update).toHaveBeenCalledWith({
      ls_customer_id: '555',
      ls_subscription_id: '999',
      plan_tier: 'pro',
    })
  })

  it('updates company on subscription_created with trialing status', async () => {
    const body = makeWebhookBody('subscription_created', { status: 'trialing' })
    const sig = signPayload(body)
    await POST(makeRequest(body, sig))

    expect(mockUpdateChain.update).toHaveBeenCalledWith(
      expect.objectContaining({ plan_tier: 'pro' })
    )
  })

  it('does NOT update company when status is past_due', async () => {
    const body = makeWebhookBody('subscription_updated', { status: 'past_due' })
    const sig = signPayload(body)
    await POST(makeRequest(body, sig))

    expect(mockUpdateChain.update).not.toHaveBeenCalled()
  })

  it('resets company to trial on subscription_cancelled', async () => {
    const body = makeWebhookBody('subscription_cancelled')
    const sig = signPayload(body)
    await POST(makeRequest(body, sig))

    expect(mockUpdateChain.update).toHaveBeenCalledWith({
      plan_tier: 'trial',
      ls_subscription_id: null,
    })
  })

  it('resets company to trial on subscription_expired', async () => {
    const body = makeWebhookBody('subscription_expired')
    const sig = signPayload(body)
    await POST(makeRequest(body, sig))

    expect(mockUpdateChain.update).toHaveBeenCalledWith({
      plan_tier: 'trial',
      ls_subscription_id: null,
    })
  })

  it('handles subscription_payment_failed without error', async () => {
    const body = makeWebhookBody('subscription_payment_failed')
    const sig = signPayload(body)
    const res = await POST(makeRequest(body, sig))
    expect(res.status).toBe(200)
  })

  it('defaults to starter when plan_key is missing from custom_data', async () => {
    const body = JSON.stringify({
      meta: {
        event_name: 'subscription_created',
        custom_data: { company_id: 'comp-123' },
      },
      data: {
        id: 999,
        attributes: { customer_id: 555, status: 'active' },
      },
    })
    const sig = signPayload(body)
    await POST(makeRequest(body, sig))

    expect(mockUpdateChain.update).toHaveBeenCalledWith(
      expect.objectContaining({ plan_tier: 'starter' })
    )
  })

  it('does nothing when custom_data has no company_id', async () => {
    const body = JSON.stringify({
      meta: {
        event_name: 'subscription_created',
        custom_data: {},
      },
      data: {
        id: 999,
        attributes: { customer_id: 555, status: 'active' },
      },
    })
    const sig = signPayload(body)
    const res = await POST(makeRequest(body, sig))

    expect(res.status).toBe(200)
    expect(mockUpdateChain.update).not.toHaveBeenCalled()
  })
})

import { describe, it, expect, vi, beforeEach } from 'vitest'
import { NextRequest } from 'next/server'
import { createMockSupabase } from '../helpers'

const { mockCreateClient, mockCreateCheckout } = vi.hoisted(() => ({
  mockCreateClient: vi.fn(),
  mockCreateCheckout: vi.fn(),
}))

vi.mock('@/lib/supabase/server', () => ({
  createClient: mockCreateClient,
}))

vi.mock('@lemonsqueezy/lemonsqueezy.js', () => ({
  lemonSqueezySetup: vi.fn(),
  createCheckout: mockCreateCheckout,
}))

import { POST } from '@/app/api/billing/checkout/route'

function makeRequest(body: Record<string, unknown>): NextRequest {
  return new NextRequest('http://localhost/api/billing/checkout', {
    method: 'POST',
    body: JSON.stringify(body),
    headers: { 'Content-Type': 'application/json' },
  })
}

describe('POST /api/billing/checkout', () => {
  beforeEach(() => {
    mockCreateClient.mockReset()
    mockCreateCheckout.mockReset()
  })

  it('returns 401 when user is not authenticated', async () => {
    mockCreateClient.mockResolvedValue(createMockSupabase({ user: null }))
    const res = await POST(makeRequest({ planKey: 'starter' }))
    expect(res.status).toBe(401)
  })

  it('returns 404 when profile is not found', async () => {
    mockCreateClient.mockResolvedValue(createMockSupabase({
      user: { id: 'u1', email: 'test@test.com' },
      tables: { profiles: { data: null } },
    }))
    const res = await POST(makeRequest({ planKey: 'starter' }))
    expect(res.status).toBe(404)
  })

  it('returns 403 when user is not admin', async () => {
    mockCreateClient.mockResolvedValue(createMockSupabase({
      user: { id: 'u1', email: 'test@test.com' },
      tables: { profiles: { data: { company_id: 'c1', role: 'viewer' } } },
    }))
    const res = await POST(makeRequest({ planKey: 'starter' }))
    expect(res.status).toBe(403)
  })

  it('returns 400 for an invalid planKey', async () => {
    mockCreateClient.mockResolvedValue(createMockSupabase({
      user: { id: 'u1', email: 'test@test.com' },
      tables: { profiles: { data: { company_id: 'c1', role: 'admin' } } },
    }))
    const res = await POST(makeRequest({ planKey: 'invalid' }))
    expect(res.status).toBe(400)
  })

  it('returns 500 when variant env var is missing', async () => {
    const origVar = process.env.LEMONSQUEEZY_VARIANT_ID_STARTER
    delete process.env.LEMONSQUEEZY_VARIANT_ID_STARTER

    mockCreateClient.mockResolvedValue(createMockSupabase({
      user: { id: 'u1', email: 'test@test.com' },
      tables: { profiles: { data: { company_id: 'c1', role: 'admin' } } },
    }))

    const res = await POST(makeRequest({ planKey: 'starter' }))
    expect(res.status).toBe(500)
    const json = await res.json()
    expect(json.error).toBe('Plan not configured')

    process.env.LEMONSQUEEZY_VARIANT_ID_STARTER = origVar
  })

  it('returns checkout URL on success', async () => {
    mockCreateClient.mockResolvedValue(createMockSupabase({
      user: { id: 'u1', email: 'test@test.com' },
      tables: { profiles: { data: { company_id: 'c1', role: 'admin' } } },
    }))
    mockCreateCheckout.mockResolvedValue({
      data: { data: { attributes: { url: 'https://checkout.lemonsqueezy.com/abc' } } },
      error: null,
    })

    const res = await POST(makeRequest({ planKey: 'starter' }))
    expect(res.status).toBe(200)
    const json = await res.json()
    expect(json.url).toBe('https://checkout.lemonsqueezy.com/abc')
  })

  it('passes correct custom data to createCheckout', async () => {
    mockCreateClient.mockResolvedValue(createMockSupabase({
      user: { id: 'u1', email: 'user@test.com' },
      tables: { profiles: { data: { company_id: 'my-company', role: 'admin' } } },
    }))
    mockCreateCheckout.mockResolvedValue({
      data: { data: { attributes: { url: 'https://checkout.url' } } },
      error: null,
    })

    await POST(makeRequest({ planKey: 'pro' }))

    expect(mockCreateCheckout).toHaveBeenCalledWith(
      '12345',
      'variant-pro',
      expect.objectContaining({
        checkoutData: expect.objectContaining({
          email: 'user@test.com',
          custom: { company_id: 'my-company', plan_key: 'pro' },
        }),
      })
    )
  })

  it('returns 500 when LemonSqueezy returns an error', async () => {
    mockCreateClient.mockResolvedValue(createMockSupabase({
      user: { id: 'u1', email: 'test@test.com' },
      tables: { profiles: { data: { company_id: 'c1', role: 'admin' } } },
    }))
    mockCreateCheckout.mockResolvedValue({
      data: null,
      error: { message: 'Store not active' },
    })

    const res = await POST(makeRequest({ planKey: 'starter' }))
    expect(res.status).toBe(500)
    const json = await res.json()
    expect(json.error).toBe('Store not active')
  })
})

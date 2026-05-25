import { describe, it, expect, vi, beforeEach } from 'vitest'
import { NextRequest } from 'next/server'
import { createMockSupabase } from '../helpers'

const { mockCreateClient, mockSessionsCreate } = vi.hoisted(() => ({
  mockCreateClient: vi.fn(),
  mockSessionsCreate: vi.fn(),
}))

vi.mock('@/lib/supabase/server', () => ({
  createClient: mockCreateClient,
}))

vi.mock('stripe', () => ({
  default: class {
    checkout = { sessions: { create: mockSessionsCreate } }
  },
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
    mockSessionsCreate.mockReset()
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

  it('returns 500 when price env var is missing', async () => {
    const origVar = process.env.STRIPE_PRICE_ID_STARTER
    delete process.env.STRIPE_PRICE_ID_STARTER

    mockCreateClient.mockResolvedValue(createMockSupabase({
      user: { id: 'u1', email: 'test@test.com' },
      tables: { profiles: { data: { company_id: 'c1', role: 'admin' } } },
    }))

    const res = await POST(makeRequest({ planKey: 'starter' }))
    expect(res.status).toBe(500)
    const json = await res.json()
    expect(json.error).toBe('Plan not configured')

    process.env.STRIPE_PRICE_ID_STARTER = origVar
  })

  it('returns checkout URL on success', async () => {
    mockCreateClient.mockResolvedValue(createMockSupabase({
      user: { id: 'u1', email: 'test@test.com' },
      tables: {
        profiles: { data: { company_id: 'c1', role: 'admin' } },
        companies: { data: { stripe_customer_id: null } },
      },
    }))
    mockSessionsCreate.mockResolvedValue({
      url: 'https://checkout.stripe.com/abc',
    })

    const res = await POST(makeRequest({ planKey: 'starter' }))
    expect(res.status).toBe(200)
    const json = await res.json()
    expect(json.url).toBe('https://checkout.stripe.com/abc')
  })

  it('returns 500 when Stripe throws an error', async () => {
    mockCreateClient.mockResolvedValue(createMockSupabase({
      user: { id: 'u1', email: 'test@test.com' },
      tables: {
        profiles: { data: { company_id: 'c1', role: 'admin' } },
        companies: { data: { stripe_customer_id: null } },
      },
    }))
    mockSessionsCreate.mockRejectedValue(new Error('Card declined'))

    const res = await POST(makeRequest({ planKey: 'starter' }))
    expect(res.status).toBe(500)
    const json = await res.json()
    expect(json.error).toBe('Card declined')
  })
})

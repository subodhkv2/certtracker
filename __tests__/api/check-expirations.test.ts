import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { NextRequest } from 'next/server'

const { mockCreateServerClient, mockEmailSend } = vi.hoisted(() => ({
  mockCreateServerClient: vi.fn(),
  mockEmailSend: vi.fn().mockResolvedValue({ id: 'email-1' }),
}))

vi.mock('@supabase/ssr', () => ({
  createServerClient: mockCreateServerClient,
}))

vi.mock('resend', () => {
  return {
    Resend: class {
      emails = { send: mockEmailSend }
    },
  }
})

import { GET } from '@/app/api/cron/check-expirations/route'

function makeRequest(token?: string): NextRequest {
  const headers: Record<string, string> = {}
  if (token) headers['authorization'] = `Bearer ${token}`
  return new NextRequest('http://localhost/api/cron/check-expirations', { headers })
}

describe('GET /api/cron/check-expirations', () => {
  let mockFrom: ReturnType<typeof vi.fn>

  beforeEach(() => {
    vi.useFakeTimers()
    vi.setSystemTime(new Date('2025-06-15T12:00:00Z'))
    mockEmailSend.mockClear()
    mockFrom = vi.fn()
    mockCreateServerClient.mockReturnValue({
      from: mockFrom,
    })
  })

  afterEach(() => {
    vi.useRealTimers()
  })

  it('returns 401 without correct bearer token', async () => {
    const res = await GET(makeRequest())
    expect(res.status).toBe(401)
  })

  it('returns 401 with wrong bearer token', async () => {
    const res = await GET(makeRequest('wrong-token'))
    expect(res.status).toBe(401)
  })

  it('returns success with 0 reminders when no certs are expiring', async () => {
    const certChain = {
      select: vi.fn().mockReturnThis(),
      eq: vi.fn().mockReturnThis(),
      then: (resolve: (v: unknown) => void) => resolve({ data: [] }),
    }
    mockFrom.mockReturnValue(certChain)

    const res = await GET(makeRequest('test-cron-secret'))
    const json = await res.json()

    expect(json.success).toBe(true)
    expect(json.remindersSent).toBe(0)
  })

  it('sends email for an expiring cert and logs it', async () => {
    const callTracker = { n: 0 }

    mockFrom.mockImplementation((table: string) => {
      callTracker.n++

      if (table === 'certifications') {
        return {
          select: vi.fn().mockReturnThis(),
          eq: vi.fn().mockReturnValue({
            then: (resolve: (v: unknown) => void) => resolve({
              data: [{
                id: 'cert-1',
                expiry_date: '2025-09-13',
                custom_name: 'CDL License',
                cert_type: null,
                employee: { first_name: 'John', last_name: 'Doe', email: 'john@example.com' },
                company: { name: 'Test Trucking' },
                company_id: 'c1',
              }],
            }),
          }),
        }
      }

      if (table === 'reminder_logs') {
        const chain = {
          select: vi.fn().mockReturnThis(),
          eq: vi.fn().mockReturnThis(),
          insert: vi.fn().mockReturnThis(),
          then: (resolve: (v: unknown) => void) => resolve({ data: [] }),
        }
        return chain
      }

      if (table === 'profiles') {
        return {
          select: vi.fn().mockReturnThis(),
          eq: vi.fn().mockReturnThis(),
          then: (resolve: (v: unknown) => void) => resolve({
            data: [{ email: 'admin@test.com' }],
          }),
        }
      }

      return { select: vi.fn().mockReturnThis(), eq: vi.fn().mockReturnThis() }
    })

    const res = await GET(makeRequest('test-cron-secret'))
    const json = await res.json()

    expect(json.success).toBe(true)
    expect(mockEmailSend).toHaveBeenCalled()
    const emailCall = mockEmailSend.mock.calls[0][0]
    expect(emailCall.from).toContain('CertTracker')
    expect(emailCall.to).toContain('john@example.com')
    expect(emailCall.to).toContain('admin@test.com')
    expect(emailCall.subject).toContain('CDL License')
  })

  it('skips cert that already has a reminder_log entry', async () => {
    mockFrom.mockImplementation((table: string) => {
      if (table === 'certifications') {
        return {
          select: vi.fn().mockReturnThis(),
          eq: vi.fn().mockReturnValue({
            then: (resolve: (v: unknown) => void) => resolve({
              data: [{
                id: 'cert-1',
                expiry_date: '2025-09-13',
                custom_name: 'CDL',
                cert_type: null,
                employee: { first_name: 'John', last_name: 'Doe', email: 'john@example.com' },
                company: { name: 'Test Co' },
                company_id: 'c1',
              }],
            }),
          }),
        }
      }

      if (table === 'reminder_logs') {
        return {
          select: vi.fn().mockReturnThis(),
          eq: vi.fn().mockReturnThis(),
          then: (resolve: (v: unknown) => void) => resolve({
            data: [{ channel: 'email', recipient_email: 'john@example.com' }],
          }),
        }
      }

      return { select: vi.fn().mockReturnThis(), eq: vi.fn().mockReturnThis() }
    })

    const res = await GET(makeRequest('test-cron-secret'))
    const json = await res.json()

    expect(json.remindersSent).toBe(0)
    expect(mockEmailSend).not.toHaveBeenCalled()
  })

  it('skips when no recipients exist', async () => {
    mockFrom.mockImplementation((table: string) => {
      if (table === 'certifications') {
        return {
          select: vi.fn().mockReturnThis(),
          eq: vi.fn().mockReturnValue({
            then: (resolve: (v: unknown) => void) => resolve({
              data: [{
                id: 'cert-1',
                expiry_date: '2025-09-13',
                custom_name: 'CDL',
                cert_type: null,
                employee: { first_name: 'John', last_name: 'Doe', email: null },
                company: { name: 'Test Co' },
                company_id: 'c1',
              }],
            }),
          }),
        }
      }

      if (table === 'reminder_logs') {
        return {
          select: vi.fn().mockReturnThis(),
          eq: vi.fn().mockReturnThis(),
          then: (resolve: (v: unknown) => void) => resolve({ data: [] }),
        }
      }

      if (table === 'profiles') {
        return {
          select: vi.fn().mockReturnThis(),
          eq: vi.fn().mockReturnThis(),
          then: (resolve: (v: unknown) => void) => resolve({ data: [] }),
        }
      }

      return { select: vi.fn().mockReturnThis(), eq: vi.fn().mockReturnThis() }
    })

    const res = await GET(makeRequest('test-cron-secret'))
    const json = await res.json()

    expect(json.remindersSent).toBe(0)
    expect(mockEmailSend).not.toHaveBeenCalled()
  })
})

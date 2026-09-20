import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { NextRequest } from 'next/server'

const { mockCreateClient, mockAutoTable, mockOutput } = vi.hoisted(() => {
  const mockOutput = vi.fn().mockReturnValue(new ArrayBuffer(100))
  return {
    mockCreateClient: vi.fn(),
    mockAutoTable: vi.fn(),
    mockOutput,
  }
})

vi.mock('@/lib/supabase/server', () => ({
  createClient: mockCreateClient,
}))

vi.mock('jspdf', () => ({
  default: class {
    internal = {
      pageSize: {
        getWidth: () => 210,
        getHeight: () => 297,
      },
    }
    setFillColor = vi.fn()
    rect = vi.fn()
    setTextColor = vi.fn()
    setFontSize = vi.fn()
    setFont = vi.fn()
    text = vi.fn()
    getNumberOfPages = vi.fn().mockReturnValue(1)
    setPage = vi.fn()
    setDrawColor = vi.fn()
    line = vi.fn()
    roundedRect = vi.fn()
    circle = vi.fn()
    output = mockOutput
  },
}))

vi.mock('jspdf-autotable', () => ({ default: mockAutoTable }))

import { GET } from '@/app/api/reports/generate/route'

function createChainableMock(result: { data: unknown }, opts?: { thenable?: boolean }) {
  const chain: Record<string, unknown> = {
    select: vi.fn().mockReturnThis(),
    eq: vi.fn().mockReturnThis(),
    order: vi.fn().mockReturnThis(),
    range: vi.fn().mockResolvedValue(result),
    single: vi.fn().mockResolvedValue(result),
  }
  if (opts?.thenable) {
    chain.then = (resolve: (v: unknown) => void) => resolve(result)
  }
  return chain
}

describe('GET /api/reports/generate', () => {
  beforeEach(() => {
    mockCreateClient.mockReset()
    mockAutoTable.mockClear()
    vi.useFakeTimers()
    vi.setSystemTime(new Date('2025-06-15T12:00:00Z'))
  })

  afterEach(() => {
    vi.useRealTimers()
  })

  it('returns 401 when user is not authenticated', async () => {
    mockCreateClient.mockResolvedValue({
      auth: { getUser: vi.fn().mockResolvedValue({ data: { user: null } }) },
      from: vi.fn(),
    })
    const req = new NextRequest('http://localhost/api/reports/generate')
    const res = await GET(req)
    expect(res.status).toBe(401)
  })

  it('returns 404 when profile is not found', async () => {
    const chain = createChainableMock({ data: null })
    mockCreateClient.mockResolvedValue({
      auth: { getUser: vi.fn().mockResolvedValue({ data: { user: { id: 'u1' } } }) },
      from: vi.fn().mockReturnValue(chain),
    })
    const req = new NextRequest('http://localhost/api/reports/generate')
    const res = await GET(req)
    expect(res.status).toBe(404)
  })

  it('returns a PDF with correct headers', async () => {
    const callCount = { n: 0 }
    const profileChain = createChainableMock({ data: { company_id: 'c1' } })
    const planChain = createChainableMock({ data: { plan_tier: 'trial' } })
    const companyChain = createChainableMock({ data: { name: 'Test Co', industry: 'trucking' } })
    const certsChain = createChainableMock({ data: [] }, { thenable: true })

    mockCreateClient.mockResolvedValue({
      auth: { getUser: vi.fn().mockResolvedValue({ data: { user: { id: 'u1' } } }) },
      from: vi.fn(() => {
        callCount.n++
        if (callCount.n === 1) return profileChain
        if (callCount.n === 2) return planChain
        if (callCount.n === 3) return companyChain
        return certsChain
      }),
    })

    const req = new NextRequest('http://localhost/api/reports/generate')
    const res = await GET(req)

    expect(res.headers.get('Content-Type')).toBe('application/pdf')
    expect(res.headers.get('Content-Disposition')).toContain('compliance-report-')
    expect(res.headers.get('Content-Disposition')).toContain('2025-06-15')
  })

  it('handles empty certification list', async () => {
    const callCount = { n: 0 }
    const profileChain = createChainableMock({ data: { company_id: 'c1' } })
    const planChain = createChainableMock({ data: { plan_tier: 'trial' } })
    const companyChain = createChainableMock({ data: { name: 'Test Co', industry: 'trucking' } })
    const certsChain = createChainableMock({ data: [] }, { thenable: true })

    mockCreateClient.mockResolvedValue({
      auth: { getUser: vi.fn().mockResolvedValue({ data: { user: { id: 'u1' } } }) },
      from: vi.fn(() => {
        callCount.n++
        if (callCount.n === 1) return profileChain
        if (callCount.n === 2) return planChain
        if (callCount.n === 3) return companyChain
        return certsChain
      }),
    })

    const req = new NextRequest('http://localhost/api/reports/generate')
    const res = await GET(req)
    expect(res.status).toBe(200)
    expect(mockAutoTable).toHaveBeenCalledWith(
      expect.anything(),
      expect.objectContaining({ body: [] })
    )
  })
})

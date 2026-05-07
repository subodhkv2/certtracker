import { describe, it, expect, vi, beforeEach } from 'vitest'
import { NextRequest } from 'next/server'

const { mockCreateServerClient } = vi.hoisted(() => ({
  mockCreateServerClient: vi.fn(),
}))

vi.mock('@supabase/ssr', () => ({
  createServerClient: mockCreateServerClient,
}))

import { updateSession } from '@/lib/supabase/middleware'

function makeRequest(path: string): NextRequest {
  return new NextRequest(new URL(path, 'http://localhost'))
}

function mockAuth(user: { id: string } | null) {
  mockCreateServerClient.mockReturnValue({
    auth: {
      getUser: vi.fn().mockResolvedValue({ data: { user } }),
    },
  })
}

describe('updateSession', () => {
  beforeEach(() => {
    mockCreateServerClient.mockReset()
  })

  describe('unauthenticated user', () => {
    beforeEach(() => {
      mockAuth(null)
    })

    it('redirects /dashboard to /login', async () => {
      const res = await updateSession(makeRequest('/dashboard'))
      expect(res.status).toBe(307)
      expect(res.headers.get('location')).toContain('/login')
    })

    it('redirects /employees to /login', async () => {
      const res = await updateSession(makeRequest('/employees'))
      expect(res.status).toBe(307)
      expect(res.headers.get('location')).toContain('/login')
    })

    it('redirects /certifications to /login', async () => {
      const res = await updateSession(makeRequest('/certifications'))
      expect(res.status).toBe(307)
      expect(res.headers.get('location')).toContain('/login')
    })

    it('redirects /reports to /login', async () => {
      const res = await updateSession(makeRequest('/reports'))
      expect(res.status).toBe(307)
      expect(res.headers.get('location')).toContain('/login')
    })

    it('redirects /settings to /login', async () => {
      const res = await updateSession(makeRequest('/settings'))
      expect(res.status).toBe(307)
      expect(res.headers.get('location')).toContain('/login')
    })

    it('does NOT redirect / (marketing page)', async () => {
      const res = await updateSession(makeRequest('/'))
      expect(res.status).toBe(200)
    })

    it('does NOT redirect /login', async () => {
      const res = await updateSession(makeRequest('/login'))
      expect(res.status).toBe(200)
    })

    it('does NOT redirect /signup', async () => {
      const res = await updateSession(makeRequest('/signup'))
      expect(res.status).toBe(200)
    })

    it('does NOT redirect /upload/:token (public upload portal)', async () => {
      const res = await updateSession(makeRequest('/upload/abc123def456'))
      expect(res.status).toBe(200)
    })
  })

  describe('authenticated user', () => {
    beforeEach(() => {
      mockAuth({ id: 'user-1' })
    })

    it('redirects /login to /dashboard', async () => {
      const res = await updateSession(makeRequest('/login'))
      expect(res.status).toBe(307)
      expect(res.headers.get('location')).toContain('/dashboard')
    })

    it('redirects /signup to /dashboard', async () => {
      const res = await updateSession(makeRequest('/signup'))
      expect(res.status).toBe(307)
      expect(res.headers.get('location')).toContain('/dashboard')
    })

    it('does NOT redirect /dashboard', async () => {
      const res = await updateSession(makeRequest('/dashboard'))
      expect(res.status).toBe(200)
    })

    it('does NOT redirect /employees', async () => {
      const res = await updateSession(makeRequest('/employees'))
      expect(res.status).toBe(200)
    })

    it('does NOT redirect /', async () => {
      const res = await updateSession(makeRequest('/'))
      expect(res.status).toBe(200)
    })

    it('does NOT redirect /upload/:token (public upload portal)', async () => {
      const res = await updateSession(makeRequest('/upload/abc123def456'))
      expect(res.status).toBe(200)
    })
  })
})

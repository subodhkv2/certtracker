import { vi } from 'vitest'

interface MockChain {
  select: ReturnType<typeof vi.fn>
  eq: ReturnType<typeof vi.fn>
  order: ReturnType<typeof vi.fn>
  insert: ReturnType<typeof vi.fn>
  update: ReturnType<typeof vi.fn>
  single: ReturnType<typeof vi.fn>
}

export function createMockChain(result: { data: unknown; error?: unknown }): MockChain {
  const chain: MockChain = {
    select: vi.fn(),
    eq: vi.fn(),
    order: vi.fn(),
    insert: vi.fn(),
    update: vi.fn(),
    single: vi.fn().mockResolvedValue(result),
  }
  chain.select.mockReturnValue(chain)
  chain.eq.mockReturnValue(chain)
  chain.order.mockReturnValue(chain)
  chain.insert.mockReturnValue(chain)
  chain.update.mockReturnValue(chain)
  // Make chain itself thenable for queries without .single()
  Object.assign(chain, {
    then: (resolve: (v: unknown) => void) => resolve(result),
  })
  return chain
}

export function createMockSupabase(options: {
  user?: { id: string; email: string } | null
  tables?: Record<string, { data: unknown; error?: unknown }>
}) {
  const tableResults = options.tables || {}

  return {
    auth: {
      getUser: vi.fn().mockResolvedValue({
        data: { user: options.user ?? null },
      }),
    },
    from: vi.fn((table: string) => {
      const result = tableResults[table] || { data: null }
      return createMockChain(result)
    }),
  }
}

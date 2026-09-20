import { describe, expect, it, vi } from 'vitest'
import { fetchAllRows } from '@/lib/supabase/fetch-all'

describe('fetchAllRows', () => {
  it('requests pages until a short page is returned', async () => {
    const fetchPage = vi.fn(async (from: number) => ({
      data: from === 0 ? [1, 2] : [3],
      error: null,
    }))

    const result = await fetchAllRows(fetchPage, 2)

    expect(result).toEqual({ data: [1, 2, 3], error: null })
    expect(fetchPage).toHaveBeenNthCalledWith(1, 0, 1)
    expect(fetchPage).toHaveBeenNthCalledWith(2, 2, 3)
  })

  it('stops and returns an error without partial data', async () => {
    const failure = new Error('query failed')
    const fetchPage = vi.fn(async (from: number) => from === 0
      ? { data: [1, 2], error: null }
      : { data: null, error: failure })

    await expect(fetchAllRows(fetchPage, 2)).resolves.toEqual({ data: null, error: failure })
  })
})

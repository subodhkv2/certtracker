const DEFAULT_PAGE_SIZE = 1000

interface PageResult<T> {
  data: T[] | null
  error: unknown
}

export async function fetchAllRows<T>(
  fetchPage: (from: number, to: number) => PromiseLike<PageResult<T>>,
  pageSize = DEFAULT_PAGE_SIZE
): Promise<PageResult<T>> {
  const rows: T[] = []

  for (let from = 0; ; from += pageSize) {
    const result = await fetchPage(from, from + pageSize - 1)
    if (result.error) return { data: null, error: result.error }

    const page = result.data || []
    rows.push(...page)
    if (page.length < pageSize) return { data: rows, error: null }
  }
}

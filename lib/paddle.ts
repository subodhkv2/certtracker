import { PLANS, type PlanKey } from '@/lib/plans'

export { PLANS, type PlanKey }

export function getPaddlePriceId(planKey: string, interval: 'monthly' | 'annual'): string | undefined {
  const suffix = interval === 'annual' ? `${planKey.toUpperCase()}_ANNUAL` : planKey.toUpperCase()
  return process.env[`PADDLE_PRICE_ID_${suffix}`]
}

export function getPlanFromPaddlePriceId(priceId: string | undefined): PlanKey | null {
  if (!priceId) return null

  for (const planKey of Object.keys(PLANS) as PlanKey[]) {
    if (getPaddlePriceId(planKey, 'monthly') === priceId || getPaddlePriceId(planKey, 'annual') === priceId) {
      return planKey
    }
  }

  return null
}

// ---------------------------------------------------------------------------
// Admin live data (server-only). Never throws: on any failure it returns an
// error string and empty lists, so the admin page renders an honest
// "unavailable" state instead of a wrong number or a crash.
// ---------------------------------------------------------------------------

export type PaddleAdminSubscription = {
  id: string
  status: string
  customerId: string | null
  nextBilledAt: string | null
  /** Monthly equivalent in USD (annual prices divided by 12). */
  monthlyAmount: number
  /** Billing interval of the price ('month' | 'year'). Needed to turn a
   *  transaction's gross charge into a monthly Paddle fee: an annual
   *  transaction's fee is spread over 12 months. */
  interval: 'month' | 'year'
  planKey: PlanKey | null
  priceId: string | null
}

export type PaddleAdminTransaction = {
  id: string
  status: string
  createdAt: string
  customerId: string | null
  subscriptionId: string | null
  /** Total charged, in the transaction currency's smallest unit / 100. */
  total: number
  currency: string
}

export type PaddleAdminData = {
  subscriptions: PaddleAdminSubscription[]
  transactions: PaddleAdminTransaction[]
  error: string | null
  fetchedAt: string
}

function toNumber(value: unknown): number {
  if (typeof value === 'number' && Number.isFinite(value)) return value
  if (typeof value === 'string') {
    const n = Number(value)
    return Number.isFinite(n) ? n : 0
  }
  return 0
}

export async function fetchPaddleAdminData(): Promise<PaddleAdminData> {
  const fetchedAt = new Date().toISOString()
  const empty: PaddleAdminData = { subscriptions: [], transactions: [], error: null, fetchedAt }
  const apiKey = process.env.PADDLE_API_KEY
  if (!apiKey) return { ...empty, error: 'Paddle API key not configured' }

  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), 8000)
  try {
    const [subsRes, txRes] = await Promise.all([
      fetch('https://api.paddle.com/subscriptions?status=active&per_page=100', {
        headers: { Authorization: `Bearer ${apiKey}` },
        signal: controller.signal,
      }),
      fetch('https://api.paddle.com/transactions?status=completed&per_page=100&order_by=created_at[desc]', {
        headers: { Authorization: `Bearer ${apiKey}` },
        signal: controller.signal,
      }),
    ])
    if (!subsRes.ok) return { ...empty, error: `Paddle subscriptions lookup failed (${subsRes.status})` }
    if (!txRes.ok) return { ...empty, error: `Paddle transactions lookup failed (${txRes.status})` }

    const subsJson = (await subsRes.json()) as { data?: unknown }
    const txJson = (await txRes.json()) as { data?: unknown }

    const subscriptions: PaddleAdminSubscription[] = Array.isArray(subsJson.data)
      ? (subsJson.data as Record<string, unknown>[]).map((s) => {
          const items = Array.isArray(s.items) ? (s.items as Record<string, unknown>[]) : []
          let monthlyAmount = 0
          let planKey: PlanKey | null = null
          let priceId: string | null = null
          let interval: 'month' | 'year' = 'month'
          for (const item of items) {
            const price = (item.price ?? {}) as Record<string, unknown>
            const unitPrice = (price.unit_price ?? {}) as Record<string, unknown>
            const billingCycle = (price.billing_cycle ?? {}) as Record<string, unknown>
            const amount = toNumber(unitPrice.amount) / 100
            const qty = toNumber(item.quantity) || 1
            interval = billingCycle.interval === 'year' ? 'year' : 'month'
            monthlyAmount += (amount * qty) / (interval === 'year' ? 12 : 1)
            if (!priceId && typeof price.id === 'string') {
              priceId = price.id
              planKey = getPlanFromPaddlePriceId(priceId)
            }
          }
          return {
            id: typeof s.id === 'string' ? s.id : '',
            status: typeof s.status === 'string' ? s.status : '',
            customerId: typeof s.customer_id === 'string' ? s.customer_id : null,
            nextBilledAt: typeof s.next_billed_at === 'string' ? s.next_billed_at : null,
            monthlyAmount: Math.round(monthlyAmount * 100) / 100,
            interval,
            planKey,
            priceId,
          }
        }).filter((s) => s.id)
      : []

    const transactions: PaddleAdminTransaction[] = Array.isArray(txJson.data)
      ? (txJson.data as Record<string, unknown>[]).map((t) => {
          const details = (t.details ?? {}) as Record<string, unknown>
          const totals = (details.totals ?? {}) as Record<string, unknown>
          return {
            id: typeof t.id === 'string' ? t.id : '',
            status: typeof t.status === 'string' ? t.status : '',
            createdAt: typeof t.created_at === 'string' ? t.created_at : '',
            customerId: typeof t.customer_id === 'string' ? t.customer_id : null,
            subscriptionId: typeof t.subscription_id === 'string' ? t.subscription_id : null,
            total: toNumber(totals.total) / 100,
            currency: typeof totals.currency_code === 'string' ? totals.currency_code : 'USD',
          }
        }).filter((t) => t.id && t.createdAt)
      : []

    return { subscriptions, transactions, error: null, fetchedAt }
  } catch (e) {
    const message = e instanceof Error ? e.message : 'Paddle fetch failed'
    return { ...empty, error: message.includes('abort') ? 'Paddle request timed out' : message }
  } finally {
    clearTimeout(timer)
  }
}

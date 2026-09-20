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

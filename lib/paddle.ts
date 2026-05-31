export { PLANS, type PlanKey } from '@/lib/plans'

export function getPaddlePriceId(planKey: string, interval: 'monthly' | 'annual'): string | undefined {
  const suffix = interval === 'annual' ? `${planKey.toUpperCase()}_ANNUAL` : planKey.toUpperCase()
  return process.env[`PADDLE_PRICE_ID_${suffix}`]
}

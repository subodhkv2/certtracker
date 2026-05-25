import Stripe from 'stripe'

export { PLANS, type PlanKey } from '@/lib/plans'

export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!)

export function getStripePriceId(planKey: string, interval: 'monthly' | 'annual'): string | undefined {
  const suffix = interval === 'annual' ? `${planKey.toUpperCase()}_ANNUAL` : planKey.toUpperCase()
  return process.env[`STRIPE_PRICE_ID_${suffix}`]
}

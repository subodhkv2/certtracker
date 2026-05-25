import Stripe from 'stripe'

export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!)

export const PLANS = {
  starter: {
    name: 'Starter',
    price: 4900,
    annualPrice: 49000,
    annualSavings: 9800,
    employeeLimit: 25,
    description: 'For small teams getting started',
    features: ['Up to 25 employees', 'Email reminders (90/60/30/7 days)', 'Basic audit reports', 'Document upload & storage', 'Industry cert templates', 'Email support'],
  },
  pro: {
    name: 'Pro',
    price: 9900,
    annualPrice: 99000,
    annualSavings: 19800,
    employeeLimit: 75,
    popular: true,
    description: 'For growing companies',
    features: ['Up to 75 employees', 'Email + SMS reminders', 'Advanced audit reports', 'Document upload & storage', 'Employee self-upload portal', 'Industry cert templates', 'Email + chat support'],
  },
  business: {
    name: 'Business',
    price: 14900,
    annualPrice: 149000,
    annualSavings: 29800,
    employeeLimit: 200,
    description: 'For larger operations',
    features: ['Up to 200 employees', 'Email + SMS reminders', 'Advanced audit reports', 'Document upload & storage', 'Employee self-upload portal', 'Multi-location support', 'Industry cert templates', 'Priority support'],
  },
} as const

export type PlanKey = keyof typeof PLANS

export function getStripePriceId(planKey: PlanKey, interval: 'monthly' | 'annual'): string | undefined {
  const suffix = interval === 'annual' ? `${planKey.toUpperCase()}_ANNUAL` : planKey.toUpperCase()
  return process.env[`STRIPE_PRICE_ID_${suffix}`]
}

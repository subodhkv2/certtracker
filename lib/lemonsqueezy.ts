import { lemonSqueezySetup } from '@lemonsqueezy/lemonsqueezy.js'

let _initialized = false

export function initLemonSqueezy() {
  if (!_initialized) {
    lemonSqueezySetup({ apiKey: process.env.LEMONSQUEEZY_API_KEY! })
    _initialized = true
  }
}

export const PLANS = {
  starter: {
    name: 'Starter',
    price: 4900,
    employeeLimit: 25,
    features: ['Up to 25 employees', 'Email reminders', 'Basic audit reports', 'Email support'],
  },
  pro: {
    name: 'Pro',
    price: 9900,
    employeeLimit: 75,
    features: ['Up to 75 employees', 'Email + SMS reminders', 'Advanced audit reports', 'Employee self-upload portal', 'Email + chat support'],
  },
  business: {
    name: 'Business',
    price: 14900,
    employeeLimit: 200,
    features: ['Up to 200 employees', 'Email + SMS reminders', 'Advanced audit reports', 'Employee self-upload portal', 'Multi-location support', 'Priority support'],
  },
} as const

export type PlanKey = keyof typeof PLANS

import Razorpay from 'razorpay'

let _razorpay: InstanceType<typeof Razorpay> | null = null

export function getRazorpay() {
  if (!_razorpay) {
    _razorpay = new Razorpay({
      key_id: process.env.RAZORPAY_KEY_ID!,
      key_secret: process.env.RAZORPAY_KEY_SECRET!,
    })
  }
  return _razorpay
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

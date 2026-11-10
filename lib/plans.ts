export const PLANS = {
  starter: {
    name: 'Starter',
    price: 4900,
    annualPrice: 49000,
    annualSavings: 9800,
    employeeLimit: 50,
    description: 'For small teams getting started',
    features: ['Up to 50 employees', 'Email reminders (90, 60, 30, 7, 1 days)', 'Compliance reports (PDF)', 'Document upload & storage', 'Industry cert templates', 'Email support', 'AI Cert Scanner (photo to auto-fill)'],
  },
  pro: {
    name: 'Pro',
    price: 9900,
    annualPrice: 99000,
    annualSavings: 19800,
    employeeLimit: 200,
    popular: true,
    description: 'For trucking fleets and growing companies',
    features: ['Up to 200 employees', 'Training courses, classes & completion tracking', 'Email + SMS reminders (90, 60, 30, 7, 1 days)', 'Compliance reports (PDF & CSV)', 'Document upload & storage', 'Employee self-upload portal', 'Industry cert templates', 'Product guide & priority email support', 'AI Cert Scanner (photo to auto-fill)', 'Audit Defense Package (one-click)'],
  },
  business: {
    name: 'Business',
    price: 14900,
    annualPrice: 149000,
    annualSavings: 29800,
    employeeLimit: -1,
    description: 'For larger operations',
    features: ['Unlimited employees', 'Training courses, classes & completion tracking', 'Email + SMS reminders (90, 60, 30, 7, 1 days)', 'Compliance reports (PDF & CSV)', 'Document upload & storage', 'Employee self-upload portal', 'Multi-location support', 'Industry cert templates', 'Product guide & priority email support', 'AI Cert Scanner (photo to auto-fill)', 'Audit Defense Package (one-click)'],
  },
  fleet: {
    name: 'Fleet',
    price: 29900,
    annualPrice: 299000,
    annualSavings: 59800,
    employeeLimit: -1,
    description: 'For fleets & large operations',
    features: ['Unlimited employees', 'Everything in Business', 'AI Cert Scanner (photo to auto-fill)', 'Audit Defense Package (one-click)', 'Industry Compliance Packs', 'Multi-location support', 'Dedicated onboarding specialist', 'Priority phone + email support'],
  },
} as const

export type PlanKey = keyof typeof PLANS

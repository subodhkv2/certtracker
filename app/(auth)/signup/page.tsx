import type { Metadata } from 'next'
import { SignupForm } from './signup-form'

export const metadata: Metadata = {
  title: 'Start Free Trial | CertTracker - Employee Certification Tracking',
  description: 'Start your free 14-day trial of CertTracker. No credit card required. Track certifications, get automatic reminders, and generate audit-ready reports.',
  alternates: {
    canonical: 'https://getcerttracker.com/signup',
  },
  robots: { index: false, follow: true },
}

export default async function SignupPage({ searchParams }: { searchParams: Promise<{ industry?: string; source?: string; plan?: string; interval?: string }> }) {
  const { industry, source, plan, interval } = await searchParams
  const validPlans = ['starter', 'pro', 'business', 'fleet']
  const initialPlan = validPlans.includes(plan ?? '') ? plan : undefined
  const initialInterval = interval === 'monthly' || interval === 'annual' ? interval : undefined
  const initialSource = source === 'trucking-gap-check' || source === 'trucking-demo' ? source : undefined
  return <SignupForm initialIndustry={industry === 'trucking' ? 'trucking' : undefined} initialSource={initialSource} initialPlan={initialPlan} initialInterval={initialInterval} />
}

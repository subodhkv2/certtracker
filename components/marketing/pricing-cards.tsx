'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { CheckCircle } from 'lucide-react'

const plans = [
  {
    key: 'starter',
    name: 'Starter',
    price: '$49',
    period: '/month',
    description: 'For small teams getting started',
    features: [
      'Up to 25 employees',
      'Email reminders (90/60/30/7 days)',
      'Basic audit reports',
      'Document upload & storage',
      'Industry cert templates',
      'Email support',
    ],
    cta: 'Start Free Trial',
    popular: false,
  },
  {
    key: 'pro',
    name: 'Pro',
    price: '$99',
    period: '/month',
    description: 'For growing companies',
    features: [
      'Up to 75 employees',
      'Email + SMS reminders',
      'Advanced audit reports',
      'Document upload & storage',
      'Employee self-upload portal',
      'Industry cert templates',
      'Email + chat support',
    ],
    cta: 'Start Free Trial',
    popular: true,
  },
  {
    key: 'business',
    name: 'Business',
    price: '$149',
    period: '/month',
    description: 'For larger operations',
    features: [
      'Up to 200 employees',
      'Email + SMS reminders',
      'Advanced audit reports',
      'Document upload & storage',
      'Employee self-upload portal',
      'Multi-location support',
      'Industry cert templates',
      'Priority support',
    ],
    cta: 'Start Free Trial',
    popular: false,
  },
]

export function PricingCards() {
  const [selectedPlan, setSelectedPlan] = useState('pro')

  return (
    <section id="pricing" className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900">
            Simple, Transparent Pricing
          </h2>
          <p className="mt-4 text-lg text-gray-600">
            Starting at $49/month — a fraction of one compliance fine.
          </p>
          <p className="mt-2 text-sm text-gray-500">
            All plans include a 14-day free trial. No credit card required.
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {plans.map((plan) => (
            <Card
              key={plan.key}
              role="button"
              tabIndex={0}
              aria-pressed={selectedPlan === plan.key}
              onClick={() => setSelectedPlan(plan.key)}
              onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setSelectedPlan(plan.key) } }}
              className={`relative overflow-visible cursor-pointer transition-all ${selectedPlan === plan.key ? 'border-blue-500 border-2 shadow-lg' : ''}`}
            >
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <span className="bg-blue-600 text-white text-xs font-semibold px-3 py-1 rounded-full">
                    Most Popular
                  </span>
                </div>
              )}
              <CardHeader className="text-center pb-2">
                <CardTitle className="text-lg text-gray-600">{plan.name}</CardTitle>
                <div className="mt-2">
                  <span className="text-4xl font-extrabold text-gray-900">{plan.price}</span>
                  <span className="text-gray-500">{plan.period}</span>
                </div>
                <p className="text-sm text-gray-500 mt-1">{plan.description}</p>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3 mb-6">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2">
                      <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                      <span className="text-sm text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>
                <Link href="/signup">
                  <Button
                    className="w-full"
                    variant={selectedPlan === plan.key ? 'default' : 'outline'}
                  >
                    {plan.cta}
                  </Button>
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}

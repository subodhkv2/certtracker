'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { CheckCircle } from 'lucide-react'
import { PLANS, type PlanKey } from '@/lib/lemonsqueezy'

export function PricingCards() {
  const [selectedPlan, setSelectedPlan] = useState<PlanKey>('pro')
  const [interval, setInterval] = useState<'monthly' | 'annual'>('monthly')

  const planKeys = Object.keys(PLANS) as PlanKey[]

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

          <div className="mt-6 inline-flex items-center bg-gray-200 rounded-full p-1">
            <button
              onClick={() => setInterval('monthly')}
              className={`px-4 py-2 text-sm font-medium rounded-full transition-all ${
                interval === 'monthly'
                  ? 'bg-white text-gray-900 shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setInterval('annual')}
              className={`px-4 py-2 text-sm font-medium rounded-full transition-all ${
                interval === 'annual'
                  ? 'bg-white text-gray-900 shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Annual <span className="text-green-600 font-semibold">Save 17%</span>
            </button>
          </div>
        </div>
        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {planKeys.map((key) => {
            const plan = PLANS[key]
            const price = interval === 'monthly'
              ? `$${plan.price / 100}`
              : `$${plan.annualPrice / 100}`
            const period = interval === 'monthly' ? '/month' : '/year'
            const savings = plan.annualSavings / 100

            return (
              <Card
                key={key}
                role="button"
                tabIndex={0}
                aria-pressed={selectedPlan === key}
                onClick={() => setSelectedPlan(key)}
                onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setSelectedPlan(key) } }}
                className={`relative overflow-visible cursor-pointer transition-all ${selectedPlan === key ? 'border-blue-500 border-2 shadow-lg' : ''}`}
              >
                {'popular' in plan && plan.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <span className="bg-blue-600 text-white text-xs font-semibold px-3 py-1 rounded-full">
                      Most Popular
                    </span>
                  </div>
                )}
                <CardHeader className="text-center pb-2">
                  <CardTitle className="text-lg text-gray-600">{plan.name}</CardTitle>
                  <div className="mt-2">
                    <span className="text-4xl font-extrabold text-gray-900">{price}</span>
                    <span className="text-gray-500">{period}</span>
                  </div>
                  <p className="text-sm text-gray-500 mt-1">{plan.description}</p>
                  {interval === 'annual' && (
                    <p className="text-sm text-green-600 font-medium mt-1">
                      Save ${savings}/year
                    </p>
                  )}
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
                      variant={selectedPlan === key ? 'default' : 'outline'}
                    >
                      Start Free Trial
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}

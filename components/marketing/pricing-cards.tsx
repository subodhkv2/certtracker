'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { CheckCircle, ArrowRight, Sparkles } from 'lucide-react'
import { PLANS, type PlanKey } from '@/lib/plans'

export function PricingCards() {
  const [interval, setInterval] = useState<'monthly' | 'annual'>('monthly')

  const planKeys = Object.keys(PLANS) as PlanKey[]

  return (
    <section id="pricing" className="py-20 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">
            Simple, Transparent Pricing
          </h2>
          <p className="mt-4 text-lg text-gray-600">
            Starting at $49/month — a fraction of one compliance fine.
          </p>
          <p className="mt-2 text-sm text-gray-500">
            Starter plan includes a 14-day free trial. No credit card required.
          </p>

          <div className="mt-8 inline-flex items-center bg-gray-100 rounded-full p-1 border border-gray-200">
            <button
              onClick={() => setInterval('monthly')}
              className={`px-5 py-2 text-sm font-medium rounded-full transition-all ${
                interval === 'monthly'
                  ? 'bg-white text-gray-900 shadow-sm'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setInterval('annual')}
              className={`px-5 py-2 text-sm font-medium rounded-full transition-all ${
                interval === 'annual'
                  ? 'bg-white text-gray-900 shadow-sm'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              Annual <span className="text-emerald-600 font-semibold">Save 17%</span>
            </button>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6 lg:gap-8 max-w-5xl mx-auto items-start">
          {planKeys.map((key) => {
            const plan = PLANS[key]
            const isPopular = 'popular' in plan && plan.popular
            const price = interval === 'monthly'
              ? `$${plan.price / 100}`
              : `$${plan.annualPrice / 100}`
            const monthlyEquiv = interval === 'annual'
              ? `$${Math.round(plan.annualPrice / 100 / 12)}`
              : null
            const period = interval === 'monthly' ? '/month' : '/year'
            const savings = plan.annualSavings / 100

            return (
              <div
                key={key}
                className={`relative rounded-2xl transition-all ${
                  isPopular
                    ? 'bg-white border-2 border-blue-500 shadow-xl shadow-blue-100/50 scale-[1.02] lg:scale-105'
                    : 'bg-white border border-gray-200 shadow-sm hover:shadow-md'
                }`}
              >
                {isPopular && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                    <span className="inline-flex items-center gap-1 bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-xs font-semibold px-4 py-1.5 rounded-full shadow-sm">
                      <Sparkles className="h-3 w-3" /> Most Popular
                    </span>
                  </div>
                )}

                <div className="p-6 sm:p-8">
                  <div className="text-center mb-6">
                    <h3 className={`text-lg font-bold ${isPopular ? 'text-blue-700' : 'text-gray-700'}`}>
                      {plan.name}
                    </h3>
                    <p className="text-sm text-gray-500 mt-1">{plan.description}</p>
                    <div className="mt-4">
                      <span className="text-4xl sm:text-5xl font-extrabold text-gray-900">{price}</span>
                      <span className="text-gray-400 ml-1">{period}</span>
                    </div>
                    {interval === 'annual' && (
                      <div className="mt-1.5 space-y-0.5">
                        <p className="text-sm text-emerald-600 font-semibold">Save ${savings}/year</p>
                        {monthlyEquiv && (
                          <p className="text-xs text-gray-400">{monthlyEquiv}/month billed annually</p>
                        )}
                      </div>
                    )}
                    {key === 'starter' && interval === 'monthly' && (
                      <p className="text-xs text-blue-600 font-medium mt-2">14-day free trial included</p>
                    )}
                  </div>

                  <ul className="space-y-3 mb-8">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2.5">
                        <CheckCircle className="h-4.5 w-4.5 text-emerald-500 flex-shrink-0 mt-0.5" />
                        <span className="text-sm text-gray-600">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <Link href="/signup">
                    <Button
                      className={`w-full py-5 text-sm font-semibold ${
                        isPopular
                          ? 'bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 shadow-sm'
                          : ''
                      }`}
                      variant={isPopular ? 'default' : 'outline'}
                      size="lg"
                    >
                      {key === 'starter' ? 'Start Free Trial' : 'Get Started'}
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </Link>
                </div>
              </div>
            )
          })}
        </div>

        <p className="text-sm text-center text-gray-400 mt-8">
          30-day money-back guarantee on all plans. Cancel anytime. No hidden fees.
        </p>
      </div>
    </section>
  )
}

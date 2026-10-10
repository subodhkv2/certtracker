'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Check, ArrowRight } from 'lucide-react'
import { PLANS, type PlanKey } from '@/lib/plans'
import { ScrollReveal, StaggerContainer, StaggerItem } from '@/components/ui/motion'
import { SectionHead } from './swiss'

export function PricingCards() {
  const [interval, setInterval] = useState<'monthly' | 'annual'>('monthly')

  const planKeys = Object.keys(PLANS) as PlanKey[]

  return (
    <section id="pricing" className="py-16 sm:py-24 bg-white dark:bg-neutral-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <SectionHead
            index="06"
            kicker="Pricing"
            title="Simple, transparent pricing"
            lede="Starting at $49/month with clear employee limits and included features. Starter plan includes a 14-day free trial. No credit card required."
          />
        </ScrollReveal>

        <ScrollReveal className="mt-8">
          <div className="inline-grid grid-cols-2 border-2 border-neutral-900 dark:border-white">
            <button
              onClick={() => setInterval('monthly')}
              className={`px-6 py-2.5 text-[12px] font-bold uppercase tracking-[0.14em] transition-colors ${
                interval === 'monthly'
                  ? 'bg-neutral-900 text-white dark:bg-white dark:text-neutral-950'
                  : 'text-neutral-500 hover:text-neutral-900 dark:hover:text-white'
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setInterval('annual')}
              className={`px-6 py-2.5 text-[12px] font-bold uppercase tracking-[0.14em] transition-colors border-l-2 border-neutral-900 dark:border-white ${
                interval === 'annual'
                  ? 'bg-neutral-900 text-white dark:bg-white dark:text-neutral-950'
                  : 'text-neutral-500 hover:text-neutral-900 dark:hover:text-white'
              }`}
            >
              Annual — Save 17%
            </button>
          </div>
        </ScrollReveal>

        <StaggerContainer className="mt-10 grid md:grid-cols-3 border-t-2 border-l-2 border-neutral-900 dark:border-white" staggerDelay={0.12}>
          {planKeys.map((key) => {
            const plan = PLANS[key]
            const isPopular = 'popular' in plan && plan.popular
            const price = interval === 'monthly' ? `$${plan.price / 100}` : `$${plan.annualPrice / 100}`
            const period = interval === 'monthly' ? '/mo' : '/yr'
            const savings = plan.annualSavings / 100

            return (
              <StaggerItem
                key={key}
                className={`border-b-2 border-r-2 border-neutral-900 dark:border-white flex flex-col ${
                  isPopular ? 'bg-neutral-950 text-white dark:bg-white dark:text-neutral-950' : 'bg-white dark:bg-neutral-950'
                }`}
              >
                <div className="p-7 sm:p-8 flex flex-col h-full">
                  <div className="flex items-center justify-between">
                    <h3 className={`text-[13px] font-bold uppercase tracking-[0.18em] ${isPopular ? 'text-white dark:text-neutral-950' : 'text-neutral-900 dark:text-white'}`}>
                      {plan.name}
                    </h3>
                    {isPopular && (
                      <span className="text-[10px] font-bold uppercase tracking-[0.16em] bg-blue-700 text-white px-2.5 py-1">
                        Most popular
                      </span>
                    )}
                  </div>
                  <p className={`mt-1 text-sm ${isPopular ? 'text-neutral-400 dark:text-neutral-600' : 'text-neutral-500'}`}>
                    {plan.description}
                  </p>

                  <div className="mt-6 flex items-baseline gap-1">
                    <span className={`swiss-display text-5xl tabular-nums ${isPopular ? 'text-white dark:text-neutral-950' : 'text-neutral-950 dark:text-white'}`}>
                      {price}
                    </span>
                    <span className={`text-sm font-mono ${isPopular ? 'text-neutral-400' : 'text-neutral-500'}`}>{period}</span>
                  </div>
                  {interval === 'annual' ? (
                    <p className="mt-2 text-xs font-bold uppercase tracking-[0.12em] text-emerald-600 dark:text-emerald-400">
                      Save ${savings}/year
                    </p>
                  ) : key === 'starter' ? (
                    <p className="mt-2 text-xs font-bold uppercase tracking-[0.12em] text-blue-700 dark:text-blue-400">
                      14-day free trial included
                    </p>
                  ) : (
                    <p className="mt-2 text-xs text-transparent select-none">—</p>
                  )}

                  <ul className={`mt-6 space-y-2.5 border-t pt-6 flex-1 ${isPopular ? 'border-white/15 dark:border-neutral-950/15' : 'border-neutral-200 dark:border-white/10'}`}>
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2.5">
                        <Check className={`h-4 w-4 flex-shrink-0 mt-0.5 ${isPopular ? 'text-blue-400' : 'text-blue-700 dark:text-blue-400'}`} strokeWidth={3} />
                        <span className={`text-sm ${isPopular ? 'text-neutral-300 dark:text-neutral-700' : 'text-neutral-600 dark:text-neutral-400'}`}>
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>

                  <Link href="/signup" className="mt-8">
                    <Button
                      size="lg"
                      className={`w-full rounded-none text-[13px] font-bold uppercase tracking-[0.14em] py-6 shadow-none ${
                        isPopular
                          ? 'bg-blue-700 hover:bg-blue-600 text-white dark:bg-blue-700 dark:hover:bg-blue-600'
                          : 'bg-transparent border-2 border-neutral-900 text-neutral-900 hover:bg-neutral-900 hover:text-white dark:border-white dark:text-white dark:hover:bg-white dark:hover:text-neutral-950'
                      }`}
                    >
                      {key === 'starter' ? 'Start Free Trial' : 'Get Started'}
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </Link>
                </div>
              </StaggerItem>
            )
          })}
        </StaggerContainer>

        <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-2 text-[12px] font-mono text-neutral-500">
          <span>30-day money-back guarantee</span>
          <span>Cancel anytime</span>
          <Link href="/security" className="font-bold uppercase tracking-[0.12em] text-blue-700 dark:text-blue-400 hover:underline">
            Review security practices
          </Link>
        </div>
      </div>
    </section>
  )
}

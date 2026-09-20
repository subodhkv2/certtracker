'use client'

import { useState } from 'react'
import Link from 'next/link'
import { AnimatePresence } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { CheckCircle, ArrowRight, Sparkles } from 'lucide-react'
import { PLANS, type PlanKey } from '@/lib/plans'
import {
  StaggerContainer,
  StaggerItem,
  motion,
} from '@/components/ui/motion'

export function PricingCards() {
  const [interval, setInterval] = useState<'monthly' | 'annual'>('monthly')

  const planKeys = Object.keys(PLANS) as PlanKey[]

  return (
    <section id="pricing" className="py-20 bg-gradient-to-b from-gray-50 to-white dark:from-slate-800/50 dark:to-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white">
            Simple, Transparent Pricing
          </h2>
          <p className="mt-4 text-lg text-gray-600 dark:text-gray-300">
            Starting at $49/month with clear employee limits and included features.
          </p>
          <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
            Starter plan includes a 14-day free trial. No credit card required.
          </p>

          {/* Toggle with sliding indicator */}
          <div className="mt-8 inline-grid grid-cols-2 bg-gray-100 dark:bg-slate-800 rounded-full p-1 border border-gray-200 dark:border-white/10 relative">
            <button
              onClick={() => setInterval('monthly')}
              className={`relative z-10 px-5 py-2 text-sm font-medium rounded-full transition-colors duration-200 flex items-center justify-center ${interval === 'monthly' ? 'text-gray-900 dark:text-white' : 'text-gray-500 dark:text-gray-400'}`}
            >
              Monthly
            </button>
            <button
              onClick={() => setInterval('annual')}
              className={`relative z-10 px-5 py-2 text-sm font-medium rounded-full transition-colors duration-200 flex items-center justify-center gap-1.5 ${interval === 'annual' ? 'text-gray-900 dark:text-white' : 'text-gray-500 dark:text-gray-400'}`}
            >
              Annual
              <span className="text-xs font-semibold text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-500/10 px-1.5 py-0.5 rounded-full">
                Save 17%
              </span>
            </button>

            {/* Sliding indicator */}
            <motion.div
              layoutId="pricing-interval-indicator"
              className="absolute top-1 bottom-1 rounded-full bg-white dark:bg-slate-700 shadow-sm"
              style={{
                left: interval === 'monthly' ? '4px' : undefined,
                right: interval === 'annual' ? '4px' : undefined,
                width: 'calc(50% - 4px)',
              }}
              transition={{ type: 'spring', stiffness: 400, damping: 30 }}
            />
          </div>
        </div>

        <StaggerContainer className="grid md:grid-cols-3 gap-6 lg:gap-8 max-w-5xl mx-auto items-start" staggerDelay={0.15}>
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

            const cardContent = (
              <motion.div
                whileHover={isPopular ? undefined : { y: -4, transition: { duration: 0.3 } }}
                className={`relative rounded-2xl transition-all h-full ${
                  isPopular
                    ? 'bg-white dark:bg-slate-900 shadow-lg border-2 border-blue-600 scale-[1.02] lg:scale-105'
                    : 'bg-white dark:bg-slate-900 border border-gray-200 dark:border-white/10 shadow-sm hover:shadow-md'
                }`}
              >
                {isPopular && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                    <span className="inline-flex items-center gap-1 bg-blue-600 text-white text-xs font-semibold px-4 py-1.5 rounded-full shadow-sm">
                      <Sparkles className="h-3 w-3" /> Most Popular
                    </span>
                  </div>
                )}

                <div className="p-6 sm:p-8">
                  <div className="text-center mb-6">
                    <h3 className={`text-lg font-bold ${isPopular ? 'text-blue-700 dark:text-blue-400' : 'text-gray-700 dark:text-gray-200'}`}>
                      {plan.name}
                    </h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">{plan.description}</p>
                    <div className="mt-4 relative h-[60px] flex items-center justify-center">
                      <AnimatePresence mode="wait">
                        <motion.div
                          key={`${key}-${interval}`}
                          initial={{ opacity: 0, y: 12 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -12 }}
                          transition={{ duration: 0.25 }}
                          className="flex items-baseline justify-center"
                        >
                          <span className="text-4xl sm:text-5xl font-extrabold text-gray-900 dark:text-white">{price}</span>
                          <span className="text-gray-400 dark:text-gray-500 ml-1">{period}</span>
                        </motion.div>
                      </AnimatePresence>
                    </div>
                    {interval === 'annual' && (
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="mt-1.5 space-y-0.5"
                      >
                        <p className="text-sm text-emerald-600 font-semibold">Save ${savings}/year</p>
                        {monthlyEquiv && (
                          <p className="text-xs text-gray-400 dark:text-gray-500">{monthlyEquiv}/month billed annually</p>
                        )}
                      </motion.div>
                    )}
                    {key === 'starter' && interval === 'monthly' && (
                      <p className="text-xs text-blue-600 font-medium mt-2">14-day free trial included</p>
                    )}
                  </div>

                  <ul className="space-y-3 mb-8">
                    {plan.features.map((feature, featureIdx) => (
                      <motion.li
                        key={feature}
                        className="flex items-start gap-2.5"
                        initial={{ opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: featureIdx * 0.06, duration: 0.3 }}
                      >
                        <CheckCircle className="h-4.5 w-4.5 text-emerald-500 flex-shrink-0 mt-0.5" />
                        <span className="text-sm text-gray-600 dark:text-gray-300">{feature}</span>
                      </motion.li>
                    ))}
                  </ul>

                  <Link href="/signup">
                    <motion.div
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.98 }}
                      transition={{ duration: 0.2 }}
                    >
                      <Button
                        className={`w-full py-5 text-sm font-semibold transition-shadow duration-300 ${
                          isPopular
                            ? 'bg-blue-600 hover:bg-blue-700 shadow-sm'
                            : ''
                        }`}
                        variant={isPopular ? 'default' : 'outline'}
                        size="lg"
                      >
                        {key === 'starter' ? 'Start Free Trial' : 'Get Started'}
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </Button>
                    </motion.div>
                  </Link>
                </div>
              </motion.div>
            )

            return (
              <StaggerItem key={key}>
                {cardContent}
              </StaggerItem>
            )
          })}
        </StaggerContainer>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-gray-500 dark:text-gray-400">
          <span>30-day money-back guarantee for new subscriptions</span>
          <span>Cancel anytime</span>
          <Link href="/security" className="font-medium text-blue-600 hover:underline dark:text-blue-400">Review security practices</Link>
        </div>
      </div>
    </section>
  )
}

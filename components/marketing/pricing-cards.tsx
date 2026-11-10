'use client'

import { useState, useEffect } from 'react'
import { createClient } from '@/lib/supabase/client'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { Check, ArrowRight, Sparkles } from 'lucide-react'
import { PLANS, type PlanKey } from '@/lib/plans'
import { SectionHead } from './soft'
import { cn } from '@/lib/utils'

const order: PlanKey[] = ['starter', 'pro', 'business', 'fleet']

export function PricingCards() {
  const [interval, setInterval] = useState<'monthly' | 'annual'>('monthly')
  const [isLoggedIn, setIsLoggedIn] = useState(false)

  useEffect(() => {
    createClient().auth.getSession().then(({ data }) => setIsLoggedIn(!!data.session)).catch(() => {})
  }, [])

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-white via-blue-50/50 to-white dark:from-slate-950 dark:via-blue-950/20 dark:to-slate-950 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <motion.div initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-80px' }} transition={{ duration: 0.7 }}>
          <SectionHead
            pill="Pricing"
            title={<>Simple pricing, <span className="bg-gradient-to-r from-blue-600 to-violet-600 dark:from-blue-400 dark:to-violet-400 bg-clip-text text-transparent">serious savings.</span></>}
            lede="Built for trucking fleets and DOT compliance first, construction second. Start free for 14 days — no credit card, cancel anytime. Every plan includes automatic reminders at 90, 60, 30, 7 and 1 day, and a free 48-hour done-for-you import."
          />
        </motion.div>

        {/* interval toggle */}
        <div className="mt-10 flex justify-center">
          <div className="relative flex rounded-full border border-slate-200 dark:border-white/15 bg-white dark:bg-slate-900 p-1.5 shadow-soft">
            {(['monthly', 'annual'] as const).map((v) => (
              <button
                key={v}
                onClick={() => setInterval(v)}
                className={cn(
                  'relative z-10 rounded-full px-6 py-2.5 text-sm font-bold transition-colors',
                  interval === v ? 'text-white' : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-100'
                )}
              >
                {interval === v && (
                  <motion.span
                    layoutId="billing-pill"
                    className="absolute inset-0 -z-10 rounded-full bg-gradient-to-r from-blue-600 to-violet-600 shadow-glow-blue"
                    transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                  />
                )}
                {v === 'monthly' ? 'Monthly' : 'Annual'}
                {v === 'annual' && (
                  <span className={cn('ml-1.5 rounded-full px-2 py-0.5 text-[10px] font-black', interval === 'annual' ? 'bg-white/20 text-white' : 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-400')}>
                    -17%
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 items-stretch gap-6 md:grid-cols-2 xl:grid-cols-4">
          {order.map((key, i) => {
            const plan = PLANS[key]
            const popular = 'popular' in plan && plan.popular
            const price = interval === 'monthly' ? plan.price / 100 : Math.round(plan.annualPrice / 12 / 100)
            return (
              <motion.div
                key={key}
                initial={{ opacity: 0, y: 36 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className={cn('relative', popular && 'lg:-my-4')}
              >
                {popular && (
                  <div className="absolute -top-4 left-1/2 z-10 -translate-x-1/2">
                    <span className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-gradient-to-r from-blue-600 to-violet-600 px-4 py-1.5 text-xs font-black uppercase tracking-wide text-white shadow-glow-blue">
                      <Sparkles className="h-3.5 w-3.5" />
                      Most popular
                    </span>
                  </div>
                )}
                <div
                  className={cn(
                    'flex h-full flex-col rounded-[2rem] p-8 transition-transform duration-300 hover:-translate-y-1.5',
                    popular
                      ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-900 shadow-soft-lg'
                      : 'border border-slate-100 dark:border-white/10 bg-white dark:bg-slate-900 shadow-soft'
                  )}
                >
                  <h3 className={cn('text-lg font-extrabold', popular ? 'text-white dark:text-slate-900' : 'text-slate-900 dark:text-white')}>{plan.name}</h3>
                  <p className={cn('mt-1 text-sm', popular ? 'text-slate-400 dark:text-slate-500' : 'text-slate-500 dark:text-slate-400')}>{plan.description}</p>
                  <div className="mt-6 flex items-end gap-1.5">
                    <span className={cn('text-5xl font-black tracking-tight', popular ? 'text-white dark:text-slate-900' : 'text-slate-900 dark:text-white')}>${price}</span>
                    <span className={cn('pb-1.5 text-sm font-semibold', popular ? 'text-slate-400 dark:text-slate-500' : 'text-slate-400 dark:text-slate-500')}>/mo</span>
                  </div>
                  <p className={cn('mt-1 text-xs font-semibold', popular ? 'text-indigo-300 dark:text-indigo-600' : 'text-indigo-600 dark:text-indigo-400')}>
                    {interval === 'annual' ? 'Billed annually' : 'Billed monthly'}, plus applicable taxes · 14-day free trial
                  </p>
                  <p className="mt-1 text-xs text-slate-400 dark:text-slate-500">Cards, PayPal, Apple Pay, Google Pay accepted.</p>
                  <ul className="mt-7 flex-1 space-y-3">
                    {plan.features.map((f) => (
                      <li key={f} className="flex items-start gap-2.5 text-sm">
                        <span className={cn('mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full', popular ? 'bg-indigo-500/20 dark:bg-indigo-100' : 'bg-emerald-100 dark:bg-emerald-500/15')}>
                          <Check className={cn('h-3 w-3', popular ? 'text-indigo-300 dark:text-indigo-600' : 'text-emerald-600 dark:text-emerald-400')} strokeWidth={3} />
                        </span>
                        <span className={popular ? 'text-slate-300 dark:text-slate-600' : 'text-slate-600 dark:text-slate-300'}>{f}</span>
                      </li>
                    ))}
                  </ul>
                  <Link
                    href={isLoggedIn ? '/settings#billing' : `/signup?plan=${key}&interval=${interval}`}
                    onClick={isLoggedIn ? () => { try { window.localStorage.setItem('certtracker-intended-plan', key); window.localStorage.setItem('certtracker-intended-interval', interval) } catch {} } : undefined}
                    className={cn(
                      'mt-8 inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-bold transition-transform hover:-translate-y-0.5',
                      popular
                        ? 'bg-gradient-to-r from-blue-500 to-violet-500 text-white shadow-glow-blue'
                        : 'border border-slate-200 dark:border-white/15 bg-slate-50 dark:bg-white/5 text-slate-800 dark:text-slate-100 hover:border-slate-300 dark:hover:border-white/25'
                    )}
                  >
                    {isLoggedIn ? 'Continue to billing' : 'Start free trial'}
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </motion.div>
            )
          })}
        </div>

        <p className="mt-10 text-center text-sm text-slate-400 dark:text-slate-500">
          30-day money-back guarantee · Cancel anytime ·{' '}
          <Link href="/security" className="font-semibold text-indigo-600 dark:text-indigo-400 hover:underline">Review security practices</Link>
        </p>
      </div>
    </section>
  )
}

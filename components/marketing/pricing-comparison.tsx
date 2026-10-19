'use client'

import { motion } from 'framer-motion'
import { Check, Minus } from 'lucide-react'
import { PLANS, type PlanKey } from '@/lib/plans'
import { SectionHead } from './soft'
import { cn } from '@/lib/utils'

const order: PlanKey[] = ['starter', 'pro', 'business', 'fleet']

type Cell = string | boolean

interface Row {
  label: string
  cells: Record<PlanKey, Cell>
}

const rows: Row[] = [
  {
    label: 'Employees',
    cells: { starter: 'Up to 50', pro: 'Up to 200', business: 'Unlimited', fleet: 'Unlimited' },
  },
  {
    label: 'Certification tracking',
    cells: { starter: true, pro: true, business: true, fleet: true },
  },
  {
    label: 'Expiry reminders (90 / 60 / 30 / 7 / 1 day)',
    cells: { starter: 'Email', pro: 'Email + SMS', business: 'Email + SMS', fleet: 'Email + SMS' },
  },
  {
    label: 'Compliance reports',
    cells: { starter: 'PDF', pro: 'PDF + CSV', business: 'PDF + CSV', fleet: 'PDF + CSV' },
  },
  {
    label: 'Document upload & storage',
    cells: { starter: true, pro: true, business: true, fleet: true },
  },
  {
    label: 'Training courses, classes & completion tracking',
    cells: { starter: false, pro: true, business: true, fleet: true },
  },
  {
    label: 'Employee self-upload portal',
    cells: { starter: false, pro: true, business: true, fleet: true },
  },
  {
    label: 'Industry certification templates',
    cells: { starter: true, pro: true, business: true, fleet: true },
  },
  {
    label: 'Industry Compliance Packs (one-click setup)',
    cells: { starter: true, pro: true, business: true, fleet: true },
  },
  {
    label: 'AI Cert Scanner (photo to auto-fill)',
    cells: { starter: true, pro: true, business: true, fleet: true },
  },
  {
    label: 'Audit Defense Package (one-click evidence pack)',
    cells: { starter: false, pro: true, business: true, fleet: true },
  },
  {
    label: 'Multi-location support',
    cells: { starter: false, pro: false, business: true, fleet: true },
  },
  {
    label: 'Support',
    cells: { starter: 'Email', pro: 'Priority email', business: 'Priority email', fleet: 'Phone + email' },
  },
  {
    label: 'Onboarding',
    cells: { starter: 'Self-serve', pro: 'Product guide', business: 'Product guide', fleet: 'Dedicated specialist' },
  },
]

function CellValue({ value }: { value: Cell }) {
  if (value === true)
    return (
      <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-emerald-100 dark:bg-emerald-500/15">
        <Check className="h-4 w-4 text-emerald-600 dark:text-emerald-400" strokeWidth={3} />
      </span>
    )
  if (value === false)
    return <Minus className="mx-auto h-4 w-4 text-slate-300 dark:text-slate-600" />
  return <span className="text-sm font-semibold text-slate-700 dark:text-slate-200">{value}</span>
}

export function PricingComparison() {
  return (
    <section className="bg-white px-4 py-16 dark:bg-slate-950 sm:px-6 sm:py-20">
      <div className="mx-auto max-w-6xl">
        <motion.div initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-80px' }} transition={{ duration: 0.7 }}>
          <SectionHead
            pill="Compare plans"
            title={<>Every plan, <span className="bg-gradient-to-r from-blue-600 to-violet-600 dark:from-blue-400 dark:to-violet-400 bg-clip-text text-transparent">side by side.</span></>}
            lede="All plans include a 14-day free trial, no credit card required, and a 30-day money-back guarantee."
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6 }}
          className="mt-12 overflow-x-auto rounded-[1.75rem] border border-slate-200/80 bg-white shadow-soft dark:border-white/10 dark:bg-slate-900"
        >
          <table className="w-full min-w-[720px] border-collapse text-left">
            <thead>
              <tr className="border-b border-slate-200/80 dark:border-white/10">
                <th className="px-6 py-5 text-sm font-bold text-slate-400 dark:text-slate-500">Feature</th>
                {order.map((key) => (
                  <th key={key} className={cn('px-4 py-5 text-center', key === 'pro' && 'bg-indigo-50/60 dark:bg-indigo-500/10')}>
                    <div className="text-base font-black text-slate-900 dark:text-white">{PLANS[key].name}</div>
                    <div className="mt-1 text-sm font-bold text-indigo-600 dark:text-indigo-400">
                      ${PLANS[key].price / 100}
                      <span className="font-semibold text-slate-400">/mo</span>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row, i) => (
                <tr key={row.label} className={cn(i % 2 === 1 && 'bg-slate-50/60 dark:bg-white/[0.02]', 'border-b border-slate-100 last:border-0 dark:border-white/5')}>
                  <td className="px-6 py-4 text-sm font-semibold text-slate-600 dark:text-slate-300">{row.label}</td>
                  {order.map((key) => (
                    <td key={key} className={cn('px-4 py-4 text-center', key === 'pro' && 'bg-indigo-50/60 dark:bg-indigo-500/10')}>
                      <CellValue value={row.cells[key]} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </motion.div>
      </div>
    </section>
  )
}

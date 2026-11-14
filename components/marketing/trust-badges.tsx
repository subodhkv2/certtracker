'use client'

import { motion } from 'framer-motion'
import { ShieldCheck, Cloud, KeyRound, Headset, CreditCard, X } from 'lucide-react'

const badges = [
  { icon: ShieldCheck, label: 'Encrypted data', tint: 'bg-blue-100 text-blue-600 dark:bg-blue-500/15 dark:text-blue-400' },
  { icon: Cloud, label: 'Secure cloud hosting', tint: 'bg-violet-100 text-violet-600 dark:bg-violet-500/15 dark:text-violet-400' },
  { icon: KeyRound, label: 'Role-based access', tint: 'bg-emerald-100 text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-400' },
  { icon: Headset, label: 'Real human support', tint: 'bg-amber-100 text-amber-600 dark:bg-amber-500/15 dark:text-amber-400' },
]

export function TrustBadges() {
  return (
    <section className="relative bg-white dark:bg-slate-950 py-10">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-2 items-center gap-x-6 gap-y-4 rounded-2xl border border-slate-200/70 dark:border-white/10 bg-white dark:bg-slate-900 px-8 py-7 shadow-sm sm:grid-cols-3 lg:grid-cols-6"
        >
          {badges.map((b) => (
            <div key={b.label} className="flex items-center justify-center gap-2.5">
              <span className={`flex h-9 w-9 items-center justify-center rounded-2xl ${b.tint}`}>
                <b.icon className="h-[18px] w-[18px]" />
              </span>
              <span className="text-sm font-bold text-slate-700 dark:text-slate-200">{b.label}</span>
            </div>
          ))}
          <span className="flex items-center justify-center gap-1.5 text-sm font-semibold text-slate-500 dark:text-slate-400">
            <CreditCard className="h-4 w-4 text-slate-400 dark:text-slate-500" />
            No credit card required
          </span>
          <span className="flex items-center justify-center gap-1.5 text-sm font-semibold text-slate-500 dark:text-slate-400">
            <X className="h-4 w-4 text-slate-400 dark:text-slate-500" />
            Cancel anytime
          </span>
        </motion.div>
      </div>
    </section>
  )
}

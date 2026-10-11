'use client'

import { motion } from 'framer-motion'
import { X, Check, FileSpreadsheet, BellRing, FileCheck, Users } from 'lucide-react'
import { SectionHead } from './soft'

const comparisons = [
  {
    pain: 'Expiry dates buried in spreadsheet rows',
    fix: 'Automatic reminders at 90, 60, 30, 7 and 1 day',
    icon: BellRing,
    tint: 'bg-amber-100 text-amber-600 dark:bg-amber-500/15 dark:text-amber-400',
  },
  {
    pain: 'Audit panic every time an inspector walks in',
    fix: 'One-click audit-ready reports, filtered any way you need',
    icon: FileCheck,
    tint: 'bg-emerald-100 text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-400',
  },
  {
    pain: 'Chasing employees for certificates and documents',
    fix: 'Self-upload portal — the team updates their own records',
    icon: Users,
    tint: 'bg-violet-100 text-violet-600 dark:bg-violet-500/15 dark:text-violet-400',
  },
]

/**
 * Honest "why switch" section — no fabricated quotes or stats.
 * Compares the spreadsheet workflow with what CertTracker actually does.
 */
export function Testimonials() {
  return (
    <section className="relative overflow-hidden bg-white dark:bg-slate-950 py-24 sm:py-32">
      <div className="animate-blob pointer-events-none absolute -left-32 top-16 h-80 w-80 bg-blue-100/50 dark:bg-blue-500/10 blur-3xl" />
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-80px' }} transition={{ duration: 0.7 }}>
          <SectionHead
            pill="Why switch"
            title={<>Spreadsheets weren't built <span className="bg-gradient-to-r from-blue-600 to-violet-600 dark:from-blue-400 dark:to-violet-400 bg-clip-text text-transparent">for compliance.</span></>}
            lede="If you're tracking certifications in Excel or Google Sheets today, here's exactly what changes on day one."
          />
        </motion.div>

        <div className="mx-auto mt-14 max-w-4xl space-y-4">
          {comparisons.map((c, i) => (
            <motion.div
              key={c.pain}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.55, delay: i * 0.08 }}
              className="grid grid-cols-1 gap-4 md:grid-cols-2"
            >
              <div className="flex items-start gap-3.5 rounded-[1.5rem] border border-slate-100 dark:border-white/10 bg-slate-50/70 dark:bg-white/5 p-6">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-slate-200/70 dark:bg-white/10">
                  <X className="h-5 w-5 text-slate-400 dark:text-slate-500" strokeWidth={2.5} />
                </span>
                <div>
                  <p className="flex items-center gap-2 text-xs font-black uppercase tracking-widest text-slate-400 dark:text-slate-500">
                    <FileSpreadsheet className="h-3.5 w-3.5" />
                    The spreadsheet way
                  </p>
                  <p className="mt-2 font-semibold text-slate-500 dark:text-slate-400 line-through decoration-slate-300 dark:decoration-slate-600">{c.pain}</p>
                </div>
              </div>
              <div className="flex items-start gap-3.5 rounded-[1.5rem] border border-indigo-100 dark:border-indigo-500/20 bg-white dark:bg-slate-900 p-6 shadow-soft">
                <motion.span
                  whileHover={{ rotate: -8, scale: 1.08 }}
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl ${c.tint}`}
                >
                  <c.icon className="h-5 w-5" />
                </motion.span>
                <div>
                  <p className="flex items-center gap-2 text-xs font-black uppercase tracking-widest text-indigo-500 dark:text-indigo-400">
                    <Check className="h-3.5 w-3.5" strokeWidth={3} />
                    The CertTracker way
                  </p>
                  <p className="mt-2 font-bold text-slate-900 dark:text-white">{c.fix}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mx-auto mt-10 max-w-2xl text-center text-sm leading-relaxed text-slate-400 dark:text-slate-500"
        >
          Import your existing spreadsheet in about 30 seconds per person — your data,
          your columns, no re-typing. Try it free for 14 days and compare.
        </motion.p>
      </div>
    </section>
  )
}

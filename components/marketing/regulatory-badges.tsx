'use client'

import { motion } from 'framer-motion'

const regulations = [
  'OSHA', 'FMCSA', 'DOT', 'HIPAA', 'FDA', 'TJC', 'ISO 45001', 'ISO 22000', 'EU-OSHA', 'NEBOSH',
  'EPA', 'FAA',
]

export function RegulatoryBadges() {
  return (
    <section className="overflow-hidden bg-white dark:bg-slate-950 py-14">
      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="mb-8 text-center text-xs font-bold uppercase tracking-[0.2em] text-slate-400 dark:text-slate-500"
      >
        Built for regulated industries & standards
      </motion.p>
      <div className="relative">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-32 bg-gradient-to-r from-white dark:from-slate-950 to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-32 bg-gradient-to-l from-white dark:from-slate-950 to-transparent" />
        <div className="animate-marquee flex w-max gap-4">
          {[...regulations, ...regulations].map((r, i) => (
            <span
              key={`${r}-${i}`}
              className="flex items-center gap-2 whitespace-nowrap rounded-full border border-slate-100 dark:border-white/10 bg-slate-50 dark:bg-white/5 px-6 py-3 text-sm font-extrabold text-slate-600 dark:text-slate-300 shadow-soft"
            >
              <span className="h-2 w-2 rounded-full bg-gradient-to-br from-blue-400 to-violet-500" />
              {r}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}

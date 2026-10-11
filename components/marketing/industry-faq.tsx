'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus } from 'lucide-react'
import { cn } from '@/lib/utils'

interface IndustryFAQItem {
  q: string
  a: string
}

export function IndustryFAQ({ faqs }: { faqs: IndustryFAQItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <div className="space-y-3">
      {faqs.map((faq, i) => {
        const open = openIndex === i
        return (
          <div
            key={i}
            className={cn(
              'overflow-hidden rounded-3xl border transition-all duration-300',
              open ? 'border-indigo-100 bg-indigo-50/40 shadow-soft dark:border-indigo-500/25 dark:bg-indigo-500/10' : 'border-slate-100 bg-white hover:border-slate-200 hover:shadow-soft dark:border-white/10 dark:bg-slate-900 dark:hover:border-white/20 dark:hover:shadow-soft'
            )}
          >
            <button
              onClick={() => setOpenIndex(open ? null : i)}
              aria-expanded={open}
              className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
            >
              <span className="text-[15px] font-bold text-slate-900 dark:text-white">{faq.q}</span>
              <motion.span
                animate={{ rotate: open ? 45 : 0 }}
                transition={{ duration: 0.25 }}
                className={cn(
                  'flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-colors',
                  open ? 'bg-gradient-to-br from-blue-600 to-violet-600 text-white' : 'bg-slate-100 text-slate-500 dark:bg-white/10 dark:text-slate-400'
                )}
              >
                <Plus className="h-4 w-4" strokeWidth={2.5} />
              </motion.span>
            </button>
            <AnimatePresence initial={false}>
              {open && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                >
                  <p className="px-6 pb-6 text-sm leading-relaxed text-slate-500 dark:text-slate-400">{faq.a}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )
      })}
    </div>
  )
}

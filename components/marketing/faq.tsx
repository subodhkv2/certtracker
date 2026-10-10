'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus, MessageCircle } from 'lucide-react'
import { faqs } from '@/lib/faq-data'
import { SectionHead, Pill } from './soft'
import { cn } from '@/lib/utils'

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <section className="bg-white dark:bg-slate-950 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-80px' }} transition={{ duration: 0.7 }}>
          <SectionHead
            pill="Questions"
            title="Everything you're wondering"
            lede="Quick answers. Still curious? We reply to every email personally."
          />
        </motion.div>

        <div className="mx-auto mt-14 grid max-w-5xl grid-cols-1 gap-8 lg:grid-cols-3">
          <div className="space-y-3 lg:col-span-2">
            {faqs.map((faq, i) => {
              const open = openIndex === i
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.5, delay: i * 0.04 }}
                  className={cn(
                    'overflow-hidden rounded-3xl border transition-all duration-300',
                    open ? 'border-indigo-100 dark:border-indigo-500/20 bg-indigo-50/40 dark:bg-indigo-500/10 shadow-soft' : 'border-slate-100 dark:border-white/10 bg-white dark:bg-slate-900 hover:border-slate-200 dark:hover:border-white/20 hover:shadow-soft'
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
                        open ? 'bg-gradient-to-br from-blue-600 to-violet-600 text-white' : 'bg-slate-100 dark:bg-white/10 text-slate-500 dark:text-slate-400'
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
                </motion.div>
              )
            })}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.6, delay: 0.15 }}
          >
            <div className="rounded-[1.75rem] bg-gradient-to-br from-indigo-500 via-blue-600 to-violet-600 p-8 text-white shadow-soft-lg">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/15">
                <MessageCircle className="h-6 w-6" />
              </span>
              <h3 className="mt-5 text-xl font-extrabold">Still have questions?</h3>
              <p className="mt-2 text-sm leading-relaxed text-indigo-100">
                Talk to a human — we answer every email personally, usually within a day.
              </p>
              <a
                href="mailto:support@getcerttracker.com"
                className="mt-6 inline-flex rounded-full bg-white px-5 py-2.5 text-sm font-bold text-indigo-700 shadow-soft transition-transform hover:-translate-y-0.5"
              >
                support@getcerttracker.com
              </a>
              <div className="mt-6 flex flex-wrap gap-2">
                <Pill color="blue" className="border-white/20 bg-white/10 text-indigo-100">No bots</Pill>
                <Pill color="blue" className="border-white/20 bg-white/10 text-indigo-100">Real humans</Pill>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

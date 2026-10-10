'use client'

import { useState } from 'react'
import { Plus } from 'lucide-react'
import { AnimatePresence } from 'framer-motion'
import { faqs } from '@/lib/faq-data'
import { ScrollReveal, StaggerContainer, StaggerItem, motion } from '@/components/ui/motion'
import { SectionHead } from './swiss'

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <section id="faq" className="py-16 sm:py-24 bg-white dark:bg-neutral-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <SectionHead
            index="07"
            kicker="Questions"
            title="Frequently asked questions"
            lede="Everything you need to know before getting started."
          />
        </ScrollReveal>

        <div className="mt-10 grid grid-cols-12 gap-8">
          <StaggerContainer className="col-span-12 lg:col-span-8 border-t-2 border-neutral-900 dark:border-white" staggerDelay={0.06}>
            {faqs.map((faq, i) => {
              const isOpen = openIndex === i
              return (
                <StaggerItem key={i}>
                  <div className="border-b border-neutral-200 dark:border-white/10">
                    <button
                      id={`faq-btn-${i}`}
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${i}`}
                      onClick={() => setOpenIndex(isOpen ? null : i)}
                      className="w-full flex items-center gap-5 py-5 text-left px-1"
                    >
                      <span className="text-[11px] font-mono text-neutral-400 tabular-nums shrink-0">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      <span className={`flex-1 text-base sm:text-lg font-extrabold tracking-tight ${isOpen ? 'text-blue-700 dark:text-blue-400' : 'text-neutral-900 dark:text-white'}`}>
                        {faq.q}
                      </span>
                      <motion.span
                        animate={{ rotate: isOpen ? 45 : 0 }}
                        transition={{ duration: 0.25 }}
                        className="shrink-0"
                      >
                        <Plus className={`h-5 w-5 ${isOpen ? 'text-blue-700 dark:text-blue-400' : 'text-neutral-400'}`} strokeWidth={2.5} />
                      </motion.span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          id={`faq-panel-${i}`}
                          role="region"
                          aria-labelledby={`faq-btn-${i}`}
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
                          className="overflow-hidden"
                        >
                          <p className="pl-10 sm:pl-12 pr-4 pb-6 text-[15px] leading-relaxed text-neutral-600 dark:text-neutral-400 max-w-3xl">
                            {faq.a}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </StaggerItem>
              )
            })}
          </StaggerContainer>

          <div className="col-span-12 lg:col-span-4">
            <div className="border-2 border-neutral-900 dark:border-white p-6 lg:sticky lg:top-24">
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-neutral-500">Still have questions?</p>
              <p className="mt-3 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
                Talk to a human — we answer every email personally.
              </p>
              <a
                href="mailto:support@getcerttracker.com"
                className="mt-5 inline-block text-[13px] font-bold uppercase tracking-[0.14em] text-blue-700 dark:text-blue-400 border-b-2 border-blue-700 dark:border-blue-400 pb-1 hover:opacity-80 transition-opacity"
              >
                support@getcerttracker.com
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

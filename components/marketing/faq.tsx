'use client'

import { useState } from 'react'
import { ChevronDown, HelpCircle } from 'lucide-react'
import { AnimatePresence } from 'framer-motion'
import { faqs } from '@/lib/faq-data'
import {
  ScrollReveal,
  StaggerContainer,
  StaggerItem,
  motion,
} from '@/components/ui/motion'

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <section id="faq" className="py-20 bg-gradient-to-b from-white to-gray-50 dark:from-slate-900 dark:to-slate-800/50">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="text-center mb-14">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-blue-50 dark:bg-blue-500/10 mb-5">
            <HelpCircle className="h-7 w-7 text-blue-600" />
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white">
            Frequently Asked Questions
          </h2>
          <p className="mt-4 text-lg text-gray-600 dark:text-gray-300">
            Everything you need to know before getting started
          </p>
        </ScrollReveal>

        <StaggerContainer className="space-y-3" staggerDelay={0.08}>
          {faqs.map((faq, i) => {
            const isOpen = openIndex === i
            return (
              <StaggerItem key={i}>
                <div
                  className={`rounded-xl border transition-all relative overflow-hidden ${
                    isOpen
                      ? 'bg-white dark:bg-slate-900 border-blue-200 dark:border-blue-700 shadow-elevated'
                      : 'bg-white dark:bg-slate-900 border-gray-100 dark:border-white/10 hover:border-gray-200 dark:hover:border-white/10'
                  }`}
                >
                  {/* Gradient left border indicator */}
                  <motion.div
                    className="absolute left-0 top-0 bottom-0 w-1 bg-blue-600 rounded-l-xl"
                    initial={false}
                    animate={{ opacity: isOpen ? 1 : 0, scaleY: isOpen ? 1 : 0 }}
                    transition={{ duration: 0.3 }}
                  />

                  <button
                    id={`faq-btn-${i}`}
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${i}`}
                    onClick={() => setOpenIndex(isOpen ? null : i)}
                    className="w-full flex items-center justify-between px-5 py-4 text-left"
                  >
                    <span className={`font-medium pr-4 transition-colors duration-200 ${isOpen ? 'text-blue-700 dark:text-blue-300' : 'text-gray-900 dark:text-white'}`}>
                      {faq.q}
                    </span>
                    <motion.div
                      animate={{ rotate: isOpen ? 180 : 0 }}
                      transition={{ duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
                      className="shrink-0"
                    >
                      <ChevronDown className={`h-5 w-5 ${isOpen ? 'text-blue-600' : 'text-gray-400 dark:text-gray-500'}`} />
                    </motion.div>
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
                        transition={{ duration: 0.35, ease: [0.25, 0.46, 0.45, 0.94] }}
                        className="overflow-hidden"
                      >
                        <div className="px-5 pb-5">
                          <p className="text-gray-600 dark:text-gray-300 leading-relaxed text-sm">
                            {faq.a}
                          </p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </StaggerItem>
            )
          })}
        </StaggerContainer>
      </div>
    </section>
  )
}

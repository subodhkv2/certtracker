'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { ArrowRight, X } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

export function StickyCTA() {
  const [visible, setVisible] = useState(false)
  const [dismissed, setDismissed] = useState(false)

  useEffect(() => {
    const hero = document.querySelector('[data-hero]')
    if (!hero) return
    const observer = new IntersectionObserver(([entry]) => {
      setVisible(!entry.isIntersecting)
    }, { threshold: 0 })
    observer.observe(hero)
    return () => observer.disconnect()
  }, [])

  return (
    <AnimatePresence>
      {!dismissed && visible && (
        <motion.div
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 80, opacity: 0 }}
          transition={{ type: 'spring', stiffness: 300, damping: 30 }}
          className="fixed bottom-0 left-0 right-0 z-50 bg-neutral-950 dark:bg-black border-t-2 border-neutral-900 dark:border-white"
        >
          <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between gap-4">
            <p className="text-sm text-neutral-300 hidden sm:block">
              <span className="font-extrabold uppercase tracking-[0.08em] text-white">Try CertTracker free for 14 days.</span>{' '}
              <span className="font-mono text-[12px] text-neutral-500">No credit card required.</span>
            </p>
            <div className="flex items-center gap-3 flex-1 sm:flex-none justify-end">
              <Link href="/signup">
                <Button size="sm" className="rounded-none bg-blue-700 hover:bg-blue-600 text-white text-[12px] font-bold uppercase tracking-[0.12em] px-5 shadow-none">
                  Start Free Trial
                  <ArrowRight className="ml-1.5 h-4 w-4" />
                </Button>
              </Link>
              <button
                onClick={() => setDismissed(true)}
                className="p-1.5 text-neutral-500 hover:text-white transition-colors"
                aria-label="Dismiss"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { ArrowRight, X } from 'lucide-react'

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

  if (dismissed || !visible) return null

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-t border-gray-200 shadow-lg animate-in slide-in-from-bottom-4 duration-300">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between gap-4">
        <p className="text-sm text-gray-600 hidden sm:block">
          <span className="font-semibold text-gray-900">Try CertTracker free for 14 days.</span>{' '}
          No credit card required.
        </p>
        <div className="flex items-center gap-3 flex-1 sm:flex-none justify-end">
          <Link href="/signup">
            <Button size="sm" className="shadow-sm">
              Start Free Trial
              <ArrowRight className="ml-1.5 h-4 w-4" />
            </Button>
          </Link>
          <button
            onClick={() => setDismissed(true)}
            className="p-1.5 text-gray-400 hover:text-gray-600 transition-colors"
            aria-label="Dismiss"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  )
}

'use client'

import { useState, useRef, useEffect } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { motion, AnimatePresence } from 'framer-motion'
import { Shield, Menu, X, ChevronDown, ArrowUpRight } from 'lucide-react'
import { ThemeToggle } from '@/components/theme-toggle'

const industries = [
  { name: 'Hospitality & Hotels', href: '/hospitality' },
  { name: 'Trucking & DOT', href: '/trucking' },
  { name: 'Construction & OSHA', href: '/construction' },
  { name: 'Healthcare', href: '/healthcare' },
  { name: 'Food Service', href: '/food-service' },
]

const resources = [
  {
    group: 'Learn',
    items: [
      { name: 'Blog', href: '/blog' },
      { name: 'Glossary', href: '/glossary' },
      { name: 'Security & Trust', href: '/security' },
      { name: 'Certification Tracker Template', href: '/resources/employee-certification-tracker-template' },
      { name: 'Hotel Training Matrix Template', href: '/resources/hotel-training-matrix-template' },
    ],
  },
  {
    group: 'Certifications',
    items: [
      { name: 'Certification Types', href: '/certification-types' },
    ],
  },
  {
    group: 'Compare',
    items: [
      { name: 'vs Spreadsheets', href: '/compare/spreadsheets' },
      { name: 'vs Manual Tracking', href: '/compare/manual-tracking' },
      { name: 'vs Paper Records', href: '/compare/paper-records' },
      { name: 'vs Compliance Software', href: '/compare/compliance-software' },
      { name: 'vs HR Software', href: '/compare/hr-software' },
    ],
  },
  {
    group: 'Free Tools',
    items: [
      { name: 'Compliance Cost Calculator', href: '/tools/compliance-calculator' },
      { name: 'Expiry Date Checker', href: '/tools/expiry-checker' },
    ],
  },
]

const navLink =
  'text-[12px] font-bold uppercase tracking-[0.14em] text-neutral-600 dark:text-neutral-400 hover:text-neutral-950 dark:hover:text-white transition-colors'

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [industriesOpen, setIndustriesOpen] = useState(false)
  const [resourcesOpen, setResourcesOpen] = useState(false)
  const industriesRef = useRef<HTMLDivElement>(null)
  const resourcesRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      const target = e.target as Node
      if (industriesRef.current && !industriesRef.current.contains(target)) setIndustriesOpen(false)
      if (resourcesRef.current && !resourcesRef.current.contains(target)) setResourcesOpen(false)
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  return (
    <nav className="sticky top-0 z-50 bg-white dark:bg-neutral-950 border-b-2 border-neutral-900 dark:border-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16">
        <Link href="/" className="flex items-center gap-2">
          <Shield className="h-6 w-6 text-blue-700 dark:text-blue-400" strokeWidth={2.5} />
          <span className="text-lg font-extrabold tracking-[-0.02em] text-neutral-950 dark:text-white">
            CertTracker
          </span>
        </Link>

        <div className="hidden md:flex items-center gap-7">
          <div className="relative" ref={industriesRef}>
            <button
              onClick={() => setIndustriesOpen(!industriesOpen)}
              aria-expanded={industriesOpen}
              aria-haspopup="true"
              className={`flex items-center gap-1 ${navLink}`}
            >
              Industries
              <motion.div animate={{ rotate: industriesOpen ? 180 : 0 }} transition={{ duration: 0.2 }}>
                <ChevronDown className="h-3.5 w-3.5" />
              </motion.div>
            </button>
            <AnimatePresence>
              {industriesOpen && (
                <motion.div
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.15 }}
                  className="absolute top-full left-0 mt-3 w-60 bg-white dark:bg-neutral-950 border-2 border-neutral-900 dark:border-white py-2 z-50"
                >
                  {industries.map((ind) => (
                    <Link
                      key={ind.href}
                      href={ind.href}
                      onClick={() => setIndustriesOpen(false)}
                      className="flex items-center justify-between px-4 py-2.5 text-sm font-medium text-neutral-700 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-white/5 hover:text-neutral-950 dark:hover:text-white transition-colors"
                    >
                      {ind.name}
                      <ArrowUpRight className="h-3.5 w-3.5 text-neutral-400" />
                    </Link>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div className="relative" ref={resourcesRef}>
            <button
              onClick={() => setResourcesOpen(!resourcesOpen)}
              aria-expanded={resourcesOpen}
              aria-haspopup="true"
              className={`flex items-center gap-1 ${navLink}`}
            >
              Resources
              <motion.div animate={{ rotate: resourcesOpen ? 180 : 0 }} transition={{ duration: 0.2 }}>
                <ChevronDown className="h-3.5 w-3.5" />
              </motion.div>
            </button>
            <AnimatePresence>
              {resourcesOpen && (
                <motion.div
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.15 }}
                  className="absolute top-full left-0 mt-3 w-80 bg-white dark:bg-neutral-950 border-2 border-neutral-900 dark:border-white py-2 z-50"
                >
                  {resources.map((section, i) => (
                    <div key={section.group}>
                      {i > 0 && <div className="mx-4 my-1 border-t border-neutral-200 dark:border-white/10" />}
                      <div className="px-4 py-1.5 text-[10px] font-bold text-neutral-400 uppercase tracking-[0.2em]">
                        {section.group}
                      </div>
                      {section.items.map((item) => (
                        <Link
                          key={item.href}
                          href={item.href}
                          onClick={() => setResourcesOpen(false)}
                          className="block px-4 py-2 text-sm font-medium text-neutral-700 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-white/5 hover:text-neutral-950 dark:hover:text-white transition-colors"
                        >
                          {item.name}
                        </Link>
                      ))}
                    </div>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <Link href="/why-certtracker" className={navLink}>
            Why CertTracker
          </Link>
          <Link href="/pricing" className={navLink}>
            Pricing
          </Link>
          <Link href="/demo" className={navLink}>
            Demo
          </Link>
          <Link href="/blog" className={navLink}>
            Blog
          </Link>

          <div className="flex items-center gap-4 ml-2">
            <ThemeToggle />
            <Link href="/login" className={navLink}>
              Sign In
            </Link>
            <Link href="/signup">
              <Button size="sm" className="rounded-none bg-blue-700 hover:bg-blue-800 text-white text-[12px] font-bold uppercase tracking-[0.12em] px-5 shadow-none">
                Start Free Trial
              </Button>
            </Link>
          </div>
        </div>

        <button
          className="md:hidden p-2"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle navigation menu"
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-6 w-6 text-neutral-800 dark:text-neutral-200" /> : <Menu className="h-6 w-6 text-neutral-800 dark:text-neutral-200" />}
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="md:hidden overflow-hidden border-t-2 border-neutral-900 dark:border-white bg-white dark:bg-neutral-950"
          >
            <div className="px-4 pb-6 pt-2 max-h-[80vh] overflow-y-auto">
              <div className="py-3 border-b border-neutral-200 dark:border-white/10">
                <div className="text-[10px] font-bold text-neutral-400 uppercase tracking-[0.2em] mb-1">Industries</div>
                {industries.map((ind) => (
                  <Link key={ind.href} href={ind.href} onClick={() => setMobileOpen(false)}
                    className="block py-2 text-sm font-semibold text-neutral-800 dark:text-neutral-200">
                    {ind.name}
                  </Link>
                ))}
              </div>
              {resources.map((section) => (
                <div key={section.group} className="py-3 border-b border-neutral-200 dark:border-white/10">
                  <div className="text-[10px] font-bold text-neutral-400 uppercase tracking-[0.2em] mb-1">{section.group}</div>
                  {section.items.map((item) => (
                    <Link key={item.href} href={item.href} onClick={() => setMobileOpen(false)}
                      className="block py-2 text-sm font-semibold text-neutral-800 dark:text-neutral-200">
                      {item.name}
                    </Link>
                  ))}
                </div>
              ))}
              <div className="py-3 space-y-1 border-b border-neutral-200 dark:border-white/10">
                <Link href="/why-certtracker" onClick={() => setMobileOpen(false)} className="block py-2 text-sm font-bold uppercase tracking-[0.14em] text-neutral-800 dark:text-neutral-200">Why CertTracker</Link>
                <Link href="/pricing" onClick={() => setMobileOpen(false)} className="block py-2 text-sm font-bold uppercase tracking-[0.14em] text-neutral-800 dark:text-neutral-200">Pricing</Link>
                <Link href="/demo" onClick={() => setMobileOpen(false)} className="block py-2 text-sm font-bold uppercase tracking-[0.14em] text-neutral-800 dark:text-neutral-200">Interactive Demo</Link>
              </div>
              <div className="flex items-center justify-between pt-4">
                <ThemeToggle />
                <div className="flex gap-3">
                  <Link href="/login">
                    <Button variant="outline" size="sm" className="rounded-none">Sign In</Button>
                  </Link>
                  <Link href="/signup">
                    <Button size="sm" className="rounded-none bg-blue-700 hover:bg-blue-800 text-white">Start Free Trial</Button>
                  </Link>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  )
}

'use client'

import { useState, useRef, useEffect, useCallback } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { motion, AnimatePresence } from 'framer-motion'
import { Shield, Menu, X, ChevronDown } from 'lucide-react'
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

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [industriesOpen, setIndustriesOpen] = useState(false)
  const [resourcesOpen, setResourcesOpen] = useState(false)
  const industriesRef = useRef<HTMLDivElement>(null)
  const resourcesRef = useRef<HTMLDivElement>(null)

  const handleScroll = useCallback(() => {
    setScrolled(window.scrollY > 10)
  }, [])

  useEffect(() => {
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [handleScroll])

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
    <nav className={`sticky top-0 z-50 bg-white dark:bg-slate-900 transition-shadow duration-300 ${scrolled ? 'shadow-md dark:shadow-lg dark:shadow-black/20 border-b border-gray-100 dark:border-white/10' : 'border-b border-gray-100 dark:border-white/10'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16">
        <Link href="/" className="flex items-center gap-2">
          <Shield className="h-7 w-7 text-blue-600" />
          <span className="text-xl font-bold text-gray-900 dark:text-white">CertTracker</span>
        </Link>

        <div className="hidden md:flex items-center gap-6">
          <div className="relative" ref={industriesRef}>
            <button
              onClick={() => setIndustriesOpen(!industriesOpen)}
              aria-expanded={industriesOpen}
              aria-haspopup="true"
              className="flex items-center gap-1 text-sm font-medium text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition-colors"
            >
              Industries
              <motion.div animate={{ rotate: industriesOpen ? 180 : 0 }} transition={{ duration: 0.2 }}>
                <ChevronDown className="h-3.5 w-3.5" />
              </motion.div>
            </button>
            <AnimatePresence>
              {industriesOpen && (
                <motion.div
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.15 }}
                  className="absolute top-full left-0 mt-2 w-52 bg-white dark:bg-slate-900 rounded-xl shadow-lg dark:shadow-lg dark:shadow-black/20 border border-gray-100 dark:border-white/10 py-1.5 z-50"
                >
                  {industries.map((ind) => (
                    <Link
                      key={ind.href}
                      href={ind.href}
                      onClick={() => setIndustriesOpen(false)}
                      className="block px-4 py-2.5 text-sm text-gray-600 dark:text-gray-300 hover:bg-blue-50 dark:hover:bg-blue-500/10 hover:text-blue-700 dark:hover:text-blue-400 transition-colors"
                    >
                      {ind.name}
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
              className="flex items-center gap-1 text-sm font-medium text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition-colors"
            >
              Resources
              <motion.div animate={{ rotate: resourcesOpen ? 180 : 0 }} transition={{ duration: 0.2 }}>
                <ChevronDown className="h-3.5 w-3.5" />
              </motion.div>
            </button>
            <AnimatePresence>
              {resourcesOpen && (
                <motion.div
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.15 }}
                  className="absolute top-full left-0 mt-2 w-72 bg-white dark:bg-slate-900 rounded-xl shadow-lg dark:shadow-lg dark:shadow-black/20 border border-gray-100 dark:border-white/10 py-2 z-50"
                >
                  {resources.map((section, i) => (
                    <div key={section.group}>
                      {i > 0 && <div className="mx-3 my-1 border-t border-gray-100 dark:border-white/10" />}
                      <div className="px-4 py-1.5 text-[10px] font-semibold text-gray-400 dark:text-gray-500 uppercase tracking-wider">
                        {section.group}
                      </div>
                      {section.items.map((item) => (
                        <Link
                          key={item.href}
                          href={item.href}
                          onClick={() => setResourcesOpen(false)}
                          className="block px-4 py-2 text-sm text-gray-600 dark:text-gray-300 hover:bg-blue-50 dark:hover:bg-blue-500/10 hover:text-blue-700 dark:hover:text-blue-400 transition-colors"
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

          <Link href="/why-certtracker" className="text-sm font-medium text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition-colors">
            Why CertTracker
          </Link>
          <Link href="/pricing" className="text-sm font-medium text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition-colors">
            Pricing
          </Link>
          <Link href="/demo" className="text-sm font-medium text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition-colors">
            Interactive Demo
          </Link>
          <Link href="/blog" className="text-sm font-medium text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition-colors">
            Blog
          </Link>

          <div className="flex items-center gap-3 ml-2">
            <ThemeToggle />
            <Link href="/login">
              <Button variant="ghost" size="sm">Sign In</Button>
            </Link>
            <Link href="/signup">
              <Button size="sm" className="bg-blue-600 hover:bg-blue-700 text-white shadow-sm">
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
          {mobileOpen ? <X className="h-6 w-6 text-gray-700 dark:text-gray-200" /> : <Menu className="h-6 w-6 text-gray-700 dark:text-gray-200" />}
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="md:hidden overflow-hidden border-t border-gray-100 dark:border-white/10 bg-white dark:bg-slate-900"
          >
            <div className="px-4 pb-4 pt-2 space-y-2 max-h-[80vh] overflow-y-auto">
              <div className="py-2">
                <div className="text-xs font-semibold text-gray-400 dark:text-gray-500 uppercase tracking-wider mb-1">Industries</div>
                {industries.map((ind) => (
                  <Link key={ind.href} href={ind.href} onClick={() => setMobileOpen(false)}
                    className="block py-1.5 pl-2 text-sm text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white">
                    {ind.name}
                  </Link>
                ))}
              </div>
              {resources.map((section) => (
                <div key={section.group} className="py-2">
                  <div className="text-xs font-semibold text-gray-400 dark:text-gray-500 uppercase tracking-wider mb-1">{section.group}</div>
                  {section.items.map((item) => (
                    <Link key={item.href} href={item.href} onClick={() => setMobileOpen(false)}
                      className="block py-1.5 pl-2 text-sm text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white">
                      {item.name}
                    </Link>
                  ))}
                </div>
              ))}
              <Link href="/why-certtracker" onClick={() => setMobileOpen(false)}
                className="block py-2 text-sm text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white">Why CertTracker</Link>
              <Link href="/pricing" onClick={() => setMobileOpen(false)}
                className="block py-2 text-sm text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white">Pricing</Link>
              <Link href="/demo" onClick={() => setMobileOpen(false)}
                className="block py-2 text-sm text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white">Interactive Demo</Link>
              <div className="pt-2">
                <ThemeToggle />
              </div>
              <div className="flex gap-3 pt-2">
                <Link href="/login" className="flex-1">
                  <Button variant="outline" size="sm" className="w-full">Sign In</Button>
                </Link>
                <Link href="/signup" className="flex-1">
                  <Button size="sm" className="w-full bg-blue-600 hover:bg-blue-700 text-white">Start Free Trial</Button>
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  )
}

'use client'

import { useState, useRef, useEffect } from 'react'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import { ShieldCheck, Menu, X, ChevronDown, ArrowUpRight, ArrowRight } from 'lucide-react'
import { ThemeToggle } from '@/components/theme-toggle'

const industries = [
  { name: 'Hospitality & Hotels', href: '/hospitality', emoji: '🏨' },
  { name: 'Trucking & DOT', href: '/trucking', emoji: '🚚' },
  { name: 'Construction & OSHA', href: '/construction', emoji: '🏗️' },
  { name: 'Healthcare', href: '/healthcare', emoji: '🏥' },
  { name: 'Food Service', href: '/food-service', emoji: '🍽️' },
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
  'text-sm font-semibold text-slate-600 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white transition-colors'

function Dropdown({
  label,
  children,
  width,
}: {
  label: string
  children: (close: () => void) => React.ReactNode
  width: string
}) {
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    function onDown(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('mousedown', onDown)
    return () => document.removeEventListener('mousedown', onDown)
  }, [])
  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-haspopup="true"
        className={`flex items-center gap-1 ${navLink}`}
      >
        {label}
        <motion.span animate={{ rotate: open ? 180 : 0 }} transition={{ duration: 0.2 }}>
          <ChevronDown className="h-4 w-4" />
        </motion.span>
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.97 }}
            transition={{ duration: 0.18 }}
            className={`absolute top-full left-1/2 -translate-x-1/2 mt-4 ${width} rounded-3xl border border-slate-100 bg-white/95 p-2 shadow-soft-lg backdrop-blur-xl dark:bg-slate-900/95 dark:border-white/10 z-50`}
          >
            {children(() => setOpen(false))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <div className="fixed top-4 inset-x-0 z-50 px-4">
      <motion.nav
        initial={{ y: -32, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 200, damping: 24 }}
        className="mx-auto flex h-16 max-w-6xl items-center justify-between rounded-full border border-white/60 bg-white/75 py-2 pl-5 pr-2 shadow-soft backdrop-blur-xl dark:bg-slate-900/75 dark:border-white/10"
      >
        <Link href="/" className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500 via-indigo-500 to-violet-500 shadow-glow-blue">
            <ShieldCheck className="h-5 w-5 text-white" strokeWidth={2.5} />
          </span>
          <span className="text-lg font-extrabold tracking-tight text-slate-900 dark:text-white">
            CertTracker
          </span>
        </Link>

        <div className="hidden items-center gap-7 lg:flex">
          <Dropdown label="Industries" width="w-72">
            {(close) => (
              <>
                {industries.map((ind) => (
                  <Link
                    key={ind.href}
                    href={ind.href}
                    onClick={close}
                    className="flex items-center gap-3 rounded-2xl px-3.5 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:bg-indigo-50 hover:text-slate-950 dark:text-slate-200 dark:hover:bg-white/5 dark:hover:text-white"
                  >
                    <span className="text-lg">{ind.emoji}</span>
                    {ind.name}
                    <ArrowUpRight className="ml-auto h-4 w-4 text-slate-300" />
                  </Link>
                ))}
              </>
            )}
          </Dropdown>
          <Dropdown label="Resources" width="w-80">
            {(close) => (
              <>
                {resources.map((section, i) => (
                  <div key={section.group}>
                    {i > 0 && <div className="mx-3 my-1.5 border-t border-slate-100 dark:border-white/10" />}
                    <div className="px-3.5 pb-1 pt-2 text-[11px] font-bold uppercase tracking-widest text-slate-400">
                      {section.group}
                    </div>
                    {section.items.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={close}
                        className="block rounded-2xl px-3.5 py-2 text-sm font-medium text-slate-600 transition-colors hover:bg-indigo-50 hover:text-slate-950 dark:text-slate-300 dark:hover:bg-white/5 dark:hover:text-white"
                      >
                        {item.name}
                      </Link>
                    ))}
                  </div>
                ))}
              </>
            )}
          </Dropdown>
          <Link href="/why-certtracker" className={navLink}>Why CertTracker</Link>
          <Link href="/pricing" className={navLink}>Pricing</Link>
          <Link href="/demo" className={navLink}>Demo</Link>
        </div>

        <div className="hidden items-center gap-2 lg:flex">
          <ThemeToggle />
          <Link href="/login" className={`${navLink} px-3`}>
            Sign in
          </Link>
          <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }}>
            <Link
              href="/signup"
              className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 px-5 py-2.5 text-sm font-bold text-white shadow-glow-blue"
            >
              Start free
              <ArrowRight className="h-4 w-4" />
            </Link>
          </motion.div>
        </div>

        <button
          className="flex h-11 w-11 items-center justify-center rounded-full bg-slate-100 lg:hidden dark:bg-white/10"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle navigation menu"
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </motion.nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ duration: 0.22 }}
            className="mx-auto mt-2 max-h-[75vh] max-w-6xl overflow-y-auto rounded-[1.75rem] border border-white/60 bg-white/95 p-4 shadow-soft-lg backdrop-blur-xl lg:hidden dark:bg-slate-900/95 dark:border-white/10"
          >
            <div className="px-2 py-2">
              <div className="text-[11px] font-bold uppercase tracking-widest text-slate-400 mb-1">Industries</div>
              {industries.map((ind) => (
                <Link key={ind.href} href={ind.href} onClick={() => setMobileOpen(false)}
                  className="flex items-center gap-3 rounded-2xl px-3 py-2.5 text-sm font-semibold text-slate-700 dark:text-slate-200">
                  <span className="text-lg">{ind.emoji}</span>{ind.name}
                </Link>
              ))}
            </div>
            <div className="grid grid-cols-2 gap-1 px-2 py-2">
              {[
                { n: 'Why CertTracker', h: '/why-certtracker' },
                { n: 'Pricing', h: '/pricing' },
                { n: 'Demo', h: '/demo' },
                { n: 'Blog', h: '/blog' },
              ].map((l) => (
                <Link key={l.h} href={l.h} onClick={() => setMobileOpen(false)}
                  className="rounded-2xl bg-slate-50 px-4 py-3 text-sm font-bold text-slate-800 dark:bg-white/5 dark:text-slate-100">
                  {l.n}
                </Link>
              ))}
            </div>
            <div className="flex gap-2 p-2">
              <Link href="/login" onClick={() => setMobileOpen(false)}
                className="flex-1 rounded-full border border-slate-200 px-4 py-3 text-center text-sm font-bold text-slate-700 dark:border-white/15 dark:text-slate-200">
                Sign in
              </Link>
              <Link href="/signup" onClick={() => setMobileOpen(false)}
                className="flex-1 rounded-full bg-gradient-to-r from-blue-600 to-violet-600 px-4 py-3 text-center text-sm font-bold text-white shadow-glow-blue">
                Start free
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

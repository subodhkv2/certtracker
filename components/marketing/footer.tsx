'use client'

import Link from 'next/link'
import { ShieldCheck, Mail } from 'lucide-react'

const cols: { title: string; links: { name: string; href: string }[] }[] = [
  {
    title: 'Product',
    links: [
      { name: 'Why CertTracker', href: '/why-certtracker' },
      { name: 'Pricing', href: '/pricing' },
      { name: 'Interactive Demo', href: '/demo' },
      { name: 'Free Trial', href: '/signup' },
      { name: 'Guides', href: '/guides' },
      { name: 'Free Tools', href: '/tools' },
      { name: 'Blog', href: '/blog' },
    ],
  },
  {
    title: 'Industries',
    links: [
      { name: 'Hospitality & Hotels', href: '/hospitality' },
      { name: 'Trucking & DOT', href: '/trucking' },
      { name: 'Construction & OSHA', href: '/construction' },
      { name: 'Healthcare', href: '/healthcare' },
      { name: 'Food Service', href: '/food-service' },
    ],
  },
  {
    title: 'Compare',
    links: [
      { name: 'All Comparisons', href: '/compare' },
      { name: 'vs J. J. Keller', href: '/compare/jj-keller' },
      { name: 'vs Tenstreet', href: '/compare/tenstreet' },
      { name: 'vs Fleetworthy', href: '/compare/fleetworthy' },
      { name: 'vs TalentLMS', href: '/compare/talentlms' },
      { name: 'vs BambooHR', href: '/compare/bamboohr' },
      { name: 'vs Spreadsheets', href: '/compare/spreadsheets' },
    ],
  },
  {
    title: 'Legal',
    links: [
      { name: 'Privacy Policy', href: '/privacy' },
      { name: 'Terms of Service', href: '/terms' },
      { name: 'Security & Trust', href: '/security' },
      { name: 'Cookie Policy', href: '/cookies' },
      { name: 'Refund Policy', href: '/refund-policy' },
    ],
  },
]

export function Footer() {
  return (
    <footer className="border-t border-slate-100 dark:border-white/10 bg-slate-50/60 dark:bg-slate-950">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="grid grid-cols-2 gap-10 md:grid-cols-6">
          <div className="col-span-2">
            <Link href="/" className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500 via-indigo-500 to-violet-500 shadow-glow-blue">
                <ShieldCheck className="h-5 w-5 text-white" strokeWidth={2.5} />
              </span>
              <span className="text-lg font-extrabold tracking-tight text-slate-900 dark:text-white">CertTracker</span>
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-slate-500 dark:text-slate-400">
              Employee certification and training management for teams that need clear, audit-ready records.
            </p>
            <a
              href="mailto:support@getcerttracker.com"
              className="mt-5 inline-flex items-center gap-2 rounded-full border border-slate-200 dark:border-white/15 bg-white dark:bg-slate-900 px-4 py-2 text-sm font-semibold text-slate-600 dark:text-slate-300 shadow-soft transition-colors hover:border-indigo-200 dark:hover:border-indigo-500/30 hover:text-indigo-700 dark:hover:text-indigo-400"
            >
              <Mail className="h-4 w-4" />
              support@getcerttracker.com
            </a>
          </div>
          {cols.map((col) => (
            <div key={col.title}>
              <h3 className="text-xs font-black uppercase tracking-[0.16em] text-slate-400 dark:text-slate-500">{col.title}</h3>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="text-sm font-medium text-slate-500 dark:text-slate-400 transition-colors hover:text-indigo-600 dark:hover:text-indigo-400">
                      {l.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-14 flex flex-col items-center justify-between gap-4 rounded-full border border-slate-100 dark:border-white/10 bg-white dark:bg-slate-900 px-6 py-4 shadow-soft sm:flex-row">
          <p className="text-xs text-slate-400 dark:text-slate-500">© 2026 CertTracker — All rights reserved.</p>
          <div className="flex items-center gap-5 text-xs font-semibold text-slate-400 dark:text-slate-500">
            <Link href="/privacy" className="hover:text-indigo-600 dark:hover:text-indigo-400">Privacy</Link>
            <Link href="/terms" className="hover:text-indigo-600 dark:hover:text-indigo-400">Terms</Link>
            <Link href="/cookies" className="hover:text-indigo-600 dark:hover:text-indigo-400">Cookies</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}

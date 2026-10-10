'use client'

import Link from 'next/link'
import { Shield, Mail, User, ExternalLink } from 'lucide-react'

function FooterCol({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h3 className="text-[11px] font-bold uppercase tracking-[0.22em] text-neutral-500 mb-5">
        {title}
      </h3>
      <ul className="space-y-2.5">{children}</ul>
    </div>
  )
}

function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <li>
      <Link
        href={href}
        className="text-sm text-neutral-400 hover:text-white transition-colors"
      >
        {children}
      </Link>
    </li>
  )
}

const cols = [
  {
    title: 'Product',
    links: [
      ['/why-certtracker', 'Why CertTracker'],
      ['/pricing', 'Pricing'],
      ['/demo', 'Interactive Demo'],
      ['/signup', 'Free Trial'],
      ['/blog', 'Blog'],
      ['/certification-types', 'Certifications'],
      ['/glossary', 'Glossary'],
    ],
  },
  {
    title: 'Industries',
    links: [
      ['/hospitality', 'Hospitality & Hotels'],
      ['/trucking', 'Trucking & DOT'],
      ['/construction', 'Construction & OSHA'],
      ['/healthcare', 'Healthcare'],
      ['/food-service', 'Food Service'],
    ],
  },
  {
    title: 'Compare',
    links: [
      ['/compare/spreadsheets', 'vs Spreadsheets'],
      ['/compare/manual-tracking', 'vs Manual Tracking'],
      ['/compare/paper-records', 'vs Paper Records'],
      ['/compare/compliance-software', 'vs Compliance Software'],
      ['/compare/hr-software', 'vs HR Software'],
    ],
  },
  {
    title: 'Free Tools',
    links: [
      ['/tools/compliance-calculator', 'Compliance Calculator'],
      ['/tools/expiry-checker', 'Expiry Checker'],
      ['/resources/employee-certification-tracker-template', 'Certification Tracker Template'],
      ['/resources/certification-tracking-software-buyers-guide', "Software Buyer's Guide"],
      ['/resources/hotel-training-matrix-template', 'Hotel Training Matrix'],
    ],
  },
  {
    title: 'Legal',
    links: [
      ['/privacy', 'Privacy Policy'],
      ['/security', 'Security & Trust'],
      ['/terms', 'Terms of Service'],
      ['/cookies', 'Cookie Policy'],
      ['/refund', 'Refund Policy'],
    ],
  },
]

export function Footer() {
  function reopenCookieChoices() {
    window.localStorage.removeItem('certtracker-cookie-consent')
    window.dispatchEvent(new Event('certtracker-consent-updated'))
  }

  return (
    <footer className="bg-neutral-950 text-neutral-400 border-t-2 border-neutral-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-8">
        <div className="grid grid-cols-12 gap-10">
          <div className="col-span-12 lg:col-span-4">
            <div className="flex items-center gap-2.5 mb-5">
              <Shield className="h-7 w-7 text-blue-500" strokeWidth={2.5} />
              <span className="swiss-display text-2xl text-white">CertTracker</span>
            </div>
            <p className="text-sm max-w-sm leading-relaxed text-neutral-500 mb-6">
              Employee certification and training management for teams that need clear, audit-ready records.
            </p>
            <div className="flex items-center gap-3">
              <a
                href="https://www.linkedin.com/company/getcerttracker/?viewAsMember=true"
                target="_blank"
                rel="noopener noreferrer"
                className="h-10 w-10 border border-white/15 flex items-center justify-center text-neutral-400 hover:bg-blue-700 hover:border-blue-700 hover:text-white transition-colors"
                aria-label="LinkedIn"
              >
                <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
              </a>
              <a
                href="mailto:support@getcerttracker.com"
                className="h-10 w-10 border border-white/15 flex items-center justify-center text-neutral-400 hover:bg-blue-700 hover:border-blue-700 hover:text-white transition-colors"
                aria-label="Email"
              >
                <Mail className="h-4 w-4" />
              </a>
              <Link
                href="/about"
                className="h-10 w-10 border border-white/15 flex items-center justify-center text-neutral-400 hover:bg-blue-700 hover:border-blue-700 hover:text-white transition-colors"
                aria-label="About Us"
              >
                <User className="h-4 w-4" />
              </Link>
            </div>
            <a
              href="mailto:support@getcerttracker.com"
              className="mt-6 inline-block text-sm font-mono text-neutral-400 hover:text-white transition-colors"
            >
              support@getcerttracker.com
            </a>
          </div>

          <div className="col-span-12 lg:col-span-8 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-8">
            {cols.map((col) => (
              <FooterCol key={col.title} title={col.title}>
                {col.links.map(([href, label]) => (
                  <FooterLink key={href} href={href}>{label}</FooterLink>
                ))}
              </FooterCol>
            ))}
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <p className="text-[12px] font-mono text-neutral-600">
            &copy; {new Date().getFullYear()} CertTracker — All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <Link href="/privacy" className="text-[11px] font-bold uppercase tracking-[0.14em] text-neutral-500 hover:text-white transition-colors">Privacy</Link>
            <Link href="/terms" className="text-[11px] font-bold uppercase tracking-[0.14em] text-neutral-500 hover:text-white transition-colors">Terms</Link>
            <Link href="/cookies" className="text-[11px] font-bold uppercase tracking-[0.14em] text-neutral-500 hover:text-white transition-colors">Cookies</Link>
            <button type="button" onClick={reopenCookieChoices} className="text-[11px] font-bold uppercase tracking-[0.14em] text-neutral-500 hover:text-white transition-colors">Cookie choices</button>
            <a
              href="https://www.linkedin.com/company/getcerttracker/?viewAsMember=true"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-[0.14em] text-neutral-500 hover:text-white transition-colors"
            >
              LinkedIn <ExternalLink className="h-3 w-3" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}

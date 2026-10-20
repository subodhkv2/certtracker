import type { Metadata } from 'next'
import Link from 'next/link'
import { Navbar } from '@/components/marketing/navbar'
import { Footer } from '@/components/marketing/footer'
import { PageHero, PageCTA, SectionHead, SoftCard } from '@/components/marketing/soft'
import { FaqSection, FaqJsonLd } from '@/components/marketing/faq-section'
import { CheckCircle, XCircle, ArrowRight } from 'lucide-react'

export const metadata: Metadata = {
  title: 'BambooHR Alternative: Compare Price & Features (2026)',
  description:
    'Compare CertTracker vs BambooHR on pricing and purpose. BambooHR is a full HR platform at $10–$25 per employee per month; CertTracker is the flat-price compliance layer for certification expiries and audit evidence.',
  alternates: {
    canonical: 'https://getcerttracker.com/compare/bamboohr',
  },
  openGraph: {
    title: 'BambooHR Alternative: Compare Price & Features (2026)',
    description: 'Honest head-to-head: a per-employee HR platform vs flat-price certification tracking, including the real math at 50 employees.',
    url: 'https://getcerttracker.com/compare/bamboohr',
  },
  keywords: [
    'BambooHR alternative',
    'CertTracker vs BambooHR',
    'BambooHR pricing',
    'BambooHR certification tracking',
    'HR software vs certification tracking',
  ],
}

const comparisonRows = [
  {
    feature: 'What it is',
    competitor: 'Full HR platform: employee records, time off, onboarding, hiring (ATS), performance',
    certtracker: 'Focused certification & training compliance software — the layer an HRIS does not specialize in',
    competitorHas: true,
  },
  {
    feature: 'Pricing model',
    competitor: 'Per employee, per month: Core $10, Pro $17, Elite $25 (published starting prices; teams of 25 or fewer start at a flat $250/month)',
    certtracker: 'Flat by company size: $49 (50 employees), $99 (200), $149 (unlimited), $299 Fleet — new hires do not reprice your plan',
    competitorHas: true,
  },
  {
    feature: 'Cost at 50 employees',
    competitor: 'Pro at list price: $850/month ($17 × 50) — before quote-only add-ons like payroll and benefits administration',
    certtracker: 'Pro: $99/month flat — the entire compliance toolkit for the same headcount',
    competitorHas: false,
  },
  {
    feature: 'Free trial',
    competitor: '7-day free trial',
    certtracker: '14-day free trial, no credit card required',
    competitorHas: true,
  },
  {
    feature: 'Certification expiry tracking',
    competitor: 'Certification details can live in employee records and reports; there is no dedicated credential-expiry engine',
    certtracker: 'Purpose-built: every credential, every expiry, email + SMS reminders at 90/60/30/7/1 days to employee and manager',
    competitorHas: false,
  },
  {
    feature: 'Compliance training',
    competitor: 'Built-in compliance course library (via EasyLlama), with course counts varying by plan',
    certtracker: 'Tracks training records and certifications from any provider, plus one-click industry Compliance Packs',
    competitorHas: true,
  },
  {
    feature: 'Industry compliance packs',
    competitor: 'General HR tooling for any industry; compliance specifics are configured by you',
    certtracker: 'One-click packs for DOT trucking, OSHA construction, healthcare, and food service — the required credentials preloaded',
    competitorHas: false,
  },
  {
    feature: 'Audit evidence',
    competitor: 'Reports and data exports across HR records',
    certtracker: 'Audit Defense Mode: one-click audit evidence package (register, summary, action list) on Pro and up',
    competitorHas: true,
  },
  {
    feature: 'Full HR suite',
    competitor: 'Records, PTO tracking, onboarding workflows, applicant tracking, performance reviews, e-signatures',
    certtracker: 'Not offered — CertTracker does compliance records only and runs alongside your HR system',
    competitorHas: true,
  },
  {
    feature: 'Setup',
    competitor: 'Guided implementation; per-employee pricing means the bill grows with every hire',
    certtracker: 'Free done-for-you import within 48 hours; audit-ready in 30 days or we work free',
    competitorHas: false,
  },
]

const switchReasons = [
  {
    title: 'Per-employee pricing punishes a compliance need',
    description:
      'If the problem is expiring licenses, paying $17 per employee per month for a full HR platform is buying the whole orchard for an apple. CertTracker’s flat $49–$149 covers the compliance job at any headcount in tier — hiring ten people changes nothing.',
  },
  {
    title: 'An HRIS stores records; an expiry engine prevents lapses',
    description:
      'BambooHR is an excellent system of record. But a certification sitting in an employee profile does not chase its own renewal. CertTracker’s reminders escalate by email and SMS to the employee and their manager until the renewal is done.',
  },
  {
    title: 'You may not need to replace anything',
    description:
      'Most teams keep BambooHR for HR and add CertTracker for compliance. The honest question is not "which platform wins" — it is whether credential expiries get a dedicated owner. If they do not today, that is the gap CertTracker fills.',
  },
  {
    title: 'Audit day is a different sport',
    description:
      'When a DOT auditor, OSHA inspector, or surveyor asks for evidence, a general HR report is a starting point, not an answer. Audit Defense Mode assembles the register, compliance summary, and outstanding-action list in one click.',
  },
]

const faqs = [
  {
    q: 'How much does BambooHR cost?',
    a: 'BambooHR publishes starting prices (checked October 2026): Core $10, Pro $17, and Elite $25 per employee per month, with teams of 25 or fewer starting at a flat $250/month. Payroll, benefits administration, and time tracking are add-ons priced by quote. At 50 employees on Pro, list price is $850/month before add-ons. CertTracker is flat: $49/month up to 50 employees, $99 up to 200, $149 unlimited, $299 for the Fleet tier — for the certification-tracking job specifically.',
  },
  {
    q: 'Does BambooHR track certifications?',
    a: 'BambooHR stores employee information — including certification details — in employee records, offers reports, and includes a compliance course library. What it does not provide, based on its public product pages as of October 2026, is a dedicated credential-expiry system: per-credential renewal reminders to employees and managers, industry compliance packs, or an audit-evidence package. That specialization is CertTracker’s whole product.',
  },
  {
    q: 'When is BambooHR the better choice?',
    a: 'When you need an HR platform: employee records, time-off tracking, onboarding, hiring, performance management, and e-signatures in one system. BambooHR is one of the most popular HRIS products for small and mid-size companies for good reason. CertTracker is not an HR platform and does not try to be.',
  },
  {
    q: 'Do I have to replace BambooHR to use CertTracker?',
    a: 'No. CertTracker runs alongside your HR system and owns one job: certifications, training records, expiry reminders, and audit evidence. Many customers keep their HRIS exactly as it is and stop relying on it for credential expiries.',
  },
  {
    q: 'Can I migrate to CertTracker easily?',
    a: 'Yes. Export your employee list from BambooHR (or send your tracking spreadsheet) — our team imports your employees and certifications for free as part of onboarding, typically within 48 hours.',
  },
]

const industryLinks = [
  { href: '/trucking', label: 'Trucking & Fleet' },
  { href: '/construction', label: 'Construction' },
  { href: '/healthcare', label: 'Healthcare' },
]

export default function BambooHRPage() {
  return (
    <>
      <Navbar />

      <PageHero
        pill="Comparison"
        title="BambooHR Alternative: an Honest Comparison"
        lede="BambooHR is a fine HR platform — and at $17 per employee per month on Pro, a 50-person company pays $850 a month for it. If your actual pain is expiring certifications and audit evidence, that job has a flat-price specialist. Here is how CertTracker compares."
        secondaryCta={{ label: 'See pricing', href: '/pricing' }}
      />

      {/* Comparison Table */}
      <section className="bg-gradient-to-b from-white to-indigo-50/50 py-20 dark:from-slate-950 dark:to-indigo-950/30 sm:py-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <SectionHead
            pill="Side by side"
            title="Feature Comparison"
            lede="Based on public pricing and product pages as of October 2026."
          />
          <div className="mt-12 overflow-hidden rounded-[1.75rem] border border-slate-100 bg-white shadow-soft-lg dark:border-white/10 dark:bg-slate-900">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px]">
                <thead>
                  <tr className="bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 text-white">
                    <th className="px-6 py-5 text-left text-sm font-bold">Feature</th>
                    <th className="px-6 py-5 text-left text-sm font-bold">BambooHR</th>
                    <th className="px-6 py-5 text-left text-sm font-bold">
                      <span className="inline-flex items-center gap-2.5">
                        CertTracker
                        <span className="rounded-full bg-white/20 px-2.5 py-1 text-[10px] font-black uppercase tracking-wider">
                          Recommended
                        </span>
                      </span>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {comparisonRows.map((row, i) => (
                    <tr key={row.feature} className={i % 2 === 0 ? 'bg-white dark:bg-slate-900' : 'bg-slate-50/70 dark:bg-white/5'}>
                      <td className="px-6 py-5 text-sm font-bold text-slate-900 dark:text-white">{row.feature}</td>
                      <td className="px-6 py-5">
                        <div className="flex items-start gap-2.5">
                          <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-slate-100 dark:bg-white/10">
                            {row.competitorHas ? (
                              <CheckCircle className="h-4 w-4 text-slate-400 dark:text-slate-500" />
                            ) : (
                              <XCircle className="h-4 w-4 text-slate-400 dark:text-slate-500" />
                            )}
                          </span>
                          <span className="text-sm text-slate-500 dark:text-slate-400">{row.competitor}</span>
                        </div>
                      </td>
                      <td className="px-6 py-5">
                        <div className="flex items-start gap-2.5">
                          <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-100 dark:bg-emerald-500/15">
                            <CheckCircle className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                          </span>
                          <span className="text-sm font-medium text-slate-800 dark:text-slate-100">{row.certtracker}</span>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className="mt-4 text-center text-xs text-slate-400 dark:text-slate-500">
            Competitor details based on publicly available information as of October 2026 and may change.
          </p>
        </div>
      </section>

      {/* Why switch */}
      <section className="bg-white py-20 dark:bg-slate-950 sm:py-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <SectionHead
            pill="Why teams switch"
            title="Why Teams Add CertTracker Alongside BambooHR"
            lede="Not a replacement story — a specialization story."
          />
          <div className="mt-12 grid gap-5 md:grid-cols-2">
            {switchReasons.map((reason) => (
              <SoftCard key={reason.title} className="p-7">
                <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">{reason.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-500 dark:text-slate-400">{reason.description}</p>
              </SoftCard>
            ))}
          </div>
        </div>
      </section>

      <FaqSection
        faqs={faqs}
        lede="Straight answers about pricing, scope, and where each platform fits best."
      />

      {/* Industry links */}
      <section className="bg-white pb-20 dark:bg-slate-950 sm:pb-24">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
          <p className="text-sm font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
            CertTracker for your industry
          </p>
          <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
            {industryLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-5 py-2.5 text-sm font-bold text-slate-700 shadow-soft transition-colors hover:border-indigo-300 hover:text-indigo-700 dark:border-white/10 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-indigo-400/40 dark:hover:text-indigo-300"
              >
                {link.label}
                <ArrowRight className="h-4 w-4" />
              </Link>
            ))}
          </div>
          <p className="mt-6 text-sm text-slate-500 dark:text-slate-400">
            Prefer to see it first?{' '}
            <Link href="/demo" className="font-bold text-indigo-600 hover:underline dark:text-indigo-400">
              Watch the interactive demo
            </Link>
          </p>
        </div>
      </section>

      <PageCTA
        title="Own the Compliance Job — Free for 14 Days"
        copy="Import your spreadsheet today and see every expiry that matters by tomorrow. No credit card, no sales call."
        primaryLabel="Start Your Free 14-Day Trial"
      />

      <Footer />

      <FaqJsonLd faqs={faqs} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://getcerttracker.com' },
              { '@type': 'ListItem', position: 2, name: 'Compare', item: 'https://getcerttracker.com/compare' },
              { '@type': 'ListItem', position: 3, name: 'vs BambooHR' },
            ],
          }),
        }}
      />
    </>
  )
}

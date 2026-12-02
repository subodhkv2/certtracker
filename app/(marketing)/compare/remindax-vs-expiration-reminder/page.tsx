import type { Metadata } from 'next'
import Link from 'next/link'
import { Navbar } from '@/components/marketing/navbar'
import { Footer } from '@/components/marketing/footer'
import { PageHero, PageCTA, SectionHead, SoftCard } from '@/components/marketing/soft'
import { FaqSection, FaqJsonLd } from '@/components/marketing/faq-section'
import { CheckCircle, XCircle, ArrowRight } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Remindax vs Expiration Reminder: Which Is Better? (2026)',
  description:
    'Remindax is $29–$299/mo with a free plan; Expiration Reminder is $49–$399/mo. Compare both — and the $49/mo CertTracker upgrade.',
  alternates: {
    canonical: 'https://getcerttracker.com/compare/remindax-vs-expiration-reminder',
  },
  openGraph: {
    title: 'Remindax vs Expiration Reminder: Which Is Better? (2026)',
    description: 'Remindax vs Expiration Reminder head-to-head on price, seats, and reminders — plus the purpose-built CertTracker alternative at $49/month.',
    url: 'https://getcerttracker.com/compare/remindax-vs-expiration-reminder',
  },
  keywords: [
    'Remindax vs Expiration Reminder',
    'Expiration Reminder vs Remindax',
    'Remindax alternative',
    'Expiration Reminder alternative',
    'certification tracking software comparison',
  ],
}

const comparisonRows = [
  {
    feature: 'Starting paid price',
    remindax: '$29/month (Basic, 200 items)',
    er: '$49/month (Starter, 150 items)',
    certtracker: '$49/month (Starter, 50 employees)',
    remindaxHas: true,
    erHas: true,
  },
  {
    feature: 'Free option',
    remindax: 'Free forever plan (15 items, 1 user)',
    er: '14-day free trial only — no free plan',
    certtracker: '14-day free trial — no credit card required',
    remindaxHas: true,
    erHas: true,
  },
  {
    feature: 'Top plan',
    remindax: '$299/month (Premium, 3,000 items)',
    er: '$399/month (Enterprise, 2,500 items)',
    certtracker: '$299/month (Fleet, unlimited employees)',
    remindaxHas: true,
    erHas: true,
  },
  {
    feature: 'Pricing unit',
    remindax: 'Per tracked item',
    er: 'Per tracked item',
    certtracker: 'Per employee — unlimited certifications',
    remindaxHas: true,
    erHas: true,
  },
  {
    feature: 'User seats',
    remindax: '1 user (Basic) to 10 users (Premium)',
    er: 'Unlimited admin users',
    certtracker: 'Role-based team access',
    remindaxHas: true,
    erHas: true,
  },
  {
    feature: 'Reminder channels',
    remindax: 'Email, SMS & WhatsApp (SMS/WhatsApp via message credits)',
    er: 'Email & SMS (SMS included on all plans)',
    certtracker: 'Email & SMS at 90, 60, 30, 7, and 1 day (SMS on Pro and up)',
    remindaxHas: true,
    erHas: true,
  },
  {
    feature: 'Purpose-built for employee certs',
    remindax: 'General expiry tracking (items & documents)',
    er: 'General expiry tracking (licences, contracts, vendor docs)',
    certtracker: 'Built for employee certifications, licences & training',
    remindaxHas: false,
    erHas: false,
  },
  {
    feature: 'Training management',
    remindax: 'Certification and training logs, limited depth',
    er: 'Not a training management tool',
    certtracker: 'Training courses, sessions, assignments & completion history',
    remindaxHas: false,
    erHas: false,
  },
  {
    feature: 'Compliance matrix',
    remindax: 'Centralized dashboard',
    er: 'Compliance reports',
    certtracker: 'Employee × requirement matrix with gap view',
    remindaxHas: false,
    erHas: false,
  },
  {
    feature: 'Audit-ready reports',
    remindax: 'Basic reporting',
    er: 'Compliance reports available',
    certtracker: 'PDF & CSV reports + one-click Audit Defense Package on Pro and up',
    remindaxHas: false,
    erHas: true,
  },
  {
    feature: 'AI certificate scanner',
    remindax: 'Not offered',
    er: 'AI document scanning on top tier',
    certtracker: 'Photograph a certificate — dates and details auto-fill',
    remindaxHas: false,
    erHas: true,
  },
  {
    feature: 'Done-for-you data import',
    remindax: 'Self-service bulk import/export',
    er: 'Self-service import',
    certtracker: 'Free white-glove import on every plan — send your spreadsheet, we set it up',
    remindaxHas: false,
    erHas: false,
  },
]

const switchReasons = [
  {
    title: 'Per-employee pricing, not per-item',
    description:
      'Both tools charge by tracked item — every new certification raises your tier. CertTracker charges by employee with unlimited certifications, so a growing cert list never raises the bill.',
  },
  {
    title: 'Compliance, not just reminders',
    description:
      'Remindax and Expiration Reminder are generic reminder tools: they tell you a date is coming. CertTracker adds the compliance matrix (every employee × every requirement), training records, and audit-ready reports — the full picture auditors ask for.',
  },
  {
    title: 'Free import, not self-service',
    description:
      'Both rivals leave the data entry to you. Send us your spreadsheet and our team imports your employees and certifications for free, usually within 48 hours.',
  },
  {
    title: 'Certs and training in one place',
    description:
      'Neither tool manages training. CertTracker tracks the courses, sessions, and assignments that keep certifications valid, alongside the certifications themselves.',
  },
]

const faqs = [
  {
    q: 'Which is cheaper: Remindax or Expiration Reminder?',
    a: 'Remindax is cheaper at every tier — $29/month entry (vs $49), $299/month top plan (vs $399), plus a free forever plan for 15 items. Expiration Reminder carries more product: unlimited admin users, SMS on every tier, a mobile app, and integrations. Prices based on vendor pricing pages as of November 2026.',
  },
  {
    q: 'Which is better for employee certifications?',
    a: 'Both are generic expiry trackers — they track any dated item, from contracts to warranties. Neither is purpose-built for employee certifications and training. CertTracker is built for exactly that: employee certs, licences, training records, and a compliance matrix.',
  },
  {
    q: 'What does CertTracker cost compared to both?',
    a: 'CertTracker Starter is $49/month for 50 employees with unlimited certifications — the same entry price as Expiration Reminder, and more than the Remindax $29 entry. But CertTracker charges per employee, not per item, and includes training tracking, a compliance matrix, and free white-glove import.',
  },
  {
    q: 'Can I migrate from Remindax or Expiration Reminder to CertTracker?',
    a: 'Yes. Export your records and send them to us — our team imports your employees and certifications for free, usually within 48 hours.',
  },
  {
    q: 'Does CertTracker offer a free trial?',
    a: 'Yes — a 14-day free trial with no credit card required. Import your data and test reminders, the compliance matrix, and reports before paying anything.',
  },
]

const industryLinks = [
  { href: '/trucking', label: 'Trucking & Fleet' },
  { href: '/construction', label: 'Construction' },
  { href: '/healthcare', label: 'Healthcare' },
]

export default function RemindaxVsExpirationReminderPage() {
  return (
    <>
      <Navbar />

      <PageHero
        pill="Comparison"
        title="Remindax vs Expiration Reminder"
        lede="The two best-known generic expiry trackers, head to head — and the purpose-built alternative. Remindax wins on price; Expiration Reminder wins on breadth. Neither is built for employee certification compliance. Here is the honest breakdown."
        secondaryCta={{ label: 'See pricing', href: '/pricing' }}
      />

      {/* Comparison Table */}
      <section className="bg-gradient-to-b from-white to-indigo-50/50 py-20 dark:from-slate-950 dark:to-indigo-950/30 sm:py-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <SectionHead
            pill="Side by side"
            title="Three-Way Comparison"
            lede="Based on public pricing and feature pages as of December 2026. Expiration Reminder changed its tiers during 2026 — figures below reflect its pricing page as of November 2026."
          />
          <div className="mt-12 overflow-hidden rounded-[1.75rem] border border-slate-100 bg-white shadow-soft-lg dark:border-white/10 dark:bg-slate-900">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[860px]">
                <thead>
                  <tr className="bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 text-white">
                    <th className="px-6 py-5 text-left text-sm font-bold">Feature</th>
                    <th className="px-6 py-5 text-left text-sm font-bold">Remindax</th>
                    <th className="px-6 py-5 text-left text-sm font-bold">Expiration Reminder</th>
                    <th className="px-6 py-5 text-left text-sm font-bold">CertTracker</th>
                  </tr>
                </thead>
                <tbody>
                  {comparisonRows.map((row, i) => (
                    <tr key={row.feature} className={i % 2 === 0 ? 'bg-white dark:bg-slate-900' : 'bg-slate-50/70 dark:bg-white/5'}>
                      <td className="px-6 py-5 text-sm font-bold text-slate-900 dark:text-white">{row.feature}</td>
                      <td className="px-6 py-5">
                        <div className="flex items-start gap-2.5">
                          <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-slate-100 dark:bg-white/10">
                            {row.remindaxHas ? (
                              <CheckCircle className="h-4 w-4 text-slate-400 dark:text-slate-500" />
                            ) : (
                              <XCircle className="h-4 w-4 text-slate-400 dark:text-slate-500" />
                            )}
                          </span>
                          <span className="text-sm text-slate-500 dark:text-slate-400">{row.remindax}</span>
                        </div>
                      </td>
                      <td className="px-6 py-5">
                        <div className="flex items-start gap-2.5">
                          <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-slate-100 dark:bg-white/10">
                            {row.erHas ? (
                              <CheckCircle className="h-4 w-4 text-slate-400 dark:text-slate-500" />
                            ) : (
                              <XCircle className="h-4 w-4 text-slate-400 dark:text-slate-500" />
                            )}
                          </span>
                          <span className="text-sm text-slate-500 dark:text-slate-400">{row.er}</span>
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
            Competitor details based on publicly available pricing as of December 2026 and may change.
          </p>
        </div>
      </section>

      {/* Why switch */}
      <section className="bg-white py-20 dark:bg-slate-950 sm:py-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <SectionHead
            pill="Why teams upgrade"
            title="Why Teams Pick CertTracker Over Both"
            lede="Reminders are the starting point. Compliance is the job."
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
        lede="Straight answers about pricing, migration, and what each tool covers."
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
        title="Upgrade to Compliance-Grade Tracking — Free for 14 Days"
        copy="Send us your spreadsheet and wake up to a complete compliance dashboard. No credit card, no sales call."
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
              { '@type': 'ListItem', position: 3, name: 'Remindax vs Expiration Reminder' },
            ],
          }),
        }}
      />
    </>
  )
}

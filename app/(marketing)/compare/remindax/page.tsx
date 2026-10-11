import type { Metadata } from 'next'
import Link from 'next/link'
import { Navbar } from '@/components/marketing/navbar'
import { Footer } from '@/components/marketing/footer'
import { PageHero, PageCTA, SectionHead, SoftCard } from '@/components/marketing/soft'
import { FaqSection, FaqJsonLd } from '@/components/marketing/faq-section'
import { CheckCircle, XCircle, ArrowRight } from 'lucide-react'

export const metadata: Metadata = {
  title: 'CertTracker vs Remindax: Modern Certification Tracking Alternative',
  description:
    'Compare CertTracker vs Remindax on pricing, features, and design. Remindax starts cheaper — see why compliance teams choose a modern, purpose-built certification tracker with free data import.',
  alternates: {
    canonical: 'https://getcerttracker.com/compare/remindax',
  },
  openGraph: {
    title: 'CertTracker vs Remindax: Modern Certification Tracking Alternative',
    description: 'Remindax starts at $12/month. Compare what you get — and why compliance teams upgrade to a modern, focused certification tracker.',
    url: 'https://getcerttracker.com/compare/remindax',
  },
  keywords: [
    'CertTracker vs Remindax',
    'Remindax alternative',
    'Remindax vs certification tracking software',
    'modern expiration reminder software',
  ],
}

const comparisonRows = [
  {
    feature: 'Starting price',
    competitor: 'Free plan (25 tracked items); paid from $12/month',
    certtracker: '$49/month (Starter: 50 employees, unlimited certifications)',
    competitorHas: true,
  },
  {
    feature: 'Free trial',
    competitor: 'Free plan available',
    certtracker: '14-day free trial — no credit card required',
    competitorHas: true,
  },
  {
    feature: 'Expiry reminders',
    competitor: 'Email, SMS & WhatsApp reminders',
    certtracker: 'Email & SMS reminders at 90, 60, 30, 7, and 1 day before expiry',
    competitorHas: true,
  },
  {
    feature: 'Purpose-built for compliance teams',
    competitor: 'General expiry tracking for items and documents',
    certtracker: 'Built for employee certifications, licenses & training compliance',
    competitorHas: false,
  },
  {
    feature: 'Training records & assignments',
    competitor: 'Certification and training logs, limited depth',
    certtracker: 'Training courses, sessions, assignments & completion history',
    competitorHas: false,
  },
  {
    feature: 'Compliance matrix view',
    competitor: 'Centralized dashboard',
    certtracker: 'Employee × requirement compliance matrix with gap view',
    competitorHas: false,
  },
  {
    feature: 'Audit-ready reports',
    competitor: 'Basic reporting',
    certtracker: 'One-click audit-ready PDF & CSV compliance reports',
    competitorHas: false,
  },
  {
    feature: 'Done-for-you data import',
    competitor: 'Self-service bulk import/export',
    certtracker: 'Free white-glove import — send your spreadsheet, we set it up',
    competitorHas: false,
  },
  {
    feature: 'Modern interface',
    competitor: 'Functional but dated UI',
    certtracker: 'Modern dashboard your team will actually enjoy opening',
    competitorHas: false,
  },
]

const switchReasons = [
  {
    title: 'Built for compliance, not just reminders',
    description:
      'Remindax is a solid budget reminder tool. CertTracker goes further: a compliance matrix that shows every employee against every requirement, audit-ready reports, and training records — the full picture auditors ask for.',
  },
  {
    title: 'A dashboard your team will actually use',
    description:
      'The best tracking system is the one people open. CertTracker\u2019s modern interface makes it easy for safety managers, HR, and supervisors to see what\u2019s expiring at a glance — no hunting through menus.',
  },
  {
    title: 'We do the setup for you — free',
    description:
      'Switching tools shouldn\u2019t mean weeks of data entry. Send us your spreadsheet or export and our team imports everything within 24 hours, free. You start with a clean, complete system on day one.',
  },
  {
    title: 'Training and certifications in one place',
    description:
      'Track the training that keeps certifications valid — courses, sessions, assignments, completions — alongside the certifications themselves. No second system, no gaps.',
  },
]

const faqs = [
  {
    q: 'Is CertTracker more expensive than Remindax?',
    a: 'Remindax has a lower entry price — a free plan for 25 tracked items and paid plans from $12/month based on public pricing as of October 2026. CertTracker starts at $49/month for 50 employees with unlimited certifications, training tracking, a compliance matrix, and free white-glove data import. Choose based on whether you need simple reminders or full compliance management.',
  },
  {
    q: 'What does CertTracker do that Remindax doesn\u2019t?',
    a: 'CertTracker adds a compliance matrix (every employee × every requirement), audit-ready PDF/CSV reports, training course and assignment tracking, employee self-upload links, and free done-for-you data import — all focused on workforce certification compliance.',
  },
  {
    q: 'Can I migrate from Remindax to CertTracker?',
    a: 'Yes. Export your records from Remindax and send them to us — our team imports your employees and certifications for free, usually within 24 hours.',
  },
  {
    q: 'Does CertTracker offer a free trial?',
    a: 'Yes — a 14-day free trial with no credit card required. Import your data and test reminders, the compliance matrix, and reports before paying anything.',
  },
  {
    q: 'Does CertTracker send WhatsApp reminders like Remindax?',
    a: 'CertTracker sends expiry reminders by email and SMS at 90, 60, 30, 7, and 1 day before a certification expires. WhatsApp reminders are not currently offered.',
  },
]

const industryLinks = [
  { href: '/trucking', label: 'Trucking & Fleet' },
  { href: '/construction', label: 'Construction' },
  { href: '/healthcare', label: 'Healthcare' },
]

export default function RemindaxPage() {
  return (
    <>
      <Navbar />

      <PageHero
        pill="Comparison"
        title="CertTracker vs Remindax"
        lede="Remindax is an affordable way to get expiry reminders. CertTracker is the step up for teams that need full compliance management — a modern interface, training tracking, audit-ready reports, and free white-glove setup. Here's the honest breakdown."
        secondaryCta={{ label: 'See pricing', href: '/pricing' }}
      />

      {/* Comparison Table */}
      <section className="bg-gradient-to-b from-white to-indigo-50/50 py-20 dark:from-slate-950 dark:to-indigo-950/30 sm:py-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <SectionHead
            pill="Side by side"
            title="Feature Comparison"
            lede="Based on public pricing and feature pages as of October 2026."
          />
          <div className="mt-12 overflow-hidden rounded-[1.75rem] border border-slate-100 bg-white shadow-soft-lg dark:border-white/10 dark:bg-slate-900">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px]">
                <thead>
                  <tr className="bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 text-white">
                    <th className="px-6 py-5 text-left text-sm font-bold">Feature</th>
                    <th className="px-6 py-5 text-left text-sm font-bold">Remindax</th>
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
            Competitor details based on publicly available pricing as of October 2026 and may change.
          </p>
        </div>
      </section>

      {/* Why switch */}
      <section className="bg-white py-20 dark:bg-slate-950 sm:py-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <SectionHead
            pill="Why teams upgrade"
            title="When It\u2019s Time to Move Beyond Basic Reminders"
            lede="Remindax covers the basics well. Here\u2019s what teams gain when they outgrow it."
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
              { '@type': 'ListItem', position: 3, name: 'vs Remindax' },
            ],
          }),
        }}
      />
    </>
  )
}

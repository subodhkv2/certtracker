import type { Metadata } from 'next'
import Link from 'next/link'
import { Navbar } from '@/components/marketing/navbar'
import { Footer } from '@/components/marketing/footer'
import { PageHero, PageCTA, SectionHead, SoftCard } from '@/components/marketing/soft'
import { FaqSection, FaqJsonLd } from '@/components/marketing/faq-section'
import { CheckCircle, XCircle, ArrowRight } from 'lucide-react'

export const metadata: Metadata = {
  title: 'AG5 Alternative: Compare Price & Features (2026)',
  description:
    'AG5 lists typical tiers from €99/mo (Team) to €699/mo, Enterprise custom. Compare it with CertTracker: published plans from $49/mo, 14-day free trial, no card.',
  alternates: {
    canonical: 'https://getcerttracker.com/compare/ag5',
  },
  openGraph: {
    title: 'AG5 Alternative: Compare Price & Features (2026)',
    description: 'AG5 is a skills-matrix platform priced in euros with annual contracts. Compare it with a USD-priced, month-to-month certification tracker.',
    url: 'https://getcerttracker.com/compare/ag5',
  },
  keywords: [
    'AG5 alternative',
    'CertTracker vs AG5',
    'AG5 pricing vs',
    'skills management software comparison',
  ],
}

const comparisonRows = [
  {
    feature: 'Starting price',
    competitor: 'Team ~€99/month (up to 100 employees, 1,000 skill records)',
    certtracker: '$49/month (Starter: up to 50 employees)',
    competitorHas: true,
  },
  {
    feature: 'Pricing currency',
    competitor: 'Euros (€); typical prices — final price is a tailored quote',
    certtracker: 'US dollars; published fixed plans, $49–$299/month',
    competitorHas: true,
  },
  {
    feature: 'Contract',
    competitor: 'Annual contracts (monthly payment option)',
    certtracker: 'Month-to-month; annual billing available',
    competitorHas: true,
  },
  {
    feature: 'Free trial',
    competitor: 'Trial or pilot typically offered',
    certtracker: '14-day free trial — no credit card required',
    competitorHas: true,
  },
  {
    feature: 'Core focus',
    competitor: 'Visual skills matrices for frontline operations',
    certtracker: 'Employee certification & training compliance',
    competitorHas: true,
  },
  {
    feature: 'Expiry reminders',
    competitor: 'Certification & expiry alerts',
    certtracker: 'Email & SMS reminders at 90, 60, 30, 7, and 1 day before expiry (SMS on Pro and up)',
    competitorHas: true,
  },
  {
    feature: 'Training management',
    competitor: 'Skills & qualification records',
    certtracker: 'Training courses, class sessions, assignments & completion history',
    competitorHas: true,
  },
  {
    feature: 'AI certificate scanner',
    competitor: 'Not offered',
    certtracker: 'Photograph a certificate — dates and details auto-fill',
    competitorHas: false,
  },
  {
    feature: 'Industry compliance packs',
    competitor: 'Not offered',
    certtracker: 'One-click DOT Trucking, OSHA Construction, Healthcare & Food Service packs',
    competitorHas: false,
  },
  {
    feature: 'Audit-ready exports',
    competitor: 'Audit-ready skills records',
    certtracker: 'Compliance reports (PDF & CSV) + one-click Audit Defense Package on Pro and up',
    competitorHas: true,
  },
  {
    feature: 'Done-for-you data import',
    competitor: 'Guided onboarding service',
    certtracker: 'Free white-glove import on every plan — send your spreadsheet, we set it up',
    competitorHas: false,
  },
]

const switchReasons = [
  {
    title: 'USD pricing, no euro conversion',
    description:
      'AG5 lists its typical tiers in euros (Team ~€99, Business ~€399, Professional ~€699/month) and the final price is always a tailored quote. CertTracker publishes fixed USD plans from $49/month — the price you see is the price you pay.',
  },
  {
    title: 'Monthly, not annual contracts',
    description:
      'AG5 runs on annual contracts. CertTracker is month-to-month, so you can start on a 14-day free trial and cancel anytime — no year-long commitment to try it.',
  },
  {
    title: 'Training and audit defense built in',
    description:
      'AG5 is a skills matrix: it shows who holds which skill. CertTracker adds the training that keeps certifications valid — courses, sessions, assignments — plus a one-click Audit Defense Package for inspections.',
  },
  {
    title: 'Free import on every plan',
    description:
      'AG5 onboarding is a guided service. With CertTracker, send us your spreadsheet on any plan and our team imports your employees and certifications for free, usually within 48 hours.',
  },
]

const faqs = [
  {
    q: 'How much does AG5 cost?',
    a: 'AG5 publishes typical tiers on its cost page: Team around €99/month (up to 100 employees, 1,000 skill records), Business around €399/month, Professional around €699/month, and Enterprise custom — as of November 2026. Contracts are annual, and the final price is always a tailored quote.',
  },
  {
    q: 'Is AG5 a certification tracker?',
    a: 'AG5 is a skills management platform built around visual skills matrices for frontline teams, with certification tracking and expiry alerts. CertTracker is focused on certification and training compliance — reminders, a compliance matrix, training records, and audit-ready reports.',
  },
  {
    q: 'When is AG5 the better choice?',
    a: 'If your frontline operation needs visual skills matrices with multi-language support (Professional covers two languages) and you are comfortable with annual contracts and euro pricing, AG5 is a strong fit. For US teams that want USD pricing, month-to-month billing, and training plus audit defense in the same tool, CertTracker fits better.',
  },
  {
    q: 'Can I migrate from AG5 to CertTracker?',
    a: 'Yes. Export your skills and certification records and send them to us — our team will import your employees and certifications for free as part of onboarding. Most migrations are completed within 48 hours.',
  },
  {
    q: 'Does CertTracker offer a free trial?',
    a: 'Yes — a 14-day free trial with no credit card required. You can import your data, test reminders, and generate reports before paying anything.',
  },
]

const industryLinks = [
  { href: '/trucking', label: 'Trucking & Fleet' },
  { href: '/construction', label: 'Construction' },
  { href: '/healthcare', label: 'Healthcare' },
]

export default function AG5Page() {
  return (
    <>
      <Navbar />

      <PageHero
        pill="Comparison"
        title="AG5 Alternative: an Honest Comparison"
        lede="AG5 is the closest thing to a skills-matrix specialist — visual matrices, certification tracking, and expiry alerts. But it prices in euros on annual contracts. Here's how a USD, month-to-month certification tracker compares."
        secondaryCta={{ label: 'See pricing', href: '/pricing' }}
      />

      {/* Comparison Table */}
      <section className="bg-gradient-to-b from-white to-indigo-50/50 py-20 dark:from-slate-950 dark:to-indigo-950/30 sm:py-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <SectionHead
            pill="Side by side"
            title="Feature Comparison"
            lede="Based on public pricing and feature pages as of December 2026."
          />
          <div className="mt-12 overflow-hidden rounded-[1.75rem] border border-slate-100 bg-white shadow-soft-lg dark:border-white/10 dark:bg-slate-900">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px]">
                <thead>
                  <tr className="bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 text-white">
                    <th className="px-6 py-5 text-left text-sm font-bold">Feature</th>
                    <th className="px-6 py-5 text-left text-sm font-bold">AG5</th>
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
            Competitor details based on publicly available pricing as of December 2026 and may change.
          </p>
        </div>
      </section>

      {/* Why switch */}
      <section className="bg-white py-20 dark:bg-slate-950 sm:py-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <SectionHead
            pill="Why teams switch"
            title="Why Teams Choose CertTracker Over AG5"
            lede="Same skills visibility — in dollars, month to month, with training and audit defense included."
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
        lede="Straight answers about pricing, migration, and where each tool fits best."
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
        title="Try the USD Alternative — Free for 14 Days"
        copy="Import your spreadsheet today and see your compliance picture by tomorrow. No credit card, no sales call."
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
              { '@type': 'ListItem', position: 3, name: 'vs AG5' },
            ],
          }),
        }}
      />
    </>
  )
}

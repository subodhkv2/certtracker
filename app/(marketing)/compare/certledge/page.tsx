import type { Metadata } from 'next'
import Link from 'next/link'
import { Navbar } from '@/components/marketing/navbar'
import { Footer } from '@/components/marketing/footer'
import { PageHero, PageCTA, SectionHead, SoftCard } from '@/components/marketing/soft'
import { FaqSection, FaqJsonLd } from '@/components/marketing/faq-section'
import { CheckCircle, XCircle, ArrowRight } from 'lucide-react'

export const metadata: Metadata = {
  title: 'CertLedge Alternative: Compare Price & Features (2026)',
  description:
    'Compare CertTracker vs CertLedge on pricing, reminders, training tracking, and setup. CertLedge starts at $39.99/mo — see where CertTracker wins and where CertLedge is the better fit.',
  alternates: {
    canonical: 'https://getcerttracker.com/compare/certledge',
  },
  openGraph: {
    title: 'CertLedge Alternative: Compare Price & Features (2026)',
    description: 'Honest head-to-head: pricing, reminders, training management, and white-glove import. See which certification tracker fits your team.',
    url: 'https://getcerttracker.com/compare/certledge',
  },
  keywords: [
    'CertLedge alternative',
    'CertTracker vs CertLedge',
    'certification tracking software comparison',
    'CertLedge pricing vs',
  ],
}

const comparisonRows = [
  {
    feature: 'Starting price',
    competitor: '$39.99/month (Starter: up to 15 employees)',
    certtracker: '$49/month (Starter: up to 50 employees)',
    competitorHas: true,
  },
  {
    feature: 'Employees per plan',
    competitor: '15 (Starter) · 50 (Growth $89.99) · Unlimited (Scale $189.99)',
    certtracker: '50 (Starter) · 200 (Pro $99) · Unlimited (Business $149)',
    competitorHas: true,
  },
  {
    feature: 'Free trial',
    competitor: '14-day free trial, no credit card required',
    certtracker: '14-day free trial, no credit card required',
    competitorHas: true,
  },
  {
    feature: 'Expiry reminders',
    competitor: 'Email alerts at 90, 30, and 7 days',
    certtracker: 'Email & SMS reminders at 90, 60, 30, 7, and 1 day before expiry',
    competitorHas: true,
  },
  {
    feature: 'Training management',
    competitor: 'Not offered — certification tracking only',
    certtracker: 'Training courses, class sessions, assignments & completion history',
    competitorHas: false,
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
    competitor: 'Audit PDF & CSV export',
    certtracker: 'Compliance reports (PDF & CSV) + one-click Audit Defense Package on Pro and up',
    competitorHas: true,
  },
  {
    feature: 'Done-for-you data import',
    competitor: 'Scale plan only ($189.99/month)',
    certtracker: 'Free white-glove import on every plan — send your spreadsheet, we set it up',
    competitorHas: false,
  },
  {
    feature: 'Department & multi-site organization',
    competitor: 'Growth plan and up ($89.99/month)',
    certtracker: 'Business plan and up ($149/month)',
    competitorHas: true,
  },
]

const switchReasons = [
  {
    title: 'Training tracking is built in',
    description:
      'CertLedge tracks certifications well, but training lives somewhere else. CertTracker combines certifications, training courses, class sessions, and assignments in one system — so renewals, completions, and compliance reports all come from the same data.',
  },
  {
    title: 'Free import on every plan — not just $190/month',
    description:
      'CertLedge reserves its done-for-you spreadsheet import for the $189.99 Scale plan. With CertTracker, send us your spreadsheet on any plan and our team imports your employees and certifications for free.',
  },
  {
    title: 'Scan certificates with your phone',
    description:
      'CertTracker\u2019s AI cert scanner reads a photo of a certificate and auto-fills issue dates, expiry dates, and the certification type. No more typing dates from crumpled cards in the break room.',
  },
  {
    title: 'More employees per dollar, plus SMS',
    description:
      'CertTracker\u2019s $49 Starter covers 50 employees with unlimited certifications and SMS reminders at five intervals. If your team is growing past 15 people, the math favors CertTracker quickly.',
  },
]

const faqs = [
  {
    q: 'Which is cheaper: CertLedge or CertTracker?',
    a: 'CertLedge\u2019s entry plan is cheaper at $39.99/month versus CertTracker\u2019s $49/month, based on public pricing as of October 2026. But compare capacity: CertLedge Starter covers up to 15 employees while CertTracker Starter covers up to 50. At 50 employees, CertLedge Growth is $89.99/month versus CertTracker Starter at $49/month.',
  },
  {
    q: 'How is CertTracker different from CertLedge?',
    a: 'Both are focused certification trackers with expiry alerts and audit exports. CertTracker adds training management (courses, sessions, assignments), an AI certificate scanner, industry compliance packs, and a one-click Audit Defense Package — plus free white-glove data import on every plan instead of only the top tier.',
  },
  {
    q: 'When is CertLedge the better choice?',
    a: 'If you have 15 or fewer employees, only need email alerts, and don\u2019t need training tracking, CertLedge\u2019s $39.99 Starter plan is a solid, cheaper option. It\u2019s a well-focused tool for pure certification tracking at very small scale.',
  },
  {
    q: 'Can I migrate from CertLedge to CertTracker?',
    a: 'Yes. Export your certification records and send them to us — our team will import your employees and certifications for free as part of onboarding. Most migrations are completed within 24 hours.',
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

export default function CertLedgePage() {
  return (
    <>
      <Navbar />

      <PageHero
        pill="Comparison"
        title="CertLedge Alternative: an Honest Comparison"
        lede="CertLedge is a solid, focused certification tracker — and cheaper at the very smallest scale. But if you need training management, SMS reminders, or free data import without paying $190/month, here's how CertTracker compares."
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
                    <th className="px-6 py-5 text-left text-sm font-bold">CertLedge</th>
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
            pill="Why teams switch"
            title="Why Teams Choose CertTracker Over CertLedge"
            lede="Same focused idea — broader toolkit, and the onboarding help isn't locked behind the top tier."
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
        title="Try the Alternative That Grows With You — Free for 14 Days"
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
              { '@type': 'ListItem', position: 3, name: 'vs CertLedge' },
            ],
          }),
        }}
      />
    </>
  )
}

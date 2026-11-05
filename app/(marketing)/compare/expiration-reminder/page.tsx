import type { Metadata } from 'next'
import Link from 'next/link'
import { Navbar } from '@/components/marketing/navbar'
import { Footer } from '@/components/marketing/footer'
import { PageHero, PageCTA, SectionHead, SoftCard } from '@/components/marketing/soft'
import { FaqSection, FaqJsonLd } from '@/components/marketing/faq-section'
import { CheckCircle, XCircle, ArrowRight } from 'lucide-react'

export const metadata: Metadata = {
  title: 'CertTracker vs Expiration Reminder: Which Fits Your Team?',
  description:
    'Same $49 starting price. Compare CertTracker vs Expiration Reminder on features, trial, and setup — plus AI cert scanning, training tracking, free 48-hour import.',
  alternates: {
    canonical: 'https://getcerttracker.com/compare/expiration-reminder',
  },
  openGraph: {
    title: 'CertTracker vs Expiration Reminder: Which Fits Your Team?',
    description: 'Same $49 starting price. Compare features, trial terms, and setup — then pick the certification tracker your team will actually use.',
    url: 'https://getcerttracker.com/compare/expiration-reminder',
  },
  keywords: [
    'CertTracker vs Expiration Reminder',
    'Expiration Reminder alternative',
    'certification tracking software comparison',
    'expiration reminder software',
  ],
}

const comparisonRows = [
  {
    feature: 'Starting price',
    competitor: '$49/month (Basic: 250 tracked items, 10 users)',
    certtracker: '$49/month (Starter: 50 employees, unlimited certifications)',
    competitorHas: true,
  },
  {
    feature: 'Free trial',
    competitor: '14-day free trial',
    certtracker: '14-day free trial — no credit card required',
    competitorHas: true,
  },
  {
    feature: 'Purpose-built for employee certifications',
    competitor: 'General expiration tracking (licenses, permits, contracts, vendor docs)',
    certtracker: 'Built specifically for employee certifications, licenses & training',
    competitorHas: false,
  },
  {
    feature: 'Expiry reminders',
    competitor: 'Email, SMS & WhatsApp reminders',
    certtracker: 'Email & SMS reminders at 90, 60, 30, 7, and 1 day before expiry (SMS on Pro and up)',
    competitorHas: true,
  },
  {
    feature: 'Training records & assignments',
    competitor: 'Not a training management tool',
    certtracker: 'Training courses, sessions, assignments & completion history',
    competitorHas: false,
  },
  {
    feature: 'Compliance reporting',
    competitor: 'Compliance reports available',
    certtracker: 'Employee × requirement compliance matrix with gap view',
    competitorHas: true,
  },
  {
    feature: 'Document storage',
    competitor: 'Document storage included',
    certtracker: 'Upload certificates to employee profiles + self-upload links',
    competitorHas: true,
  },
  {
    feature: 'Done-for-you data import',
    competitor: 'Self-service import',
    certtracker: 'Free white-glove import — send your spreadsheet, we set it up',
    competitorHas: false,
  },
  {
    feature: 'Focused, minimal setup',
    competitor: 'Broader platform with more configuration',
    certtracker: 'Focused scope — most teams start tracking in under 10 minutes',
    competitorHas: false,
  },
]

const switchReasons = [
  {
    title: 'Focused on your actual job',
    description:
      'Expiration Reminder tracks everything that expires — contracts, permits, vendor documents. If your job is employee certifications and training compliance, CertTracker gives you a workspace built exactly for that, without the extra configuration.',
  },
  {
    title: 'Training tracking included',
    description:
      'Certifications are only half the story. CertTracker also tracks training courses, class sessions, and assignments — so renewals, completions, and compliance live in one place instead of two systems.',
  },
  {
    title: 'Same price, zero setup pain',
    description:
      'Both start at $49/month. The difference is getting started: send us your spreadsheet and our team imports your employees and certifications for free. Most teams are tracking within a day.',
  },
  {
    title: 'Modern, simple interface',
    description:
      'A clean dashboard your safety managers and HR team will actually open. No training manual required — if you can use a spreadsheet, you can use CertTracker.',
  },
]

const faqs = [
  {
    q: 'How is CertTracker different from Expiration Reminder?',
    a: 'Expiration Reminder is a general expiration-tracking platform for licenses, permits, contracts, and vendor documents. CertTracker is purpose-built for employee certifications, licenses, and training records — with a compliance matrix, training management, and free white-glove data import focused on workforce compliance teams.',
  },
  {
    q: 'Which is cheaper: CertTracker or Expiration Reminder?',
    a: 'Both start at $49/month based on public pricing as of October 2026. Expiration Reminder\u2019s Basic plan covers 250 tracked items and 10 users; CertTracker\u2019s Starter plan covers 50 employees with unlimited certifications. Compare based on how your team is structured — per-item vs per-employee.',
  },
  {
    q: 'Can I migrate from Expiration Reminder to CertTracker?',
    a: 'Yes. Export your records and send them to us — our team will import your employees and certifications for free as part of onboarding. Most migrations are completed within 48 hours.',
  },
  {
    q: 'Does CertTracker offer a free trial?',
    a: 'Yes — a 14-day free trial with no credit card required. You can import your data and test reminders, reports, and the compliance matrix before paying anything.',
  },
  {
    q: 'Does CertTracker send SMS reminders like Expiration Reminder?',
    a: 'Yes. CertTracker sends email reminders at 90, 60, 30, 7, and 1 day before a certification expires on all plans, and SMS reminders on Pro and up, so nothing slips through the cracks.',
  },
]

const industryLinks = [
  { href: '/trucking', label: 'Trucking & Fleet' },
  { href: '/construction', label: 'Construction' },
  { href: '/healthcare', label: 'Healthcare' },
]

export default function ExpirationReminderPage() {
  return (
    <>
      <Navbar />

      <PageHero
        pill="Comparison"
        title="CertTracker vs Expiration Reminder"
        lede="Same $49 starting price — different jobs. Expiration Reminder tracks every kind of expiration across your business. CertTracker is built for one job: employee certifications, licenses, and training compliance. Here's an honest breakdown."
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
            title="Why Compliance Teams Choose CertTracker"
            lede="Not more features — the right features, with none of the setup friction."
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
        lede="Straight answers about pricing, migration, and how the two tools differ."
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

      <section className="bg-white pb-20 dark:bg-slate-950 sm:pb-24">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
          <p className="text-sm font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
            Compare more tools
          </p>
          <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
            <Link href="/compare/remindax" className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-5 py-2.5 text-sm font-bold text-slate-700 shadow-soft transition-colors hover:border-indigo-300 hover:text-indigo-700 dark:border-white/10 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-indigo-400/40 dark:hover:text-indigo-300">CertTracker vs Remindax <ArrowRight className="h-4 w-4" /></Link>
            <Link href="/guides/best-certification-tracking-software" className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-5 py-2.5 text-sm font-bold text-slate-700 shadow-soft transition-colors hover:border-indigo-300 hover:text-indigo-700 dark:border-white/10 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-indigo-400/40 dark:hover:text-indigo-300">best certification tracking software <ArrowRight className="h-4 w-4" /></Link>
            <Link href="/resources/employee-certification-tracker-template" className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-5 py-2.5 text-sm font-bold text-slate-700 shadow-soft transition-colors hover:border-indigo-300 hover:text-indigo-700 dark:border-white/10 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-indigo-400/40 dark:hover:text-indigo-300">free employee certification tracker template <ArrowRight className="h-4 w-4" /></Link>
          </div>
        </div>
      </section>

      <PageCTA
        title="Try the Focused Alternative — Free for 14 Days"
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
              { '@type': 'ListItem', position: 3, name: 'vs Expiration Reminder' },
            ],
          }),
        }}
      />
    </>
  )
}

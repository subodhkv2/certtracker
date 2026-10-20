import type { Metadata } from 'next'
import Link from 'next/link'
import { Navbar } from '@/components/marketing/navbar'
import { Footer } from '@/components/marketing/footer'
import { PageHero, PageCTA, SectionHead, SoftCard } from '@/components/marketing/soft'
import { FaqSection, FaqJsonLd } from '@/components/marketing/faq-section'
import { CheckCircle, XCircle, ArrowRight } from 'lucide-react'

export const metadata: Metadata = {
  title: 'J. J. Keller Alternative: Compare Price & Features (2026)',
  description:
    'Compare CertTracker vs J. J. Keller Encompass on pricing, DQ file management, and how you buy. J. J. Keller does not publish Encompass pricing — see the self-serve alternative with published prices and a free trial.',
  alternates: {
    canonical: 'https://getcerttracker.com/compare/jj-keller',
  },
  openGraph: {
    title: 'J. J. Keller Alternative: Compare Price & Features (2026)',
    description: 'Honest head-to-head: published pricing vs custom quotes, self-serve trial vs demo-led sales, focused cert tracking vs a full fleet-compliance platform.',
    url: 'https://getcerttracker.com/compare/jj-keller',
  },
  keywords: [
    'J. J. Keller alternative',
    'CertTracker vs J. J. Keller',
    'Encompass alternative',
    'JJ Keller pricing',
    'driver qualification file software',
  ],
}

const comparisonRows = [
  {
    feature: 'Published pricing',
    competitor: 'Not published — Encompass and the DQ File Management Service are custom-quoted after a demo',
    certtracker: '$49/month Starter (up to 50 employees), published on our pricing page',
    competitorHas: false,
  },
  {
    feature: 'Self-serve signup',
    competitor: 'No — the buying path starts with a demo and a sales conversation',
    certtracker: 'Yes — sign up and start tracking today, no sales call',
    competitorHas: false,
  },
  {
    feature: 'Free trial',
    competitor: 'No free trial of Encompass (the 30-day trial on their site covers FleetMentor, a different product)',
    certtracker: '14-day free trial, no credit card required',
    competitorHas: false,
  },
  {
    feature: 'Scope',
    competitor: 'Full fleet-compliance platform: ELD, hours of service, drug & alcohol, MVR monitoring, vehicle compliance',
    certtracker: 'Focused: certifications, training, renewals, and audit readiness',
    competitorHas: true,
  },
  {
    feature: 'Driver qualification files',
    competitor: 'DQ module inside Encompass with regulation-based checklists that auto-populate renewal dates',
    certtracker: 'DQ & certification tracking with email & SMS alerts at 90, 60, 30, 7, and 1 day before expiry',
    competitorHas: true,
  },
  {
    feature: 'Managed file auditing',
    competitor: 'Yes — their experts audit every file against 170+ checkpoints and flag deficiencies daily (managed service)',
    certtracker: 'Software-first: we import your data free and set up your alerts; your team stays in control',
    competitorHas: true,
  },
  {
    feature: 'Clearinghouse queries',
    competitor: 'The managed service can run your pre-employment and annual Clearinghouse queries for you',
    certtracker: 'Not a Clearinghouse query service — CertTracker tracks the documents and deadlines around it',
    competitorHas: true,
  },
  {
    feature: 'Training management',
    competitor: 'Driver training included inside the Encompass platform',
    certtracker: 'Training courses, class sessions, assignments & completion history built in',
    competitorHas: true,
  },
  {
    feature: 'AI certificate scanner',
    competitor: 'Not offered',
    certtracker: 'Photograph a certificate — dates and details auto-fill',
    competitorHas: false,
  },
  {
    feature: 'Done-for-you data import',
    competitor: 'Implementation handled by their team as part of a managed engagement',
    certtracker: 'Free white-glove import on every plan — send your spreadsheet, set up within 48 hours',
    competitorHas: true,
  },
  {
    feature: 'Industries covered',
    competitor: 'Transportation & fleet compliance focus',
    certtracker: 'Trucking, construction, healthcare, food service & more',
    competitorHas: false,
  },
]

const switchReasons = [
  {
    title: 'See the price before you talk to anyone',
    description:
      'J. J. Keller publishes no pricing for Encompass or its DQ file service — cost only appears after a demo and a quote. CertTracker publishes every plan: $49, $99, $149, and $299 a month. You can do the math before anyone picks up a phone.',
  },
  {
    title: 'Right-sized for a 20–200 driver fleet',
    description:
      'Encompass is a compliance department in a box — ELD, hours of service, vehicle management, drug & alcohol programs. If your actual problem is DQ files, medical cards, and renewal dates, CertTracker does that one job self-serve, without a platform migration.',
  },
  {
    title: 'Live this week, not after an implementation project',
    description:
      'Send us your driver spreadsheet and we import it free within 48 hours. Our promise: audit-ready in 30 days, or we keep working free until you are. No scoping calls, no statement of work.',
  },
  {
    title: 'Scan certificates with your phone',
    description:
      'CertTracker’s AI cert scanner reads a photo of a medical card or CDL and auto-fills issue dates, expiry dates, and the certification type. Drivers can also upload renewals themselves through a secure link.',
  },
]

const faqs = [
  {
    q: 'How much does J. J. Keller Encompass cost?',
    a: 'J. J. Keller does not publish pricing for Encompass or its Driver Qualification File Management Service — both are custom-quoted after a demo, based on publicly available information as of October 2026. CertTracker publishes its pricing: $49/month for up to 50 employees, $99 for up to 200, $149 for unlimited, and a $299 Fleet tier.',
  },
  {
    q: 'When is J. J. Keller the better choice?',
    a: 'If you want a full compliance function — ELD and hours of service, drug & alcohol program management, MVR monitoring, vehicle compliance — or a managed service where J. J. Keller’s own experts audit every DQ file against 170+ checkpoints, run your Clearinghouse queries, and support you through an audit, Encompass and their DQ service go deeper than a self-serve tracker. They have also been transportation-compliance specialists since 1953.',
  },
  {
    q: 'Does CertTracker replace Encompass?',
    a: 'For certification and driver-qualification tracking — expiry alerts, document storage, audit-ready reports — yes. CertTracker does not do ELD, hours-of-service logging, telematics, or fuel tax. Fleets that need those keep a fleet platform; fleets that only need their files and renewals handled usually do not.',
  },
  {
    q: 'Can I migrate from J. J. Keller to CertTracker?',
    a: 'Yes. Export your driver and certification records and send them to us — our team imports your employees and certifications for free as part of onboarding, typically within 48 hours.',
  },
  {
    q: 'Does CertTracker offer a free trial?',
    a: 'Yes — a 14-day free trial with no credit card required. Encompass has no self-serve trial; the free trial on J. J. Keller’s site covers FleetMentor, a separate advisory product.',
  },
]

const industryLinks = [
  { href: '/trucking', label: 'Trucking & Fleet' },
  { href: '/construction', label: 'Construction' },
  { href: '/healthcare', label: 'Healthcare' },
]

export default function JJKellerPage() {
  return (
    <>
      <Navbar />

      <PageHero
        pill="Comparison"
        title="J. J. Keller Alternative: an Honest Comparison"
        lede="J. J. Keller is the compliance heavyweight — 70+ years of authority, a full fleet platform, and experts who will run your DQ files for you. But there is no published price and no self-serve trial. If you mainly need certifications and renewals tracked, here is how CertTracker compares."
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
                    <th className="px-6 py-5 text-left text-sm font-bold">J. J. Keller</th>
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
            title="Why Fleets Choose CertTracker Over J. J. Keller"
            lede="Same compliance goal — a lighter tool you can price, trial, and launch yourself."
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
        title="Try the Alternative With a Published Price — Free for 14 Days"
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
              { '@type': 'ListItem', position: 3, name: 'vs J. J. Keller' },
            ],
          }),
        }}
      />
    </>
  )
}

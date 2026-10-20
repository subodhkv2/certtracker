import type { Metadata } from 'next'
import Link from 'next/link'
import { Navbar } from '@/components/marketing/navbar'
import { Footer } from '@/components/marketing/footer'
import { PageHero, PageCTA, SectionHead, SoftCard } from '@/components/marketing/soft'
import { FaqSection, FaqJsonLd } from '@/components/marketing/faq-section'
import { CheckCircle, XCircle, ArrowRight } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Fleetworthy Alternative: Compare Price & Features (2026)',
  description:
    'Compare CertTracker vs Fleetworthy on pricing, DQ file management, and scope. Fleetworthy bundles compliance with tolls and weigh-station bypass, and quotes fleets over 15 vehicles privately — see the focused, published-price alternative.',
  alternates: {
    canonical: 'https://getcerttracker.com/compare/fleetworthy',
  },
  openGraph: {
    title: 'Fleetworthy Alternative: Compare Price & Features (2026)',
    description: 'Honest head-to-head: bundled fleet-readiness platform vs focused certification tracking, with published pricing at every fleet size.',
    url: 'https://getcerttracker.com/compare/fleetworthy',
  },
  keywords: [
    'Fleetworthy alternative',
    'CertTracker vs Fleetworthy',
    'Fleetworthy pricing',
    'CPSuite alternative',
    'DOT compliance software comparison',
  ],
}

const comparisonRows = [
  {
    feature: 'What it is',
    competitor: 'Fleet readiness platform: safety & compliance plus toll management and weigh-station bypass',
    certtracker: 'Focused certification & training compliance software',
    competitorHas: true,
  },
  {
    feature: 'Published pricing',
    competitor: 'Self-service compliance averages $9/month for owner-operators; fleets over 15 vehicles are custom-quote only',
    certtracker: 'Published plans at every size: $49 (50 employees), $99 (200), $149 (unlimited), $299 Fleet',
    competitorHas: true,
  },
  {
    feature: 'Free trial',
    competitor: 'The published 30-day trial covers weigh-station bypass for 1–2 trucks; no full-platform trial listed',
    certtracker: '14-day free trial of the full platform, no credit card required',
    competitorHas: false,
  },
  {
    feature: 'Human document review',
    competitor: 'Every uploaded driver document is reviewed by a Fleetworthy subject-matter expert',
    certtracker: 'AI cert scanner extracts the data from photos; your team verifies in one click',
    competitorHas: true,
  },
  {
    feature: 'Compliance breadth',
    competitor: 'DQ files, drug & alcohol program, Clearinghouse, HOS/ELD support, licensing, IRP/IFTA fuel tax, vehicle records',
    certtracker: 'Certifications, training, renewals & audit reports — deep on credentials, not a fleet-operations suite',
    competitorHas: true,
  },
  {
    feature: 'Tolls & weigh-station bypass',
    competitor: 'Built in — Bestpass toll management and Drivewyze bypass are core products',
    certtracker: 'Not offered — CertTracker handles compliance records only',
    competitorHas: true,
  },
  {
    feature: 'Audit readiness',
    competitor: 'Audit support and managed services available',
    certtracker: 'Audit Defense Mode: one-click audit evidence package on Pro and up',
    competitorHas: true,
  },
  {
    feature: 'Industries covered',
    competitor: 'Trucking fleets',
    certtracker: 'Trucking, construction, healthcare, food service & more',
    competitorHas: false,
  },
  {
    feature: 'Who it is built for',
    competitor: 'The largest fleets in North America; the self-service tier caps at 15 vehicles',
    certtracker: 'Small & mid-size operators — roughly 20–200 drivers or employees',
    competitorHas: true,
  },
  {
    feature: 'Self-serve at any fleet size',
    competitor: 'No — above 15 vehicles the plan is built by their sales team',
    certtracker: 'Yes — self-serve signup at any size, plus free done-for-you import within 48 hours',
    competitorHas: false,
  },
]

const switchReasons = [
  {
    title: 'A price you can read before you buy',
    description:
      'Fleetworthy publishes one averaged owner-operator figure ($9/month) and quotes everything above 15 vehicles privately. CertTracker publishes every tier — $49, $99, $149, $299 — so a 60-driver fleet can do the math without a sales process.',
  },
  {
    title: 'Credentials are the whole product',
    description:
      'At Fleetworthy, compliance is one leg of a toll, bypass, and readiness bundle assembled from Bestpass, Drivewyze, and Fleetworthy Solutions. CertTracker does one thing — certifications, training, and renewals — and does it across your whole operation.',
  },
  {
    title: 'Built for fleets your size',
    description:
      'Fleetworthy’s marketing leans on adoption by the largest fleets in North America, and its self-service tier stops at 15 vehicles. CertTracker’s home turf is the 20–200 driver fleet that enterprise platforms treat as an afterthought.',
  },
  {
    title: 'Live in 48 hours, guaranteed audit-ready in 30 days',
    description:
      'Send your spreadsheet or cert photos; we import everything free within 48 hours. If your team is not audit-ready in 30 days, we keep working free until you are — backed by a 30-day money-back guarantee.',
  },
]

const faqs = [
  {
    q: 'How much does Fleetworthy cost?',
    a: 'Partly published, as of October 2026: Fleetworthy’s self-service Asset/Driver Compliance shows an average owner-operator cost of $9/month, with toll management at $16.50 and weigh-station bypass at $17.95 per truck per month. Fleets with more than 15 vehicles get custom pricing from their sales team — no published figure. CertTracker publishes flat plans: $49/month for up to 50 employees, $99 for up to 200, $149 for unlimited, and $299 for the Fleet tier.',
  },
  {
    q: 'When is Fleetworthy the better choice?',
    a: 'If you want compliance bundled with toll management and weigh-station bypass in one vendor, human experts reviewing every uploaded driver document, and managed services that run your drug & alcohol program and Clearinghouse work — Fleetworthy offers a breadth a focused cert tracker does not attempt. Large fleets consolidating vendors will feel at home.',
  },
  {
    q: 'What is Fleetworthy’s background?',
    a: 'It was assembled by acquisition: Bestpass acquired Fleetworthy Solutions (formerly ITS Compliance) in November 2023, then acquired Drivewyze, and unified the brands as Fleetworthy in February 2025. Its compliance platform, CPSuite, came with the Fleetworthy Solutions deal.',
  },
  {
    q: 'Does CertTracker do tolls, ELD, or fuel tax?',
    a: 'No. CertTracker handles certification and training records — tracking, reminders, documents, and audit reports. It sits alongside your toll, ELD, and fuel-tax tools rather than replacing them.',
  },
  {
    q: 'Can I migrate from Fleetworthy to CertTracker?',
    a: 'Yes. Export your driver records or send your spreadsheet — our team imports your drivers and certifications for free as part of onboarding, typically within 48 hours.',
  },
]

const industryLinks = [
  { href: '/trucking', label: 'Trucking & Fleet' },
  { href: '/construction', label: 'Construction' },
  { href: '/healthcare', label: 'Healthcare' },
]

export default function FleetworthyPage() {
  return (
    <>
      <Navbar />

      <PageHero
        pill="Comparison"
        title="Fleetworthy Alternative: an Honest Comparison"
        lede="Fleetworthy bundles DQ compliance with tolls and weigh-station bypass, and puts a human expert on every document. Impressive breadth — but fleets over 15 vehicles cannot see a price, and credentials share the roadmap with toll tags. Here is how CertTracker compares."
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
                    <th className="px-6 py-5 text-left text-sm font-bold">Fleetworthy</th>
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
            title="Why Fleets Choose CertTracker Over Fleetworthy"
            lede="One focused tool, published pricing, and an onboarding promise in writing."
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
              { '@type': 'ListItem', position: 3, name: 'vs Fleetworthy' },
            ],
          }),
        }}
      />
    </>
  )
}

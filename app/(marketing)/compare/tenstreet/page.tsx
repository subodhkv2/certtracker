import type { Metadata } from 'next'
import Link from 'next/link'
import { Navbar } from '@/components/marketing/navbar'
import { Footer } from '@/components/marketing/footer'
import { PageHero, PageCTA, SectionHead, SoftCard } from '@/components/marketing/soft'
import { FaqSection, FaqJsonLd } from '@/components/marketing/faq-section'
import { CheckCircle, XCircle, ArrowRight } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Tenstreet Alternative: Compare Price & Features (2026)',
  description:
    'Compare CertTracker vs Tenstreet on pricing, DQ file management, and fit. Tenstreet is a recruiting platform with custom quotes and no free trial — see the focused cert tracker built for fleets of 20–200 drivers.',
  alternates: {
    canonical: 'https://getcerttracker.com/compare/tenstreet',
  },
  openGraph: {
    title: 'Tenstreet Alternative: Compare Price & Features (2026)',
    description: 'Honest head-to-head: recruiting platform vs focused certification tracking. Published pricing, a free trial, and DQ files without the hiring engine.',
    url: 'https://getcerttracker.com/compare/tenstreet',
  },
  keywords: [
    'Tenstreet alternative',
    'CertTracker vs Tenstreet',
    'Tenstreet pricing',
    'DQF management software',
    'driver qualification file tracking',
  ],
}

const comparisonRows = [
  {
    feature: 'Primary job',
    competitor: 'Driver recruiting platform: applications, screening, employment verifications, onboarding',
    certtracker: 'Certification & DQ document tracking for the team you already have',
    competitorHas: true,
  },
  {
    feature: 'Published pricing',
    competitor: 'Not published — custom enterprise quotes (per G2 and TrustRadius)',
    certtracker: '$49/month Starter (up to 50 employees), published on our pricing page',
    competitorHas: false,
  },
  {
    feature: 'Free trial',
    competitor: 'No free trial for the carrier platform (per G2)',
    certtracker: '14-day free trial, no credit card required',
    competitorHas: false,
  },
  {
    feature: 'Best fit',
    competitor: 'Mid-market & enterprise carriers hiring at volume — G2 flags it as a poor fit for very small fleets with minimal hiring',
    certtracker: 'Fleets of 20–200 drivers that need files, renewals, and audits handled',
    competitorHas: true,
  },
  {
    feature: 'DQ file management',
    competitor: 'Enhanced DQF + Control Center: digital files, terminated drivers kept 3 years, bulk MVR ordering, AI-flagged review',
    certtracker: 'DQ & certification tracking with expiry alerts, document storage, and a driver self-upload portal',
    competitorHas: true,
  },
  {
    feature: 'Driver network',
    competitor: 'IntelliApp applications pre-filled from millions of driver profiles; Driver Pulse driver app',
    certtracker: 'Not a recruiting network — your drivers simply upload their documents',
    competitorHas: true,
  },
  {
    feature: 'Hiring pipeline',
    competitor: 'Application → screening → Xchange verifications → onboarding in one system',
    certtracker: 'Starts at onboarding: compliance packs, document collection, renewal tracking',
    competitorHas: true,
  },
  {
    feature: 'AI certificate scanner',
    competitor: 'Mobile document upload, with AI that flags file items for staff review',
    certtracker: 'Scanner reads the certificate photo and auto-fills dates and cert type',
    competitorHas: true,
  },
  {
    feature: 'Industries covered',
    competitor: 'Trucking only',
    certtracker: 'Trucking, construction, healthcare, food service & more',
    competitorHas: false,
  },
  {
    feature: 'Setup',
    competitor: 'Sales-led implementation',
    certtracker: 'Self-serve signup, plus free done-for-you import within 48 hours on every plan',
    competitorHas: false,
  },
]

const switchReasons = [
  {
    title: 'You don’t need a recruiting engine to keep files current',
    description:
      'Tenstreet’s DQF is one module inside a hiring platform. If your drivers are already hired, you are paying for applications, verifications, and a driver network to solve a file-keeping problem. CertTracker is the file-keeping tool itself.',
  },
  {
    title: 'Published pricing and a free trial',
    description:
      'G2 and TrustRadius both report that Tenstreet publishes no pricing and offers no free trial for the carrier platform — every evaluation starts with sales. CertTracker publishes $49–$299/month plans and lets you run a 14-day trial on your real data first.',
  },
  {
    title: 'Checklists that match the current rule',
    description:
      'Tenstreet’s published DQF checklist still lists an annual certification of violations — an item FMCSA removed from 49 CFR 391.51 in 2022. CertTracker’s DOT compliance pack follows the current file contents, so you are not tracking documents the regulation no longer requires.',
  },
  {
    title: 'One tracker for every regulated crew',
    description:
      'Tenstreet covers drivers only. CertTracker tracks drivers alongside warehouse, clinic, and kitchen staff — CDLs and medical cards next to OSHA cards, food-handler permits, and clinical licenses, in one system.',
  },
]

const faqs = [
  {
    q: 'How much does Tenstreet cost?',
    a: 'Tenstreet does not publish pricing for its carrier platform. G2 and TrustRadius both report custom enterprise quotes, no free plan, and no free trial, based on publicly available information as of October 2026. Its small-fleet bundle, Tenstreet On Demand, is also sold without a published price. CertTracker publishes its plans: $49/month for up to 50 employees, $99 for up to 200, $149 for unlimited, and a $299 Fleet tier.',
  },
  {
    q: 'When is Tenstreet the better choice?',
    a: 'If you are actively recruiting drivers at scale, Tenstreet is hard to beat: IntelliApp applications arrive pre-filled from its driver network, Xchange automates employment verifications, and the DQ file is built as a by-product of hiring. Its DQF tooling — bulk MVR ordering, staged annual reviews, AI-flagged file checks — is genuinely deep. If hiring is your bottleneck, start there.',
  },
  {
    q: 'Can CertTracker work alongside Tenstreet?',
    a: 'Yes, and some fleets do exactly that: Tenstreet runs the recruiting pipeline, while CertTracker tracks certifications and renewals for everyone — including non-driver staff and other regulated teams that a trucking-only platform does not cover.',
  },
  {
    q: 'Is CertTracker a good fit for a small fleet?',
    a: 'That is exactly who it is built for: fleets of roughly 20–200 drivers who need DQ files, medical cards, and renewals handled without a platform implementation. G2’s own guidance says Tenstreet is a poor fit for very small fleets with minimal hiring activity — CertTracker is self-serve, with free data import in 48 hours.',
  },
  {
    q: 'Can I migrate from Tenstreet to CertTracker?',
    a: 'Yes. Export your driver files or spreadsheet and send them to us — our team imports your drivers and certifications for free as part of onboarding, typically within 48 hours.',
  },
]

const industryLinks = [
  { href: '/trucking', label: 'Trucking & Fleet' },
  { href: '/construction', label: 'Construction' },
  { href: '/healthcare', label: 'Healthcare' },
]

export default function TenstreetPage() {
  return (
    <>
      <Navbar />

      <PageHero
        pill="Comparison"
        title="Tenstreet Alternative: an Honest Comparison"
        lede="Tenstreet is the recruiting platform trucking runs on — and its DQF tools are deep. But it publishes no pricing, offers no free trial, and solves hiring first. If your drivers are already hired and your problem is files and renewals, here is how CertTracker compares."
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
                    <th className="px-6 py-5 text-left text-sm font-bold">Tenstreet</th>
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
            title="Why Fleets Choose CertTracker Over Tenstreet"
            lede="Keep the hiring platform if hiring is the problem. Add the tracker when files are."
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
        lede="Straight answers about pricing, fit, and where each platform earns its keep."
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
        title="Try the Tracker With a Published Price — Free for 14 Days"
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
              { '@type': 'ListItem', position: 3, name: 'vs Tenstreet' },
            ],
          }),
        }}
      />
    </>
  )
}

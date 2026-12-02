import type { Metadata } from 'next'
import Link from 'next/link'
import { Navbar } from '@/components/marketing/navbar'
import { Footer } from '@/components/marketing/footer'
import { PageHero, PageCTA, SectionHead, SoftCard } from '@/components/marketing/soft'
import { FaqSection, FaqJsonLd } from '@/components/marketing/faq-section'
import { CheckCircle, XCircle, ArrowRight } from 'lucide-react'

export const metadata: Metadata = {
  title: 'TalentGuard Alternative: Compare Price & Features (2026)',
  description:
    'TalentGuard starts at $25,000/year (G2). Compare it with CertTracker: published plans from $49/mo, expiry reminders, 14-day free trial, no card.',
  alternates: {
    canonical: 'https://getcerttracker.com/compare/talentguard',
  },
  openGraph: {
    title: 'TalentGuard Alternative: Compare Price & Features (2026)',
    description: 'Enterprise talent management vs a focused certification tracker. See the honest price gap — $25,000/year vs $49/month — and which one fits your team.',
    url: 'https://getcerttracker.com/compare/talentguard',
  },
  keywords: [
    'TalentGuard alternative',
    'CertTracker vs TalentGuard',
    'TalentGuard pricing vs',
    'certification tracking software comparison',
  ],
}

const comparisonRows = [
  {
    feature: 'Starting price',
    competitor: '$25,000/year starting (vendor-supplied, via G2 & Software Advice); main platform priced on request',
    certtracker: '$49/month (Starter: up to 50 employees)',
    competitorHas: true,
  },
  {
    feature: 'Published pricing',
    competitor: 'Solution packages from $579/user/year; platform pricing on request',
    certtracker: 'All plans published — $49, $99, $149, $299/month',
    competitorHas: true,
  },
  {
    feature: 'Getting started',
    competitor: 'Sales conversation + implementation project (est. $1,000–$5,000+ onboarding)',
    certtracker: 'Self-serve signup; free import help within 48 hours',
    competitorHas: false,
  },
  {
    feature: 'Focus',
    competitor: 'Enterprise talent management — career pathing, succession, performance',
    certtracker: 'Focused certification & training compliance tracking',
    competitorHas: false,
  },
  {
    feature: 'Certification tracking',
    competitor: 'Included as part of the talent suite',
    certtracker: 'Core purpose — every cert, licence & training in one place',
    competitorHas: true,
  },
  {
    feature: 'Expiry reminders',
    competitor: 'Alerts within the competency/certification module',
    certtracker: 'Email & SMS reminders at 90, 60, 30, 7, and 1 day before expiry (SMS on Pro and up)',
    competitorHas: true,
  },
  {
    feature: 'Training management',
    competitor: 'Development planning & career pathing',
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
    competitor: 'Enterprise reporting & analytics',
    certtracker: 'Compliance reports (PDF & CSV) + one-click Audit Defense Package on Pro and up',
    competitorHas: true,
  },
  {
    feature: 'Done-for-you data import',
    competitor: 'Paid implementation service',
    certtracker: 'Free white-glove import on every plan — send your spreadsheet, we set it up',
    competitorHas: false,
  },
]

const switchReasons = [
  {
    title: 'Enterprise price, SMB job',
    description:
      'TalentGuard starts at $25,000/year (vendor-supplied, listed on G2 and Software Advice). If your job is tracking certifications and training — not running a full talent-management program — CertTracker does it from $49/month with published pricing and no sales call.',
  },
  {
    title: 'Self-serve, not sales-led',
    description:
      'Sign up, import your spreadsheet, and start tracking the same day. No demo, no quote, no implementation project — and our team imports your data for free within 48 hours.',
  },
  {
    title: 'Focused on certifications',
    description:
      'TalentGuard is a broad talent suite: competency frameworks, career pathing, succession planning, performance reviews. CertTracker does one job — certifications, licences, and training compliance — and does it without the enterprise overhead.',
  },
  {
    title: 'No implementation bill',
    description:
      'Enterprise rollouts come with implementation costs (estimates put SMB onboarding at $1,000–$5,000+). CertTracker setup is free on every plan, and most teams are tracking within a day.',
  },
]

const faqs = [
  {
    q: 'How much does TalentGuard cost?',
    a: 'TalentGuard does not publish a single platform price — its main platform is priced on request. G2 and Software Advice list a starting price of $25,000/year (vendor-supplied). Its published solution packages start at $579/user/year for Front-Line Manager Development, per talentguard.com.',
  },
  {
    q: 'Is TalentGuard a certification tracker?',
    a: 'It includes certification tracking as part of a broad talent management suite — competency frameworks, career pathing, succession planning, and performance management. CertTracker is focused only on employee certifications, licences, and training compliance.',
  },
  {
    q: 'When is TalentGuard the better choice?',
    a: 'If you are a large enterprise with a dedicated HR or talent team that needs governed competency frameworks, succession planning, and career pathing across the organization, TalentGuard is built for that. For teams whose job is keeping certifications and training current, CertTracker is the lighter, cheaper fit.',
  },
  {
    q: 'Can I migrate from TalentGuard to CertTracker?',
    a: 'Yes. Export your certification records and send them to us — our team will import your employees and certifications for free as part of onboarding. Most migrations are completed within 48 hours.',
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

export default function TalentGuardPage() {
  return (
    <>
      <Navbar />

      <PageHero
        pill="Comparison"
        title="TalentGuard Alternative: an Honest Comparison"
        lede="TalentGuard is a serious enterprise talent platform — and priced like one, from $25,000/year. But if your job is keeping certifications and training current, here's how a focused tracker compares."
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
                    <th className="px-6 py-5 text-left text-sm font-bold">TalentGuard</th>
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
            title="Why Teams Choose CertTracker Over TalentGuard"
            lede="Same goal — current certifications — without the enterprise price tag or the implementation project."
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
        title="Track Certifications for $49/Month — Free for 14 Days"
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
              { '@type': 'ListItem', position: 3, name: 'vs TalentGuard' },
            ],
          }),
        }}
      />
    </>
  )
}

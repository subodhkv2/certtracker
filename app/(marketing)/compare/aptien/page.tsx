import type { Metadata } from 'next'
import Link from 'next/link'
import { Navbar } from '@/components/marketing/navbar'
import { Footer } from '@/components/marketing/footer'
import { PageHero, PageCTA, SectionHead, SoftCard } from '@/components/marketing/soft'
import { FaqSection, FaqJsonLd } from '@/components/marketing/faq-section'
import { CheckCircle, XCircle, ArrowRight } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Aptien Alternative: Compare Price & Features (2026)',
  description:
    'Aptien Premium is $90/mo (3 users) and Enterprise $600/mo (10 users). Compare with CertTracker: $49/mo for 50 employees, 14-day free trial, no card.',
  alternates: {
    canonical: 'https://getcerttracker.com/compare/aptien',
  },
  openGraph: {
    title: 'Aptien Alternative: Compare Price & Features (2026)',
    description: 'Aptien charges $30 per user per month for a general office tool. Compare it with a flat $49/month certification tracker.',
    url: 'https://getcerttracker.com/compare/aptien',
  },
  keywords: [
    'Aptien alternative',
    'CertTracker vs Aptien',
    'Aptien pricing vs',
    'certification tracking software comparison',
  ],
}

const comparisonRows = [
  {
    feature: 'Starting price',
    competitor: 'Premium $90/month (3 users) — $30/user/month',
    certtracker: '$49/month (Starter: up to 50 employees)',
    competitorHas: true,
  },
  {
    feature: 'Pricing model',
    competitor: 'Per user, per month',
    certtracker: 'Flat per company, by employee count',
    competitorHas: true,
  },
  {
    feature: 'Cost at 50 employees',
    competitor: '~$1,500/month at $30/user (Premium)',
    certtracker: '$49/month (Starter)',
    competitorHas: true,
  },
  {
    feature: 'Free trial',
    competitor: '30-day free trial',
    certtracker: '14-day free trial — no credit card required',
    competitorHas: true,
  },
  {
    feature: 'Focus',
    competitor: 'General employee management, intranet & office collaboration',
    certtracker: 'Focused certification & training compliance',
    competitorHas: false,
  },
  {
    feature: 'Certification tracking',
    competitor: 'Generic record organizers — not certification-specific',
    certtracker: 'Purpose-built cert, licence & training tracking',
    competitorHas: false,
  },
  {
    feature: 'Certification expiry reminders',
    competitor: 'Not a dedicated feature',
    certtracker: 'Email & SMS reminders at 90, 60, 30, 7, and 1 day before expiry (SMS on Pro and up)',
    competitorHas: false,
  },
  {
    feature: 'Training management',
    competitor: 'Not a training tool',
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
    competitor: 'General record exports',
    certtracker: 'Compliance reports (PDF & CSV) + one-click Audit Defense Package on Pro and up',
    competitorHas: true,
  },
  {
    feature: 'Done-for-you data import',
    competitor: 'Self-service',
    certtracker: 'Free white-glove import on every plan — send your spreadsheet, we set it up',
    competitorHas: false,
  },
]

const switchReasons = [
  {
    title: 'Flat pricing beats per-user',
    description:
      'Aptien charges $30 per user per month. At 50 employees that is about $1,500/month on Premium. CertTracker Starter covers 50 employees for $49/month flat — the math is not close.',
  },
  {
    title: 'Built for certifications, not general records',
    description:
      'Aptien is an office collaboration tool: intranet, organizers, and general records. CertTracker is built for one job — employee certifications, licences, and training compliance — with a compliance matrix and audit-ready reports.',
  },
  {
    title: 'Training and AI scanning included',
    description:
      'CertTracker tracks the training that keeps certifications valid (courses, sessions, assignments) and scans certificates with your phone. Aptien keeps records; it does not manage training or scan certs.',
  },
  {
    title: 'Free import on every plan',
    description:
      'Send us your spreadsheet on any plan and our team imports your employees and certifications for free, usually within 48 hours. No self-service data entry marathon.',
  },
]

const faqs = [
  {
    q: 'How much does Aptien cost?',
    a: 'Aptien Premium is $90/month for 3 users ($30/user/month) and Enterprise is $600/month for 10 users ($60/user/month), per vendor-supplied pricing on G2 and listings on Capterra, Software Advice, and GetApp. There is a 30-day free trial.',
  },
  {
    q: 'Is Aptien a certification tracker?',
    a: 'No. Aptien is a general employee management and office collaboration tool — intranet, organizers, and records. CertTracker is purpose-built for employee certification and training compliance.',
  },
  {
    q: 'When is Aptien the better choice?',
    a: 'If you need a general intranet and organizer for office collaboration — not just certification tracking — Aptien covers that. For teams whose job is keeping certifications and training current, CertTracker is the focused, cheaper fit.',
  },
  {
    q: 'Can I migrate from Aptien to CertTracker?',
    a: 'Yes. Export your records and send them to us — our team will import your employees and certifications for free as part of onboarding. Most migrations are completed within 48 hours.',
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

export default function AptienPage() {
  return (
    <>
      <Navbar />

      <PageHero
        pill="Comparison"
        title="Aptien Alternative: an Honest Comparison"
        lede="Aptien is a general office tool that charges $30 per user per month. But if your job is certification tracking, per-user pricing gets expensive fast — here is how a flat-price, purpose-built tracker compares."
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
                    <th className="px-6 py-5 text-left text-sm font-bold">Aptien</th>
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
            title="Why Teams Choose CertTracker Over Aptien"
            lede="Same employees, a fraction of the bill — and a tool built for the job."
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
        title="Track 50 Employees for $49/Month — Free for 14 Days"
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
              { '@type': 'ListItem', position: 3, name: 'vs Aptien' },
            ],
          }),
        }}
      />
    </>
  )
}

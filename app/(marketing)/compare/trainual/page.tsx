import type { Metadata } from 'next'
import Link from 'next/link'
import { Navbar } from '@/components/marketing/navbar'
import { Footer } from '@/components/marketing/footer'
import { PageHero, PageCTA, SectionHead, SoftCard } from '@/components/marketing/soft'
import { FaqSection, FaqJsonLd } from '@/components/marketing/faq-section'
import { CheckCircle, XCircle, ArrowRight } from 'lucide-react'

export const metadata: Metadata = {
  title: 'CertTracker vs Trainual: Focused Compliance Tracking Without LMS Bloat',
  description:
    'Compare CertTracker vs Trainual. Trainual is a training platform starting at $99/month — CertTracker is focused certification & compliance tracking from $49/month. Pick the right tool for the job.',
  alternates: {
    canonical: 'https://getcerttracker.com/compare/trainual',
  },
  openGraph: {
    title: 'CertTracker vs Trainual: Focused Compliance Tracking Without LMS Bloat',
    description: 'Need to build training courses? Trainual. Need to track certifications and stay audit-ready? CertTracker — from $49/month.',
    url: 'https://getcerttracker.com/compare/trainual',
  },
  keywords: [
    'CertTracker vs Trainual',
    'Trainual alternative for certification tracking',
    'Trainual vs compliance tracking software',
    'certification tracking without LMS',
  ],
}

const comparisonRows = [
  {
    feature: 'Starting price',
    competitor: 'From $99/month',
    certtracker: 'From $49/month (Starter: 50 employees)',
    competitorHas: true,
  },
  {
    feature: 'Free trial',
    competitor: 'Trial/demo available',
    certtracker: '14-day free trial — no credit card required',
    competitorHas: true,
  },
  {
    feature: 'Primary job',
    competitor: 'Training platform: build courses, playbooks & onboarding',
    certtracker: 'Compliance tracking: certifications, licenses & renewals',
    competitorHas: true,
  },
  {
    feature: 'Certification expiry reminders',
    competitor: 'Automated alerts as part of training platform',
    certtracker: 'Email & SMS reminders at 90, 60, 30, 7, and 1 day before expiry',
    competitorHas: true,
  },
  {
    feature: 'Compliance matrix (employee × requirement)',
    competitor: 'Progress dashboards for training completion',
    certtracker: 'Gap view across every employee and requirement',
    competitorHas: false,
  },
  {
    feature: 'Audit-ready compliance reports',
    competitor: 'Training completion reporting',
    certtracker: 'One-click audit-ready PDF & CSV compliance reports',
    competitorHas: false,
  },
  {
    feature: 'External licenses & certifications',
    competitor: 'Focused on internal training content',
    certtracker: 'Track any external license or cert: CDL medical, OSHA, CNA, food handler & more',
    competitorHas: false,
  },
  {
    feature: 'Document storage for certificates',
    competitor: 'Training content library',
    certtracker: 'Upload certificates to employee profiles + self-upload links',
    competitorHas: false,
  },
  {
    feature: 'Done-for-you data import',
    competitor: 'Self-service onboarding',
    certtracker: 'Free white-glove import — send your spreadsheet, we set it up',
    competitorHas: false,
  },
]

const switchReasons = [
  {
    title: 'Different tools for different jobs',
    description:
      'Trainual is excellent at what it does: creating training courses and onboarding playbooks. But if your problem is tracking external certifications, licenses, and renewal deadlines for audits, you need a tracker — not a course builder. CertTracker does one job completely.',
  },
  {
    title: 'Half the starting price',
    description:
      'Trainual starts around $99/month. CertTracker starts at $49/month. If you don\u2019t need an LMS, you shouldn\u2019t pay for one — put the savings toward the compliance work that actually protects you in an audit.',
  },
  {
    title: 'External certs, not just internal courses',
    description:
      'DOT medical cards, OSHA 10, nursing licenses, food handler permits — these come from outside your company. CertTracker tracks any certification with its own expiry, documents, and renewal rules, whether you issued it or not.',
  },
  {
    title: 'Audit-ready in one click',
    description:
      'When an auditor asks \u201cshow me everyone whose certification expires in the next 60 days,\u201d you shouldn\u2019t be exporting training completions and cross-referencing spreadsheets. CertTracker\u2019s compliance matrix and reports answer that question instantly.',
  },
]

const faqs = [
  {
    q: 'Should I use Trainual or CertTracker?',
    a: 'It depends on the job. Choose Trainual if you need to create training courses, onboarding playbooks, and internal SOPs. Choose CertTracker if you need to track employee certifications, licenses, and renewal deadlines — especially external credentials like DOT medical cards, OSHA certifications, or nursing licenses — and stay audit-ready.',
  },
  {
    q: 'Can I use CertTracker alongside Trainual?',
    a: 'Yes — many teams do. Use Trainual to deliver training and CertTracker as the system of record for who holds which certification, when it expires, and whether the team is compliant. They solve different problems.',
  },
  {
    q: 'Is CertTracker cheaper than Trainual?',
    a: 'Yes, at entry level. Trainual starts around $99/month while CertTracker starts at $49/month for 50 employees, based on public pricing as of October 2026. If you don\u2019t need course-building features, CertTracker costs roughly half.',
  },
  {
    q: 'Does CertTracker replace an LMS?',
    a: 'No — and it doesn\u2019t try to. CertTracker is not a course authoring platform. It tracks certifications, training completions, and compliance. If you need to build e-learning courses, pair it with an LMS or training platform.',
  },
  {
    q: 'Does CertTracker offer a free trial?',
    a: 'Yes — a 14-day free trial with no credit card required. Import your employee and certification data free and test expiry reminders, the compliance matrix, and audit reports before paying anything.',
  },
]

const industryLinks = [
  { href: '/trucking', label: 'Trucking & Fleet' },
  { href: '/construction', label: 'Construction' },
  { href: '/healthcare', label: 'Healthcare' },
]

export default function TrainualPage() {
  return (
    <>
      <Navbar />

      <PageHero
        pill="Comparison"
        title="CertTracker vs Trainual"
        lede="Trainual builds training. CertTracker tracks compliance. If your problem is expired certifications and audit readiness — not course creation — here's why a focused tracker at $49/month beats a $99/month LMS."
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
                    <th className="px-6 py-5 text-left text-sm font-bold">Trainual</th>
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
            pill="The right tool"
            title="Why Teams Pick a Focused Tracker"
            lede="An LMS is for teaching. A tracker is for proving compliance. Know which problem you have."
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
        lede="Straight answers about when each tool is the right choice."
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
        title="Track Compliance for $49/month — Free for 14 Days"
        copy="Skip the LMS bloat. Get expiry reminders, a compliance matrix, and audit-ready reports — set up free from your spreadsheet."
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
              { '@type': 'ListItem', position: 3, name: 'vs Trainual' },
            ],
          }),
        }}
      />
    </>
  )
}

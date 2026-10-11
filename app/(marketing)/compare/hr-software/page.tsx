import type { Metadata } from 'next'
import { Navbar } from '@/components/marketing/navbar'
import { Footer } from '@/components/marketing/footer'
import { PageHero, PageCTA, SectionHead, SoftCard } from '@/components/marketing/soft'
import { CheckCircle, XCircle } from 'lucide-react'

export const metadata: Metadata = {
  title: 'CertTracker vs HR Software for Certification Tracking | Comparison',
  description:
    'Compare CertTracker to tracking certifications inside HR platforms like BambooHR, Gusto, and ADP. See why purpose-built certification tracking prevents compliance gaps.',
  alternates: {
    canonical: 'https://getcerttracker.com/compare/hr-software',
  },
  openGraph: {
    title: 'CertTracker vs HR Software for Certification Tracking',
    description: 'Compare CertTracker to tracking certifications inside HR platforms like BambooHR, Gusto, and ADP.',
    url: 'https://getcerttracker.com/compare/hr-software',
  },
  keywords: ['CertTracker vs HR software', 'BambooHR certification tracking', 'HR software compliance gaps'],
}

const comparisonRows = [
  {
    feature: 'Certification-Specific Reminders',
    competitor: 'Generic date reminders, not cert-aware',
    certtracker: 'Purpose-built alerts at 90, 60, 30, 7, and 1 day with cert context',
    competitorHas: false,
    certtrackerHas: true,
  },
  {
    feature: 'Industry Compliance Templates',
    competitor: 'No industry-specific certification templates',
    certtracker: 'Pre-built templates for trucking, construction, healthcare, food service',
    competitorHas: false,
    certtrackerHas: true,
  },
  {
    feature: 'Compliance Reporting',
    competitor: 'Basic custom fields, no compliance-specific reports',
    certtracker: 'One-click audit-ready compliance reports with status breakdowns',
    competitorHas: false,
    certtrackerHas: true,
  },
  {
    feature: 'Compliance Dashboard',
    competitor: 'No dedicated compliance view',
    certtracker: 'Real-time dashboard showing valid, expiring, and expired certs',
    competitorHas: false,
    certtrackerHas: true,
  },
  {
    feature: 'Employee Self-Upload',
    competitor: 'Employees submit docs through general HR portal',
    certtracker: 'Shareable upload links for employee cert submissions',
    competitorHas: false,
    certtrackerHas: true,
  },
  {
    feature: 'Calendar View',
    competitor: 'No certification calendar',
    certtracker: 'Monthly calendar showing all upcoming expirations at a glance',
    competitorHas: false,
    certtrackerHas: true,
  },
]

const painPoints = [
  {
    title: 'Certifications are an afterthought',
    description:
      'HR software is built for payroll, benefits, and time tracking. Certification tracking is usually a custom field hack — no dedicated workflows, no compliance logic.',
  },
  {
    title: 'No regulatory awareness',
    description:
      'HR platforms don\'t know that a DOT medical card expires every 2 years or that OSHA requires 30-hour training for supervisors. You have to configure everything manually.',
  },
  {
    title: 'Reminders aren\'t compliance-grade',
    description:
      'A generic "document expiring" email doesn\'t tell the employee which certification, what the renewal process is, or what happens if they miss the deadline.',
  },
  {
    title: 'No audit-ready reports',
    description:
      'When an inspector shows up, you need a compliance report in seconds — not a custom report builder that requires 20 minutes of filtering and formatting.',
  },
]

const numGrads = [
  'from-blue-500 to-indigo-500',
  'from-violet-500 to-purple-500',
  'from-emerald-500 to-teal-500',
  'from-amber-500 to-orange-500',
]

export default function HRSoftwarePage() {
  return (
    <>
      <Navbar />

      <PageHero
        pill="Comparison"
        title="CertTracker vs HR Software for Certification Tracking"
        lede="BambooHR, Gusto, and ADP are great HR platforms — but tracking employee certifications in custom fields isn't the same as purpose-built compliance management. Here's why regulated businesses use CertTracker alongside their HR software."
        secondaryCta={{ label: 'See pricing', href: '/pricing' }}
      />

      {/* Comparison Table */}
      <section className="bg-gradient-to-b from-white to-indigo-50/50 py-20 dark:from-slate-950 dark:to-indigo-950/30 sm:py-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <SectionHead
            pill="Side by side"
            title="Feature Comparison"
            lede="What a purpose-built compliance tool does that an HR custom field can't."
          />
          <div className="mt-12 overflow-hidden rounded-[1.75rem] border border-slate-100 bg-white shadow-soft-lg dark:border-white/10 dark:bg-slate-900">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px]">
                <thead>
                  <tr className="bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 text-white">
                    <th className="px-6 py-5 text-left text-sm font-bold">Feature</th>
                    <th className="px-6 py-5 text-left text-sm font-bold">HR Software</th>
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
                          <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-rose-100 dark:bg-rose-500/15">
                            <XCircle className="h-4 w-4 text-rose-500 dark:text-rose-400" />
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
        </div>
      </section>

      {/* Pain Points */}
      <section className="bg-white py-20 dark:bg-slate-950 sm:py-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <SectionHead
            pill="The gap"
            title="Why HR Software Falls Short for Compliance"
            lede="Your HR platform does payroll brilliantly. Compliance needs its own specialist."
          />
          <div className="mt-12 grid gap-5 md:grid-cols-2">
            {painPoints.map((point, i) => (
              <SoftCard key={point.title} className="p-7">
                <span className={`inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br ${numGrads[i % numGrads.length]} text-sm font-black text-white`}>
                  {i + 1}
                </span>
                <h3 className="mt-4 text-lg font-extrabold text-slate-900 dark:text-white">{point.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-500 dark:text-slate-400">{point.description}</p>
              </SoftCard>
            ))}
          </div>
        </div>
      </section>

      <PageCTA
        title="Use CertTracker Alongside Your HR Software"
        copy="Keep BambooHR for payroll and benefits. Use CertTracker for certification compliance. Each tool does what it does best."
        primaryLabel="Start Your Free 14-Day Trial"
      />

      <Footer />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://getcerttracker.com' },
              { '@type': 'ListItem', position: 2, name: 'Compare', item: 'https://getcerttracker.com/compare' },
              { '@type': 'ListItem', position: 3, name: 'vs HR Software' },
            ],
          }),
        }}
      />
    </>
  )
}

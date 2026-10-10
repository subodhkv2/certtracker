import type { Metadata } from 'next'
import { Navbar } from '@/components/marketing/navbar'
import { Footer } from '@/components/marketing/footer'
import { PageHero, PageCTA, SectionHead, SoftCard } from '@/components/marketing/soft'
import { CheckCircle, Circle, HelpCircle } from 'lucide-react'

export const metadata: Metadata = {
  title: 'CertTracker vs Enterprise Compliance Software (2026 Comparison)',
  description:
    'Compare CertTracker with broader compliance platforms across product scope, setup, training records, reminders, reporting, pricing, and security evaluation.',
  alternates: {
    canonical: 'https://getcerttracker.com/compare/compliance-software',
  },
  openGraph: {
    title: 'CertTracker vs Enterprise Compliance Software',
    description: 'Compare a focused certification and training workspace with broader compliance platforms using practical buying criteria.',
    url: 'https://getcerttracker.com/compare/compliance-software',
  },
  keywords: ['CertTracker vs compliance software', 'enterprise compliance alternative', 'affordable compliance tracking'],
}

const comparisonRows = [
  {
    feature: 'Implementation approach',
    competitor: 'Varies by platform, modules, integrations, and contract',
    certtracker: 'Self-service setup for employee, certification, and training records',
    competitorHas: false,
    certtrackerHas: true,
  },
  {
    feature: 'Pricing',
    competitor: 'Often quote-based; confirm users, modules, services, and contract terms',
    certtracker: 'Published plans starting at $49/month; monthly and annual options',
    competitorHas: false,
    certtrackerHas: true,
  },
  {
    feature: 'Learning Curve',
    competitor: 'Depends on the breadth and configuration of the selected platform',
    certtracker: 'Interactive demo and in-product guide available before purchase',
    competitorHas: false,
    certtrackerHas: true,
  },
  {
    feature: 'Certification Focus',
    competitor: 'May combine risk, policy, incident, audit, and credential modules',
    certtracker: 'Focused on certifications, training, classes, reminders, and evidence',
    competitorHas: false,
    certtrackerHas: true,
  },
  {
    feature: 'Automatic Reminders',
    competitor: 'Confirm channels, timing, escalation, and configuration options',
    certtracker: 'Email and eligible-plan SMS reminders at defined intervals',
    competitorHas: false,
    certtrackerHas: true,
  },
  {
    feature: 'Audit Reports',
    competitor: 'Confirm included reports, custom builders, and export formats',
    certtracker: 'PDF reporting and eligible-plan CSV exports',
    competitorHas: false,
    certtrackerHas: true,
  },
]

const painPoints = [
  {
    title: 'Scope fit',
    description:
      'A broad platform may be appropriate when you need risk, policy, incident, and audit modules. A focused tool may fit better when workforce qualifications are the main workflow.',
  },
  {
    title: 'Implementation requirements',
    description:
      'Ask what data preparation, integration, professional services, configuration, and training are required for your selected modules.',
  },
  {
    title: 'Ongoing ownership',
    description:
      'Identify who will maintain requirements, approve records, resolve overdue items, manage access, and create reports after launch.',
  },
  {
    title: 'Contract and exit terms',
    description:
      'Confirm term length, renewal notice, implementation charges, data export, document retrieval, retention, and deletion before signing.',
  },
]

const numGrads = [
  'from-blue-500 to-indigo-500',
  'from-violet-500 to-purple-500',
  'from-emerald-500 to-teal-500',
  'from-amber-500 to-orange-500',
]

export default function ComplianceSoftwarePage() {
  return (
    <>
      <Navbar />

      <PageHero
        pill="Comparison"
        title="CertTracker vs Enterprise Compliance Software"
        lede="Broad compliance platforms and focused workforce record systems solve different problems. Use the criteria below to decide which scope matches your operation."
        secondaryCta={{ label: 'See pricing', href: '/pricing' }}
      />

      {/* Comparison Table */}
      <section className="bg-gradient-to-b from-white to-indigo-50/50 py-20 dark:from-slate-950 dark:to-indigo-950/30 sm:py-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <SectionHead
            pill="Side by side"
            title="Feature Comparison"
            lede="A fair look at scope, setup, and pricing — so you buy the right-sized tool."
          />
          <div className="mt-12 overflow-hidden rounded-[1.75rem] border border-slate-100 bg-white shadow-soft-lg dark:border-white/10 dark:bg-slate-900">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px]">
                <thead>
                  <tr className="bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 text-white">
                    <th className="px-6 py-5 text-left text-sm font-bold">Feature</th>
                    <th className="px-6 py-5 text-left text-sm font-bold">Enterprise Software</th>
                    <th className="px-6 py-5 text-left text-sm font-bold">
                      <span className="inline-flex items-center gap-2.5">
                        CertTracker
                        <span className="rounded-full bg-white/20 px-2.5 py-1 text-[10px] font-black uppercase tracking-wider">
                          Focused pick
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
                          <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-slate-200 dark:bg-white/10">
                            <Circle className="h-3 w-3 text-slate-500 dark:text-slate-400" />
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

      {/* Buying questions */}
      <section className="bg-white py-20 dark:bg-slate-950 sm:py-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <SectionHead
            pill="Buyer's checklist"
            title="Questions to Resolve Before You Buy"
            lede="Whichever direction you go, get clear answers to these before you sign anything."
          />
          <div className="mt-12 grid gap-5 md:grid-cols-2">
            {painPoints.map((point, i) => (
              <SoftCard key={point.title} className="p-7">
                <span className={`inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br ${numGrads[i % numGrads.length]} text-white`}>
                  <HelpCircle className="h-5 w-5" />
                </span>
                <h3 className="mt-4 text-lg font-extrabold text-slate-900 dark:text-white">{point.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-500 dark:text-slate-400">{point.description}</p>
              </SoftCard>
            ))}
          </div>
        </div>
      </section>

      <PageCTA
        title="Focused Certification and Training Management"
        copy="Track certifications, training, classes, renewal dates, and supporting records in one workspace. Plans start at $49/month."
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
              { '@type': 'ListItem', position: 3, name: 'vs Compliance Software' },
            ],
          }),
        }}
      />
    </>
  )
}

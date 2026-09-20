import type { Metadata } from 'next'
import Link from 'next/link'
import { Navbar } from '@/components/marketing/navbar'
import { Footer } from '@/components/marketing/footer'
import { Button } from '@/components/ui/button'
import { CheckCircle, Circle } from 'lucide-react'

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

export default function ComplianceSoftwarePage() {
  return (
    <>
      <Navbar />

      <section className="bg-white dark:bg-slate-900 py-16 md:py-24">
        <div className="max-w-4xl mx-auto px-4">
          <p className="text-blue-600 font-medium mb-3">Comparison</p>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
            CertTracker vs Enterprise Compliance Software
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl">
            Broad compliance platforms and focused workforce record systems solve different
            problems. Use the criteria below to decide which scope matches your operation.
          </p>
        </div>
      </section>

      <section className="bg-gray-50 dark:bg-slate-800/50 py-16">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-8 text-center">
            Feature Comparison
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse bg-white dark:bg-slate-900 rounded-lg shadow-sm overflow-hidden">
              <thead>
                <tr className="bg-gray-900 dark:bg-slate-800 text-white">
                  <th className="text-left py-4 px-6 font-semibold">Feature</th>
                  <th className="text-left py-4 px-6 font-semibold">Enterprise Software</th>
                  <th className="text-left py-4 px-6 font-semibold">CertTracker</th>
                </tr>
              </thead>
              <tbody>
                {comparisonRows.map((row, i) => (
                  <tr key={row.feature} className={i % 2 === 0 ? 'bg-white dark:bg-slate-900' : 'bg-gray-50 dark:bg-slate-800/50'}>
                    <td className="py-4 px-6 font-medium text-gray-900 dark:text-white">{row.feature}</td>
                    <td className="py-4 px-6">
                      <div className="flex items-start gap-2">
                        <Circle className="h-4 w-4 text-gray-400 flex-shrink-0 mt-1" />
                        <span className="text-gray-600 dark:text-gray-300">{row.competitor}</span>
                      </div>
                    </td>
                    <td className="py-4 px-6">
                      <div className="flex items-start gap-2">
                        <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                        <span className="text-gray-900 dark:text-white">{row.certtracker}</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="bg-white dark:bg-slate-900 py-16">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-8 text-center">
            Questions to Resolve Before You Buy
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            {painPoints.map((point) => (
              <div key={point.title} className="bg-gray-50 dark:bg-slate-800/50 rounded-lg p-6 border border-gray-100 dark:border-white/10">
                <h3 className="font-semibold text-gray-900 dark:text-white mb-2">{point.title}</h3>
                <p className="text-sm text-gray-600 dark:text-gray-300">{point.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-blue-600">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Focused Certification and Training Management
          </h2>
          <p className="text-blue-100 text-lg mb-8">
            Track certifications, training, classes, renewal dates, and supporting
            records in one workspace. Plans start at $49/month.
          </p>
          <Link href="/signup">
            <Button size="lg" variant="secondary" className="text-lg px-8 py-6">
              Start Your Free 14-Day Trial
            </Button>
          </Link>
          <p className="mt-3 text-blue-200 text-sm">No credit card required. Cancel anytime.</p>
        </div>
      </section>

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

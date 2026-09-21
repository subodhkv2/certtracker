import type { Metadata } from 'next'
import Link from 'next/link'
import { Navbar } from '@/components/marketing/navbar'
import { Footer } from '@/components/marketing/footer'
import { Button } from '@/components/ui/button'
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

export default function HRSoftwarePage() {
  return (
    <>
      <Navbar />

      <section className="bg-white dark:bg-slate-900 py-16 md:py-24">
        <div className="max-w-4xl mx-auto px-4">
          <p className="text-blue-600 font-medium mb-3">Comparison</p>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
            CertTracker vs HR Software for Certification Tracking
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl">
            BambooHR, Gusto, and ADP are great HR platforms — but tracking employee
            certifications in custom fields isn&apos;t the same as purpose-built compliance
            management. Here&apos;s why regulated businesses use CertTracker alongside their HR software.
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
                  <th className="text-left py-4 px-6 font-semibold">HR Software</th>
                  <th className="text-left py-4 px-6 font-semibold">CertTracker</th>
                </tr>
              </thead>
              <tbody>
                {comparisonRows.map((row, i) => (
                  <tr key={row.feature} className={i % 2 === 0 ? 'bg-white dark:bg-slate-900' : 'bg-gray-50 dark:bg-slate-800/50'}>
                    <td className="py-4 px-6 font-medium text-gray-900 dark:text-white">{row.feature}</td>
                    <td className="py-4 px-6">
                      <div className="flex items-start gap-2">
                        <XCircle className="h-5 w-5 text-red-500 flex-shrink-0 mt-0.5" />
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
            Why HR Software Falls Short for Compliance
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
            Use CertTracker Alongside Your HR Software
          </h2>
          <p className="text-blue-100 text-lg mb-8">
            Keep BambooHR for payroll and benefits. Use CertTracker for certification
            compliance. Each tool does what it does best.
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
              { '@type': 'ListItem', position: 3, name: 'vs HR Software' },
            ],
          }),
        }}
      />
    </>
  )
}

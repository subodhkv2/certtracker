import type { Metadata } from 'next'
import Link from 'next/link'
import { Navbar } from '@/components/marketing/navbar'
import { Footer } from '@/components/marketing/footer'
import { Button } from '@/components/ui/button'
import { CheckCircle, XCircle } from 'lucide-react'

export const metadata: Metadata = {
  title: 'CertTracker vs Enterprise Compliance Software (2026 Comparison)',
  description:
    'Side-by-side comparison: CertTracker vs enterprise compliance platforms. Setup in 15 minutes vs 6 months. $49/mo vs $500+/mo. No IT team required. See the full feature breakdown.',
  alternates: {
    canonical: 'https://getcerttracker.com/compare/compliance-software',
  },
  openGraph: {
    title: 'CertTracker vs Enterprise Compliance Software',
    description: 'Compare CertTracker to enterprise compliance platforms. Purpose-built certification tracking at a fraction of the cost.',
    url: 'https://getcerttracker.com/compare/compliance-software',
  },
  keywords: ['CertTracker vs compliance software', 'enterprise compliance alternative', 'affordable compliance tracking'],
}

const comparisonRows = [
  {
    feature: 'Setup Time',
    competitor: 'Weeks or months of implementation',
    certtracker: 'Under 15 minutes, no IT team needed',
    competitorHas: false,
    certtrackerHas: true,
  },
  {
    feature: 'Pricing',
    competitor: '$500-$5,000+/month, annual contracts',
    certtracker: 'Starting at $49/month, cancel anytime',
    competitorHas: false,
    certtrackerHas: true,
  },
  {
    feature: 'Learning Curve',
    competitor: 'Training sessions and documentation required',
    certtracker: 'Intuitive interface, no training needed',
    competitorHas: false,
    certtrackerHas: true,
  },
  {
    feature: 'Certification Focus',
    competitor: 'General compliance — certs are one small module',
    certtracker: 'Purpose-built for certification tracking',
    competitorHas: false,
    certtrackerHas: true,
  },
  {
    feature: 'Automatic Reminders',
    competitor: 'Usually requires configuration by admin',
    certtracker: 'Email & SMS at 90, 60, 30, 7, and 1 day — automatic',
    competitorHas: false,
    certtrackerHas: true,
  },
  {
    feature: 'Audit Reports',
    competitor: 'Complex report builders with steep learning curves',
    certtracker: 'One-click PDF and CSV compliance reports',
    competitorHas: false,
    certtrackerHas: true,
  },
]

const painPoints = [
  {
    title: 'Paying for features you don\'t need',
    description:
      'Enterprise compliance platforms include risk assessments, policy management, incident tracking, and dozens of modules you\'ll never use. You\'re paying for complexity.',
  },
  {
    title: 'Months-long implementation',
    description:
      'Enterprise tools require dedicated project managers, IT integration, data migration consultants, and training sessions before you can track a single certification.',
  },
  {
    title: 'Requires dedicated admin',
    description:
      'Someone on your team has to become the "compliance software expert." Configuration, user management, and report building all require specialized knowledge.',
  },
  {
    title: 'Locked into annual contracts',
    description:
      'Most enterprise compliance platforms require 12-month minimums with auto-renewal. Switching costs are high by design.',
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
            Enterprise compliance platforms do everything — and charge accordingly.
            If your main problem is tracking employee certifications and avoiding
            expired-cert fines, you don't need a $5,000/month platform. You need CertTracker.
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
            The Problem with Enterprise Compliance Software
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
            Simple Certification Tracking, Not Enterprise Bloat
          </h2>
          <p className="text-blue-100 text-lg mb-8">
            CertTracker does one thing and does it well. Track certifications,
            get reminders, stay compliant. Starting at $49/month.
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

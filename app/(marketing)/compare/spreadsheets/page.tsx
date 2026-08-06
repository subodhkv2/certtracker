import type { Metadata } from 'next'
import Link from 'next/link'
import { Navbar } from '@/components/marketing/navbar'
import { Footer } from '@/components/marketing/footer'
import { Button } from '@/components/ui/button'
import { CheckCircle, XCircle } from 'lucide-react'

export const metadata: Metadata = {
  title: 'CertTracker vs Spreadsheets for Certification Tracking',
  description:
    'Compare CertTracker to Excel and Google Sheets for employee certification tracking. See why spreadsheets fail at compliance management and how automated tracking prevents costly fines.',
  alternates: {
    canonical: 'https://getcerttracker.com/compare/spreadsheets',
  },
  openGraph: {
    title: 'CertTracker vs Spreadsheets for Certification Tracking',
    description: 'Compare CertTracker to Excel and Google Sheets for employee certification tracking. See why spreadsheets fail at compliance management.',
    url: 'https://getcerttracker.com/compare/spreadsheets',
  },
  keywords: ['certification tracking vs spreadsheets', 'Excel certification tracking', 'Google Sheets compliance tracking'],
}

const comparisonRows = [
  {
    feature: 'Automatic Reminders',
    spreadsheets: 'No built-in alerts',
    certtracker: 'Email & SMS at 90, 60, 30, 7, and 1 day before expiry',
    spreadsheetsHas: false,
    certtrackerHas: true,
  },
  {
    feature: 'Document Storage',
    spreadsheets: 'Separate file system needed',
    certtracker: 'Upload and attach documents directly to employee profiles',
    spreadsheetsHas: false,
    certtrackerHas: true,
  },
  {
    feature: 'Audit Reports',
    spreadsheets: 'Manual filtering and formatting',
    certtracker: 'One-click audit-ready compliance reports',
    spreadsheetsHas: false,
    certtrackerHas: true,
  },
  {
    feature: 'Multi-Location',
    spreadsheets: 'Multiple files or complex tabs',
    certtracker: 'Built-in multi-location filtering and reporting',
    spreadsheetsHas: false,
    certtrackerHas: true,
  },
  {
    feature: 'Compliance Dashboard',
    spreadsheets: 'No real-time overview',
    certtracker: 'Live dashboard showing expiring, expired, and compliant certs',
    spreadsheetsHas: false,
    certtrackerHas: true,
  },
  {
    feature: 'Setup Time',
    spreadsheets: 'Hours to build and maintain formulas',
    certtracker: 'Under 10 minutes to start tracking',
    spreadsheetsHas: false,
    certtrackerHas: true,
  },
]

const painPoints = [
  {
    title: 'Version control chaos',
    description:
      'Multiple copies of the same spreadsheet floating around via email. No one knows which version is current, and updates get overwritten.',
  },
  {
    title: 'No automatic reminders',
    description:
      'Spreadsheets don’t send alerts. Someone has to manually check dates every week — and eventually, they forget.',
  },
  {
    title: 'Formula errors go unnoticed',
    description:
      'One broken formula or accidental edit can hide expired certifications. You won’t know until an auditor finds it.',
  },
  {
    title: 'Impossible to scale',
    description:
      'A spreadsheet that works for 10 employees collapses with 100. Tabs multiply, load times spike, and data entry errors compound.',
  },
  {
    title: 'No document attachment',
    description:
      'You can’t store a copy of the actual certificate in a spreadsheet cell. Documents live in a separate folder that quickly becomes disorganized.',
  },
]

export default function SpreadsheetsPage() {
  return (
    <>
      <Navbar />

      {/* Hero */}
      <section className="bg-white dark:bg-slate-900 py-16 md:py-24">
        <div className="max-w-4xl mx-auto px-4">
          <p className="text-blue-600 font-medium mb-3">Comparison</p>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
            CertTracker vs Spreadsheets for Certification Tracking
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl">
            Excel and Google Sheets are great general-purpose tools — but they
            weren’t built to track employee certifications, send expiry
            reminders, or generate audit reports. Here’s how CertTracker
            compares.
          </p>
        </div>
      </section>

      {/* Comparison Table */}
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
                  <th className="text-left py-4 px-6 font-semibold">
                    Spreadsheets
                  </th>
                  <th className="text-left py-4 px-6 font-semibold">
                    CertTracker
                  </th>
                </tr>
              </thead>
              <tbody>
                {comparisonRows.map((row, i) => (
                  <tr
                    key={row.feature}
                    className={i % 2 === 0 ? 'bg-white dark:bg-slate-900' : 'bg-gray-50 dark:bg-slate-800/50'}
                  >
                    <td className="py-4 px-6 font-medium text-gray-900 dark:text-white">
                      {row.feature}
                    </td>
                    <td className="py-4 px-6">
                      <div className="flex items-start gap-2">
                        <XCircle className="h-5 w-5 text-red-500 flex-shrink-0 mt-0.5" />
                        <span className="text-gray-600 dark:text-gray-300">
                          {row.spreadsheets}
                        </span>
                      </div>
                    </td>
                    <td className="py-4 px-6">
                      <div className="flex items-start gap-2">
                        <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                        <span className="text-gray-900 dark:text-white">
                          {row.certtracker}
                        </span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Pain Points */}
      <section className="bg-white dark:bg-slate-900 py-16">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4 text-center">
            5 Problems with Tracking Certifications in Spreadsheets
          </h2>
          <p className="text-gray-600 dark:text-gray-300 text-center mb-12 max-w-2xl mx-auto">
            Spreadsheets create a false sense of organization. These are the
            issues companies discover after a close call or a failed audit.
          </p>
          <div className="grid gap-8">
            {painPoints.map((point, i) => (
              <div
                key={point.title}
                className="flex gap-4 items-start border-l-4 border-red-400 pl-6 py-2"
              >
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-1">
                    {i + 1}. {point.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-300">{point.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-blue-600">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Ditch the Spreadsheet. Track Certifications the Right Way.
          </h2>
          <p className="text-blue-100 text-lg mb-8">
            CertTracker sets up in under 10 minutes and starts sending reminders
            immediately. No formulas, no version conflicts, no missed
            expirations.
          </p>
          <Link href="/signup">
            <Button
              size="lg"
              variant="secondary"
              className="text-lg px-8 py-6"
            >
              Start Your Free 14-Day Trial
            </Button>
          </Link>
          <p className="mt-3 text-blue-200 text-sm">
            No credit card required. Cancel anytime.
          </p>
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
              {
                '@type': 'ListItem',
                position: 1,
                name: 'Home',
                item: 'https://getcerttracker.com',
              },
              {
                '@type': 'ListItem',
                position: 2,
                name: 'Compare',
                item: 'https://getcerttracker.com/compare',
              },
              {
                '@type': 'ListItem',
                position: 3,
                name: 'vs Spreadsheets',
              },
            ],
          }),
        }}
      />
    </>
  )
}

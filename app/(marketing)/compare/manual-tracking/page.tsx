import type { Metadata } from 'next'
import Link from 'next/link'
import { Navbar } from '@/components/marketing/navbar'
import { Footer } from '@/components/marketing/footer'
import { Button } from '@/components/ui/button'
import { CheckCircle, XCircle } from 'lucide-react'

export const metadata: Metadata = {
  title: 'CertTracker vs Manual Certification Tracking Methods',
  description:
    'Compare CertTracker to manual tracking with calendars, emails, sticky notes, and whiteboards. See why manual methods fail at scale and how automated tracking keeps you compliant.',
  alternates: {
    canonical: 'https://getcerttracker.com/compare/manual-tracking',
  },
  openGraph: {
    title: 'CertTracker vs Manual Certification Tracking Methods',
    description: 'Compare CertTracker to manual tracking with calendars, emails, and whiteboards. See why manual methods fail at scale.',
    url: 'https://getcerttracker.com/compare/manual-tracking',
  },
  keywords: ['manual certification tracking', 'certification tracking automation', 'compliance tracking software'],
}

const comparisonRows = [
  {
    feature: 'Automatic Reminders',
    manual: 'Calendar entries someone has to create and maintain',
    certtracker: 'Automated email & SMS alerts at 90, 60, 30, 7, and 1 day',
    manualHas: false,
    certtrackerHas: true,
  },
  {
    feature: 'Document Storage',
    manual: 'Photos on phones, attachments in email threads',
    certtracker: 'Centralized document storage attached to each employee profile',
    manualHas: false,
    certtrackerHas: true,
  },
  {
    feature: 'Audit Reports',
    manual: 'Scramble to compile records from multiple sources',
    certtracker: 'One-click compliance reports ready for any auditor',
    manualHas: false,
    certtrackerHas: true,
  },
  {
    feature: 'Multi-Location',
    manual: 'Different people tracking different sites with different methods',
    certtracker: 'Unified view across all locations with per-site filtering',
    manualHas: false,
    certtrackerHas: true,
  },
  {
    feature: 'Compliance Dashboard',
    manual: 'No single view of overall certification status',
    certtracker: 'Real-time dashboard showing every employee’s status at a glance',
    manualHas: false,
    certtrackerHas: true,
  },
  {
    feature: 'Setup Time',
    manual: 'Ongoing effort to maintain calendar events and notes',
    certtracker: 'Under 10 minutes — add employees and certification types, done',
    manualHas: false,
    certtrackerHas: true,
  },
]

const painPoints = [
  {
    title: 'Human error is inevitable',
    description:
      'When tracking depends on someone remembering to check a calendar or whiteboard, things slip through. One sick day, one vacation, one busy week — and an expiration gets missed.',
  },
  {
    title: 'No centralized view',
    description:
      'Certification data is scattered across calendars, email threads, sticky notes, and whiteboards. No one has a complete picture of your organization’s compliance status.',
  },
  {
    title: 'Impossible to scale',
    description:
      'Manual tracking might work with 5 employees. At 50, the person responsible is spending hours a week just maintaining the system — and still missing things.',
  },
  {
    title: 'Audit prep is a nightmare',
    description:
      'When an auditor asks for proof of compliance, you need to dig through email, call employees, and hope someone kept a copy. This can take days instead of minutes.',
  },
]

const manualMethods = [
  {
    name: 'Sticky Notes & Whiteboards',
    problem:
      'Information is visible only in one location, easily erased or covered up, and impossible to search or report on.',
  },
  {
    name: 'Calendar Reminders',
    problem:
      'Someone has to create every reminder manually. When employees join, leave, or renew, every calendar entry needs updating. Entries get dismissed and forgotten.',
  },
  {
    name: 'Email Chains',
    problem:
      'Renewal confirmations buried in inboxes. No way to see overall status. Information is lost when employees leave or change email addresses.',
  },
  {
    name: 'Whiteboard Tracking',
    problem:
      'Only useful if everyone is in the same building. Data can’t be backed up, searched, or shared with remote team members or auditors.',
  },
]

export default function ManualTrackingPage() {
  return (
    <>
      <Navbar />

      {/* Hero */}
      <section className="bg-white dark:bg-slate-900 py-16 md:py-24">
        <div className="max-w-4xl mx-auto px-4">
          <p className="text-blue-600 font-medium mb-3">Comparison</p>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
            CertTracker vs Manual Certification Tracking
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl">
            Calendar reminders, email threads, sticky notes, whiteboards —
            these methods feel simple until someone misses a renewal and you’re
            facing a fine. Here’s how CertTracker replaces manual tracking with
            automated compliance.
          </p>
        </div>
      </section>

      {/* Manual Methods Breakdown */}
      <section className="bg-gray-50 dark:bg-slate-800/50 py-16">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-8 text-center">
            Common Manual Tracking Methods and Their Limits
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            {manualMethods.map((method) => (
              <div
                key={method.name}
                className="bg-white dark:bg-slate-900 rounded-lg border border-gray-200 dark:border-white/10 p-6"
              >
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                  {method.name}
                </h3>
                <p className="text-gray-600 dark:text-gray-300 text-sm">{method.problem}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Comparison Table */}
      <section className="bg-white dark:bg-slate-900 py-16">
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
                    Manual Tracking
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
                        <span className="text-gray-600 dark:text-gray-300">{row.manual}</span>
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
      <section className="bg-gray-50 dark:bg-slate-800/50 py-16">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4 text-center">
            Why Manual Tracking Fails
          </h2>
          <p className="text-gray-600 dark:text-gray-300 text-center mb-12 max-w-2xl mx-auto">
            Manual methods work until they don’t — and the consequences of
            failure are fines, shutdowns, and lost contracts.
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
            Replace Guesswork with Automated Tracking
          </h2>
          <p className="text-blue-100 text-lg mb-8">
            CertTracker replaces sticky notes, calendar reminders, and email
            chains with a single dashboard that tracks every certification and
            sends reminders automatically.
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
                name: 'vs Manual Tracking',
              },
            ],
          }),
        }}
      />
    </>
  )
}

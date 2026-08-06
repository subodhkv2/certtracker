import type { Metadata } from 'next'
import Link from 'next/link'
import { Navbar } from '@/components/marketing/navbar'
import { Footer } from '@/components/marketing/footer'
import { Button } from '@/components/ui/button'
import { CheckCircle, XCircle } from 'lucide-react'

export const metadata: Metadata = {
  title: 'CertTracker vs Paper-Based Certification Records',
  description:
    'Compare CertTracker to paper-based certification tracking with filing cabinets, binders, and paper forms. See why digital tracking is safer, faster, and audit-ready.',
  alternates: {
    canonical: 'https://getcerttracker.com/compare/paper-records',
  },
  openGraph: {
    title: 'CertTracker vs Paper-Based Certification Records',
    description: 'Compare CertTracker to paper-based certification tracking with filing cabinets and binders. See why digital tracking is safer and audit-ready.',
    url: 'https://getcerttracker.com/compare/paper-records',
  },
  keywords: ['paper certification records', 'digital certification tracking', 'paperless compliance management'],
}

const comparisonRows = [
  {
    feature: 'Automatic Reminders',
    paper: 'No alerts — someone must check files manually',
    certtracker: 'Automated email & SMS alerts at 90, 60, 30, 7, and 1 day',
    paperHas: false,
    certtrackerHas: true,
  },
  {
    feature: 'Document Storage',
    paper: 'Physical copies in filing cabinets or binders',
    certtracker: 'Secure digital storage with instant search and retrieval',
    paperHas: false,
    certtrackerHas: true,
  },
  {
    feature: 'Audit Reports',
    paper: 'Hours of pulling files and photocopying documents',
    certtracker: 'One-click compliance reports generated in seconds',
    paperHas: false,
    certtrackerHas: true,
  },
  {
    feature: 'Multi-Location',
    paper: 'Records locked in one physical office',
    certtracker: 'Access from anywhere with per-location filtering',
    paperHas: false,
    certtrackerHas: true,
  },
  {
    feature: 'Compliance Dashboard',
    paper: 'No overview without opening every file',
    certtracker: 'Real-time dashboard showing every employee’s certification status',
    paperHas: false,
    certtrackerHas: true,
  },
  {
    feature: 'Disaster Recovery',
    paper: 'Vulnerable to fire, flood, and physical damage',
    certtracker: 'Cloud-based with automatic backups and encryption',
    paperHas: false,
    certtrackerHas: true,
  },
]

const painPoints = [
  {
    title: 'Documents get lost or misfiled',
    description:
      'Paper records end up in the wrong folder, the wrong cabinet, or someone’s desk drawer. A single misfiled certificate can mean a compliance gap no one knows about.',
  },
  {
    title: 'Fire, flood, and physical damage risk',
    description:
      'One office flood or fire can destroy years of certification records instantly. Without backups, there’s no way to recover them — and you’re left proving compliance from scratch.',
  },
  {
    title: 'No remote access',
    description:
      'Paper records are only accessible from the office where they’re stored. Remote managers, field supervisors, and auditors at other locations can’t check a thing.',
  },
  {
    title: 'Painfully slow retrieval during audits',
    description:
      'When an auditor asks for 50 employees’ certification records, someone has to pull each file by hand. What takes CertTracker seconds takes paper systems hours or days.',
  },
  {
    title: 'No expiration visibility',
    description:
      'Paper files don’t tell you what’s about to expire. Without someone manually reviewing every record on a schedule, expirations go unnoticed until it’s too late.',
  },
]

const paperMethods = [
  {
    name: 'Filing Cabinets',
    problem:
      'Records are only as organized as the last person who filed them. Finding a specific certificate means knowing exactly which drawer, folder, and tab it’s under.',
  },
  {
    name: 'Binders',
    problem:
      'Binders work until they’re full, then records split across volumes. Pages fall out, get put back in the wrong order, and updates require reprinting and re-filing.',
  },
  {
    name: 'Paper Forms',
    problem:
      'Handwritten forms are hard to read, easy to lose, and impossible to search. Data entry errors are common and there’s no automatic validation.',
  },
]

export default function PaperRecordsPage() {
  return (
    <>
      <Navbar />

      {/* Hero */}
      <section className="bg-white dark:bg-slate-900 py-16 md:py-24">
        <div className="max-w-4xl mx-auto px-4">
          <p className="text-blue-600 font-medium mb-3">Comparison</p>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
            CertTracker vs Paper-Based Certification Records
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl">
            Filing cabinets, binders, and paper forms can’t send reminders,
            survive a flood, or produce an audit report in seconds. Here’s how
            CertTracker replaces paper records with secure, searchable digital
            tracking.
          </p>
        </div>
      </section>

      {/* Paper Methods Breakdown */}
      <section className="bg-gray-50 dark:bg-slate-800/50 py-16">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-8 text-center">
            Paper-Based Methods and Their Limitations
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {paperMethods.map((method) => (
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
                    Paper Records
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
                        <span className="text-gray-600 dark:text-gray-300">{row.paper}</span>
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
            5 Risks of Paper-Based Certification Tracking
          </h2>
          <p className="text-gray-600 dark:text-gray-300 text-center mb-12 max-w-2xl mx-auto">
            Paper records create hidden compliance risks that only surface during
            an audit — or a disaster.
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
            Go Digital Before Your Paper Records Let You Down
          </h2>
          <p className="text-blue-100 text-lg mb-8">
            CertTracker digitizes your certification records, sends automatic
            reminders, and generates audit-ready reports — no filing cabinets
            required.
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
                name: 'vs Paper Records',
              },
            ],
          }),
        }}
      />
    </>
  )
}

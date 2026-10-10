import type { Metadata } from 'next'
import { Navbar } from '@/components/marketing/navbar'
import { Footer } from '@/components/marketing/footer'
import { PageHero, PageCTA, SectionHead, SoftCard } from '@/components/marketing/soft'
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

const numGrads = [
  'from-blue-500 to-indigo-500',
  'from-violet-500 to-purple-500',
  'from-emerald-500 to-teal-500',
  'from-amber-500 to-orange-500',
  'from-rose-500 to-pink-500',
]

export default function SpreadsheetsPage() {
  return (
    <>
      <Navbar />

      <PageHero
        pill="Comparison"
        title="CertTracker vs Spreadsheets for Certification Tracking"
        lede="Excel and Google Sheets are great general-purpose tools — but they weren't built to track employee certifications, send expiry reminders, or generate audit reports. Here's how CertTracker compares."
        secondaryCta={{ label: 'See pricing', href: '/pricing' }}
      />

      {/* Comparison Table */}
      <section className="bg-gradient-to-b from-white to-indigo-50/50 py-20 dark:from-slate-950 dark:to-indigo-950/30 sm:py-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <SectionHead
            pill="Side by side"
            title="Feature Comparison"
            lede="Everything a spreadsheet can't do for compliance — in one focused workspace."
          />
          <div className="mt-12 overflow-hidden rounded-[1.75rem] border border-slate-100 bg-white shadow-soft-lg dark:border-white/10 dark:bg-slate-900">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px]">
                <thead>
                  <tr className="bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 text-white">
                    <th className="px-6 py-5 text-left text-sm font-bold">Feature</th>
                    <th className="px-6 py-5 text-left text-sm font-bold">Spreadsheets</th>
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
                          <span className="text-sm text-slate-500 dark:text-slate-400">{row.spreadsheets}</span>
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
            pill="The problem"
            title="5 Problems with Tracking Certifications in Spreadsheets"
            lede="Spreadsheets create a false sense of organization. These are the issues companies discover after a close call or a failed audit."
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
        title="Ditch the Spreadsheet. Track Certifications the Right Way."
        copy="CertTracker sets up in under 10 minutes and starts sending reminders immediately. No formulas, no version conflicts, no missed expirations."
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

import type { Metadata } from 'next'
import { Navbar } from '@/components/marketing/navbar'
import { Footer } from '@/components/marketing/footer'
import { PageHero, PageCTA, SectionHead, SoftCard } from '@/components/marketing/soft'
import { CheckCircle, XCircle, StickyNote, CalendarDays, Mail, Presentation } from 'lucide-react'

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
    icon: StickyNote,
    tint: 'bg-amber-100 text-amber-600 dark:bg-amber-500/15 dark:text-amber-400',
  },
  {
    name: 'Calendar Reminders',
    problem:
      'Someone has to create every reminder manually. When employees join, leave, or renew, every calendar entry needs updating. Entries get dismissed and forgotten.',
    icon: CalendarDays,
    tint: 'bg-blue-100 text-blue-600 dark:bg-blue-500/15 dark:text-blue-400',
  },
  {
    name: 'Email Chains',
    problem:
      'Renewal confirmations buried in inboxes. No way to see overall status. Information is lost when employees leave or change email addresses.',
    icon: Mail,
    tint: 'bg-violet-100 text-violet-600 dark:bg-violet-500/15 dark:text-violet-400',
  },
  {
    name: 'Whiteboard Tracking',
    problem:
      'Only useful if everyone is in the same building. Data can’t be backed up, searched, or shared with remote team members or auditors.',
    icon: Presentation,
    tint: 'bg-emerald-100 text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-400',
  },
]

const numGrads = [
  'from-blue-500 to-indigo-500',
  'from-violet-500 to-purple-500',
  'from-emerald-500 to-teal-500',
  'from-amber-500 to-orange-500',
]

export default function ManualTrackingPage() {
  return (
    <>
      <Navbar />

      <PageHero
        pill="Comparison"
        title="CertTracker vs Manual Certification Tracking"
        lede="Calendar reminders, email threads, sticky notes, whiteboards — these methods feel simple until someone misses a renewal and you're facing a fine. Here's how CertTracker replaces manual tracking with automated compliance."
        secondaryCta={{ label: 'See pricing', href: '/pricing' }}
      />

      {/* Manual Methods Breakdown */}
      <section className="bg-white py-20 dark:bg-slate-950 sm:py-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <SectionHead
            pill="What you're doing now"
            title="Common Manual Tracking Methods and Their Limits"
            lede="Each of these feels manageable — until the day it isn't."
          />
          <div className="mt-12 grid gap-5 md:grid-cols-2">
            {manualMethods.map((method) => (
              <SoftCard key={method.name} className="p-7">
                <span className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl ${method.tint}`}>
                  <method.icon className="h-6 w-6" />
                </span>
                <h3 className="mt-4 text-lg font-extrabold text-slate-900 dark:text-white">{method.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-500 dark:text-slate-400">{method.problem}</p>
              </SoftCard>
            ))}
          </div>
        </div>
      </section>

      {/* Comparison Table */}
      <section className="bg-gradient-to-b from-white to-indigo-50/50 py-20 dark:from-slate-950 dark:to-indigo-950/30 sm:py-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <SectionHead
            pill="Side by side"
            title="Feature Comparison"
            lede="What automation gives you that sticky notes never will."
          />
          <div className="mt-12 overflow-hidden rounded-[1.75rem] border border-slate-100 bg-white shadow-soft-lg dark:border-white/10 dark:bg-slate-900">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px]">
                <thead>
                  <tr className="bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 text-white">
                    <th className="px-6 py-5 text-left text-sm font-bold">Feature</th>
                    <th className="px-6 py-5 text-left text-sm font-bold">Manual Tracking</th>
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
                          <span className="text-sm text-slate-500 dark:text-slate-400">{row.manual}</span>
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
            title="Why Manual Tracking Fails"
            lede="Manual methods work until they don't — and the consequences of failure are fines, shutdowns, and lost contracts."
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
        title="Replace Guesswork with Automated Tracking"
        copy="CertTracker replaces sticky notes, calendar reminders, and email chains with a single dashboard that tracks every certification and sends reminders automatically."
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
                name: 'vs Manual Tracking',
              },
            ],
          }),
        }}
      />
    </>
  )
}

import type { Metadata } from 'next'
import { Navbar } from '@/components/marketing/navbar'
import { Footer } from '@/components/marketing/footer'
import { PageHero, PageCTA, SectionHead, SoftCard } from '@/components/marketing/soft'
import { CheckCircle, XCircle, Archive, BookOpen, FileText } from 'lucide-react'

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
    icon: Archive,
    tint: 'bg-blue-100 text-blue-600 dark:bg-blue-500/15 dark:text-blue-400',
  },
  {
    name: 'Binders',
    problem:
      'Binders work until they’re full, then records split across volumes. Pages fall out, get put back in the wrong order, and updates require reprinting and re-filing.',
    icon: BookOpen,
    tint: 'bg-amber-100 text-amber-600 dark:bg-amber-500/15 dark:text-amber-400',
  },
  {
    name: 'Paper Forms',
    problem:
      'Handwritten forms are hard to read, easy to lose, and impossible to search. Data entry errors are common and there’s no automatic validation.',
    icon: FileText,
    tint: 'bg-emerald-100 text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-400',
  },
]

const numGrads = [
  'from-blue-500 to-indigo-500',
  'from-violet-500 to-purple-500',
  'from-emerald-500 to-teal-500',
  'from-amber-500 to-orange-500',
  'from-rose-500 to-pink-500',
]

export default function PaperRecordsPage() {
  return (
    <>
      <Navbar />

      <PageHero
        pill="Comparison"
        title="CertTracker vs Paper-Based Certification Records"
        lede="Filing cabinets, binders, and paper forms can't send reminders, survive a flood, or produce an audit report in seconds. Here's how CertTracker replaces paper records with secure, searchable digital tracking."
        secondaryCta={{ label: 'See pricing', href: '/pricing' }}
      />

      {/* Paper Methods Breakdown */}
      <section className="bg-white py-20 dark:bg-slate-950 sm:py-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <SectionHead
            pill="What you're doing now"
            title="Paper-Based Methods and Their Limitations"
            lede="Paper feels safe — until the day you can't find what you need."
          />
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {paperMethods.map((method) => (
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
            lede="Everything paper can't do — reminders, search, backups, instant reports."
          />
          <div className="mt-12 overflow-hidden rounded-[1.75rem] border border-slate-100 bg-white shadow-soft-lg dark:border-white/10 dark:bg-slate-900">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px]">
                <thead>
                  <tr className="bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 text-white">
                    <th className="px-6 py-5 text-left text-sm font-bold">Feature</th>
                    <th className="px-6 py-5 text-left text-sm font-bold">Paper Records</th>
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
                          <span className="text-sm text-slate-500 dark:text-slate-400">{row.paper}</span>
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
            pill="The risk"
            title="5 Risks of Paper-Based Certification Tracking"
            lede="Paper records create hidden compliance risks that only surface during an audit — or a disaster."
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
        title="Go Digital Before Your Paper Records Let You Down"
        copy="CertTracker digitizes your certification records, sends automatic reminders, and generates audit-ready reports — no filing cabinets required."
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
                name: 'vs Paper Records',
              },
            ],
          }),
        }}
      />
    </>
  )
}

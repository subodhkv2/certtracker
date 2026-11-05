import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, CheckCircle2, Download, FileSpreadsheet, ShieldCheck } from 'lucide-react'
import { Navbar } from '@/components/marketing/navbar'
import { Footer } from '@/components/marketing/footer'
import { PageHero, PageCTA, SectionHead, SoftCard, Pill } from '@/components/marketing/soft'

const url = 'https://getcerttracker.com/resources/employee-certification-tracker-template'

export const metadata: Metadata = {
  title: 'Free Employee Certification Tracker Template (CSV) | CertTracker',
  description: 'Free CSV template for employee licenses, certifications, expiry dates, renewal owners, and status. No email required. Pairs with free 48-hour import.',
  alternates: { canonical: url },
  openGraph: {
    title: 'Free Employee Certification Tracker Template',
    description: 'Track employee licenses, certifications, training, expiry dates, status, and evidence with a practical no-email CSV download.',
    url,
    type: 'article',
  },
  keywords: ['employee certification tracker template', 'certification tracking spreadsheet', 'employee license tracker Excel', 'certification expiration tracker', 'training and certification matrix'],
}

const fields = [
  ['Employee and role', 'Identify the person, department, role, and work location connected to each requirement.'],
  ['Certification or training', 'Use one row for every license, certification, course, or policy requirement.'],
  ['Issue and expiry dates', 'Record when evidence was issued and when renewal action must be complete.'],
  ['Renewal owner and status', 'Make responsibility visible and label records as current, renewal due, expired, complete, or missing.'],
  ['Evidence link and notes', 'Point to the controlled document and record useful context for the next review.'],
]

const previewRows = [
  ['Jordan Lee', 'First Aid and CPR', 'Current'],
  ['Sam Rivera', 'Forklift Operator', 'Renewal Due'],
  ['Alex Morgan', 'Food Manager', 'Expired'],
]

export default function EmployeeCertificationTrackerTemplatePage() {
  const article = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: 'Free Employee Certification Tracker Template',
    description: 'A downloadable CSV for employee certifications, licenses, training records, renewal dates, ownership, status, and evidence links.',
    datePublished: '2026-09-20',
    dateModified: '2026-09-20',
    mainEntityOfPage: url,
    author: { '@id': 'https://getcerttracker.com/#organization' },
    publisher: { '@id': 'https://getcerttracker.com/#organization' },
  }
  const breadcrumb = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://getcerttracker.com/' },
      { '@type': 'ListItem', position: 2, name: 'Resources', item: 'https://getcerttracker.com/tools' },
      { '@type': 'ListItem', position: 3, name: 'Employee Certification Tracker Template', item: url },
    ],
  }

  return <>
    <Navbar />
    <main id="main-content">
      <PageHero
        pill={<Pill color="emerald"><FileSpreadsheet className="h-3.5 w-3.5" />Free downloadable resource</Pill>}
        title="Employee certification tracker template"
        lede="Organize employee licenses, certifications, training, expiry dates, renewal ownership, status, and evidence with a ready-to-use CSV."
        primaryCta={{ label: <><Download className="h-4 w-4" />Download free CSV</>, href: '/employee-certification-tracker-template.csv' }}
        secondaryCta={{ label: <>See the automated tracker<ArrowRight className="h-4 w-4" /></>, href: '/demo?view=certifications' }}
      />

      {/* CSV preview */}
      <section className="bg-white py-16 dark:bg-slate-950 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <SoftCard hover={false} className="overflow-hidden p-6 sm:p-8 dark:bg-slate-900 dark:border-white/10">
            <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-600 dark:bg-emerald-500/10">
                  <FileSpreadsheet className="h-6 w-6" />
                </div>
                <div>
                  <p className="font-bold text-slate-900 dark:text-white">employee-certification-tracker-template.csv</p>
                  <p className="text-sm text-slate-500 dark:text-slate-400">14 organized columns · 5 fictional examples</p>
                </div>
              </div>
              <a
                href="/employee-certification-tracker-template.csv"
                download
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-emerald-600 to-teal-600 px-6 py-3 text-sm font-bold text-white shadow-soft transition-transform hover:-translate-y-0.5"
              >
                <Download className="h-4 w-4" />Download
              </a>
            </div>
            <p className="mt-4 text-sm text-slate-500 dark:text-slate-400">
              Using this template with a team? See <Link href="/pricing" className="font-bold text-indigo-600 hover:underline dark:text-indigo-400">Plans from $49/mo</Link> for automatic reminders and audit-ready reports.
            </p>
            <div className="mt-6 overflow-hidden rounded-2xl border border-slate-100 text-sm dark:border-white/10">
              <div className="grid grid-cols-[1.1fr_1.2fr_.8fr] bg-slate-50 px-4 py-3 font-bold text-slate-500 dark:bg-slate-800 dark:text-slate-300">
                <span>Employee</span><span>Requirement</span><span>Status</span>
              </div>
              {previewRows.map((row) => (
                <div key={row[0]} className="grid grid-cols-[1.1fr_1.2fr_.8fr] border-t border-slate-100 px-4 py-3.5 dark:border-white/5">
                  <span className="font-semibold text-slate-800 dark:text-slate-100">{row[0]}</span>
                  <span className="text-slate-500 dark:text-slate-400">{row[1]}</span>
                  <span className={row[2] === 'Current' ? 'font-semibold text-emerald-600' : row[2] === 'Expired' ? 'font-semibold text-rose-600' : 'font-semibold text-amber-600'}>{row[2]}</span>
                </div>
              ))}
            </div>
            <p className="mt-5 text-center text-sm text-slate-500 dark:text-slate-400">No signup or email required. Opens in Excel, Google Sheets, and other spreadsheet tools.</p>
          </SoftCard>
        </div>
      </section>

      {/* What it tracks */}
      <section className="bg-slate-50/60 py-20 dark:bg-slate-900/40 sm:py-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <SectionHead
            pill="Inside the template"
            title="What the template tracks"
            lede="The row-based structure works across industries and makes the file easy to filter by employee, location, requirement, expiry date, owner, or status."
          />
          <div className="mt-12 grid gap-5 md:grid-cols-2">
            {fields.map(([title, copy]) => (
              <SoftCard key={title} className="flex gap-4 p-6 dark:bg-slate-900 dark:border-white/10">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-600 dark:bg-emerald-500/10">
                  <CheckCircle2 className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-bold text-slate-900 dark:text-white">{title}</h3>
                  <p className="mt-1.5 text-sm leading-6 text-slate-500 dark:text-slate-400">{copy}</p>
                </div>
              </SoftCard>
            ))}
          </div>
        </div>
      </section>

      {/* How to use + upgrade panel */}
      <section className="bg-white py-20 dark:bg-slate-950 sm:py-24">
        <div className="mx-auto grid max-w-5xl gap-8 px-4 sm:px-6 lg:grid-cols-2">
          <div>
            <SectionHead
              align="left"
              pill="Getting started"
              title="How to use it"
            />
            <ol className="mt-8 space-y-4">
              {['Replace the fictional rows with your active employees.', 'Add one row for each required certification or training item.', 'Confirm renewal rules with the responsible issuer or authority.', 'Review due and expired records on a consistent schedule.', 'Keep document links restricted to authorized team members.'].map((item, index) => (
                <li key={item} className="flex gap-4">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-blue-600 to-violet-600 text-sm font-black text-white shadow-soft">{index + 1}</span>
                  <span className="pt-1 text-slate-600 dark:text-slate-300">{item}</span>
                </li>
              ))}
            </ol>
          </div>
          <div className="mesh-cta relative overflow-hidden rounded-[2rem] p-8 text-white shadow-soft-lg sm:p-10">
            <div className="animate-floaty pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white/15 blur-2xl" />
            <div className="relative">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/15">
                <ShieldCheck className="h-6 w-6" />
              </span>
              <h2 className="mt-5 text-2xl font-extrabold">When a spreadsheet stops being enough</h2>
              <p className="mt-4 leading-7 text-indigo-100">As the team grows, manual reviews, reminders, permissions, file links, and audit exports become harder to maintain. CertTracker automates those workflows while preserving a clear employee-to-requirement view.</p>
              <div className="mt-8 flex flex-col gap-3">
                <Link href="/demo" className="rounded-full bg-white px-5 py-3.5 text-center text-sm font-bold text-indigo-700 shadow-soft transition-transform hover:-translate-y-0.5">Explore interactive demo</Link>
                <Link href="/signup" className="rounded-full border border-white/25 px-5 py-3.5 text-center text-sm font-bold text-white transition-colors hover:bg-white/10">Start free trial</Link>
              </div>
              <p className="mt-4 text-center text-xs font-medium text-indigo-200">14-day free trial · No credit card required</p>
            </div>
          </div>
        </div>
      </section>

      <PageCTA
        title="Ready to put renewals on autopilot?"
        copy="The template gets you organized today. CertTracker keeps you organized every day after — with automatic reminders and audit-ready reports."
        primaryLabel="Start free trial"
      />
    </main>
    <Footer />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(article) }} />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
  </>
}

import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, CheckCircle2, Download, FileSpreadsheet, ShieldCheck } from 'lucide-react'
import { Navbar } from '@/components/marketing/navbar'
import { Footer } from '@/components/marketing/footer'

const url = 'https://getcerttracker.com/resources/employee-certification-tracker-template'

export const metadata: Metadata = {
  title: 'Free Employee Certification Tracker Template (CSV) | CertTracker',
  description: 'Download a free employee certification tracker template for licenses, training, expiry dates, renewal owners, status, and document links. No email required.',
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
      <section className="border-b border-slate-200 bg-gradient-to-b from-emerald-50 to-white py-20 dark:border-white/10 dark:from-emerald-950/20 dark:to-slate-950"><div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-[1fr_.8fr] lg:px-8"><div><nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-sm text-slate-500"><Link href="/">Home</Link><span>/</span><span>Certification tracker template</span></nav><div className="inline-flex items-center gap-2 rounded-full bg-emerald-100 px-3.5 py-1.5 text-sm font-semibold text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300"><FileSpreadsheet className="h-4 w-4" />Free downloadable resource</div><h1 className="mt-6 text-4xl font-bold tracking-tight text-slate-950 dark:text-white sm:text-5xl">Employee certification tracker template</h1><p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600 dark:text-slate-300">Organize employee licenses, certifications, training, expiry dates, renewal ownership, status, and evidence with a ready-to-use CSV.</p><div className="mt-8 flex flex-col gap-3 sm:flex-row"><a href="/employee-certification-tracker-template.csv" download className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-3.5 font-semibold text-white shadow-lg shadow-emerald-600/20 hover:bg-emerald-700"><Download className="h-4 w-4" />Download free CSV</a><Link href="/demo?view=certifications" className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3.5 font-semibold text-slate-700 hover:border-emerald-300 hover:text-emerald-700 dark:border-white/15 dark:bg-white/5 dark:text-white">See the automated tracker<ArrowRight className="h-4 w-4" /></Link></div><p className="mt-4 text-sm text-slate-500">No signup or email required. Opens in Excel, Google Sheets, and other spreadsheet tools.</p></div><div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-2xl shadow-slate-900/10 dark:border-white/10 dark:bg-slate-900"><div className="flex items-center gap-3 border-b border-slate-100 pb-4 dark:border-white/10"><div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10"><FileSpreadsheet className="h-6 w-6" /></div><div><p className="font-semibold">employee-certification-tracker-template.csv</p><p className="text-xs text-slate-500">14 organized columns · 5 fictional examples</p></div></div><div className="mt-4 overflow-hidden rounded-xl border border-slate-200 text-xs dark:border-white/10"><div className="grid grid-cols-[1.1fr_1.2fr_.8fr] bg-slate-100 px-3 py-2 font-semibold text-slate-600 dark:bg-slate-800 dark:text-slate-300"><span>Employee</span><span>Requirement</span><span>Status</span></div>{[['Jordan Lee','First Aid and CPR','Current'],['Sam Rivera','Forklift Operator','Renewal Due'],['Alex Morgan','Food Manager','Expired']].map(row => <div key={row[0]} className="grid grid-cols-[1.1fr_1.2fr_.8fr] border-t border-slate-100 px-3 py-3 dark:border-white/5"><span>{row[0]}</span><span className="text-slate-500">{row[1]}</span><span className={row[2] === 'Current' ? 'text-emerald-600' : row[2] === 'Expired' ? 'text-red-600' : 'text-amber-600'}>{row[2]}</span></div>)}</div></div></div></section>

      <section className="bg-white py-20 dark:bg-slate-950"><div className="mx-auto max-w-5xl px-4 sm:px-6"><h2 className="text-3xl font-bold tracking-tight">What the template tracks</h2><p className="mt-4 max-w-3xl text-lg leading-8 text-slate-600 dark:text-slate-300">The row-based structure works across industries and makes the file easy to filter by employee, location, requirement, expiry date, owner, or status.</p><div className="mt-10 grid gap-4 md:grid-cols-2">{fields.map(([title, copy]) => <div key={title} className="flex gap-4 rounded-2xl border border-slate-200 p-5 dark:border-white/10 dark:bg-slate-900"><CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-500" /><div><h3 className="font-semibold">{title}</h3><p className="mt-1.5 text-sm leading-6 text-slate-500 dark:text-slate-400">{copy}</p></div></div>)}</div></div></section>

      <section className="bg-slate-50 py-20 dark:bg-slate-900/50"><div className="mx-auto max-w-5xl px-4 sm:px-6"><div className="grid gap-10 lg:grid-cols-2"><div><h2 className="text-3xl font-bold tracking-tight">How to use it</h2><ol className="mt-6 space-y-4 text-slate-600 dark:text-slate-300">{['Replace the fictional rows with your active employees.', 'Add one row for each required certification or training item.', 'Confirm renewal rules with the responsible issuer or authority.', 'Review due and expired records on a consistent schedule.', 'Keep document links restricted to authorized team members.'].map((item, index) => <li key={item} className="flex gap-3"><span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-slate-900 text-xs font-bold text-white dark:bg-white dark:text-slate-900">{index + 1}</span><span className="pt-1">{item}</span></li>)}</ol></div><div className="rounded-3xl bg-slate-950 p-8 text-white"><ShieldCheck className="h-7 w-7 text-emerald-400" /><h2 className="mt-5 text-2xl font-bold">When a spreadsheet stops being enough</h2><p className="mt-4 leading-7 text-slate-300">As the team grows, manual reviews, reminders, permissions, file links, and audit exports become harder to maintain. CertTracker automates those workflows while preserving a clear employee-to-requirement view.</p><div className="mt-7 flex flex-col gap-3"><Link href="/demo" className="rounded-xl bg-emerald-600 px-5 py-3 text-center font-semibold hover:bg-emerald-500">Explore interactive demo</Link><Link href="/signup" className="rounded-xl border border-white/15 px-5 py-3 text-center font-semibold hover:bg-white/10">Start free trial</Link></div></div></div></div></section>
    </main>
    <Footer />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(article) }} />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
  </>
}

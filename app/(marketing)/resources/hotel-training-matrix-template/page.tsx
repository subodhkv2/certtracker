import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, CheckCircle2, Download, FileSpreadsheet, Hotel, ShieldCheck } from 'lucide-react'
import { Navbar } from '@/components/marketing/navbar'
import { Footer } from '@/components/marketing/footer'

const url = 'https://getcerttracker.com/resources/hotel-training-matrix-template'

export const metadata: Metadata = {
  title: 'Free Hotel Employee Training Matrix Template | CertTracker',
  description: 'Download a free hotel employee training matrix CSV for certifications, required classes, completion dates, renewals, departments, and locations.',
  alternates: { canonical: url },
  openGraph: {
    title: 'Free Hotel Employee Training Matrix Template',
    description: 'Organize hotel certifications, required training, completion dates, and renewals with a practical CSV template.',
    url,
    type: 'article',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Free Hotel Employee Training Matrix Template',
    description: 'Download a practical CSV for hotel certifications, training, classes, and renewals.',
  },
  keywords: ['hotel training matrix template', 'hotel employee training tracker template', 'hospitality training matrix', 'hotel compliance checklist', 'employee training record template'],
}

const fields = [
  ['Employee and role', 'Connect each requirement to an employee, department, role, and hotel location.'],
  ['Requirement type', 'Separate certifications from internal training, classes, and policy acknowledgements.'],
  ['Assignment and completion', 'Record when learning was assigned and when the employee completed it.'],
  ['Renewal date and status', 'See which records are current, expiring, overdue, assigned, or missing.'],
  ['Evidence and notes', 'Link to supporting documents and capture information needed during a review.'],
]

const hotelRequirements = [
  'Food handler or food manager certification',
  'Alcohol service training where applicable',
  'CPR and first aid for designated employees',
  'Emergency response and evacuation training',
  'Chemical safety for housekeeping and engineering',
  'Guest privacy and data security training',
  'Harassment prevention and policy acknowledgements',
  'Department onboarding and service standards',
]

export default function HotelTrainingMatrixTemplatePage() {
  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: 'Free Hotel Employee Training Matrix Template',
    description: 'A practical hotel training matrix template for employee certifications, learning assignments, completion records, and renewals.',
    datePublished: '2026-09-20',
    dateModified: '2026-09-20',
    mainEntityOfPage: url,
    author: { '@id': 'https://getcerttracker.com/#organization' },
    publisher: { '@id': 'https://getcerttracker.com/#organization' },
  }

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://getcerttracker.com/' },
      { '@type': 'ListItem', position: 2, name: 'Hospitality', item: 'https://getcerttracker.com/hospitality' },
      { '@type': 'ListItem', position: 3, name: 'Hotel Training Matrix Template', item: url },
    ],
  }

  return (
    <>
      <Navbar />
      <main id="main-content">
        <section className="border-b border-slate-200 bg-gradient-to-b from-blue-50 to-white py-20 dark:border-white/10 dark:from-blue-950/30 dark:to-slate-950">
          <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-[1fr_.8fr] lg:px-8">
            <div>
              <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-sm text-slate-500"><Link href="/" className="hover:text-blue-600">Home</Link><span>/</span><Link href="/hospitality" className="hover:text-blue-600">Hospitality</Link><span>/</span><span>Training matrix</span></nav>
              <div className="inline-flex items-center gap-2 rounded-full bg-blue-100 px-3.5 py-1.5 text-sm font-semibold text-blue-700 dark:bg-blue-500/10 dark:text-blue-300"><Hotel className="h-4 w-4" />Free hospitality resource</div>
              <h1 className="mt-6 text-4xl font-bold tracking-tight text-slate-950 dark:text-white sm:text-5xl">Hotel employee training matrix template</h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600 dark:text-slate-300">Download a ready-to-use CSV for tracking hotel employee certifications, required training, classes, completion dates, renewal deadlines, and supporting evidence.</p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a href="/hotel-training-matrix-template.csv" download className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3.5 font-semibold text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-700"><Download className="h-4 w-4" />Download free CSV</a>
                <Link href="/demo?view=matrix" className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3.5 font-semibold text-slate-700 transition hover:border-blue-300 hover:text-blue-700 dark:border-white/15 dark:bg-white/5 dark:text-white">See the automated matrix<ArrowRight className="h-4 w-4" /></Link>
              </div>
              <p className="mt-4 text-sm text-slate-500">No email required. Open in Excel, Google Sheets, or any spreadsheet application.</p>
            </div>

            <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-2xl shadow-slate-900/10 dark:border-white/10 dark:bg-slate-900">
              <div className="flex items-center gap-3 border-b border-slate-100 pb-4 dark:border-white/10"><div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10"><FileSpreadsheet className="h-6 w-6" /></div><div><p className="font-semibold">hotel-training-matrix-template.csv</p><p className="text-xs text-slate-500">13 organized columns · 3 sample rows</p></div></div>
              <div className="mt-4 overflow-hidden rounded-xl border border-slate-200 text-xs dark:border-white/10"><div className="grid grid-cols-[1.2fr_1fr_.8fr] bg-slate-100 px-3 py-2 font-semibold text-slate-600 dark:bg-slate-800 dark:text-slate-300"><span>Employee</span><span>Requirement</span><span>Status</span></div>{[['Banquet Captain', 'Food Manager', 'Current'], ['Front Desk Manager', 'Guest Privacy', 'Current'], ['Room Attendant', 'Chemical Safety', 'Assigned']].map((row) => <div key={row[0]} className="grid grid-cols-[1.2fr_1fr_.8fr] border-t border-slate-100 px-3 py-3 dark:border-white/5"><span>{row[0]}</span><span className="text-slate-500">{row[1]}</span><span className={row[2] === 'Current' ? 'text-emerald-600' : 'text-amber-600'}>{row[2]}</span></div>)}</div>
            </div>
          </div>
        </section>

        <section className="bg-white py-20 dark:bg-slate-950"><div className="mx-auto max-w-5xl px-4 sm:px-6"><h2 className="text-3xl font-bold tracking-tight">What the hotel training matrix includes</h2><p className="mt-4 max-w-3xl text-lg leading-8 text-slate-600 dark:text-slate-300">The template uses one row for every employee requirement. This makes it easier to filter by department, requirement, location, status, or renewal date.</p><div className="mt-10 grid gap-4 md:grid-cols-2">{fields.map(([title, copy]) => <div key={title} className="flex gap-4 rounded-2xl border border-slate-200 p-5 dark:border-white/10 dark:bg-slate-900"><CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-500" /><div><h3 className="font-semibold">{title}</h3><p className="mt-1.5 text-sm leading-6 text-slate-500 dark:text-slate-400">{copy}</p></div></div>)}</div></div></section>

        <section className="bg-slate-50 py-20 dark:bg-slate-900/50"><div className="mx-auto grid max-w-5xl gap-12 px-4 sm:px-6 lg:grid-cols-2"><div><h2 className="text-3xl font-bold tracking-tight">Common hotel requirements to consider</h2><p className="mt-4 leading-7 text-slate-600 dark:text-slate-300">Requirements vary by job, property, company policy, and jurisdiction. Start with the items relevant to your hotel and confirm applicable rules with the responsible authority.</p></div><div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-white/10 dark:bg-slate-900"><ul className="space-y-3">{hotelRequirements.map((item) => <li key={item} className="flex items-start gap-3 text-sm text-slate-700 dark:text-slate-200"><ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-blue-600" />{item}</li>)}</ul></div></div></section>

        <section className="bg-white py-20 dark:bg-slate-950"><div className="mx-auto max-w-5xl px-4 sm:px-6"><div className="rounded-3xl bg-slate-950 px-6 py-12 text-white sm:px-12"><div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center"><div><p className="text-sm font-semibold uppercase tracking-[.18em] text-blue-400">When the spreadsheet becomes difficult to maintain</p><h2 className="mt-3 text-3xl font-bold">Turn the template into an automated compliance matrix</h2><p className="mt-4 max-w-2xl text-slate-300">CertTracker adds reminders, documents, training records, employee histories, filters, and audit exports while keeping the same clear employee-to-requirement structure.</p></div><div className="flex flex-col gap-3"><Link href="/demo?view=matrix" className="rounded-xl bg-blue-600 px-5 py-3 text-center font-semibold hover:bg-blue-500">Explore interactive demo</Link><Link href="/signup" className="rounded-xl border border-white/15 px-5 py-3 text-center font-semibold hover:bg-white/10">Start free trial</Link></div></div></div></div></section>
      </main>
      <Footer />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
    </>
  )
}

import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, CheckCircle2, Download, FileSpreadsheet, Hotel, ShieldCheck } from 'lucide-react'
import { Navbar } from '@/components/marketing/navbar'
import { Footer } from '@/components/marketing/footer'
import { PageHero, PageCTA, SectionHead, SoftCard, Pill } from '@/components/marketing/soft'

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

const previewRows = [
  ['Banquet Captain', 'Food Manager', 'Current'],
  ['Front Desk Manager', 'Guest Privacy', 'Current'],
  ['Room Attendant', 'Chemical Safety', 'Assigned'],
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
        <PageHero
          pill={<Pill color="blue"><Hotel className="h-3.5 w-3.5" />Free hospitality resource</Pill>}
          title="Hotel employee training matrix template"
          lede="Download a ready-to-use CSV for tracking hotel employee certifications, required training, classes, completion dates, renewal deadlines, and supporting evidence."
          primaryCta={{ label: <><Download className="h-4 w-4" />Download free CSV</>, href: '/hotel-training-matrix-template.csv' }}
          secondaryCta={{ label: <>See the automated matrix<ArrowRight className="h-4 w-4" /></>, href: '/demo?view=matrix' }}
        />

        {/* CSV preview */}
        <section className="bg-white py-16 dark:bg-slate-950 sm:py-20">
          <div className="mx-auto max-w-4xl px-4 sm:px-6">
            <SoftCard hover={false} className="overflow-hidden p-6 sm:p-8 dark:bg-slate-900 dark:border-white/10">
              <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-100 text-blue-600 dark:bg-blue-500/10">
                    <FileSpreadsheet className="h-6 w-6" />
                  </div>
                  <div>
                    <p className="font-bold text-slate-900 dark:text-white">hotel-training-matrix-template.csv</p>
                    <p className="text-sm text-slate-500 dark:text-slate-400">13 organized columns · 3 sample rows</p>
                  </div>
                </div>
                <a
                  href="/hotel-training-matrix-template.csv"
                  download
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 px-6 py-3 text-sm font-bold text-white shadow-glow-blue transition-transform hover:-translate-y-0.5"
                >
                  <Download className="h-4 w-4" />Download
                </a>
              </div>
              <div className="mt-6 overflow-hidden rounded-2xl border border-slate-100 text-sm dark:border-white/10">
                <div className="grid grid-cols-[1.2fr_1fr_.8fr] bg-slate-50 px-4 py-3 font-bold text-slate-500 dark:bg-slate-800 dark:text-slate-300">
                  <span>Employee</span><span>Requirement</span><span>Status</span>
                </div>
                {previewRows.map((row) => (
                  <div key={row[0]} className="grid grid-cols-[1.2fr_1fr_.8fr] border-t border-slate-100 px-4 py-3.5 dark:border-white/5">
                    <span className="font-semibold text-slate-800 dark:text-slate-100">{row[0]}</span>
                    <span className="text-slate-500 dark:text-slate-400">{row[1]}</span>
                    <span className={row[2] === 'Current' ? 'font-semibold text-emerald-600' : 'font-semibold text-amber-600'}>{row[2]}</span>
                  </div>
                ))}
              </div>
              <p className="mt-5 text-center text-sm text-slate-500 dark:text-slate-400">No email required. Open in Excel, Google Sheets, or any spreadsheet application.</p>
            </SoftCard>
          </div>
        </section>

        {/* What it includes */}
        <section className="bg-slate-50/60 py-20 dark:bg-slate-900/40 sm:py-24">
          <div className="mx-auto max-w-5xl px-4 sm:px-6">
            <SectionHead
              pill="Inside the template"
              title="What the hotel training matrix includes"
              lede="The template uses one row for every employee requirement. This makes it easier to filter by department, requirement, location, status, or renewal date."
            />
            <div className="mt-12 grid gap-5 md:grid-cols-2">
              {fields.map(([title, copy]) => (
                <SoftCard key={title} className="flex gap-4 p-6 dark:bg-slate-900 dark:border-white/10">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-blue-100 text-blue-600 dark:bg-blue-500/10">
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

        {/* Common requirements */}
        <section className="bg-white py-20 dark:bg-slate-950 sm:py-24">
          <div className="mx-auto grid max-w-5xl items-start gap-10 px-4 sm:px-6 lg:grid-cols-2">
            <div>
              <SectionHead
                align="left"
                pill="Hospitality checklist"
                title="Common hotel requirements to consider"
                lede="Requirements vary by job, property, company policy, and jurisdiction. Start with the items relevant to your hotel and confirm applicable rules with the responsible authority."
              />
              <Link href="/hospitality" className="mt-6 inline-flex items-center gap-1.5 text-sm font-bold text-blue-700 hover:underline dark:text-blue-400">
                Explore the hospitality solution <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <SoftCard hover={false} className="p-6 dark:bg-slate-900 dark:border-white/10 sm:p-7">
              <ul className="space-y-3.5">
                {hotelRequirements.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm font-medium text-slate-700 dark:text-slate-200">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-xl bg-blue-100 text-blue-600 dark:bg-blue-500/10">
                      <ShieldCheck className="h-4 w-4" />
                    </span>
                    <span className="pt-1">{item}</span>
                  </li>
                ))}
              </ul>
            </SoftCard>
          </div>
        </section>

        {/* Upgrade panel */}
        <section className="bg-slate-50/60 py-20 dark:bg-slate-900/40 sm:py-24">
          <div className="mx-auto max-w-5xl px-4 sm:px-6">
            <div className="mesh-cta relative overflow-hidden rounded-[2rem] p-8 text-white shadow-soft-lg sm:p-12">
              <div className="animate-floaty pointer-events-none absolute -left-10 top-10 h-40 w-40 rounded-full bg-white/15 blur-2xl" />
              <div className="relative grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
                <div>
                  <Pill color="blue" className="border-white/20 bg-white/10 text-indigo-100">When the spreadsheet becomes difficult to maintain</Pill>
                  <h2 className="mt-4 text-3xl font-extrabold tracking-tight">Turn the template into an automated compliance matrix</h2>
                  <p className="mt-4 max-w-2xl leading-7 text-indigo-100">CertTracker adds reminders, documents, training records, employee histories, filters, and audit exports while keeping the same clear employee-to-requirement structure.</p>
                </div>
                <div className="flex flex-col gap-3">
                  <Link href="/demo?view=matrix" className="rounded-full bg-white px-6 py-3.5 text-center text-sm font-bold text-indigo-700 shadow-soft transition-transform hover:-translate-y-0.5">Explore interactive demo</Link>
                  <Link href="/signup" className="rounded-full border border-white/25 px-6 py-3.5 text-center text-sm font-bold text-white transition-colors hover:bg-white/10">Start free trial</Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        <PageCTA
          title="Ready for a matrix that updates itself?"
          copy="Start from the free template, then let CertTracker handle reminders, evidence, and audit exports automatically."
          primaryLabel="Start free trial"
        />
      </main>
      <Footer />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
    </>
  )
}

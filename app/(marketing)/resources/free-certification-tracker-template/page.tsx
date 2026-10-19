import type { Metadata } from 'next'
import Link from 'next/link'
import { CheckCircle2, Download, FileSpreadsheet, ShieldCheck, BellRing, FileCheck, ArrowRight } from 'lucide-react'
import { Navbar } from '@/components/marketing/navbar'
import { Footer } from '@/components/marketing/footer'
import { PageHero, PageCTA, SectionHead, SoftCard, Pill } from '@/components/marketing/soft'
import { FaqSection, FaqJsonLd } from '@/components/marketing/faq-section'
import { LeadForm } from './lead-form'

const url = 'https://getcerttracker.com/resources/free-certification-tracker-template'

export const metadata: Metadata = {
  title: 'Free Employee Certification Tracker Excel Template (2026)',
  description: 'Download a free employee certification tracker Excel template with auto-calculating expiry status, days remaining, and reminders. Track licenses, training, and renewals in minutes.',
  alternates: { canonical: url },
  openGraph: {
    title: 'Free Employee Certification Tracker Excel Template (2026)',
    description: 'A free XLSX template with auto-calculating expiry status and days-remaining formulas. Organize every employee certification in one spreadsheet.',
    url,
    type: 'article',
  },
  keywords: ['free certification tracker template', 'employee certification tracker excel', 'certification tracking spreadsheet', 'free excel template download', 'license expiry tracker spreadsheet'],
}

const faqs = [
  {
    q: 'What is included in the free certification tracker template?',
    a: 'A ready-to-use Excel (.xlsx) workbook with columns for employee name, department, certification type, issue date, expiry date, status, days remaining, reminder lead time, owner, and notes. It ships with 5 fictional sample rows, auto-calculating Status and Days Remaining formulas, and red/amber/green conditional formatting so expired and upcoming renewals stand out.',
  },
  {
    q: 'How does the automatic status calculation work?',
    a: 'The Status column uses a formula that compares each expiry date against today: dates in the past show "Expired", dates within your reminder lead time show "Expiring Soon", and everything else shows "Current". The Days Remaining column is a simple expiry-minus-today formula. Copy both formulas down as you add rows.',
  },
  {
    q: 'Do I need to create an account or pay to download it?',
    a: 'No account and no payment. You only enter your name, work email, and company so we can send you the download link and occasional practical compliance tips. Unsubscribe anytime.',
  },
  {
    q: 'Will it open in Google Sheets or older Excel versions?',
    a: 'Yes. The file is a standard .xlsx workbook that opens in Microsoft Excel (2007 and later), Google Sheets, LibreOffice Calc, and Apple Numbers. Formulas and conditional formatting carry over in all of them.',
  },
  {
    q: 'When should I switch from a spreadsheet to CertTracker?',
    a: 'Spreadsheets work well up to roughly 20-30 employees. Beyond that, manual date checks, reminder emails, document links, and audit exports become error-prone. CertTracker automates reminders (email and SMS), generates one-click audit reports, lets employees upload their own documents, and scans certificates with AI — while keeping the same employee-to-requirement view you already know.',
  },
]

const columns = [
  ['Employee & department', 'Who holds the certification and which team they belong to.'],
  ['Certification type', 'One row per license, certificate, course, or training requirement.'],
  ['Issue & expiry dates', 'When it was issued and when renewal must be complete.'],
  ['Auto status & days remaining', 'Formulas flag Expired, Expiring Soon, or Current automatically.'],
  ['Reminder lead time', 'Set per-row how many days ahead the "Expiring Soon" warning appears.'],
  ['Owner & notes', 'Who is responsible for the renewal and any useful context.'],
]

const previewRows = [
  ['Jordan Lee', 'First Aid / CPR', '2027-03-15', 'Current'],
  ['Sam Rivera', 'Forklift Operator', '2027-06-01', 'Current'],
  ['Alex Morgan', 'Food Handler Card', '2026-01-10', 'Expiring Soon'],
]

export default function FreeCertificationTrackerTemplatePage() {
  const breadcrumb = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://getcerttracker.com/' },
      { '@type': 'ListItem', position: 2, name: 'Resources', item: 'https://getcerttracker.com/tools' },
      { '@type': 'ListItem', position: 3, name: 'Free Certification Tracker Excel Template', item: url },
    ],
  }

  return <>
    <Navbar />
    <main id="main-content">
      <PageHero
        pill={<Pill color="emerald"><FileSpreadsheet className="h-3.5 w-3.5" />Free Excel download</Pill>}
        title="Free employee certification tracker Excel template"
        lede="Stop wondering which certifications expire next. Download a ready-to-use spreadsheet with auto-calculating expiry status, days remaining, and color-coded warnings."
        primaryCta={{ label: <><Download className="h-4 w-4" />Get the free template</>, href: '#download' }}
        secondaryCta={{ label: <>See the automated tracker<ArrowRight className="h-4 w-4" /></>, href: '/demo?view=certifications' }}
      />

      {/* Download + preview */}
      <section id="download" className="scroll-mt-24 bg-white py-16 dark:bg-slate-950 sm:py-20">
        <div className="mx-auto grid max-w-5xl gap-8 px-4 sm:px-6 lg:grid-cols-2 lg:items-start">
          <LeadForm />
          <div>
            <SoftCard hover={false} className="overflow-hidden p-6 dark:bg-slate-900 dark:border-white/10">
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-600 dark:bg-emerald-500/10">
                  <FileSpreadsheet className="h-6 w-6" />
                </div>
                <div>
                  <p className="font-bold text-slate-900 dark:text-white">certification-tracker-template.xlsx</p>
                  <p className="text-sm text-slate-500 dark:text-slate-400">10 columns · 5 sample rows · auto formulas</p>
                </div>
              </div>
              <div className="mt-6 overflow-hidden rounded-2xl border border-slate-100 text-sm dark:border-white/10">
                <div className="grid grid-cols-[1fr_1.1fr_.7fr_.6fr] bg-slate-50 px-4 py-3 font-bold text-slate-500 dark:bg-slate-800 dark:text-slate-300">
                  <span>Employee</span><span>Certification</span><span>Expiry</span><span>Status</span>
                </div>
                {previewRows.map((row) => (
                  <div key={row[0]} className="grid grid-cols-[1fr_1.1fr_.7fr_.6fr] border-t border-slate-100 px-4 py-3.5 dark:border-white/5">
                    <span className="font-semibold text-slate-800 dark:text-slate-100">{row[0]}</span>
                    <span className="text-slate-500 dark:text-slate-400">{row[1]}</span>
                    <span className="text-slate-500 dark:text-slate-400">{row[2]}</span>
                    <span className={row[3] === 'Current' ? 'font-semibold text-emerald-600' : 'font-semibold text-amber-600'}>{row[3]}</span>
                  </div>
                ))}
              </div>
              <p className="mt-5 text-center text-sm text-slate-500 dark:text-slate-400">Opens in Excel, Google Sheets, LibreOffice, and Apple Numbers.</p>
            </SoftCard>
          </div>
        </div>
      </section>

      {/* What's inside */}
      <section className="bg-slate-50/60 py-20 dark:bg-slate-900/40 sm:py-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <SectionHead
            pill="Inside the template"
            title="What the spreadsheet tracks"
            lede="Ten practical columns, zero setup. Replace the sample rows and the formulas do the rest."
          />
          <div className="mt-12 grid gap-5 md:grid-cols-2">
            {columns.map(([title, copy]) => (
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

      {/* Upsell: spreadsheet vs automated */}
      <section className="bg-white py-20 dark:bg-slate-950 sm:py-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <SectionHead
            pill="Beyond the spreadsheet"
            title="Tired of manual spreadsheets?"
            lede="The template gets you organized today. Here's what changes when tracking runs itself."
          />
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {[
              { icon: BellRing, title: 'Automatic reminders', copy: 'Email and SMS alerts at 90, 60, 30, 7, and 1 day before expiry. Nobody has to remember to check dates.' },
              { icon: FileCheck, title: 'One-click audit reports', copy: 'Generate a complete compliance register in seconds — no more assembling evidence the night before an inspection.' },
              { icon: ShieldCheck, title: 'Employees update themselves', copy: 'A self-upload portal plus AI cert scanning means records stay current without you chasing paperwork.' },
            ].map(({ icon: Icon, title, copy }) => (
              <SoftCard key={title} className="p-6 dark:bg-slate-900 dark:border-white/10">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-indigo-100 text-indigo-600 dark:bg-indigo-500/15 dark:text-indigo-300">
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="mt-4 font-bold text-slate-900 dark:text-white">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-500 dark:text-slate-400">{copy}</p>
              </SoftCard>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link href="/demo" className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-blue-600 to-violet-600 px-8 py-4 text-base font-extrabold text-white shadow-soft-lg transition-transform hover:-translate-y-0.5">
              See CertTracker in action <ArrowRight className="h-4 w-4" />
            </Link>
            <p className="mt-3 text-sm text-slate-500 dark:text-slate-400">14-day free trial · No credit card required</p>
          </div>
        </div>
      </section>

      <FaqSection faqs={faqs} lede="Everything about the free template, answered." />
      <FaqJsonLd faqs={faqs} />

      <PageCTA
        title="Ready to put renewals on autopilot?"
        copy="The template organizes you today. CertTracker keeps you organized every day after."
        primaryLabel="Start free trial"
      />
    </main>
    <Footer />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
  </>
}

import type { Metadata } from 'next'
import Link from 'next/link'
import { Navbar } from '@/components/marketing/navbar'
import { Footer } from '@/components/marketing/footer'
import { Button } from '@/components/ui/button'
import { ArrowRight, BellRing, BookOpenCheck, CheckCircle2, ClipboardCheck, FileDown, FileText, ShieldCheck, Upload, Users } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Why CertTracker | Certification & Training Management',
  description: 'See how CertTracker brings employee certifications, required training, classes, reminders, documents, and compliance records into one focused workspace.',
  alternates: { canonical: 'https://getcerttracker.com/why-certtracker' },
  openGraph: {
    title: 'Why CertTracker — One Clear View of Qualifications and Training',
    description: 'Evaluate CertTracker with concrete capabilities, transparent pricing, an interactive demo, and published security practices.',
    url: 'https://getcerttracker.com/why-certtracker',
  },
}

const capabilities = [
  { icon: BellRing, title: 'Renewal visibility', description: 'See active, expiring, and expired records and schedule email reminders at defined intervals.' },
  { icon: BookOpenCheck, title: 'Training operations', description: 'Create courses and classes, assign employees, record completion, and view training status with certification data.' },
  { icon: ClipboardCheck, title: 'Compliance matrix', description: 'Compare requirements with employee records so gaps are visible by role, department, or location.' },
  { icon: Upload, title: 'Document collection', description: 'Keep supporting files with each record and use a secure self-upload flow on eligible plans.' },
  { icon: FileText, title: 'Reviewable history', description: 'Use activity history and record details to understand what changed and keep evidence organized.' },
  { icon: FileDown, title: 'Portable reporting', description: 'Generate PDF reports and, on eligible plans, export CSV data for review or work in other systems.' },
]

const checks = [
  ['Can it represent your requirements?', 'Create custom certification and training types rather than relying only on a fixed catalog.'],
  ['Can managers see gaps quickly?', 'Dashboard status, reports, and the compliance matrix make missing or expiring requirements visible.'],
  ['Can it support day-to-day training?', 'Courses, scheduled classes, assignments, and completion records sit beside certifications.'],
  ['Can your data leave the platform?', 'Reports and exports support operational review and reduce dependence on one interface.'],
  ['Are security practices explained?', 'The Security & Trust Center documents current controls, subprocessors, and product limitations.'],
  ['Can you evaluate it before paying?', 'Use the interactive demo and the 14-day Starter trial without entering a credit card.'],
]

export default function WhyCertTrackerPage() {
  return (
    <>
      <Navbar />
      <main>
        <section className="relative overflow-hidden bg-gradient-to-br from-slate-950 via-blue-950 to-slate-950 py-20 text-white sm:py-28">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(59,130,246,0.22),transparent_38%)]" />
          <div className="relative mx-auto max-w-5xl px-4 text-center sm:px-6">
            <div className="mx-auto mb-6 inline-flex items-center gap-2 rounded-full border border-blue-400/30 bg-blue-400/10 px-4 py-2 text-sm font-medium text-blue-100">
              <ShieldCheck className="h-4 w-4" /> A focused system for qualification records
            </div>
            <h1 className="text-4xl font-extrabold tracking-tight sm:text-6xl">Know who is qualified, trained, and ready.</h1>
            <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-slate-300 sm:text-xl">CertTracker gives operational teams one place to manage certifications, required training, classes, renewals, documents, and compliance evidence.</p>
            <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
              <Link href="/demo"><Button size="lg" className="h-12 bg-blue-600 px-7 hover:bg-blue-500">Explore the demo <ArrowRight className="ml-2 h-4 w-4" /></Button></Link>
              <Link href="/pricing"><Button size="lg" variant="outline" className="h-12 border-white/25 bg-white/5 px-7 text-white hover:bg-white/10 hover:text-white">View plans and limits</Button></Link>
            </div>
            <p className="mt-4 text-sm text-slate-400">Interactive sample data · No booking required · No credit card for the Starter trial</p>
          </div>
        </section>

        <section className="bg-white py-20 dark:bg-slate-900">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-3xl text-center">
              <p className="text-sm font-semibold uppercase tracking-widest text-blue-600">The working system</p>
              <h2 className="mt-3 text-3xl font-bold text-slate-950 dark:text-white sm:text-4xl">From requirement to proof</h2>
              <p className="mt-4 text-lg text-slate-600 dark:text-slate-300">The product connects the records managers maintain every week, so they can act before a renewal or training requirement becomes urgent.</p>
            </div>
            <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {capabilities.map((item) => (
                <article key={item.title} className="rounded-2xl border border-slate-200 bg-slate-50/70 p-6 dark:border-white/10 dark:bg-slate-800/50">
                  <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-blue-100 text-blue-700 dark:bg-blue-500/10 dark:text-blue-300"><item.icon className="h-5 w-5" /></div>
                  <h3 className="text-lg font-semibold text-slate-950 dark:text-white">{item.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">{item.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="border-y border-slate-200 bg-slate-50 py-20 dark:border-white/10 dark:bg-slate-950">
          <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[0.8fr_1.2fr] lg:px-8">
            <div>
              <p className="text-sm font-semibold uppercase tracking-widest text-blue-600">A practical evaluation</p>
              <h2 className="mt-3 text-3xl font-bold text-slate-950 dark:text-white">Six questions to ask before choosing a tracker</h2>
              <p className="mt-5 leading-7 text-slate-600 dark:text-slate-300">Use the same questions for CertTracker and every alternative. A clear buying process is more useful than vague comparison claims.</p>
              <Link href="/resources/certification-tracking-software-buyers-guide" className="mt-6 inline-flex items-center font-semibold text-blue-600 hover:underline dark:text-blue-400">Read the complete buyer&apos;s guide <ArrowRight className="ml-2 h-4 w-4" /></Link>
            </div>
            <div className="grid gap-4">
              {checks.map(([question, answer]) => (
                <div key={question} className="flex gap-4 rounded-xl border border-slate-200 bg-white p-5 dark:border-white/10 dark:bg-slate-900">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                  <div><h3 className="font-semibold text-slate-950 dark:text-white">{question}</h3><p className="mt-1 text-sm leading-6 text-slate-600 dark:text-slate-300">{answer}</p></div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-white py-20 dark:bg-slate-900">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="grid overflow-hidden rounded-3xl border border-slate-200 bg-slate-950 text-white shadow-xl dark:border-white/10 lg:grid-cols-2">
              <div className="p-8 sm:p-12">
                <Users className="h-8 w-8 text-blue-400" />
                <h2 className="mt-5 text-3xl font-bold">Built for the person responsible for the records</h2>
                <p className="mt-4 leading-7 text-slate-300">CertTracker is designed for operations, HR, safety, training, and compliance managers who need a current answer without assembling it from email, folders, and spreadsheets.</p>
              </div>
              <div className="border-t border-white/10 bg-white/5 p-8 sm:p-12 lg:border-l lg:border-t-0">
                <h2 className="text-2xl font-bold">Verify before you decide</h2>
                <ul className="mt-6 space-y-4 text-sm text-slate-300">
                  <li><Link href="/demo" className="font-semibold text-white hover:text-blue-300">Open the interactive demo</Link> and inspect the main workflows.</li>
                  <li><Link href="/security" className="font-semibold text-white hover:text-blue-300">Read the Security &amp; Trust Center</Link> for controls and limitations.</li>
                  <li><Link href="/pricing" className="font-semibold text-white hover:text-blue-300">Compare plan limits</Link> before starting a trial.</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-blue-600 py-20 text-center text-white">
          <div className="mx-auto max-w-3xl px-4">
            <h2 className="text-3xl font-bold sm:text-4xl">See whether it fits your process</h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-blue-100">Explore the product with sample data, or start a 14-day Starter trial and test it with your own workflow.</p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <Link href="/demo"><Button size="lg" variant="secondary" className="h-12 px-7">Explore the demo</Button></Link>
              <Link href="/signup"><Button size="lg" className="h-12 border border-white/25 bg-blue-700 px-7 hover:bg-blue-800">Start free trial <ArrowRight className="ml-2 h-4 w-4" /></Button></Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'WebPage', name: 'Why CertTracker', description: 'How CertTracker helps teams manage employee certifications, training, classes, reminders, and compliance records.', url: 'https://getcerttracker.com/why-certtracker', isPartOf: { '@type': 'WebSite', name: 'CertTracker', url: 'https://getcerttracker.com' } }) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: 'https://getcerttracker.com' }, { '@type': 'ListItem', position: 2, name: 'Why CertTracker', item: 'https://getcerttracker.com/why-certtracker' }] }) }} />
    </>
  )
}

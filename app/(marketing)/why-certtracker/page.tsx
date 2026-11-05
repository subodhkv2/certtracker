import type { Metadata } from 'next'
import Link from 'next/link'
import { Navbar } from '@/components/marketing/navbar'
import { Footer } from '@/components/marketing/footer'
import { PageHero, PageCTA, SectionHead, SoftCard, Pill } from '@/components/marketing/soft'
import { ArrowRight, BellRing, BookOpenCheck, CheckCircle2, ClipboardCheck, FileDown, FileText, ShieldCheck, Upload, Users } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Why CertTracker? Certification Tracking From $49/mo',
  description: 'Why teams pick CertTracker: employee certifications, training, reminders, and audit-ready records in one workspace. Free 48-hour import. 14-day free trial.',
  alternates: { canonical: 'https://getcerttracker.com/why-certtracker' },
  openGraph: {
    title: 'Why CertTracker — One Clear View of Qualifications and Training',
    description: 'Evaluate CertTracker with concrete capabilities, transparent pricing, an interactive demo, and published security practices.',
    url: 'https://getcerttracker.com/why-certtracker',
  },
}

const capabilities = [
  { icon: BellRing, tint: 'bg-amber-100 text-amber-600 dark:bg-amber-500/15 dark:text-amber-400', title: 'Renewal visibility', description: 'See active, expiring, and expired records and schedule email reminders at defined intervals.' },
  { icon: BookOpenCheck, tint: 'bg-emerald-100 text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-400', title: 'Training operations', description: 'Create courses and classes, assign employees, record completion, and view training status with certification data.' },
  { icon: ClipboardCheck, tint: 'bg-blue-100 text-blue-600 dark:bg-blue-500/15 dark:text-blue-400', title: 'Compliance matrix', description: 'Compare requirements with employee records so gaps are visible by role, department, or location.' },
  { icon: Upload, tint: 'bg-violet-100 text-violet-600 dark:bg-violet-500/15 dark:text-violet-400', title: 'Document collection', description: 'Keep supporting files with each record and use a secure self-upload flow on eligible plans.' },
  { icon: FileText, tint: 'bg-sky-100 text-sky-600 dark:bg-sky-500/15 dark:text-sky-400', title: 'Reviewable history', description: 'Use activity history and record details to understand what changed and keep evidence organized.' },
  { icon: FileDown, tint: 'bg-rose-100 text-rose-600 dark:bg-rose-500/15 dark:text-rose-400', title: 'Portable reporting', description: 'Generate PDF reports and, on eligible plans, export CSV data for review or work in other systems.' },
]

const checks = [
  ['Can it represent your requirements?', 'Create custom certification and training types rather than relying only on a fixed catalog.'],
  ['Can managers see gaps quickly?', 'Dashboard status, reports, and the compliance matrix make missing or expiring requirements visible.'],
  ['Can it support day-to-day training?', 'Courses, scheduled classes, assignments, and completion records sit beside certifications.'],
  ['Can your data leave the platform?', 'Reports and exports support operational review and reduce dependence on one interface.'],
  ['Are security practices explained?', 'The Security & Trust Center documents current controls, subprocessors, and product limitations.'],
  ['Can you evaluate it before paying?', 'Use the interactive demo and the 14-day free trial without entering a credit card.'],
]

export default function WhyCertTrackerPage() {
  return (
    <>
      <Navbar />
      <main>
        <PageHero
          pill={<Pill><ShieldCheck className="h-3.5 w-3.5" />A focused system for qualification records</Pill>}
          title="Know who is qualified, trained, and ready."
          lede="CertTracker gives operational teams one place to manage certifications, required training, classes, renewals, documents, and compliance evidence."
          primaryCta={{ label: <>Explore the demo <ArrowRight className="h-4 w-4" /></>, href: '/demo' }}
          secondaryCta={{ label: 'View plans and limits', href: '/pricing' }}
        >
          <p className="mt-4 text-sm font-medium text-slate-400 dark:text-slate-500">Interactive sample data · No booking required · No credit card for the free trial</p>
        </PageHero>

        <section className="bg-white py-20 sm:py-28 dark:bg-slate-950">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionHead
              pill="The working system"
              title="From requirement to proof"
              lede="The product connects the records managers maintain every week, so they can act before a renewal or training requirement becomes urgent."
            />
            <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {capabilities.map((item) => (
                <SoftCard key={item.title} className="p-7">
                  <span className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl ${item.tint}`}><item.icon className="h-6 w-6" /></span>
                  <h3 className="mt-5 text-lg font-extrabold text-slate-900 dark:text-white">{item.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-500 dark:text-slate-400">{item.description}</p>
                </SoftCard>
              ))}
            </div>
          </div>
        </section>

        <section className="border-y border-slate-100 bg-slate-50/70 py-20 sm:py-28 dark:border-white/10 dark:bg-slate-900/40">
          <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[0.8fr_1.2fr] lg:px-8">
            <div className="lg:sticky lg:top-28 lg:self-start">
              <SectionHead
                align="left"
                pill="A practical evaluation"
                title="Six questions to ask before choosing a tracker"
                lede="Use the same questions for CertTracker and every alternative. A clear buying process is more useful than vague comparison claims."
              />
              <Link href="/resources/certification-tracking-software-buyers-guide" className="mt-6 inline-flex items-center gap-2 font-bold text-indigo-600 hover:text-indigo-700 dark:text-indigo-400 dark:hover:text-indigo-300">Read the complete buyer&apos;s guide <ArrowRight className="h-4 w-4" /></Link>
            </div>
            <div className="grid gap-4">
              {checks.map(([question, answer]) => (
                <SoftCard key={question} hover={false} className="flex gap-4 p-6">
                  <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-emerald-500" />
                  <div><h3 className="font-bold text-slate-900 dark:text-white">{question}</h3><p className="mt-1 text-sm leading-6 text-slate-500 dark:text-slate-400">{answer}</p></div>
                </SoftCard>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-white py-20 sm:py-28 dark:bg-slate-950">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="mesh-cta relative grid overflow-hidden rounded-[2.5rem] shadow-soft-lg lg:grid-cols-2">
              <div className="relative p-8 sm:p-12">
                <Users className="h-9 w-9 text-indigo-200" />
                <h2 className="mt-5 text-3xl font-extrabold tracking-tight text-white">Built for the person responsible for the records</h2>
                <p className="mt-4 leading-7 text-indigo-100">CertTracker is designed for operations, HR, safety, training, and compliance managers who need a current answer without assembling it from email, folders, and spreadsheets.</p>
              </div>
              <div className="relative border-t border-white/15 bg-white/10 p-8 backdrop-blur-sm sm:p-12 lg:border-l lg:border-t-0">
                <h2 className="text-2xl font-extrabold text-white">Verify before you decide</h2>
                <ul className="mt-6 space-y-4 text-[15px] text-indigo-100">
                  <li><Link href="/demo" className="font-bold text-white hover:underline">Open the interactive demo</Link> and inspect the main workflows.</li>
                  <li><Link href="/security" className="font-bold text-white hover:underline">Read the Security &amp; Trust Center</Link> for controls and limitations.</li>
                  <li><Link href="/pricing" className="font-bold text-white hover:underline">Compare plan limits</Link> before starting a trial.</li>
                  <li><Link href="/compare/expiration-reminder" className="font-bold text-white hover:underline">CertTracker vs Expiration Reminder</Link> — see how we compare on features and setup.</li>
                  <li><Link href="/resources/employee-certification-tracker-template" className="font-bold text-white hover:underline">free employee certification tracker template</Link> — try the free CSV before you buy.</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        <PageCTA
          title="See whether it fits your process"
          copy="Explore the product with sample data, or start a 14-day free trial and test it with your own workflow."
        />
      </main>
      <Footer />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'WebPage', name: 'Why CertTracker', description: 'How CertTracker helps teams manage employee certifications, training, classes, reminders, and compliance records.', url: 'https://getcerttracker.com/why-certtracker', isPartOf: { '@type': 'WebSite', name: 'CertTracker', url: 'https://getcerttracker.com' } }) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: 'https://getcerttracker.com' }, { '@type': 'ListItem', position: 2, name: 'Why CertTracker', item: 'https://getcerttracker.com/why-certtracker' }] }) }} />
    </>
  )
}

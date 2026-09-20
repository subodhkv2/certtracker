import type { Metadata } from 'next'
import Link from 'next/link'
import { Navbar } from '@/components/marketing/navbar'
import { Footer } from '@/components/marketing/footer'
import { Button } from '@/components/ui/button'
import { ArrowRight, CheckCircle2, ClipboardList, Download, Search, ShieldCheck } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Certification Tracking Software Buyer’s Guide (2026)',
  description: 'A practical checklist for evaluating employee certification and training tracking software: requirements, reminders, reporting, security, implementation, pricing, and data portability.',
  alternates: { canonical: 'https://getcerttracker.com/resources/certification-tracking-software-buyers-guide' },
  openGraph: {
    title: 'Certification Tracking Software Buyer’s Guide',
    description: 'Use this vendor-neutral checklist to evaluate certification and training management software for your team.',
    url: 'https://getcerttracker.com/resources/certification-tracking-software-buyers-guide',
  },
}

const scorecard = [
  ['Requirements', 'Custom certification and training types, role or location rules, recurring requirements'],
  ['Renewals', 'Configurable reminders, escalation, overdue visibility, responsible owner'],
  ['Training', 'Courses, classes, assignments, attendance or completion, renewal rules'],
  ['Evidence', 'Documents, notes, issue and expiry dates, history, verification workflow'],
  ['Reporting', 'Current status, missing items, upcoming expiries, PDF and CSV exports'],
  ['Access', 'Roles, permissions, employee upload options, multi-location visibility'],
  ['Security', 'Authentication, encryption, backups, subprocessors, incident contact'],
  ['Portability', 'Export process, cancellation behavior, retention and deletion terms'],
  ['Commercials', 'Employee limits, storage limits, messaging costs, support and renewal price'],
]

const workflow = [
  { step: '01', title: 'Write down the decision you need to make', body: 'Examples: who cannot be scheduled next week, which licenses expire this quarter, or whether every person in a role completed required training.' },
  { step: '02', title: 'Test with representative records', body: 'Use a few employees, multiple locations, a recurring certification, a class, and a missing requirement. Clean sample data can hide workflow gaps.' },
  { step: '03', title: 'Run the renewal workflow', body: 'Check how early reminders are sent, who receives them, what happens when a record stays overdue, and how a replacement document is collected.' },
  { step: '04', title: 'Produce evidence', body: 'Generate the report you would give a manager, customer, or auditor. Confirm that status and supporting records can be understood without a product expert.' },
  { step: '05', title: 'Test your exit path', body: 'Ask how to export data and documents, how cancellation works, and when retained data is deleted. Record the answer before purchase.' },
]

export default function BuyersGuidePage() {
  return (
    <>
      <Navbar />
      <main className="bg-white dark:bg-slate-900">
        <section className="relative overflow-hidden border-b border-slate-200 bg-slate-50 py-20 dark:border-white/10 dark:bg-slate-950 sm:py-24">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(59,130,246,0.13),transparent_40%)]" />
          <div className="relative mx-auto max-w-5xl px-4 sm:px-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-3.5 py-1.5 text-sm font-semibold text-blue-700 dark:border-blue-500/20 dark:bg-blue-500/10 dark:text-blue-300"><ClipboardList className="h-4 w-4" /> Independent evaluation checklist</div>
            <h1 className="mt-6 max-w-4xl text-4xl font-extrabold tracking-tight text-slate-950 dark:text-white sm:text-6xl">Certification tracking software buyer&apos;s guide</h1>
            <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-600 dark:text-slate-300">A practical way to evaluate certification and training systems without depending on a polished sales demonstration. Use these questions with every vendor, including CertTracker.</p>
            <div className="mt-8 flex flex-wrap gap-3 text-sm text-slate-500 dark:text-slate-400"><span>Updated September 2026</span><span>•</span><span>10 minute read</span><span>•</span><span>No email required</span></div>
          </div>
        </section>

        <section className="py-16 sm:py-20">
          <div className="mx-auto max-w-5xl px-4 sm:px-6">
            <div className="grid gap-10 lg:grid-cols-[1fr_280px]">
              <article>
                <h2 className="text-3xl font-bold text-slate-950 dark:text-white">Start with the operational problem</h2>
                <p className="mt-5 leading-7 text-slate-600 dark:text-slate-300">The right system depends on what must stay current and who acts when it does not. List the certifications, licenses, training courses, classes, recurring requirements, and documents your team manages today. Then identify the people who add records, approve evidence, receive alerts, and make scheduling decisions.</p>
                <div className="mt-8 rounded-2xl border border-amber-200 bg-amber-50 p-6 dark:border-amber-500/20 dark:bg-amber-500/10">
                  <h3 className="font-semibold text-amber-950 dark:text-amber-100">Do not begin with a feature count</h3>
                  <p className="mt-2 text-sm leading-6 text-amber-900/80 dark:text-amber-100/80">A longer feature list does not prove that a manager can find a gap, collect a renewal, or produce clear evidence. Test complete workflows.</p>
                </div>
              </article>
              <aside className="h-fit rounded-2xl border border-slate-200 bg-slate-50 p-6 dark:border-white/10 dark:bg-slate-800/50">
                <Search className="h-6 w-6 text-blue-600" />
                <h2 className="mt-4 font-semibold text-slate-950 dark:text-white">Evaluate CertTracker openly</h2>
                <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">Use the interactive demo to apply this checklist with sample data.</p>
                <Link href="/demo" className="mt-5 inline-flex items-center text-sm font-semibold text-blue-600 hover:underline dark:text-blue-400">Open the demo <ArrowRight className="ml-1.5 h-4 w-4" /></Link>
              </aside>
            </div>
          </div>
        </section>

        <section className="border-y border-slate-200 bg-slate-50 py-16 dark:border-white/10 dark:bg-slate-950 sm:py-20">
          <div className="mx-auto max-w-5xl px-4 sm:px-6">
            <h2 className="text-3xl font-bold text-slate-950 dark:text-white">The nine-part scorecard</h2>
            <p className="mt-4 max-w-3xl leading-7 text-slate-600 dark:text-slate-300">Mark each category as required, preferred, or unnecessary. Ask vendors to show the workflow instead of answering only yes or no.</p>
            <div className="mt-10 overflow-hidden rounded-2xl border border-slate-200 bg-white dark:border-white/10 dark:bg-slate-900">
              {scorecard.map(([area, test], index) => (
                <div key={area} className={`grid gap-2 p-5 sm:grid-cols-[170px_1fr] sm:gap-6 ${index ? 'border-t border-slate-200 dark:border-white/10' : ''}`}>
                  <div className="flex items-center gap-2 font-semibold text-slate-950 dark:text-white"><CheckCircle2 className="h-4 w-4 text-emerald-600" />{area}</div>
                  <p className="text-sm leading-6 text-slate-600 dark:text-slate-300">{test}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16 sm:py-20">
          <div className="mx-auto max-w-5xl px-4 sm:px-6">
            <h2 className="text-3xl font-bold text-slate-950 dark:text-white">A five-step product test</h2>
            <div className="mt-10 space-y-5">
              {workflow.map((item) => (
                <div key={item.step} className="grid gap-4 rounded-2xl border border-slate-200 p-6 dark:border-white/10 sm:grid-cols-[56px_1fr]">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-600 font-bold text-white">{item.step}</div>
                  <div><h3 className="text-lg font-semibold text-slate-950 dark:text-white">{item.title}</h3><p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">{item.body}</p></div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="border-y border-slate-200 bg-slate-50 py-16 dark:border-white/10 dark:bg-slate-950 sm:py-20">
          <div className="mx-auto grid max-w-5xl gap-8 px-4 sm:px-6 lg:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 bg-white p-7 dark:border-white/10 dark:bg-slate-900">
              <ShieldCheck className="h-7 w-7 text-blue-600" />
              <h2 className="mt-4 text-2xl font-bold text-slate-950 dark:text-white">Security questions to record</h2>
              <ul className="mt-5 space-y-3 text-sm leading-6 text-slate-600 dark:text-slate-300">
                <li>How are data encrypted in transit and at rest?</li><li>Which subprocessors store or process customer data?</li><li>What roles and access controls are available?</li><li>How are backups, incidents, and vulnerability reports handled?</li><li>Which formal certifications are currently held? Ask for evidence.</li>
              </ul>
              <Link href="/security" className="mt-6 inline-flex items-center font-semibold text-blue-600 hover:underline dark:text-blue-400">See CertTracker&apos;s published answers <ArrowRight className="ml-2 h-4 w-4" /></Link>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-7 dark:border-white/10 dark:bg-slate-900">
              <Download className="h-7 w-7 text-blue-600" />
              <h2 className="mt-4 text-2xl font-bold text-slate-950 dark:text-white">Try the process with a spreadsheet first</h2>
              <p className="mt-5 text-sm leading-6 text-slate-600 dark:text-slate-300">If your workflow is still unclear, use the free employee certification tracker template to define fields and ownership before selecting software.</p>
              <Link href="/resources/employee-certification-tracker-template" className="mt-6 inline-flex items-center font-semibold text-blue-600 hover:underline dark:text-blue-400">Get the free template <ArrowRight className="ml-2 h-4 w-4" /></Link>
            </div>
          </div>
        </section>

        <section className="bg-blue-600 py-20 text-center text-white">
          <div className="mx-auto max-w-3xl px-4">
            <h2 className="text-3xl font-bold sm:text-4xl">Put the checklist into practice</h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-blue-100">Inspect CertTracker&apos;s workflows with sample data, then compare plan limits and published security practices.</p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row"><Link href="/demo"><Button size="lg" variant="secondary">Explore the demo</Button></Link><Link href="/pricing"><Button size="lg" className="border border-white/25 bg-blue-700 hover:bg-blue-800">Review pricing <ArrowRight className="ml-2 h-4 w-4" /></Button></Link></div>
          </div>
        </section>
      </main>
      <Footer />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: 'Certification Tracking Software Buyer’s Guide', description: 'A practical checklist for evaluating employee certification and training tracking software.', datePublished: '2026-09-20', dateModified: '2026-09-20', mainEntityOfPage: 'https://getcerttracker.com/resources/certification-tracking-software-buyers-guide', author: { '@type': 'Organization', name: 'CertTracker', url: 'https://getcerttracker.com' }, publisher: { '@type': 'Organization', name: 'CertTracker', url: 'https://getcerttracker.com', logo: { '@type': 'ImageObject', url: 'https://getcerttracker.com/email-logo.png' } } }) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: 'https://getcerttracker.com' }, { '@type': 'ListItem', position: 2, name: 'Resources' }, { '@type': 'ListItem', position: 3, name: 'Certification Tracking Software Buyer’s Guide', item: 'https://getcerttracker.com/resources/certification-tracking-software-buyers-guide' }] }) }} />
    </>
  )
}

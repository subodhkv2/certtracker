import type { Metadata } from 'next'
import Link from 'next/link'
import { Navbar } from '@/components/marketing/navbar'
import { Footer } from '@/components/marketing/footer'
import { PageHero, PageCTA, SectionHead, SoftCard, Pill } from '@/components/marketing/soft'
import { ArrowRight, CheckCircle2, ClipboardList, Download, Search, ShieldCheck, Lightbulb } from 'lucide-react'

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
      <main id="main-content">
        <PageHero
          pill={<Pill color="blue"><ClipboardList className="h-3.5 w-3.5" />Independent evaluation checklist</Pill>}
          title={<>Certification tracking software buyer&apos;s guide</>}
          lede="A practical way to evaluate certification and training systems without depending on a polished sales demonstration. Use these questions with every vendor, including CertTracker."
          primaryCta={{ label: <>Explore the demo<ArrowRight className="h-4 w-4" /></>, href: '/demo' }}
          secondaryCta={{ label: 'Review pricing', href: '/pricing' }}
        >
          <p className="mt-6 text-sm font-medium text-slate-400 dark:text-slate-500">Updated September 2026 · 10 minute read · No email required</p>
        </PageHero>

        {/* Operational problem + aside */}
        <section className="bg-white py-20 dark:bg-slate-950 sm:py-24">
          <div className="mx-auto grid max-w-5xl gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_300px]">
            <article>
              <SectionHead
                align="left"
                pill="Where to begin"
                title="Start with the operational problem"
                lede="The right system depends on what must stay current and who acts when it does not. List the certifications, licenses, training courses, classes, recurring requirements, and documents your team manages today. Then identify the people who add records, approve evidence, receive alerts, and make scheduling decisions."
              />
              <div className="mt-8 rounded-[1.75rem] border border-amber-200 bg-amber-50 p-7 dark:border-amber-500/20 dark:bg-amber-500/10">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-amber-100 text-amber-600 dark:bg-amber-500/20">
                    <Lightbulb className="h-5 w-5" />
                  </span>
                  <h3 className="font-bold text-amber-950 dark:text-amber-100">Do not begin with a feature count</h3>
                </div>
                <p className="mt-3 text-sm leading-6 text-amber-900/80 dark:text-amber-100/80">A longer feature list does not prove that a manager can find a gap, collect a renewal, or produce clear evidence. Test complete workflows.</p>
              </div>
            </article>
            <aside>
              <SoftCard hover={false} className="p-7 dark:bg-slate-900 dark:border-white/10">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-100 text-blue-600 dark:bg-blue-500/10">
                  <Search className="h-6 w-6" />
                </span>
                <h2 className="mt-4 font-bold text-slate-950 dark:text-white">Evaluate CertTracker openly</h2>
                <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">Use the interactive demo to apply this checklist with sample data.</p>
                <Link href="/demo" className="mt-5 inline-flex items-center text-sm font-bold text-blue-700 hover:underline dark:text-blue-400">Open the demo <ArrowRight className="ml-1.5 h-4 w-4" /></Link>
              </SoftCard>
            </aside>
          </div>
        </section>

        {/* Scorecard */}
        <section className="bg-slate-50/60 py-20 dark:bg-slate-900/40 sm:py-24">
          <div className="mx-auto max-w-5xl px-4 sm:px-6">
            <SectionHead
              pill="The checklist"
              title="The nine-part scorecard"
              lede="Mark each category as required, preferred, or unnecessary. Ask vendors to show the workflow instead of answering only yes or no."
            />
            <SoftCard hover={false} className="mt-12 overflow-hidden p-0 dark:bg-slate-900 dark:border-white/10">
              {scorecard.map(([area, test], index) => (
                <div key={area} className={`grid gap-2 p-5 sm:grid-cols-[190px_1fr] sm:gap-6 sm:p-6 ${index ? 'border-t border-slate-100 dark:border-white/10' : ''}`}>
                  <div className="flex items-center gap-2.5 font-bold text-slate-900 dark:text-white">
                    <CheckCircle2 className="h-4.5 w-4.5 shrink-0 text-emerald-500" />{area}
                  </div>
                  <p className="text-sm leading-6 text-slate-600 dark:text-slate-300">{test}</p>
                </div>
              ))}
            </SoftCard>
          </div>
        </section>

        {/* Five-step test */}
        <section className="bg-white py-20 dark:bg-slate-950 sm:py-24">
          <div className="mx-auto max-w-5xl px-4 sm:px-6">
            <SectionHead
              pill="Try before you buy"
              title="A five-step product test"
            />
            <div className="mt-12 space-y-5">
              {workflow.map((item) => (
                <SoftCard key={item.step} className="grid gap-5 p-6 dark:bg-slate-900 dark:border-white/10 sm:grid-cols-[64px_1fr] sm:p-7">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 to-violet-600 text-lg font-black text-white shadow-soft">{item.step}</div>
                  <div>
                    <h3 className="text-lg font-bold text-slate-950 dark:text-white">{item.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">{item.body}</p>
                  </div>
                </SoftCard>
              ))}
            </div>
          </div>
        </section>

        {/* Security + spreadsheet */}
        <section className="bg-slate-50/60 py-20 dark:bg-slate-900/40 sm:py-24">
          <div className="mx-auto grid max-w-5xl gap-6 px-4 sm:px-6 lg:grid-cols-2">
            <SoftCard className="p-8 dark:bg-slate-900 dark:border-white/10">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-100 text-blue-600 dark:bg-blue-500/10">
                <ShieldCheck className="h-6 w-6" />
              </span>
              <h2 className="mt-5 text-2xl font-extrabold text-slate-950 dark:text-white">Security questions to record</h2>
              <ul className="mt-5 space-y-3 text-sm leading-6 text-slate-600 dark:text-slate-300">
                <li>How are data encrypted in transit and at rest?</li>
                <li>Which subprocessors store or process customer data?</li>
                <li>What roles and access controls are available?</li>
                <li>How are backups, incidents, and vulnerability reports handled?</li>
                <li>Which formal certifications are currently held? Ask for evidence.</li>
              </ul>
              <Link href="/security" className="mt-6 inline-flex items-center font-bold text-blue-700 hover:underline dark:text-blue-400">See CertTracker&apos;s published answers <ArrowRight className="ml-2 h-4 w-4" /></Link>
            </SoftCard>
            <SoftCard className="p-8 dark:bg-slate-900 dark:border-white/10">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-600 dark:bg-emerald-500/10">
                <Download className="h-6 w-6" />
              </span>
              <h2 className="mt-5 text-2xl font-extrabold text-slate-950 dark:text-white">Try the process with a spreadsheet first</h2>
              <p className="mt-5 text-sm leading-6 text-slate-600 dark:text-slate-300">If your workflow is still unclear, use the free employee certification tracker template to define fields and ownership before selecting software.</p>
              <Link href="/resources/employee-certification-tracker-template" className="mt-6 inline-flex items-center font-bold text-blue-700 hover:underline dark:text-blue-400">Get the free template <ArrowRight className="ml-2 h-4 w-4" /></Link>
            </SoftCard>
          </div>
        </section>

        <PageCTA
          title="Put the checklist into practice"
          copy="Inspect CertTracker's workflows with sample data, then run the five-step test yourself — free for 14 days."
          primaryLabel="Start free trial"
        />
      </main>
      <Footer />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: 'Certification Tracking Software Buyer’s Guide', description: 'A practical checklist for evaluating employee certification and training tracking software.', datePublished: '2026-09-20', dateModified: '2026-09-20', mainEntityOfPage: 'https://getcerttracker.com/resources/certification-tracking-software-buyers-guide', author: { '@type': 'Organization', name: 'CertTracker', url: 'https://getcerttracker.com' }, publisher: { '@type': 'Organization', name: 'CertTracker', url: 'https://getcerttracker.com', logo: { '@type': 'ImageObject', url: 'https://getcerttracker.com/email-logo.png' } } }) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: 'https://getcerttracker.com' }, { '@type': 'ListItem', position: 2, name: 'Resources' }, { '@type': 'ListItem', position: 3, name: 'Certification Tracking Software Buyer’s Guide', item: 'https://getcerttracker.com/resources/certification-tracking-software-buyers-guide' }] }) }} />
    </>
  )
}

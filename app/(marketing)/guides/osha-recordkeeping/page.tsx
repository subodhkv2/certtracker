import type { Metadata } from 'next'
import Link from 'next/link'
import { Navbar } from '@/components/marketing/navbar'
import { Footer } from '@/components/marketing/footer'
import { PageHero, PageCTA, SectionHead, SoftCard } from '@/components/marketing/soft'
import { FaqSection, FaqJsonLd } from '@/components/marketing/faq-section'
import { CheckCircle, ArrowRight, AlertTriangle } from 'lucide-react'

export const metadata: Metadata = {
  title: 'OSHA Recordkeeping Guide: 300 Log, 300A Summary & 301 Reports (2026)',
  description:
    'The OSHA recordkeeping guide under 29 CFR Part 1904: what counts as recordable, the 300 log, 300A summary and 301 incident report, the 8-hour and 24-hour reporting clocks, the February 1–April 30 posting window, and electronic submission.',
  alternates: {
    canonical: 'https://getcerttracker.com/guides/osha-recordkeeping',
  },
  openGraph: {
    title: 'OSHA Recordkeeping Guide: 300 Log, 300A Summary & 301 Reports (2026)',
    description:
      'Recordkeeping failures are citable on their own — even when the injury itself was handled well. The forms, the clocks, and the traps, in one guide.',
    url: 'https://getcerttracker.com/guides/osha-recordkeeping',
  },
  keywords: [
    'OSHA recordkeeping guide',
    'OSHA 300 log requirements',
    'OSHA 300A posting requirements',
    'OSHA 301 incident report',
    '29 CFR 1904 recordkeeping',
  ],
}

const checklistSections = [
  {
    title: 'Who Must Keep Records',
    regulation: '29 CFR Part 1904',
    items: [
      'OSHA recordkeeping is the federal requirement under 29 CFR Part 1904 to record and report work-related injuries and illnesses',
      'It applies to covered employers — including construction companies and other employers with more than 10 employees in most industries',
      'Some industries and small employers are partially exempt, so confirm your coverage rather than assuming the rule does not apply to you',
      'Accurate records matter beyond compliance: OSHA uses submitted data to target inspections, and prequalification teams read your rates before you bid',
    ],
  },
  {
    title: 'The Three Forms — and What Each One Does',
    regulation: 'Forms 300, 300A & 301',
    items: [
      'OSHA Form 300 is the running log maintained throughout the year, recording each recordable injury or illness as it happens',
      'OSHA Form 301 captures the detail of each individual incident: the circumstances, the nature of the injury, and the treatment provided',
      'OSHA Form 300A is the annual summary that tallies the year\u2019s recorded injuries by category — it must be certified by a company executive',
      'The certified 300A summary must be posted in the workplace from February 1 through April 30 each year, where employees can see it',
      'One incident, three records: the log entry, the incident detail, and the summary line must all agree — a mismatch between them is itself a finding',
    ],
  },
  {
    title: 'What Counts as Recordable',
    regulation: '29 CFR 1904 — Recordability Criteria',
    items: [
      'Record any work-related injury or illness that results in death',
      'Record cases involving days away from work, restricted work, or transfer to another job',
      'Record cases requiring medical treatment beyond first aid',
      'Record cases involving loss of consciousness, or a significant diagnosis by a physician',
      'First aid alone does not make a case recordable — the judgment call between first aid and medical treatment beyond first aid is the decision to document, not to guess',
    ],
  },
  {
    title: 'The Reporting Clocks and Electronic Submission',
    regulation: 'Severe-Incident Reporting · Injury Tracking Application',
    items: [
      'Report any work-related fatality to OSHA within 8 hours',
      'Report any amputation, loss of an eye, or inpatient hospitalization within 24 hours',
      'Failure to report on time is itself a citable violation — the reporting clock runs from when the employer learns of the incident, so the internal notification chain is part of compliance',
      'Since 2017, certain employers must also electronically submit injury and illness data to OSHA through the Injury Tracking Application (ITA)',
      'Keep the submitted data and the underlying forms consistent — the electronic submission is checked against the same log an inspector will ask to see',
    ],
  },
]

const traps = [
  {
    title: 'The first-aid judgment call, made nowhere',
    body: 'The line between first aid and medical treatment beyond first aid decides whether a case is recordable. When nobody documents the reasoning, the same injury gets recorded on one site and not on another — and an inspector reads inconsistency as inaccuracy.',
  },
  {
    title: 'The 8-hour and 24-hour clocks nobody owned',
    body: 'Fatalities get 8 hours; amputations, eye loss, and inpatient hospitalizations get 24. Both clocks start when the employer learns of the incident. If the site supervisor does not know who to call, the clock runs while the company figures out its own chain of command.',
  },
  {
    title: 'The 300A posted late, unsigned, or not at all',
    body: 'The annual summary must be certified by a company executive and posted February 1 through April 30. An uncertified summary, a summary posted in the office instead of where employees can see it, or a missing posting window are all easy findings — and entirely preventable.',
  },
  {
    title: 'Inaccurate records as their own violation',
    body: 'Inaccurate or incomplete recordkeeping is itself a citable violation, separate from whatever caused the injury. A company that handled an incident well but recorded it badly can still be cited — the record is the compliance, not just evidence of it.',
  },
]

const faqs = [
  {
    q: 'What is the difference between OSHA Forms 300, 300A, and 301?',
    a: 'Form 300 is the running log of every recordable injury or illness through the year. Form 301 holds the detail of each individual incident — circumstances, nature of injury, treatment. Form 300A is the annual summary by category, certified by a company executive and posted February 1 through April 30. All three must agree with each other.',
  },
  {
    q: 'What injuries and illnesses are recordable under OSHA?',
    a: 'Any work-related case resulting in death, days away from work, restricted work or transfer, medical treatment beyond first aid, loss of consciousness, or a significant diagnosis by a physician. First aid alone does not make a case recordable — document the reasoning behind each borderline call.',
  },
  {
    q: 'How quickly must severe incidents be reported to OSHA?',
    a: 'A work-related fatality must be reported within 8 hours. An amputation, loss of an eye, or inpatient hospitalization must be reported within 24 hours. Late reporting is itself a citable violation, so the internal notification chain from site to office is part of the requirement.',
  },
  {
    q: 'When must the OSHA 300A summary be posted?',
    a: 'The certified annual summary must be posted in the workplace from February 1 through April 30 each year, where employees can see it, and it must be certified by a company executive. A summary that is uncertified or posted where workers do not see it does not satisfy the rule.',
  },
  {
    q: 'Do employers have to submit injury data to OSHA electronically?',
    a: 'Since 2017, certain employers are required to electronically submit injury and illness data through OSHA\u2019s Injury Tracking Application (ITA). The submitted data must match the underlying 300 log — the electronic record and the paper record are checked against each other.',
  },
  {
    q: 'How can software help with OSHA recordkeeping?',
    a: 'CertTracker keeps the training and certification side of the record straight — who was trained, when, and when it renews — alongside the compliance calendar, with reminders at 90, 60, 30, 7, and 1 day out. Pair it with a disciplined 300/300A/301 process and the annual posting window becomes a calendar event, not a February scramble.',
  },
]

export default function OshaRecordkeepingGuidePage() {
  return (
    <>
      <Navbar />

      <PageHero
        pill="Guide · Construction · Updated November 2026"
        title="OSHA Recordkeeping Guide"
        lede="Recordkeeping failures are citable on their own — even when the injury itself was handled well. The forms, the clocks, and the traps, in one guide."
        secondaryCta={{ label: 'CertTracker for construction', href: '/construction' }}
      />

      {/* Checklist */}
      <section className="bg-gradient-to-b from-white to-indigo-50/50 py-20 dark:from-slate-950 dark:to-indigo-950/30 sm:py-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <SectionHead
            pill="The guide"
            title="What to Record, Report, and Post"
            lede="If an inspector asked for your 300 log, your 301s, and your posted 300A tomorrow, could you produce all three — agreeing with each other?"
          />
          <div className="mt-12 space-y-6">
            {checklistSections.map((section, i) => (
              <SoftCard key={section.title} className="p-7 sm:p-8">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-600 text-lg font-black text-white">
                    {i + 1}
                  </span>
                  <div>
                    <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">{section.title}</h2>
                    <p className="text-sm font-bold text-indigo-600 dark:text-indigo-400">{section.regulation}</p>
                  </div>
                </div>
                <ul className="mt-5 grid gap-2.5 md:grid-cols-2">
                  {section.items.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-slate-600 dark:text-slate-300">
                      <CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                      {item}
                    </li>
                  ))}
                </ul>
              </SoftCard>
            ))}
          </div>
        </div>
      </section>

      {/* Traps */}
      <section className="bg-white py-20 dark:bg-slate-950 sm:py-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <SectionHead
            pill="Where companies get caught"
            title="4 Recordkeeping Failures Behind Most Citations"
            lede="The injury was handled. The record is what gets cited."
          />
          <div className="mt-12 grid gap-5 md:grid-cols-2">
            {traps.map((trap) => (
              <SoftCard key={trap.title} className="p-7">
                <div className="flex items-center gap-2.5">
                  <AlertTriangle className="h-5 w-5 shrink-0 text-amber-500" />
                  <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">{trap.title}</h3>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-slate-500 dark:text-slate-400">{trap.body}</p>
              </SoftCard>
            ))}
          </div>
        </div>
      </section>

      {/* System CTA */}
      <section className="bg-gradient-to-b from-white to-indigo-50/50 py-20 dark:from-slate-950 dark:to-indigo-950/30 sm:py-24">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
          <SectionHead
            pill="The fix"
            title="One Calendar for Every Compliance Date"
            lede="CertTracker watches training renewals, certification expirations, and compliance deadlines across all your crews — and reminds you at 90, 60, 30, 7, and 1 day out."
          />
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/signup"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 px-7 py-3.5 text-sm font-extrabold text-white shadow-soft-lg transition-transform hover:scale-[1.02]"
            >
              Start Free 14-Day Trial <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/guides/osha-certification-checklist-construction"
              className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-7 py-3.5 text-sm font-extrabold text-slate-700 shadow-soft dark:border-white/10 dark:bg-slate-900 dark:text-slate-200"
            >
              OSHA Certification Checklist
            </Link>
          </div>
          <p className="mt-4 text-sm text-slate-500 dark:text-slate-400">
            Send us your crew roster — we&apos;ll import everything free within 48 hours.
          </p>
        </div>
      </section>

      <FaqSection faqs={faqs} lede="The recordkeeping questions safety managers ask us most." />

      <PageCTA
        title="Be Ready for the Inspector — and the Bid"
        copy="Every worker\u2019s training current, documented, and producible on demand. Try CertTracker free for 14 days — no credit card."
        primaryLabel="Start Your Free 14-Day Trial"
      />

      <Footer />

      <FaqJsonLd faqs={faqs} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://getcerttracker.com' },
              { '@type': 'ListItem', position: 2, name: 'Guides', item: 'https://getcerttracker.com/guides' },
              { '@type': 'ListItem', position: 3, name: 'OSHA Recordkeeping' },
            ],
          }),
        }}
      />
    </>
  )
}

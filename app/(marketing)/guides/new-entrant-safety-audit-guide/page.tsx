import type { Metadata } from 'next'
import Link from 'next/link'
import { Navbar } from '@/components/marketing/navbar'
import { Footer } from '@/components/marketing/footer'
import { PageHero, PageCTA, SectionHead, SoftCard } from '@/components/marketing/soft'
import { FaqSection, FaqJsonLd } from '@/components/marketing/faq-section'
import { CheckCircle, ArrowRight, AlertTriangle } from 'lucide-react'

export const metadata: Metadata = {
  title: 'New Entrant Safety Audit Guide: How to Pass Your First FMCSA Audit (2026)',
  description:
    'How the FMCSA New Entrant Safety Audit works under 49 CFR Part 385: the 18-month clock, what auditors review, the automatic-fail actions, corrective action deadlines (60/45 days), and how to be ready from day one.',
  alternates: {
    canonical: 'https://getcerttracker.com/guides/new-entrant-safety-audit-guide',
  },
  openGraph: {
    title: 'New Entrant Safety Audit Guide: How to Pass Your First FMCSA Audit (2026)',
    description:
      'The audit every new carrier faces within 12 months — the timeline, the five review areas, and the mistakes that revoke registrations.',
    url: 'https://getcerttracker.com/guides/new-entrant-safety-audit-guide',
  },
  keywords: [
    'new entrant safety audit',
    'FMCSA new entrant audit checklist',
    'how to pass new entrant audit',
    '49 CFR 385 new entrant',
    'new trucking company DOT audit',
  ],
}

const reviewAreas = [
  {
    title: 'Driver Qualification',
    regulation: '49 CFR Part 391',
    items: [
      'A complete DQ file for every driver — application, MVRs, road test, medical status, annual reviews',
      'Only qualified drivers dispatched: valid CDL, current medical certification, no disqualifications',
      'Previous-employer safety history requests documented',
    ],
  },
  {
    title: 'Drug & Alcohol Program',
    regulation: '49 CFR Part 382 & Part 40',
    items: [
      'A written drug & alcohol policy in place and acknowledged',
      'Pre-employment tests done before safety-sensitive work; random pool operating at FMCSA rates',
      'Clearinghouse queries — pre-employment full query and annual queries on schedule',
      'Supervisor reasonable-suspicion training certificates on file',
    ],
  },
  {
    title: 'Hours of Service',
    regulation: '49 CFR Part 395',
    items: [
      'ELDs installed, registered, and actually used — with 6 months of records producible',
      'Supporting documents retained and matched to logs',
      'A process for reviewing violations and unassigned driving time',
    ],
  },
  {
    title: 'Vehicle Maintenance',
    regulation: '49 CFR Parts 393, 396',
    items: [
      'Annual inspections current for every power unit and trailer',
      'Driver vehicle inspection reports (DVIRs) completed — and defects corrected before re-dispatch',
      'A systematic maintenance program with records: 1 year in service, 6 months after',
    ],
  },
  {
    title: 'Company & Financial Responsibility',
    regulation: 'FMCSA registration',
    items: [
      'Insurance (financial responsibility) continuously in force at required levels',
      'USDOT registration information accurate; MCS-150 updated as required',
      'Accident register maintained (49 CFR 390.15) for reportable crashes',
      'If you haul hazmat: registration, permits, and security plan as applicable',
    ],
  },
]

const failTraps = [
  {
    title: 'The automatic-fail list (385.308)',
    body: 'Some findings are not "fix it later" items. Part 385 lists expedited-action violations — operating without required insurance, no drug & alcohol program, using a disqualified or unlicensed driver, refusing records, falsifying documents — that can trigger an expedited audit and failure regardless of everything else. There is no partial credit here.',
  },
  {
    title: 'Paperwork built the night before',
    body: 'Auditors sample across your whole operating history. DQ files that all start the week of the audit, annual reviews with identical ink, and a drug program with no random selections pulled are easy to spot — and they convert a documents problem into a credibility problem.',
  },
  {
    title: 'Treating the audit as an event, not a system',
    body: 'The carriers that fail usually knew the rules. What they lacked was a running system: nobody owned medical-card renewals, MVR reviews, or inspection dates, so twelve months of small misses arrived at the audit together.',
  },
  {
    title: 'Ignoring the letter after a fail',
    body: 'Failing is survivable; silence is not. If FMCSA does not receive acceptable corrective action within your window — 60 days for most property carriers, 45 days for passenger and hazmat carriers — the outcome is revocation and an out-of-service order, not a reminder.',
  },
]

const faqs = [
  {
    q: 'When does the new entrant audit happen?',
    a: 'FMCSA (or a state partner) conducts the safety audit within your first 12 months of operation, under 49 CFR Part 385 Subpart D. Your new entrant monitoring period runs 18 months total — passing the audit does not end monitoring; you graduate to permanent registration only after completing the 18 months without a revocation or out-of-service order.',
  },
  {
    q: 'Is the new entrant audit pass or fail?',
    a: 'Pass/fail. The question is whether your basic safety management controls are adequate. FMCSA notifies you of the result in writing within 45 days of the audit\u2019s completion. A pass keeps you operating under monitoring; a fail starts the corrective-action clock.',
  },
  {
    q: 'What happens if I fail the new entrant audit?',
    a: 'You receive the violations and must submit evidence of corrective action: within 60 days for most property carriers, or 45 days if you carry passengers or hazardous materials (385.319). If the corrective action is accepted, you continue in the program. If it is not submitted or not accepted, FMCSA revokes your registration and issues an out-of-service order — you must wait at least 30 days to reapply, and the 18-month cycle restarts.',
  },
  {
    q: 'What do auditors check in a new entrant audit?',
    a: 'Five areas: driver qualification files, the drug & alcohol testing program (including Clearinghouse queries), hours-of-service records and ELDs, vehicle maintenance and inspections, and company basics — insurance in force, accurate registration, and an accident register. Most audits of low-risk carriers are conducted offsite as a document review.',
  },
  {
    q: 'Does the new entrant audit cost anything?',
    a: 'The audit itself is conducted by FMCSA or its state partners — there is no government fee for it. Be wary of third parties implying you must pay them to "schedule" or "pass" your audit; preparation help is a legitimate service, but nobody can sell you the outcome.',
  },
  {
    q: 'How do I prepare from day one?',
    a: 'Build the five review areas as running systems, not folders: complete DQ files from the first hire, a live drug & alcohol program, ELD discipline, scheduled vehicle inspections, and a tracker that owns every expiry date — medical cards, annual MVRs and reviews, Clearinghouse queries, inspection stickers — with reminders months ahead instead of days.',
  },
]

export default function NewEntrantGuidePage() {
  return (
    <>
      <Navbar />

      <PageHero
        pill="Guide · Trucking · Updated October 2026"
        title="New Entrant Safety Audit: the Complete Guide"
        lede="Every new carrier gets audited within 12 months. This is the timeline, the five areas auditors review, the automatic-fail list — and how the 60/45-day corrective-action clock works if things go wrong."
        secondaryCta={{ label: 'CertTracker for trucking', href: '/trucking' }}
      />

      {/* Timeline */}
      <section className="bg-gradient-to-b from-white to-indigo-50/50 py-20 dark:from-slate-950 dark:to-indigo-950/30 sm:py-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <SectionHead
            pill="The 18-month clock"
            title="How the New Entrant Program Works"
            lede="49 CFR Part 385, Subpart D — the rules of your first year and a half, in order."
          />
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            <SoftCard className="p-7">
              <p className="text-sm font-black uppercase tracking-wider text-indigo-600 dark:text-indigo-400">Day 1</p>
              <h3 className="mt-2 text-lg font-extrabold text-slate-900 dark:text-white">Registration starts the clock</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-500 dark:text-slate-400">
                Your USDOT registration is flagged &ldquo;new entrant&rdquo; for 18 months. Your safety performance is monitored from the start — roadside results count immediately.
              </p>
            </SoftCard>
            <SoftCard className="p-7">
              <p className="text-sm font-black uppercase tracking-wider text-indigo-600 dark:text-indigo-400">Within 12 months</p>
              <h3 className="mt-2 text-lg font-extrabold text-slate-900 dark:text-white">The safety audit</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-500 dark:text-slate-400">
                An auditor reviews your safety management controls across five areas — often offsite as a document review for lower-risk carriers. Result in writing within 45 days.
              </p>
            </SoftCard>
            <SoftCard className="p-7">
              <p className="text-sm font-black uppercase tracking-wider text-indigo-600 dark:text-indigo-400">Month 18</p>
              <h3 className="mt-2 text-lg font-extrabold text-slate-900 dark:text-white">Permanent registration</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-500 dark:text-slate-400">
                Pass the audit and complete the monitoring period cleanly, and your registration becomes permanent. Fail without accepted corrective action, and it&rsquo;s revocation plus an out-of-service order.
              </p>
            </SoftCard>
          </div>
        </div>
      </section>

      {/* Review areas */}
      <section className="bg-white py-20 dark:bg-slate-950 sm:py-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <SectionHead
            pill="What gets reviewed"
            title="The Five Areas Auditors Sample"
            lede="Have these producible and current — not assembled after the audit letter arrives."
          />
          <div className="mt-12 space-y-6">
            {reviewAreas.map((section, i) => (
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

      {/* Fail traps */}
      <section className="bg-gradient-to-b from-white to-indigo-50/50 py-20 dark:from-slate-950 dark:to-indigo-950/30 sm:py-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <SectionHead
            pill="How carriers actually fail"
            title="4 Ways New Carriers Lose Their Authority"
            lede="Rarely one big violation. Usually a system that never existed, meeting a deadline that never moves."
          />
          <div className="mt-12 grid gap-5 md:grid-cols-2">
            {failTraps.map((trap) => (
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
      <section className="bg-white py-20 dark:bg-slate-950 sm:py-24">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
          <SectionHead
            pill="The fix"
            title="Walk Into Your Audit Already Ready"
            lede="CertTracker keeps every DQ file, medical expiry, annual review, Clearinghouse query date, and supervisor cert current from your first driver — with reminders at 90, 60, 30, 7, and 1 day out, and a one-click audit evidence package."
          />
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/signup"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 px-7 py-3.5 text-sm font-extrabold text-white shadow-soft-lg transition-transform hover:scale-[1.02]"
            >
              Start Free 14-Day Trial <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/guides/driver-qualification-file-checklist"
              className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-7 py-3.5 text-sm font-extrabold text-slate-700 shadow-soft dark:border-white/10 dark:bg-slate-900 dark:text-slate-200"
            >
              DQ File Checklist
            </Link>
          </div>
          <p className="mt-4 text-sm text-slate-500 dark:text-slate-400">
            New carrier? Send us your driver roster — we&apos;ll import everything free within 48 hours.
          </p>
        </div>
      </section>

      <FaqSection faqs={faqs} lede="The new entrant questions new carriers ask us most." />

      <PageCTA
        title="Your Audit Is Coming Either Way. Be Ready Early."
        copy="Set up tracking in your first month, not your eleventh. Try CertTracker free for 14 days — no credit card."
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
              { '@type': 'ListItem', position: 3, name: 'New Entrant Safety Audit Guide' },
            ],
          }),
        }}
      />
    </>
  )
}

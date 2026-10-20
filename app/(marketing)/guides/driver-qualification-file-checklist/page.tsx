import type { Metadata } from 'next'
import Link from 'next/link'
import { Navbar } from '@/components/marketing/navbar'
import { Footer } from '@/components/marketing/footer'
import { PageHero, PageCTA, SectionHead, SoftCard } from '@/components/marketing/soft'
import { FaqSection, FaqJsonLd } from '@/components/marketing/faq-section'
import { CheckCircle, ArrowRight, AlertTriangle } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Driver Qualification File Checklist: What 49 CFR 391.51 Requires (2026)',
  description:
    'The current driver qualification file checklist, item by item from 49 CFR 391.51 — including the document FMCSA removed in 2022 that outdated checklists still demand, retention rules, and the annual cycle.',
  alternates: {
    canonical: 'https://getcerttracker.com/guides/driver-qualification-file-checklist',
  },
  openGraph: {
    title: 'Driver Qualification File Checklist: What 49 CFR 391.51 Requires (2026)',
    description:
      'Every item that must be in a DQ file today — checked against the current regulation, not a 2019 PDF.',
    url: 'https://getcerttracker.com/guides/driver-qualification-file-checklist',
  },
  keywords: [
    'driver qualification file checklist',
    'DQ file requirements',
    '49 CFR 391.51 checklist',
    'driver qualification file contents',
    'DQF audit checklist',
  ],
}

const checklistSections = [
  {
    title: 'At Hire — Before the First Dispatch',
    regulation: '49 CFR 391.21, 391.23, 391.31',
    items: [
      'Completed employment application (391.21) — signed by the driver',
      'Motor vehicle record (MVR) from every state licensed in the past 3 years (391.23)',
      'Road test certificate — or the accepted equivalent: valid CDL plus the prior road test certificate (391.31/391.33)',
      'Safety performance history responses from previous DOT-regulated employers (3 years) — requested within 30 days of hire, with your documented good-faith efforts if an employer never responds',
      'Pre-employment Drug & Alcohol Clearinghouse full query completed before the driver performs safety-sensitive work (382.701)',
      'Pre-employment drug test with a negative result on file (Part 382)',
    ],
  },
  {
    title: 'Medical Qualification',
    regulation: '49 CFR 391.43, 391.51(b)',
    items: [
      'Medical Examiner\u2019s Certificate — for non-CDL drivers, the paper certificate itself goes in the file',
      'For CDL drivers: the CDLIS motor vehicle record showing current medical status is the accepted proof — the paper-card allowance ended in June 2025',
      'Note verifying the examiner was listed on the National Registry of Certified Medical Examiners',
      'Any variance documentation: Skill Performance Evaluation (SPE) certificate or medical exemption paperwork',
      'A renewal alert set the day the certificate is issued — medical certs run up to 24 months, and 12 or less for drivers with monitored conditions',
    ],
  },
  {
    title: 'Every Year — The Annual Cycle',
    regulation: '49 CFR 391.25, 382.701',
    items: [
      'Annual MVR pulled from the driver\u2019s licensing state',
      'Annual review note: your signed, dated record that you reviewed the MVR and the driver remains qualified (391.25)',
      'Annual Clearinghouse query — a limited query is acceptable; if it returns information, a full query must follow within 24 hours (382.701)',
      'CDL validity re-verified — endorsements, restrictions, and expiry date',
    ],
  },
  {
    title: 'Retention — How Long Everything Stays',
    regulation: '49 CFR 391.51(c)',
    items: [
      'The DQ file is kept for the duration of employment plus 3 years after the driver leaves',
      'Annual MVRs and annual review notes: minimum 3 years from the date they were produced',
      'Clearinghouse query records: keep the results/documentation per Part 382 recordkeeping (queries documented for at least 3 years under 382.403 by category)',
      'If a document was superseded (new medical cert, new MVR), the file should show the chain — auditors sample for continuity, not just the newest paper',
    ],
  },
]

const traps = [
  {
    title: 'The 2022 trap: the violations certification is gone',
    body: 'Older checklists — including some sold by compliance vendors — still list a "driver\u2019s annual certification of violations." FMCSA removed that requirement from 391.51 in 2022 because the annual MVR made it redundant. Collecting it is harmless; believing your file is complete because an outdated template says so is not. Check your template against the current regulation.',
  },
  {
    title: 'A medical card photocopy is no longer enough for CDL drivers',
    body: 'Since the National Registry II changes took full effect in June 2025, a CDL driver\u2019s medical status lives in the state CDLIS record. The file item is the CDLIS MVR showing "certified" status — not the wallet card. If your file process still says "photocopy the med card," it is documenting the wrong artifact.',
  },
  {
    title: 'The annual review note exists — the MVR alone doesn\u2019t count',
    body: 'Pulling the annual MVR is only half the requirement. 391.25 also requires the review itself, signed and dated by the reviewer, kept in the file. This single missing signature is one of the most common DQF findings in audits.',
  },
  {
    title: 'Missing previous-employer history',
    body: 'You must request the 3-year safety performance history and file the responses — or your documented attempts — within 30 days of hire. Files that begin at your company look, to an auditor, like files that were assembled the week before the audit.',
  },
]

const faqs = [
  {
    q: 'What must be in a driver qualification file?',
    a: 'Under the current 49 CFR 391.51(b): the employment application, the MVR obtained at hire, the road test certificate (or accepted equivalent), annual MVRs, the signed annual review notes, medical documentation (the paper certificate for non-CDL drivers, or the CDLIS MVR showing medical status for CDL drivers) plus any variance documents, and the note verifying the medical examiner was on the National Registry. Clearinghouse query records under Part 382 belong with the file as well.',
  },
  {
    q: 'How long do I keep a driver qualification file?',
    a: 'For the entire period the driver is employed, plus 3 years after they leave (391.51(c)). Certain items have their own minimums — annual MVRs and review notes at least 3 years from creation.',
  },
  {
    q: 'Do drivers still have to sign an annual certification of violations?',
    a: 'No. FMCSA removed that requirement in 2022 — the annual MVR covers it. If a checklist or vendor template still demands it, the template is outdated. The annual review note signed by the carrier\u2019s reviewer is what the regulation actually requires now.',
  },
  {
    q: 'What happens if a DQ file item is missing during an audit?',
    a: 'Missing items are recorded as violations. A pattern of incomplete files points auditors at your safety management controls generally — which is how a paperwork gap becomes a conditional rating conversation. DQ-file recordkeeping violations also carry per-day civil penalties under 49 CFR Part 386 Appendix B (up to $1,584 per day, capped at $15,846 per violation, as adjusted in December 2024).',
  },
  {
    q: 'Who needs a DQ file?',
    a: 'Every driver who operates a commercial motor vehicle covered by Part 391 — in practice, drivers of vehicles over 10,001 lbs in interstate commerce and all CDL drivers. The file belongs to the employing carrier, and it must be producible at the carrier\u2019s principal place of business.',
  },
]

export default function DqfChecklistGuidePage() {
  return (
    <>
      <Navbar />

      <PageHero
        pill="Guide · Trucking · Updated October 2026"
        title="Driver Qualification File Checklist"
        lede="Every item 49 CFR 391.51 requires in a DQ file today — organized by when it happens, with the retention rules and the two outdated-checklist traps that fail audits."
        secondaryCta={{ label: 'DQ file tracking in CertTracker', href: '/trucking/driver-qualification-file-tracking' }}
      />

      {/* Checklist */}
      <section className="bg-gradient-to-b from-white to-indigo-50/50 py-20 dark:from-slate-950 dark:to-indigo-950/30 sm:py-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <SectionHead
            pill="The checklist"
            title="What Goes in the File — and When"
            lede="Verified against the current eCFR text of 391.51, 391.25, and 382.701 — not a recycled template."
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
            pill="Read this before you print a template"
            title="4 Traps in Outdated DQF Checklists"
            lede="The regulation changed in 2022 and again in 2025. Most downloadable checklists did not."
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
            title="A DQ File That Maintains Itself"
            lede="CertTracker tracks every DQ item per driver — medical status, MVR dates, annual reviews, Clearinghouse queries — and reminds you at 90, 60, 30, 7, and 1 day before anything lapses or comes due."
          />
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/signup"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 px-7 py-3.5 text-sm font-extrabold text-white shadow-soft-lg transition-transform hover:scale-[1.02]"
            >
              Start Free 14-Day Trial <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/trucking/driver-qualification-file-tracking"
              className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-7 py-3.5 text-sm font-extrabold text-slate-700 shadow-soft dark:border-white/10 dark:bg-slate-900 dark:text-slate-200"
            >
              DQ File Tracking
            </Link>
          </div>
          <p className="mt-4 text-sm text-slate-500 dark:text-slate-400">
            Send us your driver roster — we&apos;ll import everything free within 48 hours.
          </p>
        </div>
      </section>

      <FaqSection faqs={faqs} lede="The DQ file questions safety managers ask us most." />

      <PageCTA
        title="Never Assemble a DQ File in a Panic Again"
        copy="Every driver file complete, current, and producible on demand. Try CertTracker free for 14 days — no credit card."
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
              { '@type': 'ListItem', position: 3, name: 'Driver Qualification File Checklist' },
            ],
          }),
        }}
      />
    </>
  )
}

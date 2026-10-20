import type { Metadata } from 'next'
import Link from 'next/link'
import { Navbar } from '@/components/marketing/navbar'
import { Footer } from '@/components/marketing/footer'
import { PageHero, PageCTA, SectionHead, SoftCard } from '@/components/marketing/soft'
import { FaqSection, FaqJsonLd } from '@/components/marketing/faq-section'
import { CheckCircle, ArrowRight, AlertTriangle, Clock } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Driver Qualification File (DQF) Tracking: What 49 CFR 391.51 Requires (2026)',
  description:
    'Every motor carrier must keep a driver qualification file per driver under 49 CFR 391.51. See the current required contents, the 3-year retention rule, and how to keep every DQF audit-ready automatically.',
  alternates: {
    canonical: 'https://getcerttracker.com/trucking/driver-qualification-file-tracking',
  },
  openGraph: {
    title: 'Driver Qualification File (DQF) Tracking Guide (2026)',
    description:
      'The current §391.51(b) checklist — including the item FMCSA removed in 2022 that old checklists still show — plus retention rules and audit penalties.',
    url: 'https://getcerttracker.com/trucking/driver-qualification-file-tracking',
  },
  keywords: [
    'driver qualification file tracking',
    'DQF requirements 391.51',
    'driver qualification file checklist',
    'DQ file audit',
    'FMCSA driver file requirements',
  ],
}

const whatToTrack = [
  {
    title: 'Application & hire MVR',
    description: 'The driver’s employment application (completed per §391.21) and the motor vehicle record pulled from the licensing authority at hire (§391.23). These two documents open every file — a gap here fails the file before an auditor reads further.',
  },
  {
    title: 'Road test certificate or equivalent',
    description: 'The certificate of the driver’s road test (§391.31), a copy of the license or certificate accepted as equivalent (§391.33), or — for exempt drivers — the carrier’s written statement and the driver’s certification under §391.44(d).',
  },
  {
    title: 'Annual MVR & annual review note',
    description: 'Every year: a fresh MVR from the licensing authority (§391.25(a)) and a dated note showing the carrier reviewed that record (§391.25(c)). Two separate deadlines per driver, every year — the pair most small fleets miss.',
  },
  {
    title: 'Medical qualification evidence',
    description: 'The medical examiner’s certificate — or, for CDL holders, the CDLIS MVR from the licensing state showing medical status (the paper-copy allowance ended June 22, 2025). Include any FMCSA medical variance documentation.',
  },
  {
    title: 'SPE certificate, exemptions & registry note',
    description: 'A Skill Performance Evaluation certificate or Medical Exemption document where applicable, plus the note verifying the medical examiner was listed on the National Registry of Certified Medical Examiners.',
  },
  {
    title: 'Retention clock on every file',
    description: 'The DQ file must be kept for the driver’s entire employment plus three years (§391.51(c)). Annual MVRs, review notes, medical records, variances, and registry notes may be purged three years after execution (§391.51(d)) — track both clocks.',
  },
]

const faqs = [
  {
    q: 'What must a driver qualification file contain in 2026?',
    a: 'Under the current 49 CFR 391.51(b): the employment application; the hire MVR; the road test certificate or equivalent; the annual MVR; the annual review note; medical evidence (the examiner’s certificate, or the CDLIS MVR for CDL drivers); any SPE certificate or medical exemption; and the National Registry verification note. Note what is NOT on the list: the annual certification of violations — FMCSA removed it in 2022, though many older checklists (including some vendors’) still include it.',
  },
  {
    q: 'How long must DQ files be kept?',
    a: 'For as long as the driver is employed by the carrier, plus three years after employment ends (§391.51(c)). Certain items — annual MVRs, annual review notes, medical certificates or CDLIS records, variances, and registry notes — may be removed three years after their execution date (§391.51(d)). Terminated drivers’ files are a common audit failure because they get archived and forgotten.',
  },
  {
    q: 'What happens if DQ files are incomplete in an FMCSA audit?',
    a: 'DQ file failures are typically recordkeeping violations, penalized at up to $1,584 per day the violation continues, capped at $15,846 per violation (49 CFR Part 386, Appendix B) — and a compliance review rarely finds just one file out of order. Systematic gaps can also contribute to a conditional or unsatisfactory safety rating.',
  },
  {
    q: 'Is the Clearinghouse query record part of the DQ file?',
    a: 'Not under §391.51 — Clearinghouse queries live under 49 CFR 382.701, with their own rules: a full query before the driver’s first safety-sensitive work, and at least one query every year (a limited query counts, with a full query within 24 hours if it returns information). Consent records must be kept 3 years. Most fleets track both files side by side, which is how CertTracker’s DOT pack is organized.',
  },
  {
    q: 'How is this different from a spreadsheet or a filing cabinet?',
    a: 'A DQ file is eight documents on three different clocks (hire, annual, and expiry), per driver. Spreadsheets do not chase anyone. CertTracker tracks every item per driver, reminds you and the driver at 90, 60, 30, 7, and 1 day before anything lapses, stores the documents in the file, and generates the audit-ready report in one click.',
  },
]

export default function DqfTrackingPage() {
  return (
    <>
      <Navbar />
      <main id="main-content">
        <PageHero
          pill="DQF Tracking"
          title="A DQ file is eight documents on three clocks. Per driver."
          lede="49 CFR 391.51 requires a complete driver qualification file for every driver you employ — kept for employment plus three years. Track every item, every deadline, and every renewal in one place, with automatic reminders before an auditor finds the gap."
          primaryCta={{ label: <>Start free trial <ArrowRight className="h-4 w-4" /></>, href: '/signup' }}
          secondaryCta={{ label: 'See trucking tracking', href: '/trucking' }}
        />

        <section className="mx-auto max-w-4xl px-4 sm:px-6 py-16">
          <div className="rounded-[2rem] border border-amber-200 bg-amber-50 p-6 dark:border-amber-500/20 dark:bg-amber-500/10">
            <div className="flex items-start gap-4">
              <AlertTriangle className="h-6 w-6 shrink-0 text-amber-600 dark:text-amber-400" />
              <div>
                <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">The checklist trap most fleets fall into</h2>
                <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">
                  FMCSA removed the annual certification of violations from §391.51 in 2022 — yet older DQF checklists,
                  including at least one major vendor’s, still list it as required. Fleets waste effort collecting a
                  document the regulation no longer asks for, while missing the items that replaced it: the CDLIS
                  medical record for CDL drivers (paper copies stopped counting in June 2025) and the National
                  Registry verification note. Track the current rule, not a photocopy of the old one.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-4 sm:px-6 pb-16">
          <SectionHead
            pill="What to track"
            title="The current §391.51(b) contents, organized"
            lede="Six groups of documents and deadlines make up a complete, audit-ready driver qualification file."
          />
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {whatToTrack.map((item) => (
              <SoftCard key={item.title} className="p-6">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-400">
                  <CheckCircle className="h-5 w-5" />
                </span>
                <h3 className="mt-4 text-base font-extrabold text-slate-900 dark:text-white">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-500 dark:text-slate-400">{item.description}</p>
              </SoftCard>
            ))}
            <SoftCard className="p-6 border-indigo-200 dark:border-indigo-500/20 bg-indigo-50/50 dark:bg-indigo-500/5">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-indigo-100 text-indigo-600 dark:bg-indigo-500/15 dark:text-indigo-400">
                <Clock className="h-5 w-5" />
              </span>
              <h3 className="mt-4 text-base font-extrabold text-slate-900 dark:text-white">Automate the whole file</h3>
              <p className="mt-2 text-sm leading-6 text-slate-500 dark:text-slate-400">
                CertTracker’s DOT compliance pack creates every driver file with the current §391.51 items,
                reminds at 90, 60, 30, 7, and 1 day before anything lapses, and flags missing documents
                before an auditor does.
              </p>
              <Link href="/signup" className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-indigo-600 dark:text-indigo-400 hover:underline">
                Try it free <ArrowRight className="h-4 w-4" />
              </Link>
            </SoftCard>
          </div>
        </section>

        <section className="mx-auto max-w-4xl px-4 sm:px-6 pb-16">
          <FaqSection faqs={faqs} />
        </section>

        <PageCTA
          title="Every DQ file complete, current, and audit-ready"
          copy="Import your driver list, and CertTracker builds each file against the current §391.51 — then keeps it that way."
        />
      </main>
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
              { '@type': 'ListItem', position: 2, name: 'Trucking', item: 'https://getcerttracker.com/trucking' },
              { '@type': 'ListItem', position: 3, name: 'Driver Qualification File Tracking', item: 'https://getcerttracker.com/trucking/driver-qualification-file-tracking' },
            ],
          }),
        }}
      />
    </>
  )
}

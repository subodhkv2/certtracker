import type { Metadata } from 'next'
import Link from 'next/link'
import { Navbar } from '@/components/marketing/navbar'
import { Footer } from '@/components/marketing/footer'
import { PageHero, PageCTA, SectionHead, SoftCard } from '@/components/marketing/soft'
import { FaqSection, FaqJsonLd } from '@/components/marketing/faq-section'
import { CheckCircle, ArrowRight, AlertTriangle } from 'lucide-react'

export const metadata: Metadata = {
  title: 'DOT Medical Card Tracking Guide for Trucking Companies (2026)',
  description:
    'The DOT medical card tracking guide: Medical Examiner\u2019s Certificate validity (2 years, shorter for some conditions), the National Registry examiner rule, the DQ file record, the CDLIS/state record, and the renewal workflow that keeps drivers legal.',
  alternates: {
    canonical: 'https://getcerttracker.com/guides/dot-medical-card-tracking',
  },
  openGraph: {
    title: 'DOT Medical Card Tracking Guide for Trucking Companies (2026)',
    description:
      'A driver with an expired medical card is not legally qualified to drive — even if the CDL itself is current. Track every card, every cycle, every driver.',
    url: 'https://getcerttracker.com/guides/dot-medical-card-tracking',
  },
  keywords: [
    'DOT medical card tracking',
    'medical examiner certificate renewal',
    'DOT physical expiration tracking',
    'CDL medical card validity',
    'FMCSA medical certificate requirements',
  ],
}

const checklistSections = [
  {
    title: 'What the Card Is — and Why Its Clock Is Separate',
    regulation: '49 CFR Part 391 · FMCSA Medical Program',
    items: [
      'Every CDL holder must maintain a valid DOT medical certificate (Medical Examiner\u2019s Certificate, or MEC) — the CDL alone does not qualify a driver',
      'An expired medical card means the driver is not legally qualified to operate a commercial vehicle, even if the CDL itself has not expired',
      'The medical card, the CDL, and each endorsement run on different renewal cycles — track them as separate dates, never as one "license expiry"',
      'The DQ file must hold a current medical examiner\u2019s certificate — or, for CDL drivers, the CDLIS record showing medical status — plus any medical variance or Skill Performance Evaluation certificate',
    ],
  },
  {
    title: 'How Long Each Card Lasts',
    regulation: 'Standard & Shortened Certification Periods',
    items: [
      'Standard DOT medical cards are valid for up to two years',
      'Drivers with certain conditions — including diabetes, hypertension, and sleep apnea — may receive certificates valid for only one year or even shorter intervals',
      'Never assume "two years" for a driver: record the expiration date printed on that driver\u2019s actual certificate, not the standard cycle',
      'A driver whose condition changes at the next exam can come back with a shorter card than last time — the cycle must be re-read at every renewal',
    ],
  },
  {
    title: 'The Examiner and the State Record',
    regulation: 'National Registry of Certified Medical Examiners',
    items: [
      'The medical examiner must be listed on the FMCSA National Registry of Certified Medical Examiners — verify this and note it in the DQ file',
      'The examiner reports exam results to FMCSA, which then notifies the state DMV — the state record must show the driver as medically certified',
      'A card in the driver\u2019s wallet is not the whole record: confirm the state/CDLIS record reflects the new certification after each renewal',
      'If the state record does not update, the driver can be flagged at a roadside inspection despite holding a valid card — chase the mismatch immediately',
    ],
  },
  {
    title: 'The Renewal Workflow That Prevents Groundings',
    regulation: 'Practical Process (Not a Regulation)',
    items: [
      'Begin the renewal process at least 60 days before expiration — exams, examiner availability, and state-record updates all take time',
      'Book the exam with a National Registry examiner and confirm the appointment, rather than leaving the driver to arrange it alone',
      'On renewal day, collect the new certificate, file it in the DQ file, and update the tracked expiration date the same day',
      'Verify the state/CDLIS record shows the new medical status before the old card expires — not after a driver is already stopped',
      'Remind at 90, 60, 30, 7, and 1 day out, so a card expiring next week is never a surprise to dispatch',
    ],
  },
]

const traps = [
  {
    title: '"His CDL is good until 2028" — and his card expired last month',
    body: 'The most common medical-card failure is treating the CDL date as the driver\u2019s qualification date. The two clocks are independent. A driver with a current CDL and an expired medical card cannot legally drive, and dispatching them anyway is the violation auditors look for first.',
  },
  {
    title: 'The short card nobody re-read',
    body: 'A driver who had a 2-year card last time can return from the exam with a 1-year or shorter card because of a condition like hypertension. If the file still says "2 years from last exam," the driver silently goes out of qualification months before anyone notices.',
  },
  {
    title: 'Card renewed, state record stale',
    body: 'The examiner reports to FMCSA and FMCSA notifies the state — but the chain can lag or break. A driver stopped roadside is judged on the record the officer sees, not the card in the glove box. Verify the state record after every renewal.',
  },
  {
    title: 'Renewal left to the driver, deadline left to chance',
    body: 'Drivers are on the road; exams need appointments; examiners have schedules. A renewal process that starts when the card is already expired is not a process. Sixty days of lead time is what turns renewals from emergencies into routine.',
  },
]

const faqs = [
  {
    q: 'How long is a DOT medical card valid?',
    a: 'Up to two years as standard. But drivers with certain conditions — such as diabetes, hypertension, or sleep apnea — may receive certificates valid for only one year or even shorter. Always track the expiration date on the individual driver\u2019s certificate, not the standard cycle.',
  },
  {
    q: 'Can a driver drive with a current CDL but an expired medical card?',
    a: 'No. An expired medical card means the driver is not legally qualified to operate a commercial vehicle, even if the CDL itself is still valid. The driver cannot legally operate until the medical certification is renewed and on record.',
  },
  {
    q: 'What happens if a carrier dispatches a driver with an expired medical card?',
    a: 'It is one of the most common and costly audit findings. FMCSA civil penalties for a driver operating with an expired medical card run up to $19,246 per violation in the figures cited across our compliance guides — and those figures are adjusted annually for inflation, so treat them as a floor for the risk, not a ceiling. The driver must also be pulled from service until qualified again.',
  },
  {
    q: 'Does the medical examiner have to be on the National Registry?',
    a: 'Yes — the examiner must be listed on the FMCSA National Registry of Certified Medical Examiners, and the DQ file should note that verification. The examiner reports results to FMCSA, which notifies the state DMV, so the state/CDLIS record should also be checked after each renewal.',
  },
  {
    q: 'When should the renewal process start?',
    a: 'At least 60 days before expiration. That leaves room for the exam appointment, any follow-up the examiner requires, and the state-record update — and it means a problem found at the exam does not immediately become a grounded driver.',
  },
  {
    q: 'How can software help with DOT medical card tracking?',
    a: 'CertTracker keeps every driver\u2019s medical card expiration as its own tracked date — separate from the CDL and each endorsement — with the DQ file record attached, and sends email + SMS reminders at 90, 60, 30, 7, and 1 day out, so renewals start 60 days early instead of the week the card dies.',
  },
]

export default function DotMedicalCardGuidePage() {
  return (
    <>
      <Navbar />

      <PageHero
        pill="Guide · Trucking · Updated November 2026"
        title="DOT Medical Card Tracking Guide"
        lede="A driver with an expired medical card is not legally qualified to drive — even if the CDL itself is current. Every cycle, every record, and the renewal workflow that keeps your fleet moving."
        secondaryCta={{ label: 'CertTracker for trucking', href: '/trucking' }}
      />

      {/* Checklist */}
      <section className="bg-gradient-to-b from-white to-indigo-50/50 py-20 dark:from-slate-950 dark:to-indigo-950/30 sm:py-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <SectionHead
            pill="The guide"
            title="What to Track, and When to Act"
            lede="If an auditor asked for every driver\u2019s medical status tomorrow, could you prove it from one place?"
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
            pill="Where carriers get caught"
            title="4 Tracking Failures Behind Most Medical-Card Findings"
            lede="The exam usually happened. The date, the record, or the follow-through is what fails."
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
            title="One Date per Driver, Watched Automatically"
            lede="CertTracker tracks each driver\u2019s medical card on its own cycle — separate from the CDL and endorsements — and reminds you at 90, 60, 30, 7, and 1 day out."
          />
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/signup"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 px-7 py-3.5 text-sm font-extrabold text-white shadow-soft-lg transition-transform hover:scale-[1.02]"
            >
              Start Free 14-Day Trial <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/trucking/dot-medical-card-tracking"
              className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-7 py-3.5 text-sm font-extrabold text-slate-700 shadow-soft dark:border-white/10 dark:bg-slate-900 dark:text-slate-200"
            >
              DOT Medical Card Tracking
            </Link>
          </div>
          <p className="mt-4 text-sm text-slate-500 dark:text-slate-400">
            Send us your driver roster — we&apos;ll import everything free within 48 hours.
          </p>
        </div>
      </section>

      <FaqSection faqs={faqs} lede="The medical-card questions fleet managers ask us most." />

      <PageCTA
        title="No More Grounded Drivers Over a Date"
        copy="Every driver\u2019s medical card current, documented, and producible on demand. Try CertTracker free for 14 days — no credit card."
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
              { '@type': 'ListItem', position: 3, name: 'DOT Medical Card Tracking' },
            ],
          }),
        }}
      />
    </>
  )
}

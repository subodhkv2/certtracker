import type { Metadata } from 'next'
import Link from 'next/link'
import { Navbar } from '@/components/marketing/navbar'
import { Footer } from '@/components/marketing/footer'
import { PageHero, PageCTA, SectionHead, SoftCard } from '@/components/marketing/soft'
import { FaqSection, FaqJsonLd } from '@/components/marketing/faq-section'
import { CheckCircle, ArrowRight, AlertTriangle } from 'lucide-react'

export const metadata: Metadata = {
  title: 'HAZMAT Endorsement Tracking Guide for Trucking Companies (2026)',
  description:
    'The HAZMAT endorsement tracking guide: the H endorsement, the TSA security threat assessment every 5 years, the 30–60 day TSA process, the state knowledge test, and the renewal timeline that keeps hazmat drivers rolling.',
  alternates: {
    canonical: 'https://getcerttracker.com/guides/hazmat-endorsement-tracking',
  },
  openGraph: {
    title: 'HAZMAT Endorsement Tracking Guide for Trucking Companies (2026)',
    description:
      'HAZMAT is the endorsement most often missed — because it has two renewals, not one, and the TSA half takes weeks. Track both clocks or park the truck.',
    url: 'https://getcerttracker.com/guides/hazmat-endorsement-tracking',
  },
  keywords: [
    'HAZMAT endorsement tracking',
    'hazmat endorsement renewal TSA',
    'CDL H endorsement requirements',
    'TSA security threat assessment renewal',
    'hazmat driver compliance tracking',
  ],
}

const checklistSections = [
  {
    title: 'What the H Endorsement Is',
    regulation: 'CDL Endorsement H · TSA Security Threat Assessment',
    items: [
      'The H endorsement on a CDL authorizes the driver to transport hazardous materials — it is an addition to the CDL, not a standalone license',
      'Other endorsements run on their own cycles too: N (tank vehicles), P (passenger), S (school bus), T (double/triple trailers) — and X is the combination of H and N',
      'Because X combines H and N, an H renewal problem is also an X problem — track the combination, not just the letter',
      'A driver whose H endorsement has lapsed cannot legally haul a hazmat load, even if the CDL and medical card are both current',
    ],
  },
  {
    title: 'The Two Renewals HAZMAT Actually Has',
    regulation: 'State Knowledge Test + TSA Assessment',
    items: [
      'HAZMAT renewal has two parts: the state CDL knowledge test and the separate TSA security threat assessment — completing one does not complete the other',
      'The TSA security threat assessment must be renewed every 5 years, in addition to the standard CDL renewal cycle',
      'The TSA process alone takes 30–60 days — it is the long pole in every HAZMAT renewal, and it cannot be rushed at the end',
      'Record both dates per driver: the TSA assessment date and the state endorsement date — a single "HAZMAT expiry" hides whichever one lapses first',
    ],
  },
  {
    title: 'The Renewal Timeline That Works',
    regulation: 'Practical Process (Not a Regulation)',
    items: [
      'Start the TSA renewal well before expiration — with a 30–60 day TSA process, starting 90 days out is the practical minimum, not paranoia',
      'Confirm the TSA assessment is approved before booking the state test, so the driver is not sent to the DMV for a test that cannot yet be issued',
      'On approval, collect the updated endorsement record, file it in the DQ file, and update both tracked dates the same day',
      'While a renewal is pending, plan that driver on non-hazmat freight — a hazmat load assigned to a driver mid-renewal is a dispatch error waiting for an inspection',
      'Remind at 90, 60, 30, 7, and 1 day out on both clocks, so the TSA clock is never discovered at the 7-day reminder',
    ],
  },
  {
    title: 'What Goes in the File',
    regulation: 'DQ File · 49 CFR Part 391',
    items: [
      'The DQ file must show the driver\u2019s CDL class and current endorsements, verified before hire and on every renewal',
      'Keep the TSA assessment approval and the updated endorsement record with the DQ file — not in the driver\u2019s cab or a dispatcher\u2019s inbox',
      'The DOT medical card sits in the same file but on its own cycle — a hazmat driver has three independent clocks: CDL, medical card, and H endorsement',
      'At audit time, the question is never "does he haul hazmat?" — it is "prove every hazmat driver was endorsed on the day of every hazmat load"',
    ],
  },
]

const traps = [
  {
    title: 'The TSA clock nobody tracked',
    body: 'Carriers track the CDL renewal and assume the endorsement follows it. It does not. The TSA assessment runs on its own 5-year cycle, and when it lapses the driver is grounded from hazmat freight immediately — no grace period in the dispatch plan.',
  },
  {
    title: 'Starting the TSA process 30 days out',
    body: 'The TSA process alone takes 30–60 days. A renewal started a month before expiration is a coin flip: if it lands on day 61, the driver sat idle for a month and the hazmat customer found another carrier. Ninety days of lead time is the cheap insurance.',
  },
  {
    title: 'One date for a two-part renewal',
    body: 'A single "HAZMAT expires" field hides the part that lapses first. The state test can be done and the TSA assessment still pending — or the reverse. Two dates, two reminders, or the file lies to you.',
  },
  {
    title: 'The X endorsement surprise',
    body: 'X is H plus N combined. A driver running tank-hazmat loads on an X endorsement loses both halves when the H side lapses. If your roster only says "X," the H clock inside it is invisible until it bites.',
  },
]

const faqs = [
  {
    q: 'How often must a HAZMAT endorsement be renewed?',
    a: 'The TSA security threat assessment behind the H endorsement must be renewed every 5 years, in addition to the standard CDL renewal. The state knowledge test follows the state\u2019s CDL cycle — track both dates, because they are not the same renewal.',
  },
  {
    q: 'How long does the TSA HAZMAT renewal take?',
    a: 'The TSA process alone takes 30–60 days. That is why renewals should start well before expiration — 90 days out is the practical minimum — rather than in the final month, when any delay grounds the driver from hazmat freight.',
  },
  {
    q: 'Can a driver haul hazmat with a current CDL but a lapsed H endorsement?',
    a: 'No. Without a current H endorsement, the driver cannot legally transport hazardous materials, even if the CDL and DOT medical card are both valid. Missing the renewal grounds the driver from hazmat loads immediately.',
  },
  {
    q: 'What is the X endorsement?',
    a: 'X is the combination endorsement of H (hazardous materials) and N (tank vehicles). Because it bundles H, an H renewal lapse affects the X endorsement too — track the H clock inside every X, not just the letter on the license.',
  },
  {
    q: 'What should be in the driver\u2019s file for HAZMAT?',
    a: 'The DQ file should show the CDL class and current endorsements, the TSA assessment approval, and the updated endorsement record — alongside the medical card on its own cycle. At audit, you must be able to prove each hazmat driver was endorsed on the day of each hazmat load.',
  },
  {
    q: 'How can software help with HAZMAT endorsement tracking?',
    a: 'CertTracker tracks the TSA assessment date and the state endorsement date as two separate clocks per driver — alongside the CDL and medical card — and sends email + SMS reminders at 90, 60, 30, 7, and 1 day out, so a 30–60 day TSA process is never started in the final month.',
  },
]

export default function HazmatEndorsementGuidePage() {
  return (
    <>
      <Navbar />

      <PageHero
        pill="Guide · Trucking · Updated November 2026"
        title="HAZMAT Endorsement Tracking Guide"
        lede="HAZMAT is the endorsement most often missed — because it has two renewals, not one, and the TSA half takes weeks. Track both clocks or park the truck."
        secondaryCta={{ label: 'CertTracker for trucking', href: '/trucking' }}
      />

      {/* Checklist */}
      <section className="bg-gradient-to-b from-white to-indigo-50/50 py-20 dark:from-slate-950 dark:to-indigo-950/30 sm:py-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <SectionHead
            pill="The guide"
            title="What to Track, and When to Start"
            lede="If a hazmat customer asked you to prove every driver\u2019s endorsement tomorrow, could you — for every load?"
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
            title="4 Tracking Failures Behind Most HAZMAT Groundings"
            lede="The driver usually qualified. The second clock is what fails."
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
            title="Two Clocks per Driver, Watched Automatically"
            lede="CertTracker tracks the TSA assessment and the state endorsement separately — plus the CDL and medical card — and reminds you at 90, 60, 30, 7, and 1 day out."
          />
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/signup"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 px-7 py-3.5 text-sm font-extrabold text-white shadow-soft-lg transition-transform hover:scale-[1.02]"
            >
              Start Free 14-Day Trial <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/guides/dot-medical-card-tracking"
              className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-7 py-3.5 text-sm font-extrabold text-slate-700 shadow-soft dark:border-white/10 dark:bg-slate-900 dark:text-slate-200"
            >
              DOT Medical Card Guide
            </Link>
          </div>
          <p className="mt-4 text-sm text-slate-500 dark:text-slate-400">
            Send us your driver roster — we&apos;ll import everything free within 48 hours.
          </p>
        </div>
      </section>

      <FaqSection faqs={faqs} lede="The HAZMAT questions fleet managers ask us most." />

      <PageCTA
        title="No More Hazmat Loads Without a Legal Driver"
        copy="Every endorsement current, documented, and producible on demand. Try CertTracker free for 14 days — no credit card."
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
              { '@type': 'ListItem', position: 3, name: 'HAZMAT Endorsement Tracking' },
            ],
          }),
        }}
      />
    </>
  )
}

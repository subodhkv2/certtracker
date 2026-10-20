import type { Metadata } from 'next'
import Link from 'next/link'
import { Navbar } from '@/components/marketing/navbar'
import { Footer } from '@/components/marketing/footer'
import { PageHero, PageCTA, SectionHead, SoftCard } from '@/components/marketing/soft'
import { FaqSection, FaqJsonLd } from '@/components/marketing/faq-section'
import { CheckCircle, ArrowRight, AlertTriangle, Clock } from 'lucide-react'

export const metadata: Metadata = {
  title: 'DOT Medical Card Expiration Tracking for Fleets (2026)',
  description:
    'A DOT medical certificate is valid for up to 24 months — less when the examiner requires monitoring. Track every driver’s medical card expiry, get reminders months ahead, and never ground a driver over a lapsed card.',
  alternates: {
    canonical: 'https://getcerttracker.com/trucking/dot-medical-card-tracking',
  },
  openGraph: {
    title: 'DOT Medical Card Tracking for Trucking Companies (2026)',
    description:
      'Per-driver medical card expiry tracking with 90/60/30/7/1-day reminders, CDLIS status notes for CDL drivers, and paper records for non-CDL drivers.',
    url: 'https://getcerttracker.com/trucking/dot-medical-card-tracking',
  },
  keywords: [
    'DOT medical card expiration tracking',
    'medical certificate expiry reminders',
    'CDL medical card renewal',
    'DOT physical tracking software',
    'FMCSA medical certification',
  ],
}

const whatToTrack = [
  {
    title: 'The exact expiry date, per driver',
    description: 'A medical certificate is valid for up to 24 months — but the date on the card is the only date that matters, and it differs for every driver. Track the certificate’s own expiry, not a fleet-wide anniversary.',
  },
  {
    title: 'Shorter monitoring periods',
    description: 'Examiners issue shorter certificates when a condition needs monitoring — commonly 12 months, sometimes as short as 3. Drivers certified under the insulin-treated diabetes or alternative vision standards are capped at 12 months. Your tracker must handle every interval.',
  },
  {
    title: 'National Registry examiner verification',
    description: 'The exam only counts if the medical examiner was listed on the National Registry of Certified Medical Examiners. Record and keep the verification note in the driver’s qualification file (§391.51(b)).',
  },
  {
    title: 'CDLIS medical status for CDL drivers',
    description: 'For CDL holders, medical status rides on the state driving record: examiners now transmit results electronically under FMCSA’s NRII rule (in effect June 2025), and the carrier’s file needs the CDLIS MVR showing that status — not just a paper copy.',
  },
  {
    title: 'Paper certificate for non-CDL drivers',
    description: 'Non-CDL drivers still carry the paper medical certificate, and the carrier keeps a copy in the DQ file. Track both the document and the date — a missing copy is a finding even when the card itself is valid.',
  },
  {
    title: 'A renewal buffer, not a deadline scramble',
    description: 'Exams need scheduling, and borderline results need follow-ups. Fleets that book renewals 60–90 days out never lose a driver-day; fleets that notice at expiry lose both. Track the appointment, not just the expiry.',
  },
]

const faqs = [
  {
    q: 'How long is a DOT medical card valid?',
    a: 'Up to 24 months. The medical examiner may issue a shorter certificate when a condition requires monitoring — commonly 12 months, and as short as 3 months. Drivers certified under the insulin-treated diabetes standard or the alternative vision standard are limited to 12-month certificates. FMCSA’s rule is simple: renew before the date printed on the certificate.',
  },
  {
    q: 'What happens if a driver’s medical card expires?',
    a: 'The driver may not legally operate a commercial motor vehicle until re-examined, and can be placed out of service at roadside. For CDL holders, an expired or missing medical status marks the driver “not-certified” and the state licensing agency begins downgrading the CDL — which takes far longer to restore than the exam would have. The carrier also faces recordkeeping and safety-violation exposure in any audit that follows.',
  },
  {
    q: 'Who needs a DOT medical card?',
    a: 'Interstate commercial motor vehicle drivers who need a medical examiner’s certificate under 49 CFR 391.41 — in practice, CDL drivers and most non-CDL drivers operating vehicles over 10,001 lbs GVWR in interstate commerce. The exam must be performed by a medical examiner listed on the National Registry.',
  },
  {
    q: 'Do CDL drivers still carry a paper medical card?',
    a: 'Since FMCSA’s Medical Examiner’s Certification Integration (NRII) rule took effect in June 2025, examiners transmit results electronically to the state, and the CDL driver’s medical status lives on the driving record — carriers document it in the DQ file with the CDLIS MVR. Non-CDL drivers still carry the paper certificate. Either way, the expiry date has to be tracked: the electronic record does not remind anyone.',
  },
  {
    q: 'How does CertTracker track medical cards?',
    a: 'Each driver’s certificate gets its own expiry date and document copy in their qualification file. CertTracker reminds the driver and your safety team by email and SMS at 90, 60, 30, 7, and 1 day before expiry, flags lapsed cards on the compliance dashboard, and includes medical status in one-click audit reports. Photograph a new card and the AI scanner fills in the dates.',
  },
]

export default function DotMedicalCardTrackingPage() {
  return (
    <>
      <Navbar />
      <main id="main-content">
        <PageHero
          pill="Medical Card Tracking"
          title="A lapsed medical card grounds the driver. The reminder should land months earlier."
          lede="Every driver’s medical certificate expires on its own date — 24 months, 12 months, sometimes 3. Track each one with reminders at 90, 60, 30, 7, and 1 day, and never lose a truck-day to a card nobody saw coming."
          primaryCta={{ label: <>Start free trial <ArrowRight className="h-4 w-4" /></>, href: '/signup' }}
          secondaryCta={{ label: 'See trucking tracking', href: '/trucking' }}
        />

        <section className="mx-auto max-w-4xl px-4 sm:px-6 py-16">
          <div className="rounded-[2rem] border border-amber-200 bg-amber-50 p-6 dark:border-amber-500/20 dark:bg-amber-500/10">
            <div className="flex items-start gap-4">
              <AlertTriangle className="h-6 w-6 shrink-0 text-amber-600 dark:text-amber-400" />
              <div>
                <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">The expiry is not the deadline — the exam is</h2>
                <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">
                  A medical certificate does not renew itself on its expiry date. The driver has to book an exam with a
                  National Registry-listed examiner, and a borderline blood-pressure or vision result can mean a short
                  follow-up certificate instead of a clean two years. For CDL drivers, a lapsed status also starts a
                  state downgrade of the license itself. Fleets that start renewals 60–90 days out never face any of
                  this — fleets that track the expiry date alone meet all three problems at once.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-4 sm:px-6 pb-16">
          <SectionHead
            pill="What to track"
            title="Six things per driver’s medical certification"
            lede="The card is one document. The compliance around it is a small system."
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
              <h3 className="mt-4 text-base font-extrabold text-slate-900 dark:text-white">Automate the reminders</h3>
              <p className="mt-2 text-sm leading-6 text-slate-500 dark:text-slate-400">
                Set each driver’s certificate date once. CertTracker reminds the driver and your team at 90, 60, 30,
                7, and 1 day — by email and SMS — and flags anything lapsed on the dashboard until it is renewed.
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
          title="Never ground a driver over a medical card again"
          copy="Import your driver list, set each certificate date, and let the reminders run themselves."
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
              { '@type': 'ListItem', position: 3, name: 'DOT Medical Card Tracking', item: 'https://getcerttracker.com/trucking/dot-medical-card-tracking' },
            ],
          }),
        }}
      />
    </>
  )
}

import type { Metadata } from 'next'
import Link from 'next/link'
import { Navbar } from '@/components/marketing/navbar'
import { Footer } from '@/components/marketing/footer'
import { PageHero, PageCTA, SectionHead, SoftCard } from '@/components/marketing/soft'
import { FaqSection, FaqJsonLd } from '@/components/marketing/faq-section'
import { CheckCircle, ArrowRight, AlertTriangle, Forklift } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Forklift Certification Tracking Software (OSHA 1910.178)',
  description:
    'OSHA 1910.178(l) requires employers to certify every forklift operator\u2019s training and evaluation — with 3-year refresher evaluations. Here\u2019s how to track it all and stay inspection-ready.',
  alternates: {
    canonical: 'https://getcerttracker.com/construction/forklift-certification-tracking',
  },
  openGraph: {
    title: 'Forklift Certification Tracking Software (OSHA 1910.178)',
    description:
      'Track every operator\u2019s training date, evaluation date, and 3-year refresher — with the exact records an OSHA inspector asks for.',
    url: 'https://getcerttracker.com/construction/forklift-certification-tracking',
  },
  keywords: [
    'forklift certification tracking software',
    'OSHA forklift certification requirements',
    'forklift operator training records',
    'OSHA 1910.178 compliance',
    'forklift refresher training tracking',
  ],
}

const checklistItems = [
  'Every operator has a certification record with all four OSHA-required elements: operator name, training date, evaluation date, and the identity of the trainer/evaluator',
  'Initial training covers both truck-related topics (controls, capacity, stability) and workplace-related topics (surfaces, ramps, pedestrian traffic) per 1910.178(l)(3)',
  'Each operator was evaluated operating the truck in the workplace before working independently',
  'Refresher training and evaluation are scheduled at least once every 3 years for every operator — 1910.178(l)(4)(iii)',
  'Refresher triggers are tracked as events: unsafe operation observed, accident or near-miss, assignment to a different truck type, or changed workplace conditions',
  'Certification records are retained and producible on demand — this is the first thing an OSHA inspector asks to see',
  'Reminders go out at 90, 60, and 30 days before each 3-year refresher deadline, so no operator ever works past their evaluation date',
]

const inspectorReality = [
  {
    title: '"Show me the certification records"',
    body: 'This is the opening move of a powered-industrial-truck inspection. Under 1910.178(l)(6), the record must show the operator\u2019s name, the training date, the evaluation date, and who performed the training/evaluation. A missing element is a citable gap.',
  },
  {
    title: 'The 3-year refresher clock',
    body: 'Refresher training and evaluation are required at least every 3 years — but the clock is per operator, not per company. With staggered hire dates, deadlines scatter across the calendar. Spreadsheets lose track; inspectors don\u2019t.',
  },
  {
    title: 'Event-triggered refreshers get forgotten',
    body: 'An operator has a near-miss on Tuesday and needs refresher training — but if nobody logs the trigger, it never happens. The standard requires it; your system has to capture the event and schedule the retraining.',
  },
  {
    title: 'Different truck, same operator, new requirement',
    body: 'Moving an operator from a sit-down counterbalance to a reach truck or order picker triggers refresher training on the new equipment. Equipment assignments change constantly on jobsites — the training record has to keep up.',
  },
]

const faqs = [
  {
    q: 'What does OSHA 1910.178(l) require for forklift operators?',
    a: 'Employers must ensure each powered industrial truck operator is competent through training and evaluation, covering truck-related and workplace-related topics. The employer must then certify that each operator was trained and evaluated — the certification must include the operator\u2019s name, the training date, the evaluation date, and the identity of the person(s) who performed the training or evaluation.',
  },
  {
    q: 'How often is forklift refresher training required?',
    a: 'At least once every 3 years under 1910.178(l)(4)(iii). Refresher training is also required sooner when an operator is observed operating unsafely, is involved in an accident or near-miss, is assigned to a different truck, or when workplace conditions change.',
  },
  {
    q: 'What records will an OSHA inspector ask for?',
    a: 'The operator certification records required by 1910.178(l)(6): name, training date, evaluation date, and trainer/evaluator identity for each operator. Inspectors may also ask about your training program content and how you track the 3-year refresher cycle.',
  },
  {
    q: 'Does a forklift "license" expire?',
    a: 'OSHA doesn\u2019t issue licenses — the employer certifies the operator. But the certification goes stale: the 3-year refresher evaluation is mandatory, and any of the trigger events (unsafe operation, incident, new truck, new conditions) requires retraining regardless of the calendar.',
  },
  {
    q: 'How does tracking software help with 1910.178 compliance?',
    a: 'It stores the complete certification record for every operator, watches each individual 3-year refresher deadline with automatic reminders at 90, 60, 30, 7, and 1 day out, logs event-triggered retraining, and produces the exact operator roster an inspector asks for — in one click instead of a filing-cabinet hunt.',
  },
]

export default function ForkliftCertificationTrackingPage() {
  return (
    <>
      <Navbar />

      <PageHero
        pill="Guide · Construction · Updated October 2026"
        title="Forklift Certification Tracking Software"
        lede="OSHA 1910.178(l) doesn\u2019t ask whether your operators are trained — it asks you to prove it, per operator, with four specific record elements. Here\u2019s the system that does."
        secondaryCta={{ label: 'CertTracker for construction', href: '/construction' }}
      />

      {/* Checklist */}
      <section className="bg-gradient-to-b from-white to-indigo-50/50 py-20 dark:from-slate-950 dark:to-indigo-950/30 sm:py-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <SectionHead
            pill="The compliance checklist"
            title="Forklift Compliance Checklist"
            lede="Built directly from 1910.178(l). If your records can\u2019t answer every item, an inspector will find the gap before you do."
          />
          <div className="mt-12">
            <SoftCard className="p-7 sm:p-8">
              <div className="flex flex-wrap items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-500 to-orange-600 text-white">
                  <Forklift className="h-5 w-5" />
                </span>
                <div>
                  <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">The 7-Point 1910.178 System</h2>
                  <p className="text-sm font-bold text-indigo-600 dark:text-indigo-400">OSHA 1910.178(l) · Powered industrial trucks</p>
                </div>
              </div>
              <ul className="mt-5 grid gap-2.5 md:grid-cols-2">
                {checklistItems.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-slate-600 dark:text-slate-300">
                    <CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                    {item}
                  </li>
                ))}
              </ul>
            </SoftCard>
          </div>
        </div>
      </section>

      {/* Inspector reality */}
      <section className="bg-white py-20 dark:bg-slate-950 sm:py-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <SectionHead
            pill="Inspection reality check"
            title="What an OSHA Inspector Actually Checks"
            lede="Four moments where missing records turn into citations. All four are tracking problems."
          />
          <div className="mt-12 grid gap-5 md:grid-cols-2">
            {inspectorReality.map((item) => (
              <SoftCard key={item.title} className="p-7">
                <div className="flex items-center gap-2.5">
                  <AlertTriangle className="h-5 w-5 shrink-0 text-amber-500" />
                  <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">{item.title}</h3>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-slate-500 dark:text-slate-400">{item.body}</p>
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
            title="Every Operator, Every Deadline, Every Record — Tracked"
            lede="CertTracker stores the full 1910.178(l)(6) certification record for each operator, reminds you at 90, 60, 30, 7, and 1 day before every 3-year refresher, and hands the inspector a complete roster in one click."
          />
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/signup"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 px-7 py-3.5 text-sm font-extrabold text-white shadow-soft-lg transition-transform hover:scale-[1.02]"
            >
              Start Free 14-Day Trial <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/construction"
              className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-7 py-3.5 text-sm font-extrabold text-slate-700 shadow-soft dark:border-white/10 dark:bg-slate-900 dark:text-slate-200"
            >
              CertTracker for Construction
            </Link>
          </div>
          <p className="mt-4 text-sm text-slate-500 dark:text-slate-400">
            Send us your operator list — we&apos;ll import every certification free within 24 hours.
          </p>
        </div>
      </section>

      <FaqSection faqs={faqs} lede="The 1910.178 questions safety managers ask us most." />

      <PageCTA
        title="Be Inspection-Ready Every Day"
        copy="One roster for every operator, every training date, every refresher deadline. Try it free for 14 days — no credit card."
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
              { '@type': 'ListItem', position: 2, name: 'Construction', item: 'https://getcerttracker.com/construction' },
              { '@type': 'ListItem', position: 3, name: 'Forklift Certification Tracking' },
            ],
          }),
        }}
      />
    </>
  )
}

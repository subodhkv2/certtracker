import type { Metadata } from 'next'
import Link from 'next/link'
import { Navbar } from '@/components/marketing/navbar'
import { Footer } from '@/components/marketing/footer'
import { PageHero, PageCTA, SectionHead, SoftCard } from '@/components/marketing/soft'
import { FaqSection, FaqJsonLd } from '@/components/marketing/faq-section'
import { CheckCircle, ArrowRight, AlertTriangle, HeartPulse } from 'lucide-react'

export const metadata: Metadata = {
  title: 'BLS & ACLS Certification Tracking for Healthcare Teams (2026)',
  description:
    'How hospitals and clinics track BLS and ACLS certifications: AHA 2-year renewal cycles, unit rosters, 90/60/30-day renewal alerts, and survey-ready compliance reports.',
  alternates: {
    canonical: 'https://getcerttracker.com/healthcare/bls-acls-tracking',
  },
  openGraph: {
    title: 'BLS & ACLS Certification Tracking for Healthcare Teams (2026)',
    description:
      'Never let a code-team member\u2019s card lapse — roster-by-unit tracking, renewal alerts, and Joint Commission\u2013ready reports.',
    url: 'https://getcerttracker.com/healthcare/bls-acls-tracking',
  },
  keywords: [
    'bls acls certification tracking',
    'BLS ACLS renewal tracking',
    'healthcare certification tracking software',
    'AHA BLS renewal reminders',
    'hospital staff certification tracking',
  ],
}

const checklistItems = [
  'Every clinical employee has a current AHA BLS card on file — verified at hire and on renewal (AHA cards are valid for 2 years)',
  'Code-team members, ICU, ED, and telemetry staff hold current ACLS cards matched to their role requirements',
  'Roster organized by unit and role, so you can see at a glance who needs BLS only vs. BLS + ACLS',
  'Renewal reminders go out at 90, 60, and 30 days — with escalation to the unit manager when a card is inside 30 days',
  'Renewal classes are scheduled before cards expire, not after — no gap in code-team coverage',
  'Expired cards trigger an immediate flag: the staff member is removed from code-team assignments until renewed',
  'Survey-ready report exports the full roster with card issue dates, expiry dates, and certifying body — on demand',
]

const lapseRisks = [
  {
    title: 'A lapsed provider can\u2019t respond to codes',
    body: 'Hospital policy typically requires current BLS/ACLS certification to participate in code response. When a card lapses unnoticed, a unit can discover mid-emergency that a responder isn\u2019t credentialed — exactly the moment you can\u2019t afford the surprise.',
  },
  {
    title: 'Joint Commission survey findings',
    body: 'Surveyors review staff competency records, including life-support certification. Gaps in BLS/ACLS documentation show up as findings under the Human Resources standards — and "we didn\u2019t know it expired" is not a defense.',
  },
  {
    title: 'New hires slip through the cracks',
    body: 'Cards verified at hire expire two years later — long after onboarding is forgotten. Without a central tracker, renewals depend on individual memory, and float or travel staff are the first to fall through.',
  },
  {
    title: 'Renewal classes fill up too late',
    body: 'AHA courses have limited seats. When you only notice expiries a week out, staff can\u2019t get into a class in time — and you\u2019re left covering shifts with a thinner code team.',
  },
]

const faqs = [
  {
    q: 'How long are AHA BLS and ACLS certifications valid?',
    a: 'American Heart Association BLS and ACLS provider cards are valid for 2 years from the issue date. Most employers require renewal before the expiry date — a lapsed card generally means the provider must retake the full course rather than a shorter renewal course, depending on employer policy.',
  },
  {
    q: 'Who needs ACLS vs. BLS in a hospital?',
    a: 'BLS is required for virtually all clinical staff. ACLS is typically required for staff who respond to codes or care for critically ill patients — ICU, emergency department, telemetry, cath lab, and rapid response teams. Requirements vary by facility policy and role, so your tracker should record which certifications each role requires.',
  },
  {
    q: 'What happens if a nurse\u2019s BLS card expires?',
    a: 'Most hospitals remove the staff member from assignments that require the certification — including code-team response — until the card is renewed. Beyond the staffing headache, expired certifications create documentation gaps that surveyors flag. The fix is catching expiries 90 days out, not the week of.',
  },
  {
    q: 'How does certification tracking software help healthcare teams?',
    a: 'It keeps one roster organized by unit and role, records every card\u2019s issue and expiry date, sends automatic renewal reminders at 90, 60, 30, 7, and 1 day out, and generates a survey-ready report showing every employee\u2019s certification status. Instead of a spreadsheet one educator maintains, the whole organization has live visibility.',
  },
  {
    q: 'Can we track PALS, NRP, and TNCC too?',
    a: 'Yes. The same system tracks any certification with an expiry date — PALS, NRP, TNCC, CEN, specialty certifications, licenses, and competencies. Each role can be mapped to its required certifications so gaps surface automatically.',
  },
]

export default function BlsAclsTrackingPage() {
  return (
    <>
      <Navbar />

      <PageHero
        pill="Guide · Healthcare · Updated October 2026"
        title="BLS & ACLS Certification Tracking for Healthcare Teams"
        lede="AHA cards last 2 years — and lapses surface at the worst possible moment. Here\u2019s the tracking system that keeps every unit code-ready and survey-ready."
        secondaryCta={{ label: 'CertTracker for healthcare', href: '/healthcare' }}
      />

      {/* Checklist */}
      <section className="bg-gradient-to-b from-white to-indigo-50/50 py-20 dark:from-slate-950 dark:to-indigo-950/30 sm:py-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <SectionHead
            pill="The tracking checklist"
            title="BLS/ACLS Tracking Checklist"
            lede="Run your program against these seven items. Every \u201cwe\u2019re not sure\u201d is a lapse waiting to happen."
          />
          <div className="mt-12">
            <SoftCard className="p-7 sm:p-8">
              <div className="flex flex-wrap items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-rose-500 to-red-600 text-white">
                  <HeartPulse className="h-5 w-5" />
                </span>
                <div>
                  <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">The 7-Point BLS/ACLS System</h2>
                  <p className="text-sm font-bold text-indigo-600 dark:text-indigo-400">AHA 2-year renewal cycle</p>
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

      {/* Lapse risks */}
      <section className="bg-white py-20 dark:bg-slate-950 sm:py-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <SectionHead
            pill="Why this matters"
            title="What Happens When a Card Lapses"
            lede="Lapses are calendar failures, not competence failures — but the consequences land on patient care and survey results."
          />
          <div className="mt-12 grid gap-5 md:grid-cols-2">
            {lapseRisks.map((risk) => (
              <SoftCard key={risk.title} className="p-7">
                <div className="flex items-center gap-2.5">
                  <AlertTriangle className="h-5 w-5 shrink-0 text-amber-500" />
                  <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">{risk.title}</h3>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-slate-500 dark:text-slate-400">{risk.body}</p>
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
            title="Every Card, Every Unit, Every Renewal Date — Watched"
            lede="CertTracker keeps your roster by unit and role, reminds staff and managers at 90, 60, 30, 7, and 1 day out, and exports a survey-ready certification report in one click."
          />
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/signup"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 px-7 py-3.5 text-sm font-extrabold text-white shadow-soft-lg transition-transform hover:scale-[1.02]"
            >
              Start Free 14-Day Trial <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/healthcare"
              className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-7 py-3.5 text-sm font-extrabold text-slate-700 shadow-soft dark:border-white/10 dark:bg-slate-900 dark:text-slate-200"
            >
              CertTracker for Healthcare
            </Link>
          </div>
          <p className="mt-4 text-sm text-slate-500 dark:text-slate-400">
            Send us your staff roster — we&apos;ll import every certification free within 48 hours.
          </p>
        </div>
      </section>

      <FaqSection faqs={faqs} lede="The BLS/ACLS questions healthcare leaders ask us most." />

      <PageCTA
        title="Keep Every Unit Code-Ready, Every Day"
        copy="One roster for every certification, every expiry, every reminder. Try it free for 14 days — no credit card."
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
              { '@type': 'ListItem', position: 2, name: 'Healthcare', item: 'https://getcerttracker.com/healthcare' },
              { '@type': 'ListItem', position: 3, name: 'BLS & ACLS Certification Tracking' },
            ],
          }),
        }}
      />
    </>
  )
}

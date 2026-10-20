import type { Metadata } from 'next'
import Link from 'next/link'
import { Navbar } from '@/components/marketing/navbar'
import { Footer } from '@/components/marketing/footer'
import { PageHero, PageCTA, SectionHead, SoftCard } from '@/components/marketing/soft'
import { FaqSection, FaqJsonLd } from '@/components/marketing/faq-section'
import { CheckCircle, ArrowRight, AlertTriangle } from 'lucide-react'

export const metadata: Metadata = {
  title: 'OSHA Certification Checklist for Construction Companies (2026)',
  description:
    'The construction OSHA certification checklist: OSHA 10/30 cards, fall protection training records (1926.503), forklift evaluations (1910.178), crane operator certification (1926.1427), first aid, and what actually expires — by regulation.',
  alternates: {
    canonical: 'https://getcerttracker.com/guides/osha-certification-checklist-construction',
  },
  openGraph: {
    title: 'OSHA Certification Checklist for Construction Companies (2026)',
    description:
      'Every card, evaluation, and training record a construction employer must track — with the expiry rules most checklists get wrong.',
    url: 'https://getcerttracker.com/guides/osha-certification-checklist-construction',
  },
  keywords: [
    'OSHA certification checklist',
    'construction OSHA requirements checklist',
    'OSHA 10 30 tracking',
    'fall protection training records',
    'forklift certification requirements OSHA',
  ],
}

const checklistSections = [
  {
    title: 'OSHA 10 & OSHA 30 Cards',
    regulation: 'OSHA Outreach Training Program',
    items: [
      'OSHA 10 for entry-level workers, OSHA 30 for supervisors and competent persons — issued through authorized trainers or approved online providers',
      'Federally, the cards do not expire — but several states and cities (and many general contractors) require completion within the last 5 years, and some jurisdictions require 30-hour cards plus additional site safety training for supervisors',
      'Keep a roster record per worker: card number, trainer/provider, issue date — GCs verify these at badging, and "my card is in my other wallet" is not a record',
      'Replacement cards come only from the original trainer/provider — another reason the record matters more than the plastic',
    ],
  },
  {
    title: 'Fall Protection Training',
    regulation: '29 CFR 1926.503',
    items: [
      'Every employee exposed to fall hazards trained by a competent person on the hazards, the systems used, and their correct use',
      'A written certification record for each employee: name, dates of training, and the signature/identity of the trainer — a record without all three is not the record the standard requires',
      'Retraining documented whenever a worker shows they have not retained the training, after workplace changes, or when systems change',
      'Keep the latest certification record on file and producible — inspectors ask for the trainer\u2019s name specifically',
    ],
  },
  {
    title: 'Forklift & Powered Industrial Trucks',
    regulation: '29 CFR 1910.178(l)',
    items: [
      'Operator training: formal instruction, practical hands-on training, and an evaluation in the workplace — all three parts, documented',
      'An evaluation of every operator at least once every 3 years',
      'Refresher training after an accident or near-miss, observed unsafe operation, or assignment to a different truck type',
      'Certification record per operator: name, date of training, date of evaluation, and who performed them',
    ],
  },
  {
    title: 'Crane Operators, Riggers & Signal Persons',
    regulation: '29 CFR 1926.1427, 1926.1404–1430',
    items: [
      'Crane operators certified by an accredited certification organization for the equipment type/capacity — certifications run in 5-year cycles',
      'Employer evaluation of the operator for the specific equipment and conditions, documented separately from the certification',
      'Signal person and rigger qualifications documented — qualified by training, experience, or third-party assessment',
      'Assembly/disassembly directed by a qualified person; inspection records for the equipment kept alongside people records',
    ],
  },
  {
    title: 'Site Roles, First Aid & Specialty Training',
    regulation: '29 CFR 1926.50, 1926.1153, 1910.120, 1926.1204',
    items: [
      'First aid: when no clinic/hospital is reasonably accessible, a person with a valid first-aid certificate must be available at the site (1926.50) — certificates typically renew every 2 years',
      'Competent persons designated in writing where standards require them: excavation, silica, scaffolds, fall protection, steel erection',
      'Silica: competent person identified for each shift/job, with worker training documented (1926.1153)',
      'HAZWOPER where applicable: 40-hour initial (or 24-hour for limited exposure roles) plus an 8-hour annual refresher (1910.120)',
      'Confined spaces: entrant/attendant/supervisor training with certification records (1926.1204); aerial lift (MEWP) operator training and familiarization per manufacturer/ANSI A92',
    ],
  },
]

const traps = [
  {
    title: '"OSHA 10 never expires" is only half true',
    body: 'Federally correct — and practically misleading. State laws, city rules (some require additional Site Safety Training on top), owner specifications, and GC prequalification routinely impose 5-year currency. The card that never expires can still get a worker turned away at the gate.',
  },
  {
    title: 'Fall protection records missing one of three fields',
    body: '1926.503\u2019s certification record needs the employee\u2019s name, the training dates, and the trainer\u2019s identity. Sign-in sheets without a named trainer are the classic failure — the training happened, the record is still invalid.',
  },
  {
    title: 'The 3-year forklift clock nobody owns',
    body: 'Forklift evaluations expire quietly — no card in the mail, no state database. If the 3-year evaluation date lives in a binder, operators drift out of compliance one anniversary at a time, and the first notice is often an inspector or an incident investigation.',
  },
  {
    title: 'Certifications scattered across subs and foremen',
    body: 'Cards photographed into text threads, training records at a previous employer, the competent-person letter in someone\u2019s email. When a GC or OSHA asks for the register, "we have it somewhere" costs the same as not having it.',
  },
]

const faqs = [
  {
    q: 'Does an OSHA 10 card expire?',
    a: 'Not federally — OSHA\u2019s Outreach cards have no federal expiration. But states, cities, owners, and general contractors frequently require the training to be current within 5 years, and some jurisdictions layer extra requirements (for example, additional site safety training hours in New York City). Track the issue date and apply the strictest rule your work is under.',
  },
  {
    q: 'How often must forklift operators be re-evaluated?',
    a: 'At least every 3 years under 1910.178(l)(4)(iii) — plus refresher training sooner after an accident, near-miss, observed unsafe operation, or a change in truck or workplace conditions. The certification record must show the operator\u2019s name, training date, evaluation date, and the trainer/evaluator\u2019s identity.',
  },
  {
    q: 'How long is a crane operator certification valid?',
    a: 'Operator certifications under 1926.1427 run in cycles of up to 5 years from the certifying organization. Separately, the employer must evaluate the operator on the equipment they will actually run and document that evaluation — the card alone is not the whole requirement.',
  },
  {
    q: 'What fall protection training records does OSHA require?',
    a: 'A written certification record for each trained employee containing their name, the dates of training, and the signature or identity of the trainer (1926.503(b)). Keep the most recent record for every worker, and document retraining when it happens.',
  },
  {
    q: 'How can software help with OSHA certification tracking?',
    a: 'CertTracker keeps every worker\u2019s cards, evaluations, and training records in one register — OSHA 10/30 issue dates with your company\u2019s renewal rule applied, 3-year forklift evaluation clocks, 5-year crane certification cycles, first-aid renewals — and sends email + SMS reminders at 90, 60, 30, 7, and 1 day out, so a GC audit or an OSHA visit is a printout, not a scramble.',
  },
]

export default function OshaChecklistGuidePage() {
  return (
    <>
      <Navbar />

      <PageHero
        pill="Guide · Construction · Updated October 2026"
        title="OSHA Certification Checklist for Construction"
        lede="Every card, evaluation, and training record a construction employer has to track — organized by regulation, with the expiry rules and record fields most checklists get wrong."
        secondaryCta={{ label: 'CertTracker for construction', href: '/construction' }}
      />

      {/* Checklist */}
      <section className="bg-gradient-to-b from-white to-indigo-50/50 py-20 dark:from-slate-950 dark:to-indigo-950/30 sm:py-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <SectionHead
            pill="The checklist"
            title="What to Track, by Regulation"
            lede="If an inspector or a GC\u2019s prequal team asked for each of these tomorrow, could you produce them?"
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
            title="4 Tracking Failures Behind Most Findings"
            lede="The training usually happened. The record is what fails."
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
            title="One Register for Every Crew, Every Site"
            lede="CertTracker watches OSHA cards, forklift evaluations, crane certifications, and first-aid renewals across all your crews — and reminds you at 90, 60, 30, 7, and 1 day out."
          />
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/signup"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 px-7 py-3.5 text-sm font-extrabold text-white shadow-soft-lg transition-transform hover:scale-[1.02]"
            >
              Start Free 14-Day Trial <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/construction/osha-10-card-tracking"
              className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-7 py-3.5 text-sm font-extrabold text-slate-700 shadow-soft dark:border-white/10 dark:bg-slate-900 dark:text-slate-200"
            >
              OSHA 10 Card Tracking
            </Link>
          </div>
          <p className="mt-4 text-sm text-slate-500 dark:text-slate-400">
            Send us your crew roster — we&apos;ll import everything free within 48 hours.
          </p>
        </div>
      </section>

      <FaqSection faqs={faqs} lede="The construction certification questions safety managers ask us most." />

      <PageCTA
        title="Be Ready for the GC — and the Inspector"
        copy="Every worker's certifications current, documented, and producible on demand. Try CertTracker free for 14 days — no credit card."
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
              { '@type': 'ListItem', position: 3, name: 'OSHA Certification Checklist' },
            ],
          }),
        }}
      />
    </>
  )
}

import type { Metadata } from 'next'
import Link from 'next/link'
import { Navbar } from '@/components/marketing/navbar'
import { Footer } from '@/components/marketing/footer'
import { PageHero, PageCTA, SectionHead, SoftCard } from '@/components/marketing/soft'
import { FaqSection, FaqJsonLd } from '@/components/marketing/faq-section'
import { CheckCircle, ArrowRight, Star } from 'lucide-react'

export const metadata: Metadata = {
  title: '7 Best Certification Tracking Software in 2026 (Honest Comparison)',
  description:
    '7 best certification tracking software options for 2026, compared honestly: features, pros, cons, pricing. CertTracker from $49/mo, 14-day free trial.',
  alternates: {
    canonical: 'https://getcerttracker.com/guides/best-certification-tracking-software',
  },
  openGraph: {
    title: '7 Best Certification Tracking Software in 2026 (Honest Comparison)',
    description:
      'An honest, no-hype comparison of the top certification tracking tools — features, pricing, and who each one is actually best for.',
    url: 'https://getcerttracker.com/guides/best-certification-tracking-software',
  },
  keywords: [
    'best certification tracking software',
    'certification tracking software comparison',
    'employee certification management software',
    'certification tracking tools 2026',
  ],
}

const tools = [
  {
    name: 'CertTracker',
    badge: 'Best for small & mid-sized teams',
    recommended: true,
    price: 'From $49/month · 14-day free trial, no credit card',
    pros: [
      'Purpose-built for employee certifications, licenses & training records',
      'Automated 90/60/30/7/1-day expiry reminders — email on all plans, email & SMS on Pro and up',
      'Employee × requirement compliance matrix with gap view',
      'Free white-glove data import — send your spreadsheet, we set it up in 48 hours',
      'Founder-led support — real replies, not ticket queues',
    ],
    cons: [
      'Focused scope — not a general document expiration tracker',
      'No built-in course authoring (tracks training, doesn\u2019t create it)',
    ],
    verdict:
      'The simplest path from spreadsheet chaos to audit-ready. Best if your job is keeping people qualified — not managing contracts and permits.',
  },
  {
    name: 'Expiration Reminder',
    compareHref: '/compare/expiration-reminder',
    compareLabel: 'CertTracker vs Expiration Reminder',
    badge: 'Best general expiration tracker',
    price: 'From $49/month · 14-day free trial',
    pros: [
      'Tracks any expiration: licenses, permits, contracts, vendor documents',
      'Email, SMS & WhatsApp reminders',
      'Compliance reports included',
    ],
    cons: [
      'General-purpose — not designed around employees and training',
      'Broader platform means more configuration to get started',
      'Per-item pricing can add up for large workforces',
    ],
    verdict:
      'Solid if you need one tool for every kind of expiration across the business. Overkill if you only track workforce certifications.',
  },
  {
    name: 'Remindax',
    compareHref: '/compare/remindax',
    compareLabel: 'CertTracker vs Remindax',
    badge: 'Document & worker compliance reminders',
    price: 'See vendor site for current pricing',
    pros: [
      'Dedicated expiration-date tracking with adjustable reminder parameters',
      'Document upload and expiry workflows',
      'Long track record (founded 2014)',
    ],
    cons: [
      'Multiple public reviews cite slow customer support responses',
      'Reviewers report occasional glitches with no live support channel',
      'UAE-based — support timezone can mean day-long reply delays',
    ],
    verdict:
      'Functional reminder tool, but check recent reviews on support responsiveness before committing — it\u2019s the most common complaint.',
  },
  {
    name: 'Trainual',
    badge: 'Best for training content & SOPs',
    price: 'From ~$249/month · 7-day trial',
    pros: [
      'Excellent for creating and assigning training content and SOPs',
      'Built-in testing and knowledge checks',
      'Good for onboarding playbooks',
    ],
    cons: [
      'A training platform, not a certification tracker — no expiry-first workflow',
      'Significantly more expensive for small teams',
      'No compliance matrix or audit-ready certification reporting',
    ],
    verdict:
      'Great if your problem is "nobody reads the SOPs." Not the tool for "whose CDL expires next month."',
  },
  {
    name: 'TalentLMS',
    badge: 'Best for delivering online courses',
    price: 'Free plan available · paid from ~$69/month',
    pros: [
      'Full LMS: build and deliver e-learning courses',
      'Certifications on course completion',
      'Large content library integrations',
    ],
    cons: [
      'Certification tracking is a side feature, not the core workflow',
      'No proactive multi-stage expiry reminder ladder',
      'Overkill if you don\u2019t need e-learning authoring',
    ],
    verdict:
      'Pick it to deliver training. Pair it with (or pick instead) a dedicated tracker if expiries are the risk.',
  },
  {
    name: 'BambooHR',
    badge: 'Best HR suite with cert tracking',
    price: 'Quote-based · 7-day trial',
    pros: [
      'Full HRIS: onboarding, PTO, performance + some certification tracking',
      'One system for all HR data',
      'Strong reporting',
    ],
    cons: [
      'Certification tracking is shallow compared to dedicated tools',
      'Priced as an HR suite — expensive if you only need compliance',
      'Implementation can take weeks',
    ],
    verdict:
      'Makes sense if you\u2019re buying an HR system anyway. Not worth it as a standalone cert tracker.',
  },
  {
    name: 'Spreadsheets',
    badge: 'Free — best under 10 employees',
    price: 'Free (until it costs you)',
    pros: [
      'Free and infinitely flexible',
      'Everyone already knows how to use one',
      'Fine for a handful of employees and certificates',
    ],
    cons: [
      'No automatic reminders — someone must remember to check',
      'Version chaos: final_v2_FINAL.xlsx',
      'Breaks the day the "spreadsheet person" leaves or is on vacation',
      'Auditors hate them — no history, no proof of process',
    ],
    verdict:
      'Honest option for tiny teams. The moment you have 15+ people or an audit coming, it\u2019s the most expensive "free" tool you own.',
  },
]

const faqs = [
  {
    q: 'What is the best certification tracking software for small businesses?',
    a: 'For small and mid-sized teams, the best fit is usually a focused tool like CertTracker ($49/month): purpose-built for employee certifications with automated reminders and free data import. General tools like Expiration Reminder work but require more setup; HR suites like BambooHR are overkill and overpriced if you only need compliance tracking.',
  },
  {
    q: 'How much does certification tracking software cost?',
    a: 'Dedicated tools typically start around $49/month for small teams (CertTracker, Expiration Reminder). Training platforms with cert features (Trainual, TalentLMS) run $69–$249+/month. Enterprise HR suites are quote-based and significantly more. Spreadsheets are free but carry hidden risk: one missed renewal can cost thousands in fines or failed audits.',
  },
  {
    q: 'Can certification tracking software send automatic reminders?',
    a: 'Yes — this is the core feature. CertTracker sends email reminders (and SMS on Pro and up) at 90, 60, 30, 7, and 1 day before expiry. Most dedicated tools offer multi-stage reminders; make sure yours escalates (not just one email that gets buried).',
  },
  {
    q: 'Is it easy to switch from spreadsheets to certification tracking software?',
    a: 'With the right vendor, yes. CertTracker offers free white-glove import: send your spreadsheet (or photos of certificates) and the team sets everything up within 48 hours. Avoid tools that leave migration entirely to you.',
  },
  {
    q: 'Do I need certification tracking software for DOT/OSHA compliance?',
    a: 'If you operate in trucking, construction, or healthcare, expired certifications are a direct regulatory risk — DOT audits, OSHA inspections, and client pre-qualification all check them. A tracker with automated reminders and audit-ready reports turns a scramble into a non-event.',
  },
]

export default function BestCertificationSoftwarePage() {
  return (
    <>
      <Navbar />

      <PageHero
        pill="Guide · Updated November 2026"
        title="7 Best Certification Tracking Software in 2026"
        lede="We compared the top certification tracking tools on pricing, features, and who they're actually built for — including where each one falls short. No sponsored rankings."
        secondaryCta={{ label: 'See pricing', href: '/pricing' }}
      />

      {/* Tool cards */}
      <section className="bg-gradient-to-b from-white to-indigo-50/50 py-20 dark:from-slate-950 dark:to-indigo-950/30 sm:py-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <SectionHead
            pill="The shortlist"
            title="Every Tool, Honestly Reviewed"
            lede="Pricing based on public pages as of November 2026. Pros and cons reflect documented features and public user reviews."
          />
          <div className="mt-12 space-y-6">
            {tools.map((tool, i) => (
              <SoftCard key={tool.name} className={`p-7 sm:p-8 ${tool.recommended ? 'ring-2 ring-indigo-500/60' : ''}`}>
                <div className="flex flex-wrap items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-600 text-lg font-black text-white">
                    {i + 1}
                  </span>
                  <div>
                    <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">{tool.name}</h2>
                    <p className="text-sm font-bold text-indigo-600 dark:text-indigo-400">{tool.badge}</p>
                  </div>
                  {tool.recommended && (
                    <span className="ml-auto inline-flex items-center gap-1.5 rounded-full bg-indigo-600 px-3 py-1.5 text-[11px] font-black uppercase tracking-wider text-white">
                      <Star className="h-3.5 w-3.5" /> Our pick
                    </span>
                  )}
                </div>
                <p className="mt-4 text-sm font-bold text-slate-700 dark:text-slate-200">{tool.price}</p>
                <div className="mt-5 grid gap-6 md:grid-cols-2">
                  <div>
                    <p className="text-xs font-black uppercase tracking-wider text-emerald-600 dark:text-emerald-400">Pros</p>
                    <ul className="mt-2 space-y-2">
                      {tool.pros.map((pro) => (
                        <li key={pro} className="flex items-start gap-2 text-sm text-slate-600 dark:text-slate-300">
                          <CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                          {pro}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <p className="text-xs font-black uppercase tracking-wider text-rose-500 dark:text-rose-400">Cons</p>
                    <ul className="mt-2 space-y-2">
                      {tool.cons.map((con) => (
                        <li key={con} className="flex items-start gap-2 text-sm text-slate-600 dark:text-slate-300">
                          <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-rose-400" />
                          {con}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                <div className="mt-5 rounded-2xl bg-indigo-50/70 p-4 dark:bg-indigo-500/10">
                  <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-200">
                    <span className="font-extrabold">Verdict: </span>
                    {tool.verdict}
                  </p>
                </div>
                {tool.compareHref && (
                  <Link href={tool.compareHref} className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-indigo-600 hover:text-indigo-700 dark:text-indigo-400">
                    {tool.compareLabel} <ArrowRight className="h-4 w-4" />
                  </Link>
                )}
              </SoftCard>
            ))}
          </div>
          <p className="mt-6 text-center text-xs text-slate-400 dark:text-slate-500">
            Competitor details based on publicly available information as of November 2026 and may change. Review quotes paraphrased from public review sites.
          </p>
        </div>
      </section>

      {/* How to choose */}
      <section className="bg-white py-20 dark:bg-slate-950 sm:py-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <SectionHead
            pill="Buyer's checklist"
            title="How to Choose in 10 Minutes"
            lede="Three questions separate the right tool from an expensive mistake."
          />
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {[
              {
                title: '1. What expires?',
                body: 'Employee certs and training? Pick a workforce tracker (CertTracker). Contracts, permits, vendor docs too? You need a general expiration tool instead.',
              },
              {
                title: '2. Who gets reminded?',
                body: 'If reminders should reach employees and managers automatically on a schedule, you need a multi-stage reminder ladder — not a shared spreadsheet someone checks monthly.',
              },
              {
                title: '3. Who does the setup?',
                body: 'If the vendor won\u2019t import your data for you, add two weeks of internal work to the real price. Free white-glove import is the single biggest predictor of actually going live.',
              },
            ].map((item) => (
              <SoftCard key={item.title} className="p-7">
                <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-500 dark:text-slate-400">{item.body}</p>
              </SoftCard>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link
              href="/compare"
              className="inline-flex items-center gap-2 text-sm font-extrabold text-indigo-600 hover:text-indigo-700 dark:text-indigo-400"
            >
              See head-to-head comparisons <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/resources/employee-certification-tracker-template"
              className="ml-6 inline-flex items-center gap-2 text-sm font-extrabold text-indigo-600 hover:text-indigo-700 dark:text-indigo-400"
            >
              free employee certification tracker template <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <FaqSection faqs={faqs} lede="Straight answers to the questions buyers actually ask." />

      <PageCTA
        title="Start With the Focused Option — Free for 14 Days"
        copy="Send us your spreadsheet and see your full compliance picture by tomorrow. No credit card, no sales call."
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
              { '@type': 'ListItem', position: 3, name: 'Best Certification Tracking Software' },
            ],
          }),
        }}
      />
    </>
  )
}

import type { Metadata } from 'next'
import Link from 'next/link'
import { Navbar } from '@/components/marketing/navbar'
import { Footer } from '@/components/marketing/footer'
import { PageHero, PageCTA, SectionHead, SoftCard } from '@/components/marketing/soft'
import { FaqSection, FaqJsonLd } from '@/components/marketing/faq-section'
import { CheckCircle, XCircle, ArrowRight } from 'lucide-react'

export const metadata: Metadata = {
  title: 'TalentLMS Alternative: Compare Price & Features (2026)',
  description:
    'Compare CertTracker vs TalentLMS on pricing and purpose. TalentLMS is a learning platform that delivers courses; CertTracker tracks the external credentials — licenses, OSHA cards, medical certs — that expire whether or not a course was ever taken.',
  alternates: {
    canonical: 'https://getcerttracker.com/compare/talentlms',
  },
  openGraph: {
    title: 'TalentLMS Alternative: Compare Price & Features (2026)',
    description: 'Honest head-to-head: a course-delivery LMS vs dedicated certification tracking for external credentials, with published pricing on both sides.',
    url: 'https://getcerttracker.com/compare/talentlms',
  },
  keywords: [
    'TalentLMS alternative',
    'CertTracker vs TalentLMS',
    'TalentLMS pricing',
    'certification tracking vs LMS',
    'LMS alternative for compliance tracking',
  ],
}

const comparisonRows = [
  {
    feature: 'What it is',
    competitor: 'Learning management system: build and deliver courses, quizzes, and learning paths',
    certtracker: 'Certification & training compliance software: track credentials, expiries, and audit evidence',
    competitorHas: true,
  },
  {
    feature: 'External credential tracking',
    competitor: 'Tracks completions of courses taken inside TalentLMS — credentials issued by states, boards, and vendors live outside it',
    certtracker: 'Built for exactly that: nursing licenses, OSHA cards, CDLs, medical certs, food-handler cards — whoever issued them',
    competitorHas: false,
  },
  {
    feature: 'Course delivery',
    competitor: 'Full LMS: course authoring, SCORM/xAPI, gamification, AI course creation (TalentCraft)',
    certtracker: 'Training records and class tracking; not a course-authoring or SCORM delivery platform',
    competitorHas: true,
  },
  {
    feature: 'Expiry reminders',
    competitor: 'Notifications for certificates it issues, with expiry dates on course certificates',
    certtracker: 'Email + SMS reminders at 90/60/30/7/1 days for every tracked credential, whoever issued it',
    competitorHas: true,
  },
  {
    feature: 'Published pricing',
    competitor: 'Published: Core $119/mo (annual) up to 40 users, Grow $229 (70), Pro $449 (100), Enterprise custom',
    certtracker: 'Published: $49 (50 employees), $99 (200), $149 (unlimited), $299 Fleet',
    competitorHas: true,
  },
  {
    feature: 'Cost at 50 people',
    competitor: 'Grow plan, $229/month billed annually (up to 70 users) — priced for course delivery',
    certtracker: 'Starter, $49/month flat for up to 50 employees — priced for credential tracking',
    competitorHas: false,
  },
  {
    feature: 'Free option',
    competitor: 'Free plan for up to 5 users and 10 courses',
    certtracker: '14-day free trial of the full platform, no credit card required',
    competitorHas: true,
  },
  {
    feature: 'Industry compliance packs',
    competitor: 'You build or buy course content; ready-made course library is a paid add-on',
    certtracker: 'One-click Compliance Packs (DOT, OSHA, Healthcare, Food Service) preload the credentials each industry must track',
    competitorHas: false,
  },
  {
    feature: 'Audit evidence',
    competitor: 'Exportable training reports and completion records',
    certtracker: 'Audit Defense Mode: one-click audit evidence package on Pro and up',
    competitorHas: true,
  },
  {
    feature: 'Setup',
    competitor: 'Self-serve; onboarding sessions scale with plan (discovery call on Core, longer programs on higher tiers)',
    certtracker: 'Free done-for-you import within 48 hours on every plan — send the spreadsheet or cert photos',
    competitorHas: true,
  },
]

const switchReasons = [
  {
    title: 'Your expiring credentials were not issued by an LMS',
    description:
      'A paramedic’s state license, a driver’s medical card, a nurse’s BLS card — these expire on schedules set by regulators, not by your course catalog. TalentLMS sees the training it delivers. CertTracker sees every credential your people carry, whoever issued it.',
  },
  {
    title: 'A fifth of the price at small-team scale',
    description:
      'For a 50-person team, TalentLMS Grow runs $229/month billed annually — fair money for a course platform. CertTracker Starter is $49/month flat, because tracking credentials is a narrower job than delivering courses. Pay for the job you actually have.',
  },
  {
    title: 'Reminders that reach the field',
    description:
      'CertTracker sends email and SMS reminders at 90, 60, 30, 7, and 1 days before expiry — to the employee and their manager — for licenses and cards that live in wallets and truck cabs, not in a learning portal nobody opens.',
  },
  {
    title: 'Audit-ready in 30 days, in writing',
    description:
      'Send your spreadsheet or cert photos; we import everything free within 48 hours. If your team is not audit-ready in 30 days, we keep working free until you are — backed by a 30-day money-back guarantee.',
  },
]

const faqs = [
  {
    q: 'How much does TalentLMS cost?',
    a: 'TalentLMS publishes its pricing (checked October 2026): a free plan covers up to 5 users and 10 courses. Core is $119/month billed annually (up to 40 users), Grow is $229/month (up to 70), Pro is $449/month (up to 100, then $6 per extra user), and Enterprise is custom from 1,000 users. Monthly billing costs more. CertTracker is flat by company size: $49/month up to 50 employees, $99 up to 200, $149 unlimited, $299 for the Fleet tier.',
  },
  {
    q: 'Is TalentLMS a certification tracker?',
    a: 'Partly. TalentLMS tracks course completions and can put expiry dates on the certificates it issues, with notifications and exportable reports. What it does not track is the credential itself when it is issued outside the LMS — a state nursing license, an OSHA card from an outside trainer, a DOT medical certificate. Those renewals are CertTracker’s entire job.',
  },
  {
    q: 'When is TalentLMS the better choice?',
    a: 'When you need to deliver training: onboarding courses, compliance e-learning with quizzes and passing scores, SCORM content, or a branded learning portal. That is a real LMS’s home ground, and TalentLMS is a well-regarded one. CertTracker does not author or deliver courses — it tracks training records and credentials.',
  },
  {
    q: 'Can I use TalentLMS and CertTracker together?',
    a: 'Yes — that is a common split. TalentLMS delivers the courses; CertTracker watches every credential and expiry across the company, including the ones no LMS issued, and produces the audit evidence. The two tools answer different questions: "did they take the training?" and "is everyone still legally current?"',
  },
  {
    q: 'Can I migrate from TalentLMS to CertTracker?',
    a: 'Yes. Export your completion records or send your tracking spreadsheet — our team imports your employees and certifications for free as part of onboarding, typically within 48 hours.',
  },
]

const industryLinks = [
  { href: '/healthcare', label: 'Healthcare' },
  { href: '/construction', label: 'Construction' },
  { href: '/hospitality', label: 'Hospitality & Hotels' },
]

export default function TalentLMSPage() {
  return (
    <>
      <Navbar />

      <PageHero
        pill="Comparison"
        title="TalentLMS Alternative: an Honest Comparison"
        lede="TalentLMS delivers training beautifully. But the credentials that get companies fined — state licenses, OSHA cards, medical certificates — were never issued by a course platform, and they expire whether or not anyone logs in. Here is how CertTracker compares."
        secondaryCta={{ label: 'See pricing', href: '/pricing' }}
      />

      {/* Comparison Table */}
      <section className="bg-gradient-to-b from-white to-indigo-50/50 py-20 dark:from-slate-950 dark:to-indigo-950/30 sm:py-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <SectionHead
            pill="Side by side"
            title="Feature Comparison"
            lede="Based on public pricing and product pages as of October 2026."
          />
          <div className="mt-12 overflow-hidden rounded-[1.75rem] border border-slate-100 bg-white shadow-soft-lg dark:border-white/10 dark:bg-slate-900">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px]">
                <thead>
                  <tr className="bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 text-white">
                    <th className="px-6 py-5 text-left text-sm font-bold">Feature</th>
                    <th className="px-6 py-5 text-left text-sm font-bold">TalentLMS</th>
                    <th className="px-6 py-5 text-left text-sm font-bold">
                      <span className="inline-flex items-center gap-2.5">
                        CertTracker
                        <span className="rounded-full bg-white/20 px-2.5 py-1 text-[10px] font-black uppercase tracking-wider">
                          Recommended
                        </span>
                      </span>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {comparisonRows.map((row, i) => (
                    <tr key={row.feature} className={i % 2 === 0 ? 'bg-white dark:bg-slate-900' : 'bg-slate-50/70 dark:bg-white/5'}>
                      <td className="px-6 py-5 text-sm font-bold text-slate-900 dark:text-white">{row.feature}</td>
                      <td className="px-6 py-5">
                        <div className="flex items-start gap-2.5">
                          <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-slate-100 dark:bg-white/10">
                            {row.competitorHas ? (
                              <CheckCircle className="h-4 w-4 text-slate-400 dark:text-slate-500" />
                            ) : (
                              <XCircle className="h-4 w-4 text-slate-400 dark:text-slate-500" />
                            )}
                          </span>
                          <span className="text-sm text-slate-500 dark:text-slate-400">{row.competitor}</span>
                        </div>
                      </td>
                      <td className="px-6 py-5">
                        <div className="flex items-start gap-2.5">
                          <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-100 dark:bg-emerald-500/15">
                            <CheckCircle className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                          </span>
                          <span className="text-sm font-medium text-slate-800 dark:text-slate-100">{row.certtracker}</span>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className="mt-4 text-center text-xs text-slate-400 dark:text-slate-500">
            Competitor details based on publicly available information as of October 2026 and may change.
          </p>
        </div>
      </section>

      {/* Why switch */}
      <section className="bg-white py-20 dark:bg-slate-950 sm:py-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <SectionHead
            pill="Why teams switch"
            title="Why Teams Choose CertTracker Over TalentLMS"
            lede="Different tools, different jobs — here is where the tracking job is better served by a tracker."
          />
          <div className="mt-12 grid gap-5 md:grid-cols-2">
            {switchReasons.map((reason) => (
              <SoftCard key={reason.title} className="p-7">
                <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">{reason.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-500 dark:text-slate-400">{reason.description}</p>
              </SoftCard>
            ))}
          </div>
        </div>
      </section>

      <FaqSection
        faqs={faqs}
        lede="Straight answers about pricing, scope, and where each platform fits best."
      />

      {/* Industry links */}
      <section className="bg-white pb-20 dark:bg-slate-950 sm:pb-24">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
          <p className="text-sm font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
            CertTracker for your industry
          </p>
          <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
            {industryLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-5 py-2.5 text-sm font-bold text-slate-700 shadow-soft transition-colors hover:border-indigo-300 hover:text-indigo-700 dark:border-white/10 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-indigo-400/40 dark:hover:text-indigo-300"
              >
                {link.label}
                <ArrowRight className="h-4 w-4" />
              </Link>
            ))}
          </div>
          <p className="mt-6 text-sm text-slate-500 dark:text-slate-400">
            Prefer to see it first?{' '}
            <Link href="/demo" className="font-bold text-indigo-600 hover:underline dark:text-indigo-400">
              Watch the interactive demo
            </Link>
          </p>
        </div>
      </section>

      <PageCTA
        title="Track Every Credential — Free for 14 Days"
        copy="Import your spreadsheet today and see every expiry that matters by tomorrow. No credit card, no sales call."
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
              { '@type': 'ListItem', position: 2, name: 'Compare', item: 'https://getcerttracker.com/compare' },
              { '@type': 'ListItem', position: 3, name: 'vs TalentLMS' },
            ],
          }),
        }}
      />
    </>
  )
}

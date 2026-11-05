import type { Metadata } from 'next'
import Link from 'next/link'
import { Navbar } from '@/components/marketing/navbar'
import { Footer } from '@/components/marketing/footer'
import { PageHero, PageCTA, SectionHead, SoftCard } from '@/components/marketing/soft'
import { FaqSection, FaqJsonLd } from '@/components/marketing/faq-section'
import { CheckCircle, ArrowRight, AlertTriangle, Clock } from 'lucide-react'

export const metadata: Metadata = {
  title: 'OSHA 10 Card Expiration Tracking for Construction Crews (2026)',
  description:
    'Do OSHA 10 cards expire? State renewal rules, employer policies, and NYC SST explained — plus how to automate card reminders across crews and jobsites.',
  alternates: {
    canonical: 'https://getcerttracker.com/construction/osha-10-card-tracking',
  },
  openGraph: {
    title: 'OSHA 10 Card Expiration Tracking for Construction Crews (2026)',
    description:
      'OSHA 10 cards don\'t federally expire — but states and employers impose renewals. Here\'s what to actually track.',
    url: 'https://getcerttracker.com/construction/osha-10-card-tracking',
  },
  keywords: [
    'OSHA 10 card expiration tracking',
    'do OSHA 10 cards expire',
    'OSHA 10 renewal reminders',
    'construction safety certification tracking',
  ],
}

const whatToTrack = [
  {
    title: 'Card issue date & training provider',
    description: 'Record when each worker completed the OSHA 10 course and which authorized provider issued the card. This is the baseline every renewal rule counts from.',
  },
  {
    title: 'State-specific renewal rules',
    description: 'Several states require periodic renewal — for example, New York, Nevada, and Connecticut have laws tying site access to current training. Track the rule per jobsite state.',
  },
  {
    title: 'Employer & GC policy renewals',
    description: 'Many general contractors require refresher training every 3–5 years regardless of state law. Your tracking system must handle company policy dates, not just legal minimums.',
  },
  {
    title: 'NYC SST upgrade path',
    description: 'NYC Local Law 196 requires Site Safety Training (SST) cards — 40 hours for workers, 62 for supervisors. Track who still holds only an OSHA 10 and who has upgraded.',
  },
  {
    title: 'Crew-level expiry visibility',
    description: 'A foreman should see at a glance whose cards lapse before the next project phase. Filter by jobsite, crew, or trade — not one giant spreadsheet.',
  },
]

const faqs = [
  {
    q: 'Do OSHA 10 cards expire?',
    a: 'Federally, no — OSHA does not set an expiration date on the 10-hour card. But many states (including New York, Nevada, Massachusetts, Connecticut, and Missouri) require refresher or renewal on their own timelines, and most large general contractors impose 3–5 year renewal policies. In practice, almost every construction employer needs to track OSHA 10 currency.',
  },
  {
    q: 'How often should construction workers renew OSHA 10?',
    a: 'Follow the strictest rule that applies to your jobsite: state law first, then the GC or owner requirement, then your own company policy. Common practice is refresher training every 3–5 years. CertTracker lets you set a custom renewal interval per crew or project so reminders match the rule you actually follow.',
  },
  {
    q: 'What happens if a worker\'s OSHA 10 lapses on a regulated jobsite?',
    a: 'On jobsites where training is legally required, a worker with a lapsed card can be removed from the site until retrained — delaying the schedule. Repeated violations can draw OSHA citations for the employer. Automated reminders 90, 60, and 30 days out prevent last-minute scrambles.',
  },
  {
    q: 'Can I track OSHA 10 cards for multiple jobsites?',
    a: 'Yes. CertTracker supports multi-location tracking, so you can filter card status by jobsite, crew, or trade, and generate per-site compliance reports for GCs and owners.',
  },
  {
    q: 'How is this different from a spreadsheet?',
    a: 'Spreadsheets don\'t remind anyone. CertTracker sends automatic email and SMS alerts before cards lapse, keeps the uploaded card image attached to each worker, and produces an audit-ready report in one click — no formula maintenance.',
  },
]

export default function Osha10TrackingPage() {
  return (
    <>
      <Navbar />
      <main id="main-content">
        <PageHero
          pill="OSHA 10 Tracking"
          title="OSHA 10 cards don't expire federally. Your jobsites disagree."
          lede="States, GCs, and owners all impose their own renewal rules. Track every worker's OSHA 10 currency across crews and jobsites — with automatic reminders before anyone gets pulled off site."
          primaryCta={{ label: <>Start free trial <ArrowRight className="h-4 w-4" /></>, href: '/signup' }}
          secondaryCta={{ label: 'See construction tracking', href: '/construction' }}
        />

        <section className="mx-auto max-w-4xl px-4 sm:px-6 py-16">
          <div className="rounded-[2rem] border border-amber-200 bg-amber-50 p-6 dark:border-amber-500/20 dark:bg-amber-500/10">
            <div className="flex items-start gap-4">
              <AlertTriangle className="h-6 w-6 shrink-0 text-amber-600 dark:text-amber-400" />
              <div>
                <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">The nuance most guides skip</h2>
                <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">
                  OSHA itself never expires the 10-hour card. But New York, Nevada, Connecticut, Massachusetts,
                  Missouri, New Hampshire, and Rhode Island all have laws requiring construction training on certain
                  projects — and most large GCs require refresher training every 3–5 years as a contract condition.
                  If you only track the federal rule, you will still get workers bounced from sites.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-4 sm:px-6 pb-16">
          <SectionHead
            pill="What to track"
            title="Five things every contractor should track per worker"
            lede="Card status is not a yes/no checkbox. It is a timeline with rules stacked on top."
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
              <h3 className="mt-4 text-base font-extrabold text-slate-900 dark:text-white">Automate the whole thing</h3>
              <p className="mt-2 text-sm leading-6 text-slate-500 dark:text-slate-400">
                Set your renewal rule once. CertTracker reminds workers and foremen at 90, 60, 30, 7, and 1 day —
                by email and SMS — and flags lapses on the crew dashboard.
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

        <section className="mx-auto max-w-4xl px-4 sm:px-6 pb-16">
          <div className="flex flex-wrap gap-3">
            <Link href="/pricing" className="inline-flex items-center gap-1.5 text-sm font-bold text-indigo-600 dark:text-indigo-400 hover:underline">Plans from $49/mo</Link>
            <Link href="/construction/forklift-certification-tracking" className="inline-flex items-center gap-1.5 text-sm font-bold text-indigo-600 dark:text-indigo-400 hover:underline">forklift certification tracking</Link>
            <Link href="/guides/osha-recordkeeping" className="inline-flex items-center gap-1.5 text-sm font-bold text-indigo-600 dark:text-indigo-400 hover:underline">OSHA recordkeeping</Link>
          </div>
        </section>

        <PageCTA
          title="Never lose a workday to a lapsed OSHA 10 card"
          copy="Import your crew list, set your renewal rule, and let reminders do the chasing."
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
              { '@type': 'ListItem', position: 2, name: 'Construction', item: 'https://getcerttracker.com/construction' },
              { '@type': 'ListItem', position: 3, name: 'OSHA 10 Card Tracking', item: 'https://getcerttracker.com/construction/osha-10-card-tracking' },
            ],
          }),
        }}
      />
    </>
  )
}

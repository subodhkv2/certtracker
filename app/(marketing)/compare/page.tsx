import type { Metadata } from 'next'
import Link from 'next/link'
import { Navbar } from '@/components/marketing/navbar'
import { Footer } from '@/components/marketing/footer'
import { PageHero, PageCTA, SoftCard, SectionHead } from '@/components/marketing/soft'
import { ArrowRight, Table2, ClipboardList, Archive, Building2, Users, BellRing, Wallet, GraduationCap, Scale, Truck, UserSearch, Route, BookOpen, Sprout } from 'lucide-react'

export const metadata: Metadata = {
  title: 'CertTracker vs Alternatives | Certification Tracking Comparison',
  description:
    'Compare CertTracker with spreadsheets, manual tracking, paper records, HR systems, enterprise compliance platforms, Expiration Reminder, Remindax, Trainual, CertLedge, Certemy, J. J. Keller, Tenstreet, Fleetworthy, TalentLMS, BambooHR, TalentGuard, AG5, and Aptien.',
  alternates: {
    canonical: 'https://getcerttracker.com/compare',
  },
  openGraph: {
    title: 'CertTracker vs Alternatives | Certification Tracking Comparison',
    description: 'Compare CertTracker to spreadsheets, Expiration Reminder, Remindax, Trainual, and HR software. See why companies switch to focused certification tracking.',
    url: 'https://getcerttracker.com/compare',
  },
  keywords: ['certification tracking comparison', 'CertTracker alternatives', 'compliance software comparison', 'CertTracker vs Expiration Reminder', 'CertTracker vs Trainual'],
}

const comparisons = [
  {
    slug: 'spreadsheets',
    title: 'CertTracker vs Spreadsheets',
    description:
      'Spreadsheets break when your team grows. See how CertTracker eliminates version conflicts, missed reminders, and manual data entry with purpose-built certification tracking.',
    icon: Table2,
    tint: 'bg-emerald-100 text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-400',
  },
  {
    slug: 'manual-tracking',
    title: 'CertTracker vs Manual Tracking',
    description: 'Calendar reminders, sticky notes, and email chains leave gaps. Compare manual tracking methods to automated alerts, centralized dashboard, and audit-ready reports.',
    icon: ClipboardList,
    tint: 'bg-amber-100 text-amber-600 dark:bg-amber-500/15 dark:text-amber-400',
  },
  {
    slug: 'paper-records',
    title: 'CertTracker vs Paper Records',
    description: 'Filing cabinets cannot send reminders or survive a flood. See how CertTracker replaces paper-based certification records with secure, searchable, always-accessible digital tracking.',
    icon: Archive,
    tint: 'bg-rose-100 text-rose-600 dark:bg-rose-500/15 dark:text-rose-400',
  },
  {
    slug: 'compliance-software',
    title: 'CertTracker vs Enterprise Compliance Software',
    description:
      'Compare a focused certification and training system with broader compliance platforms across scope, implementation, reporting, and pricing.',
    icon: Building2,
    tint: 'bg-violet-100 text-violet-600 dark:bg-violet-500/15 dark:text-violet-400',
  },
  {
    slug: 'hr-software',
    title: 'CertTracker vs HR Software',
    description:
      'BambooHR, Gusto, and ADP track payroll — not certifications. See why regulated businesses use CertTracker alongside their HR platform for compliance-grade certification tracking.',
    icon: Users,
    tint: 'bg-blue-100 text-blue-600 dark:bg-blue-500/15 dark:text-blue-400',
  },
  {
    slug: 'expiration-reminder',
    title: 'CertTracker vs Expiration Reminder',
    description:
      'Same $49 starting price — different jobs. Compare a general expiration tracker with a purpose-built certification and training compliance workspace.',
    icon: BellRing,
    tint: 'bg-cyan-100 text-cyan-600 dark:bg-cyan-500/15 dark:text-cyan-400',
  },
  {
    slug: 'remindax',
    title: 'CertTracker vs Remindax',
    description:
      'Remindax is an affordable reminder tool. See what changes when you need a compliance matrix, audit-ready reports, and a modern dashboard your team will actually use.',
    icon: Wallet,
    tint: 'bg-teal-100 text-teal-600 dark:bg-teal-500/15 dark:text-teal-400',
  },
  {
    slug: 'trainual',
    title: 'CertTracker vs Trainual',
    description:
      'Trainual builds training courses from $99/month. CertTracker tracks certifications and audit readiness from $49/month. Pick the right tool for the job.',
    icon: GraduationCap,
    tint: 'bg-orange-100 text-orange-600 dark:bg-orange-500/15 dark:text-orange-400',
  },
  {
    slug: 'certledge',
    title: 'CertTracker vs CertLedge',
    description:
      'CertLedge charges $39.99/month for 15 employees. See how the two closest competitors compare on training tracking, AI scanning, and white-glove import.',
    icon: Scale,
    tint: 'bg-violet-100 text-violet-600 dark:bg-violet-500/15 dark:text-violet-400',
  },
  {
    slug: 'certemy',
    title: 'CertTracker vs Certemy',
    description:
      'Certemy is enterprise credentialing with demos and annual contracts. See the self-serve alternative for small businesses that just need certifications tracked.',
    icon: Building2,
    tint: 'bg-slate-200 text-slate-600 dark:bg-white/10 dark:text-slate-300',
  },
  {
    slug: 'jj-keller',
    title: 'CertTracker vs J. J. Keller',
    description:
      'J. J. Keller Encompass is the compliance heavyweight — but it publishes no pricing and starts with a demo. Compare the full platform and its managed DQ service with a focused, self-serve tracker.',
    icon: Truck,
    tint: 'bg-blue-100 text-blue-600 dark:bg-blue-500/15 dark:text-blue-400',
  },
  {
    slug: 'tenstreet',
    title: 'CertTracker vs Tenstreet',
    description:
      'Tenstreet is a recruiting platform with deep DQF tools, custom quotes, and no free trial. See when the hiring engine earns its keep — and when a focused tracker is the better buy.',
    icon: UserSearch,
    tint: 'bg-indigo-100 text-indigo-600 dark:bg-indigo-500/15 dark:text-indigo-400',
  },
  {
    slug: 'fleetworthy',
    title: 'CertTracker vs Fleetworthy',
    description:
      'Fleetworthy bundles compliance with tolls and weigh-station bypass, and quotes fleets over 15 vehicles privately. Compare breadth and human document review with published pricing at every size.',
    icon: Route,
    tint: 'bg-emerald-100 text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-400',
  },
  {
    slug: 'talentlms',
    title: 'CertTracker vs TalentLMS',
    description:
      'TalentLMS delivers courses; it does not track the state licenses, OSHA cards, and medical certs your people carry. Compare a learning platform with dedicated credential tracking.',
    icon: BookOpen,
    tint: 'bg-amber-100 text-amber-600 dark:bg-amber-500/15 dark:text-amber-400',
  },
  {
    slug: 'bamboohr',
    title: 'CertTracker vs BambooHR',
    description:
      'BambooHR is a full HR platform at $10–$25 per employee per month. See the honest math at 50 employees — and why teams keep their HRIS and add a flat-price compliance layer.',
    icon: Sprout,
    tint: 'bg-teal-100 text-teal-600 dark:bg-teal-500/15 dark:text-teal-400',
  },
  {
    slug: 'talentguard',
    title: 'CertTracker vs TalentGuard',
    description:
      'TalentGuard is enterprise talent management from $25,000/year. See the honest price gap — and when a focused $49/month tracker is the better buy.',
    icon: Building2,
    tint: 'bg-violet-100 text-violet-600 dark:bg-violet-500/15 dark:text-violet-400',
  },
  {
    slug: 'ag5',
    title: 'CertTracker vs AG5',
    description:
      'AG5 is a skills-matrix platform priced in euros on annual contracts. Compare it with a USD, month-to-month certification tracker.',
    icon: Table2,
    tint: 'bg-emerald-100 text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-400',
  },
  {
    slug: 'aptien',
    title: 'CertTracker vs Aptien',
    description:
      'Aptien charges $30 per user per month for a general office tool. See the honest math at 50 employees — and why a flat-price tracker wins.',
    icon: Users,
    tint: 'bg-blue-100 text-blue-600 dark:bg-blue-500/15 dark:text-blue-400',
  },
  {
    slug: 'remindax-vs-expiration-reminder',
    title: 'Remindax vs Expiration Reminder',
    description:
      'The two best-known generic expiry trackers, head to head — and the purpose-built CertTracker alternative at $49/month.',
    icon: BellRing,
    tint: 'bg-cyan-100 text-cyan-600 dark:bg-cyan-500/15 dark:text-cyan-400',
  },
]

export default function ComparePage() {
  return (
    <>
      <Navbar />

      <PageHero
        pill="Compare"
        title="CertTracker vs the Alternatives"
        lede="Still tracking certifications with spreadsheets, sticky notes, or filing cabinets? See exactly how CertTracker compares to the methods you're using today."
        secondaryCta={{ label: 'See pricing', href: '/pricing' }}
      />

      <section className="bg-white py-20 dark:bg-slate-950 sm:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <SectionHead
            pill="Nineteen head-to-head comparisons"
            title="Pick the method you're using today"
            lede="Honest, practical breakdowns — what works, what breaks, and what CertTracker does differently."
          />
          <div className="mt-12 grid gap-5">
            {comparisons.map((comparison) => (
              <Link key={comparison.slug} href={`/compare/${comparison.slug}`} className="group block">
                <SoftCard className="flex items-start gap-5 p-7">
                  <span className={`flex h-13 w-13 shrink-0 items-center justify-center rounded-2xl p-3.5 ${comparison.tint}`}>
                    <comparison.icon className="h-6 w-6" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <h2 className="text-xl font-bold text-slate-900 transition-colors group-hover:text-indigo-700 dark:text-white dark:group-hover:text-indigo-400">
                      {comparison.title}
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-slate-500 dark:text-slate-400">{comparison.description}</p>
                    <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-indigo-600 dark:text-indigo-400">
                      Read comparison
                      <ArrowRight className="h-4 w-4 transition-transform" />
                    </span>
                  </div>
                </SoftCard>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <PageCTA
        title="Ready to Upgrade Your Certification Tracking?"
        copy="Stop tracking certifications in spreadsheets and paper binders. Explore a focused workspace for reminders, records, training, and reports."
        primaryLabel="Start Your Free 14-Day Trial"
      />

      <Footer />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
              {
                '@type': 'ListItem',
                position: 1,
                name: 'Home',
                item: 'https://getcerttracker.com',
              },
              {
                '@type': 'ListItem',
                position: 2,
                name: 'Compare',
              },
            ],
          }),
        }}
      />
    </>
  )
}

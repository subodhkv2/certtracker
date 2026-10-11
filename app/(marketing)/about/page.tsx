import Image from 'next/image'
import Link from 'next/link'
import type { Metadata } from 'next'
import { Navbar } from '@/components/marketing/navbar'
import { Footer } from '@/components/marketing/footer'
import { PageHero, PageCTA, SectionHead, SoftCard, Pill } from '@/components/marketing/soft'
import {
  Shield,
  Heart,
  Target,
  Users,
  ArrowRight,
  Mail,
  Zap,
  Globe,
  Clock,
  Award,
  CheckCircle2,
  Building2,
  TrendingUp,
  Lightbulb,
  FileCheck,
  Bell,
} from 'lucide-react'

export const metadata: Metadata = {
  title: 'About CertTracker — Our Story | getcerttracker.com',
  description:
    'Meet Subodh Kumar, founder & CEO of CertTracker, and co-founder Shubham Singh. Learn why we built simple certification tracking software for regulated industries.',
  alternates: {
    canonical: 'https://getcerttracker.com/about',
  },
  openGraph: {
    title: 'About CertTracker — Our Story',
    description:
      'Meet Subodh Kumar, founder & CEO of CertTracker, and co-founder Shubham Singh. Simple certification tracking software for regulated industries.',
    url: 'https://getcerttracker.com/about',
  },
  keywords: ['CertTracker founder', 'certification tracking company', 'about CertTracker'],
}

const metrics = [
  { icon: Globe, value: '4+', label: 'Industries Served', tint: 'bg-blue-100 text-blue-600 dark:bg-blue-500/15 dark:text-blue-400' },
  { icon: Award, value: '30+', label: 'Cert Templates', tint: 'bg-indigo-100 text-indigo-600 dark:bg-indigo-500/15 dark:text-indigo-400' },
  { icon: Clock, value: 'Fast', label: 'Guided Setup', tint: 'bg-violet-100 text-violet-600 dark:bg-violet-500/15 dark:text-violet-400' },
  { icon: Shield, value: '90 days', label: 'Early Warnings', tint: 'bg-emerald-100 text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-400' },
]

const missionCards = [
  { icon: FileCheck, title: 'Track Everything', desc: 'Every cert, license, and credential in one place', tint: 'bg-blue-100 text-blue-600 dark:bg-blue-500/15 dark:text-blue-400' },
  { icon: Bell, title: 'See Dates Early', desc: '90/60/30 day automated expiry reminders', tint: 'bg-amber-100 text-amber-600 dark:bg-amber-500/15 dark:text-amber-400' },
  { icon: Shield, title: 'Audit-Ready', desc: 'Generate compliance reports in seconds', tint: 'bg-emerald-100 text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-400' },
  { icon: TrendingUp, title: 'Simple Setup', desc: 'Add or import records at your pace', tint: 'bg-violet-100 text-violet-600 dark:bg-violet-500/15 dark:text-violet-400' },
]

const values = [
  {
    icon: Heart,
    title: 'Simplicity First',
    desc: "Compliance is already complicated. Your tools shouldn't be. If it's not simple enough to use without training, we haven't done our job.",
    tile: 'bg-gradient-to-br from-rose-100 to-rose-200 text-rose-500 dark:from-rose-500/20 dark:to-rose-500/10 dark:text-rose-400',
  },
  {
    icon: Target,
    title: 'Prevention Over Panic',
    desc: 'We give you 90 days of warning, not a frantic email the day before. Catching problems early means they never become emergencies — or fines.',
    tile: 'bg-gradient-to-br from-amber-100 to-amber-200 text-amber-500 dark:from-amber-500/20 dark:to-amber-500/10 dark:text-amber-400',
  },
  {
    icon: Users,
    title: 'Built for Real Businesses',
    desc: 'Not Fortune 500 companies with compliance departments. We serve the 10-person fleet, the growing construction crew, the local clinic.',
    tile: 'bg-gradient-to-br from-emerald-100 to-emerald-200 text-emerald-500 dark:from-emerald-500/20 dark:to-emerald-500/10 dark:text-emerald-400',
  },
]

const differentiators = [
  {
    title: 'Built by someone who understands the problem',
    desc: 'CertTracker is an independent product built around the operational work of maintaining qualification and training records.',
  },
  {
    title: 'Designed for small teams, not enterprises',
    desc: 'Add or import employees, define requirements, enter records, and schedule reminders without a consultant-led implementation.',
  },
  {
    title: 'Transparent, honest pricing',
    desc: 'No hidden fees. No per-user charges that surprise you as you grow. Simple plans that scale with your team, starting at $49/month.',
  },
  {
    title: 'Real support from real people',
    desc: 'When you reach out, you hear back from the team that built the product — not a call center script. We genuinely care about keeping your business safe.',
  },
]

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main id="main-content">
        <PageHero
          pill={<Pill><Zap className="h-3.5 w-3.5" />Meet the founder</Pill>}
          title={<>Protecting businesses,<br /><span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 bg-clip-text text-transparent dark:from-blue-400 dark:via-indigo-400 dark:to-violet-400">one cert at a time.</span></>}
          lede={<>I&rsquo;m <strong className="font-bold text-slate-900 dark:text-white">Subodh Kumar</strong> — software engineer turned entrepreneur. I built CertTracker because I saw too many good businesses get crushed by a problem that should have been solved years ago.</>}
          primaryCta={{ label: <>Try CertTracker free <ArrowRight className="h-4 w-4" /></>, href: '/signup' }}
          secondaryCta={{ label: <><Mail className="h-4 w-4" />Get in touch</>, href: '/contact' }}
        >
          <div className="mx-auto mt-14 max-w-sm">
            <div className="relative">
              <div className="absolute -inset-1.5 rounded-[2.2rem] bg-gradient-to-br from-blue-500 via-indigo-500 to-violet-500 opacity-40 blur-md" />
              <div className="relative overflow-hidden rounded-[2rem] shadow-soft-lg">
                <Image
                  src="/founder.jpg"
                  alt="Subodh Kumar - Founder & CEO of CertTracker"
                  width={400}
                  height={480}
                  className="h-96 w-full object-cover object-top"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6 text-left">
                  <p className="text-2xl font-extrabold tracking-tight text-white">Subodh Kumar</p>
                  <span className="mt-2 inline-block rounded-full bg-white/90 px-3.5 py-1 text-xs font-bold uppercase tracking-wide text-indigo-700">Founder & CEO</span>
                </div>
              </div>
            </div>
          </div>
        </PageHero>

        {/* ── Metrics Strip ── */}
        <section className="border-y border-slate-100 bg-white py-12 dark:border-white/5 dark:bg-slate-950">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 gap-5 sm:grid-cols-4">
              {metrics.map((stat) => (
                <SoftCard key={stat.label} className="p-6 text-center">
                  <span className={`mx-auto flex h-12 w-12 items-center justify-center rounded-2xl ${stat.tint}`}>
                    <stat.icon className="h-6 w-6" />
                  </span>
                  <p className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">{stat.value}</p>
                  <p className="mt-1 text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">{stat.label}</p>
                </SoftCard>
              ))}
            </div>
          </div>
        </section>

        {/* ── Mission ── */}
        <section className="bg-white py-20 sm:py-28 dark:bg-slate-950">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <div className="grid items-center gap-14 lg:grid-cols-2">
              <SectionHead
                align="left"
                pill="Our mission"
                title="No business should fail because of a missed expiration date"
                lede="Preventable compliance failures cost teams time, money, and confidence. Many small businesses still track certifications with spreadsheets, sticky notes, and hope. CertTracker exists to change that — a focused way to organize records, spot gaps, and act before renewal dates pass."
              />
              <div className="grid grid-cols-2 gap-4">
                {missionCards.map((item) => (
                  <SoftCard key={item.title} className="p-5">
                    <span className={`flex h-11 w-11 items-center justify-center rounded-2xl ${item.tint}`}>
                      <item.icon className="h-5 w-5" />
                    </span>
                    <h3 className="mt-4 text-sm font-extrabold text-slate-900 dark:text-white">{item.title}</h3>
                    <p className="mt-1 text-xs leading-relaxed text-slate-500 dark:text-slate-400">{item.desc}</p>
                  </SoftCard>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── Story ── */}
        <section className="bg-slate-50/70 py-20 sm:py-28 dark:bg-slate-900/40">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <SectionHead
              pill="Our story"
              title="Why I Built CertTracker"
              lede="It started with a phone call that changed everything."
            />

            <div className="mt-14 space-y-6">
              {/* Card 1 */}
              <SoftCard hover={false} className="p-8 sm:p-10">
                <div className="mb-4 flex items-start gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-rose-100 text-rose-500 dark:bg-rose-500/15 dark:text-rose-400">
                    <Building2 className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="font-extrabold text-slate-900 dark:text-white">The $16,000 Wake-Up Call</h3>
                    <p className="mt-0.5 text-xs font-medium text-slate-400 dark:text-slate-500">A family trucking company&rsquo;s story</p>
                  </div>
                </div>
                <p className="leading-[1.85] text-slate-600 dark:text-slate-300">
                  A small trucking company — 12 drivers, a family-run operation built over 20
                  years — had just been hit with a{' '}
                  <strong className="font-bold text-slate-900 dark:text-white">$16,000 FMCSA fine</strong>.
                  One driver had been on the road for three weeks with an expired CDL medical
                  card. Nobody knew. They tracked everything in a shared spreadsheet, and
                  somewhere between a busy Monday and a missed email, the expiration slipped
                  through.
                </p>
                <p className="mt-4 leading-[1.85] text-slate-600 dark:text-slate-300">
                  The fine nearly broke them. They had to delay payroll. Two drivers almost
                  quit. The owner — a man who&rsquo;d built his business from a single truck —
                  said:{' '}
                  <em className="font-medium text-slate-900 dark:text-white">
                    &ldquo;I thought I was on top of everything. I let my people down.&rdquo;
                  </em>
                </p>
              </SoftCard>

              {/* Card 2 — three mini stories */}
              <div className="grid gap-4 sm:grid-cols-3">
                <SoftCard hover={false} className="p-6">
                  <span className="mb-3 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-amber-600">
                    <Building2 className="h-3.5 w-3.5" /> Construction
                  </span>
                  <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    A foreman in Texas kept OSHA certs in a filing cabinet. When an inspector
                    showed up, he spent 45 minutes digging through folders. Fine:{' '}
                    <strong className="font-bold text-slate-900 dark:text-white">$14,000</strong>
                    {' '}&mdash; money meant for a new crew truck.
                  </p>
                </SoftCard>
                <SoftCard hover={false} className="p-6">
                  <span className="mb-3 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-rose-600">
                    <Heart className="h-3.5 w-3.5" /> Healthcare
                  </span>
                  <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    A clinic manager juggled 30 nurses&rsquo; licenses in Excel and phone
                    reminders. One BLS cert lapsed for 11 days. The clinic nearly lost its
                    accreditation. She said:{' '}
                    <em className="text-slate-900 dark:text-white">
                      &ldquo;I stay up at night worrying about what I might have missed.&rdquo;
                    </em>
                  </p>
                </SoftCard>
                <SoftCard hover={false} className="p-6">
                  <span className="mb-3 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-600">
                    <Users className="h-3.5 w-3.5" /> Food Service
                  </span>
                  <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    A restaurant owner&rsquo;s two food handler permits expired. The
                    establishment was shut down for 3 days. Loyal customers who saw the
                    &ldquo;closed&rdquo; sign never came back.{' '}
                    <em className="text-slate-900 dark:text-white">
                      &ldquo;Nobody told me.&rdquo;
                    </em>
                  </p>
                </SoftCard>
              </div>

              {/* Card 3 — conclusion */}
              <SoftCard hover={false} className="p-8 sm:p-10">
                <div className="mb-4 flex items-start gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-blue-100 text-blue-600 dark:bg-blue-500/15 dark:text-blue-400">
                    <Lightbulb className="h-5 w-5" />
                  </span>
                  <h3 className="pt-2 font-extrabold text-slate-900 dark:text-white">The Same Story, Every Time</h3>
                </div>
                <p className="leading-[1.85] text-slate-600 dark:text-slate-300">
                  Good people, running honest businesses, doing their best — buried under a
                  disconnected process spread across spreadsheets, folders, and calendar reminders.
                </p>
                <p className="mt-4 leading-[1.85] text-slate-600 dark:text-slate-300">
                  That&rsquo;s when I decided to build CertTracker. Not another bloated
                  enterprise platform. Something a small team could adopt at its own pace.
                  Something that would simply <em>watch the dates</em> and tell you — 90 days
                  out, 60 days out, 30 days out — so you never have to feel that pit in your
                  stomach when the auditor walks through the door.
                </p>
              </SoftCard>
            </div>

            {/* Quote */}
            <div className="mesh-cta relative mt-10 overflow-hidden rounded-[2rem] p-8 shadow-soft-lg sm:p-10">
              <div className="animate-floaty pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white/15 blur-2xl" />
              <div className="relative">
                <svg className="mb-4 h-8 w-8 text-white/30" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983z" />
                </svg>
                <p className="text-xl font-extrabold leading-relaxed text-white sm:text-2xl">
                  No business should lose everything because someone forgot to check a
                  spreadsheet. No owner should lie awake at night wondering if a certification
                  expired. That&rsquo;s the problem we exist to solve.
                </p>
                <div className="mt-6 flex items-center gap-3">
                  <div className="h-11 w-11 overflow-hidden rounded-full ring-2 ring-white/30">
                    <Image src="/founder.jpg" alt="Subodh Kumar" width={44} height={44} className="h-full w-full object-cover object-top" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-white">Subodh Kumar</p>
                    <p className="text-xs text-indigo-200">Founder & CEO, CertTracker</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── Leadership ── */}
        <section className="bg-white py-20 sm:py-28 dark:bg-slate-950">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <SectionHead
              pill="Leadership"
              title="The People Behind CertTracker"
              lede="A lean, focused team driven by one conviction: compliance should protect your business, not burden it."
            />

            <div className="mt-14 space-y-6">
              {/* Subodh — Founder spotlight */}
              <SoftCard hover={false} className="relative overflow-hidden p-8 sm:p-10">
                <span className="absolute right-8 top-6 hidden text-xs font-bold uppercase tracking-[0.2em] text-indigo-200 sm:block">Founder</span>
                <div className="flex flex-col items-center gap-8 sm:flex-row sm:items-start">
                  <div className="relative shrink-0">
                    <div className="absolute -inset-1.5 rounded-[1.4rem] bg-gradient-to-br from-blue-500 via-indigo-500 to-violet-600 opacity-40 blur-md" />
                    <div className="relative h-44 w-36 overflow-hidden rounded-[1.2rem] shadow-soft sm:h-52 sm:w-40">
                      <Image src="/founder.jpg" alt="Subodh Kumar - Founder & CEO" width={220} height={264} className="h-full w-full object-cover object-top" />
                    </div>
                  </div>
                  <div className="flex-1 text-center sm:text-left">
                    <h3 className="text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white">Subodh Kumar</h3>
                    <span className="mb-5 mt-2 inline-block rounded-full bg-gradient-to-r from-blue-600 to-violet-600 px-3.5 py-1 text-xs font-bold uppercase tracking-wide text-white">Founder & CEO</span>
                    <p className="text-[15px] leading-relaxed text-slate-600 dark:text-slate-300">
                      A technologist at heart with an entrepreneur&rsquo;s drive, Subodh
                      identified a critical gap in how regulated industries manage workforce
                      compliance — and set out to close it. He architected CertTracker from
                      the ground up, translating real conversations with business owners into
                      a platform purpose-built for the teams that need it most.
                    </p>
                    <p className="mt-3 text-[15px] leading-relaxed text-slate-600 dark:text-slate-300">
                      From product strategy and system architecture to customer success, he
                      leads every dimension of CertTracker with a singular focus: making
                      compliance effortless for small and mid-size businesses.
                    </p>
                    <div className="mt-5 flex flex-wrap justify-center gap-2 sm:justify-start">
                      {['Product Vision', 'Engineering', 'Architecture', 'Customer Success'].map((tag) => (
                        <Pill key={tag} color="blue">{tag}</Pill>
                      ))}
                    </div>
                    <a
                      href="https://www.linkedin.com/company/getcerttracker/?viewAsMember=true"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-indigo-600 hover:text-indigo-700 dark:text-indigo-400 dark:hover:text-indigo-300"
                    >
                      Connect on LinkedIn <ArrowRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              </SoftCard>

              {/* Shubham — Co-Founder */}
              <SoftCard hover={false} className="p-8 sm:p-10">
                <div className="flex flex-col items-center gap-8 sm:flex-row sm:items-start">
                  <div className="relative shrink-0">
                    <div className="absolute -inset-1 rounded-[1.4rem] bg-gradient-to-br from-indigo-400 to-violet-500 opacity-40 blur-sm" />
                    <div className="relative h-40 w-32 overflow-hidden rounded-[1.2rem] shadow-soft sm:h-44 sm:w-36">
                      <Image src="/cofounder.jpg" alt="Shubham Singh - Co-Founder" width={200} height={224} className="h-full w-full object-cover object-top" />
                    </div>
                  </div>
                  <div className="flex-1 text-center sm:text-left">
                    <h3 className="text-xl font-extrabold tracking-tight text-slate-900 dark:text-white">Shubham Singh</h3>
                    <span className="mb-5 mt-2 inline-block rounded-full bg-indigo-100 px-3.5 py-1 text-xs font-bold text-indigo-700 dark:bg-indigo-500/15 dark:text-indigo-300">Co-Founder</span>
                    <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                      Shubham spearheads CertTracker&rsquo;s go-to-market strategy, leading
                      efforts across marketing, brand development, and strategic partnerships.
                      His focus is ensuring the right businesses discover CertTracker at the
                      right time — and that every touchpoint builds trust and long-term value.
                    </p>
                    <div className="mt-5 flex flex-wrap justify-center gap-2 sm:justify-start">
                      {['Marketing Strategy', 'Business Development', 'Partnerships'].map((tag) => (
                        <Pill key={tag} color="violet">{tag}</Pill>
                      ))}
                    </div>
                  </div>
                </div>
              </SoftCard>
            </div>
          </div>
        </section>

        {/* ── Values ── */}
        <section className="bg-slate-50/70 py-20 sm:py-28 dark:bg-slate-900/40">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <SectionHead
              pill="Our values"
              title="What We Stand For"
              lede="The principles behind every feature, every decision, and every line of code."
            />
            <div className="mt-14 grid gap-5 sm:grid-cols-3">
              {values.map((value) => (
                <SoftCard key={value.title} className="p-8">
                  <span className={`flex h-13 w-13 items-center justify-center rounded-2xl ${value.tile} p-3.5`}>
                    <value.icon className="h-6 w-6" />
                  </span>
                  <h3 className="mt-5 text-lg font-extrabold text-slate-900 dark:text-white">{value.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-500 dark:text-slate-400">{value.desc}</p>
                </SoftCard>
              ))}
            </div>
          </div>
        </section>

        {/* ── Why CertTracker ── */}
        <section className="bg-white py-20 sm:py-28 dark:bg-slate-950">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <SectionHead
              pill="Why CertTracker"
              title="What Makes Us Different"
            />
            <div className="mt-12 space-y-4">
              {differentiators.map((item) => (
                <SoftCard key={item.title} hover={false} className="flex gap-4 p-6">
                  <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-emerald-500" />
                  <div>
                    <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">{item.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-slate-500 dark:text-slate-400">{item.desc}</p>
                  </div>
                </SoftCard>
              ))}
            </div>
          </div>
        </section>

        <PageCTA
          title="Ready to protect your business?"
          copy="Start your 14-day free trial and see how CertTracker keeps your team qualified, trained, and audit-ready."
        />
      </main>

      <Footer />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            {
              '@context': 'https://schema.org',
              '@type': 'Person',
              name: 'Subodh Kumar',
              jobTitle: 'Founder & CEO',
              url: 'https://getcerttracker.com/about',
              image: 'https://getcerttracker.com/founder.jpg',
              worksFor: {
                '@type': 'Organization',
                name: 'CertTracker',
                url: 'https://getcerttracker.com',
              },
              sameAs: ['https://www.linkedin.com/company/getcerttracker/'],
            },
            {
              '@context': 'https://schema.org',
              '@type': 'Person',
              name: 'Shubham Singh',
              jobTitle: 'Co-Founder',
              url: 'https://getcerttracker.com/about',
              image: 'https://getcerttracker.com/cofounder.jpg',
              worksFor: {
                '@type': 'Organization',
                name: 'CertTracker',
                url: 'https://getcerttracker.com',
              },
            },
          ]),
        }}
      />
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
                name: 'About',
                item: 'https://getcerttracker.com/about',
              },
            ],
          }),
        }}
      />
    </>
  )
}

import Image from 'next/image'
import Link from 'next/link'
import type { Metadata } from 'next'
import { Navbar } from '@/components/marketing/navbar'
import { Footer } from '@/components/marketing/footer'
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

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main id="main-content">
        {/* ── Hero ── */}
        <section className="relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-blue-950 to-indigo-950" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(59,130,246,0.15),transparent_60%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,rgba(99,102,241,0.1),transparent_60%)]" />
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-blue-500/5 rounded-full blur-3xl" />

          <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-28 lg:py-36">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
              {/* Left — text */}
              <div className="text-center lg:text-left order-2 lg:order-1">
                <div className="inline-flex items-center gap-2 bg-white/5 backdrop-blur-sm text-blue-300 text-xs font-semibold px-4 py-1.5 rounded-full border border-white/10 mb-8">
                  <Zap className="h-3.5 w-3.5" />
                  Meet the Founder
                </div>
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-[1.1] mb-6 tracking-tight">
                  Protecting businesses,
                  <br />
                  <span className="bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-400 bg-clip-text text-transparent">
                    one cert at a time.
                  </span>
                </h1>
                <p className="text-lg text-slate-300 leading-relaxed max-w-lg mx-auto lg:mx-0 mb-10">
                  I&rsquo;m <strong className="text-white font-semibold">Subodh Kumar</strong> — software
                  engineer turned entrepreneur. I built CertTracker because I saw too many good
                  businesses get crushed by a problem that should have been solved years ago.
                </p>

                <div className="flex flex-wrap items-center gap-3 justify-center lg:justify-start">
                  <Link
                    href="/signup"
                    className="inline-flex items-center gap-2 bg-white text-slate-900 text-sm font-semibold px-7 py-3.5 rounded-xl hover:bg-slate-100 transition-colors shadow-lg shadow-white/10"
                  >
                    Try CertTracker Free <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 bg-white/10 text-white text-sm font-semibold px-7 py-3.5 rounded-xl border border-white/15 hover:bg-white/20 transition-colors"
                  >
                    <Mail className="h-4 w-4" /> Get in Touch
                  </Link>
                </div>
              </div>

              {/* Right — photo */}
              <div className="flex justify-center order-1 lg:order-2">
                <div className="relative group">
                  <div className="absolute -inset-1.5 bg-gradient-to-br from-blue-500 via-indigo-500 to-purple-500 rounded-3xl opacity-50 blur-md group-hover:opacity-70 transition-opacity duration-500" />
                  <div className="relative w-72 h-80 sm:w-80 sm:h-96 rounded-3xl overflow-hidden shadow-2xl ring-1 ring-white/10">
                    <Image
                      src="/founder.jpg"
                      alt="Subodh Kumar - Founder & CEO of CertTracker"
                      width={400}
                      height={480}
                      className="w-full h-full object-cover object-top"
                      priority
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/20 to-transparent" />
                    <div className="absolute bottom-0 left-0 right-0 p-6">
                      <h2 className="text-2xl font-bold text-white tracking-tight">
                        Subodh Kumar
                      </h2>
                      <span className="inline-block bg-blue-500 text-white text-xs font-bold px-3 py-1 rounded-full mt-2 uppercase tracking-wide">
                        Founder & CEO
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── Metrics Strip ── */}
        <section className="relative -mt-px border-y border-gray-100 dark:border-white/5 bg-white dark:bg-slate-900">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-10">
              {[
                { icon: Globe, value: '4+', label: 'Industries Served', color: 'blue' },
                { icon: Award, value: '30+', label: 'Cert Templates', color: 'indigo' },
                { icon: Clock, value: '15 min', label: 'Average Setup', color: 'purple' },
                { icon: Shield, value: '90 days', label: 'Early Warnings', color: 'emerald' },
              ].map((stat) => (
                <div key={stat.label} className="text-center">
                  <div
                    className={`inline-flex items-center justify-center h-11 w-11 rounded-xl bg-${stat.color}-50 dark:bg-${stat.color}-500/10 mb-3`}
                  >
                    <stat.icon className={`h-5 w-5 text-${stat.color}-600 dark:text-${stat.color}-400`} />
                  </div>
                  <p className="text-2xl sm:text-3xl font-extrabold text-gray-900 dark:text-white tracking-tight">
                    {stat.value}
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 font-medium uppercase tracking-wider">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Mission ── */}
        <section className="py-20 lg:py-28 bg-white dark:bg-slate-900">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-14 items-center">
              <div>
                <span className="text-sm font-bold text-blue-600 dark:text-blue-400 uppercase tracking-wider">
                  Our Mission
                </span>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 dark:text-white mt-3 leading-tight tracking-tight">
                  No business should fail because of a missed expiration date
                </h2>
                <p className="mt-6 text-gray-600 dark:text-gray-300 leading-relaxed text-lg">
                  Regulated industries lose{' '}
                  <strong className="text-gray-900 dark:text-white">billions every year</strong> to
                  preventable compliance failures. Most small businesses still track
                  certifications with spreadsheets, sticky notes, and hope.
                </p>
                <p className="mt-4 text-gray-600 dark:text-gray-300 leading-relaxed text-lg">
                  CertTracker exists to change that — giving every 10-person fleet, growing
                  crew, and local clinic the same compliance protection that Fortune 500
                  companies take for granted.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                {[
                  {
                    icon: FileCheck,
                    title: 'Track Everything',
                    desc: 'Every cert, license, and credential in one place',
                  },
                  {
                    icon: Bell,
                    title: 'Never Miss a Date',
                    desc: '90/60/30 day automated expiry reminders',
                  },
                  {
                    icon: Shield,
                    title: 'Audit-Ready',
                    desc: 'Generate compliance reports in seconds',
                  },
                  {
                    icon: TrendingUp,
                    title: 'Simple Setup',
                    desc: 'Up and running in under 15 minutes',
                  },
                ].map((item) => (
                  <div
                    key={item.title}
                    className="bg-slate-50 dark:bg-slate-800/50 rounded-2xl p-5 border border-gray-100 dark:border-white/5"
                  >
                    <div className="h-10 w-10 rounded-xl bg-blue-100 dark:bg-blue-500/10 flex items-center justify-center mb-3">
                      <item.icon className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                    </div>
                    <h3 className="font-bold text-gray-900 dark:text-white text-sm">
                      {item.title}
                    </h3>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── Story ── */}
        <section className="py-20 lg:py-28 bg-slate-50 dark:bg-slate-800/30">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-14">
              <span className="text-sm font-bold text-blue-600 dark:text-blue-400 uppercase tracking-wider">
                Our Story
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 dark:text-white mt-3 tracking-tight">
                Why I Built CertTracker
              </h2>
              <p className="mt-4 text-gray-600 dark:text-gray-300 max-w-2xl mx-auto text-lg">
                It started with a phone call that changed everything.
              </p>
            </div>

            {/* Story cards */}
            <div className="space-y-6">
              {/* Card 1 */}
              <div className="bg-white dark:bg-slate-900 rounded-2xl p-8 sm:p-10 border border-gray-100 dark:border-white/5 shadow-sm">
                <div className="flex items-start gap-4 mb-4">
                  <div className="shrink-0 h-10 w-10 rounded-xl bg-red-50 dark:bg-red-500/10 flex items-center justify-center">
                    <Building2 className="h-5 w-5 text-red-500" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 dark:text-white">
                      The $16,000 Wake-Up Call
                    </h3>
                    <p className="text-xs text-gray-500 dark:text-gray-400 font-medium mt-0.5">
                      A family trucking company&rsquo;s story
                    </p>
                  </div>
                </div>
                <p className="text-gray-600 dark:text-gray-300 leading-[1.85]">
                  A small trucking company — 12 drivers, a family-run operation built over 20
                  years — had just been hit with a{' '}
                  <strong className="text-gray-900 dark:text-white">$16,000 FMCSA fine</strong>.
                  One driver had been on the road for three weeks with an expired CDL medical
                  card. Nobody knew. They tracked everything in a shared spreadsheet, and
                  somewhere between a busy Monday and a missed email, the expiration slipped
                  through.
                </p>
                <p className="mt-4 text-gray-600 dark:text-gray-300 leading-[1.85]">
                  The fine nearly broke them. They had to delay payroll. Two drivers almost
                  quit. The owner — a man who&rsquo;d built his business from a single truck —
                  said:{' '}
                  <em className="text-gray-900 dark:text-white font-medium">
                    &ldquo;I thought I was on top of everything. I let my people down.&rdquo;
                  </em>
                </p>
              </div>

              {/* Card 2 — three mini stories */}
              <div className="grid sm:grid-cols-3 gap-4">
                <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-gray-100 dark:border-white/5 shadow-sm">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-600 dark:text-amber-400 uppercase tracking-wider mb-3">
                    <Building2 className="h-3.5 w-3.5" /> Construction
                  </span>
                  <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
                    A foreman in Texas kept OSHA certs in a filing cabinet. When an inspector
                    showed up, he spent 45 minutes digging through folders. Fine:{' '}
                    <strong className="text-gray-900 dark:text-white">$14,000</strong>
                    {' '}&mdash; money meant for a new crew truck.
                  </p>
                </div>
                <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-gray-100 dark:border-white/5 shadow-sm">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-rose-600 dark:text-rose-400 uppercase tracking-wider mb-3">
                    <Heart className="h-3.5 w-3.5" /> Healthcare
                  </span>
                  <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
                    A clinic manager juggled 30 nurses&rsquo; licenses in Excel and phone
                    reminders. One BLS cert lapsed for 11 days. The clinic nearly lost its
                    accreditation. She said:{' '}
                    <em className="text-gray-900 dark:text-white">
                      &ldquo;I stay up at night worrying about what I might have missed.&rdquo;
                    </em>
                  </p>
                </div>
                <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-gray-100 dark:border-white/5 shadow-sm">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider mb-3">
                    <Users className="h-3.5 w-3.5" /> Food Service
                  </span>
                  <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
                    A restaurant owner&rsquo;s two food handler permits expired. The
                    establishment was shut down for 3 days. Loyal customers who saw the
                    &ldquo;closed&rdquo; sign never came back.{' '}
                    <em className="text-gray-900 dark:text-white">
                      &ldquo;Nobody told me.&rdquo;
                    </em>
                  </p>
                </div>
              </div>

              {/* Card 3 — conclusion */}
              <div className="bg-white dark:bg-slate-900 rounded-2xl p-8 sm:p-10 border border-gray-100 dark:border-white/5 shadow-sm">
                <div className="flex items-start gap-4 mb-4">
                  <div className="shrink-0 h-10 w-10 rounded-xl bg-blue-50 dark:bg-blue-500/10 flex items-center justify-center">
                    <Lightbulb className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                  </div>
                  <h3 className="font-bold text-gray-900 dark:text-white pt-2">
                    The Same Story, Every Time
                  </h3>
                </div>
                <p className="text-gray-600 dark:text-gray-300 leading-[1.85]">
                  Good people, running honest businesses, doing their best — buried under a
                  compliance system designed for Fortune 500 companies with entire legal
                  departments. They were using spreadsheets, sticky notes, calendar reminders,
                  and prayers.
                </p>
                <p className="mt-4 text-gray-600 dark:text-gray-300 leading-[1.85]">
                  That&rsquo;s when I decided to build CertTracker. Not another bloated
                  enterprise platform with six-month onboarding. Something a{' '}
                  <strong className="text-gray-900 dark:text-white">
                    10-person team could set up in 15 minutes
                  </strong>
                  . Something that would simply <em>watch the dates</em> and tell you — 90 days
                  out, 60 days out, 30 days out — so you never have to feel that pit in your
                  stomach when the auditor walks through the door.
                </p>
              </div>
            </div>

            {/* Quote */}
            <div className="mt-10 bg-gradient-to-br from-blue-600 to-indigo-700 rounded-2xl p-8 sm:p-10 shadow-xl shadow-blue-600/10">
              <svg
                className="h-8 w-8 text-white/30 mb-4"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983z" />
              </svg>
              <p className="text-xl sm:text-2xl font-bold text-white leading-relaxed">
                No business should lose everything because someone forgot to check a
                spreadsheet. No owner should lie awake at night wondering if a certification
                expired. That&rsquo;s the problem we exist to solve.
              </p>
              <div className="flex items-center gap-3 mt-6">
                <div className="h-10 w-10 rounded-full overflow-hidden ring-2 ring-white/20">
                  <Image
                    src="/founder.jpg"
                    alt="Subodh Kumar"
                    width={40}
                    height={40}
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div>
                  <p className="text-white font-semibold text-sm">Subodh Kumar</p>
                  <p className="text-blue-200 text-xs">Founder & CEO, CertTracker</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── Leadership ── */}
        <section className="py-20 lg:py-28 bg-white dark:bg-slate-900">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <span className="text-sm font-bold text-indigo-600 dark:text-indigo-400 uppercase tracking-wider">
                Leadership
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 dark:text-white mt-3 tracking-tight">
                The People Behind CertTracker
              </h2>
              <p className="mt-4 text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
                A lean, focused team driven by one conviction: compliance should protect your
                business, not burden it.
              </p>
            </div>

            {/* Subodh — Founder spotlight */}
            <div className="relative bg-gradient-to-br from-slate-50 via-blue-50/30 to-indigo-50/40 dark:from-slate-800/80 dark:via-blue-900/20 dark:to-indigo-900/10 rounded-3xl p-8 sm:p-10 border border-gray-100 dark:border-white/5 shadow-sm mb-8">
              <div className="absolute top-6 right-8 hidden sm:block">
                <span className="text-xs font-bold text-blue-600/40 dark:text-blue-400/20 uppercase tracking-[0.2em]">
                  Founder
                </span>
              </div>
              <div className="flex flex-col sm:flex-row gap-8 items-center sm:items-start">
                <div className="shrink-0 relative group">
                  <div className="absolute -inset-1.5 bg-gradient-to-br from-blue-500 via-indigo-500 to-purple-600 rounded-2xl opacity-40 blur-md group-hover:opacity-60 transition-opacity duration-500" />
                  <div className="relative w-36 h-40 sm:w-40 sm:h-48 rounded-2xl overflow-hidden ring-1 ring-white/20">
                    <Image
                      src="/founder.jpg"
                      alt="Subodh Kumar - Founder & CEO"
                      width={220}
                      height={264}
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                </div>
                <div className="text-center sm:text-left flex-1">
                  <h3 className="text-2xl font-extrabold text-gray-900 dark:text-white tracking-tight">
                    Subodh Kumar
                  </h3>
                  <span className="inline-block bg-blue-600 text-white text-xs font-bold px-3.5 py-1 rounded-full mt-2 mb-5 uppercase tracking-wide">
                    Founder & CEO
                  </span>
                  <p className="text-[15px] text-gray-700 dark:text-gray-300 leading-relaxed">
                    A technologist at heart with an entrepreneur&rsquo;s drive, Subodh
                    identified a critical gap in how regulated industries manage workforce
                    compliance — and set out to close it. He architected CertTracker from
                    the ground up, translating real conversations with business owners into
                    a platform purpose-built for the teams that need it most.
                  </p>
                  <p className="text-[15px] text-gray-700 dark:text-gray-300 leading-relaxed mt-3">
                    From product strategy and system architecture to customer success, he
                    leads every dimension of CertTracker with a singular focus: making
                    compliance effortless for small and mid-size businesses.
                  </p>
                  <div className="flex flex-wrap gap-2 mt-5 justify-center sm:justify-start">
                    {['Product Vision', 'Engineering', 'Architecture', 'Customer Success'].map(
                      (tag) => (
                        <span
                          key={tag}
                          className="text-xs font-semibold text-blue-700 dark:text-blue-300 bg-blue-50 dark:bg-blue-500/10 px-3 py-1 rounded-lg border border-blue-100 dark:border-blue-500/20"
                        >
                          {tag}
                        </span>
                      )
                    )}
                  </div>
                  <a
                    href="https://www.linkedin.com/company/getcerttracker/?viewAsMember=true"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 mt-5 transition-colors"
                  >
                    Connect on LinkedIn <ArrowRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </div>

            {/* Shubham — Co-Founder */}
            <div className="bg-slate-50 dark:bg-slate-800/40 rounded-3xl p-8 sm:p-10 border border-gray-100 dark:border-white/5 shadow-sm">
              <div className="flex flex-col sm:flex-row gap-8 items-center sm:items-start">
                <div className="shrink-0 relative group">
                  <div className="absolute -inset-1 bg-gradient-to-br from-indigo-400 to-purple-500 rounded-2xl opacity-40 blur-sm group-hover:opacity-60 transition-opacity duration-500" />
                  <div className="relative w-32 h-36 sm:w-36 sm:h-40 rounded-2xl overflow-hidden ring-1 ring-white/10">
                    <Image
                      src="/cofounder.jpg"
                      alt="Shubham Singh - Co-Founder"
                      width={200}
                      height={224}
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                </div>
                <div className="text-center sm:text-left flex-1">
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white tracking-tight">
                    Shubham Singh
                  </h3>
                  <span className="inline-block bg-indigo-100 dark:bg-indigo-500/10 text-indigo-700 dark:text-indigo-300 text-xs font-semibold px-3.5 py-1 rounded-full mt-2 mb-5">
                    Co-Founder
                  </span>
                  <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
                    Shubham spearheads CertTracker&rsquo;s go-to-market strategy, leading
                    efforts across marketing, brand development, and strategic partnerships.
                    His focus is ensuring the right businesses discover CertTracker at the
                    right time — and that every touchpoint builds trust and long-term value.
                  </p>
                  <div className="flex flex-wrap gap-2 mt-5 justify-center sm:justify-start">
                    {['Marketing Strategy', 'Business Development', 'Partnerships'].map(
                      (tag) => (
                        <span
                          key={tag}
                          className="text-xs font-medium text-indigo-700 dark:text-indigo-300 bg-indigo-50 dark:bg-indigo-500/10 px-3 py-1 rounded-lg border border-indigo-100 dark:border-indigo-500/20"
                        >
                          {tag}
                        </span>
                      )
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── Values ── */}
        <section className="py-20 lg:py-28 bg-slate-50 dark:bg-slate-800/30">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-14">
              <span className="text-sm font-bold text-indigo-600 dark:text-indigo-400 uppercase tracking-wider">
                Our Values
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 dark:text-white mt-3 tracking-tight">
                What We Stand For
              </h2>
              <p className="mt-4 text-gray-600 dark:text-gray-300 max-w-lg mx-auto">
                The principles behind every feature, every decision, and every line of code.
              </p>
            </div>

            <div className="grid sm:grid-cols-3 gap-6">
              {[
                {
                  icon: Heart,
                  title: 'Simplicity First',
                  desc: "Compliance is already complicated. Your tools shouldn't be. If it's not simple enough to use without training, we haven't done our job.",
                  gradient: 'from-rose-50 to-rose-100 dark:from-rose-500/10 dark:to-rose-500/20',
                  iconColor: 'text-rose-500',
                },
                {
                  icon: Target,
                  title: 'Prevention Over Panic',
                  desc: 'We give you 90 days of warning, not a frantic email the day before. Catching problems early means they never become emergencies — or fines.',
                  gradient:
                    'from-amber-50 to-amber-100 dark:from-amber-500/10 dark:to-amber-500/20',
                  iconColor: 'text-amber-500',
                },
                {
                  icon: Users,
                  title: 'Built for Real Businesses',
                  desc: 'Not Fortune 500 companies with compliance departments. We serve the 10-person fleet, the growing construction crew, the local clinic.',
                  gradient:
                    'from-emerald-50 to-emerald-100 dark:from-emerald-500/10 dark:to-emerald-500/20',
                  iconColor: 'text-emerald-500',
                },
              ].map((value) => (
                <div
                  key={value.title}
                  className="bg-white dark:bg-slate-900 rounded-2xl p-8 border border-gray-100 dark:border-white/5 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
                >
                  <div
                    className={`h-12 w-12 rounded-xl bg-gradient-to-br ${value.gradient} flex items-center justify-center mb-5`}
                  >
                    <value.icon className={`h-6 w-6 ${value.iconColor}`} />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
                    {value.title}
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
                    {value.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Why CertTracker ── */}
        <section className="py-20 lg:py-28 bg-white dark:bg-slate-900">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-14">
              <span className="text-sm font-bold text-blue-600 dark:text-blue-400 uppercase tracking-wider">
                Why CertTracker
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 dark:text-white mt-3 tracking-tight">
                What Makes Us Different
              </h2>
            </div>

            <div className="space-y-4">
              {[
                {
                  title: 'Built by someone who understands the problem',
                  desc: 'CertTracker isn\'t a side-project by a big software company. It was built from the ground up after talking to dozens of business owners in regulated industries.',
                },
                {
                  title: 'Designed for small teams, not enterprises',
                  desc: 'No six-month onboarding, no consultant-required setup. Upload your certs, set your dates, and you\'re protected — in under 15 minutes.',
                },
                {
                  title: 'Transparent, honest pricing',
                  desc: 'No hidden fees. No per-user charges that surprise you as you grow. Simple plans that scale with your team, starting at $49/month.',
                },
                {
                  title: 'Real support from real people',
                  desc: 'When you reach out, you hear back from the team that built the product — not a call center script. We genuinely care about keeping your business safe.',
                },
              ].map((item, i) => (
                <div
                  key={i}
                  className="flex gap-4 bg-slate-50 dark:bg-slate-800/40 rounded-2xl p-6 border border-gray-100 dark:border-white/5"
                >
                  <div className="shrink-0 pt-0.5">
                    <CheckCircle2 className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 dark:text-white text-sm">
                      {item.title}
                    </h3>
                    <p className="text-sm text-gray-600 dark:text-gray-300 mt-1 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── CTA ── */}
        <section className="py-20 bg-slate-50 dark:bg-slate-800/30">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <div className="relative overflow-hidden rounded-3xl">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-700" />
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(255,255,255,0.15),transparent_60%)]" />
              <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
              <div className="relative p-12 sm:p-16">
                <Shield className="h-12 w-12 mx-auto mb-6 text-white/80" />
                <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-4 tracking-tight">
                  Ready to Protect Your Business?
                </h2>
                <p className="text-blue-100 mb-10 max-w-md mx-auto text-lg">
                  Join businesses across trucking, construction, healthcare, and food service
                  who trust CertTracker to keep them compliant.
                </p>
                <div className="flex flex-wrap items-center gap-3 justify-center">
                  <Link
                    href="/signup"
                    className="inline-flex items-center gap-2 bg-white text-blue-700 font-semibold px-8 py-4 rounded-xl hover:bg-blue-50 transition-colors shadow-lg shadow-white/10 text-sm"
                  >
                    Start Free Trial <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link
                    href="/pricing"
                    className="inline-flex items-center gap-2 bg-white/15 text-white font-semibold px-8 py-4 rounded-xl border border-white/20 hover:bg-white/25 transition-colors text-sm"
                  >
                    View Pricing
                  </Link>
                </div>
                <p className="text-xs text-blue-200 mt-6">
                  14-day free trial &middot; No credit card required
                </p>
              </div>
            </div>
          </div>
        </section>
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

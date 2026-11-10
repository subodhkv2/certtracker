'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import {
  ArrowRight, ArrowUpRight, BellRing, FileCheck, Users, UploadCloud,
  LayoutDashboard, GraduationCap, TrendingDown, PartyPopper,
} from 'lucide-react'
import { SectionHead, SoftCard, Pill } from './soft'

/* ---------- The cost of waiting ---------- */
const problems = [
  { industry: 'Trucking', fine: '$16,000+', copy: 'An expired CDL medical card can cost up to $19,246 per FMCSA violation.', tint: 'bg-blue-100 text-blue-700 dark:bg-blue-500/15 dark:text-blue-400', emoji: '🚚' },
  { industry: 'Construction', fine: '$165,514', copy: 'OSHA willful violation fines can reach $165,514 per incident.', tint: 'bg-amber-100 text-amber-700 dark:bg-amber-500/15 dark:text-amber-400', emoji: '🏗️' },
  { industry: 'Healthcare', fine: '$1.5M/yr', copy: 'HIPAA violations can cost up to $1.5 million per year per category.', tint: 'bg-rose-100 text-rose-700 dark:bg-rose-500/15 dark:text-rose-400', emoji: '🏥' },
  { industry: 'Food Service', fine: 'Shutdown', copy: 'An expired food handler permit can close your establishment immediately.', tint: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-400', emoji: '🍽️' },
]

export function ProblemSection() {
  return (
    <section className="bg-white dark:bg-slate-950 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-80px' }} transition={{ duration: 0.7 }}>
          <SectionHead
            pill="The cost of inaction"
            title={<>Expired certifications <span className="text-rose-600 dark:text-rose-400">cost real money.</span></>}
            lede="One missed expiration date can mean massive fines, shutdowns, or worse. Most businesses track this in spreadsheets — until it's too late."
          />
        </motion.div>
        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {problems.map((p, i) => (
            <motion.div
              key={p.industry}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, delay: i * 0.08 }}
            >
              <SoftCard className="h-full p-7">
                <div className="flex items-center justify-between">
                  <span className={`rounded-full px-3 py-1 text-xs font-bold ${p.tint}`}>{p.industry}</span>
                  <span className="text-2xl">{p.emoji}</span>
                </div>
                <p className="mt-4 flex items-center gap-2 text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
                  <TrendingDown className="h-6 w-6 text-rose-400" />
                  {p.fine}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-slate-500 dark:text-slate-400">{p.copy}</p>
              </SoftCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ---------- How it works ---------- */
const steps = [
  { icon: Users, tint: 'bg-blue-100 text-blue-600 dark:bg-blue-500/15 dark:text-blue-400', title: 'Add your team', copy: 'Enter names, roles, departments. Or import a spreadsheet in 30 seconds.' },
  { icon: BellRing, tint: 'bg-violet-100 text-violet-600 dark:bg-violet-500/15 dark:text-violet-400', title: 'Set requirements', copy: 'Pick certifications & training from templates, assign to roles, set reminder schedules.' },
  { icon: PartyPopper, tint: 'bg-emerald-100 text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-400', title: 'Relax — we watch dates', copy: 'Automatic reminders at 90, 60, 30, 7 and 1 day. Audit reports in one click.' },
]

export function HowItWorks() {
  return (
    <section className="relative overflow-hidden bg-[#f4f5fa] dark:bg-slate-950 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-80px' }} transition={{ duration: 0.7 }}>
          <SectionHead
            pill="How it works"
            title="Up and running in minutes"
            lede="No implementation project. No consultants. Just add your team and breathe easy."
          />
        </motion.div>
        <div className="relative mt-14 grid grid-cols-1 gap-5 md:grid-cols-3">
          {/* connector line */}
          <div className="pointer-events-none absolute left-[16%] right-[16%] top-16 hidden border-t-2 border-dashed border-indigo-200 dark:border-indigo-500/20 md:block" />
          {steps.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, delay: i * 0.12 }}
              className="relative"
            >
              <SoftCard className="h-full p-8 text-center">
                <div className="relative mx-auto w-fit">
                  <motion.span
                    className={`inline-flex h-16 w-16 items-center justify-center rounded-2xl ${s.tint} shadow-sm`}
                  >
                    <s.icon className="h-7 w-7" />
                  </motion.span>
                  <span className="absolute -right-3 -top-3 flex h-8 w-8 items-center justify-center rounded-full bg-slate-900 dark:bg-white text-sm font-bold text-white dark:text-slate-900 shadow-sm">
                    {i + 1}
                  </span>
                </div>
                <h3 className="mt-6 text-xl font-bold text-slate-900 dark:text-white">{s.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-500 dark:text-slate-400">{s.copy}</p>
              </SoftCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ---------- Feature bento ---------- */
const features = [
  { icon: BellRing, tint: 'bg-amber-100 text-amber-600 dark:bg-amber-500/15 dark:text-amber-400', title: 'Automatic reminders', copy: 'Email alerts on all plans; Email + SMS on Pro and up, at 90, 60, 30, 7 and 1 day before anything expires. Nobody slips through.' },
  { icon: FileCheck, tint: 'bg-emerald-100 text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-400', title: 'Audit-ready reports', copy: 'Generate professional PDF reports in one click when auditors arrive. Filterable by anything.' },
  { icon: UploadCloud, tint: 'bg-blue-100 text-blue-600 dark:bg-blue-500/15 dark:text-blue-400', title: 'Document upload', copy: 'Snap photos or upload PDFs of certificates. Access them anywhere, anytime.' },
  { icon: Users, tint: 'bg-violet-100 text-violet-600 dark:bg-violet-500/15 dark:text-violet-400', title: 'Employee self-portal', copy: 'Employees upload their own certs and complete training. Less admin work for you.' },
  { icon: LayoutDashboard, tint: 'bg-rose-100 text-rose-600 dark:bg-rose-500/15 dark:text-rose-400', title: 'Compliance matrix', copy: 'One live view of every employee × every requirement. Gaps glow before they hurt.' },
  { icon: GraduationCap, tint: 'bg-sky-100 text-sky-600 dark:bg-sky-500/15 dark:text-sky-400', title: 'Training & classes', copy: 'Create courses, schedule classes, track attendance and completion history.' },
]

export function FeaturesGrid() {
  return (
    <section className="bg-white dark:bg-slate-950 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-80px' }} transition={{ duration: 0.7 }}>
          <SectionHead
            pill="Capabilities"
            title={<>Everything you need to <span className="text-indigo-600 dark:text-indigo-400">stay compliant.</span></>}
            lede="Simple tools that save you time and protect your business."
          />
        </motion.div>
        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.55, delay: (i % 3) * 0.08 }}
            >
              <SoftCard className="group h-full p-7">
 <motion.span className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl ${f.tint}`}>
                  <f.icon className="h-6 w-6" />
                </motion.span>
                <h3 className="mt-5 text-lg font-bold text-slate-900 dark:text-white">{f.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-500 dark:text-slate-400">{f.copy}</p>
              </SoftCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ---------- Industries ---------- */
const industries = [
  { name: 'Hospitality & Hotels', href: '/hospitality', emoji: '🏨', tags: 'Food Safety, CPR, Guest Privacy', grad: 'bg-amber-100', darkGrad: 'dark:bg-amber-500/15' },
  { name: 'Trucking & DOT', href: '/trucking', emoji: '🚚', tags: 'CDL, DOT Medical, HAZMAT', grad: 'bg-blue-100', darkGrad: 'dark:bg-blue-500/15' },
  { name: 'Construction & OSHA', href: '/construction', emoji: '🏗️', tags: 'OSHA 10/30, Fall Protection', grad: 'bg-orange-100', darkGrad: 'dark:bg-orange-500/15' },
  { name: 'Healthcare', href: '/healthcare', emoji: '🏥', tags: 'BLS, ACLS, RN License', grad: 'bg-rose-100', darkGrad: 'dark:bg-rose-500/15' },
  { name: 'Food Service', href: '/food-service', emoji: '🍽️', tags: 'ServSafe, Food Handler', grad: 'bg-emerald-100', darkGrad: 'dark:bg-emerald-500/15' },
]

export function Industries() {
  return (
    <section className="bg-[#f4f5fa] dark:bg-slate-950 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-80px' }} transition={{ duration: 0.7 }}>
          <SectionHead
            pill="Industries"
            title="Made for your world"
            lede="Pre-loaded templates for your industry — or create custom cert types for any requirement."
          />
        </motion.div>
        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {industries.map((ind, i) => (
            <motion.div
              key={ind.name}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.55, delay: (i % 3) * 0.08 }}
            >
              <Link href={ind.href} className="group block">
                <div className={`h-full rounded-2xl border border-slate-200/70 dark:border-white/10 ${ind.grad} ${ind.darkGrad} p-7 shadow-sm`}>
                  <span className="text-4xl inline-block">{ind.emoji}</span>
                  <h3 className="mt-4 flex items-center justify-between text-lg font-bold text-slate-900 dark:text-white">
                    {ind.name}
                    <ArrowUpRight className="h-5 w-5 text-slate-400 dark:text-slate-500 group-hover:text-indigo-600 dark:group-hover:text-indigo-400" />
                  </h3>
                  <p className="mt-1.5 text-sm text-slate-500 dark:text-slate-400">{ind.tags}</p>
                </div>
              </Link>
            </motion.div>
          ))}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.55, delay: 0.16 }}
          >
            <Link href="/demo" className="group flex h-full min-h-[190px] flex-col justify-center rounded-2xl bg-slate-900 dark:bg-white p-7 shadow-sm">
              <Pill color="violet" className="w-fit border-white/15 bg-white/10 text-indigo-200">Custom</Pill>
              <h3 className="mt-4 flex items-center justify-between text-lg font-bold text-white dark:text-slate-900">
                Another industry?
                <ArrowRight className="h-5 w-5 text-indigo-300 dark:text-indigo-600" />
              </h3>
              <p className="mt-1.5 text-sm text-slate-400 dark:text-slate-500">Create custom certification types for any requirement.</p>
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

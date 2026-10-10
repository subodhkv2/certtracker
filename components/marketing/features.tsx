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
  { industry: 'Trucking', fine: '$16,000+', copy: 'An expired CDL medical card can cost up to $16,864 per FMCSA violation.', tint: 'bg-blue-100 text-blue-700', emoji: '🚚' },
  { industry: 'Construction', fine: '$165,514', copy: 'OSHA willful violation fines can reach $165,514 per incident.', tint: 'bg-amber-100 text-amber-700', emoji: '🏗️' },
  { industry: 'Healthcare', fine: '$1.5M/yr', copy: 'HIPAA violations can cost up to $1.5 million per year per category.', tint: 'bg-rose-100 text-rose-700', emoji: '🏥' },
  { industry: 'Food Service', fine: 'Shutdown', copy: 'An expired food handler permit can close your establishment immediately.', tint: 'bg-emerald-100 text-emerald-700', emoji: '🍽️' },
]

export function ProblemSection() {
  return (
    <section className="bg-white py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-80px' }} transition={{ duration: 0.7 }}>
          <SectionHead
            pill="The cost of inaction"
            title={<>Expired certifications <span className="bg-gradient-to-r from-rose-500 to-orange-500 bg-clip-text text-transparent">cost real money.</span></>}
            lede="One missed expiration date can mean massive fines, shutdowns, or worse. Most businesses track this in spreadsheets — until it's too late."
          />
        </motion.div>
        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {problems.map((p, i) => (
            <motion.div
              key={p.industry}
              initial={{ opacity: 0, y: 32, rotate: i % 2 === 0 ? -1.5 : 1.5 }}
              whileInView={{ opacity: 1, y: 0, rotate: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, delay: i * 0.08 }}
            >
              <SoftCard className="h-full p-7">
                <div className="flex items-center justify-between">
                  <span className={`rounded-full px-3 py-1 text-xs font-bold ${p.tint}`}>{p.industry}</span>
                  <span className="text-2xl">{p.emoji}</span>
                </div>
                <p className="mt-4 flex items-center gap-2 text-3xl font-black tracking-tight text-slate-900">
                  <TrendingDown className="h-6 w-6 text-rose-400" />
                  {p.fine}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-slate-500">{p.copy}</p>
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
  { icon: Users, tint: 'bg-blue-100 text-blue-600', title: 'Add your team', copy: 'Enter names, roles, departments. Or import a spreadsheet in 30 seconds.' },
  { icon: BellRing, tint: 'bg-violet-100 text-violet-600', title: 'Set requirements', copy: 'Pick certifications & training from templates, assign to roles, set reminder schedules.' },
  { icon: PartyPopper, tint: 'bg-emerald-100 text-emerald-600', title: 'Relax — we watch dates', copy: 'Automatic reminders at 90, 60, 30, 7 and 1 day. Audit reports in one click.' },
]

export function HowItWorks() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-indigo-50/60 via-white to-white py-24 sm:py-32">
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
          <div className="pointer-events-none absolute left-[16%] right-[16%] top-16 hidden border-t-2 border-dashed border-indigo-200 md:block" />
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
                    whileHover={{ rotate: 10, scale: 1.1 }}
                    className={`inline-flex h-16 w-16 items-center justify-center rounded-[1.4rem] ${s.tint} shadow-soft`}
                  >
                    <s.icon className="h-7 w-7" />
                  </motion.span>
                  <span className="absolute -right-3 -top-3 flex h-8 w-8 items-center justify-center rounded-full bg-slate-900 text-sm font-black text-white shadow-soft">
                    {i + 1}
                  </span>
                </div>
                <h3 className="mt-6 text-xl font-extrabold text-slate-900">{s.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-500">{s.copy}</p>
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
  { icon: BellRing, tint: 'bg-amber-100 text-amber-600', title: 'Automatic reminders', copy: 'Email + SMS alerts at 90, 60, 30, 7 and 1 day before anything expires. Nobody slips through.' },
  { icon: FileCheck, tint: 'bg-emerald-100 text-emerald-600', title: 'Audit-ready reports', copy: 'Generate professional PDF reports in one click when auditors arrive. Filterable by anything.' },
  { icon: UploadCloud, tint: 'bg-blue-100 text-blue-600', title: 'Document upload', copy: 'Snap photos or upload PDFs of certificates. Access them anywhere, anytime.' },
  { icon: Users, tint: 'bg-violet-100 text-violet-600', title: 'Employee self-portal', copy: 'Employees upload their own certs and complete training. Less admin work for you.' },
  { icon: LayoutDashboard, tint: 'bg-rose-100 text-rose-600', title: 'Compliance matrix', copy: 'One live view of every employee × every requirement. Gaps glow before they hurt.' },
  { icon: GraduationCap, tint: 'bg-sky-100 text-sky-600', title: 'Training & classes', copy: 'Create courses, schedule classes, track attendance and completion history.' },
]

export function FeaturesGrid() {
  return (
    <section className="bg-white py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-80px' }} transition={{ duration: 0.7 }}>
          <SectionHead
            pill="Capabilities"
            title={<>Everything you need to <span className="bg-gradient-to-r from-blue-600 to-violet-600 bg-clip-text text-transparent">stay compliant.</span></>}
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
                <motion.span whileHover={{ y: -4, rotate: -6 }} className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl ${f.tint}`}>
                  <f.icon className="h-6 w-6" />
                </motion.span>
                <h3 className="mt-5 text-lg font-extrabold text-slate-900">{f.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-500">{f.copy}</p>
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
  { name: 'Hospitality & Hotels', href: '/hospitality', emoji: '🏨', tags: 'Food Safety, CPR, Guest Privacy', grad: 'from-amber-100 to-orange-50' },
  { name: 'Trucking & DOT', href: '/trucking', emoji: '🚚', tags: 'CDL, DOT Medical, HAZMAT', grad: 'from-blue-100 to-sky-50' },
  { name: 'Construction & OSHA', href: '/construction', emoji: '🏗️', tags: 'OSHA 10/30, Fall Protection', grad: 'from-orange-100 to-amber-50' },
  { name: 'Healthcare', href: '/healthcare', emoji: '🏥', tags: 'BLS, ACLS, RN License', grad: 'from-rose-100 to-pink-50' },
  { name: 'Food Service', href: '/food-service', emoji: '🍽️', tags: 'ServSafe, Food Handler', grad: 'from-emerald-100 to-teal-50' },
]

export function Industries() {
  return (
    <section className="bg-gradient-to-b from-white to-indigo-50/50 py-24 sm:py-32">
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
                <div className={`h-full rounded-[1.75rem] border border-white bg-gradient-to-br ${ind.grad} p-7 shadow-soft transition-all duration-300 group-hover:-translate-y-1.5 group-hover:shadow-card-hover`}>
                  <span className="text-4xl transition-transform duration-300 group-hover:scale-110 inline-block">{ind.emoji}</span>
                  <h3 className="mt-4 flex items-center justify-between text-lg font-extrabold text-slate-900">
                    {ind.name}
                    <ArrowUpRight className="h-5 w-5 text-slate-400 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-indigo-600" />
                  </h3>
                  <p className="mt-1.5 text-sm text-slate-500">{ind.tags}</p>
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
            <Link href="/demo" className="group flex h-full min-h-[190px] flex-col justify-center rounded-[1.75rem] bg-slate-900 p-7 shadow-soft transition-all duration-300 hover:-translate-y-1.5 hover:shadow-card-hover">
              <Pill color="violet" className="w-fit border-white/15 bg-white/10 text-indigo-200">Custom</Pill>
              <h3 className="mt-4 flex items-center justify-between text-lg font-extrabold text-white">
                Another industry?
                <ArrowRight className="h-5 w-5 text-indigo-300 transition-transform group-hover:translate-x-1" />
              </h3>
              <p className="mt-1.5 text-sm text-slate-400">Create custom certification types for any requirement.</p>
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

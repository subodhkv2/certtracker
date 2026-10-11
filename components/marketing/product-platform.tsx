'use client'

import { motion } from 'framer-motion'
import { Users, Award, GraduationCap, LayoutDashboard, ArrowRight } from 'lucide-react'
import { SectionHead, SoftCard } from './soft'

const pillars = [
  {
    icon: Users,
    tint: 'bg-blue-100 text-blue-600 dark:bg-blue-500/15 dark:text-blue-400',
    glow: 'group-hover:shadow-[0_20px_50px_-12px_rgba(59,130,246,0.35)]',
    title: 'Employee records',
    copy: 'Organize people, roles, departments, locations, and documents in one happy place.',
    span: 'sm:col-span-3',
  },
  {
    icon: Award,
    tint: 'bg-violet-100 text-violet-600 dark:bg-violet-500/15 dark:text-violet-400',
    glow: 'group-hover:shadow-[0_20px_50px_-12px_rgba(139,92,246,0.35)]',
    title: 'Certifications',
    copy: 'Track credentials, renewal dates, and evidence with automatic reminders.',
    span: 'sm:col-span-3',
  },
  {
    icon: GraduationCap,
    tint: 'bg-emerald-100 text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-400',
    glow: 'group-hover:shadow-[0_20px_50px_-12px_rgba(16,185,129,0.35)]',
    title: 'Training & classes',
    copy: 'Manage courses, class rosters, attendance, and completion history.',
    span: 'sm:col-span-3',
  },
  {
    icon: LayoutDashboard,
    tint: 'bg-amber-100 text-amber-600 dark:bg-amber-500/15 dark:text-amber-400',
    glow: 'group-hover:shadow-[0_20px_50px_-12px_rgba(245,158,11,0.35)]',
    title: 'Compliance matrix',
    copy: 'See current, expiring, missing, and incomplete requirements together.',
    span: 'sm:col-span-3',
  },
]

export function ProductPlatform() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-white via-indigo-50/40 to-white dark:from-slate-950 dark:via-indigo-950/20 dark:to-slate-950 py-24 sm:py-32">
      {/* decorative blobs */}
      <div className="animate-blob pointer-events-none absolute -left-24 top-24 h-72 w-72 bg-blue-100/60 dark:bg-blue-500/10 blur-3xl" />
      <div className="animate-blob pointer-events-none absolute -right-24 bottom-24 h-72 w-72 bg-violet-100/60 dark:bg-violet-500/10 blur-3xl" style={{ animationDelay: '4s' }} />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7 }}
        >
          <SectionHead
            pill="One connected workspace"
            title={<>Certifications and training, <span className="bg-gradient-to-r from-blue-600 to-violet-600 dark:from-blue-400 dark:to-violet-400 bg-clip-text text-transparent">finally together.</span></>}
            lede="Follow every employee from assignment through completion, renewal, and audit evidence — without the spreadsheet chaos."
          />
        </motion.div>

        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-6">
          {pillars.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, delay: i * 0.08 }}
              className={p.span}
            >
              <SoftCard className={`group h-full p-7 transition-shadow duration-300 ${p.glow}`}>
                <motion.span
                  whileHover={{ rotate: -8, scale: 1.1 }}
                  className={`inline-flex h-13 w-13 items-center justify-center rounded-2xl ${p.tint} p-3.5`}
                >
                  <p.icon className="h-6 w-6" />
                </motion.span>
                <h3 className="mt-5 text-lg font-extrabold text-slate-900 dark:text-white">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-500 dark:text-slate-400">{p.copy}</p>
              </SoftCard>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="mt-10 text-center"
        >
          <a href="/demo" className="inline-flex items-center gap-2 rounded-full bg-slate-900 dark:bg-white px-7 py-3.5 text-sm font-bold text-white dark:text-slate-900 shadow-soft transition-transform hover:-translate-y-0.5">
            Explore the interactive demo
            <ArrowRight className="h-4 w-4" />
          </a>
        </motion.div>
      </div>
    </section>
  )
}

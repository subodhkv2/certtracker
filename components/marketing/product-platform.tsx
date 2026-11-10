'use client'

import { motion } from 'framer-motion'
import { Users, Award, GraduationCap, LayoutDashboard, ArrowRight } from 'lucide-react'
import { SectionHead, SoftCard } from './soft'

const pillars = [
  {
    icon: Users,
    tint: 'bg-blue-100 text-blue-600 dark:bg-blue-500/15 dark:text-blue-400',
        title: 'Employee records',
    copy: 'Organize people, roles, departments, locations, and documents in one happy place.',
    span: 'sm:col-span-3',
  },
  {
    icon: Award,
    tint: 'bg-violet-100 text-violet-600 dark:bg-violet-500/15 dark:text-violet-400',
        title: 'Certifications',
    copy: 'Track credentials, renewal dates, and evidence with automatic reminders.',
    span: 'sm:col-span-3',
  },
  {
    icon: GraduationCap,
    tint: 'bg-emerald-100 text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-400',
        title: 'Training & classes',
    copy: 'Manage courses, class rosters, attendance, and completion history.',
    span: 'sm:col-span-3',
  },
  {
    icon: LayoutDashboard,
    tint: 'bg-amber-100 text-amber-600 dark:bg-amber-500/15 dark:text-amber-400',
        title: 'Compliance matrix',
    copy: 'See current, expiring, missing, and incomplete requirements together.',
    span: 'sm:col-span-3',
  },
]

export function ProductPlatform() {
  return (
    <section className="relative overflow-hidden bg-[#f4f5fa] dark:bg-slate-950 py-24 sm:py-32">
      {/* decorative blobs */}

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7 }}
        >
          <SectionHead
            pill="One connected workspace"
            title={<>Certifications and training, <span className="text-indigo-600 dark:text-indigo-400">finally together.</span></>}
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
              <SoftCard className="group h-full p-7">
                <motion.span
                  className={`inline-flex h-13 w-13 items-center justify-center rounded-2xl ${p.tint} p-3.5`}
                >
                  <p.icon className="h-6 w-6" />
                </motion.span>
                <h3 className="mt-5 text-lg font-bold text-slate-900 dark:text-white">{p.title}</h3>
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
          <a href="/demo" className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-7 py-3.5 text-sm font-bold text-white shadow-sm hover:bg-indigo-700">
            Explore the interactive demo
            <ArrowRight className="h-4 w-4" />
          </a>
        </motion.div>
      </div>
    </section>
  )
}

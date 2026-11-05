'use client'

import Link from 'next/link'
import { Upload, ShieldCheck, Undo2, ArrowRight } from 'lucide-react'
import { motion } from 'framer-motion'
import { SectionHead, SoftCard } from './soft'
import { ScrollReveal, StaggerContainer, StaggerItem } from '@/components/ui/motion'

const promises = [
  {
    icon: Upload,
    tint: 'bg-blue-100 text-blue-600 dark:bg-blue-500/15 dark:text-blue-400',
    title: 'Done-for-you migration in 48 hours',
    description:
      'Send your spreadsheet, scans, or photos of certificates. Our team loads every employee and certification for you — free on every plan.',
  },
  {
    icon: ShieldCheck,
    tint: 'bg-emerald-100 text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-400',
    title: 'Audit-ready in 30 days — or we work free',
    description:
      "If your team isn't fully audit-ready within 30 days, we keep working with you free until you are. We do the setup work — free until you're audit-ready.",
  },
  {
    icon: Undo2,
    tint: 'bg-violet-100 text-violet-600 dark:bg-violet-500/15 dark:text-violet-400',
    title: '30-day money-back guarantee',
    description:
      "Run it on your real data. If you're not happy in the first 30 days, you get a full refund.",
  },
]

export function OfferGuarantee() {
  return (
    <section className="bg-gradient-to-b from-indigo-50/60 via-white to-white py-20 sm:py-28 dark:from-indigo-950/40 dark:via-slate-950 dark:to-slate-950">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <ScrollReveal>
          <SectionHead
            pill="The CertTracker Promise"
            title="Zero risk. Zero migration pain."
            lede="Switching tools is where compliance projects die. We do the work for you — and back it with a guarantee."
          />
        </ScrollReveal>
        <StaggerContainer className="mt-12 grid gap-5 md:grid-cols-3" staggerDelay={0.08}>
          {promises.map((p) => {
            const Icon = p.icon
            return (
              <StaggerItem key={p.title} className="h-full">
                <motion.div whileHover={{ y: -6 }} transition={{ duration: 0.25 }} className="h-full">
                  <SoftCard className="h-full p-7">
                    <span className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl ${p.tint}`}>
                      <Icon className="h-6 w-6" />
                    </span>
                    <h3 className="mt-5 text-base font-extrabold text-slate-900 dark:text-white">
                      {p.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-500 dark:text-slate-400">
                      {p.description}
                    </p>
                  </SoftCard>
                </motion.div>
              </StaggerItem>
            )
          })}
        </StaggerContainer>
        <ScrollReveal className="mt-10 text-center">
          <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              href="/signup"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-blue-600 to-violet-600 px-8 py-4 text-base font-extrabold text-white shadow-soft-lg transition-transform hover:-translate-y-0.5 hover:scale-[1.02]"
            >
              Start free — we handle the setup
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/contact?intent=migration-help"
              className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-8 py-4 text-base font-bold text-slate-700 shadow-soft transition-colors hover:border-indigo-300 hover:text-indigo-700 dark:border-white/10 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-indigo-400/40 dark:hover:text-indigo-300"
            >
              Ask about migration help
            </Link>
          </div>
          <p className="mt-5 text-sm font-semibold text-slate-400 dark:text-slate-500">
            14-day free trial · No credit card required · Cancel anytime
          </p>
        </ScrollReveal>
      </div>
    </section>
  )
}

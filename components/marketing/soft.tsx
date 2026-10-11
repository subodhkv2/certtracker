'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

/** Small rounded pill badge */
export function Pill({ children, className, color = 'blue' }: { children: ReactNode; className?: string; color?: 'blue' | 'violet' | 'emerald' | 'amber' | 'rose' }) {
  const colors = {
    blue: 'bg-blue-50 text-blue-700 border-blue-100 dark:bg-blue-500/15 dark:text-blue-300 dark:border-blue-400/25',
    violet: 'bg-violet-50 text-violet-700 border-violet-100 dark:bg-violet-500/15 dark:text-violet-300 dark:border-violet-400/25',
    emerald: 'bg-emerald-50 text-emerald-700 border-emerald-100 dark:bg-emerald-500/15 dark:text-emerald-300 dark:border-emerald-400/25',
    amber: 'bg-amber-50 text-amber-700 border-amber-100 dark:bg-amber-500/15 dark:text-amber-300 dark:border-amber-400/25',
    rose: 'bg-rose-50 text-rose-700 border-rose-100 dark:bg-rose-500/15 dark:text-rose-300 dark:border-rose-400/25',
  }
  return (
    <span className={cn('inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-semibold', colors[color], className)}>
      {children}
    </span>
  )
}

/** Centered section heading: pill + big title + lede */
export function SectionHead({
  pill,
  title,
  lede,
  align = 'center',
  dark = false,
}: {
  pill: ReactNode
  title: ReactNode
  lede?: ReactNode
  align?: 'center' | 'left'
  dark?: boolean
}) {
  return (
    <div className={cn('max-w-3xl', align === 'center' ? 'mx-auto text-center' : 'text-left')}>
      <div className={cn('flex', align === 'center' ? 'justify-center' : 'justify-start')}>
        {typeof pill === 'string' ? <Pill>{pill}</Pill> : pill}
      </div>
      <h2 className={cn('mt-5 text-4xl sm:text-5xl font-extrabold tracking-tight text-balance', dark ? 'text-white' : 'text-slate-900 dark:text-white')}>
        {title}
      </h2>
      {lede && (
        <p className={cn('mt-5 text-lg leading-relaxed text-pretty', dark ? 'text-indigo-100/80' : 'text-slate-500 dark:text-slate-400')}>
          {lede}
        </p>
      )}
    </div>
  )
}

/** White card with soft 3D shadow + playful hover lift */
export function SoftCard({
  children,
  className,
  hover = true,
}: {
  children: ReactNode
  className?: string
  hover?: boolean
}) {
  return (
    <motion.div
      whileHover={hover ? { y: -6, scale: 1.01 } : undefined}
      transition={{ type: 'spring', stiffness: 300, damping: 22 }}
      className={cn('rounded-[1.75rem] border border-slate-100 bg-white shadow-soft dark:border-white/10 dark:bg-slate-900', className)}
    >
      {children}
    </motion.div>
  )
}

/** Gradient CTA button */
export function GradientButton({
  children,
  href = '/signup',
  variant = 'primary',
  className,
}: {
  children: ReactNode
  href?: string
  variant?: 'primary' | 'ghost'
  className?: string
}) {
  if (variant === 'ghost') {
    return (
      <motion.a
        href={href}
        whileHover={{ y: -2 }}
        whileTap={{ scale: 0.97 }}
        className={cn(
          'inline-flex items-center justify-center gap-2 rounded-full border border-slate-200 bg-white/80 px-7 py-3.5 text-sm font-bold text-slate-800 shadow-soft backdrop-blur transition-colors hover:border-slate-300 dark:border-white/15 dark:bg-slate-900/80 dark:text-slate-100 dark:hover:border-white/25',
          className
        )}
      >
        {children}
      </motion.a>
    )
  }
  return (
    <motion.a
      href={href}
      whileHover={{ y: -2, scale: 1.02 }}
      whileTap={{ scale: 0.97 }}
      className={cn(
        'inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 px-7 py-3.5 text-sm font-bold text-white shadow-glow-blue',
        className
      )}
    >
      {children}
    </motion.a>
  )
}

/** Consistent inner-page hero: pastel mesh, pill, title, lede, CTAs. Use on every marketing subpage. */
export function PageHero({
  pill,
  title,
  lede,
  primaryCta = { label: 'Start free trial', href: '/signup' },
  secondaryCta,
  children,
}: {
  pill: ReactNode
  title: ReactNode
  lede?: ReactNode
  primaryCta?: { label: ReactNode; href: string }
  secondaryCta?: { label: ReactNode; href: string }
  children?: ReactNode
}) {
  return (
    <section className="mesh-hero relative overflow-hidden pt-32 pb-16 sm:pt-40 sm:pb-20">
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-b from-transparent to-white dark:to-slate-950" />
      <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex justify-center"
        >
          {typeof pill === 'string' ? <Pill>{pill}</Pill> : pill}
        </motion.div>
        <motion.h1
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.08 }}
          className="mt-6 text-4xl font-black leading-[1.06] tracking-tight text-slate-900 dark:text-white sm:text-5xl lg:text-6xl text-balance"
        >
          {title}
        </motion.h1>
        {lede && (
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.16 }}
            className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-slate-500 dark:text-slate-400 text-pretty"
          >
            {lede}
          </motion.p>
        )}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.24 }}
          className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row"
        >
          <Link
            href={primaryCta.href}
            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 px-8 py-4 text-base font-bold text-white shadow-glow-blue transition-transform hover:-translate-y-0.5 sm:w-auto"
          >
            {primaryCta.label}
          </Link>
          {secondaryCta && (
            <Link
              href={secondaryCta.href}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-slate-200 bg-white/80 px-8 py-4 text-base font-bold text-slate-800 shadow-soft backdrop-blur transition-colors hover:border-slate-300 dark:border-white/15 dark:bg-slate-900/80 dark:text-slate-100 dark:hover:border-white/25 sm:w-auto"
            >
              {secondaryCta.label}
            </Link>
          )}
        </motion.div>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mt-5 text-sm font-medium text-slate-400 dark:text-slate-500"
        >
          No credit card required · Cancel anytime
        </motion.p>
        {children}
      </div>
    </section>
  )
}

/** Gradient CTA band for the bottom of inner pages. */
export function PageCTA({
  title,
  copy,
  primaryLabel = 'Start free trial',
}: {
  title: ReactNode
  copy?: ReactNode
  primaryLabel?: string
}) {
  return (
    <section className="bg-white px-4 py-20 dark:bg-slate-950 sm:px-6 sm:py-28">
      <motion.div
        initial={{ opacity: 0, y: 32 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.7 }}
        className="mesh-cta relative mx-auto max-w-5xl overflow-hidden rounded-[2.5rem] px-6 py-16 text-center shadow-soft-lg sm:px-12 sm:py-20"
      >
        <div className="animate-floaty pointer-events-none absolute -left-10 top-8 h-40 w-40 rounded-full bg-white/15 blur-2xl" />
        <div className="animate-floaty-slow pointer-events-none absolute -right-12 bottom-6 h-56 w-56 rounded-full bg-white/10 blur-2xl" />
        <div className="relative">
          <h2 className="mx-auto max-w-2xl text-3xl font-black leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl text-balance">
            {title}
          </h2>
          {copy && <p className="mx-auto mt-5 max-w-xl text-lg text-indigo-100">{copy}</p>}
          <div className="mt-9">
            <Link
              href="/signup"
              className="inline-flex items-center gap-2 rounded-full bg-white px-8 py-4 text-base font-extrabold text-indigo-700 shadow-soft-lg transition-transform hover:-translate-y-0.5 hover:scale-[1.02]"
            >
              {primaryLabel}
            </Link>
          </div>
          <p className="mt-5 text-sm font-medium text-indigo-200">14-day free trial · No credit card · 30-day money-back guarantee</p>
        </div>
      </motion.div>
    </section>
  )
}

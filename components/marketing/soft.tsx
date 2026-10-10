'use client'

import { motion } from 'framer-motion'
import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

/** Small rounded pill badge */
export function Pill({ children, className, color = 'blue' }: { children: ReactNode; className?: string; color?: 'blue' | 'violet' | 'emerald' | 'amber' | 'rose' }) {
  const colors = {
    blue: 'bg-blue-50 text-blue-700 border-blue-100',
    violet: 'bg-violet-50 text-violet-700 border-violet-100',
    emerald: 'bg-emerald-50 text-emerald-700 border-emerald-100',
    amber: 'bg-amber-50 text-amber-700 border-amber-100',
    rose: 'bg-rose-50 text-rose-700 border-rose-100',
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
      <h2 className={cn('mt-5 text-4xl sm:text-5xl font-extrabold tracking-tight text-balance', dark ? 'text-white' : 'text-slate-900')}>
        {title}
      </h2>
      {lede && (
        <p className={cn('mt-5 text-lg leading-relaxed text-pretty', dark ? 'text-indigo-100/80' : 'text-slate-500')}>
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
      className={cn('rounded-[1.75rem] border border-slate-100 bg-white shadow-soft', className)}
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
          'inline-flex items-center justify-center gap-2 rounded-full border border-slate-200 bg-white/80 px-7 py-3.5 text-sm font-bold text-slate-800 shadow-soft backdrop-blur transition-colors hover:border-slate-300',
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

'use client'

import Link from 'next/link'
import type { ReactNode } from 'react'
import {
  Users, Award, GraduationCap, ClipboardCheck, CalendarClock, Calendar, BookOpen,
  AlertTriangle, ShieldAlert, Shield, CheckCircle, XCircle, Bell, Building,
  CreditCard, Download, FileText, LayoutDashboard, Settings, User,
} from 'lucide-react'
import { cn } from '@/lib/utils'

/** Page background for the dashboard app */
export const dashBg = 'bg-[#f4f5fa] dark:bg-slate-950'

/** String-keyed icons (safe to pass from Server Components to Client Components) */
const iconMap = {
  users: Users,
  user: User,
  award: Award,
  'graduation-cap': GraduationCap,
  'clipboard-check': ClipboardCheck,
  'calendar-clock': CalendarClock,
  calendar: Calendar,
  'book-open': BookOpen,
  alert: AlertTriangle,
  'shield-alert': ShieldAlert,
  shield: Shield,
  check: CheckCircle,
  'x-circle': XCircle,
  bell: Bell,
  building: Building,
  'credit-card': CreditCard,
  download: Download,
  'file-text': FileText,
  dashboard: LayoutDashboard,
  settings: Settings,
} as const

export type DashIconName = keyof typeof iconMap

function DashIcon({ name, className }: { name: DashIconName; className?: string }) {
  const Icon = iconMap[name]
  return <Icon className={className} />
}

/**
 * Calm card for dashboard panels.
 * Redesign: 16px radius and a plain small shadow instead of the old
 * 24px radius + indigo-tinted layered shadow. Same API as before.
 */
export function DashCard({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cn('rounded-2xl border border-slate-200/70 bg-white shadow-sm dark:border-white/10 dark:bg-slate-900', className)}>
      {children}
    </div>
  )
}

/** Page header: title + description + action buttons */
export function PageHeader({
  title,
  description,
  actions,
}: {
  title: ReactNode
  description?: ReactNode
  actions?: ReactNode
}) {
  return (
    <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl">{title}</h1>
        {description && <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{description}</p>}
      </div>
      {actions && <div className="flex flex-wrap items-center gap-2">{actions}</div>}
    </div>
  )
}

/**
 * Stat card: label on top, large value, supporting line, icon tile top-right.
 * Redesign: the icon moves from left-of-text to top-right so the number
 * owns the card; `sub` is now rendered (the dashboard passes one).
 * Elevation (Stripe/Vercel): the label is a mono micro-label; the value is
 * tabular so numbers align; an optional `accent` renders a 3px semantic
 * left bar (rose/amber) — colour is reserved for status, so a risk card
 * wears its accent only when the count is above zero (stats-cards.tsx
 * passes it conditionally). Same props as before, plus optional
 * `className` and `accent`.
 */
export function StatCard({
  icon,
  tint,
  label,
  value,
  sub,
  className,
  accent,
}: {
  icon: DashIconName
  tint: string
  label: string
  value: ReactNode
  sub?: ReactNode
  className?: string
  accent?: 'amber' | 'rose'
}) {
  return (
    <DashCard className={cn('p-5', accent && 'relative overflow-hidden', className)}>
      {accent && (
        <span
          aria-hidden="true"
          className={cn(
            'absolute left-0 top-0 h-full w-[3px]',
            accent === 'amber' ? 'bg-amber-400 dark:bg-amber-500' : 'bg-rose-500 dark:bg-rose-400'
          )}
        />
      )}
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">{label}</p>
          <p className="mt-1.5 truncate text-3xl font-bold tabular-nums tracking-tight text-slate-900 dark:text-white">{value}</p>
          {sub && <p className="mt-1.5 text-xs text-slate-500 dark:text-slate-400">{sub}</p>}
        </div>
        <span className={cn('flex h-10 w-10 shrink-0 items-center justify-center rounded-xl', tint)}>
          <DashIcon name={icon} className="h-5 w-5" />
        </span>
      </div>
    </DashCard>
  )
}

export const statTints = {
  blue: 'bg-blue-100 text-blue-600 dark:bg-blue-500/15 dark:text-blue-400',
  violet: 'bg-violet-100 text-violet-600 dark:bg-violet-500/15 dark:text-violet-400',
  emerald: 'bg-emerald-100 text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-400',
  amber: 'bg-amber-100 text-amber-600 dark:bg-amber-500/15 dark:text-amber-400',
  rose: 'bg-rose-100 text-rose-600 dark:bg-rose-500/15 dark:text-rose-400',
  sky: 'bg-sky-100 text-sky-600 dark:bg-sky-500/15 dark:text-sky-400',
  slate: 'bg-slate-100 text-slate-500 dark:bg-white/10 dark:text-slate-400',
}

/** Pastel status badge */
export function Badge({
  children,
  color = 'blue',
  className,
}: {
  children: ReactNode
  color?: 'blue' | 'violet' | 'emerald' | 'amber' | 'rose' | 'sky' | 'slate'
  className?: string
}) {
  const colors = {
    blue: 'bg-blue-100 text-blue-700 dark:bg-blue-500/15 dark:text-blue-300',
    violet: 'bg-violet-100 text-violet-700 dark:bg-violet-500/15 dark:text-violet-300',
    emerald: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300',
    amber: 'bg-amber-100 text-amber-700 dark:bg-amber-500/15 dark:text-amber-300',
    rose: 'bg-rose-100 text-rose-700 dark:bg-rose-500/15 dark:text-rose-300',
    sky: 'bg-sky-100 text-sky-700 dark:bg-sky-500/15 dark:text-sky-300',
    slate: 'bg-slate-100 text-slate-600 dark:bg-white/10 dark:text-slate-300',
  }
  return (
    <span className={cn('inline-flex items-center gap-1 whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-bold', colors[color], className)}>
      {children}
    </span>
  )
}

/**
 * Primary button — solid indigo now, not a blue→indigo→violet gradient.
 * Same API as before.
 */
export function DashButton({
  children,
  onClick,
  type,
  disabled,
  className,
}: {
  children: ReactNode
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void
  type?: 'button' | 'submit'
  disabled?: boolean
  className?: string
}) {
  return (
    <button
      type={type || 'button'}
      onClick={onClick}
      disabled={disabled}
      className={cn(
        'inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-indigo-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 disabled:opacity-60',
        className
      )}
    >
      {children}
    </button>
  )
}

/** Primary link button — solid indigo now. Same API as before. */
export function DashLinkButton({ children, href, className }: { children: ReactNode; href: string; className?: string }) {
  return (
    <Link
      href={href}
      className={cn(
        'inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-indigo-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600',
        className
      )}
    >
      {children}
    </Link>
  )
}

/** Secondary ghost button. Same API as before. */
export function DashGhostButton({
  children,
  onClick,
  disabled,
  className,
}: {
  children: ReactNode
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void
  disabled?: boolean
  className?: string
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className={cn(
        'inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 shadow-sm transition-colors hover:border-slate-300 hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 disabled:opacity-60 dark:border-white/15 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-white/25 dark:hover:bg-white/5',
        className
      )}
    >
      {children}
    </button>
  )
}

/** Empty state panel */
export function EmptyState({
  icon,
  tint = statTints.slate as string,
  title,
  copy,
  action,
}: {
  icon: DashIconName
  tint?: string
  title: string
  copy?: string
  action?: ReactNode
}) {
  return (
    <DashCard className="flex flex-col items-center px-6 py-14 text-center">
      <span className={cn('flex h-14 w-14 items-center justify-center rounded-2xl', tint)}>
        <DashIcon name={icon} className="h-7 w-7" />
      </span>
      <h3 className="mt-4 text-lg font-bold text-slate-900 dark:text-white">{title}</h3>
      {copy && <p className="mt-2 max-w-sm text-sm text-slate-500 dark:text-slate-400">{copy}</p>}
      {action && <div className="mt-6">{action}</div>}
    </DashCard>
  )
}

/** Section title inside cards */
export function CardTitle({ children, action }: { children: ReactNode; action?: ReactNode }) {
  return (
    <div className="mb-4 flex items-center justify-between">
      <h2 className="text-[15px] font-bold tracking-tight text-slate-900 dark:text-white">{children}</h2>
      {action}
    </div>
  )
}

/**
 * Shared table wrapper + cell classes.
 * UNCHANGED — these are used by ~20 pages across the dashboard app.
 * (The dashboard home page no longer nests this bordered wrapper inside
 * its card; see dashboard/page.tsx.)
 */
export const tableWrap = 'overflow-x-auto rounded-3xl border border-slate-200/70 bg-white shadow-soft dark:border-white/10 dark:bg-slate-900'
export const tableHeadCell = 'px-5 py-3.5 text-left font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500'
export const tableCell = 'px-5 py-4 text-sm text-slate-700 dark:text-slate-200'
export const tableRow = 'border-t border-slate-100 transition-colors hover:bg-slate-50/70 dark:border-white/5 dark:hover:bg-white/5'

/** Shared input classes — unchanged */
export const inputClass =
  'h-11 w-full rounded-2xl border border-slate-200 bg-white px-4 text-sm text-slate-900 shadow-soft outline-none transition placeholder:text-slate-400 focus:border-indigo-300 focus:ring-4 focus:ring-indigo-100 dark:border-white/15 dark:bg-slate-800 dark:text-white dark:placeholder:text-slate-500 dark:focus:ring-indigo-500/20'
export const labelClass = 'mb-1.5 block text-sm font-bold text-slate-700 dark:text-slate-200'

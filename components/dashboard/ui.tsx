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

/** Soft 3D card for dashboard panels */
export function DashCard({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cn('rounded-3xl border border-slate-200/70 bg-white shadow-soft dark:border-white/10 dark:bg-slate-900', className)}>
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
        <h1 className="text-2xl font-black tracking-tight text-slate-900 dark:text-white sm:text-3xl">{title}</h1>
        {description && <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{description}</p>}
      </div>
      {actions && <div className="flex flex-wrap items-center gap-2">{actions}</div>}
    </div>
  )
}

/** Stat card with pastel icon tile */
export function StatCard({
  icon,
  tint,
  label,
  value,
  sub,
}: {
  icon: DashIconName
  tint: string
  label: string
  value: ReactNode
  sub?: ReactNode
}) {
  return (
    <DashCard className="p-5">
      <div className="flex items-center gap-4">
        <span className={cn('flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl', tint)}>
          <DashIcon name={icon} className="h-6 w-6" />
        </span>
        <div className="min-w-0">
          <p className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">{label}</p>
          <p className="truncate text-2xl font-black tracking-tight text-slate-900 dark:text-white">{value}</p>
        </div>
      </div>
      {sub && <div className="mt-3 text-xs text-slate-500 dark:text-slate-400">{sub}</div>}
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
    <span className={cn('inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-bold', colors[color], className)}>
      {children}
    </span>
  )
}

/** Primary gradient button */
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
        'inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 px-5 py-2.5 text-sm font-bold text-white shadow-glow-blue transition-all hover:-translate-y-0.5 disabled:opacity-60 disabled:hover:translate-y-0',
        className
      )}
    >
      {children}
    </button>
  )
}

/** Gradient link button */
export function DashLinkButton({ children, href, className }: { children: ReactNode; href: string; className?: string }) {
  return (
    <Link
      href={href}
      className={cn(
        'inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 px-5 py-2.5 text-sm font-bold text-white shadow-glow-blue transition-all hover:-translate-y-0.5',
        className
      )}
    >
      {children}
    </Link>
  )
}

/** Secondary ghost button */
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
        'inline-flex items-center justify-center gap-2 rounded-full border border-slate-200 bg-white px-5 py-2.5 text-sm font-bold text-slate-700 shadow-soft transition-all hover:-translate-y-0.5 hover:border-slate-300 disabled:opacity-60 disabled:hover:translate-y-0 dark:border-white/15 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-white/25',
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
      <h3 className="mt-4 text-lg font-extrabold text-slate-900 dark:text-white">{title}</h3>
      {copy && <p className="mt-2 max-w-sm text-sm text-slate-500 dark:text-slate-400">{copy}</p>}
      {action && <div className="mt-6">{action}</div>}
    </DashCard>
  )
}

/** Section title inside cards */
export function CardTitle({ children, action }: { children: ReactNode; action?: ReactNode }) {
  return (
    <div className="mb-4 flex items-center justify-between">
      <h2 className="text-base font-extrabold tracking-tight text-slate-900 dark:text-white">{children}</h2>
      {action}
    </div>
  )
}

/** Shared table wrapper + cell classes */
export const tableWrap = 'overflow-x-auto rounded-3xl border border-slate-200/70 bg-white shadow-soft dark:border-white/10 dark:bg-slate-900'
export const tableHeadCell = 'px-5 py-3.5 text-left text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500'
export const tableCell = 'px-5 py-4 text-sm text-slate-700 dark:text-slate-200'
export const tableRow = 'border-t border-slate-100 transition-colors hover:bg-slate-50/70 dark:border-white/5 dark:hover:bg-white/5'

/** Shared input classes */
export const inputClass =
  'h-11 w-full rounded-2xl border border-slate-200 bg-white px-4 text-sm text-slate-900 shadow-soft outline-none transition placeholder:text-slate-400 focus:border-indigo-300 focus:ring-4 focus:ring-indigo-100 dark:border-white/15 dark:bg-slate-800 dark:text-white dark:placeholder:text-slate-500 dark:focus:ring-indigo-500/20'
export const labelClass = 'mb-1.5 block text-sm font-bold text-slate-700 dark:text-slate-200'

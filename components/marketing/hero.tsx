'use client'

import Link from 'next/link'
import { Button } from '@/components/ui/button'
import {
  Shield, ArrowRight, CheckCircle, AlertTriangle, XCircle,
  LayoutDashboard, Users, Award, FileText,
  Calendar, Settings, ChevronRight, GraduationCap, Play,
} from 'lucide-react'
import { ScrollReveal } from '@/components/ui/motion'
import { Kicker } from './swiss'

const sidebarItems = [
  { icon: LayoutDashboard, label: 'Dashboard', active: true },
  { icon: Users, label: 'Employees' },
  { icon: Award, label: 'Certifications' },
  { icon: GraduationCap, label: 'Training & Learning' },
  { icon: FileText, label: 'Reports' },
  { icon: Calendar, label: 'Calendar' },
  { icon: Settings, label: 'Settings' },
]

const rows = [
  { name: 'Mike Rodriguez', initials: 'MR', cert: 'CDL Class A', dept: 'Fleet Ops', status: 'valid' as const, expiry: 'Mar 2027' },
  { name: 'Sarah Chen', initials: 'SC', cert: 'OSHA 30-Hour', dept: 'Safety', status: 'expiring' as const, expiry: 'Jul 2026' },
  { name: 'James Wilson', initials: 'JW', cert: 'DOT Medical', dept: 'Fleet Ops', status: 'expired' as const, expiry: 'May 2026' },
  { name: 'Lisa Park', initials: 'LP', cert: 'HAZMAT', dept: 'Logistics', status: 'valid' as const, expiry: 'Nov 2027' },
  { name: 'David Kim', initials: 'DK', cert: 'First Aid/CPR', dept: 'Warehouse', status: 'valid' as const, expiry: 'Sep 2027' },
]

const statusConfig = {
  valid: { label: 'Valid', icon: CheckCircle, className: 'text-emerald-700 bg-emerald-50 border-emerald-600/30 dark:text-emerald-400 dark:bg-emerald-500/10' },
  expiring: { label: 'Expiring', icon: AlertTriangle, className: 'text-amber-700 bg-amber-50 border-amber-600/30 dark:text-amber-400 dark:bg-amber-500/10' },
  expired: { label: 'Expired', icon: XCircle, className: 'text-red-700 bg-red-50 border-red-600/30 dark:text-red-400 dark:bg-red-500/10' },
}

const stats = [
  { value: '47', label: 'Employees' },
  { value: '124', label: 'Active Certs' },
  { value: '8', label: 'Expiring Soon' },
  { value: '2', label: 'Expired' },
]

function DashboardPreview() {
  return (
    <div className="border-2 border-neutral-900 dark:border-white bg-white dark:bg-neutral-950">
      <div className="flex items-center gap-3 border-b border-neutral-200 dark:border-white/10 px-4 py-2.5">
        <div className="flex gap-1.5">
          <div className="w-2.5 h-2.5 bg-neutral-900 dark:bg-white" />
          <div className="w-2.5 h-2.5 bg-neutral-900 dark:bg-white" />
          <div className="w-2.5 h-2.5 bg-neutral-900 dark:bg-white" />
        </div>
        <div className="flex-1 text-center text-[11px] font-mono text-neutral-500 dark:text-neutral-400">
          getcerttracker.com/dashboard
        </div>
        <div className="w-10" />
      </div>

      <div className="flex min-h-[380px] sm:min-h-[400px]">
        <div className="hidden sm:flex flex-col w-[172px] border-r border-neutral-200 dark:border-white/10 py-4 px-3 shrink-0">
          <div className="flex items-center gap-2 px-1 mb-6">
            <Shield className="h-4 w-4 text-blue-700 dark:text-blue-400" strokeWidth={2.5} />
            <span className="text-[12px] font-extrabold tracking-tight text-neutral-900 dark:text-white">CertTracker</span>
          </div>
          <nav className="space-y-1 flex-1">
            {sidebarItems.map((item) => {
              const Icon = item.icon
              return (
                <div
                  key={item.label}
                  className={`flex items-center gap-2.5 px-2 py-2 text-[11px] font-bold uppercase tracking-[0.08em] ${
                    item.active
                      ? 'bg-neutral-900 text-white dark:bg-white dark:text-neutral-950'
                      : 'text-neutral-500 dark:text-neutral-500'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  {item.label}
                </div>
              )
            })}
          </nav>
          <div className="px-1 pt-3 border-t border-neutral-200 dark:border-white/10">
            <div className="text-[10px] font-bold text-neutral-900 dark:text-white">John Doe</div>
            <div className="text-[10px] uppercase tracking-[0.14em] text-neutral-500">Admin</div>
          </div>
        </div>

        <div className="flex-1 p-4 sm:p-6 overflow-hidden">
          <div className="flex items-end justify-between mb-5">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.24em] text-blue-700 dark:text-blue-400">Overview</p>
              <h3 className="text-xl font-extrabold tracking-[-0.02em] text-neutral-900 dark:text-white mt-1">
                Welcome back, John
              </h3>
            </div>
            <p className="text-[11px] font-mono text-neutral-500">Sat, May 30 2026</p>
          </div>

          <div className="grid grid-cols-4 border-y-2 border-neutral-900 dark:border-white divide-x divide-neutral-200 dark:divide-white/10 mb-5">
            {stats.map((s) => (
              <div key={s.label} className="px-3 py-3">
                <div className="text-2xl font-extrabold tracking-[-0.02em] text-neutral-900 dark:text-white tabular-nums">{s.value}</div>
                <div className="text-[10px] font-bold uppercase tracking-[0.14em] text-neutral-500 mt-1">{s.label}</div>
              </div>
            ))}
          </div>

          <div className="border border-neutral-200 dark:border-white/10">
            <div className="flex items-center justify-between px-4 py-2.5 border-b-2 border-neutral-900 dark:border-white">
              <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-neutral-900 dark:text-white flex items-center gap-2">
                <AlertTriangle className="h-3.5 w-3.5 text-amber-600" />
                Attention Required
              </span>
              <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-blue-700 dark:text-blue-400 flex items-center gap-1">
                View all <ChevronRight className="h-3 w-3" />
              </span>
            </div>
            <table className="w-full text-[12px]">
              <thead>
                <tr className="text-left text-neutral-500 border-b border-neutral-200 dark:border-white/10">
                  <th className="px-4 py-2 font-bold uppercase tracking-[0.12em] text-[10px]">Employee</th>
                  <th className="px-3 py-2 font-bold uppercase tracking-[0.12em] text-[10px] hidden sm:table-cell">Certification</th>
                  <th className="px-3 py-2 font-bold uppercase tracking-[0.12em] text-[10px]">Status</th>
                  <th className="px-3 py-2 font-bold uppercase tracking-[0.12em] text-[10px] text-right hidden sm:table-cell">Expiry</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-100 dark:divide-white/5">
                {rows.map((row) => {
                  const config = statusConfig[row.status]
                  const Icon = config.icon
                  return (
                    <tr key={row.name}>
                      <td className="px-4 py-2.5">
                        <div className="flex items-center gap-2.5">
                          <div className="w-7 h-7 bg-neutral-900 dark:bg-white flex items-center justify-center text-white dark:text-neutral-950 text-[9px] font-extrabold shrink-0">
                            {row.initials}
                          </div>
                          <div>
                            <div className="font-bold text-neutral-900 dark:text-white">{row.name}</div>
                            <div className="text-[10px] uppercase tracking-[0.1em] text-neutral-500 hidden sm:block">{row.dept}</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-3 py-2.5 text-neutral-600 dark:text-neutral-400 hidden sm:table-cell">{row.cert}</td>
                      <td className="px-3 py-2.5">
                        <span className={`inline-flex items-center gap-1.5 px-2 py-1 text-[10px] font-bold uppercase tracking-[0.08em] border ${config.className}`}>
                          <Icon className="h-3 w-3" /> {config.label}
                        </span>
                      </td>
                      <td className="px-3 py-2.5 text-right hidden sm:table-cell">
                        <span className="font-mono text-neutral-600 dark:text-neutral-400">{row.expiry}</span>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  )
}

const metaItems = [
  { title: 'No credit card required', note: '14-day trial' },
  { title: 'Spreadsheet import', note: '30 seconds / person' },
  { title: 'Cancel anytime', note: '30-day guarantee' },
]

export function Hero() {
  return (
    <section className="bg-white dark:bg-neutral-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 sm:pt-24 pb-14">
        <ScrollReveal>
          <div className="flex items-center justify-between border-b-2 border-neutral-900 dark:border-white pb-4 mb-10">
            <Kicker>Employee certification &amp; training management</Kicker>
            <span className="hidden sm:block text-[11px] font-mono text-neutral-500">EST. 2026 — V 2.0</span>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-12 gap-8 lg:gap-12">
          <div className="col-span-12 lg:col-span-7">
            <ScrollReveal>
              <h1 className="swiss-display text-[2.75rem] leading-[0.98] sm:text-6xl lg:text-[4.6rem] text-neutral-950 dark:text-white">
                Keep every employee qualified, trained,{' '}
                <span className="text-blue-700 dark:text-blue-400">and&nbsp;ready.</span>
              </h1>
            </ScrollReveal>
            <ScrollReveal delay={0.1}>
              <p className="mt-7 max-w-xl text-lg leading-relaxed text-neutral-600 dark:text-neutral-400">
                Track certifications, required training, classes, renewals, and
                audit-ready records in one clear workspace. Built for regulated
                and operational teams.
              </p>
            </ScrollReveal>
            <ScrollReveal delay={0.18}>
              <div className="mt-9 flex flex-col sm:flex-row sm:items-center gap-4">
                <Link href="/signup">
                  <Button size="lg" className="rounded-none bg-blue-700 hover:bg-blue-800 text-white text-[13px] font-bold uppercase tracking-[0.14em] px-8 py-6 shadow-none">
                    Start free — import your team
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
                <Link
                  href="/demo"
                  className="inline-flex items-center gap-2 text-[13px] font-bold uppercase tracking-[0.14em] text-neutral-900 dark:text-white border-b-2 border-neutral-900 dark:border-white pb-1 hover:text-blue-700 dark:hover:text-blue-400 hover:border-blue-700 transition-colors w-fit"
                >
                  <Play className="h-4 w-4" />
                  Explore interactive demo
                </Link>
              </div>
            </ScrollReveal>
          </div>

          <div className="col-span-12 lg:col-span-5">
            <ScrollReveal delay={0.15} className="lg:pt-2">
              <div className="border-t-2 border-neutral-900 dark:border-white pt-4">
                <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-neutral-500 mb-4">
                  The workspace — at a glance
                </p>
                <ul className="border-t border-neutral-200 dark:border-white/10">
                  {[
                    ['90 / 60 / 30', 'Automatic expiry reminders'],
                    ['01-click', 'Audit-ready PDF reports'],
                    ['04', 'Industry template packs'],
                  ].map(([big, small]) => (
                    <li key={small} className="flex items-baseline justify-between gap-4 py-3 border-b border-neutral-200 dark:border-white/10">
                      <span className="text-2xl font-extrabold tracking-[-0.02em] text-neutral-900 dark:text-white tabular-nums">{big}</span>
                      <span className="text-sm text-neutral-600 dark:text-neutral-400 text-right">{small}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </ScrollReveal>
          </div>
        </div>

        <ScrollReveal delay={0.1} className="mt-14">
          <DashboardPreview />
        </ScrollReveal>

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 border-t-2 border-neutral-900 dark:border-white">
          {metaItems.map((m, i) => (
            <div
              key={m.title}
              className={`py-5 pr-6 ${i > 0 ? 'sm:border-l sm:border-neutral-200 dark:sm:border-white/10 sm:pl-6' : ''} ${i > 0 ? 'border-t sm:border-t-0 border-neutral-200 dark:border-white/10' : ''}`}
            >
              <p className="text-sm font-extrabold uppercase tracking-[0.1em] text-neutral-900 dark:text-white">{m.title}</p>
              <p className="mt-1 text-[12px] font-mono text-neutral-500">{m.note}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

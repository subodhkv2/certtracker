'use client'

import Link from 'next/link'
import { AnimatedCounter } from '@/components/ui/motion'
import { StatCard, statTints, type DashIconName } from '@/components/dashboard/ui'

interface StatsCardsProps {
  totalEmployees: number
  totalCerts: number
  expiringSoon: number
  expired: number
}

export function StatsCards({ totalEmployees, totalCerts, expiringSoon, expired }: StatsCardsProps) {
  // Elevation (Stripe / Ramp / F-pattern): the risk numbers lead — they are
  // the one question this dashboard answers — totals follow. Order is
  // presentation only; the data and links are unchanged.
  // Colour is reserved for status (Stripe rule): a risk card wears its
  // alarm tint and coloured value only when the count is above zero. At
  // zero it reads neutral (Expiring Soon) or good (Expired, emerald) —
  // except when nothing is tracked at all, where Expired reads neutral
  // (slate) instead of good: zero expired out of zero certs is not a
  // success. Sub-lines are the existing copy, unchanged.
  const stats: { label: string; value: number; sub: string; icon: DashIconName; tint: string; href: string; accent?: 'amber' | 'rose'; valueClassName?: string }[] = [
    {
      label: 'Expired',
      value: expired,
      sub: 'Needs attention',
      icon: "x-circle",
      tint: expired > 0 ? statTints.rose : totalCerts === 0 ? statTints.slate : statTints.emerald,
      href: '/certifications?status=expired',
      accent: expired > 0 ? 'rose' : undefined,
      valueClassName: expired > 0 ? 'text-rose-600 dark:text-rose-400' : undefined,
    },
    {
      label: 'Expiring Soon',
      value: expiringSoon,
      sub: 'Within the next 90 days',
      icon: "alert",
      tint: expiringSoon > 0 ? statTints.amber : statTints.slate,
      href: '/certifications?status=expiring_soon',
      accent: expiringSoon > 0 ? 'amber' : undefined,
      valueClassName: expiringSoon > 0 ? 'text-amber-600 dark:text-amber-400' : undefined,
    },
    {
      label: 'Active Certifications',
      value: totalCerts,
      sub: 'Tracked',
      icon: "award",
      tint: statTints.emerald,
      href: '/certifications?status=valid',
    },
    {
      label: 'Total Employees',
      value: totalEmployees,
      sub: 'Active',
      icon: "users",
      tint: statTints.blue,
      href: '/employees',
    },
  ]

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((stat) => (
        <Link key={stat.label} href={stat.href} className="block h-full">
          <StatCard
            icon={stat.icon}
            tint={stat.tint}
            label={stat.label}
            value={<span className={stat.valueClassName}><AnimatedCounter value={stat.value} /></span>}
            sub={stat.sub}
            accent={stat.accent}
            className="h-full transition-colors hover:border-indigo-200 dark:hover:border-indigo-500/30"
          />
        </Link>
      ))}
    </div>
  )
}

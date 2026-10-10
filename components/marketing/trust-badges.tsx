'use client'

import Link from 'next/link'
import { StaggerContainer, StaggerItem } from '@/components/ui/motion'

const badges = [
  { no: '01', label: 'Encrypted Data', description: 'Protected in transit' },
  { no: '02', label: 'Secure Hosting', description: 'Modern cloud infrastructure' },
  { no: '03', label: 'Role-Based Access', description: 'Admin and viewer roles' },
  { no: '04', label: 'Email Support', description: 'Real human help' },
]

export function TrustBadges() {
  return (
    <section className="bg-white dark:bg-neutral-950 border-y border-neutral-200 dark:border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <StaggerContainer className="grid grid-cols-2 lg:grid-cols-4 divide-x divide-neutral-200 dark:divide-white/10" staggerDelay={0.08}>
          {badges.map((badge) => (
            <StaggerItem key={badge.label} className="px-5 py-6 first:pl-0 lg:first:pl-0">
              <div className="text-[11px] font-mono text-neutral-400">{badge.no}</div>
              <div className="mt-2 text-sm font-extrabold uppercase tracking-[0.08em] text-neutral-900 dark:text-white">{badge.label}</div>
              <div className="mt-1 text-xs text-neutral-500">{badge.description}</div>
            </StaggerItem>
          ))}
        </StaggerContainer>
        <div className="border-t border-neutral-200 dark:border-white/10 py-4">
          <Link href="/security" className="text-[12px] font-bold uppercase tracking-[0.14em] text-blue-700 dark:text-blue-400 hover:underline">
            Review our security controls and subprocessors
          </Link>
        </div>
      </div>
    </section>
  )
}

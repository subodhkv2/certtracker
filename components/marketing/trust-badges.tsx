'use client'

import { Shield, Lock, Users, Headphones } from 'lucide-react'
import Link from 'next/link'
import { StaggerContainer, StaggerItem } from '@/components/ui/motion'

const badges = [
  { icon: Shield, label: 'Encrypted Data', description: 'Protected in transit' },
  { icon: Lock, label: 'Secure Hosting', description: 'Modern cloud infrastructure' },
  { icon: Users, label: 'Role-Based Access', description: 'Admin and viewer roles' },
  { icon: Headphones, label: 'Email Support', description: 'Real human help' },
]

export function TrustBadges() {
  return (
    <section className="py-10 bg-white dark:bg-slate-900 border-b border-gray-100 dark:border-white/10">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <StaggerContainer className="grid grid-cols-2 sm:grid-cols-4 gap-6 text-center" staggerDelay={0.08}>
          {badges.map((badge) => {
            const Icon = badge.icon
            return (
              <StaggerItem key={badge.label}>
                <div className="flex flex-col items-center gap-3 group">
                  <div className="h-12 w-12 rounded-2xl bg-blue-50 dark:bg-blue-500/10 flex items-center justify-center shadow-sm group-hover:shadow-md transition-all duration-200">
                    <Icon className="h-5 w-5 text-blue-600" />
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-gray-900 dark:text-white">{badge.label}</div>
                    <div className="text-xs text-gray-500 dark:text-gray-400">{badge.description}</div>
                  </div>
                </div>
              </StaggerItem>
            )
          })}
        </StaggerContainer>
        <div className="mt-7 text-center">
          <Link href="/security" className="text-sm font-semibold text-blue-600 hover:text-blue-700 hover:underline dark:text-blue-400">Review our security controls and subprocessors</Link>
        </div>
      </div>
    </section>
  )
}

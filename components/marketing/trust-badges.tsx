'use client'

import { Shield, Lock, Clock, Headphones } from 'lucide-react'

const badges = [
  { icon: Shield, label: '256-bit Encryption', description: 'Bank-level security' },
  { icon: Lock, label: 'SOC 2 Infrastructure', description: 'Enterprise-grade hosting' },
  { icon: Clock, label: '99.9% Uptime', description: 'Always available' },
  { icon: Headphones, label: 'Email Support', description: 'Real human help' },
]

export function TrustBadges() {
  return (
    <section className="py-8 bg-white border-b border-gray-100">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 text-center">
          {badges.map((badge) => {
            const Icon = badge.icon
            return (
              <div key={badge.label} className="flex flex-col items-center gap-2">
                <div className="h-10 w-10 rounded-full bg-blue-50 flex items-center justify-center">
                  <Icon className="h-5 w-5 text-blue-600" />
                </div>
                <div>
                  <div className="text-sm font-semibold text-gray-900">{badge.label}</div>
                  <div className="text-xs text-gray-500">{badge.description}</div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

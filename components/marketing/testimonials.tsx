'use client'

import { Shield, Bell, FileText, Users, Globe, Zap } from 'lucide-react'
import {
  StaggerContainer,
  StaggerItem,
  motion,
} from '@/components/ui/motion'

const reasons = [
  {
    icon: Bell,
    title: 'Never Miss an Expiry',
    description: 'Automatic reminders at 90, 60, 30, 7, and 1 day before any certification expires. Email and SMS alerts keep your entire team in the loop.',
    highlight: '90-day advance warning',
    color: 'bg-blue-50 text-blue-600 dark:bg-blue-950/50 dark:text-blue-400',
  },
  {
    icon: FileText,
    title: 'Audit-Ready in Seconds',
    description: 'Generate compliance reports instantly — filterable by employee, certification type, status, or location. No more scrambling before inspections.',
    highlight: 'One-click reports',
    color: 'bg-emerald-50 text-emerald-600 dark:bg-emerald-950/50 dark:text-emerald-400',
  },
  {
    icon: Shield,
    title: 'Avoid Costly Fines',
    description: 'FMCSA fines start at $16,000. OSHA penalties can exceed $165,000. CertTracker ensures you catch expirations before regulators do.',
    highlight: 'Compliance protection',
    color: 'bg-red-50 text-red-600 dark:bg-red-950/50 dark:text-red-400',
  },
  {
    icon: Users,
    title: 'Built for Teams',
    description: 'Admin and viewer roles, employee self-upload portal, and multi-location support. Everyone stays on the same page without the email chains.',
    highlight: 'Role-based access',
    color: 'bg-purple-50 text-purple-600 dark:bg-purple-950/50 dark:text-purple-400',
  },
  {
    icon: Globe,
    title: 'Works Across Industries',
    description: 'Pre-built templates for trucking (CDL, DOT), construction (OSHA), healthcare, and food service. Create custom certification types for any requirement.',
    highlight: 'Industry templates',
    color: 'bg-amber-50 text-amber-600 dark:bg-amber-950/50 dark:text-amber-400',
  },
  {
    icon: Zap,
    title: 'Up and Running in Minutes',
    description: 'No complex setup or training required. Add employees, enter certifications, and start getting reminders. Most teams are fully set up in under 15 minutes.',
    highlight: '15-minute setup',
    color: 'bg-indigo-50 text-indigo-600 dark:bg-indigo-950/50 dark:text-indigo-400',
  },
]

export function Testimonials() {
  return (
    <section className="py-16 bg-gray-50 dark:bg-slate-800/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white">
            Why Businesses Choose CertTracker
          </h2>
          <p className="mt-4 text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Purpose-built for regulated industries that can&apos;t afford to let certifications slip
          </p>
        </div>

        <StaggerContainer className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto" staggerDelay={0.1}>
          {reasons.map((r) => {
            const Icon = r.icon
            return (
              <StaggerItem key={r.title}>
                <motion.div
                  whileHover={{ y: -4, transition: { duration: 0.3 } }}
                  className="bg-white dark:bg-slate-900 rounded-xl p-6 shadow-sm border border-gray-100 dark:border-white/10 flex flex-col hover:shadow-md transition-shadow h-full"
                >
                  <div className="flex items-center gap-3 mb-4">
                    <div
                      className={`h-10 w-10 rounded-lg ${r.color} flex items-center justify-center`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/50 px-2.5 py-1 rounded-full">
                      {r.highlight}
                    </span>
                  </div>
                  <h3 className="text-base font-semibold text-gray-900 dark:text-white mb-2">{r.title}</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed flex-1">
                    {r.description}
                  </p>
                </motion.div>
              </StaggerItem>
            )
          })}
        </StaggerContainer>
      </div>
    </section>
  )
}

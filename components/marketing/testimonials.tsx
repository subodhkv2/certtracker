'use client'

import { ScrollReveal, StaggerContainer, StaggerItem } from '@/components/ui/motion'
import { SectionHead } from './swiss'

const reasons = [
  {
    highlight: '90-day advance warning',
    title: 'See Renewals Before They Are Due',
    description: 'Automatic reminders at 90, 60, 30, 7, and 1 day before any certification expires. Email and SMS alerts keep your entire team in the loop.',
  },
  {
    highlight: 'One-click reports',
    title: 'Audit-Ready in Seconds',
    description: 'Generate compliance reports instantly — filterable by employee, certification type, status, or location. No more scrambling before inspections.',
  },
  {
    highlight: 'Clear status',
    title: 'Spot Gaps Earlier',
    description: 'Status views and scheduled reminders help managers find expired, expiring, or missing records before the next review.',
  },
  {
    highlight: 'Role-based access',
    title: 'Built for Teams',
    description: 'Admin and viewer roles, employee self-upload portal, and multi-location support. Everyone stays on the same page without the email chains.',
  },
  {
    highlight: 'Industry templates',
    title: 'Works Across Industries',
    description: 'Pre-built templates for trucking (CDL, DOT), construction (OSHA), healthcare, and food service. Create custom certification types for any requirement.',
  },
  {
    highlight: 'Guided setup',
    title: 'Up and Running in Minutes',
    description: 'No complex implementation project is required. Add or import employees, enter certifications, and begin scheduling reminders.',
  },
]

export function Testimonials() {
  return (
    <section className="py-16 sm:py-24 bg-neutral-50 dark:bg-neutral-900/40 border-y border-neutral-200 dark:border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <SectionHead
            index="05"
            kicker="Why CertTracker"
            title="Why teams consider CertTracker"
            lede="Purpose-built for regulated industries that can't afford to let certifications slip."
          />
        </ScrollReveal>

        <StaggerContainer className="mt-10 border-t-2 border-neutral-900 dark:border-white" staggerDelay={0.07}>
          {reasons.map((r, i) => (
            <StaggerItem key={r.title}>
              <div className="grid grid-cols-12 gap-4 items-baseline py-6 border-b border-neutral-200 dark:border-white/10 px-1">
                <span className="col-span-2 sm:col-span-1 text-[11px] font-mono text-neutral-400 tabular-nums">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <div className="col-span-10 sm:col-span-4">
                  <span className="inline-block text-[10px] font-bold uppercase tracking-[0.18em] text-blue-700 dark:text-blue-400 border border-blue-700/30 dark:border-blue-400/30 px-2 py-1 mb-2">
                    {r.highlight}
                  </span>
                  <h3 className="text-lg font-extrabold tracking-tight text-neutral-900 dark:text-white">{r.title}</h3>
                </div>
                <p className="col-span-10 col-start-3 sm:col-span-7 sm:col-start-auto text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
                  {r.description}
                </p>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  )
}

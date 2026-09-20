'use client'

import { Shield } from 'lucide-react'
import { ScrollReveal, StaggerContainer, StaggerItem } from '@/components/ui/motion'

const regulations = [
  { acronym: 'OSHA', name: 'Occupational Safety & Health' },
  { acronym: 'FMCSA', name: 'Federal Motor Carrier Safety' },
  { acronym: 'DOT', name: 'Department of Transportation' },
  { acronym: 'HIPAA', name: 'Health Insurance Portability' },
  { acronym: 'FDA', name: 'Food & Drug Administration' },
  { acronym: 'TJC', name: 'The Joint Commission' },
  { acronym: 'ISO 45001', name: 'Occupational Health & Safety' },
  { acronym: 'ISO 22000', name: 'Food Safety Management' },
  { acronym: 'EU-OSHA', name: 'European Agency for Safety' },
  { acronym: 'NEBOSH', name: 'National Examination Board' },
]

export function RegulatoryBadges() {
  return (
    <section className="py-12 bg-gray-50 dark:bg-slate-800/50">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <ScrollReveal>
          <div className="flex items-center justify-center gap-2 mb-8">
            <div className="h-8 w-8 rounded-lg bg-blue-600 flex items-center justify-center">
              <Shield className="h-4 w-4 text-white" />
            </div>
            <p className="text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
              Supports recordkeeping across regulated industries
            </p>
          </div>
        </ScrollReveal>
        <StaggerContainer className="flex flex-wrap justify-center gap-3" staggerDelay={0.04}>
          {regulations.map((reg) => (
            <StaggerItem key={reg.acronym}>
              <div
                className="inline-flex items-center gap-2 bg-white dark:bg-slate-900 border border-gray-200 dark:border-white/10 rounded-full px-4 py-2.5 shadow-sm hover:shadow-md hover:border-blue-200 transition-all duration-200 cursor-default"
                title={reg.name}
              >
                <span className="text-sm font-bold text-blue-600">{reg.acronym}</span>
                <span className="text-xs text-gray-400 dark:text-gray-500 hidden sm:inline">{reg.name}</span>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
        <ScrollReveal delay={0.3}>
          <p className="mt-6 text-xs text-gray-400 dark:text-gray-500">
            Track requirements from any issuing body using templates or your own custom records.
          </p>
        </ScrollReveal>
      </div>
    </section>
  )
}

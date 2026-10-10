'use client'

import { ScrollReveal } from '@/components/ui/motion'
import { Kicker } from './swiss'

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
    <section className="py-16 sm:py-20 bg-white dark:bg-neutral-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="grid grid-cols-12 gap-6 items-end mb-8">
            <div className="col-span-12 lg:col-span-8">
              <Kicker>Coverage index</Kicker>
              <h2 className="swiss-display mt-3 text-3xl sm:text-4xl text-neutral-950 dark:text-white">
                Supports recordkeeping across regulated industries
              </h2>
            </div>
            <div className="col-span-12 lg:col-span-4">
              <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                Track requirements from any issuing body using templates or your own custom records.
              </p>
            </div>
          </div>
        </ScrollReveal>
        <div className="border-t-2 border-neutral-900 dark:border-white">
          {regulations.map((reg, i) => (
            <div
              key={reg.acronym}
              className="grid grid-cols-12 gap-4 items-baseline py-3.5 border-b border-neutral-200 dark:border-white/10 hover:bg-neutral-50 dark:hover:bg-white/[0.02] transition-colors px-1"
              title={reg.name}
            >
              <span className="col-span-2 sm:col-span-1 text-[11px] font-mono text-neutral-400 tabular-nums">
                {String(i + 1).padStart(2, '0')}
              </span>
              <span className="col-span-4 sm:col-span-3 text-base font-extrabold tracking-tight text-neutral-900 dark:text-white">
                {reg.acronym}
              </span>
              <span className="col-span-6 sm:col-span-8 text-sm text-neutral-500">{reg.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

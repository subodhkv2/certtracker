import { Shield } from 'lucide-react'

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
    <section className="py-10 bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="flex items-center justify-center gap-2 mb-6">
          <Shield className="h-5 w-5 text-blue-600" />
          <p className="text-sm font-medium text-gray-500 uppercase tracking-wider">
            Built for global compliance standards
          </p>
        </div>
        <div className="flex flex-wrap justify-center gap-3">
          {regulations.map((reg) => (
            <div
              key={reg.acronym}
              className="inline-flex items-center gap-2 bg-white border border-gray-200 rounded-full px-4 py-2 shadow-sm hover:shadow-md hover:border-blue-200 transition-all"
              title={reg.name}
            >
              <span className="text-sm font-bold text-blue-600">{reg.acronym}</span>
              <span className="text-xs text-gray-400 hidden sm:inline">{reg.name}</span>
            </div>
          ))}
        </div>
        <p className="mt-4 text-xs text-gray-400">
          Works with any certification type in any country — add your own or use our templates.
        </p>
      </div>
    </section>
  )
}

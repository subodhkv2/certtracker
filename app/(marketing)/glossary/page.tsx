import type { Metadata } from 'next'
import Link from 'next/link'
import { Navbar } from '@/components/marketing/navbar'
import { Footer } from '@/components/marketing/footer'
import { getAllTerms } from '@/lib/glossary-data'

export const metadata: Metadata = {
  title: 'Compliance & Certification Glossary | CertTracker',
  description: 'Definitions for FMCSA, OSHA, NEBOSH, ISO 45001, HIPAA, HACCP, and 25+ compliance and certification terms used by regulated industries worldwide.',
  alternates: {
    canonical: 'https://getcerttracker.com/glossary',
  },
  openGraph: {
    title: 'Compliance & Certification Glossary | CertTracker',
    description: 'Learn the key compliance and certification terms for trucking, construction, healthcare, and food service industries.',
    url: 'https://getcerttracker.com/glossary',
  },
  keywords: ['compliance glossary', 'certification terms', 'OSHA definitions', 'FMCSA glossary', 'HIPAA terminology'],
}

const industryColors: Record<string, string> = {
  Trucking: 'text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/50',
  Construction: 'text-orange-600 dark:text-orange-400 bg-orange-50 dark:bg-orange-950/50',
  Healthcare: 'text-green-600 dark:text-green-400 bg-green-50 dark:bg-green-950/50',
  'Food Service': 'text-purple-600 dark:text-purple-400 bg-purple-50 dark:bg-purple-950/50',
  General: 'text-gray-600 bg-gray-100 dark:text-gray-300 dark:bg-slate-800',
}

export default function GlossaryPage() {
  const terms = getAllTerms().sort((a, b) => a.title.localeCompare(b.title))

  const letters = [...new Set(terms.map((t) => t.title[0].toUpperCase()))].sort()

  return (
    <>
      <Navbar />
      <main>
        <section className="py-16 bg-white dark:bg-slate-900">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
                Compliance & Certification Glossary
              </h1>
              <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
                Definitions for key terms in regulatory compliance, certification tracking,
                and workplace safety across regulated US industries.
              </p>
            </div>

            <div className="flex flex-wrap justify-center gap-2 mb-12">
              {letters.map((letter) => (
                <a
                  key={letter}
                  href={`#letter-${letter}`}
                  className="w-9 h-9 flex items-center justify-center rounded-lg bg-gray-100 dark:bg-slate-800 text-sm font-semibold text-gray-700 dark:text-gray-200 hover:bg-blue-100 hover:text-blue-700 transition-colors"
                >
                  {letter}
                </a>
              ))}
            </div>

            {letters.map((letter) => {
              const letterTerms = terms.filter(
                (t) => t.title[0].toUpperCase() === letter
              )
              return (
                <div key={letter} id={`letter-${letter}`} className="mb-10">
                  <h2 className="text-2xl font-bold text-gray-900 dark:text-white border-b border-gray-200 dark:border-white/10 pb-2 mb-4">
                    {letter}
                  </h2>
                  <div className="space-y-4">
                    {letterTerms.map((term) => (
                      <Link
                        key={term.term}
                        href={`/glossary/${term.term}`}
                        className="block p-4 rounded-lg border border-gray-200 dark:border-white/10 hover:border-blue-300 hover:shadow-sm transition-all"
                      >
                        <div className="flex items-center justify-between mb-2">
                          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                            {term.title}
                          </h3>
                          <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${industryColors[term.industry] || industryColors.General}`}>
                            {term.industry}
                          </span>
                        </div>
                        <p className="text-sm text-gray-600 dark:text-gray-300">{term.definition}</p>
                      </Link>
                    ))}
                  </div>
                </div>
              )
            })}
          </div>
        </section>
      </main>
      <Footer />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'CollectionPage',
            name: 'Compliance & Certification Glossary',
            description: 'Definitions for compliance and certification terms used by regulated industries worldwide.',
            url: 'https://getcerttracker.com/glossary',
            provider: { '@type': 'Organization', name: 'CertTracker', url: 'https://getcerttracker.com' },
          }),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://getcerttracker.com' },
              { '@type': 'ListItem', position: 2, name: 'Glossary', item: 'https://getcerttracker.com/glossary' },
            ],
          }),
        }}
      />
    </>
  )
}

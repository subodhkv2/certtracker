import type { Metadata } from 'next'
import Link from 'next/link'
import { Navbar } from '@/components/marketing/navbar'
import { Footer } from '@/components/marketing/footer'
import { PageHero, PageCTA, SoftCard, Pill } from '@/components/marketing/soft'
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

const industryPills: Record<string, 'blue' | 'violet' | 'emerald' | 'amber' | 'rose'> = {
  Trucking: 'blue',
  Construction: 'amber',
  Healthcare: 'emerald',
  'Food Service': 'violet',
  General: 'blue',
}

export default function GlossaryPage() {
  const terms = getAllTerms().sort((a, b) => a.title.localeCompare(b.title))

  const letters = [...new Set(terms.map((t) => t.title[0].toUpperCase()))].sort()

  return (
    <>
      <Navbar />
      <PageHero
        pill="Glossary"
        title="Compliance & Certification Glossary"
        lede="Definitions for key terms in regulatory compliance, certification tracking, and workplace safety across regulated US industries."
      />
      <main className="bg-white pb-24 dark:bg-slate-950">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <div className="flex flex-wrap justify-center gap-2.5 mb-14">
            {letters.map((letter) => (
              <a
                key={letter}
                href={`#letter-${letter}`}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white text-sm font-extrabold text-slate-600 shadow-soft transition-all hover:-translate-y-0.5 hover:border-indigo-300 hover:text-indigo-700 dark:border-white/15 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-indigo-400/40 dark:hover:text-indigo-300"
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
              <div key={letter} id={`letter-${letter}`} className="mb-12 scroll-mt-28">
                <div className="mb-6 flex items-center gap-4">
                  <span className="flex h-13 w-13 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 via-indigo-600 to-violet-600 p-3 text-2xl font-black text-white shadow-glow-blue">
                    {letter}
                  </span>
                  <h2 className="text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white">
                    {letter}
                  </h2>
                </div>
                <div className="space-y-4">
                  {letterTerms.map((term) => (
                    <Link
                      key={term.term}
                      href={`/glossary/${term.term}`}
                      className="block"
                    >
                      <SoftCard className="p-5 sm:p-6">
                        <div className="mb-2 flex items-center justify-between gap-3">
                          <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                            {term.title}
                          </h3>
                          <Pill color={industryPills[term.industry] || 'blue'}>
                            {term.industry}
                          </Pill>
                        </div>
                        <p className="text-sm leading-relaxed text-slate-500 dark:text-slate-400">{term.definition}</p>
                      </SoftCard>
                    </Link>
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      </main>
      <PageCTA
        title="Stop tracking certifications in spreadsheets."
        copy="CertTracker automates expiration reminders, stores documents, and generates audit-ready reports. Start your free 14-day trial today."
      />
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

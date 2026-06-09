import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Navbar } from '@/components/marketing/navbar'
import { Footer } from '@/components/marketing/footer'
import { Button } from '@/components/ui/button'
import { getTermBySlug, getAllTerms } from '@/lib/glossary-data'

interface Props {
  params: Promise<{ term: string }>
}

export async function generateStaticParams() {
  return getAllTerms().map((t) => ({ term: t.term }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { term: slug } = await params
  const term = getTermBySlug(slug)
  if (!term) return { title: 'Term Not Found' }

  return {
    title: `${term.title}: Definition & Compliance Guide | CertTracker`,
    description: term.definition,
    alternates: {
      canonical: `https://getcerttracker.com/glossary/${term.term}`,
    },
    openGraph: {
      title: `${term.title} - Compliance Glossary | CertTracker`,
      description: term.definition,
      url: `https://getcerttracker.com/glossary/${term.term}`,
    },
  }
}

export default async function GlossaryTermPage({ params }: Props) {
  const { term: slug } = await params
  const term = getTermBySlug(slug)
  if (!term) notFound()

  const relatedTerms = term.relatedTerms
    .map((s) => getTermBySlug(s))
    .filter(Boolean)

  return (
    <>
      <Navbar />
      <main>
        <section className="py-16 bg-white dark:bg-slate-900">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <nav className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400 mb-8" aria-label="Breadcrumb">
              <Link href="/" className="hover:text-blue-600">Home</Link>
              <span>/</span>
              <Link href="/glossary" className="hover:text-blue-600">Glossary</Link>
              <span>/</span>
              <span className="text-gray-900 dark:text-white">{term.title}</span>
            </nav>

            <div className="mb-3">
              <span className="text-xs font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/50 px-3 py-1 rounded-full">
                {term.industry}
              </span>
            </div>

            <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-6">{term.title}</h1>

            <div className="bg-blue-50 dark:bg-blue-950/50 border border-blue-200 dark:border-blue-800 rounded-lg p-6 mb-8">
              <p className="text-lg text-gray-800 dark:text-gray-100 font-medium">{term.definition}</p>
            </div>

            <div className="prose prose-gray max-w-none mb-12">
              {term.details.split('\n\n').map((paragraph, i) => (
                <p key={i} className="text-gray-600 dark:text-gray-300 leading-relaxed mb-4">{paragraph}</p>
              ))}
            </div>

            {term.relatedLinks.length > 0 && (
              <div className="mb-8">
                <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">Learn More</h2>
                <div className="flex flex-wrap gap-3">
                  {term.relatedLinks.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      className="text-sm text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/50 px-4 py-2 rounded-lg hover:bg-blue-100 dark:hover:bg-blue-900/50 transition-colors"
                    >
                      {link.label} →
                    </Link>
                  ))}
                </div>
              </div>
            )}

            {relatedTerms.length > 0 && (
              <div className="border-t border-gray-200 dark:border-white/10 pt-8">
                <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Related Terms</h2>
                <div className="grid sm:grid-cols-3 gap-4">
                  {relatedTerms.map((related) => related && (
                    <Link
                      key={related.term}
                      href={`/glossary/${related.term}`}
                      className="block p-4 bg-gray-50 dark:bg-slate-800/50 rounded-lg border border-gray-200 dark:border-white/10 hover:border-blue-300 transition-colors"
                    >
                      <div className="font-semibold text-gray-900 dark:text-white mb-1">{related.title}</div>
                      <div className="text-xs text-gray-500 dark:text-gray-400">{related.industry}</div>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>

        <section className="py-12 bg-blue-600">
          <div className="max-w-4xl mx-auto px-4 text-center">
            <h2 className="text-2xl font-bold text-white mb-4">
              Automate Your Compliance Tracking
            </h2>
            <p className="text-blue-100 mb-6">
              CertTracker helps you stay on top of every certification and compliance requirement.
            </p>
            <Link href="/signup">
              <Button size="lg" variant="secondary">Start Free 14-Day Trial</Button>
            </Link>
          </div>
        </section>
      </main>
      <Footer />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'DefinedTerm',
            name: term.title,
            description: term.definition,
            url: `https://getcerttracker.com/glossary/${term.term}`,
            inDefinedTermSet: {
              '@type': 'DefinedTermSet',
              name: 'CertTracker Compliance Glossary',
              url: 'https://getcerttracker.com/glossary',
            },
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
              { '@type': 'ListItem', position: 3, name: term.title, item: `https://getcerttracker.com/glossary/${term.term}` },
            ],
          }),
        }}
      />
    </>
  )
}

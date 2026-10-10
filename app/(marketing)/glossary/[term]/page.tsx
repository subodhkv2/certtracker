import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Navbar } from '@/components/marketing/navbar'
import { Footer } from '@/components/marketing/footer'
import { PageCTA, SoftCard, Pill } from '@/components/marketing/soft'
import { getTermBySlug, getAllTerms } from '@/lib/glossary-data'
import { ChevronRight, ArrowRight } from 'lucide-react'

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

const industryPills: Record<string, 'blue' | 'violet' | 'emerald' | 'amber' | 'rose'> = {
  Trucking: 'blue',
  Construction: 'amber',
  Healthcare: 'emerald',
  'Food Service': 'violet',
  General: 'blue',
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
      <header className="mesh-hero relative overflow-hidden pt-32 pb-14 sm:pt-40 sm:pb-16">
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-b from-transparent to-white dark:to-slate-950" />
        <div className="relative mx-auto max-w-3xl px-4 sm:px-6">
          <nav className="mb-8 flex items-center gap-1.5 text-sm font-medium text-slate-400 dark:text-slate-500" aria-label="Breadcrumb">
            <Link href="/" className="transition-colors hover:text-indigo-600 dark:hover:text-indigo-400">Home</Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <Link href="/glossary" className="transition-colors hover:text-indigo-600 dark:hover:text-indigo-400">Glossary</Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="truncate font-semibold text-slate-700 dark:text-slate-200 max-w-[220px]">{term.title}</span>
          </nav>

          <Pill color={industryPills[term.industry] || 'blue'}>{term.industry}</Pill>

          <h1 className="mt-5 text-4xl font-black leading-[1.08] tracking-tight text-slate-900 text-balance sm:text-5xl dark:text-white">
            {term.title}
          </h1>
        </div>
      </header>

      <main className="bg-white pb-24 dark:bg-slate-950">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <div className="rounded-[1.75rem] border border-indigo-100 bg-gradient-to-br from-blue-50 to-indigo-50 p-6 shadow-soft sm:p-8 dark:border-indigo-400/20 dark:from-indigo-500/15 dark:to-blue-500/10">
            <p className="text-lg font-medium leading-relaxed text-slate-800 dark:text-slate-100">{term.definition}</p>
          </div>

          <div className="mt-10">
            {term.details.split('\n\n').map((paragraph, i) => (
              <p key={i} className="mb-5 text-[17px] leading-relaxed text-slate-600 dark:text-slate-300">{paragraph}</p>
            ))}
          </div>

          {term.relatedLinks.length > 0 && (
            <div className="mt-12">
              <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">Learn More</h2>
              <div className="mt-4 flex flex-wrap gap-3">
                {term.relatedLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="rounded-full border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-indigo-700 shadow-soft transition-all hover:-translate-y-0.5 hover:border-indigo-200 dark:border-white/15 dark:bg-slate-800 dark:text-indigo-300 dark:hover:border-indigo-400/40"
                  >
                    {link.label} →
                  </Link>
                ))}
              </div>
            </div>
          )}

          {relatedTerms.length > 0 && (
            <div className="mt-12">
              <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">Related Terms</h2>
              <div className="mt-5 grid gap-4 sm:grid-cols-3">
                {relatedTerms.map((related) => related && (
                  <Link
                    key={related.term}
                    href={`/glossary/${related.term}`}
                    className="block h-full"
                  >
                    <SoftCard className="h-full p-5">
                      <div className="font-bold text-slate-900 dark:text-white">{related.title}</div>
                      <div className="mt-1.5">
                        <Pill color={industryPills[related.industry] || 'blue'}>{related.industry}</Pill>
                      </div>
                    </SoftCard>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </main>

      <PageCTA
        title="Automate your compliance tracking"
        copy="CertTracker helps you stay on top of every certification and compliance requirement."
        primaryLabel="Start free 14-day trial"
      />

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

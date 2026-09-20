import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Navbar } from '@/components/marketing/navbar'
import { Footer } from '@/components/marketing/footer'
import { Button } from '@/components/ui/button'
import { CheckCircle, AlertTriangle, Clock, Users } from 'lucide-react'
import { getCertificationBySlug, getAllCertifications } from '@/lib/certifications-data'

interface Props {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  return getAllCertifications().map((cert) => ({ slug: cert.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const cert = getCertificationBySlug(slug)
  if (!cert) return { title: 'Certification Not Found' }

  return {
    title: `${cert.name} Tracking | CertTracker`,
    description: `Track ${cert.name} certifications with automated expiry reminders. ${cert.description} Built for ${cert.industry.toLowerCase()} companies.`,
    alternates: {
      canonical: `https://getcerttracker.com/certification-types/${cert.slug}`,
    },
    openGraph: {
      title: `${cert.name} Tracking | CertTracker`,
      description: `Automated ${cert.shortName} certification tracking with 90-day advance alerts. ${cert.penalties}`,
      url: `https://getcerttracker.com/certification-types/${cert.slug}`,
    },
  }
}

export default async function CertificationPage({ params }: Props) {
  const { slug } = await params
  const cert = getCertificationBySlug(slug)
  if (!cert) notFound()

  const relatedCerts = cert.relatedCertifications
    .map((s) => getCertificationBySlug(s))
    .filter(Boolean)

  return (
    <>
      <Navbar />
      <main>
        <section className="py-16 bg-white dark:bg-slate-900">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <nav className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400 mb-8" aria-label="Breadcrumb">
              <Link href="/" className="hover:text-blue-600">Home</Link>
              <span>/</span>
              <Link href="/certification-types" className="hover:text-blue-600">Certifications</Link>
              <span>/</span>
              <span className="text-gray-900 dark:text-white">{cert.shortName}</span>
            </nav>

            <div className="flex items-center gap-3 mb-4">
              <Link
                href={cert.industryPath}
                className="text-xs font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/50 px-3 py-1 rounded-full"
              >
                {cert.industry}
              </Link>
              <div className="flex items-center gap-1 text-sm text-gray-500 dark:text-gray-400">
                <Clock className="h-4 w-4" />
                <span>Renewal: {cert.renewalFrequency}</span>
              </div>
            </div>

            <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">{cert.name}</h1>
            <p className="text-lg text-gray-600 dark:text-gray-300 mb-8">{cert.description}</p>

            <div className="grid md:grid-cols-2 gap-6 mb-12">
              <div className="bg-gray-50 dark:bg-slate-800/50 rounded-lg p-6 border border-gray-200 dark:border-white/10">
                <div className="flex items-center gap-2 mb-4">
                  <Users className="h-5 w-5 text-blue-600" />
                  <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Who Needs This</h2>
                </div>
                <p className="text-gray-600 dark:text-gray-300">{cert.whoNeeds}</p>
              </div>
              <div className="bg-red-50 dark:bg-red-950/50 rounded-lg p-6 border border-red-200 dark:border-red-800">
                <div className="flex items-center gap-2 mb-4">
                  <AlertTriangle className="h-5 w-5 text-red-600" />
                  <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Penalties for Non-Compliance</h2>
                </div>
                <p className="text-gray-700 dark:text-gray-200">{cert.penalties}</p>
              </div>
            </div>

            <div className="mb-12">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Key Requirements</h2>
              <div className="space-y-3">
                {cert.requirements.map((req, i) => (
                  <div key={i} className="flex items-start gap-3 bg-gray-50 dark:bg-slate-800/50 p-4 rounded-lg">
                    <div className="w-7 h-7 bg-blue-100 dark:bg-blue-900/50 text-blue-600 dark:text-blue-400 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0 mt-0.5">
                      {i + 1}
                    </div>
                    <p className="text-gray-700 dark:text-gray-200">{req}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mb-12 bg-blue-50 dark:bg-blue-950/50 rounded-lg p-8 border border-blue-200 dark:border-blue-800">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
                How CertTracker Automates {cert.shortName} Tracking
              </h2>
              <div className="space-y-4">
                {cert.howCertTrackerHelps.map((help, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <CheckCircle className="h-5 w-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <p className="text-gray-700 dark:text-gray-200">{help}</p>
                  </div>
                ))}
              </div>
            </div>

            {relatedCerts.length > 0 && (
              <div className="mb-12">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Related Certifications</h2>
                <div className="grid md:grid-cols-3 gap-4">
                  {relatedCerts.map((related) => related && (
                    <Link
                      key={related.slug}
                      href={`/certification-types/${related.slug}`}
                      className="block p-4 bg-gray-50 dark:bg-slate-800/50 rounded-lg border border-gray-200 dark:border-white/10 hover:border-blue-300 transition-colors"
                    >
                      <div className="text-xs text-blue-600 font-semibold mb-1">{related.industry}</div>
                      <div className="font-semibold text-gray-900 dark:text-white mb-1">{related.shortName}</div>
                      <div className="text-sm text-gray-500 dark:text-gray-400">Renewal: {related.renewalFrequency}</div>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>

        <section className="py-16 bg-blue-600">
          <div className="max-w-4xl mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold text-white mb-4">
              Stop Worrying About {cert.shortName} Expirations
            </h2>
            <p className="text-blue-100 text-lg mb-8">
              CertTracker sends automatic alerts at 90, 60, 30, 7, and 1 day before any certification expires.
            </p>
            <Link href="/signup">
              <Button size="lg" variant="secondary" className="text-lg px-8 py-6">
                Start Your Free 14-Day Trial
              </Button>
            </Link>
            <p className="mt-3 text-blue-200 text-sm">No credit card required for the Starter trial.</p>
          </div>
        </section>
      </main>
      <Footer />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Service',
            name: `${cert.name} Tracking`,
            description: `Automated ${cert.name} tracking with expiry reminders for ${cert.industry.toLowerCase()} companies.`,
            provider: {
              '@type': 'Organization',
              name: 'CertTracker',
              url: 'https://getcerttracker.com',
            },
            serviceType: 'Certification Tracking Software',
            areaServed: 'Worldwide',
            url: `https://getcerttracker.com/certification-types/${cert.slug}`,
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
              { '@type': 'ListItem', position: 2, name: 'Certifications', item: 'https://getcerttracker.com/certification-types' },
              { '@type': 'ListItem', position: 3, name: cert.shortName, item: `https://getcerttracker.com/certification-types/${cert.slug}` },
            ],
          }),
        }}
      />
    </>
  )
}

import type { Metadata } from 'next'
import Link from 'next/link'
import { Navbar } from '@/components/marketing/navbar'
import { Footer } from '@/components/marketing/footer'
import { Button } from '@/components/ui/button'
import { getAllCertifications } from '@/lib/certifications-data'

export const metadata: Metadata = {
  title: 'Certification Types We Track | CertTracker',
  description: 'CertTracker supports 50+ certification types worldwide — CDL, OSHA, NEBOSH, ISO 45001, DOT Medical, ServSafe, BLS/CPR, RN License, and more. Create custom cert types for any country.',
  alternates: {
    canonical: 'https://getcerttracker.com/certification-types',
  },
  openGraph: {
    title: 'Certification Types We Track | CertTracker',
    description: 'Pre-built templates for CDL, OSHA, DOT Medical, ServSafe, BLS/CPR, RN License, HIPAA, and 40+ more certification types.',
    url: 'https://getcerttracker.com/certification-types',
  },
  keywords: ['certification types', 'CDL tracking', 'OSHA certification', 'DOT medical card', 'ServSafe certification', 'BLS CPR tracking'],
}

const industryColors: Record<string, { bg: string; text: string; border: string }> = {
  Trucking: { bg: 'bg-blue-50 dark:bg-blue-950/50', text: 'text-blue-700 dark:text-blue-300', border: 'border-blue-200 dark:border-blue-800' },
  Construction: { bg: 'bg-orange-50 dark:bg-orange-950/50', text: 'text-orange-700 dark:text-orange-300', border: 'border-orange-200 dark:border-orange-800' },
  Healthcare: { bg: 'bg-green-50 dark:bg-green-950/50', text: 'text-green-700 dark:text-green-300', border: 'border-green-200 dark:border-green-800' },
  'Food Service': { bg: 'bg-purple-50 dark:bg-purple-950/50', text: 'text-purple-700 dark:text-purple-300', border: 'border-purple-200 dark:border-purple-800' },
}

export default function CertificationsPage() {
  const certs = getAllCertifications()
  const grouped = certs.reduce<Record<string, typeof certs>>((acc, cert) => {
    if (!acc[cert.industry]) acc[cert.industry] = []
    acc[cert.industry].push(cert)
    return acc
  }, {})

  return (
    <>
      <Navbar />
      <main>
        <section className="py-16 bg-white dark:bg-slate-900">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
                Certification Types We Track
              </h1>
              <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
                CertTracker comes with pre-built templates for 50+ certification types across regulated industries.
                Set up tracking in minutes — no manual configuration needed.
              </p>
            </div>

            {Object.entries(grouped).map(([industry, industryCerts]) => {
              const colors = industryColors[industry] || industryColors.Trucking
              return (
                <div key={industry} className="mb-12">
                  <div className="flex items-center gap-3 mb-6">
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-white">{industry}</h2>
                    <Link
                      href={industryCerts[0].industryPath}
                      className="text-sm text-blue-600 hover:underline"
                    >
                      View industry page →
                    </Link>
                  </div>
                  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {industryCerts.map((cert) => (
                      <Link
                        key={cert.slug}
                        href={`/certification-types/${cert.slug}`}
                        className={`block p-6 rounded-lg border ${colors.border} ${colors.bg} hover:shadow-md transition-shadow`}
                      >
                        <div className={`text-xs font-semibold uppercase tracking-wider ${colors.text} mb-2`}>
                          {cert.industry}
                        </div>
                        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                          {cert.name}
                        </h3>
                        <p className="text-sm text-gray-600 dark:text-gray-300 mb-3">{cert.description}</p>
                        <div className="flex items-center justify-between text-xs text-gray-500 dark:text-gray-400">
                          <span>Renewal: {cert.renewalFrequency}</span>
                          <span className={`font-medium ${colors.text}`}>Learn more →</span>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              )
            })}
          </div>
        </section>

        <section className="py-16 bg-blue-600">
          <div className="max-w-4xl mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold text-white mb-4">
              Start Tracking Certifications in 15 Minutes
            </h2>
            <p className="text-blue-100 text-lg mb-8">
              Pre-built templates for every certification type. No configuration needed.
            </p>
            <Link href="/signup">
              <Button size="lg" variant="secondary" className="text-lg px-8 py-6">
                Start Your Free 14-Day Trial
              </Button>
            </Link>
            <p className="mt-3 text-blue-200 text-sm">No credit card required. Cancel anytime.</p>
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
            name: 'Certification Types We Track',
            description: 'Pre-built templates for 50+ certification types across trucking, construction, healthcare, and food service.',
            url: 'https://getcerttracker.com/certification-types',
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
              { '@type': 'ListItem', position: 2, name: 'Certification Types', item: 'https://getcerttracker.com/certification-types' },
            ],
          }),
        }}
      />
    </>
  )
}

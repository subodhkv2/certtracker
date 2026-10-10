import type { Metadata } from 'next'
import Link from 'next/link'
import { Navbar } from '@/components/marketing/navbar'
import { Footer } from '@/components/marketing/footer'
import { PageHero, PageCTA, SoftCard, Pill } from '@/components/marketing/soft'
import { getAllCertifications } from '@/lib/certifications-data'
import { ArrowRight, BadgeCheck, Layers } from 'lucide-react'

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

const industryTints: Record<string, string> = {
  Trucking: 'bg-blue-100 text-blue-700 dark:bg-blue-500/10 dark:text-blue-300',
  Construction: 'bg-orange-100 text-orange-700 dark:bg-orange-500/10 dark:text-orange-300',
  Healthcare: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300',
  'Food Service': 'bg-violet-100 text-violet-700 dark:bg-violet-500/10 dark:text-violet-300',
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
      <main id="main-content">
        <PageHero
          pill={<Pill color="violet"><Layers className="h-3.5 w-3.5" />50+ pre-built templates</Pill>}
          title="Certification types we track"
          lede="CertTracker comes with pre-built templates for 50+ certification types across regulated industries. Set up tracking in minutes — no manual configuration needed."
          primaryCta={{ label: <>Start free trial<ArrowRight className="h-4 w-4" /></>, href: '/signup' }}
          secondaryCta={{ label: 'Explore the demo', href: '/demo' }}
        />

        <section className="bg-white py-20 dark:bg-slate-950 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            {Object.entries(grouped).map(([industry, industryCerts]) => {
              const tint = industryTints[industry] || industryTints.Trucking
              return (
                <div key={industry} className="mb-14 last:mb-0">
                  <div className="mb-7 flex flex-wrap items-center gap-4">
                    <span className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-bold ${tint}`}>
                      <BadgeCheck className="h-4 w-4" />{industry}
                    </span>
                    <h2 className="text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white">{industry} certifications</h2>
                    <Link
                      href={industryCerts[0].industryPath}
                      className="ml-auto inline-flex items-center gap-1 text-sm font-bold text-blue-700 hover:underline dark:text-blue-400"
                    >
                      View industry page <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                  <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                    {industryCerts.map((cert) => (
                      <Link
                        key={cert.slug}
                        href={`/certification-types/${cert.slug}`}
                        className="group block"
                      >
                        <SoftCard className="flex h-full flex-col p-6 dark:bg-slate-900 dark:border-white/10">
                          <div className={`w-fit rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-wider ${tint}`}>
                            {cert.industry}
                          </div>
                          <h3 className="mt-4 text-lg font-extrabold text-slate-900 transition-colors group-hover:text-blue-700 dark:text-white dark:group-hover:text-blue-400">
                            {cert.name}
                          </h3>
                          <p className="mt-2 flex-1 text-sm leading-6 text-slate-500 dark:text-slate-400">{cert.description}</p>
                          <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4 text-xs dark:border-white/10">
                            <span className="font-medium text-slate-500 dark:text-slate-400">Renewal: {cert.renewalFrequency}</span>
                            <span className="inline-flex items-center gap-1 font-bold text-blue-700 dark:text-blue-400">
                              Learn more <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                            </span>
                          </div>
                        </SoftCard>
                      </Link>
                    ))}
                  </div>
                </div>
              )
            })}

            <SoftCard hover={false} className="mt-4 p-8 text-center dark:bg-slate-900 dark:border-white/10 sm:p-10">
              <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white">Don&apos;t see your certification?</h2>
              <p className="mx-auto mt-3 max-w-xl text-slate-500 dark:text-slate-400">
                Create custom certification types for any country, issuer, or internal requirement — with your own renewal rules and reminders.
              </p>
              <Link href="/signup" className="mt-6 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 px-7 py-3.5 text-sm font-bold text-white shadow-glow-blue transition-transform hover:-translate-y-0.5">
                Start free trial <ArrowRight className="h-4 w-4" />
              </Link>
            </SoftCard>
          </div>
        </section>

        <PageCTA
          title="Start tracking certifications in 15 minutes"
          copy="Pre-built templates for every certification type. Automatic reminders. Audit-ready reports. No configuration needed."
          primaryLabel="Start your free 14-day trial"
        />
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

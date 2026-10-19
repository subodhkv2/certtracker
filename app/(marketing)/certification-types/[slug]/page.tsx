import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Navbar } from '@/components/marketing/navbar'
import { Footer } from '@/components/marketing/footer'
import { PageHero, PageCTA, SectionHead, SoftCard, Pill } from '@/components/marketing/soft'
import { CheckCircle, AlertTriangle, Clock, Users, ArrowRight } from 'lucide-react'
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

  const title = cert.seoTitle ?? `${cert.name} Tracking | CertTracker`
  const description =
    cert.seoDescription ??
    `Track ${cert.name} certifications with automated expiry reminders. ${cert.description} Built for ${cert.industry.toLowerCase()} companies.`

  return {
    title,
    description,
    alternates: {
      canonical: `https://getcerttracker.com/certification-types/${cert.slug}`,
    },
    openGraph: {
      title,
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
      <main id="main-content">
        <PageHero
          pill={
            <span className="inline-flex items-center gap-2">
              <Pill color="blue">{cert.industry}</Pill>
              <Pill color="violet"><Clock className="h-3.5 w-3.5" />Renewal: {cert.renewalFrequency}</Pill>
            </span>
          }
          title={<>{cert.name} tracking</>}
          lede={cert.description}
          primaryCta={{ label: <>Start free trial<ArrowRight className="h-4 w-4" /></>, href: '/signup' }}
          secondaryCta={{ label: 'Explore the demo', href: '/demo' }}
        />

        <section className="bg-white py-16 dark:bg-slate-950 sm:py-20">
          <div className="mx-auto max-w-4xl px-4 sm:px-6">
            <div className="grid gap-5 md:grid-cols-2">
              <SoftCard className="p-7 dark:bg-slate-900 dark:border-white/10">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-100 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400">
                  <Users className="h-6 w-6" />
                </span>
                <h2 className="mt-4 text-lg font-extrabold text-slate-900 dark:text-white">Who needs this</h2>
                <p className="mt-2.5 text-sm leading-6 text-slate-600 dark:text-slate-300">{cert.whoNeeds}</p>
              </SoftCard>
              <SoftCard className="border-rose-100 p-7 dark:border-rose-500/20 dark:bg-slate-900">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-rose-100 text-rose-600 dark:bg-rose-500/10 dark:text-rose-400">
                  <AlertTriangle className="h-6 w-6" />
                </span>
                <h2 className="mt-4 text-lg font-extrabold text-slate-900 dark:text-white">Penalties for non-compliance</h2>
                <p className="mt-2.5 text-sm leading-6 text-slate-600 dark:text-slate-300">{cert.penalties}</p>
              </SoftCard>
            </div>
          </div>
        </section>

        <section className="bg-slate-50/60 py-16 dark:bg-slate-900/40 sm:py-20">
          <div className="mx-auto max-w-4xl px-4 sm:px-6">
            <SectionHead
              pill="Requirements"
              title="Key requirements"
            />
            <div className="mt-10 space-y-4">
              {cert.requirements.map((req, i) => (
                <SoftCard key={i} hover={false} className="flex items-start gap-4 p-5 dark:bg-slate-900 dark:border-white/10">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-blue-600 to-violet-600 text-sm font-black text-white shadow-soft">
                    {i + 1}
                  </span>
                  <p className="pt-1.5 text-slate-700 dark:text-slate-200">{req}</p>
                </SoftCard>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-white py-16 dark:bg-slate-950 sm:py-20">
          <div className="mx-auto max-w-4xl px-4 sm:px-6">
            <div className="mesh-cta relative overflow-hidden rounded-[2rem] p-8 text-white shadow-soft-lg sm:p-10">
              <div className="animate-floaty pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white/15 blur-2xl" />
              <div className="relative">
                <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
                  How CertTracker automates {cert.shortName} tracking
                </h2>
                <div className="mt-7 space-y-4">
                  {cert.howCertTrackerHelps.map((help, i) => (
                    <div key={i} className="flex items-start gap-3.5">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/15">
                        <CheckCircle className="h-4.5 w-4.5" />
                      </span>
                      <p className="pt-1 leading-6 text-indigo-50">{help}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {relatedCerts.length > 0 && (
          <section className="bg-slate-50/60 py-16 dark:bg-slate-900/40 sm:py-20">
            <div className="mx-auto max-w-4xl px-4 sm:px-6">
              <SectionHead
                pill="Keep exploring"
                title="Related certifications"
              />
              <div className="mt-10 grid gap-4 md:grid-cols-3">
                {relatedCerts.map((related) => related && (
                  <Link
                    key={related.slug}
                    href={`/certification-types/${related.slug}`}
                    className="group block"
                  >
                    <SoftCard className="h-full p-5 dark:bg-slate-900 dark:border-white/10">
                      <div className="text-[11px] font-bold uppercase tracking-wider text-blue-700 dark:text-blue-400">{related.industry}</div>
                      <div className="mt-1.5 font-extrabold text-slate-900 transition-colors group-hover:text-blue-700 dark:text-white">{related.shortName}</div>
                      <div className="mt-1 text-xs text-slate-500 dark:text-slate-400">Renewal: {related.renewalFrequency}</div>
                    </SoftCard>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}

        <PageCTA
          title={<>Stop worrying about {cert.shortName} expirations</>}
          copy="CertTracker sends automatic alerts at 90, 60, 30, 7, and 1 day before any certification expires."
          primaryLabel="Start free trial"
        />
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

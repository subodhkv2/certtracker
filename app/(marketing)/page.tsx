import type { Metadata } from 'next'
import Link from 'next/link'
import { Navbar } from '@/components/marketing/navbar'
import { Hero } from '@/components/marketing/hero'
import { TrustBadges } from '@/components/marketing/trust-badges'
import { RegulatoryBadges } from '@/components/marketing/regulatory-badges'
import { ProblemSection, HowItWorks, FeaturesGrid, Industries } from '@/components/marketing/features'
import { Testimonials } from '@/components/marketing/testimonials'
import { OfferGuarantee } from '@/components/marketing/offer-guarantee'
import { PricingCards } from '@/components/marketing/pricing-cards'
import { FAQ } from '@/components/marketing/faq'
import { StickyCTA } from '@/components/marketing/sticky-cta'
import { Footer } from '@/components/marketing/footer'
import { ProductPlatform } from '@/components/marketing/product-platform'
import { faqs } from '@/lib/faq-data'
import { ArrowRight, Clock, CreditCard, CheckCircle } from 'lucide-react'

export const metadata: Metadata = {
  title: 'CertTracker: Never Miss a Certification Expiry Again',
  description: 'Certification expiry tracking with reminders at 90, 60, 30, 7 and 1 days. Free import in 48 hours. Plans from $49/mo. 14-day free trial, no card.',
  alternates: {
    canonical: 'https://getcerttracker.com',
  },
  openGraph: {
    title: 'CertTracker: Never Miss a Certification Expiry Again',
    description: 'Certification expiry tracking with reminders at 90, 60, 30, 7 and 1 days. Free import in 48 hours. Plans from $49/mo. 14-day free trial, no card.',
    url: 'https://getcerttracker.com',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'CertTracker: Never Miss a Certification Expiry Again',
    description: 'Certification expiry tracking with reminders at 90, 60, 30, 7 and 1 days. Free import in 48 hours. Plans from $49/mo. 14-day free trial, no card.',
  },
  keywords: ['employee certification tracking software', 'employee training tracker', 'training compliance software', 'training matrix software', 'certification management system', 'expiry reminders', 'audit-ready compliance reports'],
}

function CTA() {
  return (
    <section className="bg-white dark:bg-slate-950 px-4 py-24 sm:px-6 sm:py-32">
      <div className="mesh-cta relative mx-auto max-w-6xl overflow-hidden rounded-2xl px-6 py-20 text-center shadow-md sm:px-12 sm:py-28">
        {/* floating decorative shapes */}

        <div className="relative">
          <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-indigo-200">
            Bring your records together
          </p>
          <h2 className="mx-auto mt-5 max-w-3xl text-4xl font-bold leading-[1.05] tracking-tight text-white sm:text-5xl lg:text-6xl">
            Stop tracking certifications in spreadsheets.
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-indigo-100">
            See certification and training status clearly, get reminded before renewal
            dates, and keep supporting records ready for review.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link href="/signup">
              <span className="inline-flex items-center gap-2 rounded-xl bg-white px-8 py-4 text-base font-bold text-indigo-700 shadow-md">
                Start free — import your team
                <ArrowRight className="h-4 w-4" />
              </span>
            </Link>
            <Link
              href="/pricing"
              className="inline-flex items-center rounded-xl border border-white/30 px-8 py-4 text-base font-bold text-white transition-colors hover:bg-white/10"
            >
              View pricing
            </Link>
          </div>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-sm font-semibold text-indigo-100">
            <span className="flex items-center gap-2">
              <CreditCard className="h-4 w-4" />
              No credit card required
            </span>
            <span className="flex items-center gap-2">
              <Clock className="h-4 w-4" />
              Import your existing spreadsheet
            </span>
            <span className="flex items-center gap-2">
              <CheckCircle className="h-4 w-4" />
              30-day money-back guarantee
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}

export default function LandingPage() {
  return (
    <>
      <Navbar />
      <div data-hero>
        <Hero />
      </div>
      <TrustBadges />
      <RegulatoryBadges />
      <ProductPlatform />
      <ProblemSection />
      <HowItWorks />
      <FeaturesGrid />
      <Testimonials />
      <Industries />
      <OfferGuarantee />
      <PricingCards />
      <FAQ />
      <CTA />
      <Footer />
      <StickyCTA />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: faqs.map(faq => ({
              '@type': 'Question',
              name: faq.q,
              acceptedAnswer: {
                '@type': 'Answer',
                text: faq.a,
              },
            })),
          }),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'SoftwareApplication',
            name: 'CertTracker',
            url: 'https://getcerttracker.com',
            applicationCategory: 'BusinessApplication',
            operatingSystem: 'Web',
            image: 'https://getcerttracker.com/logo.png',
            screenshot: 'https://getcerttracker.com/logo.png',
            description: 'Employee certification and training management software with automatic renewal reminders, training assignments, classes, and audit-ready compliance reports.',
            brand: {
              '@type': 'Brand',
              name: 'CertTracker',
            },
            provider: {
              '@type': 'Organization',
              '@id': 'https://getcerttracker.com/#organization',
            },
            offers: {
              '@type': 'Offer',
              price: '49',
              priceCurrency: 'USD',
              availability: 'https://schema.org/InStock',
              url: 'https://getcerttracker.com/pricing',
            },
          }),
        }}
      />
    </>
  )
}

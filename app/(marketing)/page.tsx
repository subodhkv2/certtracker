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
  title: 'CertTracker - Employee Certification & Training Management',
  description: 'Track employee certifications, required training, classes, renewals, and audit-ready compliance records in one place. Free 48-hour done-for-you import. Audit-ready in 30 days — or we work free. Try free for 14 days.',
  alternates: {
    canonical: 'https://getcerttracker.com',
  },
  openGraph: {
    title: 'CertTracker | Employee Certification & Training Management',
    description: 'Manage employee certifications, required training, classes, renewals, and audit-ready compliance records in one workspace.',
    url: 'https://getcerttracker.com',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'CertTracker | Certification & Training Management',
    description: 'Track employee certifications, training requirements, classes, renewals, and audit-ready compliance records. Try free for 14 days.',
  },
  keywords: ['employee certification tracking software', 'employee training tracker', 'training compliance software', 'training matrix software', 'certification management system', 'expiry reminders', 'audit-ready compliance reports'],
}

function CTA() {
  return (
    <section className="bg-white dark:bg-slate-950 px-4 py-24 sm:px-6 sm:py-32">
      <div className="mesh-cta relative mx-auto max-w-6xl overflow-hidden rounded-[2.5rem] px-6 py-20 text-center shadow-soft-lg sm:px-12 sm:py-28">
        {/* floating decorative shapes */}
        <div className="animate-floaty pointer-events-none absolute -left-10 top-10 h-40 w-40 rounded-full bg-white/15 blur-2xl" />
        <div className="animate-floaty-slow pointer-events-none absolute -right-12 bottom-8 h-56 w-56 rounded-full bg-white/10 blur-2xl" />
        <div className="animate-blob pointer-events-none absolute left-1/4 bottom-6 h-24 w-24 bg-white/15 blur-xl" />

        <div className="relative">
          <p className="text-xs font-black uppercase tracking-[0.24em] text-indigo-200">
            Bring your records together
          </p>
          <h2 className="mx-auto mt-5 max-w-3xl text-4xl font-black leading-[1.05] tracking-tight text-white sm:text-5xl lg:text-6xl">
            Stop tracking certifications in spreadsheets.
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-indigo-100">
            See certification and training status clearly, get reminded before renewal
            dates, and keep supporting records ready for review.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link href="/signup">
              <span className="inline-flex items-center gap-2 rounded-full bg-white px-8 py-4 text-base font-extrabold text-indigo-700 shadow-soft-lg transition-transform hover:-translate-y-0.5 hover:scale-[1.02]">
                Start free — import your team
                <ArrowRight className="h-4 w-4" />
              </span>
            </Link>
            <Link
              href="/pricing"
              className="inline-flex items-center rounded-full border border-white/30 px-8 py-4 text-base font-bold text-white transition-colors hover:bg-white/10"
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
            image: 'https://getcerttracker.com/email-logo.png',
            screenshot: 'https://getcerttracker.com/email-logo.png',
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

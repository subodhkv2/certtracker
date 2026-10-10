import type { Metadata } from 'next'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Navbar } from '@/components/marketing/navbar'
import { Hero } from '@/components/marketing/hero'
import { TrustBadges } from '@/components/marketing/trust-badges'
import { RegulatoryBadges } from '@/components/marketing/regulatory-badges'
import { ProblemSection, HowItWorks, FeaturesGrid, Industries } from '@/components/marketing/features'
import { Testimonials } from '@/components/marketing/testimonials'
import { PricingCards } from '@/components/marketing/pricing-cards'
import { FAQ } from '@/components/marketing/faq'
import { StickyCTA } from '@/components/marketing/sticky-cta'
import { Footer } from '@/components/marketing/footer'
import { ProductPlatform } from '@/components/marketing/product-platform'
import { faqs } from '@/lib/faq-data'
import { ArrowRight, Clock, CreditCard, CheckCircle } from 'lucide-react'

export const metadata: Metadata = {
  title: 'CertTracker - Employee Certification & Training Management',
  description: 'Track employee certifications, required training, classes, renewals, and audit-ready compliance records in one place. Try free for 14 days.',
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
    <section className="bg-neutral-950 dark:bg-black border-y-2 border-neutral-900 dark:border-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28">
        <div className="grid grid-cols-12 gap-8">
          <div className="col-span-12 lg:col-span-8">
            <p className="text-[11px] font-bold uppercase tracking-[0.24em] text-blue-400">
              Bring your records together
            </p>
            <h2 className="swiss-display mt-4 text-4xl sm:text-5xl lg:text-6xl text-white leading-[1.02]">
              Stop tracking certifications in spreadsheets.
            </h2>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-neutral-400">
              See certification and training status clearly, schedule reminders before
              renewal dates, and keep supporting records ready for review.
            </p>
          </div>
          <div className="col-span-12 lg:col-span-4 flex flex-col justify-end gap-4">
            <Link href="/signup">
              <Button size="lg" className="w-full rounded-none bg-white hover:bg-neutral-200 text-neutral-950 text-[13px] font-bold uppercase tracking-[0.14em] px-8 py-6 shadow-none">
                Start Free — Import Your Team
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
            <Link href="/pricing">
              <Button size="lg" variant="outline" className="w-full rounded-none text-[13px] font-bold uppercase tracking-[0.14em] px-8 py-6 text-white border-white/30 hover:bg-white/10 hover:text-white shadow-none">
                View Pricing
              </Button>
            </Link>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 border-t border-white/15 pt-6 gap-4">
          <span className="flex items-center gap-2.5 text-sm text-neutral-400">
            <CreditCard className="h-4 w-4 text-neutral-500" />
            No credit card required
          </span>
          <span className="flex items-center gap-2.5 text-sm text-neutral-400">
            <Clock className="h-4 w-4 text-neutral-500" />
            Import your existing employee spreadsheet
          </span>
          <span className="flex items-center gap-2.5 text-sm text-neutral-400">
            <CheckCircle className="h-4 w-4 text-neutral-500" />
            30-day money-back guarantee
          </span>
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

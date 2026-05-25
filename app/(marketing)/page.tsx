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
import { faqs } from '@/lib/faq-data'
import { ArrowRight, Shield, Clock, CreditCard } from 'lucide-react'

export const metadata: Metadata = {
  title: 'CertTracker - Employee Certification Tracking Software | getcerttracker.com',
  description: 'Track employee certifications, get automatic expiry reminders, and generate audit-ready compliance reports. Used by regulated businesses worldwide — trucking, construction, healthcare, and food service. Start your free 14-day trial.',
  alternates: {
    canonical: 'https://getcerttracker.com',
  },
  openGraph: {
    title: 'CertTracker - Never Get Fined for an Expired Certification Again',
    description: 'Automatic certification tracking, expiry reminders, and compliance reports for regulated businesses worldwide. Trusted by trucking, construction, healthcare, and food service companies in 20+ countries.',
    url: 'https://getcerttracker.com',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'CertTracker - Employee Certification Tracking Software',
    description: 'Track certifications globally, get automatic reminders, generate audit-ready reports. Used in 20+ countries. Start your free 14-day trial.',
  },
}

function CTA() {
  return (
    <section className="py-20 bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-700 relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-20 -right-20 w-80 h-80 bg-blue-500/20 rounded-full blur-3xl" />
        <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-indigo-500/20 rounded-full blur-3xl" />
      </div>
      <div className="relative max-w-4xl mx-auto px-4 text-center">
        <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
          Stop Tracking Certifications in Spreadsheets
        </h2>
        <p className="text-blue-100 text-lg mb-8 max-w-2xl mx-auto">
          One missed expiration could cost you $16,000 or more in FMCSA fines,
          $165,000+ in OSHA penalties, or put your license at risk.
          CertTracker catches it 90 days in advance.
        </p>
        <Link href="/signup">
          <Button size="lg" variant="secondary" className="text-lg px-8 py-6 shadow-lg">
            Start Your Free 14-Day Trial
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </Link>
        <div className="mt-6 flex flex-wrap justify-center gap-6 text-blue-200 text-sm">
          <span className="flex items-center gap-1.5">
            <CreditCard className="h-4 w-4" />
            No credit card required
          </span>
          <span className="flex items-center gap-1.5">
            <Clock className="h-4 w-4" />
            Setup in 15 minutes
          </span>
          <span className="flex items-center gap-1.5">
            <Shield className="h-4 w-4" />
            Cancel anytime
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
      <ProblemSection />
      <HowItWorks />
      <FeaturesGrid />
      <Industries />
      <Testimonials />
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
            '@type': 'Organization',
            name: 'CertTracker',
            url: 'https://getcerttracker.com',
            logo: 'https://getcerttracker.com/favicon.svg',
            description: 'Employee certification tracking software for regulated industries worldwide.',
            contactPoint: {
              '@type': 'ContactPoint',
              email: 'support@getcerttracker.com',
              contactType: 'customer support',
              availableLanguage: 'English',
            },
            areaServed: 'Worldwide',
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
            description: 'Employee certification tracking software with automatic expiry reminders and audit-ready compliance reports. Used by regulated businesses in 20+ countries.',
            offers: {
              '@type': 'Offer',
              price: '49',
              priceCurrency: 'USD',
              priceValidUntil: '2027-12-31',
              availability: 'https://schema.org/InStock',
            },
            aggregateRating: {
              '@type': 'AggregateRating',
              ratingValue: '4.9',
              ratingCount: '127',
              bestRating: '5',
            },
          }),
        }}
      />
    </>
  )
}

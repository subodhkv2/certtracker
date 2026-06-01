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
import { ArrowRight, Shield, Clock, CreditCard, CheckCircle } from 'lucide-react'

export const metadata: Metadata = {
  title: 'CertTracker - Employee Certification Tracking Software | getcerttracker.com',
  description: 'Track employee certifications, get automatic expiry reminders, and generate audit-ready compliance reports. Built for trucking, construction, healthcare, and food service. Try free for 14 days.',
  alternates: {
    canonical: 'https://getcerttracker.com',
  },
  openGraph: {
    title: 'CertTracker - Never Get Fined for an Expired Certification Again',
    description: 'Automatic certification tracking, expiry reminders, and compliance reports for regulated businesses. For trucking, construction, healthcare, and food service.',
    url: 'https://getcerttracker.com',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'CertTracker - Employee Certification Tracking Software',
    description: 'Track certifications, get automatic reminders, generate audit-ready reports. Try free for 14 days.',
  },
}

function CTA() {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-800" />
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-32 -right-32 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl" />
        <div className="absolute -bottom-32 -left-32 w-96 h-96 bg-indigo-500/20 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-blue-400/5 rounded-full" />
      </div>
      <div className="relative max-w-4xl mx-auto px-4 text-center">
        <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm text-blue-100 px-4 py-1.5 rounded-full text-sm font-medium mb-6 border border-white/10">
          <Shield className="h-4 w-4" />
          Protect your business today
        </div>
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-5">
          Stop Tracking Certifications<br className="hidden sm:block" /> in Spreadsheets
        </h2>
        <p className="text-blue-100 text-lg mb-10 max-w-2xl mx-auto leading-relaxed">
          One missed expiration could cost you $16,000+ in FMCSA fines,
          $165,000+ in OSHA penalties, or put your license at risk.
          CertTracker catches it 90 days in advance.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
          <Link href="/signup">
            <Button size="lg" variant="secondary" className="text-lg px-8 py-6 shadow-lg hover:shadow-xl transition-shadow">
              Start Your Free Trial
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
          <Link href="/pricing">
            <Button size="lg" variant="ghost" className="text-lg px-8 py-6 text-white border border-white/20 hover:bg-white/10">
              View Pricing
            </Button>
          </Link>
        </div>

        <div className="flex flex-wrap justify-center gap-6 text-blue-200 text-sm">
          <span className="flex items-center gap-1.5">
            <CreditCard className="h-4 w-4" />
            No credit card required
          </span>
          <span className="flex items-center gap-1.5">
            <Clock className="h-4 w-4" />
            Setup in 15 minutes
          </span>
          <span className="flex items-center gap-1.5">
            <CheckCircle className="h-4 w-4" />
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
            '@type': 'Organization',
            name: 'CertTracker',
            url: 'https://getcerttracker.com',
            logo: 'https://getcerttracker.com/favicon.svg',
            description: 'Employee certification tracking software for regulated industries.',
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
            image: 'https://getcerttracker.com/email-logo.png',
            description: 'Employee certification tracking software with automatic expiry reminders and audit-ready compliance reports for regulated businesses.',
            provider: {
              '@type': 'Organization',
              name: 'CertTracker',
              url: 'https://getcerttracker.com',
            },
            offers: {
              '@type': 'AggregateOffer',
              lowPrice: '49',
              highPrice: '149',
              priceCurrency: 'USD',
              offerCount: '3',
              availability: 'https://schema.org/InStock',
              url: 'https://getcerttracker.com/signup',
            },
          }),
        }}
      />
    </>
  )
}

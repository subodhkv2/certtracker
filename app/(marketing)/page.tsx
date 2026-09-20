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
import { ArrowRight, Shield, Clock, CreditCard, CheckCircle } from 'lucide-react'

export const metadata: Metadata = {
  title: 'CertTracker - Employee Certification & Training Management',
  description: 'Track employee certifications, required training, classes, renewals, and audit-ready compliance records in one place. Try free for 14 days.',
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
  keywords: ['certification tracking software', 'employee certification management', 'compliance tracking', 'expiry reminders', 'audit-ready reports'],
}

function CTA() {
  return (
    <section className="py-28 bg-blue-600">
      <div className="max-w-4xl mx-auto px-4 text-center">
        <div className="inline-flex items-center gap-2 bg-blue-500 text-blue-100 px-5 py-2 rounded-full text-sm font-medium mb-8 animate-in fade-in slide-in-from-bottom-4 duration-700 fill-mode-both">
          <Shield className="h-4 w-4" />
          Protect your business today
        </div>
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6 leading-tight animate-in fade-in slide-in-from-bottom-4 duration-700 delay-100 fill-mode-both">
          Stop Tracking Certifications<br className="hidden sm:block" /> in Spreadsheets
        </h2>
        <p className="text-blue-100 text-lg sm:text-xl mb-12 max-w-2xl mx-auto leading-relaxed animate-in fade-in slide-in-from-bottom-4 duration-700 delay-200 fill-mode-both">
          One missed expiration could cost you $16,000+ in FMCSA fines,
          $165,000+ in OSHA penalties, or put your license at risk.
          CertTracker catches it 90 days in advance.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-10 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-300 fill-mode-both">
          <Link href="/signup">
            <Button size="lg" variant="secondary" className="text-lg px-8 py-6 shadow-md bg-white dark:bg-white text-blue-700 hover:bg-gray-50 dark:hover:bg-gray-100 transition-all duration-200">
              Start Your Free Trial
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
          <Link href="/pricing">
            <Button size="lg" variant="ghost" className="text-lg px-8 py-6 text-white border border-white/30 hover:bg-white/10 transition-all duration-200">
              View Pricing
            </Button>
          </Link>
        </div>

        <div className="flex flex-wrap justify-center gap-8 text-blue-200 text-sm animate-in fade-in duration-700 delay-500 fill-mode-both">
          <span className="flex items-center gap-2">
            <CreditCard className="h-4 w-4" />
            No credit card required
          </span>
          <span className="flex items-center gap-2">
            <Clock className="h-4 w-4" />
            Setup in 15 minutes
          </span>
          <span className="flex items-center gap-2">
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
            screenshot: 'https://getcerttracker.com/email-logo.png',
            description: 'Employee certification tracking software with automatic expiry reminders and audit-ready compliance reports for regulated businesses.',
            brand: {
              '@type': 'Brand',
              name: 'CertTracker',
            },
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

import type { Metadata } from 'next'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Navbar } from '@/components/marketing/navbar'
import { Hero } from '@/components/marketing/hero'
import { TrustBadges } from '@/components/marketing/trust-badges'
import { ProblemSection, HowItWorks, FeaturesGrid, Industries } from '@/components/marketing/features'
import { Testimonials } from '@/components/marketing/testimonials'
import { PricingCards } from '@/components/marketing/pricing-cards'
import { FAQ } from '@/components/marketing/faq'
import { Footer } from '@/components/marketing/footer'
import { faqs } from '@/lib/faq-data'

export const metadata: Metadata = {
  title: 'CertTracker - Employee Certification Tracking Software for Regulated Industries',
  description: 'Track employee certifications, get automatic expiry reminders, and generate audit-ready compliance reports. Built for trucking, construction, healthcare, and food service. 14-day free trial.',
  alternates: {
    canonical: 'https://getcerttracker.com',
  },
  openGraph: {
    title: 'CertTracker - Never Get Fined for an Expired Certification Again',
    description: 'Automatic certification tracking, expiry reminders, and compliance reports for regulated businesses. Trusted by trucking, construction, healthcare, and food service companies.',
    url: 'https://getcerttracker.com',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'CertTracker - Employee Certification Tracking Software',
    description: 'Track certifications, get automatic reminders, generate audit-ready reports. Start your free 14-day trial.',
  },
}

function CTA() {
  return (
    <section className="py-16 bg-blue-600">
      <div className="max-w-4xl mx-auto px-4 text-center">
        <h2 className="text-3xl font-bold text-white mb-4">
          Stop Tracking Certifications in Spreadsheets
        </h2>
        <p className="text-blue-100 text-lg mb-8">
          One missed expiration could cost you $16,000 or more.
          CertTracker catches it 90 days in advance.
        </p>
        <Link href="/signup">
          <Button size="lg" variant="secondary" className="text-lg px-8 py-6">
            Start Your Free 14-Day Trial
          </Button>
        </Link>
        <p className="mt-3 text-blue-200 text-sm">No credit card required. Cancel anytime.</p>
      </div>
    </section>
  )
}

export default function LandingPage() {
  return (
    <>
      <Navbar />
      <Hero />
      <TrustBadges />
      <ProblemSection />
      <HowItWorks />
      <FeaturesGrid />
      <Industries />
      <Testimonials />
      <PricingCards />
      <FAQ />
      <CTA />
      <Footer />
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
            address: {
              '@type': 'PostalAddress',
              addressRegion: 'CA',
              addressCountry: 'US',
            },
          }),
        }}
      />
    </>
  )
}

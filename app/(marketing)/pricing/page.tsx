import type { Metadata } from 'next'
import { Navbar } from '@/components/marketing/navbar'
import { PricingCards } from '@/components/marketing/pricing-cards'
import { Footer } from '@/components/marketing/footer'
import { FAQ } from '@/components/marketing/faq'

export const metadata: Metadata = {
  title: 'Pricing - Employee Certification Tracking Software | CertTracker',
  description: 'CertTracker pricing starts at $49/month (USD). Track employee certifications worldwide, get automatic expiry reminders, and generate audit-ready reports. 14-day free trial, no credit card required.',
  alternates: {
    canonical: 'https://getcerttracker.com/pricing',
  },
  openGraph: {
    title: 'CertTracker Pricing - Plans Starting at $49/month',
    description: 'Simple, transparent pricing for employee certification tracking. All plans include automatic reminders, document storage, and compliance reports.',
    url: 'https://getcerttracker.com/pricing',
  },
}

export default function PricingPage() {
  return (
    <>
      <Navbar />
      <main>
        <PricingCards />
        <FAQ />
      </main>
      <Footer />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Product',
            name: 'CertTracker',
            description: 'Employee certification tracking software for regulated industries worldwide.',
            url: 'https://getcerttracker.com/pricing',
            brand: {
              '@type': 'Organization',
              name: 'CertTracker',
            },
            offers: [
              {
                '@type': 'Offer',
                name: 'Starter',
                price: '49',
                priceCurrency: 'USD',
                priceValidUntil: '2027-12-31',
                availability: 'https://schema.org/InStock',
                url: 'https://getcerttracker.com/signup',
              },
              {
                '@type': 'Offer',
                name: 'Pro',
                price: '99',
                priceCurrency: 'USD',
                priceValidUntil: '2027-12-31',
                availability: 'https://schema.org/InStock',
                url: 'https://getcerttracker.com/signup',
              },
              {
                '@type': 'Offer',
                name: 'Business',
                price: '149',
                priceCurrency: 'USD',
                priceValidUntil: '2027-12-31',
                availability: 'https://schema.org/InStock',
                url: 'https://getcerttracker.com/signup',
              },
            ],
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
              { '@type': 'ListItem', position: 2, name: 'Pricing', item: 'https://getcerttracker.com/pricing' },
            ],
          }),
        }}
      />
    </>
  )
}

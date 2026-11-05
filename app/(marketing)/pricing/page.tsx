import type { Metadata } from 'next'
import { Navbar } from '@/components/marketing/navbar'
import { PricingCards } from '@/components/marketing/pricing-cards'
import { PricingComparison } from '@/components/marketing/pricing-comparison'
import { OfferGuarantee } from '@/components/marketing/offer-guarantee'
import { Footer } from '@/components/marketing/footer'
import { FAQ } from '@/components/marketing/faq'
import { faqs } from '@/lib/faq-data'

export const metadata: Metadata = {
  title: 'CertTracker Pricing: Plans From $49/mo | 14-Day Free Trial',
  description: 'Starter $49, Pro $99, Business $149, Fleet $299 per month. 14-day free trial, no card required. 30-day money-back guarantee on new subscriptions.',
  alternates: {
    canonical: 'https://getcerttracker.com/pricing',
  },
  openGraph: {
    title: 'CertTracker Pricing - Plans Starting at $49/month',
    description: 'Simple, transparent pricing for employee certification tracking. All plans include automatic reminders, document storage, and compliance reports.',
    url: 'https://getcerttracker.com/pricing',
  },
  keywords: ['certification tracking pricing', 'compliance software cost', 'CertTracker plans', 'employee certification software pricing'],
}

export default function PricingPage() {
  return (
    <>
      <Navbar />
      <main>
        <PricingCards />
        <PricingComparison />
        <OfferGuarantee />
        <FAQ />
      </main>
      <Footer />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'SoftwareApplication',
            name: 'CertTracker',
            description: 'Employee certification and training management software for operational and regulated teams.',
            url: 'https://getcerttracker.com/pricing',
            applicationCategory: 'BusinessApplication',
            operatingSystem: 'Web',
            image: 'https://getcerttracker.com/logo.png',
            screenshot: 'https://getcerttracker.com/logo.png',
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
              '@type': 'Offer',
              price: '49',
              priceCurrency: 'USD',
              availability: 'https://schema.org/InStock',
              url: 'https://getcerttracker.com/pricing',
            },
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
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: faqs.map(f => ({
              '@type': 'Question',
              name: f.q,
              acceptedAnswer: { '@type': 'Answer', text: f.a },
            })),
          }),
        }}
      />
    </>
  )
}

import type { Metadata } from 'next'
import { Navbar } from '@/components/marketing/navbar'
import { Footer } from '@/components/marketing/footer'
import { PageHero } from '@/components/marketing/soft'
import { FAQ } from '@/components/marketing/faq'
import { faqs } from '@/lib/faq-data'

export const metadata: Metadata = {
  title: 'CertTracker FAQ — Pricing, Free Trial, Import, Reminders | getcerttracker.com',
  description:
    'Answers to the most asked CertTracker questions: pricing from $49/month, 14-day free trial with no credit card, free done-for-you import, 90/60/30/7/1-day reminders, and the Fleet AI Cert Scanner and Audit Defense Package.',
  alternates: {
    canonical: 'https://getcerttracker.com/faq',
  },
  openGraph: {
    title: 'CertTracker FAQ — Pricing, Trial, Import, Reminders',
    description:
      'Answers to the most asked CertTracker questions: pricing from $49/month, 14-day free trial with no credit card, free done-for-you import, and 90/60/30/7/1-day reminders.',
    url: 'https://getcerttracker.com/faq',
  },
  keywords: ['CertTracker FAQ', 'certification tracking software cost', 'CertTracker free trial', 'CertTracker pricing', 'certification expiry reminders'],
}

export default function FaqPage() {
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.q,
      acceptedAnswer: { '@type': 'Answer', text: faq.a },
    })),
  }
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://getcerttracker.com' },
      { '@type': 'ListItem', position: 2, name: 'FAQ', item: 'https://getcerttracker.com/faq' },
    ],
  }

  return (
    <>
      <Navbar />
      <main>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
        <PageHero
          pill="FAQ"
          title="Frequently asked questions"
          lede="Pricing, the free trial, importing your records, reminders, and the Fleet features — answered straight, no fine print."
          secondaryCta={{ label: 'See pricing', href: '/pricing' }}
        />
        <FAQ />
      </main>
      <Footer />
    </>
  )
}

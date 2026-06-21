import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Free Certification Expiry Checker — When Does My Cert Expire?',
  description: 'Enter your certification type and issue date to instantly see when it expires and when to start renewing. Covers CDL, DOT Medical, OSHA 10/30, ServSafe, BLS/CPR, RN License. 100% free.',
  alternates: {
    canonical: 'https://getcerttracker.com/tools/expiry-checker',
  },
  openGraph: {
    title: 'Certification Expiry Checker | CertTracker',
    description: 'Enter your certification dates and see exactly when they expire with recommended renewal windows.',
    url: 'https://getcerttracker.com/tools/expiry-checker',
  },
  keywords: ['certification expiry checker', 'certification renewal date calculator', 'when does my certification expire'],
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'WebApplication',
            name: 'Certification Expiry Checker',
            description: 'Check when your certifications expire and get a personalized renewal timeline.',
            url: 'https://getcerttracker.com/tools/expiry-checker',
            applicationCategory: 'BusinessApplication',
            operatingSystem: 'Web',
            offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
            provider: { '@type': 'Organization', name: 'CertTracker', url: 'https://getcerttracker.com' },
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
              { '@type': 'ListItem', position: 2, name: 'Tools', item: 'https://getcerttracker.com/tools' },
              { '@type': 'ListItem', position: 3, name: 'Expiry Checker', item: 'https://getcerttracker.com/tools/expiry-checker' },
            ],
          }),
        }}
      />
    </>
  )
}

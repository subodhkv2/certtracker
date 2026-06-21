import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Compliance Cost Calculator | CertTracker',
  description: 'Calculate the true cost of non-compliance for your industry. See potential FMCSA, OSHA, and health department fines based on your team size and certification types.',
  alternates: {
    canonical: 'https://getcerttracker.com/tools/compliance-calculator',
  },
  openGraph: {
    title: 'Compliance Cost Calculator | CertTracker',
    description: 'Calculate potential fines for expired certifications in trucking, construction, healthcare, and food service.',
    url: 'https://getcerttracker.com/tools/compliance-calculator',
  },
  keywords: ['compliance cost calculator', 'OSHA fine calculator', 'FMCSA penalty calculator', 'non-compliance cost'],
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
            name: 'Compliance Cost Calculator',
            description: 'Calculate the true cost of non-compliance for your industry.',
            url: 'https://getcerttracker.com/tools/compliance-calculator',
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
              { '@type': 'ListItem', position: 3, name: 'Compliance Calculator', item: 'https://getcerttracker.com/tools/compliance-calculator' },
            ],
          }),
        }}
      />
    </>
  )
}

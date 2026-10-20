import type { Metadata } from 'next'
import { IndustryLanding } from '@/components/marketing/industry-landing'

export const metadata: Metadata = {
  title: 'CDL & DOT Certification Tracking for Trucking Companies | CertTracker',
  description: 'Track CDL, DOT medical cards, HAZMAT endorsements, and drug testing certifications. Automatic reminders help you avoid FMCSA penalties up to $19,246 per violation. Start free.',
  alternates: {
    canonical: 'https://getcerttracker.com/trucking',
  },
  openGraph: {
    title: 'CDL & DOT Certification Tracking for Trucking Companies | CertTracker',
    description: 'Track CDL, DOT medical cards, HAZMAT endorsements, and drug testing certifications. Automatic reminders help you avoid FMCSA penalties up to $19,246 per violation.',
    url: 'https://getcerttracker.com/trucking',
  },
  keywords: ['trucking certification tracking', 'DOT compliance software', 'CDL tracking', 'FMCSA compliance', 'HAZMAT endorsement tracking'],
}

export default function TruckingPage() {
  return (
    <>
      <IndustryLanding
        industry="Trucking"
        headline="Know Every Driver Expiry Before It Grounds a Truck"
        subheadline="Get a free Driver Compliance Gap Check. Send your fleet CSV and see expiring DOT medical cards, CDLs, and required documents before they become a roadside problem."
        primaryCta={{ label: 'Get Free Compliance Gap Check', href: '/contact?intent=driver-compliance-gap-check' }}
        subpages={[
          { href: '/trucking/driver-qualification-file-tracking', label: 'Driver Qualification File Tracking', description: 'What 49 CFR 391.51 actually requires in every driver file — the current checklist, the 3-year retention rule, and the item FMCSA removed in 2022 that old checklists still show.' },
          { href: '/trucking/dot-medical-card-tracking', label: 'DOT Medical Card Tracking', description: 'Every driver’s medical certificate expires on its own date — 24 months, 12, sometimes 3. Track each one with reminders months ahead, not at the roadside.' },
        ]}
        painPoints={[
          { stat: '$19,246', description: 'Maximum FMCSA civil penalty per safety violation (49 CFR Part 386, App. B) — and DQ-file recordkeeping failures add up to $1,584 per day' },
          { stat: '72 hours', description: 'Average time lost when a driver is pulled off the road for expired credentials' },
          { stat: '$10,000+', description: 'Average cost of a DOT compliance audit in staff time alone' },
        ]}
        certTypes={[
          'CDL Class A/B/C',
          'DOT Medical Card',
          'HAZMAT Endorsement',
          'TWIC Card',
          'Drug & Alcohol Testing',
          'Entry-Level Driver Training',
          'Tanker Endorsement',
          'Doubles/Triples Endorsement',
          'Passenger Endorsement',
          'Annual MVR Review',
        ]}
        features={[
          { title: 'Automatic Expiration Alerts', description: 'Email and SMS reminders at 90, 60, 30, 7, and 1 day before any certification expires. Drivers get notified directly.' },
          { title: 'Complete Driver Profiles', description: 'Every CDL class, endorsement, medical card, and test result in one place. No more scattered files and spreadsheets.' },
          { title: 'Audit-Ready Reports', description: 'Generate DOT compliance reports with one click. Show auditors a complete picture of your fleet\'s certification status instantly.' },
          { title: 'Document Storage', description: 'Upload and store copies of CDLs, medical cards, and training certificates. Everything is attached to the driver\'s profile.' },
          { title: 'Driver Self-Upload Portal', description: 'Drivers can upload their own renewed certifications through a secure link — no app download needed.' },
          { title: 'Multi-Location Support', description: 'Track certifications across terminals and dispatch locations. Filter reports by location for regional compliance.' },
        ]}
        faqs={[
          { q: 'How often does a DOT medical card need to be renewed?', a: 'DOT medical cards (Medical Examiner\'s Certificates) must be renewed every 2 years for most drivers. Drivers with certain conditions like high blood pressure or diabetes may require annual or more frequent renewals. CertTracker tracks these individually and sends reminders 90 days before expiry.' },
          { q: 'What happens if a driver operates with an expired CDL?', a: 'Operating a CMV with an expired CDL exposes the carrier to FMCSA civil penalties of up to $19,246 per violation (and up to $4,812 for the driver) under 49 CFR Part 386, Appendix B. The driver will also be placed out of service until the CDL is renewed, causing lost revenue and route disruptions.' },
          { q: 'Does CertTracker track HAZMAT endorsement renewals?', a: 'Yes. HAZMAT endorsements require renewal every 5 years and include a TSA security threat assessment. CertTracker tracks the endorsement expiry separately from the CDL and sends reminders in time to complete the TSA background check process.' },
          { q: 'Can drivers upload their own renewed certifications?', a: 'Yes. CertTracker includes a Driver Self-Upload Portal. You generate a secure link for each driver — they can upload photos or scans of their renewed CDL, medical card, or other certifications from their phone without needing to download an app.' },
          { q: 'How does CertTracker help with DOT audits?', a: 'CertTracker generates audit-ready compliance reports with one click. The report shows every driver, their certifications, current status (valid/expiring/expired), and expiry dates. Auditors can review your entire fleet\'s compliance status in seconds.' },
        ]}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: [
              { '@type': 'Question', name: 'How often does a DOT medical card need to be renewed?', acceptedAnswer: { '@type': 'Answer', text: 'DOT medical cards (Medical Examiner\'s Certificates) must be renewed every 2 years for most drivers. Drivers with certain conditions like high blood pressure or diabetes may require annual or more frequent renewals. CertTracker tracks these individually and sends reminders 90 days before expiry.' } },
              { '@type': 'Question', name: 'What happens if a driver operates with an expired CDL?', acceptedAnswer: { '@type': 'Answer', text: 'Operating a CMV with an expired CDL exposes the carrier to FMCSA civil penalties of up to $19,246 per violation (and up to $4,812 for the driver) under 49 CFR Part 386, Appendix B. The driver will also be placed out of service until the CDL is renewed, causing lost revenue and route disruptions.' } },
              { '@type': 'Question', name: 'Does CertTracker track HAZMAT endorsement renewals?', acceptedAnswer: { '@type': 'Answer', text: 'Yes. HAZMAT endorsements require renewal every 5 years and include a TSA security threat assessment. CertTracker tracks the endorsement expiry separately from the CDL and sends reminders in time to complete the TSA background check process.' } },
              { '@type': 'Question', name: 'Can drivers upload their own renewed certifications?', acceptedAnswer: { '@type': 'Answer', text: 'Yes. CertTracker includes a Driver Self-Upload Portal. You generate a secure link for each driver — they can upload photos or scans of their renewed CDL, medical card, or other certifications from their phone without needing to download an app.' } },
              { '@type': 'Question', name: 'How does CertTracker help with DOT audits?', acceptedAnswer: { '@type': 'Answer', text: 'CertTracker generates audit-ready compliance reports with one click. The report shows every driver, their certifications, current status (valid/expiring/expired), and expiry dates. Auditors can review your entire fleet\'s compliance status in seconds.' } },
            ],
          }),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Service',
            name: 'CertTracker for Trucking',
            description: 'CDL, DOT medical card, HAZMAT endorsement, and drug testing certification tracking for trucking companies. Automatic expiry reminders prevent FMCSA fines.',
            provider: {
              '@type': 'Organization',
              name: 'CertTracker',
              url: 'https://getcerttracker.com',
            },
            serviceType: 'Certification Tracking Software',
            areaServed: 'Worldwide',
            url: 'https://getcerttracker.com/trucking',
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
              { '@type': 'ListItem', position: 2, name: 'Trucking', item: 'https://getcerttracker.com/trucking' },
            ],
          }),
        }}
      />
    </>
  )
}

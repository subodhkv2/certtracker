import type { Metadata } from 'next'
import { IndustryLanding } from '@/components/marketing/industry-landing'

export const metadata: Metadata = {
  title: 'CDL & DOT Certification Tracking for Trucking Companies | CertTracker',
  description: 'Track CDL, DOT medical cards, HAZMAT endorsements, and drug testing certifications. Automatic reminders prevent FMCSA fines up to $16,864. Start free.',
  alternates: {
    canonical: 'https://getcerttracker.com/trucking',
  },
}

const testimonial = {
  quote: 'We almost got hit with a $16K fine when a driver\'s medical card expired without anyone noticing. CertTracker would have caught it 90 days out. We signed up the next day.',
  name: 'Mike Rodriguez',
  role: 'Fleet Manager',
  company: 'Southwest Express Logistics',
}

export default function TruckingPage() {
  return (
    <>
      <IndustryLanding
        industry="Trucking"
        headline="Never Let an Expired CDL Ground Your Fleet Again"
        subheadline="CertTracker keeps every driver's CDL, DOT medical card, HAZMAT endorsement, and drug test current — so you avoid FMCSA fines and keep trucks moving."
        painPoints={[
          { stat: '$16,864', description: 'Maximum FMCSA fine per violation for unqualified drivers' },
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
        testimonial={testimonial}
        features={[
          { title: 'Automatic Expiration Alerts', description: 'Email and SMS reminders at 90, 60, 30, and 7 days before any certification expires. Drivers get notified directly.' },
          { title: 'Complete Driver Profiles', description: 'Every CDL class, endorsement, medical card, and test result in one place. No more scattered files and spreadsheets.' },
          { title: 'Audit-Ready Reports', description: 'Generate DOT compliance reports with one click. Show auditors a complete picture of your fleet\'s certification status instantly.' },
          { title: 'Document Storage', description: 'Upload and store copies of CDLs, medical cards, and training certificates. Everything is attached to the driver\'s profile.' },
          { title: 'Driver Self-Upload Portal', description: 'Drivers can upload their own renewed certifications through a secure link — no app download needed.' },
          { title: 'Multi-Location Support', description: 'Track certifications across terminals and dispatch locations. Filter reports by location for regional compliance.' },
        ]}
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
            areaServed: { '@type': 'Country', name: 'United States' },
            url: 'https://getcerttracker.com/trucking',
          }),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Review',
            reviewRating: { '@type': 'Rating', ratingValue: '5', bestRating: '5' },
            author: { '@type': 'Person', name: testimonial.name, jobTitle: testimonial.role },
            reviewBody: testimonial.quote,
            itemReviewed: { '@type': 'SoftwareApplication', name: 'CertTracker' },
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
              { '@type': 'ListItem', position: 2, name: 'Trucking' },
            ],
          }),
        }}
      />
    </>
  )
}

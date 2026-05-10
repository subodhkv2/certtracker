import type { Metadata } from 'next'
import { IndustryLanding } from '@/components/marketing/industry-landing'

export const metadata: Metadata = {
  title: 'Healthcare Staff Certification Tracking | CertTracker',
  description: 'Track nursing licenses, BLS/CPR, ACLS, HIPAA training, and DEA registration for healthcare staff. Avoid compliance gaps and protect patients. Start free.',
  alternates: {
    canonical: 'https://getcerttracker.com/healthcare',
  },
}

const testimonial = {
  quote: 'With 85 nurses and 10+ certification types each, we were drowning in spreadsheets. CertTracker gives me one dashboard that shows exactly who needs what renewed and when.',
  name: 'Jennifer Walsh',
  role: 'Director of Nursing',
  company: 'Lakeside Medical Center',
}

export default function HealthcarePage() {
  return (
    <>
      <IndustryLanding
        industry="Healthcare"
        headline="Keep Every Caregiver Credentialed and Compliant"
        subheadline="CertTracker manages nursing licenses, BLS certifications, HIPAA training, and more — so your facility stays accredited and your patients stay safe."
        painPoints={[
          { stat: '$1.5M/year', description: 'Maximum HIPAA penalty per violation category — and violations are often compounded' },
          { stat: 'License Loss', description: 'Practicing with an expired nursing license is a criminal offense in most states' },
          { stat: 'CMS Decertification', description: 'Credential gaps can trigger loss of Medicare/Medicaid participation' },
        ]}
        certTypes={[
          'RN License',
          'LPN/LVN License',
          'CNA Certification',
          'BLS/CPR (AHA)',
          'ACLS Certification',
          'PALS Certification',
          'HIPAA Training',
          'DEA Registration',
          'TB Testing',
          'Immunization Records',
          'Specialty Board Certifications',
          'Continuing Education Credits',
        ]}
        testimonial={testimonial}
        features={[
          { title: 'Automatic Expiration Alerts', description: 'Email and SMS reminders at 90, 60, 30, and 7 days. No more manual calendar tracking for hundreds of credentials.' },
          { title: 'Multi-License Tracking', description: 'Track nurses with licenses in multiple states, each with different renewal dates and CE requirements.' },
          { title: 'Accreditation-Ready Reports', description: 'Generate compliance reports for Joint Commission surveys, CMS audits, and state inspections with one click.' },
          { title: 'Secure Document Storage', description: 'Upload and store copies of licenses, certifications, and training records. HIPAA-compliant infrastructure.' },
          { title: 'Staff Self-Upload Portal', description: 'Staff members upload their own renewed certifications through a secure link. Reduces HR workload dramatically.' },
          { title: 'Healthcare Templates', description: 'Pre-built templates for RN, LPN, CNA, BLS, ACLS, PALS, HIPAA, and more. Your credentialing system is ready in minutes.' },
        ]}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Service',
            name: 'CertTracker for Healthcare',
            description: 'Nursing license, BLS/CPR, ACLS, HIPAA training, and DEA registration tracking for healthcare facilities. Automatic expiry reminders prevent compliance gaps.',
            provider: {
              '@type': 'Organization',
              name: 'CertTracker',
              url: 'https://getcerttracker.com',
            },
            serviceType: 'Certification Tracking Software',
            areaServed: { '@type': 'Country', name: 'United States' },
            url: 'https://getcerttracker.com/healthcare',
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
              { '@type': 'ListItem', position: 2, name: 'Healthcare' },
            ],
          }),
        }}
      />
    </>
  )
}

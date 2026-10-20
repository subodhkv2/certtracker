import type { Metadata } from 'next'
import { IndustryLanding } from '@/components/marketing/industry-landing'

export const metadata: Metadata = {
  title: 'Healthcare Staff Certification Tracking | CertTracker',
  description: 'Track nursing licenses, BLS/CPR, ACLS, HIPAA training, and DEA registration for healthcare staff. Avoid compliance gaps and protect patients. Start free.',
  alternates: {
    canonical: 'https://getcerttracker.com/healthcare',
  },
  openGraph: {
    title: 'Healthcare Staff Certification Tracking | CertTracker',
    description: 'Track nursing licenses, BLS/CPR, ACLS, HIPAA training, and DEA registration for healthcare staff. Avoid compliance gaps.',
    url: 'https://getcerttracker.com/healthcare',
  },
  keywords: ['healthcare certification tracking', 'nursing license tracking', 'HIPAA compliance software', 'BLS CPR tracking', 'medical staff credentialing'],
}

export default function HealthcarePage() {
  return (
    <>
      <IndustryLanding
        industry="Healthcare"
        subpages={[
          { href: '/healthcare/bls-acls-tracking', label: 'BLS & ACLS Tracking', description: 'AHA BLS and ACLS certifications renew on a strict 2-year cycle. Track every clinician’s card with reminders before a surveyor finds a lapse.' },
        ]}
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
        features={[
          { title: 'Automatic Expiration Alerts', description: 'Email and SMS reminders at 90, 60, 30, 7, and 1 day. No more manual calendar tracking for hundreds of credentials.' },
          { title: 'Multi-License Tracking', description: 'Track nurses with licenses in multiple states, each with different renewal dates and CE requirements.' },
          { title: 'Accreditation-Ready Reports', description: 'Generate compliance reports for Joint Commission surveys, CMS audits, and state inspections with one click.' },
          { title: 'Secure Document Storage', description: 'Upload and store copies of licenses, certifications, and training records with encrypted transport and role-based access.' },
          { title: 'Staff Self-Upload Portal', description: 'Staff members upload their own renewed certifications through a secure link. Reduces HR workload dramatically.' },
          { title: 'Healthcare Templates', description: 'Pre-built templates for RN, LPN, CNA, BLS, ACLS, PALS, HIPAA, and more. Your credentialing system is ready in minutes.' },
        ]}
        faqs={[
          { q: 'How often does BLS/CPR certification need to be renewed?', a: 'BLS (Basic Life Support) and CPR certifications from the American Heart Association must be renewed every 2 years. Many healthcare facilities require staff to complete renewal at least 30 days before expiry. CertTracker sends reminders starting 90 days out to give staff ample time.' },
          { q: 'What are the penalties for HIPAA non-compliance?', a: 'HIPAA violations are tiered: Tier 1 (unknowing) carries fines of $100-$50,000 per violation. Tier 4 (willful neglect, not corrected) can cost $50,000 per violation up to $1.5 million per year. Criminal penalties can include up to 10 years imprisonment.' },
          { q: 'Does CertTracker track nursing license renewals?', a: 'Yes. CertTracker tracks RN, LPN, and CNA license renewals, which vary by state (typically every 2 years). The system tracks each nurse\'s specific renewal date and state requirements, including continuing education hour requirements.' },
          { q: 'Can CertTracker handle Joint Commission credentialing requirements?', a: 'Yes. CertTracker tracks all certifications that Joint Commission surveyors review, including clinical licenses, BLS/ACLS/PALS, infection control training, and annual competency assessments. Generate compliance reports instantly during surveys.' },
          { q: 'How does CertTracker protect employee data?', a: 'CertTracker uses HTTPS/TLS in transit, managed cloud encryption at rest, tenant-level row security, and role-based access. CertTracker is designed for workforce certification records and should not be used to store patient health information (PHI).' },
        ]}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: [
              { '@type': 'Question', name: 'How often does BLS/CPR certification need to be renewed?', acceptedAnswer: { '@type': 'Answer', text: 'BLS (Basic Life Support) and CPR certifications from the American Heart Association must be renewed every 2 years. Many healthcare facilities require staff to complete renewal at least 30 days before expiry. CertTracker sends reminders starting 90 days out to give staff ample time.' } },
              { '@type': 'Question', name: 'What are the penalties for HIPAA non-compliance?', acceptedAnswer: { '@type': 'Answer', text: 'HIPAA violations are tiered: Tier 1 (unknowing) carries fines of $100-$50,000 per violation. Tier 4 (willful neglect, not corrected) can cost $50,000 per violation up to $1.5 million per year. Criminal penalties can include up to 10 years imprisonment.' } },
              { '@type': 'Question', name: 'Does CertTracker track nursing license renewals?', acceptedAnswer: { '@type': 'Answer', text: 'Yes. CertTracker tracks RN, LPN, and CNA license renewals, which vary by state (typically every 2 years). The system tracks each nurse\'s specific renewal date and state requirements, including continuing education hour requirements.' } },
              { '@type': 'Question', name: 'Can CertTracker handle Joint Commission credentialing requirements?', acceptedAnswer: { '@type': 'Answer', text: 'Yes. CertTracker tracks all certifications that Joint Commission surveyors review, including clinical licenses, BLS/ACLS/PALS, infection control training, and annual competency assessments. Generate compliance reports instantly during surveys.' } },
              { '@type': 'Question', name: 'How does CertTracker protect employee data?', acceptedAnswer: { '@type': 'Answer', text: 'CertTracker uses HTTPS/TLS in transit, managed cloud encryption at rest, tenant-level row security, and role-based access. CertTracker is designed for workforce certification records and should not be used to store patient health information (PHI).' } },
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
            name: 'CertTracker for Healthcare',
            description: 'Nursing license, BLS/CPR, ACLS, HIPAA training, and DEA registration tracking for healthcare facilities. Automatic expiry reminders prevent compliance gaps.',
            provider: {
              '@type': 'Organization',
              name: 'CertTracker',
              url: 'https://getcerttracker.com',
            },
            serviceType: 'Certification Tracking Software',
            areaServed: 'Worldwide',
            url: 'https://getcerttracker.com/healthcare',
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
              { '@type': 'ListItem', position: 2, name: 'Healthcare', item: 'https://getcerttracker.com/healthcare' },
            ],
          }),
        }}
      />
    </>
  )
}

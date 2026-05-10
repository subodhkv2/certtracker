import type { Metadata } from 'next'
import { IndustryLanding } from '@/components/marketing/industry-landing'

export const metadata: Metadata = {
  title: 'OSHA Certification Tracking for Construction Companies | CertTracker',
  description: 'Track OSHA 10/30-Hour, fall protection, crane operator, and scaffolding certifications. Avoid OSHA fines up to $165,514. Start your free trial.',
  alternates: {
    canonical: 'https://getcerttracker.com/construction',
  },
}

const testimonial = {
  quote: 'Managing certifications for 40 workers across 6 job sites was a nightmare with spreadsheets. CertTracker lets me see who\'s current and who needs renewal in seconds.',
  name: 'Sarah Chen',
  role: 'Safety Director',
  company: 'Pacific Northwest Builders',
}

export default function ConstructionPage() {
  return (
    <>
      <IndustryLanding
        industry="Construction"
        headline="Keep Every Worker OSHA-Compliant Across Every Job Site"
        subheadline="CertTracker tracks OSHA cards, fall protection training, crane certifications, and more — so your crews stay qualified and your company stays fine-free."
        painPoints={[
          { stat: '$165,514', description: 'Maximum OSHA fine per willful violation — the highest penalty in 2025' },
          { stat: '#1 Cited', description: 'Fall protection is the most cited OSHA violation in construction every year' },
          { stat: '$50,000+', description: 'Average cost when a project is shut down for compliance violations' },
        ]}
        certTypes={[
          'OSHA 10-Hour',
          'OSHA 30-Hour',
          'Fall Protection',
          'Crane Operator',
          'Scaffold Competent Person',
          'Confined Space Entry',
          'Excavation & Trenching',
          'Forklift/Powered Industrial Truck',
          'First Aid/CPR',
          'Silica Awareness',
        ]}
        testimonial={testimonial}
        features={[
          { title: 'Automatic Expiration Alerts', description: 'Get notified at 90, 60, 30, and 7 days before any certification expires. Never send an unqualified worker to a job site.' },
          { title: 'Job Site Compliance View', description: 'See certification status for every worker assigned to a project. Ensure 100% compliance before boots hit the ground.' },
          { title: 'Audit-Ready Reports', description: 'Generate OSHA compliance reports instantly. Be prepared for inspections, GC requirements, and project audits.' },
          { title: 'Document Storage', description: 'Store copies of OSHA cards, training certificates, and competent person designations alongside worker profiles.' },
          { title: 'Worker Self-Upload', description: 'Workers upload their own renewed certifications through a simple link — especially useful for subcontractors and union workers.' },
          { title: 'Industry Templates', description: 'Pre-built certification templates for all major construction training types. Set up your tracking in minutes, not hours.' },
        ]}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Service',
            name: 'CertTracker for Construction',
            description: 'OSHA 10/30-Hour, fall protection, crane operator, and scaffolding certification tracking for construction companies. Automatic expiry reminders prevent OSHA fines.',
            provider: {
              '@type': 'Organization',
              name: 'CertTracker',
              url: 'https://getcerttracker.com',
            },
            serviceType: 'Certification Tracking Software',
            areaServed: { '@type': 'Country', name: 'United States' },
            url: 'https://getcerttracker.com/construction',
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
              { '@type': 'ListItem', position: 2, name: 'Construction' },
            ],
          }),
        }}
      />
    </>
  )
}

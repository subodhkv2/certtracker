import type { Metadata } from 'next'
import { IndustryLanding } from '@/components/marketing/industry-landing'

export const metadata: Metadata = {
  title: 'OSHA Certification Tracking for Construction Companies | CertTracker',
  description: 'Track OSHA 10/30-Hour, fall protection, crane operator, and scaffolding certifications. Avoid OSHA fines up to $165,514. Start your free trial.',
  alternates: {
    canonical: 'https://getcerttracker.com/construction',
  },
  openGraph: {
    title: 'OSHA Certification Tracking for Construction Companies | CertTracker',
    description: 'Track OSHA 10/30-Hour, fall protection, crane operator, and scaffolding certifications. Avoid OSHA fines up to $165,514.',
    url: 'https://getcerttracker.com/construction',
  },
  keywords: ['construction certification tracking', 'OSHA compliance software', 'safety certification management', 'OSHA 10 30 hour tracking'],
}

export default function ConstructionPage() {
  return (
    <>
      <IndustryLanding
        industry="Construction"
        subpages={[
          { href: '/construction/osha-10-card-tracking', label: 'OSHA 10 Card Tracking', description: 'Federal OSHA 10 cards never expire — but state laws and GC policies impose renewals anyway. Track every worker’s currency across crews and jobsites.' },
          { href: '/construction/forklift-certification-tracking', label: 'Forklift Certification Tracking', description: 'OSHA 1910.178 operator evaluations and the 3-year refresher clock — tracked per operator, per site, with automatic reminders.' },
        ]}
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
        features={[
          { title: 'Automatic Expiration Alerts', description: 'Get notified at 90, 60, 30, 7, and 1 day before any certification expires. Never send an unqualified worker to a job site.' },
          { title: 'Job Site Compliance View', description: 'See certification status for every worker assigned to a project. Ensure 100% compliance before boots hit the ground.' },
          { title: 'Audit-Ready Reports', description: 'Generate OSHA compliance reports instantly. Be prepared for inspections, GC requirements, and project audits.' },
          { title: 'Document Storage', description: 'Store copies of OSHA cards, training certificates, and competent person designations alongside worker profiles.' },
          { title: 'Worker Self-Upload', description: 'Workers upload their own renewed certifications through a simple link — especially useful for subcontractors and union workers.' },
          { title: 'Industry Templates', description: 'Pre-built certification templates for all major construction training types. Set up your tracking in minutes, not hours.' },
        ]}
        faqs={[
          { q: 'How long is an OSHA 10-Hour card valid?', a: 'OSHA 10-Hour cards do not officially expire at the federal level, but many employers, general contractors, and state regulations require renewal every 5 years. Some states like New York require a valid card issued within the last 5 years for construction site access. CertTracker tracks your chosen renewal period and sends reminders accordingly.' },
          { q: 'What is the maximum OSHA fine for willful violations?', a: 'As of 2025, the maximum penalty for a willful OSHA violation is $165,514 per instance. Repeat violations carry the same maximum. Even serious violations can cost up to $16,131 each. These amounts are adjusted annually for inflation.' },
          { q: 'Does CertTracker track fall protection certifications?', a: 'Yes. CertTracker tracks fall protection training, competent person certifications, and equipment inspection records. Fall protection is the #1 most-cited OSHA violation in construction, making it critical to keep current.' },
          { q: 'Can subcontractors upload their own certifications?', a: 'Yes. CertTracker\'s self-upload portal lets you send a secure link to any worker — including subcontractors and union workers. They upload photos or scans of their certifications from their phone without creating an account.' },
          { q: 'How does CertTracker help during OSHA inspections?', a: 'CertTracker generates compliance reports in seconds showing every worker\'s certification status. During a surprise OSHA inspection, you can pull up proof of training for your entire crew immediately instead of searching through filing cabinets.' },
        ]}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: [
              { '@type': 'Question', name: 'How long is an OSHA 10-Hour card valid?', acceptedAnswer: { '@type': 'Answer', text: 'OSHA 10-Hour cards do not officially expire at the federal level, but many employers, general contractors, and state regulations require renewal every 5 years. Some states like New York require a valid card issued within the last 5 years for construction site access. CertTracker tracks your chosen renewal period and sends reminders accordingly.' } },
              { '@type': 'Question', name: 'What is the maximum OSHA fine for willful violations?', acceptedAnswer: { '@type': 'Answer', text: 'As of 2025, the maximum penalty for a willful OSHA violation is $165,514 per instance. Repeat violations carry the same maximum. Even serious violations can cost up to $16,131 each. These amounts are adjusted annually for inflation.' } },
              { '@type': 'Question', name: 'Does CertTracker track fall protection certifications?', acceptedAnswer: { '@type': 'Answer', text: 'Yes. CertTracker tracks fall protection training, competent person certifications, and equipment inspection records. Fall protection is the #1 most-cited OSHA violation in construction, making it critical to keep current.' } },
              { '@type': 'Question', name: 'Can subcontractors upload their own certifications?', acceptedAnswer: { '@type': 'Answer', text: 'CertTracker\'s self-upload portal lets you send a secure link to any worker — including subcontractors and union workers. They upload photos or scans of their certifications from their phone without creating an account.' } },
              { '@type': 'Question', name: 'How does CertTracker help during OSHA inspections?', acceptedAnswer: { '@type': 'Answer', text: 'CertTracker generates compliance reports in seconds showing every worker\'s certification status. During a surprise OSHA inspection, you can pull up proof of training for your entire crew immediately instead of searching through filing cabinets.' } },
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
            name: 'CertTracker for Construction',
            description: 'OSHA 10/30-Hour, fall protection, crane operator, and scaffolding certification tracking for construction companies. Automatic expiry reminders prevent OSHA fines.',
            provider: {
              '@type': 'Organization',
              name: 'CertTracker',
              url: 'https://getcerttracker.com',
            },
            serviceType: 'Certification Tracking Software',
            areaServed: 'Worldwide',
            url: 'https://getcerttracker.com/construction',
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
              { '@type': 'ListItem', position: 2, name: 'Construction', item: 'https://getcerttracker.com/construction' },
            ],
          }),
        }}
      />
    </>
  )
}

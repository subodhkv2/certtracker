import type { Metadata } from 'next'
import { IndustryLanding } from '@/components/marketing/industry-landing'

export const metadata: Metadata = {
  title: 'Food Handler & ServSafe Certification Tracking for Restaurants | CertTracker',
  description: 'Track food handler permits, ServSafe certifications, allergen training, and alcohol service certifications for your restaurant staff. Avoid health violations. Start free.',
  alternates: {
    canonical: 'https://getcerttracker.com/food-service',
  },
  openGraph: {
    title: 'Food Handler & ServSafe Certification Tracking | CertTracker',
    description: 'Track food handler permits, ServSafe certifications, allergen training, and alcohol service certifications. Avoid health violations.',
    url: 'https://getcerttracker.com/food-service',
  },
  keywords: ['food handler certification tracking', 'ServSafe tracking', 'food safety compliance', 'restaurant compliance software'],
}

export default function FoodServicePage() {
  return (
    <>
      <IndustryLanding
        industry="Food Service"
        headline="Keep Every Employee Food-Safety Certified — Before the Inspector Arrives"
        subheadline="CertTracker tracks food handler permits, ServSafe certifications, allergen training, and alcohol certifications — so you ace every health inspection."
        painPoints={[
          { stat: '$10,000+', description: 'Maximum fine per critical health code violation in most jurisdictions' },
          { stat: '75% Turnover', description: 'Average annual restaurant turnover means constant certification churn' },
          { stat: 'Closure Risk', description: 'Repeated violations can result in temporary or permanent shutdown' },
        ]}
        certTypes={[
          'Food Handler Permit',
          'ServSafe Food Protection Manager',
          'ServSafe Alcohol',
          'Allergen Awareness Training',
          'Food Safety Manager',
          'TIPS Certification',
          'CPR/First Aid',
          'Health Department Permit',
        ]}
        features={[
          { title: 'Automatic Expiration Alerts', description: 'Email and SMS reminders at 90, 60, 30, 7, and 1 day before any certification expires. Never get caught in an inspection.' },
          { title: 'New Hire Onboarding', description: 'Track the 30-day window for new hires to obtain food handler permits. Know exactly who still needs certification.' },
          { title: 'Inspection-Ready Reports', description: 'Pull up a complete certification report for your entire staff in seconds. Be ready for any health department visit.' },
          { title: 'Document Storage', description: 'Store copies of food handler cards, ServSafe certificates, and training records. Everything in one place.' },
          { title: 'Employee Self-Upload', description: 'Staff upload their own renewed certifications through a simple link — perfect for high-turnover environments.' },
          { title: 'Industry Templates', description: 'Pre-built templates for food handler, ServSafe, allergen, alcohol, and other food service certifications. Set up in minutes.' },
        ]}
        faqs={[
          { q: 'How often do food handler permits need to be renewed?', a: 'Food handler permit renewal requirements vary by state and county. Most jurisdictions require renewal every 2-3 years. Some states like California require renewal every 3 years, while Texas requires every 2 years. CertTracker tracks each employee\'s specific renewal date based on their permit type and jurisdiction.' },
          { q: 'What happens if an employee works with an expired food handler card?', a: 'Consequences vary by jurisdiction but can include fines from $100 to $1,000+ per violation, health inspection deductions, required closure until compliance is achieved, and in severe cases, loss of your food service license. Repeat violations carry escalating penalties.' },
          { q: 'Does CertTracker track ServSafe Manager certifications?', a: 'Yes. CertTracker tracks ServSafe Food Protection Manager certifications, which are valid for 5 years from the exam date. Most jurisdictions require at least one ServSafe-certified manager on premises during all operating hours.' },
          { q: 'Can I track certifications across multiple restaurant locations?', a: 'Yes. CertTracker\'s Business plan supports multi-location tracking. You can filter certifications, reports, and alerts by location — critical for restaurant groups, franchisees, and catering companies operating across multiple sites.' },
          { q: 'How does CertTracker help with health inspections?', a: 'CertTracker generates a compliance report showing every employee\'s food handler certification status in seconds. During a surprise health inspection, you can immediately prove all staff are currently certified instead of searching through paper files.' },
        ]}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: [
              { '@type': 'Question', name: 'How often do food handler permits need to be renewed?', acceptedAnswer: { '@type': 'Answer', text: 'Food handler permit renewal requirements vary by state and county. Most jurisdictions require renewal every 2-3 years. Some states like California require renewal every 3 years, while Texas requires every 2 years. CertTracker tracks each employee\'s specific renewal date based on their permit type and jurisdiction.' } },
              { '@type': 'Question', name: 'What happens if an employee works with an expired food handler card?', acceptedAnswer: { '@type': 'Answer', text: 'Consequences vary by jurisdiction but can include fines from $100 to $1,000+ per violation, health inspection deductions, required closure until compliance is achieved, and in severe cases, loss of your food service license. Repeat violations carry escalating penalties.' } },
              { '@type': 'Question', name: 'Does CertTracker track ServSafe Manager certifications?', acceptedAnswer: { '@type': 'Answer', text: 'Yes. CertTracker tracks ServSafe Food Protection Manager certifications, which are valid for 5 years from the exam date. Most jurisdictions require at least one ServSafe-certified manager on premises during all operating hours.' } },
              { '@type': 'Question', name: 'Can I track certifications across multiple restaurant locations?', acceptedAnswer: { '@type': 'Answer', text: 'Yes. CertTracker\'s Business plan supports multi-location tracking. You can filter certifications, reports, and alerts by location — critical for restaurant groups, franchisees, and catering companies operating across multiple sites.' } },
              { '@type': 'Question', name: 'How does CertTracker help with health inspections?', acceptedAnswer: { '@type': 'Answer', text: 'CertTracker generates a compliance report showing every employee\'s food handler certification status in seconds. During a surprise health inspection, you can immediately prove all staff are currently certified instead of searching through paper files.' } },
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
            name: 'CertTracker for Food Service',
            description: 'Food handler permit, ServSafe, allergen training, and alcohol service certification tracking for restaurants. Automatic expiry reminders prevent health code violations.',
            provider: {
              '@type': 'Organization',
              name: 'CertTracker',
              url: 'https://getcerttracker.com',
            },
            serviceType: 'Certification Tracking Software',
            areaServed: 'Worldwide',
            url: 'https://getcerttracker.com/food-service',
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
              { '@type': 'ListItem', position: 2, name: 'Food Service', item: 'https://getcerttracker.com/food-service' },
            ],
          }),
        }}
      />
    </>
  )
}

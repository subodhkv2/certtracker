import type { Metadata } from 'next'
import { IndustryLanding } from '@/components/marketing/industry-landing'

export const metadata: Metadata = {
  title: 'Food Handler & ServSafe Certification Tracking for Restaurants | CertTracker',
  description: 'Track food handler permits, ServSafe certifications, allergen training, and alcohol service certifications for your restaurant staff. Avoid health violations. Start free.',
  alternates: {
    canonical: 'https://getcerttracker.com/food-service',
  },
}

const testimonial = {
  quote: 'With 30 employees and 75% annual turnover, we were constantly scrambling to check who had valid food handler permits. CertTracker sends reminders automatically — we haven\'t had a certification gap since.',
  name: 'David Park',
  role: 'General Manager',
  company: 'Urban Kitchen Group',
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
        testimonial={testimonial}
        features={[
          { title: 'Automatic Expiration Alerts', description: 'Email and SMS reminders at 90, 60, 30, and 7 days before any certification expires. Never get caught in an inspection.' },
          { title: 'New Hire Onboarding', description: 'Track the 30-day window for new hires to obtain food handler permits. Know exactly who still needs certification.' },
          { title: 'Inspection-Ready Reports', description: 'Pull up a complete certification report for your entire staff in seconds. Be ready for any health department visit.' },
          { title: 'Document Storage', description: 'Store copies of food handler cards, ServSafe certificates, and training records. Everything in one place.' },
          { title: 'Employee Self-Upload', description: 'Staff upload their own renewed certifications through a simple link — perfect for high-turnover environments.' },
          { title: 'Industry Templates', description: 'Pre-built templates for food handler, ServSafe, allergen, alcohol, and other food service certifications. Set up in minutes.' },
        ]}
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
            areaServed: { '@type': 'Country', name: 'United States' },
            url: 'https://getcerttracker.com/food-service',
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
              { '@type': 'ListItem', position: 2, name: 'Food Service' },
            ],
          }),
        }}
      />
    </>
  )
}

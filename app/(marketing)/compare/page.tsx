import type { Metadata } from 'next'
import Link from 'next/link'
import { Navbar } from '@/components/marketing/navbar'
import { Footer } from '@/components/marketing/footer'
import { Button } from '@/components/ui/button'
import { ArrowRight } from 'lucide-react'

export const metadata: Metadata = {
  title: 'CertTracker vs Alternatives | Certification Tracking Comparison',
  description:
    'Compare CertTracker to spreadsheets, manual tracking, and paper records. See why companies worldwide switch to automated certification tracking for compliance management.',
  alternates: {
    canonical: 'https://getcerttracker.com/compare',
  },
  openGraph: {
    title: 'CertTracker vs Alternatives | Certification Tracking Comparison',
    description: 'Compare CertTracker to spreadsheets, manual tracking, and paper records. See why companies switch to automated certification tracking.',
    url: 'https://getcerttracker.com/compare',
  },
  keywords: ['certification tracking comparison', 'CertTracker alternatives', 'compliance software comparison'],
}

const comparisons = [
  {
    slug: 'spreadsheets',
    title: 'CertTracker vs Spreadsheets',
    description:
      'Spreadsheets break when your team grows. See how CertTracker eliminates version conflicts, missed reminders, and manual data entry with purpose-built certification tracking.',
  },
  {
    slug: 'manual-tracking',
    title: 'CertTracker vs Manual Tracking',
    description: 'Calendar reminders, sticky notes, and email chains leave gaps. Compare manual tracking methods to automated alerts, centralized dashboard, and audit-ready reports.',
  },
  {
    slug: 'paper-records',
    title: 'CertTracker vs Paper Records',
    description: 'Filing cabinets cannot send reminders or survive a flood. See how CertTracker replaces paper-based certification records with secure, searchable, always-accessible digital tracking.',
  },
  {
    slug: 'compliance-software',
    title: 'CertTracker vs Enterprise Compliance Software',
    description:
      'Enterprise platforms charge $5,000+/month and take months to implement. See why CertTracker delivers purpose-built certification tracking at a fraction of the cost.',
  },
  {
    slug: 'hr-software',
    title: 'CertTracker vs HR Software',
    description:
      'BambooHR, Gusto, and ADP track payroll — not certifications. See why regulated businesses use CertTracker alongside their HR platform for compliance-grade certification tracking.',
  },
]

export default function ComparePage() {
  return (
    <>
      <Navbar />

      <section className="bg-white dark:bg-slate-900 py-16 md:py-24">
        <div className="max-w-4xl mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white text-center mb-4">
            CertTracker vs the Alternatives
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300 text-center max-w-2xl mx-auto mb-16">
            Still tracking certifications with spreadsheets, sticky notes, or
            filing cabinets? See exactly how CertTracker compares to the methods
            you&apos;re using today.
          </p>

          <div className="grid gap-8">
            {comparisons.map((comparison) => (
              <Link
                key={comparison.slug}
                href={`/compare/${comparison.slug}`}
                className="block border border-gray-200 dark:border-white/10 rounded-lg p-8 hover:border-blue-300 dark:hover:border-blue-500/50 hover:shadow-md transition-all group"
              >
                <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-3 group-hover:text-blue-600 transition-colors">
                  {comparison.title}
                </h2>
                <p className="text-gray-600 dark:text-gray-300 mb-4">{comparison.description}</p>
                <span className="inline-flex items-center text-blue-600 font-medium">
                  Read comparison
                  <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-blue-600">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Ready to Upgrade Your Certification Tracking?
          </h2>
          <p className="text-blue-100 text-lg mb-8">
            Stop tracking certifications in spreadsheets and paper binders.
            Switch to CertTracker — set up in under 15 minutes.
          </p>
          <Link href="/signup">
            <Button
              size="lg"
              variant="secondary"
              className="text-lg px-8 py-6"
            >
              Start Your Free 14-Day Trial
            </Button>
          </Link>
          <p className="mt-3 text-blue-200 text-sm">
            No credit card required. Cancel anytime.
          </p>
        </div>
      </section>

      <Footer />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
              {
                '@type': 'ListItem',
                position: 1,
                name: 'Home',
                item: 'https://getcerttracker.com',
              },
              {
                '@type': 'ListItem',
                position: 2,
                name: 'Compare',
              },
            ],
          }),
        }}
      />
    </>
  )
}

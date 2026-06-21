import type { Metadata } from 'next'
import Link from 'next/link'
import { Navbar } from '@/components/marketing/navbar'
import { Footer } from '@/components/marketing/footer'
import { Calculator, CalendarClock, ArrowRight } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Free Compliance Tools | CertTracker',
  description: 'Free tools for regulated businesses worldwide: compliance cost calculator, certification expiry date checker. Understand your risk and stay compliant.',
  alternates: { canonical: 'https://getcerttracker.com/tools' },
  openGraph: {
    title: 'Free Compliance Tools | CertTracker',
    description: 'Free tools for regulated businesses: compliance cost calculator and certification expiry date checker.',
    url: 'https://getcerttracker.com/tools',
  },
  keywords: ['free compliance tools', 'certification expiry checker', 'compliance cost calculator'],
}

const tools = [
  {
    name: 'Compliance Cost Calculator',
    description: 'Estimate your annual financial risk from non-compliance based on your industry, team size, and current tracking method.',
    href: '/tools/compliance-calculator',
    icon: Calculator,
    color: 'bg-blue-50 dark:bg-blue-500/10 text-blue-600',
  },
  {
    name: 'Certification Expiry Checker',
    description: 'Enter a certification type and issue date to find out when it expires and when to start the renewal process.',
    href: '/tools/expiry-checker',
    icon: CalendarClock,
    color: 'bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600',
  },
]

export default function ToolsPage() {
  return (
    <>
      <Navbar />
      <main className="py-16 bg-white dark:bg-slate-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-gray-900 dark:text-white">Free Compliance Tools</h1>
            <p className="mt-4 text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              Understand your compliance risk and certification timelines with our free tools.
              No signup required.
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {tools.map((tool) => (
              <Link
                key={tool.href}
                href={tool.href}
                className="group bg-white dark:bg-slate-900 border border-gray-200 dark:border-white/10 rounded-xl p-6 hover:shadow-lg hover:border-blue-200 dark:hover:border-blue-500/50 transition-all"
              >
                <div className={`inline-flex p-3 rounded-lg ${tool.color} mb-4`}>
                  <tool.icon className="h-6 w-6" />
                </div>
                <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-2 group-hover:text-blue-600 transition-colors">
                  {tool.name}
                </h2>
                <p className="text-gray-600 dark:text-gray-300 text-sm mb-4">{tool.description}</p>
                <span className="inline-flex items-center text-sm font-medium text-blue-600">
                  Try it free <ArrowRight className="ml-1 h-4 w-4" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </main>
      <Footer />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'CollectionPage',
            name: 'Free Compliance Tools',
            description: 'Free tools for regulated businesses to assess compliance risk and track certification expiry dates.',
            url: 'https://getcerttracker.com/tools',
          }),
        }}
      />
    </>
  )
}

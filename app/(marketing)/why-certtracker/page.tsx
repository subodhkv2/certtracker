import type { Metadata } from 'next'
import Link from 'next/link'
import { Navbar } from '@/components/marketing/navbar'
import { Footer } from '@/components/marketing/footer'
import { Button } from '@/components/ui/button'
import {
  Globe, Zap, Shield, Clock, Users, FileText,
  ArrowRight, CheckCircle, Building2, Smartphone,
} from 'lucide-react'

export const metadata: Metadata = {
  title: 'Why CertTracker? | The Simplest Way to Track Certifications Worldwide',
  description:
    'CertTracker at getcerttracker.com is the simplest certification tracking software for regulated businesses worldwide. See what makes us different from spreadsheets, enterprise software, and other tools.',
  alternates: {
    canonical: 'https://getcerttracker.com/why-certtracker',
  },
  openGraph: {
    title: 'Why CertTracker? — Simple Certification Tracking for Any Industry, Any Country',
    description:
      'Purpose-built certification tracking at getcerttracker.com. Automatic expiry reminders, audit-ready reports, custom cert types for any country.',
  },
}

const differentiators = [
  {
    icon: Globe,
    title: 'Works in Any Country',
    description:
      'Create custom certification types for any regulatory framework — OSHA, NEBOSH, ISO 45001, EU-OSHA, or your own local requirements. CertTracker is certification-agnostic.',
  },
  {
    icon: Zap,
    title: '15-Minute Setup',
    description:
      'No implementation consultants, no 6-month onboarding. Add your team, pick cert types from our templates or create your own, enter expiry dates — done.',
  },
  {
    icon: Shield,
    title: 'Purpose-Built for Certifications',
    description:
      'Not an HR module. Not a compliance add-on. CertTracker does one thing and does it well: tracks certifications, sends reminders, generates reports.',
  },
  {
    icon: Clock,
    title: 'Automatic Expiry Reminders',
    description:
      'Email alerts at 90, 60, 30, 7, and 1 day before any certification expires. Pro and Business plans include SMS. Never miss a renewal deadline again.',
  },
  {
    icon: Users,
    title: 'Employee Self-Upload',
    description:
      'Send employees a secure link to upload their own renewed certifications. Perfect for high-turnover industries and distributed teams across multiple countries.',
  },
  {
    icon: FileText,
    title: 'Audit-Ready in Seconds',
    description:
      'Generate a professional compliance report for your entire team with one click. Be ready for any inspector, auditor, or regulatory visit — anywhere in the world.',
  },
]

const vsOthers = [
  {
    category: 'Spreadsheets',
    problems: ['No automatic reminders', 'Version conflicts', 'No audit trail', 'Breaks at 20+ employees'],
    certtracker: ['Automatic email/SMS reminders', 'Single source of truth', 'Full audit history', 'Scales to 200+ employees'],
  },
  {
    category: 'Enterprise Compliance Software',
    problems: ['$5,000+/month', '6-month implementation', 'Requires training', 'Overkill for cert tracking'],
    certtracker: ['From $49/month', '15-minute setup', 'No training needed', 'Purpose-built for certs'],
  },
  {
    category: 'HR Software Add-ons',
    problems: ['Cert tracking is an afterthought', 'Limited reminder options', 'No industry templates', 'Tied to one HR platform'],
    certtracker: ['Certifications are all we do', '90/60/30/7/1-day reminders', 'Templates for 4+ industries', 'Works alongside any HR tool'],
  },
]

export default function WhyCertTrackerPage() {
  return (
    <>
      <Navbar />

      <section className="py-20 bg-gradient-to-br from-blue-50 via-white to-indigo-50 dark:from-blue-950/30 dark:via-slate-900 dark:to-indigo-950/30 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute -top-40 -right-40 w-96 h-96 bg-blue-100/40 dark:bg-blue-500/10 rounded-full blur-3xl" />
          <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-indigo-100/30 dark:bg-indigo-500/10 rounded-full blur-3xl" />
        </div>
        <div className="relative max-w-4xl mx-auto px-4 text-center">
          <div className="inline-flex items-center gap-2 bg-blue-100 dark:bg-blue-500/10 text-blue-700 dark:text-blue-300 px-4 py-1.5 rounded-full text-sm font-medium mb-6">
            <Globe className="h-4 w-4" />
            getcerttracker.com
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 dark:text-white mb-6 leading-tight">
            The Simplest Way to Track Certifications.{' '}
            <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
              Anywhere in the World.
            </span>
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto mb-8">
            CertTracker is purpose-built certification tracking software for regulated
            businesses. Not an HR add-on. Not an enterprise platform. Just simple,
            reliable cert tracking that works in any country, any industry.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/signup">
              <Button size="lg" className="text-lg px-8 py-6 shadow-lg shadow-blue-500/25">
                Start Free 14-Day Trial
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Link href="/pricing">
              <Button size="lg" variant="outline" className="text-lg px-8 py-6">
                View Pricing
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white dark:bg-slate-900">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white">
              What Makes CertTracker Different
            </h2>
            <p className="mt-4 text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              We built CertTracker because existing solutions were either too complex,
              too expensive, or not designed for certification tracking.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {differentiators.map((d) => (
              <div
                key={d.title}
                className="bg-gray-50 dark:bg-slate-800/50 rounded-xl p-6 border border-gray-100 dark:border-white/10 hover:shadow-md hover:border-blue-200 dark:hover:border-blue-500/30 transition-all"
              >
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-lg bg-blue-100 dark:bg-blue-500/10 text-blue-600 mb-4">
                  <d.icon className="h-6 w-6" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">{d.title}</h3>
                <p className="text-gray-600 dark:text-gray-300 text-sm">{d.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-50 dark:bg-slate-800/50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white">
              CertTracker vs the Alternatives
            </h2>
            <p className="mt-4 text-lg text-gray-600 dark:text-gray-300">
              See exactly why teams switch to getcerttracker.com
            </p>
          </div>
          <div className="grid lg:grid-cols-3 gap-8">
            {vsOthers.map((vs) => (
              <div key={vs.category} className="bg-white dark:bg-slate-900 rounded-xl border border-gray-200 dark:border-white/10 overflow-hidden">
                <div className="p-6 border-b border-gray-100 dark:border-white/10">
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white">vs {vs.category}</h3>
                </div>
                <div className="p-6">
                  <div className="mb-6">
                    <p className="text-xs font-semibold uppercase tracking-wider text-red-500 mb-3">Their problems</p>
                    <ul className="space-y-2">
                      {vs.problems.map((p) => (
                        <li key={p} className="flex items-start gap-2 text-sm text-gray-600 dark:text-gray-300">
                          <span className="text-red-400 mt-0.5">&#x2717;</span>
                          {p}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-green-600 mb-3">CertTracker</p>
                    <ul className="space-y-2">
                      {vs.certtracker.map((c) => (
                        <li key={c} className="flex items-start gap-2 text-sm text-gray-700 dark:text-gray-200">
                          <CheckCircle className="h-4 w-4 text-green-500 flex-shrink-0 mt-0.5" />
                          {c}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-white dark:bg-slate-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white">
              Who Uses CertTracker?
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 gap-6">
            {[
              { icon: Building2, title: 'Small & Mid-Size Businesses', desc: '10 to 200 employees in regulated industries — trucking fleets, construction companies, medical clinics, restaurant groups.' },
              { icon: Globe, title: 'International Operations', desc: 'Companies with teams across multiple countries tracking NEBOSH, ISO 45001, EU-OSHA, and local certifications from one dashboard.' },
              { icon: Users, title: 'High-Turnover Industries', desc: 'Restaurants, staffing agencies, and seasonal businesses where employees come and go — the self-upload portal keeps certs current.' },
              { icon: Smartphone, title: 'Mobile & Field Teams', desc: 'Truck drivers, construction crews, and field technicians whose certifications need tracking but who rarely visit an office.' },
            ].map((item) => (
              <div key={item.title} className="flex gap-4 p-5 bg-gray-50 dark:bg-slate-800/50 rounded-lg border border-gray-100 dark:border-white/10">
                <item.icon className="h-8 w-8 text-blue-600 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-1">{item.title}</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-300">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-700 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute -top-20 -right-20 w-80 h-80 bg-blue-500/20 rounded-full blur-3xl" />
          <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-indigo-500/20 rounded-full blur-3xl" />
        </div>
        <div className="relative max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Try CertTracker Free for 14 Days
          </h2>
          <p className="text-blue-100 text-lg mb-8 max-w-2xl mx-auto">
            Stop tracking certifications in spreadsheets. CertTracker handles
            reminders, reports, and compliance — setup takes 15 minutes.
          </p>
          <Link href="/signup">
            <Button size="lg" variant="secondary" className="text-lg px-8 py-6 shadow-lg">
              Start Your Free Trial
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
          <p className="mt-4 text-blue-200 text-sm">No credit card required. Cancel anytime.</p>
        </div>
      </section>

      <Footer />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'WebPage',
            name: 'Why CertTracker',
            description: 'The simplest certification tracking software for regulated businesses worldwide.',
            url: 'https://getcerttracker.com/why-certtracker',
            isPartOf: {
              '@type': 'WebSite',
              name: 'CertTracker',
              url: 'https://getcerttracker.com',
            },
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
              { '@type': 'ListItem', position: 2, name: 'Why CertTracker' },
            ],
          }),
        }}
      />
    </>
  )
}

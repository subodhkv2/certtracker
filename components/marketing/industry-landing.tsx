import Link from 'next/link'
import { Navbar } from '@/components/marketing/navbar'
import { Footer } from '@/components/marketing/footer'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'
import {
  CheckCircle, AlertTriangle, Shield, ArrowRight,
  Bell, FileText, Upload, Clock,
} from 'lucide-react'
import { IndustryFAQ } from './industry-faq'

export interface IndustryFAQItem {
  q: string
  a: string
}

interface PainPoint {
  stat: string
  description: string
}

interface Feature {
  title: string
  description: string
}

interface IndustryLandingProps {
  industry: string
  headline: string
  subheadline: string
  painPoints: PainPoint[]
  certTypes: string[]
  testimonial?: { quote: string; name: string; role: string; company: string }
  features: Feature[]
  faqs?: IndustryFAQItem[]
}

const highlights = [
  { icon: Bell, title: '90-Day Advance Alerts', description: 'Get reminders at 90, 60, 30, and 7 days before expiry via email and SMS' },
  { icon: FileText, title: 'One-Click Reports', description: 'Generate audit-ready compliance reports instantly when inspectors arrive' },
  { icon: Upload, title: 'Document Storage', description: 'Upload and access certification documents anytime — photos, PDFs, or scans' },
  { icon: Clock, title: '15-Minute Setup', description: 'Add your team and start tracking in minutes — no training required' },
]

export function IndustryLanding({
  industry,
  headline,
  subheadline,
  painPoints,
  certTypes,
  features,
  faqs,
}: IndustryLandingProps) {
  return (
    <>
      <Navbar />

      {/* Hero */}
      <section className="py-20 bg-gradient-to-b from-blue-50 to-white relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute -top-40 -right-40 w-96 h-96 bg-blue-100/30 rounded-full blur-3xl" />
          <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-indigo-100/20 rounded-full blur-3xl" />
        </div>
        <div className="relative max-w-4xl mx-auto px-4 text-center">
          <Badge className="bg-blue-100 text-blue-800 mb-4 text-sm px-3 py-1">{industry}</Badge>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 mb-6 leading-tight">
            {headline}
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto leading-relaxed">
            {subheadline}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/signup">
              <Button size="lg" className="text-lg px-8 py-6 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 shadow-lg shadow-blue-500/20">
                Start Free Trial
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Link href="/pricing">
              <Button size="lg" variant="outline" className="text-lg px-8 py-6">View Pricing</Button>
            </Link>
          </div>
          <p className="mt-4 text-sm text-gray-500">No credit card required. Cancel anytime.</p>
        </div>
      </section>

      {/* Pain points */}
      <section className="py-16 bg-white">
        <div className="max-w-5xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">
            The Cost of Non-Compliance
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {painPoints.map((point, i) => (
              <Card key={i} className="border-red-100 bg-gradient-to-br from-red-50 to-white overflow-hidden">
                <div className="h-1 bg-gradient-to-r from-red-400 to-red-600" />
                <CardContent className="p-6 text-center">
                  <AlertTriangle className="h-8 w-8 text-red-500 mx-auto mb-3" />
                  <p className="text-3xl font-extrabold text-red-600 mb-2">{point.stat}</p>
                  <p className="text-sm text-gray-700 leading-relaxed">{point.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Cert types */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-5xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-4">
            Certifications We Track for {industry}
          </h2>
          <p className="text-gray-600 text-center mb-8">
            Pre-built templates — or create custom cert types for your requirements.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            {certTypes.map((cert) => (
              <Badge key={cert} className="bg-white border border-gray-200 text-gray-800 px-4 py-2 text-sm hover:border-blue-200 hover:bg-blue-50 transition-colors">
                <Shield className="h-4 w-4 mr-1.5 text-blue-500" />
                {cert}
              </Badge>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 bg-white">
        <div className="max-w-5xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">
            How CertTracker Helps {industry} Companies
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            {features.map((feature, i) => (
              <div key={i} className="flex gap-4 p-4 rounded-xl hover:bg-gray-50 transition-colors">
                <div className="h-8 w-8 rounded-lg bg-emerald-50 flex items-center justify-center shrink-0 mt-0.5">
                  <CheckCircle className="h-4 w-4 text-emerald-600" />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 mb-1">{feature.title}</h3>
                  <p className="text-sm text-gray-600 leading-relaxed">{feature.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Value highlights (replaces fake testimonial) */}
      <section className="py-16 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-5xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900">
              Why {industry} Teams Choose CertTracker
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {highlights.map((h) => {
              const Icon = h.icon
              return (
                <div key={h.title} className="bg-white rounded-xl border border-gray-100 p-5 shadow-sm hover:shadow-md transition-shadow text-center">
                  <div className="h-12 w-12 rounded-xl bg-blue-50 flex items-center justify-center mx-auto mb-4">
                    <Icon className="h-6 w-6 text-blue-600" />
                  </div>
                  <h3 className="font-bold text-gray-900 text-sm mb-1.5">{h.title}</h3>
                  <p className="text-xs text-gray-500 leading-relaxed">{h.description}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* FAQ */}
      {faqs && faqs.length > 0 && (
        <>
          <section className="py-16 bg-white">
            <div className="max-w-3xl mx-auto px-4">
              <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
                {industry} Compliance FAQ
              </h2>
              <IndustryFAQ faqs={faqs} />
            </div>
          </section>
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify({
                '@context': 'https://schema.org',
                '@type': 'FAQPage',
                mainEntity: faqs.map(faq => ({
                  '@type': 'Question',
                  name: faq.q,
                  acceptedAnswer: { '@type': 'Answer', text: faq.a },
                })),
              }),
            }}
          />
        </>
      )}

      {/* CTA */}
      <section className="py-20 bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-800 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute -top-20 -right-20 w-80 h-80 bg-blue-500/20 rounded-full blur-3xl" />
          <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-indigo-500/20 rounded-full blur-3xl" />
        </div>
        <div className="relative max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Ready to Simplify {industry} Compliance?
          </h2>
          <p className="text-blue-100 text-lg mb-8 max-w-2xl mx-auto">
            Stop tracking certifications in spreadsheets. CertTracker handles
            reminders, reports, and compliance automatically.
          </p>
          <Link href="/signup">
            <Button size="lg" variant="secondary" className="text-lg px-8 py-6 shadow-lg hover:shadow-xl transition-shadow">
              Start Your Free Trial
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
          <p className="mt-3 text-blue-200 text-sm">No credit card required. 30-day money-back guarantee.</p>
        </div>
      </section>

      <Footer />
    </>
  )
}

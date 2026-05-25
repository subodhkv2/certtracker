import Link from 'next/link'
import { Navbar } from '@/components/marketing/navbar'
import { Footer } from '@/components/marketing/footer'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'
import { CheckCircle, AlertTriangle, Shield, Star, Plus, Minus } from 'lucide-react'
import { IndustryFAQ } from './industry-faq'

export interface IndustryFAQItem {
  q: string
  a: string
}

interface PainPoint {
  stat: string
  description: string
}

interface Testimonial {
  quote: string
  name: string
  role: string
  company: string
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
  testimonial: Testimonial
  features: Feature[]
  faqs?: IndustryFAQItem[]
}

export function IndustryLanding({
  industry,
  headline,
  subheadline,
  painPoints,
  certTypes,
  testimonial,
  features,
  faqs,
}: IndustryLandingProps) {
  return (
    <>
      <Navbar />

      <section className="py-20 bg-gradient-to-b from-blue-50 to-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <Badge className="bg-blue-100 text-blue-800 mb-4">{industry}</Badge>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 mb-6 leading-tight">
            {headline}
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            {subheadline}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/signup">
              <Button size="lg" className="text-lg px-8 py-6">Start Free 14-Day Trial</Button>
            </Link>
            <Link href="/pricing">
              <Button size="lg" variant="outline" className="text-lg px-8 py-6">View Pricing</Button>
            </Link>
          </div>
          <p className="mt-4 text-sm text-gray-500">No credit card required. Cancel anytime.</p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-5xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">
            The Cost of Non-Compliance
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {painPoints.map((point, i) => (
              <Card key={i} className="border-red-200 bg-red-50">
                <CardContent className="p-6 text-center">
                  <AlertTriangle className="h-8 w-8 text-red-500 mx-auto mb-3" />
                  <p className="text-3xl font-extrabold text-red-600 mb-2">{point.stat}</p>
                  <p className="text-gray-700">{point.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="max-w-5xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-4">
            Certifications We Track for {industry}
          </h2>
          <p className="text-gray-600 text-center mb-8">
            Pre-built templates — or create custom cert types for your country&apos;s requirements.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            {certTypes.map((cert) => (
              <Badge key={cert} className="bg-white border border-gray-200 text-gray-800 px-4 py-2 text-sm">
                <Shield className="h-4 w-4 mr-1.5 text-blue-500" />
                {cert}
              </Badge>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-5xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">
            How CertTracker Helps {industry} Companies
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            {features.map((feature, i) => (
              <div key={i} className="flex gap-4">
                <CheckCircle className="h-6 w-6 text-green-500 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">{feature.title}</h3>
                  <p className="text-gray-600">{feature.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <div className="flex justify-center gap-1 mb-4">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="h-5 w-5 text-yellow-400 fill-yellow-400" />
            ))}
          </div>
          <blockquote className="text-xl text-gray-700 italic mb-6">
            &ldquo;{testimonial.quote}&rdquo;
          </blockquote>
          <p className="font-semibold text-gray-900">{testimonial.name}</p>
          <p className="text-gray-500">{testimonial.role}, {testimonial.company}</p>
        </div>
      </section>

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

      <section className="py-16 bg-blue-600">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Ready to Simplify {industry} Compliance?
          </h2>
          <p className="text-blue-100 text-lg mb-8">
            Join {industry.toLowerCase()} companies worldwide who trust CertTracker
            to keep their certifications current.
          </p>
          <Link href="/signup">
            <Button size="lg" variant="secondary" className="text-lg px-8 py-6">
              Start Your Free 14-Day Trial
            </Button>
          </Link>
          <p className="mt-3 text-blue-200 text-sm">No credit card required. Cancel anytime.</p>
        </div>
      </section>

      <Footer />
    </>
  )
}

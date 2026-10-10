'use client'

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
import { ScrollReveal, StaggerContainer, StaggerItem } from '@/components/ui/motion'
import { motion } from 'framer-motion'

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
  primaryCta?: { label: string; href: string }
}

const highlights = [
  { icon: Bell, title: '90-Day Advance Alerts', description: 'Get reminders at 90, 60, 30, 7, and 1 day before expiry via email and SMS' },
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
  primaryCta = { label: 'Start Free Trial', href: '/signup' },
}: IndustryLandingProps) {
  return (
    <>
      <Navbar />

      {/* Hero */}
      <section className="py-24 bg-gradient-to-b from-blue-50/60 via-white to-white dark:from-blue-500/10 dark:via-slate-900 dark:to-slate-900">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Badge className="bg-blue-50 dark:bg-blue-500/10 text-blue-800 dark:text-blue-300 mb-6 text-sm px-4 py-1.5 border border-blue-100 dark:border-blue-500/20">{industry}</Badge>
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 24, filter: 'blur(8px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-4xl sm:text-5xl font-extrabold text-gray-900 dark:text-white mb-6 leading-tight"
          >
            {headline}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl text-gray-600 dark:text-gray-300 mb-10 max-w-2xl mx-auto leading-relaxed"
          >
            {subheadline}
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Link href={primaryCta.href}>
              <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.98 }}>
                <Button size="lg" className="text-lg px-8 py-6 bg-blue-600 hover:bg-blue-700 shadow-md transition-all duration-300">
                  {primaryCta.label}
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </motion.div>
            </Link>
            <Link href="/pricing">
              <Button size="lg" variant="outline" className="text-lg px-8 py-6 hover:bg-gray-50 dark:hover:bg-white/5 transition-all duration-300">View Pricing</Button>
            </Link>
          </motion.div>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="mt-5 text-sm text-gray-500 dark:text-gray-400"
          >
            No credit card required. Cancel anytime.
          </motion.p>
        </div>
      </section>

      {/* Pain points */}
      <section className="py-20 bg-white dark:bg-slate-900">
        <div className="max-w-5xl mx-auto px-4">
          <ScrollReveal>
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white text-center mb-14">
              The Cost of Non-Compliance
            </h2>
          </ScrollReveal>
          <StaggerContainer className="grid md:grid-cols-3 gap-6" staggerDelay={0.12}>
            {painPoints.map((point, i) => (
              <StaggerItem key={i}>
                <motion.div whileHover={{ y: -6, transition: { duration: 0.3 } }}>
                  <Card className="border-red-100 dark:border-red-500/20 bg-white dark:bg-slate-900 overflow-hidden shadow-sm hover:shadow-md transition-all duration-300">
                    <div className="h-1 bg-red-500" />
                    <CardContent className="p-6 text-center">
                      <div className="h-12 w-12 rounded-2xl bg-red-50 dark:bg-red-500/10 flex items-center justify-center mx-auto mb-4">
                        <AlertTriangle className="h-6 w-6 text-red-500" />
                      </div>
                      <p className="text-3xl font-extrabold text-red-600 mb-2">{point.stat}</p>
                      <p className="text-sm text-gray-700 dark:text-gray-200 leading-relaxed">{point.description}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Cert types */}
      <section className="py-20 bg-gray-50 dark:bg-slate-800/50">
        <div className="max-w-5xl mx-auto px-4">
          <ScrollReveal>
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white text-center mb-4">
              Certifications We Track for {industry}
            </h2>
            <p className="text-gray-600 dark:text-gray-300 text-center mb-10">
              Pre-built templates — or create custom cert types for your requirements.
            </p>
          </ScrollReveal>
          <StaggerContainer className="flex flex-wrap justify-center gap-3" staggerDelay={0.04}>
            {certTypes.map((cert) => (
              <StaggerItem key={cert}>
                <Badge className="bg-white dark:bg-slate-900 border border-gray-200 dark:border-white/10 text-gray-800 dark:text-gray-200 px-4 py-2.5 text-sm hover:border-blue-200 dark:hover:border-blue-500/30 hover:bg-blue-50 dark:hover:bg-blue-500/10 transition-all duration-200 cursor-default shadow-sm">
                  <Shield className="h-4 w-4 mr-1.5 text-blue-500" />
                  {cert}
                </Badge>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 bg-white dark:bg-slate-900">
        <div className="max-w-5xl mx-auto px-4">
          <ScrollReveal>
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white text-center mb-14">
              How CertTracker Helps {industry} Companies
            </h2>
          </ScrollReveal>
          <StaggerContainer className="grid md:grid-cols-2 gap-6" staggerDelay={0.08}>
            {features.map((feature, i) => (
              <StaggerItem key={i}>
                <motion.div
                  whileHover={{ x: 4, transition: { duration: 0.2 } }}
                  className="flex gap-4 p-5 rounded-xl hover:bg-gray-50 dark:hover:bg-white/5 transition-all duration-200 border border-transparent hover:border-gray-100 dark:hover:border-white/10"
                >
                  <div className="h-10 w-10 rounded-xl bg-emerald-50 dark:bg-emerald-500/10 flex items-center justify-center shrink-0 mt-0.5">
                    <CheckCircle className="h-5 w-5 text-emerald-600" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 dark:text-white mb-1.5">{feature.title}</h3>
                    <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">{feature.description}</p>
                  </div>
                </motion.div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Value highlights */}
      <section className="py-20 bg-gray-50 dark:bg-slate-800/50">
        <div className="max-w-5xl mx-auto px-4">
          <ScrollReveal>
            <div className="text-center mb-14">
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white">
                Why {industry} Teams Choose CertTracker
              </h2>
            </div>
          </ScrollReveal>
          <StaggerContainer className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5" staggerDelay={0.1}>
            {highlights.map((h) => {
              const Icon = h.icon
              return (
                <StaggerItem key={h.title}>
                  <motion.div
                    whileHover={{ y: -6, transition: { duration: 0.3 } }}
                    className="bg-white dark:bg-slate-900 rounded-2xl border border-gray-100 dark:border-white/10 p-6 shadow-sm hover:shadow-md transition-all duration-200 text-center"
                  >
                    <div className="h-14 w-14 rounded-2xl bg-blue-50 dark:bg-blue-500/10 flex items-center justify-center mx-auto mb-4">
                      <Icon className="h-6 w-6 text-blue-600" />
                    </div>
                    <h3 className="font-bold text-gray-900 dark:text-white text-sm mb-2">{h.title}</h3>
                    <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed">{h.description}</p>
                  </motion.div>
                </StaggerItem>
              )
            })}
          </StaggerContainer>
        </div>
      </section>

      {/* FAQ */}
      {faqs && faqs.length > 0 && (
        <>
          <section className="py-20 bg-white dark:bg-slate-900">
            <div className="max-w-3xl mx-auto px-4">
              <ScrollReveal>
                <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-10 text-center">
                  {industry} Compliance FAQ
                </h2>
              </ScrollReveal>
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
      <section className="py-24 bg-blue-600">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <ScrollReveal>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-5">
              Ready to Simplify {industry} Compliance?
            </h2>
            <p className="text-blue-100 text-lg mb-10 max-w-2xl mx-auto leading-relaxed">
              Stop tracking certifications in spreadsheets. CertTracker handles
              reminders, reports, and compliance automatically.
            </p>
            <Link href="/signup">
              <Button size="lg" variant="secondary" className="text-lg px-8 py-6 shadow-md bg-white dark:bg-slate-900 text-blue-700 dark:text-blue-300 hover:bg-gray-50 dark:hover:bg-white/5 transition-all duration-200">
                Start Your Free Trial
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <p className="mt-4 text-blue-200 text-sm">No credit card required. 30-day money-back guarantee.</p>
          </ScrollReveal>
        </div>
      </section>

      <Footer />
    </>
  )
}

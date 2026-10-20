'use client'

import Link from 'next/link'
import { Navbar } from '@/components/marketing/navbar'
import { Footer } from '@/components/marketing/footer'
import {
  CheckCircle, AlertTriangle, Shield, ArrowRight,
  Bell, FileText, Upload, Clock,
} from 'lucide-react'
import { IndustryFAQ } from './industry-faq'
import { OfferGuarantee } from './offer-guarantee'
import { ScrollReveal, StaggerContainer, StaggerItem } from '@/components/ui/motion'
import { motion } from 'framer-motion'
import { PageHero, PageCTA, SectionHead, SoftCard, Pill } from './soft'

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
  subpages?: { href: string; label: string; description: string }[]
}

const highlights = [
  { icon: Bell, title: '90-Day Advance Alerts', description: 'Reminders at 90, 60, 30, 7, and 1 day before expiry via email and SMS', tint: 'bg-amber-100 text-amber-600 dark:bg-amber-500/15 dark:text-amber-400' },
  { icon: FileText, title: 'One-Click Reports', description: 'Generate audit-ready compliance reports instantly when inspectors arrive', tint: 'bg-emerald-100 text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-400' },
  { icon: Upload, title: 'Document Storage', description: 'Upload and access certification documents anytime — photos, PDFs, or scans', tint: 'bg-blue-100 text-blue-600 dark:bg-blue-500/15 dark:text-blue-400' },
  { icon: Clock, title: '15-Minute Setup', description: 'Add your team and start tracking in minutes — no training required', tint: 'bg-violet-100 text-violet-600 dark:bg-violet-500/15 dark:text-violet-400' },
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
  subpages,
}: IndustryLandingProps) {
  return (
    <>
      <Navbar />

      <PageHero
        pill={industry}
        title={headline}
        lede={subheadline}
        primaryCta={{ label: <>{primaryCta.label} <ArrowRight className="h-4 w-4" /></>, href: primaryCta.href }}
        secondaryCta={{ label: 'View pricing', href: '/pricing' }}
      />

      {/* Pain points */}
      <section className="bg-white py-20 sm:py-24 dark:bg-slate-950">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <ScrollReveal>
            <SectionHead
              pill="The cost of non-compliance"
              title="What an expired cert can cost you"
              lede={`Real penalties ${industry.toLowerCase()} businesses face — and how easily they're avoided.`}
            />
          </ScrollReveal>
          <StaggerContainer className="mt-12 grid gap-5 md:grid-cols-3" staggerDelay={0.1}>
            {painPoints.map((point, i) => (
              <StaggerItem key={i}>
                <motion.div whileHover={{ y: -6, rotate: i % 2 === 0 ? -0.6 : 0.6 }} transition={{ duration: 0.25 }} className="h-full">
                  <div className="h-full rounded-[1.75rem] border border-rose-100 bg-gradient-to-b from-rose-50/60 to-white p-7 text-center shadow-soft dark:border-rose-500/20 dark:from-rose-950/30 dark:to-slate-900">
                    <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-rose-100 dark:bg-rose-500/15">
                      <AlertTriangle className="h-6 w-6 text-rose-500 dark:text-rose-400" />
                    </span>
                    <p className="mt-4 bg-gradient-to-r from-rose-500 to-orange-500 bg-clip-text text-3xl font-black tracking-tight text-transparent">{point.stat}</p>
                    <p className="mt-3 text-sm leading-relaxed text-slate-500 dark:text-slate-400">{point.description}</p>
                  </div>
                </motion.div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Cert types */}
      <section className="bg-gradient-to-b from-indigo-50/50 to-white py-20 sm:py-24 dark:from-indigo-950/40 dark:to-slate-950">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <ScrollReveal>
            <SectionHead
              pill="Templates included"
              title={`Certifications we track for ${industry}`}
              lede="Pre-built templates — or create custom cert types for your requirements."
            />
          </ScrollReveal>
          <StaggerContainer className="mt-10 flex flex-wrap justify-center gap-3" staggerDelay={0.03}>
            {certTypes.map((cert) => (
              <StaggerItem key={cert}>
                <span className="inline-flex cursor-default items-center gap-2 rounded-full border border-slate-100 bg-white px-5 py-2.5 text-sm font-bold text-slate-600 shadow-soft transition-all hover:-translate-y-0.5 hover:border-indigo-200 dark:border-white/10 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-indigo-400/40">
                  <Shield className="h-4 w-4 text-indigo-500 dark:text-indigo-400" />
                  {cert}
                </span>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Features */}
      <section className="bg-white py-20 sm:py-24 dark:bg-slate-950">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <ScrollReveal>
            <SectionHead
              pill="How it helps"
              title={`How CertTracker helps ${industry} companies`}
            />
          </ScrollReveal>
          <StaggerContainer className="mt-12 grid gap-5 md:grid-cols-2" staggerDelay={0.07}>
            {features.map((feature, i) => (
              <StaggerItem key={i}>
                <SoftCard className="flex h-full gap-4 p-6">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-emerald-100 dark:bg-emerald-500/15">
                    <CheckCircle className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
                  </span>
                  <div>
                    <h3 className="font-extrabold text-slate-900 dark:text-white">{feature.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-500 dark:text-slate-400">{feature.description}</p>
                  </div>
                </SoftCard>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Value highlights */}
      <section className="bg-gradient-to-b from-white to-blue-50/50 py-20 sm:py-24 dark:from-slate-950 dark:to-indigo-950/25">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <ScrollReveal>
            <SectionHead
              pill="Why CertTracker"
              title={`Why ${industry} teams choose CertTracker`}
            />
          </ScrollReveal>
          <StaggerContainer className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4" staggerDelay={0.08}>
            {highlights.map((h) => {
              const Icon = h.icon
              return (
                <StaggerItem key={h.title}>
                  <SoftCard className="h-full p-6 text-center">
                    <motion.span
                      whileHover={{ rotate: -8, scale: 1.1 }}
                      className={`inline-flex h-14 w-14 items-center justify-center rounded-2xl ${h.tint}`}
                    >
                      <Icon className="h-6 w-6" />
                    </motion.span>
                    <h3 className="mt-4 text-sm font-extrabold text-slate-900 dark:text-white">{h.title}</h3>
                    <p className="mt-2 text-xs leading-relaxed text-slate-500 dark:text-slate-400">{h.description}</p>
                  </SoftCard>
                </StaggerItem>
              )
            })}
          </StaggerContainer>
        </div>
      </section>

      {/* Deep dives — internal links to this industry's tracking guides */}
      {subpages && subpages.length > 0 && (
        <section className="bg-white py-20 sm:py-24 dark:bg-slate-950">
          <div className="mx-auto max-w-5xl px-4 sm:px-6">
            <ScrollReveal>
              <SectionHead
                pill="Deep dives"
                title={`${industry} tracking guides`}
                lede="The specific credentials that get fleets and crews in trouble — and exactly how to track each one."
              />
            </ScrollReveal>
            <div className="mt-12 grid gap-5 md:grid-cols-2">
              {subpages.map((page) => (
                <Link key={page.href} href={page.href} className="group block">
                  <SoftCard className="flex h-full items-start justify-between gap-4 p-7">
                    <div>
                      <h3 className="text-lg font-extrabold text-slate-900 transition-colors group-hover:text-indigo-700 dark:text-white dark:group-hover:text-indigo-400">
                        {page.label}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-slate-500 dark:text-slate-400">{page.description}</p>
                    </div>
                    <span className="mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-indigo-100 text-indigo-600 transition-transform group-hover:translate-x-1 dark:bg-indigo-500/15 dark:text-indigo-400">
                      <ArrowRight className="h-4 w-4" />
                    </span>
                  </SoftCard>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <OfferGuarantee />

      {/* FAQ */}
      {faqs && faqs.length > 0 && (
        <section className="bg-white py-20 sm:py-24 dark:bg-slate-950">
          <div className="mx-auto max-w-3xl px-4 sm:px-6">
            <ScrollReveal>
              <SectionHead
                pill="FAQ"
                title={`${industry} compliance FAQ`}
              />
            </ScrollReveal>
            <div className="mt-10">
              <IndustryFAQ faqs={faqs} />
            </div>
          </div>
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
        </section>
      )}

      <PageCTA
        title={<>Ready to simplify {industry} compliance?</>}
        copy="Stop tracking certifications in spreadsheets. CertTracker handles reminders, reports, and compliance automatically."
        primaryLabel="Start your free trial"
      />

      <Footer />
    </>
  )
}

'use client'

import Link from 'next/link'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { ScrollReveal, StaggerContainer, StaggerItem } from '@/components/ui/motion'
import { SectionHead } from './swiss'

const problems = [
  {
    industry: 'Trucking',
    fine: '$16,000+',
    description: 'An expired CDL medical card can cost up to $16,864 per FMCSA violation',
    source: 'FMCSA penalty schedule',
  },
  {
    industry: 'Construction',
    fine: '$165,514',
    description: 'OSHA willful violation fines can reach $165,514 per incident',
    source: 'OSHA penalty schedule',
  },
  {
    industry: 'Healthcare',
    fine: '$1.5M/yr',
    description: 'HIPAA violations can cost up to $1.5 million per year per category',
    source: 'HHS enforcement tiers',
  },
  {
    industry: 'Food Service',
    fine: 'Shut Down',
    description: 'An expired food handler permit can close your establishment immediately',
    source: 'State health dept regulations',
  },
]

const features = [
  {
    no: '01',
    title: 'Employee Management',
    description: 'Add employees in seconds. Track all their certifications in one organized place.',
  },
  {
    no: '02',
    title: 'Automatic Reminders',
    description: 'Email alerts at 90, 60, 30, 7, and 1 day before any certification expires.',
  },
  {
    no: '03',
    title: 'Document Upload',
    description: 'Upload photos or PDFs of certificates. Access them anytime, anywhere.',
  },
  {
    no: '04',
    title: 'Training & Classes',
    description: 'Create courses, schedule classes, assign employees, and record attendance or completion.',
  },
  {
    no: '05',
    title: 'Audit-Ready Reports',
    description: 'Generate professional PDF reports in one click when auditors arrive.',
  },
  {
    no: '06',
    title: 'Compliance Matrix',
    description: 'See certification and training status for every employee in one operational view.',
  },
]

const steps = [
  {
    number: '01',
    title: 'Add Your Employees',
    description: 'Enter employee names, roles, and departments. Takes 30 seconds per person.',
  },
  {
    number: '02',
    title: 'Add Requirements',
    description: 'Track certifications, create required courses, schedule classes, and assign employees.',
  },
  {
    number: '03',
    title: 'Get Alerts Automatically',
    description: 'See missing records, expiring credentials, and incomplete training before deadlines.',
  },
]

const industries = [
  { name: 'Hospitality & Hotels', href: '/hospitality', certs: 'Food Safety, CPR, Guest Privacy' },
  { name: 'Trucking & DOT', href: '/trucking', certs: 'CDL, DOT Medical, HAZMAT' },
  { name: 'Construction & OSHA', href: '/construction', certs: 'OSHA 10/30, Fall Protection' },
  { name: 'Healthcare', href: '/healthcare', certs: 'BLS, ACLS, RN License' },
  { name: 'Food Service', href: '/food-service', certs: 'ServSafe, Food Handler' },
]

export function ProblemSection() {
  return (
    <section className="py-16 sm:py-24 bg-white dark:bg-neutral-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <SectionHead
            index="01"
            kicker="The cost of inaction"
            title="Expired certifications cost real money"
            lede="One missed expiration date can mean massive fines, shutdowns, or worse. Most businesses track this in spreadsheets — until it's too late."
          />
        </ScrollReveal>

        <StaggerContainer className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4 border-t-2 border-neutral-900 dark:border-white" staggerDelay={0.1}>
          {problems.map((problem) => (
            <StaggerItem
              key={problem.industry}
              className="px-6 py-8 border-b sm:border-b-0 border-neutral-200 dark:border-white/10 sm:border-r last:border-r-0 first:pl-0 lg:first:pl-0"
            >
              <div className="text-[11px] font-bold uppercase tracking-[0.2em] text-neutral-500">
                {problem.industry}
              </div>
              <div className="swiss-display mt-3 text-4xl text-red-700 dark:text-red-400 tabular-nums">
                {problem.fine}
              </div>
              <p className="mt-3 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">{problem.description}</p>
              <p className="mt-3 text-[11px] font-mono text-neutral-400">{problem.source}</p>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  )
}

export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-16 sm:py-24 bg-neutral-50 dark:bg-neutral-900/40 border-y border-neutral-200 dark:border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <SectionHead
            index="02"
            kicker="Method"
            title="How it works"
            lede="Add your team, define requirements, and begin tracking from one workspace."
          />
        </ScrollReveal>

        <div className="mt-10 grid md:grid-cols-3 border-t-2 border-neutral-900 dark:border-white">
          {steps.map((step, i) => (
            <ScrollReveal key={step.number} delay={i * 0.12} className={`py-8 pr-8 ${i > 0 ? 'md:border-l md:border-neutral-200 dark:md:border-white/10 md:pl-8' : ''} ${i > 0 ? 'border-t md:border-t-0 border-neutral-200 dark:border-white/10' : ''}`}>
              <div className="text-6xl font-extrabold tracking-[-0.04em] text-neutral-200 dark:text-white/10 tabular-nums">
                {step.number}
              </div>
              <h3 className="mt-4 text-xl font-extrabold tracking-tight text-neutral-900 dark:text-white">
                {step.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">{step.description}</p>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export function FeaturesGrid() {
  return (
    <section className="py-16 sm:py-24 bg-white dark:bg-neutral-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <SectionHead
            index="03"
            kicker="Capabilities"
            title="Everything you need to stay compliant"
            lede="Simple tools that save you time and protect your business."
          />
        </ScrollReveal>

        <StaggerContainer className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 border-t-2 border-l border-neutral-900 dark:border-white dark:border-l-white" staggerDelay={0.08}>
          {features.map((feature) => (
            <StaggerItem
              key={feature.title}
              className="p-7 border-b border-r border-neutral-200 dark:border-white/10 hover:bg-neutral-50 dark:hover:bg-white/[0.03] transition-colors"
            >
              <div className="text-[11px] font-mono text-neutral-400 tabular-nums">{feature.no}</div>
              <h3 className="mt-3 text-lg font-extrabold tracking-tight text-neutral-900 dark:text-white">
                {feature.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">{feature.description}</p>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  )
}

export function Industries() {
  return (
    <section className="py-16 sm:py-24 bg-white dark:bg-neutral-950 border-t border-neutral-200 dark:border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <SectionHead
            index="04"
            kicker="Sectors"
            title="Built for regulated industries"
            lede="Pre-loaded templates for your industry — or create custom cert types for any requirement."
          />
        </ScrollReveal>

        <StaggerContainer className="mt-10 border-t-2 border-neutral-900 dark:border-white" staggerDelay={0.08}>
          {industries.map((ind, i) => (
            <StaggerItem key={ind.name}>
              <Link
                href={ind.href}
                className="group grid grid-cols-12 gap-4 items-center py-5 border-b border-neutral-200 dark:border-white/10 hover:bg-neutral-50 dark:hover:bg-white/[0.03] transition-colors px-1"
              >
                <span className="col-span-2 sm:col-span-1 text-[11px] font-mono text-neutral-400 tabular-nums">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span className="col-span-10 sm:col-span-5 text-lg font-extrabold tracking-tight text-neutral-900 dark:text-white group-hover:text-blue-700 dark:group-hover:text-blue-400 transition-colors">
                  {ind.name}
                </span>
                <span className="col-span-8 sm:col-span-5 text-sm text-neutral-500 pl-8 sm:pl-0">{ind.certs}</span>
                <span className="col-span-4 sm:col-span-1 flex sm:justify-end">
                  <ArrowRight className="h-5 w-5 text-neutral-400 group-hover:text-blue-700 group-hover:translate-x-1 transition-all" />
                </span>
              </Link>
            </StaggerItem>
          ))}
        </StaggerContainer>

        <div className="mt-8">
          <Link
            href="/demo"
            className="inline-flex items-center gap-2 text-[13px] font-bold uppercase tracking-[0.14em] text-neutral-900 dark:text-white border-b-2 border-neutral-900 dark:border-white pb-1 hover:text-blue-700 dark:hover:text-blue-400 hover:border-blue-700 transition-colors"
          >
            See it in action
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  )
}

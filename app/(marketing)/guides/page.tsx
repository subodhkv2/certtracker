import type { Metadata } from 'next'
import Link from 'next/link'
import { Navbar } from '@/components/marketing/navbar'
import { Footer } from '@/components/marketing/footer'
import { PageHero, PageCTA, SectionHead, SoftCard } from '@/components/marketing/soft'
import { ArrowRight, BookOpen, Truck, FileCheck2, Rocket, HardHat, HeartPulse, Biohazard, ClipboardList } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Guides — CertTracker',
  description:
    'Practical guides for certification tracking, DOT compliance, and choosing the right compliance software — written for busy operations teams.',
  alternates: {
    canonical: 'https://getcerttracker.com/guides',
  },
  openGraph: {
    title: 'Guides — CertTracker',
    description: 'Practical guides for certification tracking and compliance.',
    url: 'https://getcerttracker.com/guides',
  },
}

const guides = [
  {
    href: '/guides/best-certification-tracking-software',
    icon: BookOpen,
    pill: 'Software comparison',
    title: '7 Best Certification Tracking Software in 2026',
    lede: 'An honest, no-hype comparison of the top tools — features, pricing, and who each one is actually best for.',
  },
  {
    href: '/guides/dot-compliance-checklist',
    icon: Truck,
    pill: 'Trucking',
    title: 'DOT Compliance Checklist for Trucking Companies',
    lede: 'Every document, deadline, and record a DOT auditor checks — plus the four violations that sink most small carriers.',
  },
  {
    href: '/guides/driver-qualification-file-checklist',
    icon: FileCheck2,
    pill: 'Trucking',
    title: 'Driver Qualification File Checklist (49 CFR 391.51)',
    lede: 'The current DQ file checklist, item by item — including the document FMCSA removed in 2022 that outdated templates still demand.',
  },
  {
    href: '/guides/new-entrant-safety-audit-guide',
    icon: Rocket,
    pill: 'Trucking',
    title: 'New Entrant Safety Audit: the Complete Guide',
    lede: 'The audit every new carrier faces within 12 months — the 18-month clock, the five review areas, automatic fails, and the 60/45-day corrective-action window.',
  },
  {
    href: '/guides/osha-certification-checklist-construction',
    icon: HardHat,
    pill: 'Construction',
    title: 'OSHA Certification Checklist for Construction',
    lede: 'OSHA 10/30, fall protection records, forklift evaluations, crane certification — every card and clock, by regulation.',
  },
  {
    href: '/guides/dot-medical-card-tracking',
    icon: HeartPulse,
    pill: 'Trucking',
    title: 'DOT Medical Card Tracking Guide',
    lede: 'Medical Examiner\u2019s Certificate cycles (2 years, shorter for some conditions), the National Registry rule, the DQ file record, and the renewal workflow that keeps drivers legal.',
  },
  {
    href: '/guides/hazmat-endorsement-tracking',
    icon: Biohazard,
    pill: 'Trucking',
    title: 'HAZMAT Endorsement Tracking Guide',
    lede: 'The H endorsement\u2019s two renewals — the state test and the TSA assessment every 5 years — and the 30–60 day TSA timeline that grounds drivers who start late.',
  },
  {
    href: '/guides/osha-recordkeeping',
    icon: ClipboardList,
    pill: 'Construction',
    title: 'OSHA Recordkeeping Guide',
    lede: 'The 300 log, 300A summary, and 301 incident report under 29 CFR 1904 — what counts as recordable, the 8-hour and 24-hour clocks, and the posting window.',
  },
]

export default function GuidesPage() {
  return (
    <>
      <Navbar />

      <PageHero
        pill="Guides"
        title="Practical Compliance Guides"
        lede="No fluff, no gated PDFs. Just the checklists and comparisons operations teams actually use."
      />

      <section className="bg-gradient-to-b from-white to-indigo-50/50 py-20 dark:from-slate-950 dark:to-indigo-950/30 sm:py-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <SectionHead
            pill="All guides"
            title="Browse the Library"
            lede="New guides added regularly — bookmark this page."
          />
          <div className="mt-12 grid gap-5 md:grid-cols-2">
            {guides.map((guide) => (
              <Link key={guide.href} href={guide.href}>
                <SoftCard className="group h-full p-7 transition-transform hover:scale-[1.01]">
                  <div className="flex items-center gap-3">
                    <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-600 text-white">
                      <guide.icon className="h-5 w-5" />
                    </span>
                    <span className="text-xs font-black uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                      {guide.pill}
                    </span>
                  </div>
                  <h2 className="mt-4 text-xl font-extrabold text-slate-900 dark:text-white">{guide.title}</h2>
                  <p className="mt-2 text-sm leading-relaxed text-slate-500 dark:text-slate-400">{guide.lede}</p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-extrabold text-indigo-600 dark:text-indigo-400">
                    Read guide
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </SoftCard>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <PageCTA
        title="Put the Checklists on Autopilot"
        copy="Guides tell you what to track. CertTracker tracks it for you — with reminders, reports, and audit-ready records."
        primaryLabel="Start Your Free 14-Day Trial"
      />

      <Footer />
    </>
  )
}

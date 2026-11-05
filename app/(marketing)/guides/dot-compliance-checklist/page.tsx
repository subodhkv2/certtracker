import type { Metadata } from 'next'
import Link from 'next/link'
import { Navbar } from '@/components/marketing/navbar'
import { Footer } from '@/components/marketing/footer'
import { PageHero, PageCTA, SectionHead, SoftCard } from '@/components/marketing/soft'
import { FaqSection, FaqJsonLd } from '@/components/marketing/faq-section'
import { CheckCircle, ArrowRight, AlertTriangle } from 'lucide-react'

export const metadata: Metadata = {
  title: 'DOT Compliance Checklist for Trucking Companies (2026)',
  description:
    'DOT compliance checklist for trucking companies: driver qualification files, vehicle maintenance, drug & alcohol testing, and hours of service.',
  alternates: {
    canonical: 'https://getcerttracker.com/guides/dot-compliance-checklist',
  },
  openGraph: {
    title: 'DOT Compliance Checklist for Trucking Companies (2026)',
    description:
      'Every document, deadline, and record a DOT audit checks — plus a system to never miss a renewal again.',
    url: 'https://getcerttracker.com/guides/dot-compliance-checklist',
  },
  keywords: [
    'DOT compliance checklist',
    'trucking DOT audit checklist',
    'driver qualification file checklist',
    'FMCSA compliance requirements',
  ],
}

const checklistSections = [
  {
    title: 'Driver Qualification Files (DQF)',
    links: [
      { label: 'how to check a driver\'s CDL status', href: '/blog/how-to-check-cdl-status' },
      { label: 'DOT medical card tracking', href: '/guides/dot-medical-card-tracking' },
    ],
    regulation: '49 CFR 391.51',
    items: [
      'Valid CDL with proper endorsements — verified before hire and on renewal',
      'Motor Vehicle Record (MVR) — pulled at hire and reviewed annually',
      'Medical Examiner\u2019s Certificate (DOT physical) — current, typically 2-year validity',
      'National Registry verification of the medical examiner',
      'Previous employer safety history — 3 years, requested within 30 days of hire',
      'Road test certificate or equivalent',
      'Annual driver record review with documented reviewer signature',
      'Annual MVR pulled and reviewed every year (the old "driver\u2019s certification of violations" was removed by FMCSA in 2022)',
    ],
  },
  {
    title: 'Drug & Alcohol Testing Program',
    regulation: '49 CFR Part 382 & Part 40',
    items: [
      'Pre-employment drug test — negative result before first safety-sensitive duty',
      'Random testing program at FMCSA minimum annual rates',
      'Post-accident testing procedures documented and followed',
      'Reasonable suspicion training certificates for all supervisors (2 hours)',
      'Return-to-duty and follow-up testing records where applicable',
      'Drug & Alcohol Clearinghouse queries — pre-employment and annual',
      'Written company drug & alcohol policy acknowledged by every driver',
    ],
  },
  {
    title: 'Hours of Service (HOS)',
    regulation: '49 CFR Part 395',
    items: [
      'ELD (Electronic Logging Device) registered and compliant in every vehicle',
      '6 months of ELD records retained and available',
      'Supporting documents (fuel receipts, tolls, dispatch records) retained 6 months',
      'Drivers trained on HOS rules: 11-hour, 14-hour, 70/8-day limits',
      'Process for reviewing unassigned driving time and edits',
    ],
  },
  {
    title: 'Vehicle Maintenance & Inspection',
    regulation: '49 CFR Parts 393, 396',
    items: [
      'Annual inspection for every commercial vehicle (with sticker/report)',
      'Pre-trip and post-trip DVIRs completed daily by drivers',
      'Systematic maintenance program with documented schedules',
      'Maintenance records retained: 1 year while in service + 6 months after',
      'Brake inspector qualifications on file',
    ],
  },
  {
    title: 'Company Registration & Authority',
    regulation: 'FMCSA',
    items: [
      'Active USDOT number and MC authority (if for-hire)',
      'Biennial MCS-150 update filed on schedule',
      'BOC-3 process agent designation on file',
      'UCR (Unified Carrier Registration) paid annually',
      'IRP apportioned registration current for all power units',
      'IFTA license and quarterly fuel tax filings',
    ],
  },
]

const auditKillers = [
  {
    title: 'Expired medical cards',
    body: 'The #1 DQF violation. A driver with an expired medical certificate is instantly disqualified — and the auditor will ask how you didn\u2019t know. A 90/60/30-day reminder ladder makes this impossible to miss.',
  },
  {
    title: 'Missing annual MVR reviews',
    body: 'Auditors pull a sample of driver files and check for the annual review. No signature, no date = violation. This is pure calendar discipline — exactly what software handles better than humans.',
  },
  {
    title: 'Clearinghouse queries skipped',
    body: 'Pre-employment full queries and annual limited queries are mandatory. Missing them is an automatic flag. Track the query dates like any other expiry.',
  },
  {
    title: '"The spreadsheet person left"',
    body: 'When one dispatcher holds all renewal dates in their head or their personal spreadsheet, the company is one resignation away from chaos. Centralized tracking with automatic reminders removes the single point of failure.',
  },
]

const faqs = [
  {
    q: 'What does a DOT audit check first?',
    a: 'Auditors typically start with driver qualification files (CDL, medical card, MVR, Clearinghouse queries), then drug & alcohol testing records, hours-of-service logs, and vehicle maintenance records. Expired medical certificates and missing annual reviews are the most common violations found.',
  },
  {
    q: 'How often do trucking companies get DOT audited?',
    a: 'New carriers get a New Entrant Safety Audit within the first 12 months of operation. After that, audits can be triggered by crashes, roadside inspection violations, complaints, or random selection. High CSA scores increase your odds significantly.',
  },
  {
    q: 'What happens if a driver\u2019s medical card expires?',
    a: 'The driver is immediately disqualified from operating a commercial vehicle until a new medical certificate is obtained. If discovered during an audit or roadside inspection, the carrier faces violations and CSA points — and the auditor will question your monitoring process.',
  },
  {
    q: 'How can software help with DOT compliance?',
    a: 'Certification tracking software centralizes every expiry — medical cards, CDLs, MVR review dates, Clearinghouse queries, supervisor training certs — and sends automatic reminders at 90, 60, 30, 7, and 1 day out. Instead of one person remembering everything, the system watches every date and produces audit-ready reports on demand.',
  },
  {
    q: 'How long must DOT records be kept?',
    a: 'Driver qualification files: 3 years after a driver leaves. Drug & alcohol test records: 1–5 years depending on result type. ELD logs and supporting documents: 6 months. Maintenance records: 1 year in service plus 6 months. Annual inspection reports: 14 months.',
  },
]

export default function DotComplianceChecklistPage() {
  return (
    <>
      <Navbar />

      <PageHero
        pill="Guide · Trucking · Updated October 2026"
        title="DOT Compliance Checklist for Trucking Companies"
        lede="Every document, deadline, and record a DOT auditor checks — organized by regulation, with the four violations that sink most small carriers."
        secondaryCta={{ label: 'CertTracker for trucking', href: '/trucking' }}
      />

      {/* Checklist */}
      <section className="bg-gradient-to-b from-white to-indigo-50/50 py-20 dark:from-slate-950 dark:to-indigo-950/30 sm:py-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <SectionHead
            pill="The full checklist"
            title="What DOT Expects You to Have"
            lede="Work through each section. If any item makes you nervous, that's your priority this week."
          />
          <div className="mt-12 space-y-6">
            {checklistSections.map((section, i) => (
              <SoftCard key={section.title} className="p-7 sm:p-8">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-600 text-lg font-black text-white">
                    {i + 1}
                  </span>
                  <div>
                    <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">{section.title}</h2>
                    <p className="text-sm font-bold text-indigo-600 dark:text-indigo-400">{section.regulation}</p>
                  </div>
                </div>
                <ul className="mt-5 grid gap-2.5 md:grid-cols-2">
                  {section.items.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-slate-600 dark:text-slate-300">
                      <CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                      {item}
                    </li>
                  ))}
                </ul>
                {section.links && (
                  <div className="mt-5 flex flex-wrap gap-3">
                    {section.links.map((link) => (
                      <Link key={link.href} href={link.href} className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-5 py-2.5 text-sm font-bold text-slate-700 shadow-soft transition-colors hover:border-indigo-300 hover:text-indigo-700 dark:border-white/10 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-indigo-400/40 dark:hover:text-indigo-300">
                        {link.label}
                      </Link>
                    ))}
                  </div>
                )}
              </SoftCard>
            ))}
          </div>
        </div>
      </section>

      {/* Audit killers */}
      <section className="bg-white py-20 dark:bg-slate-950 sm:py-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <SectionHead
            pill="Audit reality check"
            title="4 Violations That Sink Small Carriers"
            lede="Auditors see the same gaps over and over. All four are calendar problems — not competence problems."
          />
          <div className="mt-12 grid gap-5 md:grid-cols-2">
            {auditKillers.map((killer) => (
              <SoftCard key={killer.title} className="p-7">
                <div className="flex items-center gap-2.5">
                  <AlertTriangle className="h-5 w-5 shrink-0 text-amber-500" />
                  <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">{killer.title}</h3>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-slate-500 dark:text-slate-400">{killer.body}</p>
              </SoftCard>
            ))}
          </div>
        </div>
      </section>

      {/* System CTA */}
      <section className="bg-gradient-to-b from-white to-indigo-50/50 py-20 dark:from-slate-950 dark:to-indigo-950/30 sm:py-24">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
          <SectionHead
            pill="The fix"
            title="Stop Tracking 40+ Expiry Dates in Someone's Head"
            lede="CertTracker watches every medical card, CDL, MVR review, Clearinghouse query, and supervisor cert — and reminds you at 90, 60, 30, 7, and 1 day out. Audit-ready reports in one click."
          />
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/signup"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 px-7 py-3.5 text-sm font-extrabold text-white shadow-soft-lg transition-transform hover:scale-[1.02]"
            >
              Start Free 14-Day Trial <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/trucking"
              className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-7 py-3.5 text-sm font-extrabold text-slate-700 shadow-soft dark:border-white/10 dark:bg-slate-900 dark:text-slate-200"
            >
              CertTracker for Trucking
            </Link>
            <Link
              href="/pricing"
              className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-7 py-3.5 text-sm font-extrabold text-slate-700 shadow-soft dark:border-white/10 dark:bg-slate-900 dark:text-slate-200"
            >
              Plans from $49/mo
            </Link>
          </div>
          <p className="mt-4 text-sm text-slate-500 dark:text-slate-400">
            Send us your driver spreadsheet — we&apos;ll import everything free within 48 hours.
          </p>
        </div>
      </section>

      <FaqSection faqs={faqs} lede="The DOT questions fleet owners ask us most." />

      <PageCTA
        title="Be Audit-Ready Every Day, Not Just Audit Week"
        copy="One dashboard for every driver file, every expiry, every reminder. Try it free for 14 days — no credit card."
        primaryLabel="Start Your Free 14-Day Trial"
      />

      <Footer />

      <FaqJsonLd faqs={faqs} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://getcerttracker.com' },
              { '@type': 'ListItem', position: 2, name: 'Guides', item: 'https://getcerttracker.com/guides' },
              { '@type': 'ListItem', position: 3, name: 'DOT Compliance Checklist' },
            ],
          }),
        }}
      />
    </>
  )
}

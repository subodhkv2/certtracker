import type { Metadata } from 'next'
import Link from 'next/link'
import { Navbar } from '@/components/marketing/navbar'
import { Footer } from '@/components/marketing/footer'
import { PageHero, PageCTA, SectionHead, SoftCard } from '@/components/marketing/soft'
import { FaqSection, FaqJsonLd } from '@/components/marketing/faq-section'
import { CheckCircle, XCircle, ArrowRight } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Certemy Alternative for Small Business (2026)',
  description:
    'Certemy is built for enterprise compliance teams — demo required, enterprise pricing. Compare it with CertTracker: $49/mo, self-serve signup, 14-day free trial, no sales call.',
  alternates: {
    canonical: 'https://getcerttracker.com/compare/certemy',
  },
  openGraph: {
    title: 'Certemy Alternative for Small Business (2026)',
    description: 'Skip the demo and the enterprise contract. CertTracker gives small businesses certification tracking, training records, and audit reports from $49/month.',
    url: 'https://getcerttracker.com/compare/certemy',
  },
  keywords: [
    'Certemy alternative',
    'CertTracker vs Certemy',
    'Certemy pricing small business',
    'enterprise credentialing alternative',
  ],
}

const comparisonRows = [
  {
    feature: 'Starting price',
    competitor: 'Enterprise pricing — third-party listings cite ~$5,000/year',
    certtracker: '$49/month (Starter: 50 employees, unlimited certifications)',
    competitorHas: true,
  },
  {
    feature: 'How you buy',
    competitor: 'Demo required, sales-led process',
    certtracker: 'Self-serve signup — start in minutes',
    competitorHas: false,
  },
  {
    feature: 'Free trial',
    competitor: 'Contact sales for evaluation options',
    certtracker: '14-day free trial — no credit card required',
    competitorHas: false,
  },
  {
    feature: 'Setup time',
    competitor: 'Weeks of implementation; reviewers note setup can be complex',
    certtracker: 'Most teams tracking the same day — free white-glove import included',
    competitorHas: false,
  },
  {
    feature: 'Automated primary source verification',
    competitor: 'Validates licenses directly with issuing boards',
    certtracker: 'Not offered — built for internal tracking, not board verification',
    competitorHas: true,
  },
  {
    feature: 'Training courses & session tracking',
    competitor: 'Credentialing workflows — not a training management tool',
    certtracker: 'Training courses, class sessions, assignments & completion history',
    competitorHas: false,
  },
  {
    feature: 'AI certificate scanner',
    competitor: 'Not offered',
    certtracker: 'Photograph a certificate — dates and details auto-fill',
    competitorHas: false,
  },
  {
    feature: 'Industry compliance packs',
    competitor: 'Not offered',
    certtracker: 'One-click DOT Trucking, OSHA Construction, Healthcare & Food Service packs',
    competitorHas: false,
  },
  {
    feature: 'Audit-ready reports',
    competitor: 'Real-time dashboards and compliance reporting',
    certtracker: 'Compliance reports (PDF & CSV) + one-click Audit Defense Package on Pro and up',
    competitorHas: true,
  },
  {
    feature: 'Best fit',
    competitor: 'Certification boards, licensing agencies, large employers',
    certtracker: 'Small and mid-size businesses that need tracking without enterprise overhead',
    competitorHas: true,
  },
]

const switchReasons = [
  {
    title: 'No demo, no sales call, no enterprise contract',
    description:
      'Certemy is sold like enterprise software because it is enterprise software. If you just need to know whose CDL expires next month, you shouldn\u2019t need a discovery call to get there. Sign up for CertTracker and start tracking today.',
  },
  {
    title: 'Priced for the business you actually run',
    description:
      'Third-party listings put Certemy around $5,000 a year. CertTracker starts at $49 a month — $588 a year — with unlimited certifications and a 14-day free trial that asks for no credit card.',
  },
  {
    title: 'Training and certifications in one place',
    description:
      'Certemy automates credentialing workflows for boards and agencies. CertTracker is built for employers: certifications plus the training courses, class sessions, and assignments your people actually complete.',
  },
  {
    title: 'We import your spreadsheet for free',
    description:
      'Enterprise implementations take weeks. Send CertTracker your employee and certification spreadsheet and our team sets up your account for you — most teams see their compliance picture within 48 hours.',
  },
]

const faqs = [
  {
    q: 'Is Certemy only for enterprise?',
    a: 'Certemy positions itself for professional certification boards, state licensing boards, government agencies, and large employers that need credentialing and compliance automation. Its sales process is demo-led and its pricing is enterprise-grade — third-party listings cite around $5,000 per year.',
  },
  {
    q: 'How much does Certemy cost compared to CertTracker?',
    a: 'Certemy does not publish pricing; third-party software listings cite approximately $5,000 per year. CertTracker publishes its pricing: $49/month Starter (50 employees), $99/month Pro (200 employees), and $149/month Business (unlimited) — all with a 14-day free trial and no credit card required. Pricing data as of October 2026.',
  },
  {
    q: 'When is Certemy the better choice?',
    a: 'If you are a licensing board or agency that needs automated primary source verification — validating credentials directly with issuing boards — Certemy is purpose-built for that and CertTracker does not offer it. For internal employee certification tracking at a small or mid-size business, CertTracker is the simpler and far cheaper fit.',
  },
  {
    q: 'Can a small business just buy Certemy directly?',
    a: 'Certemy\u2019s buying process is sales-led with a required demo, which is designed for enterprise evaluation cycles. Small businesses that want self-serve signup, transparent pricing, and same-day setup typically find that friction hard to justify.',
  },
  {
    q: 'How do I switch from Certemy to CertTracker?',
    a: 'Export your credential records and send them to us — our team will import your employees and certifications for free as part of onboarding. Most migrations are completed within 48 hours, and you can run the 14-day free trial in parallel before canceling anything.',
  },
]

const industryLinks = [
  { href: '/trucking', label: 'Trucking & Fleet' },
  { href: '/construction', label: 'Construction' },
  { href: '/healthcare', label: 'Healthcare' },
]

export default function CertemyPage() {
  return (
    <>
      <Navbar />

      <PageHero
        pill="Comparison"
        title="Certemy Alternative for Small Business"
        lede="Certemy is serious enterprise credentialing software — built for licensing boards and large compliance teams, sold through demos. If you're a small business that just needs certifications tracked without the enterprise overhead, here's the alternative."
        secondaryCta={{ label: 'See pricing', href: '/pricing' }}
      />

      {/* Comparison Table */}
      <section className="bg-gradient-to-b from-white to-indigo-50/50 py-20 dark:from-slate-950 dark:to-indigo-950/30 sm:py-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <SectionHead
            pill="Side by side"
            title="Feature Comparison"
            lede="Based on public pricing listings and feature pages as of October 2026."
          />
          <div className="mt-12 overflow-hidden rounded-[1.75rem] border border-slate-100 bg-white shadow-soft-lg dark:border-white/10 dark:bg-slate-900">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px]">
                <thead>
                  <tr className="bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 text-white">
                    <th className="px-6 py-5 text-left text-sm font-bold">Feature</th>
                    <th className="px-6 py-5 text-left text-sm font-bold">Certemy</th>
                    <th className="px-6 py-5 text-left text-sm font-bold">
                      <span className="inline-flex items-center gap-2.5">
                        CertTracker
                        <span className="rounded-full bg-white/20 px-2.5 py-1 text-[10px] font-black uppercase tracking-wider">
                          Recommended
                        </span>
                      </span>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {comparisonRows.map((row, i) => (
                    <tr key={row.feature} className={i % 2 === 0 ? 'bg-white dark:bg-slate-900' : 'bg-slate-50/70 dark:bg-white/5'}>
                      <td className="px-6 py-5 text-sm font-bold text-slate-900 dark:text-white">{row.feature}</td>
                      <td className="px-6 py-5">
                        <div className="flex items-start gap-2.5">
                          <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-slate-100 dark:bg-white/10">
                            {row.competitorHas ? (
                              <CheckCircle className="h-4 w-4 text-slate-400 dark:text-slate-500" />
                            ) : (
                              <XCircle className="h-4 w-4 text-slate-400 dark:text-slate-500" />
                            )}
                          </span>
                          <span className="text-sm text-slate-500 dark:text-slate-400">{row.competitor}</span>
                        </div>
                      </td>
                      <td className="px-6 py-5">
                        <div className="flex items-start gap-2.5">
                          <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-100 dark:bg-emerald-500/15">
                            <CheckCircle className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                          </span>
                          <span className="text-sm font-medium text-slate-800 dark:text-slate-100">{row.certtracker}</span>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className="mt-4 text-center text-xs text-slate-400 dark:text-slate-500">
            Competitor details based on publicly available listings as of October 2026 and may change.
          </p>
        </div>
      </section>

      {/* Why switch */}
      <section className="bg-white py-20 dark:bg-slate-950 sm:py-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <SectionHead
            pill="Why small businesses switch"
            title="Why Small Businesses Choose CertTracker Over Certemy"
            lede="Enterprise power you don't need, at enterprise prices you shouldn't pay."
          />
          <div className="mt-12 grid gap-5 md:grid-cols-2">
            {switchReasons.map((reason) => (
              <SoftCard key={reason.title} className="p-7">
                <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">{reason.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-500 dark:text-slate-400">{reason.description}</p>
              </SoftCard>
            ))}
          </div>
        </div>
      </section>

      <FaqSection
        faqs={faqs}
        lede="Straight answers about pricing, fit, and when Certemy is actually the right call."
      />

      {/* Industry links */}
      <section className="bg-white pb-20 dark:bg-slate-950 sm:pb-24">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
          <p className="text-sm font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
            CertTracker for your industry
          </p>
          <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
            {industryLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-5 py-2.5 text-sm font-bold text-slate-700 shadow-soft transition-colors hover:border-indigo-300 hover:text-indigo-700 dark:border-white/10 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-indigo-400/40 dark:hover:text-indigo-300"
              >
                {link.label}
                <ArrowRight className="h-4 w-4" />
              </Link>
            ))}
          </div>
          <p className="mt-6 text-sm text-slate-500 dark:text-slate-400">
            Prefer to see it first?{' '}
            <Link href="/demo" className="font-bold text-indigo-600 hover:underline dark:text-indigo-400">
              Watch the interactive demo
            </Link>
          </p>
        </div>
      </section>

      <PageCTA
        title="Skip the Demo — Start Tracking Today, Free for 14 Days"
        copy="Sign up in minutes, import your spreadsheet, and see your compliance picture by tomorrow. No credit card, no sales call."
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
              { '@type': 'ListItem', position: 2, name: 'Compare', item: 'https://getcerttracker.com/compare' },
              { '@type': 'ListItem', position: 3, name: 'vs Certemy' },
            ],
          }),
        }}
      />
    </>
  )
}

import type { Metadata } from 'next'
import Link from 'next/link'
import { CheckCircle2, Database, ExternalLink, KeyRound, LockKeyhole, Mail, Server, ShieldCheck } from 'lucide-react'
import { Navbar } from '@/components/marketing/navbar'
import { Footer } from '@/components/marketing/footer'
import { PageHero, PageCTA, SectionHead, SoftCard, Pill } from '@/components/marketing/soft'

const url = 'https://getcerttracker.com/security'

export const metadata: Metadata = {
  title: 'Security & Trust Center | CertTracker',
  description: 'Review CertTracker security controls, infrastructure providers, subprocessors, data practices, and responsible disclosure contact.',
  alternates: { canonical: url },
  openGraph: {
    title: 'CertTracker Security & Trust Center',
    description: 'A transparent overview of current security controls, data handling, subprocessors, and compliance scope.',
    url,
    type: 'website',
  },
}

const controls = [
  { icon: LockKeyhole, tint: 'bg-blue-100 text-blue-600 dark:bg-blue-500/15 dark:text-blue-400', title: 'Encryption', copy: 'HTTPS/TLS protects data in transit. Our managed cloud providers encrypt stored application data at rest.' },
  { icon: Database, tint: 'bg-emerald-100 text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-400', title: 'Tenant isolation', copy: 'Database row-level security and company-scoped queries separate customer records between organizations.' },
  { icon: KeyRound, tint: 'bg-violet-100 text-violet-600 dark:bg-violet-500/15 dark:text-violet-400', title: 'Access controls', copy: 'Application roles limit administrative actions. Sensitive service credentials remain server-side and are not exposed to browsers.' },
  { icon: Server, tint: 'bg-amber-100 text-amber-600 dark:bg-amber-500/15 dark:text-amber-400', title: 'Managed infrastructure', copy: 'The application runs on Vercel with authentication and PostgreSQL data services provided by Supabase.' },
]

const providers = [
  ['Vercel', 'Application hosting and delivery', 'https://vercel.com/security'],
  ['Supabase', 'Authentication, database, and file storage', 'https://supabase.com/security'],
  ['Paddle', 'Subscription billing and payment processing', 'https://www.paddle.com/legal/data'],
  ['Resend', 'Transactional email and reminders', 'https://resend.com/legal/privacy-policy'],
  ['Twilio', 'SMS reminders when enabled', 'https://www.twilio.com/en-us/legal/privacy'],
  ['Google Analytics', 'Aggregated website usage analytics', 'https://policies.google.com/privacy'],
]

export default function SecurityPage() {
  const breadcrumb = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://getcerttracker.com/' },
      { '@type': 'ListItem', position: 2, name: 'Security & Trust', item: url },
    ],
  }

  return (
    <>
      <Navbar />
      <main id="main-content">
        <PageHero
          pill={<Pill><ShieldCheck className="h-3.5 w-3.5" />Security &amp; Trust Center</Pill>}
          title="Clear controls. Honest claims."
          lede="CertTracker handles employee certification and training records. This page explains how the product protects that data, which providers support the service, and the current limits of our compliance program."
          primaryCta={{ label: 'Start free trial', href: '/signup' }}
          secondaryCta={{ label: 'Read privacy policy', href: '/privacy' }}
        >
          <p className="mt-4 text-sm font-medium text-slate-400 dark:text-slate-500">Last reviewed September 20, 2026</p>
        </PageHero>

        <section className="bg-white py-20 sm:py-28 dark:bg-slate-950">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <SectionHead
              pill="Controls"
              title="How we protect your data"
              lede="Concrete practices, documented in plain language — no vague promises."
            />
            <div className="mt-14 grid gap-5 md:grid-cols-2">
              {controls.map(({ icon: Icon, tint, title, copy }) => (
                <SoftCard key={title} className="p-7">
                  <span className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl ${tint}`}><Icon className="h-6 w-6" /></span>
                  <h2 className="mt-5 text-xl font-extrabold text-slate-900 dark:text-white">{title}</h2>
                  <p className="mt-2 leading-7 text-slate-500 dark:text-slate-400">{copy}</p>
                </SoftCard>
              ))}
            </div>

            <div className="mt-20 grid gap-10 lg:grid-cols-[.8fr_1.2fr] lg:items-start">
              <SectionHead
                align="left"
                pill="Service providers"
                title="Current subprocessors"
                lede="These providers may process limited data to deliver CertTracker. Payment card information is collected and processed by Paddle, not stored by CertTracker."
              />
              <div className="overflow-hidden rounded-[1.75rem] border border-slate-100 bg-white shadow-soft dark:border-white/10 dark:bg-slate-900">
                <div className="divide-y divide-slate-100 dark:divide-white/10">
                  {providers.map(([name, purpose, href]) => (
                    <a key={name} href={href} target="_blank" rel="noopener noreferrer" className="flex items-center justify-between gap-4 px-6 py-4 transition hover:bg-indigo-50/50 dark:hover:bg-white/5">
                      <div><p className="font-bold text-slate-900 dark:text-white">{name}</p><p className="mt-0.5 text-sm text-slate-500">{purpose}</p></div>
                      <ExternalLink className="h-4 w-4 shrink-0 text-slate-300 dark:text-slate-600" />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-slate-50/70 py-20 sm:py-28 dark:bg-slate-900/40">
          <div className="mx-auto grid max-w-6xl gap-6 px-4 sm:px-6 lg:grid-cols-2">
            <SoftCard hover={false} className="p-8">
              <h2 className="text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white">Data practices</h2>
              <ul className="mt-6 space-y-4 text-[15px] leading-6 text-slate-600 dark:text-slate-300">
                {['Customers control the employee and training records they enter.', 'Account owners can export records and request account deletion.', 'Certification files are stored in customer-scoped paths with access policies.', 'Customer data is not sold for advertising.', 'Patient health information should not be stored in CertTracker.'].map(item => <li key={item} className="flex gap-3"><CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-500" />{item}</li>)}
              </ul>
            </SoftCard>
            <SoftCard hover={false} className="border-amber-100 bg-amber-50/60 p-8 dark:border-amber-500/20 dark:bg-amber-500/5">
              <h2 className="text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white">Compliance scope</h2>
              <p className="mt-4 leading-7 text-slate-600 dark:text-slate-300">CertTracker helps organize records; it does not certify an organization&rsquo;s compliance or replace legal, regulatory, or security advice. CertTracker does not currently claim SOC 2, ISO 27001, or HIPAA certification. We will publish evidence here as our assurance program develops.</p>
              <p className="mt-4 leading-7 text-slate-600 dark:text-slate-300">Templates are operational starting points. Customers should confirm applicable requirements with their regulator, counsel, insurer, or accrediting body.</p>
            </SoftCard>
          </div>
        </section>

        <section className="bg-white py-20 sm:py-24 dark:bg-slate-950">
          <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
            <SectionHead
              pill="Responsible disclosure"
              title="Security questions or disclosures"
              lede="Report a suspected vulnerability or request security information by email. Please include enough detail for us to reproduce and investigate the issue."
            />
            <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
              <a href="mailto:support@getcerttracker.com?subject=Security%20question" className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 px-7 py-3.5 text-sm font-bold text-white shadow-glow-blue transition-transform hover:-translate-y-0.5">
                <Mail className="h-4 w-4" />Email security contact
              </a>
              <Link href="/privacy" className="inline-flex items-center justify-center rounded-full border border-slate-200 bg-white/80 px-7 py-3.5 text-sm font-bold text-slate-800 shadow-soft transition-colors hover:border-slate-300 dark:border-white/15 dark:bg-slate-900/80 dark:text-slate-100 dark:hover:border-white/25">
                Read privacy policy
              </Link>
            </div>
          </div>
        </section>

        <PageCTA
          title="Trust starts with a trial"
          copy="See the security practices in action with your own records — free for 14 days, no credit card required."
        />
      </main>
      <Footer />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
    </>
  )
}

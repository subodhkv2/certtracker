import type { Metadata } from 'next'
import Link from 'next/link'
import { CheckCircle2, Database, ExternalLink, KeyRound, LockKeyhole, Mail, Server, ShieldCheck } from 'lucide-react'
import { Navbar } from '@/components/marketing/navbar'
import { Footer } from '@/components/marketing/footer'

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
  { icon: LockKeyhole, title: 'Encryption', copy: 'HTTPS/TLS protects data in transit. Our managed cloud providers encrypt stored application data at rest.' },
  { icon: Database, title: 'Tenant isolation', copy: 'Database row-level security and company-scoped queries separate customer records between organizations.' },
  { icon: KeyRound, title: 'Access controls', copy: 'Application roles limit administrative actions. Sensitive service credentials remain server-side and are not exposed to browsers.' },
  { icon: Server, title: 'Managed infrastructure', copy: 'The application runs on Vercel with authentication and PostgreSQL data services provided by Supabase.' },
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
        <section className="border-b border-slate-200 bg-slate-950 py-20 text-white dark:border-white/10">
          <div className="mx-auto max-w-5xl px-4 text-center sm:px-6">
            <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-500/15 text-blue-300 ring-1 ring-blue-400/20"><ShieldCheck className="h-7 w-7" /></div>
            <p className="text-sm font-semibold uppercase tracking-[.2em] text-blue-300">Security &amp; Trust Center</p>
            <h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">Clear controls. Honest claims.</h1>
            <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-slate-300">CertTracker handles employee certification and training records. This page explains how the product protects that data, which providers support the service, and the current limits of our compliance program.</p>
            <p className="mt-4 text-sm text-slate-400">Last reviewed September 20, 2026</p>
          </div>
        </section>

        <section className="bg-white py-20 dark:bg-slate-950">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="grid gap-5 md:grid-cols-2">{controls.map(({ icon: Icon, title, copy }) => <div key={title} className="rounded-2xl border border-slate-200 p-6 dark:border-white/10 dark:bg-slate-900"><div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600 dark:bg-blue-500/10 dark:text-blue-300"><Icon className="h-5 w-5" /></div><h2 className="mt-5 text-xl font-semibold">{title}</h2><p className="mt-2 leading-7 text-slate-600 dark:text-slate-300">{copy}</p></div>)}</div>

            <div className="mt-16 grid gap-10 lg:grid-cols-[.8fr_1.2fr]">
              <div><p className="text-sm font-semibold uppercase tracking-[.16em] text-blue-600">Service providers</p><h2 className="mt-3 text-3xl font-bold tracking-tight">Current subprocessors</h2><p className="mt-4 leading-7 text-slate-600 dark:text-slate-300">These providers may process limited data to deliver CertTracker. Payment card information is collected and processed by Paddle, not stored by CertTracker.</p></div>
              <div className="overflow-hidden rounded-2xl border border-slate-200 dark:border-white/10"><div className="divide-y divide-slate-200 dark:divide-white/10">{providers.map(([name, purpose, href]) => <a key={name} href={href} target="_blank" rel="noopener noreferrer" className="flex items-center justify-between gap-4 bg-white px-5 py-4 transition hover:bg-slate-50 dark:bg-slate-900 dark:hover:bg-slate-800"><div><p className="font-semibold">{name}</p><p className="mt-1 text-sm text-slate-500">{purpose}</p></div><ExternalLink className="h-4 w-4 shrink-0 text-slate-400" /></a>)}</div></div>
            </div>
          </div>
        </section>

        <section className="bg-slate-50 py-20 dark:bg-slate-900/50"><div className="mx-auto grid max-w-6xl gap-6 px-4 sm:px-6 lg:grid-cols-2"><div className="rounded-3xl border border-slate-200 bg-white p-7 dark:border-white/10 dark:bg-slate-900"><h2 className="text-2xl font-bold">Data practices</h2><ul className="mt-6 space-y-4 text-sm leading-6 text-slate-600 dark:text-slate-300">{['Customers control the employee and training records they enter.', 'Account owners can export records and request account deletion.', 'Certification files are stored in customer-scoped paths with access policies.', 'Customer data is not sold for advertising.', 'Patient health information should not be stored in CertTracker.'].map(item => <li key={item} className="flex gap-3"><CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-500" />{item}</li>)}</ul></div><div className="rounded-3xl border border-amber-200 bg-amber-50 p-7 dark:border-amber-500/20 dark:bg-amber-500/5"><h2 className="text-2xl font-bold">Compliance scope</h2><p className="mt-4 leading-7 text-slate-700 dark:text-slate-300">CertTracker helps organize records; it does not certify an organization’s compliance or replace legal, regulatory, or security advice. CertTracker does not currently claim SOC 2, ISO 27001, or HIPAA certification. We will publish evidence here as our assurance program develops.</p><p className="mt-4 leading-7 text-slate-700 dark:text-slate-300">Templates are operational starting points. Customers should confirm applicable requirements with their regulator, counsel, insurer, or accrediting body.</p></div></div></section>

        <section className="bg-white py-20 dark:bg-slate-950"><div className="mx-auto max-w-4xl px-4 text-center sm:px-6"><Mail className="mx-auto h-8 w-8 text-blue-600" /><h2 className="mt-4 text-3xl font-bold">Security questions or disclosures</h2><p className="mx-auto mt-4 max-w-2xl leading-7 text-slate-600 dark:text-slate-300">Report a suspected vulnerability or request security information by email. Please include enough detail for us to reproduce and investigate the issue.</p><div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row"><a href="mailto:support@getcerttracker.com?subject=Security%20question" className="rounded-xl bg-blue-600 px-5 py-3 font-semibold text-white hover:bg-blue-700">Email security contact</a><Link href="/privacy" className="rounded-xl border border-slate-300 px-5 py-3 font-semibold hover:border-blue-300 hover:text-blue-700 dark:border-white/15">Read privacy policy</Link></div></div></section>
      </main>
      <Footer />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
    </>
  )
}

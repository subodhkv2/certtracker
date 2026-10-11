import Link from 'next/link'
import type { Metadata } from 'next'
import { Navbar } from '@/components/marketing/navbar'
import { Footer } from '@/components/marketing/footer'
import { PageHero, PageCTA, SoftCard, Pill } from '@/components/marketing/soft'
import { LiveChatButton } from './live-chat-button'
import { Mail, Clock, ArrowRight, Shield, MessageCircle } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Contact Us | CertTracker',
  description: 'Get CertTracker product guidance, explore the interactive demo, or email support@getcerttracker.com.',
  alternates: {
    canonical: 'https://getcerttracker.com/contact',
  },
  openGraph: {
    title: 'Contact Us | CertTracker',
    description: 'Explore CertTracker with a self-service demo or email our support team.',
    url: 'https://getcerttracker.com/contact',
  },
  keywords: ['CertTracker support', 'contact CertTracker', 'certification tracking help'],
}

type ContactPageProps = {
  searchParams: Promise<{ intent?: string | string[] }>
}

export default async function ContactPage({ searchParams }: ContactPageProps) {
  const params = await searchParams
  const intent = Array.isArray(params.intent) ? params.intent[0] : params.intent
  const isDriverComplianceGapCheck = intent === 'driver-compliance-gap-check'
  const emailHref = isDriverComplianceGapCheck
    ? 'mailto:support@getcerttracker.com?subject=Free%20Driver%20Compliance%20Gap%20Check&body=Company%20name%3A%0AFleet%20size%3A%0AStates%20operated%20in%3A%0AWhat%20you%20currently%20use%20to%20track%20driver%20documents%3A%0A%0AI%20would%20like%20a%20free%20Driver%20Compliance%20Gap%20Check.'
    : 'mailto:support@getcerttracker.com'

  return (
    <>
      <Navbar />
      <main>
        <PageHero
          pill={<Pill><MessageCircle className="h-3.5 w-3.5" />{isDriverComplianceGapCheck ? 'Free Driver Compliance Gap Check' : 'Get in touch'}</Pill>}
          title={isDriverComplianceGapCheck ? 'Find your driver compliance gaps' : <>We&rsquo;d love to hear from you</>}
          lede={isDriverComplianceGapCheck
            ? 'Email a few fleet details and we will help you identify the driver records, expiry dates, and renewal workflows to check first. No purchase required.'
            : 'Whether you have a question about features, pricing, or just want to say hello — our team is ready to help.'}
          primaryCta={{ label: <><Mail className="h-4 w-4" />Email support</>, href: emailHref }}
          secondaryCta={{ label: 'Explore the demo', href: '/demo' }}
        />

        <section className="bg-white pb-20 sm:pb-28 dark:bg-slate-950">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-5 sm:grid-cols-3">
              <a href={emailHref} className="block">
                <SoftCard className="h-full p-8 text-center">
                  <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-100 text-blue-600 dark:bg-blue-500/15 dark:text-blue-400">
                    <Mail className="h-7 w-7" />
                  </span>
                  <h3 className="mt-5 text-lg font-extrabold text-slate-900 dark:text-white">{isDriverComplianceGapCheck ? 'Request your check' : 'Email us'}</h3>
                  <p className="mt-1 text-sm font-bold text-indigo-600 dark:text-indigo-400">support@getcerttracker.com</p>
                  <p className="mt-2 text-xs text-slate-400 dark:text-slate-500">{isDriverComplianceGapCheck ? 'A pre-filled request opens in your email app' : 'Typical response within one business day'}</p>
                </SoftCard>
              </a>

              <LiveChatButton />

              <SoftCard hover={false} className="p-8 text-center">
                <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-violet-100 text-violet-600 dark:bg-violet-500/15 dark:text-violet-400">
                  <Clock className="h-7 w-7" />
                </span>
                <h3 className="mt-5 text-lg font-extrabold text-slate-900 dark:text-white">Business hours</h3>
                <p className="mt-1 text-sm font-semibold text-slate-600 dark:text-slate-300">Monday – Friday</p>
                <p className="mt-2 text-xs text-slate-400 dark:text-slate-500">Email support for customers and trials</p>
              </SoftCard>
            </div>

            <div className="mesh-cta relative mt-10 overflow-hidden rounded-[2rem] p-10 text-center text-white shadow-soft-lg sm:p-12">
              <div className="animate-floaty pointer-events-none absolute -left-10 top-6 h-36 w-36 rounded-full bg-white/15 blur-2xl" />
              <div className="relative">
                <Shield className="mx-auto mb-4 h-9 w-9 text-indigo-200" />
                <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">{isDriverComplianceGapCheck ? 'Want to see the workflow first?' : 'Ready to get started?'}</h2>
                <p className="mx-auto mb-7 mt-3 max-w-md text-indigo-100">
                  {isDriverComplianceGapCheck ? 'Explore the driver certification workflow, then start a 14-day trial when you are ready. No credit card required.' : 'Try the Starter plan free for 14 days. No credit card required.'}
                </p>
                <Link
                  href={isDriverComplianceGapCheck ? '/demo?view=certifications&industry=trucking&source=trucking-gap-check' : '/signup'}
                  className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-extrabold text-indigo-700 shadow-soft-lg transition-transform hover:-translate-y-0.5"
                >
                  {isDriverComplianceGapCheck ? 'See the driver workflow' : 'Start free trial'} <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        <PageCTA
          title="Questions? We answer every email personally."
          copy="No bots, no ticket queues — just the team that built CertTracker."
        />
      </main>

      <Footer />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'ContactPage',
            name: 'Contact CertTracker',
            url: 'https://getcerttracker.com/contact',
            mainEntity: {
              '@type': 'Organization',
              name: 'CertTracker',
              url: 'https://getcerttracker.com',
              email: 'support@getcerttracker.com',
              contactPoint: {
                '@type': 'ContactPoint',
                contactType: 'customer support',
                email: 'support@getcerttracker.com',
                availableLanguage: 'English',
              },
            },
          }),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://getcerttracker.com' },
              { '@type': 'ListItem', position: 2, name: 'Contact', item: 'https://getcerttracker.com/contact' },
            ],
          }),
        }}
      />
    </>
  )
}

import Link from 'next/link'
import type { Metadata } from 'next'
import { Navbar } from '@/components/marketing/navbar'
import { Footer } from '@/components/marketing/footer'
import { LiveChatButton } from './live-chat-button'
import { Mail, Clock, ArrowRight, Shield } from 'lucide-react'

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
        <section className="py-20 bg-gradient-to-b from-blue-50/60 via-white to-white dark:from-blue-950/30 dark:via-slate-900 dark:to-slate-900">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-14">
              <span className="inline-block bg-blue-50 dark:bg-blue-500/10 text-blue-700 dark:text-blue-300 text-xs font-semibold px-3 py-1 rounded-full border border-blue-100 dark:border-blue-500/20 mb-4">
                {isDriverComplianceGapCheck ? 'Free Driver Compliance Gap Check' : 'Get in Touch'}
              </span>
              <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white">
                {isDriverComplianceGapCheck ? 'Find Your Driver Compliance Gaps' : <>We&rsquo;d Love to Hear From You</>}
              </h1>
              <p className="mt-4 text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
                {isDriverComplianceGapCheck
                  ? 'Email a few fleet details and we will help you identify the driver records, expiry dates, and renewal workflows to check first. No purchase required.'
                  : 'Whether you have a question about features, pricing, or just want to say hello — our team is ready to help.'}
              </p>
            </div>

            <div className="grid sm:grid-cols-3 gap-6 mb-16">
              <a
                href={emailHref}
                className="bg-white dark:bg-slate-900 rounded-2xl p-7 border border-gray-100 dark:border-white/10 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 text-center group"
              >
                <div className="h-14 w-14 rounded-2xl bg-blue-50 dark:bg-blue-500/10 flex items-center justify-center mx-auto mb-4 group-hover:bg-blue-100 dark:group-hover:bg-blue-500/20 transition-colors">
                  <Mail className="h-7 w-7 text-blue-600" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">{isDriverComplianceGapCheck ? 'Request Your Check' : 'Email Us'}</h3>
                <p className="text-sm text-blue-600 font-medium">support@getcerttracker.com</p>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">{isDriverComplianceGapCheck ? 'A pre-filled request opens in your email app' : 'Typical response within one business day'}</p>
              </a>

              <LiveChatButton />

              <div className="bg-white dark:bg-slate-900 rounded-2xl p-7 border border-gray-100 dark:border-white/10 shadow-sm text-center">
                <div className="h-14 w-14 rounded-2xl bg-purple-50 dark:bg-purple-500/10 flex items-center justify-center mx-auto mb-4">
                  <Clock className="h-7 w-7 text-purple-600" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">Business Hours</h3>
                <p className="text-sm text-gray-600 dark:text-gray-300 font-medium">Monday – Friday</p>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">Email support for customers and trials</p>
              </div>
            </div>

            <div className="bg-gradient-to-br from-slate-900 to-slate-950 rounded-2xl p-10 text-center text-white relative overflow-hidden">
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(59,130,246,0.15),transparent_60%)]" />
              <div className="relative">
                <Shield className="h-8 w-8 mx-auto mb-4 text-blue-400" />
                <h2 className="text-2xl font-bold mb-3">{isDriverComplianceGapCheck ? 'Want to See the Workflow First?' : 'Ready to Get Started?'}</h2>
                <p className="text-slate-400 mb-6 max-w-md mx-auto">
                  {isDriverComplianceGapCheck ? 'Explore the driver certification workflow, then start a 14-day trial when you are ready. No credit card required.' : 'Try the Starter plan free for 14 days. No credit card required.'}
                </p>
                <Link
                  href={isDriverComplianceGapCheck ? '/demo?view=certifications&industry=trucking&source=trucking-gap-check' : '/signup'}
                  className="inline-flex items-center gap-2 bg-blue-600 text-white font-semibold px-7 py-3.5 rounded-xl hover:bg-blue-500 transition-colors shadow-lg shadow-blue-600/25"
                >
                  {isDriverComplianceGapCheck ? 'See the Driver Workflow' : 'Start Free Trial'} <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </section>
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

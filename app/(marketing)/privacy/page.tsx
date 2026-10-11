import type { Metadata } from 'next'
import { Navbar } from '@/components/marketing/navbar'
import { Footer } from '@/components/marketing/footer'
import { Pill } from '@/components/marketing/soft'

export const metadata: Metadata = {
  title: 'Privacy Policy | CertTracker',
  description: 'Learn what data CertTracker collects, how it is used, which service providers support the product, and how to request access or deletion.',
  alternates: {
    canonical: 'https://getcerttracker.com/privacy',
  },
}

export default function PrivacyPage() {
  return (
    <>
      <Navbar />
      <div className="mesh-hero relative overflow-hidden pt-32 pb-14 sm:pt-40 sm:pb-16">
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-b from-transparent to-white dark:to-slate-950" />
        <div className="relative mx-auto max-w-3xl px-4 text-center sm:px-6">
          <Pill>Legal</Pill>
          <h1 className="mt-5 text-4xl font-black tracking-tight text-slate-900 sm:text-5xl dark:text-white">
            Privacy Policy
          </h1>
          <p className="mt-4 text-sm font-medium text-slate-400 dark:text-slate-500">Last updated: September 20, 2026</p>
        </div>
      </div>

      <main className="bg-white pb-24 dark:bg-slate-950">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <div className="rounded-[2rem] border border-slate-100 bg-white p-8 shadow-soft sm:p-12 dark:border-white/10 dark:bg-slate-900">
            <div className="space-y-9 text-[15px] leading-relaxed text-slate-600 dark:text-slate-300">
              <section>
                <h2 className="mb-3 text-xl font-extrabold tracking-tight text-slate-900 dark:text-white">1. Introduction</h2>
                <p>CertTracker (&quot;we,&quot; &quot;our,&quot; or &quot;us&quot;) operates the getcerttracker.com website and CertTracker application. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use our service.</p>
              </section>

              <section>
                <h2 className="mb-3 text-xl font-extrabold tracking-tight text-slate-900 dark:text-white">2. Information We Collect</h2>
                <div className="space-y-3">
                  <p><strong className="font-bold text-slate-800 dark:text-slate-200">Account Information:</strong> When you create an account, we collect your name, email address, company name, and industry.</p>
                  <p><strong className="font-bold text-slate-800 dark:text-slate-200">Employee Data:</strong> You may input employee names, email addresses, phone numbers, job titles, locations, and employee IDs into the platform.</p>
                  <p><strong className="font-bold text-slate-800 dark:text-slate-200">Certification Data:</strong> You may input certification types, issue dates, expiry dates, and upload certification documents (PDFs, images).</p>
                  <p><strong className="font-bold text-slate-800 dark:text-slate-200">Usage Data:</strong> We automatically collect information about how you interact with our service, including IP address, browser type, pages visited, and timestamps.</p>
                  <p><strong className="font-bold text-slate-800 dark:text-slate-200">Payment Information:</strong> Payment processing is handled by Paddle. We do not store your credit card details on our servers.</p>
                </div>
              </section>

              <section>
                <h2 className="mb-3 text-xl font-extrabold tracking-tight text-slate-900 dark:text-white">3. How We Use Your Information</h2>
                <p>We use your information to:</p>
                <ul className="mt-3 list-disc space-y-2 pl-6">
                  <li>Provide and maintain our certification tracking service</li>
                  <li>Send automated expiry reminder notifications via email and SMS</li>
                  <li>Generate compliance reports on your behalf</li>
                  <li>Process payments and manage your subscription</li>
                  <li>Communicate with you about service updates and support</li>
                  <li>Improve our service and develop new features</li>
                </ul>
              </section>

              <section>
                <h2 className="mb-3 text-xl font-extrabold tracking-tight text-slate-900 dark:text-white">4. Data Storage &amp; Security</h2>
                <p>Application data is stored using Supabase and protected with controls that include:</p>
                <ul className="mt-3 list-disc space-y-2 pl-6">
                  <li>HTTPS/TLS encryption for data in transit</li>
                  <li>Managed cloud encryption at rest</li>
                  <li>Row-level security policies ensuring data isolation between companies</li>
                  <li>Role-based application access</li>
                  <li>Restricted administrative access for support and operations</li>
                </ul>
                <p className="mt-4">Our current controls, subprocessors, and compliance scope are described on the <a href="/security" className="font-medium text-indigo-600 hover:underline dark:text-indigo-400">Security &amp; Trust page</a>.</p>
              </section>

              <section>
                <h2 className="mb-3 text-xl font-extrabold tracking-tight text-slate-900 dark:text-white">5. Data Sharing</h2>
                <p>We do not sell, trade, or rent your personal information to third parties. We may share your information only with:</p>
                <ul className="mt-3 list-disc space-y-2 pl-6">
                  <li><strong className="font-bold text-slate-800 dark:text-slate-200">Payment Processor:</strong> Paddle processes payments on our behalf</li>
                  <li><strong className="font-bold text-slate-800 dark:text-slate-200">Infrastructure:</strong> Vercel and Supabase host the website, application, and database</li>
                  <li><strong className="font-bold text-slate-800 dark:text-slate-200">Email/SMS Providers:</strong> Resend and Twilio deliver messages when those features are used</li>
                  <li><strong className="font-bold text-slate-800 dark:text-slate-200">Analytics:</strong> Google Analytics helps us understand website usage</li>
                  <li><strong className="font-bold text-slate-800 dark:text-slate-200">Legal Requirements:</strong> When required by law, subpoena, or government request</li>
                </ul>
              </section>

              <section>
                <h2 className="mb-3 text-xl font-extrabold tracking-tight text-slate-900 dark:text-white">6. Your Rights</h2>
                <p>You have the right to:</p>
                <ul className="mt-3 list-disc space-y-2 pl-6">
                  <li><strong className="font-bold text-slate-800 dark:text-slate-200">Access:</strong> Request a copy of the personal data we hold about you</li>
                  <li><strong className="font-bold text-slate-800 dark:text-slate-200">Correction:</strong> Update or correct inaccurate information</li>
                  <li><strong className="font-bold text-slate-800 dark:text-slate-200">Deletion:</strong> Request deletion of your account and associated data</li>
                  <li><strong className="font-bold text-slate-800 dark:text-slate-200">Export:</strong> Download your data in CSV format from the Reports section</li>
                  <li><strong className="font-bold text-slate-800 dark:text-slate-200">Opt-out:</strong> Unsubscribe from marketing communications at any time</li>
                </ul>
              </section>

              <section>
                <h2 className="mb-3 text-xl font-extrabold tracking-tight text-slate-900 dark:text-white">7. California Privacy Rights (CCPA)</h2>
                <p>If you are a California resident, you have additional rights under the California Consumer Privacy Act (CCPA), including the right to know what personal information we collect, the right to request deletion, and the right to opt-out of the sale of personal information. We do not sell personal information.</p>
              </section>

              <section>
                <h2 className="mb-3 text-xl font-extrabold tracking-tight text-slate-900 dark:text-white">8. Cookies</h2>
                <p>We use essential cookies to maintain authentication and Google Analytics cookies to understand website usage. We do not use advertising or retargeting cookies. See our Cookie Policy for details.</p>
              </section>

              <section>
                <h2 className="mb-3 text-xl font-extrabold tracking-tight text-slate-900 dark:text-white">9. Data Retention</h2>
                <p>We retain your data for as long as your account is active. Upon account deletion, we remove your personal data and employee records within 30 days. Anonymized usage data may be retained for analytics purposes.</p>
              </section>

              <section>
                <h2 className="mb-3 text-xl font-extrabold tracking-tight text-slate-900 dark:text-white">10. Changes to This Policy</h2>
                <p>We may update this Privacy Policy from time to time. We will notify you of any material changes by posting the updated policy on this page and updating the &quot;Last updated&quot; date.</p>
              </section>

              <section>
                <h2 className="mb-3 text-xl font-extrabold tracking-tight text-slate-900 dark:text-white">11. Contact Us</h2>
                <p>If you have questions about this Privacy Policy or your data, contact us at:</p>
                <p className="mt-2"><strong className="font-bold text-slate-800 dark:text-slate-200">Email:</strong> <a href="mailto:support@getcerttracker.com" className="font-medium text-indigo-600 hover:underline dark:text-indigo-400">support@getcerttracker.com</a></p>
                <p className="mt-1"><strong className="font-bold text-slate-800 dark:text-slate-200">Website:</strong> <a href="https://getcerttracker.com" className="font-medium text-indigo-600 hover:underline dark:text-indigo-400">getcerttracker.com</a></p>
              </section>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </>
  )
}

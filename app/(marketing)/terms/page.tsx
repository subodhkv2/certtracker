import type { Metadata } from 'next'
import { Navbar } from '@/components/marketing/navbar'
import { Footer } from '@/components/marketing/footer'
import { Pill } from '@/components/marketing/soft'

export const metadata: Metadata = {
  title: 'Terms of Service | CertTracker',
  description: 'CertTracker terms of service. 14-day free trial, 30-day money-back guarantee, cancel anytime.',
  alternates: {
    canonical: 'https://getcerttracker.com/terms',
  },
}

export default function TermsPage() {
  return (
    <>
      <Navbar />
      <div className="mesh-hero relative overflow-hidden pt-32 pb-14 sm:pt-40 sm:pb-16">
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-b from-transparent to-white dark:to-slate-950" />
        <div className="relative mx-auto max-w-3xl px-4 text-center sm:px-6">
          <Pill>Legal</Pill>
          <h1 className="mt-5 text-4xl font-black tracking-tight text-slate-900 sm:text-5xl dark:text-white">
            Terms of Service
          </h1>
          <p className="mt-4 text-sm font-medium text-slate-400 dark:text-slate-500">Last updated: May 10, 2026</p>
        </div>
      </div>

      <main className="bg-white pb-24 dark:bg-slate-950">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <div className="rounded-[2rem] border border-slate-100 bg-white p-8 shadow-soft sm:p-12 dark:border-white/10 dark:bg-slate-900">
            <div className="space-y-9 text-[15px] leading-relaxed text-slate-600 dark:text-slate-300">
              <section>
                <h2 className="mb-3 text-xl font-extrabold tracking-tight text-slate-900 dark:text-white">1. Acceptance of Terms</h2>
                <p>By accessing or using CertTracker (&quot;the Service&quot;), you agree to be bound by these Terms of Service. If you are using the Service on behalf of a company or organization, you represent that you have authority to bind that entity to these terms.</p>
              </section>

              <section>
                <h2 className="mb-3 text-xl font-extrabold tracking-tight text-slate-900 dark:text-white">2. Description of Service</h2>
                <p>CertTracker is a cloud-based software platform that helps businesses track employee certifications, send automated expiry reminders, and generate compliance reports. The Service is provided on a subscription basis with various plan tiers.</p>
              </section>

              <section>
                <h2 className="mb-3 text-xl font-extrabold tracking-tight text-slate-900 dark:text-white">3. Account Registration</h2>
                <p>To use the Service, you must create an account with accurate and complete information. You are responsible for maintaining the confidentiality of your login credentials and for all activity under your account. You must notify us immediately of any unauthorized use.</p>
              </section>

              <section>
                <h2 className="mb-3 text-xl font-extrabold tracking-tight text-slate-900 dark:text-white">4. Free Trial</h2>
                <p>New accounts receive a 14-day free trial with access to core features. No credit card is required for the trial. At the end of the trial period, your account will remain active in read-only mode until you upgrade to a paid plan. Your data will be preserved for 90 days after the trial ends.</p>
              </section>

              <section>
                <h2 className="mb-3 text-xl font-extrabold tracking-tight text-slate-900 dark:text-white">5. Subscription &amp; Payment</h2>
                <p>Paid plans are billed monthly. Prices are listed on our pricing page and are subject to change with 30 days&apos; notice. Payments are processed securely through Paddle. All fees are in US Dollars (USD) and are non-refundable except as described in our Refund Policy below.</p>
              </section>

              <section>
                <h2 className="mb-3 text-xl font-extrabold tracking-tight text-slate-900 dark:text-white">6. Refund Policy</h2>
                <p>We offer a 30-day money-back guarantee on new subscriptions only. If you are not satisfied with the Service within the first 30 days of your paid subscription, contact us at support@getcerttracker.com for a full refund. Refunds are not available after the 30-day period.</p>
              </section>

              <section>
                <h2 className="mb-3 text-xl font-extrabold tracking-tight text-slate-900 dark:text-white">7. Cancellation</h2>
                <p>You may cancel your subscription at any time from the Settings page. Upon cancellation, you will retain full access until the end of the current billing period. After that, your account will become read-only, and your data will be preserved for 90 days after cancellation. To delete your account and all data, contact support.</p>
              </section>

              <section>
                <h2 className="mb-3 text-xl font-extrabold tracking-tight text-slate-900 dark:text-white">8. Your Data</h2>
                <p>You retain ownership of all data you input into CertTracker, including employee records, certification data, and uploaded documents. We do not claim any intellectual property rights over your content. You may export your data at any time using the CSV export feature.</p>
              </section>

              <section>
                <h2 className="mb-3 text-xl font-extrabold tracking-tight text-slate-900 dark:text-white">9. Acceptable Use</h2>
                <p>You agree not to use the Service to:</p>
                <ul className="mt-3 list-disc space-y-2 pl-6">
                  <li>Violate any applicable laws or regulations</li>
                  <li>Upload malicious files or content</li>
                  <li>Attempt to access other users&apos; data</li>
                  <li>Reverse engineer or extract the source code of the Service</li>
                  <li>Use the Service for any purpose other than its intended business use</li>
                </ul>
              </section>

              <section>
                <h2 className="mb-3 text-xl font-extrabold tracking-tight text-slate-900 dark:text-white">10. Service Availability</h2>
                <p>We work to keep the Service reliable and available. We do not currently offer a contractual uptime service-level agreement, and we cannot guarantee uninterrupted availability. Scheduled maintenance will be communicated in advance when practical.</p>
              </section>

              <section>
                <h2 className="mb-3 text-xl font-extrabold tracking-tight text-slate-900 dark:text-white">11. Disclaimer</h2>
                <p>CertTracker is a tracking and reminder tool. It is not a substitute for professional legal, regulatory, or compliance advice. While we help you monitor certification expirations, you are ultimately responsible for ensuring your business meets all applicable regulatory requirements. We are not liable for fines, penalties, or losses resulting from expired certifications.</p>
              </section>

              <section>
                <h2 className="mb-3 text-xl font-extrabold tracking-tight text-slate-900 dark:text-white">12. Limitation of Liability</h2>
                <p>To the maximum extent permitted by law, CertTracker shall not be liable for any indirect, incidental, special, consequential, or punitive damages, including but not limited to loss of profits, data, or business opportunities, arising from your use of the Service. Our total liability shall not exceed the amount you paid us in the 12 months preceding the claim.</p>
              </section>

              <section>
                <h2 className="mb-3 text-xl font-extrabold tracking-tight text-slate-900 dark:text-white">13. Changes to Terms</h2>
                <p>We reserve the right to modify these Terms at any time. Material changes will be communicated via email or through the Service. Continued use of the Service after changes constitutes acceptance of the updated Terms.</p>
              </section>

              <section>
                <h2 className="mb-3 text-xl font-extrabold tracking-tight text-slate-900 dark:text-white">14. Governing Law</h2>
                <p>These Terms shall be governed by and construed in accordance with the laws of the State of California, United States, without regard to conflict of law principles.</p>
              </section>

              <section>
                <h2 className="mb-3 text-xl font-extrabold tracking-tight text-slate-900 dark:text-white">15. Contact</h2>
                <p>For questions about these Terms, contact us at:</p>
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

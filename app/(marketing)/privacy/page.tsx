import type { Metadata } from 'next'
import { Navbar } from '@/components/marketing/navbar'
import { Footer } from '@/components/marketing/footer'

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
      <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Privacy Policy</h1>
        <p className="text-sm text-gray-500 dark:text-gray-400 mb-8">Last updated: September 20, 2026</p>

        <div className="prose prose-gray dark:prose-invert max-w-none space-y-6 text-gray-700 dark:text-gray-200 text-sm leading-relaxed">
          <section>
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white mt-8 mb-3">1. Introduction</h2>
            <p>CertTracker (&quot;we,&quot; &quot;our,&quot; or &quot;us&quot;) operates the getcerttracker.com website and CertTracker application. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use our service.</p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white mt-8 mb-3">2. Information We Collect</h2>
            <p><strong>Account Information:</strong> When you create an account, we collect your name, email address, company name, and industry.</p>
            <p><strong>Employee Data:</strong> You may input employee names, email addresses, phone numbers, job titles, locations, and employee IDs into the platform.</p>
            <p><strong>Certification Data:</strong> You may input certification types, issue dates, expiry dates, and upload certification documents (PDFs, images).</p>
            <p><strong>Usage Data:</strong> We automatically collect information about how you interact with our service, including IP address, browser type, pages visited, and timestamps.</p>
            <p><strong>Payment Information:</strong> Payment processing is handled by Paddle. We do not store your credit card details on our servers.</p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white mt-8 mb-3">3. How We Use Your Information</h2>
            <p>We use your information to:</p>
            <ul className="list-disc pl-6 space-y-1">
              <li>Provide and maintain our certification tracking service</li>
              <li>Send automated expiry reminder notifications via email and SMS</li>
              <li>Generate compliance reports on your behalf</li>
              <li>Process payments and manage your subscription</li>
              <li>Communicate with you about service updates and support</li>
              <li>Improve our service and develop new features</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white mt-8 mb-3">4. Data Storage & Security</h2>
            <p>Application data is stored using Supabase and protected with controls that include:</p>
            <ul className="list-disc pl-6 space-y-1">
              <li>HTTPS/TLS encryption for data in transit</li>
              <li>Managed cloud encryption at rest</li>
              <li>Row-level security policies ensuring data isolation between companies</li>
              <li>Role-based application access</li>
              <li>Restricted administrative access for support and operations</li>
            </ul>
            <p className="mt-3">Our current controls, subprocessors, and compliance scope are described on the <a href="/security" className="text-blue-600 dark:text-blue-400 hover:underline">Security &amp; Trust page</a>.</p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white mt-8 mb-3">5. Data Sharing</h2>
            <p>We do not sell, trade, or rent your personal information to third parties. We may share your information only with:</p>
            <ul className="list-disc pl-6 space-y-1">
              <li><strong>Payment Processor:</strong> Paddle processes payments on our behalf</li>
              <li><strong>Infrastructure:</strong> Vercel and Supabase host the website, application, and database</li>
              <li><strong>Email/SMS Providers:</strong> Resend and Twilio deliver messages when those features are used</li>
              <li><strong>Analytics:</strong> Google Analytics helps us understand website usage</li>
              <li><strong>Legal Requirements:</strong> When required by law, subpoena, or government request</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white mt-8 mb-3">6. Your Rights</h2>
            <p>You have the right to:</p>
            <ul className="list-disc pl-6 space-y-1">
              <li><strong>Access:</strong> Request a copy of the personal data we hold about you</li>
              <li><strong>Correction:</strong> Update or correct inaccurate information</li>
              <li><strong>Deletion:</strong> Request deletion of your account and associated data</li>
              <li><strong>Export:</strong> Download your data in CSV format from the Reports section</li>
              <li><strong>Opt-out:</strong> Unsubscribe from marketing communications at any time</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white mt-8 mb-3">7. California Privacy Rights (CCPA)</h2>
            <p>If you are a California resident, you have additional rights under the California Consumer Privacy Act (CCPA), including the right to know what personal information we collect, the right to request deletion, and the right to opt-out of the sale of personal information. We do not sell personal information.</p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white mt-8 mb-3">8. Cookies</h2>
            <p>We use essential cookies to maintain authentication and Google Analytics cookies to understand website usage. We do not use advertising or retargeting cookies. See our Cookie Policy for details.</p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white mt-8 mb-3">9. Data Retention</h2>
            <p>We retain your data for as long as your account is active. Upon account deletion, we remove your personal data and employee records within 30 days. Anonymized usage data may be retained for analytics purposes.</p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white mt-8 mb-3">10. Changes to This Policy</h2>
            <p>We may update this Privacy Policy from time to time. We will notify you of any material changes by posting the updated policy on this page and updating the &quot;Last updated&quot; date.</p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white mt-8 mb-3">11. Contact Us</h2>
            <p>If you have questions about this Privacy Policy or your data, contact us at:</p>
            <p><strong>Email:</strong> <a href="mailto:support@getcerttracker.com" className="text-blue-600 dark:text-blue-400 hover:underline">support@getcerttracker.com</a></p>
            <p><strong>Website:</strong> <a href="https://getcerttracker.com" className="text-blue-600 dark:text-blue-400 hover:underline">getcerttracker.com</a></p>
          </section>
        </div>
      </main>

      <Footer />
    </>
  )
}

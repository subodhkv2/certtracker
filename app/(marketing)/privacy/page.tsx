import Link from 'next/link'
import type { Metadata } from 'next'
import { Shield } from 'lucide-react'
import { Footer } from '@/components/marketing/footer'

export const metadata: Metadata = {
  title: 'Privacy Policy | CertTracker',
  description: 'Learn how CertTracker collects, uses, and protects your data. CCPA compliant. 256-bit encryption. No data selling.',
  alternates: {
    canonical: 'https://getcerttracker.com/privacy',
  },
}

export default function PrivacyPage() {
  return (
    <>
      <nav className="bg-white border-b border-gray-100 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2">
            <Shield className="h-7 w-7 text-blue-600" />
            <span className="text-xl font-bold text-gray-900">CertTracker</span>
          </Link>
        </div>
      </nav>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Privacy Policy</h1>
        <p className="text-sm text-gray-500 mb-8">Last updated: May 10, 2026</p>

        <div className="prose prose-gray max-w-none space-y-6 text-gray-700 text-sm leading-relaxed">
          <section>
            <h2 className="text-lg font-semibold text-gray-900 mt-8 mb-3">1. Introduction</h2>
            <p>CertTracker (&quot;we,&quot; &quot;our,&quot; or &quot;us&quot;) operates the getcerttracker.com website and CertTracker application. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use our service.</p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900 mt-8 mb-3">2. Information We Collect</h2>
            <p><strong>Account Information:</strong> When you create an account, we collect your name, email address, company name, and industry.</p>
            <p><strong>Employee Data:</strong> You may input employee names, email addresses, phone numbers, job titles, locations, and employee IDs into the platform.</p>
            <p><strong>Certification Data:</strong> You may input certification types, issue dates, expiry dates, and upload certification documents (PDFs, images).</p>
            <p><strong>Usage Data:</strong> We automatically collect information about how you interact with our service, including IP address, browser type, pages visited, and timestamps.</p>
            <p><strong>Payment Information:</strong> Payment processing is handled by Lemon Squeezy. We do not store your credit card details on our servers.</p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900 mt-8 mb-3">3. How We Use Your Information</h2>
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
            <h2 className="text-lg font-semibold text-gray-900 mt-8 mb-3">4. Data Storage & Security</h2>
            <p>Your data is stored on Supabase infrastructure (built on PostgreSQL) with enterprise-grade security measures including:</p>
            <ul className="list-disc pl-6 space-y-1">
              <li>256-bit SSL/TLS encryption for all data in transit</li>
              <li>Encryption at rest for stored data</li>
              <li>Row-level security policies ensuring data isolation between companies</li>
              <li>Regular automated backups</li>
              <li>Access controls limiting data access to authorized personnel only</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900 mt-8 mb-3">5. Data Sharing</h2>
            <p>We do not sell, trade, or rent your personal information to third parties. We may share your information only with:</p>
            <ul className="list-disc pl-6 space-y-1">
              <li><strong>Payment Processor:</strong> Lemon Squeezy processes payments on our behalf</li>
              <li><strong>Email/SMS Providers:</strong> To deliver reminder notifications</li>
              <li><strong>Legal Requirements:</strong> When required by law, subpoena, or government request</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900 mt-8 mb-3">6. Your Rights</h2>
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
            <h2 className="text-lg font-semibold text-gray-900 mt-8 mb-3">7. California Privacy Rights (CCPA)</h2>
            <p>If you are a California resident, you have additional rights under the California Consumer Privacy Act (CCPA), including the right to know what personal information we collect, the right to request deletion, and the right to opt-out of the sale of personal information. We do not sell personal information.</p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900 mt-8 mb-3">8. Cookies</h2>
            <p>We use essential cookies to maintain your session and authentication state. We do not use third-party tracking cookies or advertising cookies.</p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900 mt-8 mb-3">9. Data Retention</h2>
            <p>We retain your data for as long as your account is active. Upon account deletion, we remove your personal data and employee records within 30 days. Anonymized usage data may be retained for analytics purposes.</p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900 mt-8 mb-3">10. Changes to This Policy</h2>
            <p>We may update this Privacy Policy from time to time. We will notify you of any material changes by posting the updated policy on this page and updating the &quot;Last updated&quot; date.</p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900 mt-8 mb-3">11. Contact Us</h2>
            <p>If you have questions about this Privacy Policy or your data, contact us at:</p>
            <p><strong>Email:</strong> <a href="mailto:support@getcerttracker.com" className="text-blue-600 hover:underline">support@getcerttracker.com</a></p>
            <p><strong>Website:</strong> <a href="https://getcerttracker.com" className="text-blue-600 hover:underline">getcerttracker.com</a></p>
          </section>
        </div>
      </div>

      <Footer />
    </>
  )
}

import Link from 'next/link'
import type { Metadata } from 'next'
import { Shield } from 'lucide-react'
import { Footer } from '@/components/marketing/footer'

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
      <nav className="bg-white border-b border-gray-100 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2">
            <Shield className="h-7 w-7 text-blue-600" />
            <span className="text-xl font-bold text-gray-900">CertTracker</span>
          </Link>
        </div>
      </nav>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Terms of Service</h1>
        <p className="text-sm text-gray-500 mb-8">Last updated: May 10, 2026</p>

        <div className="prose prose-gray max-w-none space-y-6 text-gray-700 text-sm leading-relaxed">
          <section>
            <h2 className="text-lg font-semibold text-gray-900 mt-8 mb-3">1. Acceptance of Terms</h2>
            <p>By accessing or using CertTracker (&quot;the Service&quot;), you agree to be bound by these Terms of Service. If you are using the Service on behalf of a company or organization, you represent that you have authority to bind that entity to these terms.</p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900 mt-8 mb-3">2. Description of Service</h2>
            <p>CertTracker is a cloud-based software platform that helps businesses track employee certifications, send automated expiry reminders, and generate compliance reports. The Service is provided on a subscription basis with various plan tiers.</p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900 mt-8 mb-3">3. Account Registration</h2>
            <p>To use the Service, you must create an account with accurate and complete information. You are responsible for maintaining the confidentiality of your login credentials and for all activity under your account. You must notify us immediately of any unauthorized use.</p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900 mt-8 mb-3">4. Free Trial</h2>
            <p>New accounts receive a 14-day free trial with access to core features and up to 10 employees. No credit card is required for the trial. At the end of the trial period, your account will remain active in read-only mode until you upgrade to a paid plan. Your data will be preserved for 90 days after the trial ends.</p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900 mt-8 mb-3">5. Subscription & Payment</h2>
            <p>Paid plans are billed monthly. Prices are listed on our pricing page and are subject to change with 30 days&apos; notice. Payments are processed securely through Lemon Squeezy. All fees are in US Dollars (USD) and are non-refundable except as described in our Refund Policy below.</p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900 mt-8 mb-3">6. Refund Policy</h2>
            <p>We offer a 30-day money-back guarantee on all paid plans. If you are not satisfied with the Service within the first 30 days of your paid subscription, contact us at support@getcerttracker.com for a full refund. Refunds are not available after the 30-day period.</p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900 mt-8 mb-3">7. Cancellation</h2>
            <p>You may cancel your subscription at any time from the Settings page. Upon cancellation, your account will be downgraded to the trial tier at the end of the current billing period. You will retain access to your data. To delete your account and all data, contact support.</p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900 mt-8 mb-3">8. Your Data</h2>
            <p>You retain ownership of all data you input into CertTracker, including employee records, certification data, and uploaded documents. We do not claim any intellectual property rights over your content. You may export your data at any time using the CSV export feature.</p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900 mt-8 mb-3">9. Acceptable Use</h2>
            <p>You agree not to use the Service to:</p>
            <ul className="list-disc pl-6 space-y-1">
              <li>Violate any applicable laws or regulations</li>
              <li>Upload malicious files or content</li>
              <li>Attempt to access other users&apos; data</li>
              <li>Reverse engineer or extract the source code of the Service</li>
              <li>Use the Service for any purpose other than its intended business use</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900 mt-8 mb-3">10. Service Availability</h2>
            <p>We strive to maintain 99.9% uptime for the Service. However, we do not guarantee uninterrupted availability and are not liable for any downtime or service interruptions. Scheduled maintenance will be communicated in advance when possible.</p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900 mt-8 mb-3">11. Disclaimer</h2>
            <p>CertTracker is a tracking and reminder tool. It is not a substitute for professional legal, regulatory, or compliance advice. While we help you monitor certification expirations, you are ultimately responsible for ensuring your business meets all applicable regulatory requirements. We are not liable for fines, penalties, or losses resulting from expired certifications.</p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900 mt-8 mb-3">12. Limitation of Liability</h2>
            <p>To the maximum extent permitted by law, CertTracker shall not be liable for any indirect, incidental, special, consequential, or punitive damages, including but not limited to loss of profits, data, or business opportunities, arising from your use of the Service. Our total liability shall not exceed the amount you paid us in the 12 months preceding the claim.</p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900 mt-8 mb-3">13. Changes to Terms</h2>
            <p>We reserve the right to modify these Terms at any time. Material changes will be communicated via email or through the Service. Continued use of the Service after changes constitutes acceptance of the updated Terms.</p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900 mt-8 mb-3">14. Governing Law</h2>
            <p>These Terms shall be governed by and construed in accordance with the laws of the State of California, United States, without regard to conflict of law principles.</p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900 mt-8 mb-3">15. Contact</h2>
            <p>For questions about these Terms, contact us at:</p>
            <p><strong>Email:</strong> <a href="mailto:support@getcerttracker.com" className="text-blue-600 hover:underline">support@getcerttracker.com</a></p>
            <p><strong>Website:</strong> <a href="https://getcerttracker.com" className="text-blue-600 hover:underline">getcerttracker.com</a></p>
          </section>
        </div>
      </div>

      <Footer />
    </>
  )
}

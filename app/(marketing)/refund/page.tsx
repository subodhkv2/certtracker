import Link from 'next/link'
import type { Metadata } from 'next'
import { Shield } from 'lucide-react'
import { Footer } from '@/components/marketing/footer'

export const metadata: Metadata = {
  title: 'Refund Policy | CertTracker',
  description: 'CertTracker refund policy. 30-day money-back guarantee on all paid plans. Cancel anytime, no questions asked.',
  alternates: {
    canonical: 'https://getcerttracker.com/refund',
  },
}

export default function RefundPage() {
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
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Refund Policy</h1>
        <p className="text-sm text-gray-500 mb-8">Last updated: May 31, 2026</p>

        <div className="prose prose-gray max-w-none space-y-6 text-gray-700 text-sm leading-relaxed">
          <section>
            <h2 className="text-lg font-semibold text-gray-900 mt-8 mb-3">30-Day Money-Back Guarantee</h2>
            <p>
              We offer a <strong>30-day money-back guarantee</strong> on all paid plans. If you are not satisfied
              with CertTracker for any reason within the first 30 days of your paid subscription, contact us
              and we will issue a full refund — no questions asked.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900 mt-8 mb-3">How to Request a Refund</h2>
            <p>To request a refund, simply email us at:</p>
            <p className="mt-2">
              <a href="mailto:support@getcerttracker.com" className="text-blue-600 underline">
                support@getcerttracker.com
              </a>
            </p>
            <p className="mt-2">
              Include your account email address and the reason for your refund request (optional).
              We will process your refund within <strong>5–10 business days</strong>. The refund will be
              returned to your original payment method.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900 mt-8 mb-3">Eligibility</h2>
            <ul className="list-disc pl-5 space-y-2">
              <li>Refund requests must be made within 30 days of your first paid subscription payment.</li>
              <li>The 30-day guarantee applies to new subscriptions only. Renewals and subsequent billing cycles are not eligible for a refund under this policy.</li>
              <li>If you cancel your subscription after the 30-day window, you will retain access until the end of your current billing period but will not receive a refund for that period.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900 mt-8 mb-3">Free Trial</h2>
            <p>
              CertTracker offers a <strong>14-day free trial</strong> on all plans. No credit card is required
              to start your trial. You will not be charged unless you voluntarily upgrade to a paid plan.
              There is nothing to refund for the free trial period.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900 mt-8 mb-3">Cancellation</h2>
            <p>
              You can cancel your subscription at any time from your{' '}
              <Link href="/settings#billing" className="text-blue-600 underline">account settings</Link>.
              Upon cancellation:
            </p>
            <ul className="list-disc pl-5 space-y-2 mt-2">
              <li>You will retain full access to CertTracker until the end of your current billing period.</li>
              <li>Your account will be downgraded to the free trial tier after the billing period ends.</li>
              <li>Your data (employees, certifications, documents) will be preserved and accessible if you choose to resubscribe.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900 mt-8 mb-3">Annual Plans</h2>
            <p>
              For annual subscriptions, the 30-day money-back guarantee applies from the date of purchase.
              If you request a refund within the first 30 days, you will receive a full refund of the annual
              payment. After 30 days, annual plans are non-refundable, but you may cancel to prevent renewal.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900 mt-8 mb-3">Exceptions</h2>
            <p>
              Refunds may be denied in cases of abuse, including but not limited to creating multiple accounts
              to repeatedly claim the money-back guarantee, or using the service in violation of our{' '}
              <Link href="/terms" className="text-blue-600 underline">Terms of Service</Link>.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900 mt-8 mb-3">Contact Us</h2>
            <p>
              If you have any questions about our refund policy, please contact us at{' '}
              <a href="mailto:support@getcerttracker.com" className="text-blue-600 underline">
                support@getcerttracker.com
              </a>.
            </p>
          </section>
        </div>
      </div>

      <Footer />
    </>
  )
}

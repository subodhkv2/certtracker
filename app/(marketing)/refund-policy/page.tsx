import Link from 'next/link'
import type { Metadata } from 'next'
import { Navbar } from '@/components/marketing/navbar'
import { Footer } from '@/components/marketing/footer'
import { Pill } from '@/components/marketing/soft'
import { RefundRequestForm } from '@/components/marketing/refund-request-form'

export const metadata: Metadata = {
  title: 'Refund Policy | CertTracker',
  description: 'CertTracker refund policy. 30-day money-back guarantee on new subscriptions only. Cancel anytime, no questions asked.',
  alternates: {
    canonical: 'https://getcerttracker.com/refund-policy',
  },
}

export default function RefundPage() {
  return (
    <>
      <Navbar />
      <div className="mesh-hero relative overflow-hidden pt-32 pb-14 sm:pt-40 sm:pb-16">
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-b from-transparent to-white dark:to-slate-950" />
        <div className="relative mx-auto max-w-3xl px-4 text-center sm:px-6">
          <Pill>Legal</Pill>
          <h1 className="mt-5 text-4xl font-black tracking-tight text-slate-900 sm:text-5xl dark:text-white">
            Refund Policy
          </h1>
          <p className="mt-4 text-sm font-medium text-slate-400 dark:text-slate-500">Last updated: May 31, 2026</p>
        </div>
      </div>

      <main className="bg-white pb-24 dark:bg-slate-950">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <div className="rounded-[2rem] border border-slate-100 bg-white p-8 shadow-soft sm:p-12 dark:border-white/10 dark:bg-slate-900">
            <div className="space-y-9 text-[15px] leading-relaxed text-slate-600 dark:text-slate-300">
              <section>
                <h2 className="mb-3 text-xl font-extrabold tracking-tight text-slate-900 dark:text-white">30-Day Money-Back Guarantee</h2>
                <p>
                  We offer a <strong className="font-bold text-slate-800 dark:text-slate-200">30-day money-back guarantee</strong> on new subscriptions only. If you are not satisfied
                  with CertTracker for any reason within the first 30 days of your paid subscription, contact us
                  and we will issue a full refund — no questions asked.
                </p>
              </section>

              <section>
                <h2 className="mb-3 text-xl font-extrabold tracking-tight text-slate-900 dark:text-white">How to Request a Refund</h2>
                <p>To request a refund, simply email us at:</p>
                <p className="mt-3">
                  <a href="mailto:support@getcerttracker.com" className="font-medium text-indigo-600 hover:underline dark:text-indigo-400">
                    support@getcerttracker.com
                  </a>
                </p>
                <p className="mt-3">
                  Include your account email address and the reason for your refund request (optional).
                  We will process your refund within <strong className="font-bold text-slate-800 dark:text-slate-200">5–10 business days</strong>. The refund will be
                  returned to your original payment method.
                </p>
                <RefundRequestForm />
              </section>

              <section>
                <h2 className="mb-3 text-xl font-extrabold tracking-tight text-slate-900 dark:text-white">Eligibility</h2>
                <ul className="list-disc space-y-2 pl-6">
                  <li>Refund requests must be made within 30 days of your first paid subscription payment.</li>
                  <li>The 30-day guarantee applies to new subscriptions only. Renewals and subsequent billing cycles are not eligible for a refund under this policy.</li>
                  <li>If you cancel your subscription after the 30-day window, you will retain access until the end of your current billing period but will not receive a refund for that period.</li>
                </ul>
              </section>

              <section>
                <h2 className="mb-3 text-xl font-extrabold tracking-tight text-slate-900 dark:text-white">Free Trial</h2>
                <p>
                  CertTracker offers a <strong className="font-bold text-slate-800 dark:text-slate-200">14-day free trial</strong> on all plans. No credit card is required
                  to start your trial. You will not be charged unless you voluntarily upgrade to a paid plan.
                  There is nothing to refund for the free trial period.
                </p>
              </section>

              <section>
                <h2 className="mb-3 text-xl font-extrabold tracking-tight text-slate-900 dark:text-white">Cancellation</h2>
                <p>
                  You can cancel your subscription at any time from your{' '}
                  <Link href="/settings#billing" className="font-medium text-indigo-600 hover:underline dark:text-indigo-400">account settings</Link>.
                  Upon cancellation:
                </p>
                <ul className="mt-3 list-disc space-y-2 pl-6">
                  <li>You will retain full access to CertTracker until the end of your current billing period.</li>
                  <li>Your account will become read-only after the billing period ends.</li>
                  <li>Your data (employees, certifications, documents) will be preserved for 90 days after cancellation, and accessible if you choose to resubscribe within that period.</li>
                </ul>
              </section>

              <section>
                <h2 className="mb-3 text-xl font-extrabold tracking-tight text-slate-900 dark:text-white">Annual Plans</h2>
                <p>
                  For annual subscriptions, the 30-day money-back guarantee applies from the date of purchase.
                  If you request a refund within the first 30 days, you will receive a full refund of the annual
                  payment. After 30 days, annual plans are non-refundable, but you may cancel to prevent renewal.
                </p>
              </section>

              <section>
                <h2 className="mb-3 text-xl font-extrabold tracking-tight text-slate-900 dark:text-white">Exceptions</h2>
                <p>
                  Refunds may be denied in cases of abuse, including but not limited to creating multiple accounts
                  to repeatedly claim the money-back guarantee, or using the service in violation of our{' '}
                  <Link href="/terms" className="font-medium text-indigo-600 hover:underline dark:text-indigo-400">Terms of Service</Link>.
                </p>
                <p>
                  Duplicate charges or charges caused by a CertTracker system error are refunded in full.
                </p>
              </section>

              <section>
                <h2 className="mb-3 text-xl font-extrabold tracking-tight text-slate-900 dark:text-white">Contact Us</h2>
                <p>
                  If you have any questions about our refund policy, please contact us at{' '}
                  <a href="mailto:support@getcerttracker.com" className="font-medium text-indigo-600 hover:underline dark:text-indigo-400">
                    support@getcerttracker.com
                  </a>.
                </p>
              </section>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </>
  )
}

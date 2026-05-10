'use client'

import { useState } from 'react'
import { Plus, Minus } from 'lucide-react'

const faqs = [
  {
    q: 'How long does setup take?',
    a: 'Most teams are up and running in under 15 minutes. Add your employees, pick cert types from our industry templates, enter expiry dates — done. You can also bulk-import via CSV.',
  },
  {
    q: 'Can I import my existing employee list?',
    a: 'Yes. Upload a CSV with employee names, emails, phone numbers, and job titles. We\'ll create all the records instantly and auto-assign employee IDs.',
  },
  {
    q: 'What happens when a certification is about to expire?',
    a: 'We send automatic reminders at 90, 60, 30, and 7 days before expiry via email. Pro and Business plans also get SMS reminders. You\'ll never be caught off guard.',
  },
  {
    q: 'Is my data secure?',
    a: 'Absolutely. All data is encrypted with 256-bit SSL in transit and at rest. We use Supabase (built on PostgreSQL) with row-level security, hosted on enterprise-grade infrastructure with 99.9% uptime SLA.',
  },
  {
    q: 'Can I cancel anytime?',
    a: 'Yes, no contracts or commitments. Cancel anytime from your settings page. We also offer a 30-day money-back guarantee — if you\'re not satisfied, we\'ll refund your payment, no questions asked.',
  },
  {
    q: 'Do you support my industry?',
    a: 'CertTracker comes with pre-built templates for Trucking (CDL, DOT, HAZMAT), Construction (OSHA, fall protection), Healthcare (nursing, HIPAA), Food Service (handler permits, ServSafe), and Manufacturing. You can also create custom cert types for any industry.',
  },
]

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  return (
    <section id="faq" className="py-16 bg-white">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900">
            Frequently Asked Questions
          </h2>
          <p className="mt-4 text-lg text-gray-600">
            Everything you need to know before getting started
          </p>
        </div>
        <div className="divide-y divide-gray-200">
          {faqs.map((faq, i) => (
            <div key={i}>
              <button
                id={`faq-btn-${i}`}
                aria-expanded={openIndex === i}
                aria-controls={`faq-panel-${i}`}
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full flex items-center justify-between py-5 text-left"
              >
                <span className="font-medium text-gray-900 pr-4">{faq.q}</span>
                {openIndex === i ? (
                  <Minus className="h-5 w-5 text-blue-600 shrink-0" />
                ) : (
                  <Plus className="h-5 w-5 text-gray-400 shrink-0" />
                )}
              </button>
              {openIndex === i && (
                <div
                  id={`faq-panel-${i}`}
                  role="region"
                  aria-labelledby={`faq-btn-${i}`}
                >
                  <p className="pb-5 text-gray-600 leading-relaxed">
                    {faq.a}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

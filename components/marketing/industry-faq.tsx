'use client'

import { useState } from 'react'
import { Plus, Minus } from 'lucide-react'

interface IndustryFAQItem {
  q: string
  a: string
}

export function IndustryFAQ({ faqs }: { faqs: IndustryFAQItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  return (
    <div className="space-y-3">
      {faqs.map((faq, i) => (
        <div key={i} className="border border-gray-200 dark:border-white/10 rounded-lg overflow-hidden">
          <button
            onClick={() => setOpenIndex(openIndex === i ? null : i)}
            className="w-full flex items-center justify-between px-5 py-4 text-left hover:bg-gray-50 dark:hover:bg-white/5 transition-colors"
          >
            <span className="font-medium text-gray-900 dark:text-white pr-4">{faq.q}</span>
            {openIndex === i ? (
              <Minus className="h-4 w-4 text-gray-400 dark:text-gray-500 shrink-0" />
            ) : (
              <Plus className="h-4 w-4 text-gray-400 dark:text-gray-500 shrink-0" />
            )}
          </button>
          {openIndex === i && (
            <div className="px-5 pb-4 text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
              {faq.a}
            </div>
          )}
        </div>
      ))}
    </div>
  )
}

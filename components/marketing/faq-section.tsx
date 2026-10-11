import { SectionHead } from '@/components/marketing/soft'
import { ChevronDown } from 'lucide-react'

/** Visible FAQ accordion (no JS needed) + data for JSON-LD. Server-component safe. */
export function FaqSection({
  faqs,
  pill = 'FAQ',
  title = 'Frequently Asked Questions',
  lede,
}: {
  faqs: { q: string; a: string }[]
  pill?: string
  title?: string
  lede?: string
}) {
  return (
    <section className="bg-white py-20 dark:bg-slate-950 sm:py-24">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <SectionHead pill={pill} title={title} lede={lede} />
        <div className="mt-12 space-y-4">
          {faqs.map((faq) => (
            <details
              key={faq.q}
              className="group rounded-3xl border border-slate-100 bg-white shadow-soft dark:border-white/10 dark:bg-slate-900 [&[open]]:border-indigo-200 dark:[&[open]]:border-indigo-400/30"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-6 py-5 text-left text-base font-extrabold text-slate-900 dark:text-white [&::-webkit-details-marker]:hidden">
                {faq.q}
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-indigo-50 text-indigo-600 transition-transform group-open:rotate-180 dark:bg-indigo-500/15 dark:text-indigo-300">
                  <ChevronDown className="h-4 w-4" />
                </span>
              </summary>
              <p className="px-6 pb-6 text-sm leading-relaxed text-slate-500 dark:text-slate-400">{faq.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}

/** JSON-LD script for the FAQ section. */
export function FaqJsonLd({ faqs }: { faqs: { q: string; a: string }[] }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: faqs.map((faq) => ({
            '@type': 'Question',
            name: faq.q,
            acceptedAnswer: { '@type': 'Answer', text: faq.a },
          })),
        }),
      }}
    />
  )
}

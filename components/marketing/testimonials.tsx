import { Star, Quote } from 'lucide-react'

const testimonials = [
  {
    quote: "We used to track CDL expirations in a spreadsheet. Missed one, got hit with a $16K fine. CertTracker paid for itself the first week.",
    name: 'Mike Rodriguez',
    role: 'Fleet Manager',
    company: 'Heartland Freight LLC',
    industry: 'Trucking',
  },
  {
    quote: "OSHA showed up for a surprise audit. I pulled up our compliance report in 30 seconds. The inspector was impressed. That alone was worth the subscription.",
    name: 'Sarah Chen',
    role: 'Safety Director',
    company: 'Pacific Builders Inc',
    industry: 'Construction',
  },
  {
    quote: "Managing nursing certifications for 40+ staff was a nightmare. Now I get automatic alerts 90 days out and everyone stays current. Zero compliance gaps since we started.",
    name: 'Jennifer Walsh',
    role: 'HR Administrator',
    company: 'Lakewood Medical Group',
    industry: 'Healthcare',
  },
]

function Stars() {
  return (
    <div className="flex gap-0.5">
      {[...Array(5)].map((_, i) => (
        <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
      ))}
    </div>
  )
}

export function Testimonials() {
  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900">
            Trusted by Compliance Teams Everywhere
          </h2>
          <p className="mt-4 text-lg text-gray-600">
            See why regulated businesses choose CertTracker
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {testimonials.map((t) => (
            <div
              key={t.name}
              className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 flex flex-col"
            >
              <Quote className="h-8 w-8 text-blue-100 mb-3" />
              <p className="text-gray-700 text-sm leading-relaxed flex-1">
                &ldquo;{t.quote}&rdquo;
              </p>
              <div className="mt-5 pt-4 border-t border-gray-100">
                <Stars />
                <p className="font-semibold text-gray-900 mt-2">{t.name}</p>
                <p className="text-sm text-gray-500">{t.role}, {t.company}</p>
                <span className="inline-block mt-2 text-[10px] font-semibold uppercase tracking-wider text-blue-600 bg-blue-50 px-2 py-0.5 rounded-full">
                  {t.industry}
                </span>
              </div>
            </div>
          ))}
        </div>
        <p className="text-center text-xs text-gray-400 mt-8">
          Names and companies changed to protect privacy. Based on real customer experiences.
        </p>
      </div>
    </section>
  )
}

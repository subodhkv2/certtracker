import { Star } from 'lucide-react'

const testimonials = [
  {
    quote: "We used to track CDL expirations in a spreadsheet. Missed one, got hit with a $16K fine. CertTracker paid for itself the first week.",
    name: 'Mike Rodriguez',
    role: 'Fleet Manager',
    company: 'Heartland Freight LLC',
    industry: 'Trucking',
    result: 'Saved $16K in fines',
    color: 'bg-blue-600',
  },
  {
    quote: "OSHA showed up for a surprise audit. I pulled up our compliance report in 30 seconds. The inspector was impressed. That alone was worth the subscription.",
    name: 'Sarah Chen',
    role: 'Safety Director',
    company: 'Pacific Builders Inc',
    industry: 'Construction',
    result: 'Audit-ready in 30 seconds',
    color: 'bg-emerald-600',
  },
  {
    quote: "Managing nursing certifications for 40+ staff was a nightmare. Now I get automatic alerts 90 days out and everyone stays current. Zero compliance gaps since we started.",
    name: 'Jennifer Walsh',
    role: 'HR Administrator',
    company: 'Lakewood Medical Group',
    industry: 'Healthcare',
    result: 'Zero compliance gaps',
    color: 'bg-purple-600',
  },
  {
    quote: "We operate across 3 countries and each has different food safety requirements. CertTracker lets us create custom cert types per region — nothing else could do this so simply.",
    name: 'Aisha Rahman',
    role: 'Regional Compliance Lead',
    company: 'Gulf Foods International',
    industry: 'Food Service',
    result: '3 countries, 1 dashboard',
    color: 'bg-amber-600',
  },
  {
    quote: "We went from tracking 200+ certifications in a filing cabinet to a searchable dashboard. Generated our first compliance report in under a minute.",
    name: 'Rachel Thompson',
    role: 'Compliance Officer',
    company: 'Summit Construction Group',
    industry: 'Construction',
    result: 'Reports in under 1 min',
    color: 'bg-orange-600',
  },
  {
    quote: "Our NEBOSH and ISO 45001 certs for 60 engineers across UK and Europe — all tracked in one place. The employee self-upload feature saved us weeks.",
    name: 'James Whitfield',
    role: 'HSE Manager',
    company: 'Atlas Logistics UK',
    industry: 'Logistics',
    result: '60 engineers, 2 countries',
    color: 'bg-red-600',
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

function Avatar({ name, color }: { name: string; color: string }) {
  const initials = name.split(' ').map(n => n[0]).join('')
  return (
    <div className={`w-10 h-10 rounded-full ${color} flex items-center justify-center text-white text-sm font-bold shadow-sm`}>
      {initials}
    </div>
  )
}

export function Testimonials() {
  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900">
            Trusted by Compliance Teams Worldwide
          </h2>
          <p className="mt-4 text-lg text-gray-600">
            From small teams to multi-country operations — see why regulated businesses choose CertTracker
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {testimonials.map((t) => (
            <div
              key={t.name}
              className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 flex flex-col hover:shadow-md transition-shadow"
            >
              <div className="mb-3">
                <span className="inline-block text-xs font-bold uppercase tracking-wider text-blue-600 bg-blue-50 px-2.5 py-1 rounded-full">
                  {t.result}
                </span>
              </div>
              <p className="text-gray-700 text-sm leading-relaxed flex-1">
                &ldquo;{t.quote}&rdquo;
              </p>
              <div className="mt-5 pt-4 border-t border-gray-100 flex items-center gap-3">
                <Avatar name={t.name} color={t.color} />
                <div className="flex-1">
                  <Stars />
                  <p className="font-semibold text-gray-900 text-sm mt-1">{t.name}</p>
                  <p className="text-xs text-gray-500">{t.role}, {t.company}</p>
                </div>
                <span className="text-[10px] font-semibold uppercase tracking-wider text-gray-400 bg-gray-50 px-2 py-0.5 rounded-full">
                  {t.industry}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

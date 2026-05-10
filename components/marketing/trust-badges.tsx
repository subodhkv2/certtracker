import { Lock, Server, CreditCard, RefreshCw, DoorOpen } from 'lucide-react'

const badges = [
  { icon: Lock, label: '256-bit SSL Encrypted' },
  { icon: Server, label: '99.9% Uptime Target' },
  { icon: RefreshCw, label: '30-Day Money Back' },
  { icon: CreditCard, label: 'No Credit Card for Trial' },
  { icon: DoorOpen, label: 'Cancel Anytime' },
]

export function TrustBadges() {
  return (
    <section className="py-8 bg-white border-b border-gray-100">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap justify-center gap-6 sm:gap-10">
          {badges.map((badge) => (
            <div key={badge.label} className="flex items-center gap-2 text-gray-400">
              <badge.icon className="h-5 w-5" />
              <span className="text-xs font-medium tracking-wide uppercase">{badge.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

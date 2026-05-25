'use client'

import { useState, useEffect, useRef } from 'react'

const companies = [
  { initials: 'HF', name: 'Heartland Freight', color: 'bg-blue-600' },
  { initials: 'PB', name: 'Pacific Builders', color: 'bg-emerald-600' },
  { initials: 'LM', name: 'Lakewood Medical', color: 'bg-purple-600' },
  { initials: 'SC', name: 'Summit Construction', color: 'bg-orange-600' },
  { initials: 'AL', name: 'Atlas Logistics UK', color: 'bg-red-600' },
  { initials: 'MH', name: 'Meridian Healthcare', color: 'bg-teal-600' },
  { initials: 'GF', name: 'Gulf Foods Dubai', color: 'bg-amber-600' },
  { initials: 'NE', name: 'Northstar Electric', color: 'bg-indigo-600' },
  { initials: 'TP', name: 'TransPacific Cargo', color: 'bg-cyan-600' },
  { initials: 'EM', name: 'EuroMed Clinics', color: 'bg-rose-600' },
]

function useCountUp(target: number, duration = 1500) {
  const [count, setCount] = useState(0)
  const ref = useRef<HTMLDivElement>(null)
  const started = useRef(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !started.current) {
        started.current = true
        const start = performance.now()
        function tick() {
          const elapsed = performance.now() - start
          const progress = Math.min(elapsed / duration, 1)
          const eased = 1 - Math.pow(1 - progress, 3)
          setCount(Math.round(eased * target))
          if (progress < 1) requestAnimationFrame(tick)
        }
        requestAnimationFrame(tick)
      }
    }, { threshold: 0.3 })
    observer.observe(el)
    return () => observer.disconnect()
  }, [target, duration])

  return { count, ref }
}

const stats = [
  { target: 2400, suffix: '+', label: 'Certifications Tracked' },
  { target: 150, suffix: '+', label: 'Companies Worldwide' },
  { target: 20, suffix: '+', label: 'Countries' },
  { target: 999, suffix: '', label: 'Uptime %', format: (n: number) => (n / 10).toFixed(1) + '%' },
]

export function TrustBadges() {
  const counters = stats.map(s => useCountUp(s.target))

  return (
    <section className="py-10 bg-white border-b border-gray-100">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-center text-sm font-medium text-gray-400 uppercase tracking-wider mb-6">
          Trusted by compliance teams worldwide
        </p>
        <div className="flex flex-wrap justify-center gap-4 sm:gap-6 mb-10">
          {companies.map((co) => (
            <div key={co.initials} className="flex items-center gap-2 group" title={co.name}>
              <div className={`w-9 h-9 rounded-full ${co.color} flex items-center justify-center text-white text-xs font-bold shadow-sm`}>
                {co.initials}
              </div>
              <span className="text-sm font-medium text-gray-400 hidden sm:inline group-hover:text-gray-600 transition-colors">
                {co.name}
              </span>
            </div>
          ))}
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 text-center pt-6 border-t border-gray-100">
          {stats.map((stat, i) => (
            <div key={stat.label} ref={counters[i].ref}>
              <div className="text-2xl sm:text-3xl font-bold text-gray-900">
                {stat.format ? stat.format(counters[i].count) : counters[i].count.toLocaleString() + stat.suffix}
              </div>
              <div className="text-sm text-gray-500 mt-1">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

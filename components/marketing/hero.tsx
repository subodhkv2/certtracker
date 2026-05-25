'use client'

import { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Shield, ArrowRight, CheckCircle, AlertTriangle, XCircle } from 'lucide-react'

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

function DashboardPreview() {
  const rows = [
    { name: 'Mike Rodriguez', cert: 'CDL Class A', status: 'valid', expiry: 'Mar 2027', color: 'text-green-600 bg-green-50' },
    { name: 'Sarah Chen', cert: 'OSHA 30-Hour', status: 'expiring', expiry: 'Jul 2026', color: 'text-yellow-600 bg-yellow-50' },
    { name: 'James Wilson', cert: 'DOT Medical', status: 'expired', expiry: 'May 2026', color: 'text-red-600 bg-red-50' },
    { name: 'Lisa Park', cert: 'HAZMAT', status: 'valid', expiry: 'Nov 2027', color: 'text-green-600 bg-green-50' },
  ]

  const StatusIcon = ({ status }: { status: string }) => {
    if (status === 'valid') return <CheckCircle className="h-3.5 w-3.5" />
    if (status === 'expiring') return <AlertTriangle className="h-3.5 w-3.5" />
    return <XCircle className="h-3.5 w-3.5" />
  }

  return (
    <div className="mt-14 max-w-3xl mx-auto animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-500 fill-mode-both">
      <div className="bg-white rounded-xl shadow-2xl shadow-blue-200/50 border border-gray-200 overflow-hidden">
        <div className="bg-gray-50 border-b border-gray-200 px-4 py-2.5 flex items-center gap-2">
          <div className="flex gap-1.5">
            <div className="w-3 h-3 rounded-full bg-red-400" />
            <div className="w-3 h-3 rounded-full bg-yellow-400" />
            <div className="w-3 h-3 rounded-full bg-green-400" />
          </div>
          <span className="text-xs text-gray-400 ml-2 font-medium">CertTracker Dashboard</span>
        </div>
        <div className="p-4">
          <div className="grid grid-cols-4 gap-3 mb-4">
            <div className="bg-blue-50 rounded-lg p-2.5 text-center">
              <div className="text-lg font-bold text-blue-600">47</div>
              <div className="text-[10px] text-blue-500">Employees</div>
            </div>
            <div className="bg-green-50 rounded-lg p-2.5 text-center">
              <div className="text-lg font-bold text-green-600">124</div>
              <div className="text-[10px] text-green-500">Active Certs</div>
            </div>
            <div className="bg-yellow-50 rounded-lg p-2.5 text-center">
              <div className="text-lg font-bold text-yellow-600">8</div>
              <div className="text-[10px] text-yellow-500">Expiring Soon</div>
            </div>
            <div className="bg-red-50 rounded-lg p-2.5 text-center">
              <div className="text-lg font-bold text-red-600">2</div>
              <div className="text-[10px] text-red-500">Expired</div>
            </div>
          </div>
          <table className="w-full text-xs">
            <thead>
              <tr className="text-left text-gray-400 border-b border-gray-100">
                <th className="pb-2 font-medium">Employee</th>
                <th className="pb-2 font-medium hidden sm:table-cell">Certification</th>
                <th className="pb-2 font-medium">Status</th>
                <th className="pb-2 font-medium text-right hidden sm:table-cell">Expiry</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.name} className="border-b border-gray-50 last:border-0">
                  <td className="py-2 font-medium text-gray-700">{row.name}</td>
                  <td className="py-2 text-gray-500 hidden sm:table-cell">{row.cert}</td>
                  <td className="py-2">
                    <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold capitalize ${row.color}`}>
                      <StatusIcon status={row.status} />
                      {row.status === 'expiring' ? 'Expiring Soon' : row.status}
                    </span>
                  </td>
                  <td className="py-2 text-gray-400 text-right hidden sm:table-cell">{row.expiry}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

export function Hero() {
  const fine = useCountUp(16000)
  const days = useCountUp(90)
  const setup = useCountUp(15)
  const uptime = useCountUp(999, 1800)

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-blue-50 via-white to-indigo-50">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-blue-100/40 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-indigo-100/30 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16 text-center">
        <div className="flex justify-center mb-6 animate-in fade-in slide-in-from-bottom-4 duration-700 fill-mode-both">
          <span className="inline-flex items-center gap-2 bg-blue-100 text-blue-700 px-4 py-1.5 rounded-full text-sm font-medium">
            <Shield className="h-4 w-4" />
            Trusted by 150+ businesses in 20+ countries
          </span>
        </div>

        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-gray-900 tracking-tight max-w-4xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-700 delay-150 fill-mode-both">
          Never Get Fined for an{' '}
          <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">Expired Certification</span>{' '}
          Again
        </h1>

        <p className="mt-6 text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-700 delay-300 fill-mode-both">
          CertTracker automatically tracks employee certifications, sends reminders
          before they expire, and generates audit-ready reports. Used by regulated
          businesses worldwide — trucking, construction, healthcare, and food service.
        </p>

        <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center animate-in fade-in slide-in-from-bottom-4 duration-700 delay-500 fill-mode-both">
          <Link href="/signup">
            <Button size="lg" className="text-lg px-8 py-6 shadow-lg shadow-blue-500/25">
              Start Free Trial
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
          <Link href="#how-it-works">
            <Button size="lg" variant="outline" className="text-lg px-8 py-6">
              See How It Works
            </Button>
          </Link>
        </div>

        <p className="mt-4 text-sm text-gray-500 animate-in fade-in duration-700 delay-700 fill-mode-both">
          14-day free trial. No credit card required.
        </p>

        <div className="mt-12 grid grid-cols-2 sm:grid-cols-4 gap-8 max-w-3xl mx-auto">
          <div ref={fine.ref}>
            <div className="text-2xl font-bold text-blue-600">${fine.count.toLocaleString()}+</div>
            <div className="text-sm text-gray-500">Avg fine per violation</div>
          </div>
          <div ref={days.ref}>
            <div className="text-2xl font-bold text-blue-600">{days.count} days</div>
            <div className="text-sm text-gray-500">Advance warning</div>
          </div>
          <div ref={setup.ref}>
            <div className="text-2xl font-bold text-blue-600">{setup.count} min</div>
            <div className="text-sm text-gray-500">Setup time</div>
          </div>
          <div ref={uptime.ref}>
            <div className="text-2xl font-bold text-blue-600">{(uptime.count / 10).toFixed(1)}%</div>
            <div className="text-sm text-gray-500">Uptime target</div>
          </div>
        </div>

        <DashboardPreview />
      </div>
    </section>
  )
}

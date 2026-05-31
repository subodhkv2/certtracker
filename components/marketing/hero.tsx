'use client'

import Link from 'next/link'
import { Button } from '@/components/ui/button'
import {
  Shield, ArrowRight, CheckCircle, AlertTriangle, XCircle,
  CreditCard, Clock, LayoutDashboard, Users, Award, FileText,
  Calendar, Settings, Bell, Search, ChevronRight, TrendingUp,
  Mail, Download,
} from 'lucide-react'

const sidebarItems = [
  { icon: LayoutDashboard, label: 'Dashboard', active: true },
  { icon: Users, label: 'Employees' },
  { icon: Award, label: 'Certifications' },
  { icon: FileText, label: 'Reports' },
  { icon: Calendar, label: 'Calendar' },
  { icon: Settings, label: 'Settings' },
]

const rows = [
  { name: 'Mike Rodriguez', initials: 'MR', cert: 'CDL Class A', dept: 'Fleet Ops', status: 'valid' as const, expiry: 'Mar 2027', avatarBg: 'bg-blue-500', progress: 92 },
  { name: 'Sarah Chen', initials: 'SC', cert: 'OSHA 30-Hour', dept: 'Safety', status: 'expiring' as const, expiry: 'Jul 2026', avatarBg: 'bg-violet-500', progress: 34 },
  { name: 'James Wilson', initials: 'JW', cert: 'DOT Medical', dept: 'Fleet Ops', status: 'expired' as const, expiry: 'May 2026', avatarBg: 'bg-rose-500', progress: 0 },
  { name: 'Lisa Park', initials: 'LP', cert: 'HAZMAT', dept: 'Logistics', status: 'valid' as const, expiry: 'Nov 2027', avatarBg: 'bg-amber-500', progress: 88 },
  { name: 'David Kim', initials: 'DK', cert: 'First Aid/CPR', dept: 'Warehouse', status: 'valid' as const, expiry: 'Sep 2027', avatarBg: 'bg-emerald-500', progress: 76 },
]

const statusConfig = {
  valid: { label: 'Valid', icon: CheckCircle, className: 'text-emerald-700 bg-emerald-50 border-emerald-200' },
  expiring: { label: 'Expiring', icon: AlertTriangle, className: 'text-amber-700 bg-amber-50 border-amber-200' },
  expired: { label: 'Expired', icon: XCircle, className: 'text-red-700 bg-red-50 border-red-200' },
}

function MiniChart() {
  const bars = [40, 65, 45, 80, 55, 90, 70, 95, 60, 85, 75, 92]
  return (
    <div className="flex items-end gap-[3px] h-8">
      {bars.map((h, i) => (
        <div
          key={i}
          className="w-[4px] rounded-full bg-gradient-to-t from-blue-500 to-blue-300 opacity-80"
          style={{ height: `${h}%` }}
        />
      ))}
    </div>
  )
}

function DashboardPreview() {
  return (
    <div className="mt-14 max-w-5xl mx-auto animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-500 fill-mode-both perspective-[2000px]">
      {/* 3D tilt wrapper */}
      <div className="relative [transform:rotateX(2deg)] hover:[transform:rotateX(0deg)] transition-transform duration-700">
        {/* Glow */}
        <div className="absolute -inset-6 bg-gradient-to-b from-blue-200/50 via-indigo-200/30 to-transparent rounded-3xl blur-2xl" />
        <div className="absolute -inset-1 bg-gradient-to-br from-blue-400/20 via-transparent to-indigo-400/20 rounded-2xl" />

        <div className="relative bg-white rounded-2xl shadow-[0_20px_60px_-15px_rgba(59,130,246,0.25)] border border-gray-200/80 overflow-hidden">
          {/* Browser chrome */}
          <div className="bg-gradient-to-b from-gray-100 to-gray-50 border-b border-gray-200 px-4 py-2 flex items-center gap-3">
            <div className="flex gap-1.5">
              <div className="w-3 h-3 rounded-full bg-[#FF5F57] shadow-inner" />
              <div className="w-3 h-3 rounded-full bg-[#FEBC2E] shadow-inner" />
              <div className="w-3 h-3 rounded-full bg-[#28C840] shadow-inner" />
            </div>
            <div className="flex-1 flex justify-center">
              <div className="flex items-center gap-1.5 bg-white/80 rounded-lg px-4 py-1 text-[11px] text-gray-400 border border-gray-200/80 max-w-[260px] w-full justify-center shadow-sm">
                <svg className="h-3 w-3 text-green-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><rect x="3" y="11" width="18" height="11" rx="2" /><path d="M7 11V7a5 5 0 0110 0v4" /></svg>
                getcerttracker.com/dashboard
              </div>
            </div>
            <div className="flex gap-1.5">
              <div className="w-5 h-5 rounded bg-gray-200/60 flex items-center justify-center">
                <Download className="h-2.5 w-2.5 text-gray-400" />
              </div>
            </div>
          </div>

          <div className="flex min-h-[380px] sm:min-h-[420px]">
            {/* Sidebar */}
            <div className="hidden sm:flex flex-col w-[168px] bg-gradient-to-b from-slate-50 to-white border-r border-gray-100 py-3 px-2.5 shrink-0">
              <div className="flex items-center gap-2 px-2 mb-5">
                <div className="h-7 w-7 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-lg flex items-center justify-center shadow-sm shadow-blue-200">
                  <Shield className="h-3.5 w-3.5 text-white" />
                </div>
                <span className="text-[11px] font-bold text-gray-800 tracking-tight">CertTracker</span>
              </div>
              <nav className="space-y-0.5 flex-1">
                {sidebarItems.map((item) => {
                  const Icon = item.icon
                  return (
                    <div
                      key={item.label}
                      className={`flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-[11px] font-medium transition-colors ${
                        item.active
                          ? 'bg-blue-50 text-blue-700 shadow-sm shadow-blue-100'
                          : 'text-gray-400 hover:text-gray-600'
                      }`}
                    >
                      <Icon className="h-3.5 w-3.5" />
                      {item.label}
                    </div>
                  )
                })}
              </nav>
              <div className="px-2 pt-3 border-t border-gray-100">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-full bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center text-white text-[9px] font-bold shadow-sm">JD</div>
                  <div>
                    <div className="text-[10px] font-semibold text-gray-700">John Doe</div>
                    <div className="text-[9px] text-gray-400">Admin</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Main content */}
            <div className="flex-1 p-3 sm:p-5 overflow-hidden bg-[#FAFBFC]">
              {/* Top bar */}
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="text-[13px] font-bold text-gray-800">Dashboard</h3>
                  <p className="text-[10px] text-gray-400">Wednesday, May 28, 2026</p>
                </div>
                <div className="flex items-center gap-2">
                  <div className="hidden sm:flex items-center gap-1.5 bg-white border border-gray-200 rounded-lg px-3 py-1.5 shadow-sm">
                    <Search className="h-3 w-3 text-gray-300" />
                    <span className="text-[10px] text-gray-300">Search employees...</span>
                  </div>
                  <div className="relative h-8 w-8 flex items-center justify-center bg-white border border-gray-200 rounded-lg shadow-sm">
                    <Bell className="h-3.5 w-3.5 text-gray-400" />
                    <div className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-red-500 rounded-full border-2 border-[#FAFBFC] flex items-center justify-center">
                      <span className="text-[7px] text-white font-bold">3</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Stat cards */}
              <div className="grid grid-cols-4 gap-2 sm:gap-3 mb-4">
                <div className="bg-white rounded-xl p-2.5 sm:p-3 border border-gray-100 shadow-sm">
                  <div className="flex items-center justify-between mb-1.5">
                    <div className="h-6 w-6 rounded-lg bg-blue-50 flex items-center justify-center">
                      <Users className="h-3 w-3 text-blue-600" />
                    </div>
                    <span className="text-[8px] text-emerald-500 font-bold flex items-center gap-0.5">
                      <TrendingUp className="h-2 w-2" />+3
                    </span>
                  </div>
                  <div className="text-lg sm:text-xl font-extrabold text-gray-800 leading-none">47</div>
                  <div className="text-[9px] text-gray-400 mt-0.5">Employees</div>
                </div>
                <div className="bg-white rounded-xl p-2.5 sm:p-3 border border-gray-100 shadow-sm">
                  <div className="flex items-center justify-between mb-1.5">
                    <div className="h-6 w-6 rounded-lg bg-emerald-50 flex items-center justify-center">
                      <Award className="h-3 w-3 text-emerald-600" />
                    </div>
                    <MiniChart />
                  </div>
                  <div className="text-lg sm:text-xl font-extrabold text-gray-800 leading-none">124</div>
                  <div className="text-[9px] text-gray-400 mt-0.5">Active Certs</div>
                </div>
                <div className="bg-white rounded-xl p-2.5 sm:p-3 border border-gray-100 shadow-sm">
                  <div className="flex items-center justify-between mb-1.5">
                    <div className="h-6 w-6 rounded-lg bg-amber-50 flex items-center justify-center">
                      <Clock className="h-3 w-3 text-amber-600" />
                    </div>
                    <span className="text-[8px] text-amber-600 font-bold bg-amber-50 px-1.5 py-0.5 rounded-full">Action</span>
                  </div>
                  <div className="text-lg sm:text-xl font-extrabold text-gray-800 leading-none">8</div>
                  <div className="text-[9px] text-gray-400 mt-0.5">Expiring Soon</div>
                </div>
                <div className="bg-white rounded-xl p-2.5 sm:p-3 border border-gray-100 shadow-sm">
                  <div className="flex items-center justify-between mb-1.5">
                    <div className="h-6 w-6 rounded-lg bg-red-50 flex items-center justify-center">
                      <AlertTriangle className="h-3 w-3 text-red-600" />
                    </div>
                    <span className="text-[8px] text-red-600 font-bold bg-red-50 px-1.5 py-0.5 rounded-full animate-pulse">Urgent</span>
                  </div>
                  <div className="text-lg sm:text-xl font-extrabold text-gray-800 leading-none">2</div>
                  <div className="text-[9px] text-gray-400 mt-0.5">Expired</div>
                </div>
              </div>

              {/* Table */}
              <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
                <div className="flex items-center justify-between px-3 sm:px-4 py-2.5 border-b border-gray-100">
                  <span className="text-[11px] font-bold text-gray-700">Certification Status</span>
                  <span className="text-[10px] text-blue-600 font-semibold flex items-center gap-0.5 cursor-default hover:text-blue-700">
                    View all <ChevronRight className="h-3 w-3" />
                  </span>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-[11px]">
                    <thead>
                      <tr className="text-left text-gray-400 bg-gray-50/50">
                        <th className="px-3 sm:px-4 py-2 font-medium">Employee</th>
                        <th className="px-3 py-2 font-medium hidden sm:table-cell">Certification</th>
                        <th className="px-3 py-2 font-medium">Status</th>
                        <th className="px-3 py-2 font-medium text-right hidden sm:table-cell">Expiry</th>
                      </tr>
                    </thead>
                    <tbody>
                      {rows.map((row, i) => {
                        const config = statusConfig[row.status]
                        const Icon = config.icon
                        return (
                          <tr key={row.name} className={`border-b border-gray-50 last:border-0 ${i % 2 === 0 ? '' : 'bg-gray-50/30'}`}>
                            <td className="px-3 sm:px-4 py-2">
                              <div className="flex items-center gap-2.5">
                                <div className={`w-6 h-6 rounded-full ${row.avatarBg} flex items-center justify-center text-white text-[8px] font-bold shrink-0 shadow-sm`}>
                                  {row.initials}
                                </div>
                                <div>
                                  <div className="font-semibold text-gray-700">{row.name}</div>
                                  <div className="text-[9px] text-gray-400 hidden sm:block">{row.dept}</div>
                                </div>
                              </div>
                            </td>
                            <td className="px-3 py-2 text-gray-500 hidden sm:table-cell">{row.cert}</td>
                            <td className="px-3 py-2">
                              <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold border ${config.className}`}>
                                <Icon className="h-3 w-3" /> {config.label}
                              </span>
                            </td>
                            <td className="px-3 py-2 text-right hidden sm:table-cell">
                              <span className="text-gray-500">{row.expiry}</span>
                            </td>
                          </tr>
                        )
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>

          {/* Notification toast */}
          <div className="absolute bottom-5 right-5 hidden sm:block animate-in slide-in-from-right-6 fade-in duration-700 delay-[1200ms] fill-mode-both">
            <div className="bg-white rounded-xl shadow-xl shadow-gray-200/50 border border-gray-100 p-3.5 w-60">
              <div className="flex items-start gap-2.5">
                <div className="h-8 w-8 rounded-full bg-gradient-to-br from-amber-100 to-amber-50 flex items-center justify-center shrink-0 shadow-sm">
                  <Mail className="h-3.5 w-3.5 text-amber-600" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <p className="text-[10px] font-bold text-gray-800">Reminder Sent</p>
                    <span className="text-[8px] text-blue-500 font-medium">Just now</span>
                  </div>
                  <p className="text-[9px] text-gray-500 mt-1 leading-relaxed">
                    Sarah Chen&apos;s OSHA 30-Hour cert expires in 60 days. Email reminder sent automatically.
                  </p>
                  <div className="flex items-center gap-1.5 mt-2">
                    <div className="h-1 flex-1 bg-gray-100 rounded-full overflow-hidden">
                      <div className="h-full w-[34%] bg-amber-400 rounded-full" />
                    </div>
                    <span className="text-[8px] text-amber-600 font-semibold">60d left</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-blue-50 via-white to-indigo-50">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-blue-100/40 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-indigo-100/30 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-radial from-blue-50/50 to-transparent rounded-full" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16 text-center">
        <div className="flex justify-center mb-6 animate-in fade-in slide-in-from-bottom-4 duration-700 fill-mode-both">
          <span className="inline-flex items-center gap-2 bg-blue-100/80 text-blue-700 px-4 py-1.5 rounded-full text-sm font-medium backdrop-blur-sm border border-blue-200/50">
            <Shield className="h-4 w-4" />
            Certification tracking for regulated industries
          </span>
        </div>

        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-gray-900 tracking-tight max-w-4xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-700 delay-150 fill-mode-both">
          Never Get Fined for an{' '}
          <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">Expired Certification</span>{' '}
          Again
        </h1>

        <p className="mt-6 text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-700 delay-300 fill-mode-both">
          CertTracker automatically tracks employee certifications, sends reminders
          before they expire, and generates audit-ready reports. Built for
          trucking, construction, healthcare, and food service.
        </p>

        <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center animate-in fade-in slide-in-from-bottom-4 duration-700 delay-500 fill-mode-both">
          <Link href="/signup">
            <Button size="lg" className="text-lg px-8 py-6 shadow-lg shadow-blue-500/25 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800">
              Start Free Trial
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
          <Link href="#how-it-works">
            <Button size="lg" variant="outline" className="text-lg px-8 py-6 border-gray-300 hover:bg-gray-50">
              See How It Works
            </Button>
          </Link>
        </div>

        <div className="mt-5 flex flex-wrap justify-center gap-5 text-sm text-gray-500 animate-in fade-in duration-700 delay-700 fill-mode-both">
          <span className="flex items-center gap-1.5">
            <CreditCard className="h-4 w-4 text-gray-400" />
            No credit card required
          </span>
          <span className="flex items-center gap-1.5">
            <Clock className="h-4 w-4 text-gray-400" />
            Setup in 15 minutes
          </span>
          <span className="flex items-center gap-1.5">
            <Shield className="h-4 w-4 text-gray-400" />
            Cancel anytime
          </span>
        </div>

        <DashboardPreview />
      </div>
    </section>
  )
}

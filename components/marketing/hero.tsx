'use client'

import Link from 'next/link'
import { Button } from '@/components/ui/button'
import {
  Shield, ArrowRight, CheckCircle, AlertTriangle, XCircle,
  CreditCard, Clock, LayoutDashboard, Users, Award, FileText,
  Calendar, Settings, ChevronRight, Plus, GraduationCap, Play,
  Mail, Download,
} from 'lucide-react'
import {
  ScrollReveal,
  motion,
} from '@/components/ui/motion'

const fadeUpBlur = {
  hidden: { opacity: 0, y: 24, filter: 'blur(8px)' },
  visible: { opacity: 1, y: 0, filter: 'blur(0px)' },
}

const staggerContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.1,
    },
  },
}

const sidebarItems = [
  { icon: LayoutDashboard, label: 'Dashboard', active: true },
  { icon: Users, label: 'Employees' },
  { icon: Award, label: 'Certifications' },
  { icon: GraduationCap, label: 'Training & Learning' },
  { icon: FileText, label: 'Reports' },
  { icon: Calendar, label: 'Calendar' },
  { icon: Settings, label: 'Settings' },
]

const rows = [
  { name: 'Mike Rodriguez', initials: 'MR', cert: 'CDL Class A', dept: 'Fleet Ops', status: 'valid' as const, expiry: 'Mar 2027' },
  { name: 'Sarah Chen', initials: 'SC', cert: 'OSHA 30-Hour', dept: 'Safety', status: 'expiring' as const, expiry: 'Jul 2026' },
  { name: 'James Wilson', initials: 'JW', cert: 'DOT Medical', dept: 'Fleet Ops', status: 'expired' as const, expiry: 'May 2026' },
  { name: 'Lisa Park', initials: 'LP', cert: 'HAZMAT', dept: 'Logistics', status: 'valid' as const, expiry: 'Nov 2027' },
  { name: 'David Kim', initials: 'DK', cert: 'First Aid/CPR', dept: 'Warehouse', status: 'valid' as const, expiry: 'Sep 2027' },
]

const statusConfig = {
  valid: { label: 'Valid', icon: CheckCircle, className: 'text-emerald-700 bg-emerald-50 border-emerald-200 dark:text-emerald-400 dark:bg-emerald-500/10 dark:border-emerald-500/30' },
  expiring: { label: 'Expiring', icon: AlertTriangle, className: 'text-amber-700 bg-amber-50 border-amber-200 dark:text-amber-400 dark:bg-amber-500/10 dark:border-amber-500/30' },
  expired: { label: 'Expired', icon: XCircle, className: 'text-red-700 bg-red-50 border-red-200 dark:text-red-400 dark:bg-red-500/10 dark:border-red-500/30' },
}

function DashboardPreview() {
  return (
    <ScrollReveal variant="scale-up" delay={0.3} duration={0.8}>
      <div className="mt-14 max-w-5xl mx-auto perspective-[2000px]">
        {/* 3D tilt wrapper */}
        <div className="relative [transform:rotateX(2deg)] hover:[transform:rotateX(0deg)] transition-transform duration-700">
          <div className="relative bg-white dark:bg-slate-900 rounded-2xl shadow-xl border border-gray-200 dark:border-white/10 overflow-hidden">
            {/* Browser chrome */}
            <div className="bg-gradient-to-b from-gray-100 dark:from-slate-800 to-gray-50 dark:to-slate-900 border-b border-gray-200 dark:border-white/10 px-4 py-2 flex items-center gap-3">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-[#FF5F57] shadow-inner" />
                <div className="w-3 h-3 rounded-full bg-[#FEBC2E] shadow-inner" />
                <div className="w-3 h-3 rounded-full bg-[#28C840] shadow-inner" />
              </div>
              <div className="flex-1 flex justify-center">
                <div className="flex items-center gap-1.5 bg-white/80 dark:bg-slate-900/80 rounded-lg px-4 py-1 text-[11px] text-gray-400 dark:text-gray-500 border border-gray-200/80 dark:border-white/10 max-w-[260px] w-full justify-center shadow-sm">
                  <svg className="h-3 w-3 text-green-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><rect x="3" y="11" width="18" height="11" rx="2" /><path d="M7 11V7a5 5 0 0110 0v4" /></svg>
                  getcerttracker.com/dashboard
                </div>
              </div>
              <div className="flex gap-1.5">
                <div className="w-5 h-5 rounded bg-gray-200/60 dark:bg-white/10 flex items-center justify-center">
                  <Download className="h-2.5 w-2.5 text-gray-400 dark:text-gray-500" />
                </div>
              </div>
            </div>

            <div className="flex min-h-[380px] sm:min-h-[420px]">
              {/* Sidebar */}
              <div className="hidden sm:flex flex-col w-[168px] bg-gradient-to-b from-slate-50 dark:from-slate-800 to-white dark:to-slate-900 border-r border-gray-100 dark:border-white/10 py-3 px-2.5 shrink-0">
                <div className="flex items-center gap-2 px-2 mb-5">
                  <div className="h-7 w-7 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-lg flex items-center justify-center shadow-sm shadow-blue-200">
                    <Shield className="h-3.5 w-3.5 text-white" />
                  </div>
                  <span className="text-[11px] font-bold text-gray-800 dark:text-gray-200 tracking-tight">CertTracker</span>
                </div>
                <nav className="space-y-0.5 flex-1">
                  {sidebarItems.map((item) => {
                    const Icon = item.icon
                    return (
                      <div
                        key={item.label}
                        className={`flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-[11px] font-medium transition-colors ${
                          item.active
                            ? 'bg-blue-50 dark:bg-blue-500/10 text-blue-700 dark:text-blue-400 shadow-sm shadow-blue-100 dark:shadow-none'
                            : 'text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-300'
                        }`}
                      >
                        <Icon className="h-3.5 w-3.5" />
                        {item.label}
                      </div>
                    )
                  })}
                </nav>
                <div className="px-2 pt-3 border-t border-gray-100 dark:border-white/10">
                  <div className="flex items-center gap-2">
                    <div className="w-7 h-7 rounded-full bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center text-white text-[9px] font-bold shadow-sm">JD</div>
                    <div>
                      <div className="text-[10px] font-semibold text-gray-700 dark:text-gray-200">John Doe</div>
                      <div className="text-[9px] text-gray-400 dark:text-gray-500">Admin</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Main content */}
              <div className="flex-1 p-3 sm:p-5 overflow-hidden bg-[#FAFBFC] dark:bg-slate-900/50">
                {/* Top bar */}
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h3 className="text-[13px] font-bold text-gray-800 dark:text-gray-200">Welcome back, John</h3>
                    <p className="text-[10px] text-gray-400 dark:text-gray-500">Saturday, May 30, 2026</p>
                  </div>
                  <div className="hidden sm:flex items-center gap-1.5">
                    <div className="flex items-center gap-1 bg-white dark:bg-slate-800 border border-gray-200 dark:border-white/10 rounded-lg px-2.5 py-1.5 shadow-sm text-[10px] text-gray-600 dark:text-gray-300 font-medium">
                      <Plus className="h-2.5 w-2.5" /> Add Employee
                    </div>
                    <div className="flex items-center gap-1 bg-blue-600 rounded-lg px-2.5 py-1.5 shadow-sm text-[10px] text-white font-medium">
                      <Plus className="h-2.5 w-2.5" /> Add Certification
                    </div>
                  </div>
                </div>

                {/* Stat cards */}
                <div className="grid grid-cols-4 gap-2 sm:gap-3 mb-4">
                  <div className="bg-white dark:bg-slate-800 rounded-xl p-2.5 sm:p-3 border border-gray-100 dark:border-white/10 shadow-sm hover:shadow-md hover:border-blue-200/50 dark:hover:border-blue-500/30 transition-all duration-300">
                    <div className="flex items-center justify-between mb-1.5">
                      <div className="h-6 w-6 rounded-lg bg-blue-50 dark:bg-blue-500/10 flex items-center justify-center">
                        <Users className="h-3 w-3 text-blue-600" />
                      </div>
                    </div>
                    <div className="text-lg sm:text-xl font-extrabold text-gray-800 dark:text-white leading-none">47</div>
                    <div className="text-[9px] text-gray-400 dark:text-gray-500 mt-0.5">Employees</div>
                  </div>
                  <div className="bg-white dark:bg-slate-800 rounded-xl p-2.5 sm:p-3 border border-gray-100 dark:border-white/10 shadow-sm hover:shadow-md hover:border-blue-200/50 dark:hover:border-blue-500/30 transition-all duration-300">
                    <div className="flex items-center justify-between mb-1.5">
                      <div className="h-6 w-6 rounded-lg bg-emerald-50 dark:bg-emerald-500/10 flex items-center justify-center">
                        <Award className="h-3 w-3 text-emerald-600" />
                      </div>
                    </div>
                    <div className="text-lg sm:text-xl font-extrabold text-gray-800 dark:text-white leading-none">124</div>
                    <div className="text-[9px] text-gray-400 dark:text-gray-500 mt-0.5">Active Certs</div>
                  </div>
                  <div className="bg-white dark:bg-slate-800 rounded-xl p-2.5 sm:p-3 border border-gray-100 dark:border-white/10 shadow-sm hover:shadow-md hover:border-blue-200/50 dark:hover:border-blue-500/30 transition-all duration-300">
                    <div className="flex items-center justify-between mb-1.5">
                      <div className="h-6 w-6 rounded-lg bg-amber-50 dark:bg-amber-500/10 flex items-center justify-center">
                        <Clock className="h-3 w-3 text-amber-600" />
                      </div>
                    </div>
                    <div className="text-lg sm:text-xl font-extrabold text-gray-800 dark:text-white leading-none">8</div>
                    <div className="text-[9px] text-gray-400 dark:text-gray-500 mt-0.5">Expiring Soon</div>
                  </div>
                  <div className="bg-white dark:bg-slate-800 rounded-xl p-2.5 sm:p-3 border border-gray-100 dark:border-white/10 shadow-sm hover:shadow-md hover:border-blue-200/50 dark:hover:border-blue-500/30 transition-all duration-300">
                    <div className="flex items-center justify-between mb-1.5">
                      <div className="h-6 w-6 rounded-lg bg-red-50 dark:bg-red-500/10 flex items-center justify-center">
                        <AlertTriangle className="h-3 w-3 text-red-600" />
                      </div>
                    </div>
                    <div className="text-lg sm:text-xl font-extrabold text-gray-800 dark:text-white leading-none">2</div>
                    <div className="text-[9px] text-gray-400 dark:text-gray-500 mt-0.5">Expired</div>
                  </div>
                </div>

                {/* Table */}
                <div className="bg-white dark:bg-slate-800 rounded-xl border border-gray-100 dark:border-white/10 shadow-sm overflow-hidden">
                  <div className="flex items-center justify-between px-3 sm:px-4 py-2.5 border-b border-gray-100 dark:border-white/10">
                    <span className="text-[11px] font-bold text-gray-700 dark:text-gray-200 flex items-center gap-1.5">
                      <AlertTriangle className="h-3.5 w-3.5 text-yellow-500" />
                      Attention Required
                    </span>
                    <span className="text-[10px] text-blue-600 font-semibold flex items-center gap-0.5 cursor-default hover:text-blue-700">
                      View all <ChevronRight className="h-3 w-3" />
                    </span>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full text-[11px]">
                      <thead>
                        <tr className="text-left text-gray-400 dark:text-gray-500 bg-gray-50/50 dark:bg-slate-800/50">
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
                            <tr key={row.name} className={`border-b border-gray-50 dark:border-white/5 last:border-0 ${i % 2 === 0 ? '' : 'bg-gray-50/30 dark:bg-slate-800/30'}`}>
                              <td className="px-3 sm:px-4 py-2">
                                <div className="flex items-center gap-2.5">
                                  <div className="w-6 h-6 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white text-[8px] font-bold shrink-0 shadow-sm">
                                    {row.initials}
                                  </div>
                                  <div>
                                    <div className="font-semibold text-gray-700 dark:text-gray-200">{row.name}</div>
                                    <div className="text-[9px] text-gray-400 dark:text-gray-500 hidden sm:block">{row.dept}</div>
                                  </div>
                                </div>
                              </td>
                              <td className="px-3 py-2 text-gray-500 dark:text-gray-400 hidden sm:table-cell">{row.cert}</td>
                              <td className="px-3 py-2">
                                <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold border ${config.className}`}>
                                  <Icon className="h-3 w-3" /> {config.label}
                                </span>
                              </td>
                              <td className="px-3 py-2 text-right hidden sm:table-cell">
                                <span className="text-gray-500 dark:text-gray-400">{row.expiry}</span>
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
            <motion.div
              className="absolute bottom-5 right-5 hidden sm:block"
              initial={{ opacity: 0, x: 40, filter: 'blur(4px)' }}
              animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
              transition={{ duration: 0.7, delay: 1.2, ease: [0.25, 0.46, 0.45, 0.94] }}
            >
              <div className="bg-white dark:bg-slate-800 rounded-xl shadow-xl shadow-gray-200/50 dark:shadow-black/30 border border-gray-100 dark:border-white/10 p-3.5 w-60">
                <div className="flex items-start gap-2.5">
                  <div className="h-8 w-8 rounded-full bg-gradient-to-br from-amber-100 to-amber-50 flex items-center justify-center shrink-0 shadow-sm">
                    <Mail className="h-3.5 w-3.5 text-amber-600" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <p className="text-[10px] font-bold text-gray-800 dark:text-gray-200">Reminder Sent</p>
                      <span className="text-[8px] text-blue-500 font-medium">Just now</span>
                    </div>
                    <p className="text-[9px] text-gray-500 dark:text-gray-400 mt-1 leading-relaxed">
                      Sarah Chen&apos;s OSHA 30-Hour cert expires in 60 days. Email reminder sent automatically.
                    </p>
                    <div className="flex items-center gap-1.5 mt-2">
                      <div className="h-1 flex-1 bg-gray-100 dark:bg-slate-700 rounded-full overflow-hidden">
                        <div className="h-full w-[34%] bg-amber-400 rounded-full" />
                      </div>
                      <span className="text-[8px] text-amber-600 font-semibold">60d left</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </ScrollReveal>
  )
}

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-blue-50/60 dark:from-blue-950/40 via-white dark:via-slate-900 to-white dark:to-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16 text-center">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={staggerContainer}
        >
          {/* Badge */}
          <motion.div
            variants={fadeUpBlur}
            transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="flex justify-center mb-6"
          >
            <span className="inline-flex items-center gap-2 bg-blue-50 dark:bg-blue-500/10 text-blue-700 dark:text-blue-400 px-4 py-1.5 rounded-full text-sm font-medium border border-blue-100 dark:border-blue-500/30">
              <Shield className="h-4 w-4" />
              Certifications + training + audit readiness
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            variants={fadeUpBlur}
            transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-gray-900 dark:text-white tracking-tight max-w-4xl mx-auto"
          >
            Keep Every Employee{' '}
            <span className="gradient-text">Qualified, Trained, and Ready</span>
          </motion.h1>

          {/* Description */}
          <motion.p
            variants={fadeUpBlur}
            transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="mt-6 text-lg sm:text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto"
          >
            Track certifications, required training, classes, renewals, and audit-ready
            records in one clear workspace. Built for regulated and operational teams.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            variants={fadeUpBlur}
            transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="mt-10 flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Link href="/signup">
              <motion.div
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.98 }}
                className="hover:shadow-glow rounded-lg transition-shadow duration-300"
              >
                <Button size="lg" className="text-lg px-8 py-6 shadow-md bg-blue-600 hover:bg-blue-700">
                  Start free — import your team
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </motion.div>
            </Link>
            <Link href="/demo">
              <motion.div
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.98 }}
              >
                <Button size="lg" variant="outline" className="text-lg px-8 py-6 border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-white/5 dark:text-gray-300">
                  <Play className="mr-2 h-5 w-5" />
                  Explore Interactive Demo
                </Button>
              </motion.div>
            </Link>
          </motion.div>

          {/* Trust badges */}
          <motion.div
            variants={fadeUpBlur}
            transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="mt-5 flex flex-wrap justify-center gap-5 text-sm text-gray-500 dark:text-gray-400"
          >
            <span className="flex items-center gap-1.5">
              <CreditCard className="h-4 w-4 text-gray-400 dark:text-gray-500" />
              No credit card required
            </span>
            <span className="flex items-center gap-1.5">
              <Clock className="h-4 w-4 text-gray-400 dark:text-gray-500" />
              Import employees from a spreadsheet
            </span>
            <span className="flex items-center gap-1.5">
              <Shield className="h-4 w-4 text-gray-400 dark:text-gray-500" />
              Cancel anytime
            </span>
          </motion.div>
        </motion.div>

        <DashboardPreview />
      </div>
    </section>
  )
}

'use client'

import { useState, useMemo } from 'react'
import {
  Building2, Users, Award, AlertTriangle, DollarSign, TrendingUp,
  Clock, Search, Download, ChevronDown, ChevronUp, ArrowUpDown,
  UserPlus, FileCheck, Activity, BarChart3, PieChart as PieChartIcon,
  Target, Globe, ShieldCheck,
  Layers, CreditCard, CalendarDays, Hash
} from 'lucide-react'
import {
  AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  Legend
} from 'recharts'
import { motion, AnimatePresence } from 'framer-motion'

type Company = {
  id: string
  name: string
  industry: string
  signup_source?: string
  plan_tier: string
  trial_ends_at: string
  created_at: string
  paddle_customer_id: string | null
  paddle_subscription_id: string | null
  billing_status?: 'unknown' | 'trialing' | 'active' | 'past_due' | 'paused' | 'canceled'
  billing_status_updated_at?: string | null
}

type Profile = {
  id: string
  company_id: string
  full_name: string
  email: string
  role: string
  created_at: string
}

type Employee = {
  id: string
  company_id: string
  status: string
  created_at: string
}

type Certification = {
  id: string
  company_id: string
  employee_id: string
  cert_type_id: string | null
  custom_name: string | null
  expiry_date: string
  created_at: string
}

type SortField = 'name' | 'plan_tier' | 'employees' | 'certs' | 'created_at'
type SortDir = 'asc' | 'desc'
type Tab = 'overview' | 'customers' | 'revenue' | 'activity'

const PLAN_PRICES: Record<string, number> = {
  starter: 49,
  pro: 99,
  business: 149,
}

const TIER_COLORS: Record<string, string> = {
  trial: 'bg-slate-700/50 text-slate-300 border border-slate-600/50',
  starter: 'bg-blue-500/10 text-blue-400 border border-blue-500/20',
  pro: 'bg-purple-500/10 text-purple-400 border border-purple-500/20',
  business: 'bg-amber-500/10 text-amber-400 border border-amber-500/20',
  enterprise: 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20',
}

const BILLING_STATUS_LABELS: Record<NonNullable<Company['billing_status']>, string> = {
  unknown: 'Needs reconciliation',
  trialing: 'Trialing',
  active: 'Active',
  past_due: 'Past due',
  paused: 'Paused',
  canceled: 'Canceled',
}

const CHART_COLORS = ['#3b82f6', '#8b5cf6', '#f59e0b', '#10b981', '#ef4444', '#06b6d4']
const PIE_COLORS = ['#64748b', '#3b82f6', '#8b5cf6', '#f59e0b', '#10b981']

const INDUSTRY_LABELS: Record<string, string> = {
  trucking: 'Trucking',
  construction: 'Construction',
  healthcare: 'Healthcare',
  food_service: 'Food Service',
  manufacturing: 'Manufacturing',
  other: 'Other',
}

const SIGNUP_SOURCE_LABELS: Record<string, string> = {
  'trucking-gap-check': 'Trucking gap check',
  'trucking-demo': 'Trucking demo',
  direct: 'Direct / other',
}

function SortIndicator({ field, activeField, direction }: { field: SortField; activeField: SortField; direction: SortDir }) {
  if (activeField !== field) return <ArrowUpDown className="h-3.5 w-3.5 text-slate-500" />
  return direction === 'asc' ? <ChevronUp className="h-3.5 w-3.5 text-blue-400" /> : <ChevronDown className="h-3.5 w-3.5 text-blue-400" />
}

type TooltipPayloadItem = { color?: string; name?: string; value?: number | string }

function CustomTooltip({ active, payload, label }: { active?: boolean; payload?: TooltipPayloadItem[]; label?: string | number }) {
  if (!active || !payload?.length) return null
  return (
    <div className="bg-slate-800 border border-white/10 rounded-lg px-3 py-2 shadow-xl">
      <p className="text-xs text-slate-400 mb-1">{label}</p>
      {payload.map((item, index) => (
        <p key={`${item.name || 'item'}-${index}`} className="text-sm font-medium" style={{ color: item.color }}>
          {item.name}: {typeof item.value === 'number' && item.name?.toLowerCase().includes('revenue') ? `$${item.value}` : item.value}
        </p>
      ))}
    </div>
  )
}

export function AdminDashboard({
  companies,
  profiles,
  employees,
  certifications,
}: {
  companies: Company[]
  profiles: Profile[]
  employees: Employee[]
  certifications: Certification[]
}) {
  const [activeTab, setActiveTab] = useState<Tab>('overview')
  const [search, setSearch] = useState('')
  const [tierFilter, setTierFilter] = useState<string>('all')
  const [industryFilter, setIndustryFilter] = useState<string>('all')
  const [sortField, setSortField] = useState<SortField>('created_at')
  const [sortDir, setSortDir] = useState<SortDir>('desc')
  const [exporting, setExporting] = useState(false)
  const [expandedCompany, setExpandedCompany] = useState<string | null>(null)

  const [now] = useState(() => new Date())
  const thirtyDaysFromNow = useMemo(() => new Date(now.getTime() + 30 * 24 * 60 * 60 * 1000), [now])
  const sevenDaysFromNow = useMemo(() => new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000), [now])
  const thirtyDaysAgo = useMemo(() => new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000), [now])

  const profilesByCompany = useMemo(() => {
    const map = new Map<string, Profile>()
    profiles.forEach(p => { if (!map.has(p.company_id)) map.set(p.company_id, p) })
    return map
  }, [profiles])

  const employeeCountByCompany = useMemo(() => {
    const map = new Map<string, number>()
    employees.forEach(e => {
      if (e.status === 'active') map.set(e.company_id, (map.get(e.company_id) || 0) + 1)
    })
    return map
  }, [employees])

  const certCountByCompany = useMemo(() => {
    const map = new Map<string, number>()
    certifications.forEach(c => { map.set(c.company_id, (map.get(c.company_id) || 0) + 1) })
    return map
  }, [certifications])

  const expiringByCompany = useMemo(() => {
    const map = new Map<string, number>()
    certifications.forEach(c => {
      const exp = new Date(c.expiry_date)
      if (exp <= thirtyDaysFromNow && exp >= now) map.set(c.company_id, (map.get(c.company_id) || 0) + 1)
    })
    return map
  }, [certifications, now, thirtyDaysFromNow])

  const activeTrials = companies.filter(c => c.plan_tier === 'trial' && new Date(c.trial_ends_at) > now)
  const expiredTrials = companies.filter(c => c.plan_tier === 'trial' && new Date(c.trial_ends_at) <= now)
  const paidCustomers = companies.filter(c => ['starter', 'pro', 'business', 'enterprise', 'fleet'].includes(c.plan_tier))
  const confirmedPaidCustomers = paidCustomers.filter(c => c.billing_status === 'active' || c.billing_status === 'trialing')
  const unverifiedPaidCustomers = paidCustomers.filter(c => !c.billing_status || c.billing_status === 'unknown')
  const activeEmployees = employees.filter(e => e.status === 'active')
  const expiringCerts = certifications.filter(c => {
    const exp = new Date(c.expiry_date)
    return exp <= thirtyDaysFromNow && exp >= now
  })
  const expiredCerts = certifications.filter(c => new Date(c.expiry_date) < now)

  const mrr = paidCustomers.reduce((sum, c) => sum + (PLAN_PRICES[c.plan_tier] || 0), 0)
  const arr = mrr * 12

  const newSignupsLast30Days = companies.filter(c => new Date(c.created_at) >= thirtyDaysAgo).length
  const newEmployeesLast30Days = employees.filter(e => new Date(e.created_at) >= thirtyDaysAgo).length
  const newCertsLast30Days = certifications.filter(c => new Date(c.created_at) >= thirtyDaysAgo).length

  const avgCertsPerEmployee = activeEmployees.length > 0
    ? (certifications.length / activeEmployees.length).toFixed(1)
    : '0'

  const conversionRate = companies.length > 0
    ? ((paidCustomers.length / companies.length) * 100).toFixed(1)
    : '0'

  const activatedCompanies = companies.filter(c =>
    (employeeCountByCompany.get(c.id) || 0) > 0 && (certCountByCompany.get(c.id) || 0) > 0
  )
  const activationRate = companies.length > 0
    ? ((activatedCompanies.length / companies.length) * 100).toFixed(1)
    : '0'
  const activationRisks = companies
    .filter(c => {
      const employeeCount = employeeCountByCompany.get(c.id) || 0
      const certCount = certCountByCompany.get(c.id) || 0
      return (['starter', 'pro', 'business', 'enterprise', 'fleet'].includes(c.plan_tier) || new Date(c.trial_ends_at) > now) &&
        (employeeCount === 0 || certCount === 0)
    })
    .sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())

  const trialExpiringIn7Days = companies.filter(c => {
    if (c.plan_tier !== 'trial') return false
    const exp = new Date(c.trial_ends_at)
    return exp > now && exp <= sevenDaysFromNow
  })

  const planDistribution = useMemo(() => {
    const dist: Record<string, number> = { trial: 0, starter: 0, pro: 0, business: 0, enterprise: 0 }
    companies.forEach(c => { dist[c.plan_tier] = (dist[c.plan_tier] || 0) + 1 })
    return dist
  }, [companies])

  const planPieData = useMemo(() =>
    Object.entries(planDistribution)
      .filter(([, count]) => count > 0)
      .map(([tier, count]) => ({
        name: tier.charAt(0).toUpperCase() + tier.slice(1),
        value: count,
        revenue: (PLAN_PRICES[tier] || 0) * count,
      })),
  [planDistribution])

  const industryDistribution = useMemo(() => {
    const dist: Record<string, number> = {}
    companies.forEach(c => { dist[c.industry] = (dist[c.industry] || 0) + 1 })
    return dist
  }, [companies])

  const industryPieData = useMemo(() =>
    Object.entries(industryDistribution)
      .filter(([, count]) => count > 0)
      .sort((a, b) => b[1] - a[1])
      .map(([industry, count]) => ({
        name: INDUSTRY_LABELS[industry] || industry,
        value: count,
      })),
  [industryDistribution])

  const signupSourceData = useMemo(() => {
    const sources: Record<string, number> = {}
    companies.forEach(c => {
      const source = c.signup_source || 'direct'
      sources[source] = (sources[source] || 0) + 1
    })
    return Object.entries(sources)
      .sort((a, b) => b[1] - a[1])
      .map(([source, count]) => ({ name: SIGNUP_SOURCE_LABELS[source] || source, value: count }))
  }, [companies])

  const weeklySignups = useMemo(() => {
    const weeks: { label: string; signups: number; employees: number; certs: number }[] = []
    for (let i = 11; i >= 0; i--) {
      const weekStart = new Date(now.getTime() - (i + 1) * 7 * 24 * 60 * 60 * 1000)
      const weekEnd = new Date(now.getTime() - i * 7 * 24 * 60 * 60 * 1000)
      const signups = companies.filter(c => { const d = new Date(c.created_at); return d >= weekStart && d < weekEnd }).length
      const emps = employees.filter(e => { const d = new Date(e.created_at); return d >= weekStart && d < weekEnd }).length
      const certs = certifications.filter(c => { const d = new Date(c.created_at); return d >= weekStart && d < weekEnd }).length
      weeks.push({
        label: `${weekStart.getMonth() + 1}/${weekStart.getDate()}`,
        signups,
        employees: emps,
        certs,
      })
    }
    return weeks
  }, [companies, employees, certifications, now])

  const monthlyRevenue = useMemo(() => {
    const months: { label: string; revenue: number; customers: number }[] = []
    for (let i = 5; i >= 0; i--) {
      const d = new Date(now.getFullYear(), now.getMonth() - i, 1)
      const monthEnd = new Date(now.getFullYear(), now.getMonth() - i + 1, 0)
      const label = d.toLocaleDateString('en-US', { month: 'short' })
      const paidAtTime = companies.filter(c => {
        const created = new Date(c.created_at)
        return ['starter', 'pro', 'business', 'enterprise', 'fleet'].includes(c.plan_tier) && created <= monthEnd
      })
      const revenue = paidAtTime.reduce((sum, c) => sum + (PLAN_PRICES[c.plan_tier] || 0), 0)
      months.push({ label, revenue, customers: paidAtTime.length })
    }
    return months
  }, [companies, now])

  const certStatusData = useMemo(() => {
    const valid = certifications.filter(c => new Date(c.expiry_date) > thirtyDaysFromNow).length
    const expiring = expiringCerts.length
    const expired = expiredCerts.length
    return [
      { name: 'Valid', value: valid, fill: '#10b981' },
      { name: 'Expiring', value: expiring, fill: '#f59e0b' },
      { name: 'Expired', value: expired, fill: '#ef4444' },
    ].filter(d => d.value > 0)
  }, [certifications, expiringCerts, expiredCerts, thirtyDaysFromNow])

  const filteredCompanies = useMemo(() => {
    let result = companies
    if (search) {
      const q = search.toLowerCase()
      result = result.filter(c => {
        const profile = profilesByCompany.get(c.id)
        return c.name.toLowerCase().includes(q) ||
          (profile?.email || '').toLowerCase().includes(q) ||
          (profile?.full_name || '').toLowerCase().includes(q)
      })
    }
    if (tierFilter !== 'all') result = result.filter(c => c.plan_tier === tierFilter)
    if (industryFilter !== 'all') result = result.filter(c => c.industry === industryFilter)
    result.sort((a, b) => {
      let cmp = 0
      switch (sortField) {
        case 'name': cmp = a.name.localeCompare(b.name); break
        case 'plan_tier': cmp = a.plan_tier.localeCompare(b.plan_tier); break
        case 'employees': cmp = (employeeCountByCompany.get(a.id) || 0) - (employeeCountByCompany.get(b.id) || 0); break
        case 'certs': cmp = (certCountByCompany.get(a.id) || 0) - (certCountByCompany.get(b.id) || 0); break
        case 'created_at': cmp = new Date(a.created_at).getTime() - new Date(b.created_at).getTime(); break
      }
      return sortDir === 'asc' ? cmp : -cmp
    })
    return result
  }, [companies, search, tierFilter, industryFilter, sortField, sortDir, profilesByCompany, employeeCountByCompany, certCountByCompany])

  const recentSignups = [...companies].sort((a, b) =>
    new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
  ).slice(0, 8)

  const recentCerts = [...certifications].sort((a, b) =>
    new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
  ).slice(0, 8)

  function toggleSort(field: SortField) {
    if (sortField === field) setSortDir(d => d === 'asc' ? 'desc' : 'asc')
    else { setSortField(field); setSortDir('desc') }
  }

  async function handleExport() {
    setExporting(true)
    try {
      const res = await fetch('/api/admin/export', { method: 'POST' })
      if (!res.ok) throw new Error('Export failed')
      const blob = await res.blob()
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = `certtracker-customers-${new Date().toISOString().slice(0, 10)}.csv`
      a.click()
      URL.revokeObjectURL(url)
    } catch { alert('Export failed.') }
    finally { setExporting(false) }
  }

  const tabs: { id: Tab; label: string; icon: typeof Activity }[] = [
    { id: 'overview', label: 'Overview', icon: BarChart3 },
    { id: 'customers', label: 'Customers', icon: Building2 },
    { id: 'revenue', label: 'Revenue', icon: DollarSign },
    { id: 'activity', label: 'Activity', icon: Activity },
  ]

  return (
    <div className="space-y-6">
      {/* Tab Navigation */}
      <div className="flex items-center gap-1 bg-slate-800/50 backdrop-blur-sm border border-white/5 rounded-xl p-1.5 w-fit">
        {tabs.map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              activeTab === tab.id
                ? 'bg-white/10 text-white shadow-lg'
                : 'text-slate-400 hover:text-white hover:bg-white/5'
            }`}
          >
            <tab.icon className="h-4 w-4" />
            {tab.label}
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.2 }}
        >
          {activeTab === 'overview' && (
            <div className="space-y-6">
              {/* Hero Stats */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                <HeroStat
                  icon={DollarSign}
                  label="Estimated MRR"
                  value={`$${mrr.toLocaleString()}`}
                  subtext={unverifiedPaidCustomers.length > 0 ? `${unverifiedPaidCustomers.length} needs Paddle reconciliation` : `$${arr.toLocaleString()} ARR`}
                  gradient="from-emerald-500 to-teal-500"
                />
                <HeroStat
                  icon={Building2}
                  label="Total Companies"
                  value={companies.length}
                  subtext={`+${newSignupsLast30Days} last 30d`}
                  gradient="from-blue-500 to-indigo-500"
                />
                <HeroStat
                  icon={Users}
                  label="Total Employees"
                  value={activeEmployees.length}
                  subtext={`+${newEmployeesLast30Days} last 30d`}
                  gradient="from-purple-500 to-pink-500"
                />
                <HeroStat
                  icon={Award}
                  label="Certifications"
                  value={certifications.length}
                  subtext={`+${newCertsLast30Days} last 30d`}
                  gradient="from-amber-500 to-orange-500"
                />
              </div>

              {/* Secondary Stats */}
              <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-3">
                <MiniStat label="Confirmed Paid" value={confirmedPaidCustomers.length} icon={CreditCard} color="text-emerald-400" />
                <MiniStat label="Active Trials" value={activeTrials.length} icon={Clock} color="text-blue-400" />
                <MiniStat label="Expired Trials" value={expiredTrials.length} icon={AlertTriangle} color="text-red-400" />
                <MiniStat label="Conversion Rate" value={`${conversionRate}%`} icon={Target} color="text-green-400" />
                <MiniStat label="Activated" value={`${activationRate}%`} icon={FileCheck} color="text-indigo-400" />
                <MiniStat label="Avg Cert/Employee" value={avgCertsPerEmployee} icon={Award} color="text-purple-400" />
              </div>

              {/* Conversion Bar */}
              <GlassCard>
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-green-500/10">
                      <Target className="h-4 w-4 text-green-400" />
                    </div>
                    <div>
                      <h3 className="text-sm font-medium text-white">Trial to Paid Conversion</h3>
                      <p className="text-xs text-slate-400">{paidCustomers.length} paid out of {companies.length} total signups</p>
                    </div>
                  </div>
                  <span className="text-3xl font-bold bg-gradient-to-r from-green-400 to-emerald-400 bg-clip-text text-transparent">{conversionRate}%</span>
                </div>
                <div className="w-full bg-slate-700/50 rounded-full h-2.5 overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${Math.min(parseFloat(conversionRate), 100)}%` }}
                    transition={{ duration: 1, ease: 'easeOut' }}
                    className="bg-gradient-to-r from-green-500 to-emerald-400 h-2.5 rounded-full"
                  />
                </div>
              </GlassCard>

              <GlassCard>
                <div className="flex items-center justify-between gap-4 mb-4">
                  <div>
                    <h3 className="text-sm font-semibold text-white flex items-center gap-2"><Target className="h-4 w-4 text-cyan-400" /> Signup sources</h3>
                    <p className="mt-1 text-xs text-slate-400">First-touch source saved when an account is created.</p>
                  </div>
                  <span className="text-xs text-slate-500">New tracking starts now</span>
                </div>
                {signupSourceData.length > 0 ? (
                  <div className="h-44">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={signupSourceData} layout="vertical" margin={{ left: 8 }}>
                        <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" horizontal={false} />
                        <XAxis type="number" allowDecimals={false} stroke="#64748b" fontSize={11} tickLine={false} axisLine={false} />
                        <YAxis type="category" dataKey="name" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} width={125} />
                        <Tooltip content={<CustomTooltip />} />
                        <Bar dataKey="value" name="Signups" fill="#06b6d4" radius={[0, 6, 6, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                ) : <p className="py-10 text-center text-sm text-slate-500">No signups recorded yet.</p>}
              </GlassCard>

              {activationRisks.length > 0 && (
                <div className="bg-blue-500/5 border border-blue-500/20 rounded-2xl p-6">
                  <h3 className="font-semibold text-blue-300 mb-1 flex items-center gap-2">
                    <AlertTriangle className="h-5 w-5" /> Activation follow-up ({activationRisks.length})
                  </h3>
                  <p className="text-sm text-slate-400 mb-4">These accounts have not completed the two steps that create value: employees and their first certification.</p>
                  <div className="space-y-2">
                    {activationRisks.slice(0, 5).map(c => {
                      const profile = profilesByCompany.get(c.id)
                      const employeeCount = employeeCountByCompany.get(c.id) || 0
                      const certCount = certCountByCompany.get(c.id) || 0
                      return (
                        <div key={c.id} className="flex flex-wrap items-center justify-between gap-3 bg-slate-800/50 rounded-xl p-4 border border-white/5">
                          <div><span className="font-medium text-white">{c.name}</span><span className="text-sm text-slate-400 ml-3">{profile?.email}</span></div>
                          <span className="text-sm text-amber-300">{employeeCount} employees · {certCount} certifications</span>
                        </div>
                      )
                    })}
                  </div>
                </div>
              )}

              {/* Charts Row */}
              <div className="grid lg:grid-cols-2 gap-6">
                {/* Growth Chart */}
                <GlassCard>
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-sm font-semibold text-white flex items-center gap-2">
                      <TrendingUp className="h-4 w-4 text-blue-400" /> Growth (12 Weeks)
                    </h3>
                  </div>
                  <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={weeklySignups}>
                        <defs>
                          <linearGradient id="signupGrad" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                            <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                          </linearGradient>
                          <linearGradient id="empGrad" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.3} />
                            <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0} />
                          </linearGradient>
                          <linearGradient id="certGrad" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                            <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                          </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                        <XAxis dataKey="label" stroke="#64748b" fontSize={11} tickLine={false} axisLine={false} />
                        <YAxis stroke="#64748b" fontSize={11} tickLine={false} axisLine={false} />
                        <Tooltip content={<CustomTooltip />} />
                        <Legend wrapperStyle={{ fontSize: '12px', color: '#94a3b8' }} />
                        <Area type="monotone" dataKey="signups" name="Signups" stroke="#3b82f6" strokeWidth={2} fill="url(#signupGrad)" />
                        <Area type="monotone" dataKey="employees" name="Employees" stroke="#8b5cf6" strokeWidth={2} fill="url(#empGrad)" />
                        <Area type="monotone" dataKey="certs" name="Certs" stroke="#10b981" strokeWidth={2} fill="url(#certGrad)" />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                </GlassCard>

                {/* Plan Distribution */}
                <GlassCard>
                  <h3 className="text-sm font-semibold text-white flex items-center gap-2 mb-4">
                    <PieChartIcon className="h-4 w-4 text-purple-400" /> Plan Distribution
                  </h3>
                  <div className="flex items-center gap-6">
                    <div className="h-56 w-56 shrink-0">
                      <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                          <Pie
                            data={planPieData}
                            cx="50%"
                            cy="50%"
                            innerRadius={55}
                            outerRadius={85}
                            paddingAngle={3}
                            dataKey="value"
                            strokeWidth={0}
                          >
                            {planPieData.map((_, i) => (
                              <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />
                            ))}
                          </Pie>
                          <Tooltip content={({ active, payload }) => {
                            if (!active || !payload?.length) return null
                            const d = payload[0].payload
                            return (
                              <div className="bg-slate-800 border border-white/10 rounded-lg px-3 py-2 shadow-xl">
                                <p className="text-sm font-medium text-white">{d.name}</p>
                                <p className="text-xs text-slate-400">{d.value} companies</p>
                                {d.revenue > 0 && <p className="text-xs text-emerald-400">${d.revenue}/mo</p>}
                              </div>
                            )
                          }} />
                        </PieChart>
                      </ResponsiveContainer>
                    </div>
                    <div className="flex-1 space-y-2.5">
                      {planPieData.map((d, i) => (
                        <div key={d.name} className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <div className="h-3 w-3 rounded-full" style={{ backgroundColor: PIE_COLORS[i % PIE_COLORS.length] }} />
                            <span className="text-sm text-slate-300">{d.name}</span>
                          </div>
                          <div className="flex items-center gap-3">
                            <span className="text-sm font-medium text-white">{d.value}</span>
                            {d.revenue > 0 && <span className="text-xs text-emerald-400">${d.revenue}/mo</span>}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </GlassCard>
              </div>

              {/* Industry & Cert Status */}
              <div className="grid lg:grid-cols-2 gap-6">
                <GlassCard>
                  <h3 className="text-sm font-semibold text-white flex items-center gap-2 mb-4">
                    <Globe className="h-4 w-4 text-cyan-400" /> Industry Breakdown
                  </h3>
                  <div className="h-56">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={industryPieData} layout="vertical">
                        <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" horizontal={false} />
                        <XAxis type="number" stroke="#64748b" fontSize={11} tickLine={false} axisLine={false} />
                        <YAxis type="category" dataKey="name" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} width={100} />
                        <Tooltip content={<CustomTooltip />} />
                        <Bar dataKey="value" name="Companies" radius={[0, 6, 6, 0]}>
                          {industryPieData.map((_, i) => (
                            <Cell key={i} fill={CHART_COLORS[i % CHART_COLORS.length]} />
                          ))}
                        </Bar>
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </GlassCard>

                <GlassCard>
                  <h3 className="text-sm font-semibold text-white flex items-center gap-2 mb-4">
                    <ShieldCheck className="h-4 w-4 text-emerald-400" /> Certification Health
                  </h3>
                  {certStatusData.length > 0 ? (
                    <div className="flex items-center gap-6">
                      <div className="h-56 w-56 shrink-0">
                        <ResponsiveContainer width="100%" height="100%">
                          <PieChart>
                            <Pie
                              data={certStatusData}
                              cx="50%"
                              cy="50%"
                              innerRadius={55}
                              outerRadius={85}
                              paddingAngle={3}
                              dataKey="value"
                              strokeWidth={0}
                            >
                              {certStatusData.map((d, i) => (
                                <Cell key={i} fill={d.fill} />
                              ))}
                            </Pie>
                            <Tooltip content={({ active, payload }) => {
                              if (!active || !payload?.length) return null
                              const d = payload[0].payload
                              return (
                                <div className="bg-slate-800 border border-white/10 rounded-lg px-3 py-2 shadow-xl">
                                  <p className="text-sm font-medium text-white">{d.name}: {d.value}</p>
                                </div>
                              )
                            }} />
                          </PieChart>
                        </ResponsiveContainer>
                      </div>
                      <div className="flex-1 space-y-3">
                        {certStatusData.map(d => (
                          <div key={d.name} className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              <div className="h-3 w-3 rounded-full" style={{ backgroundColor: d.fill }} />
                              <span className="text-sm text-slate-300">{d.name}</span>
                            </div>
                            <span className="text-sm font-medium text-white">{d.value}</span>
                          </div>
                        ))}
                        <div className="pt-2 border-t border-white/5">
                          <div className="flex items-center justify-between">
                            <span className="text-xs text-slate-400">Total</span>
                            <span className="text-sm font-bold text-white">{certifications.length}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="h-56 flex items-center justify-center text-slate-500 text-sm">No certifications yet</div>
                  )}
                </GlassCard>
              </div>

              {/* Trial Expiry Alerts */}
              {trialExpiringIn7Days.length > 0 && (
                <div className="bg-amber-500/5 border border-amber-500/20 rounded-2xl p-6">
                  <h3 className="font-semibold text-amber-400 mb-4 flex items-center gap-2">
                    <AlertTriangle className="h-5 w-5" />
                    Trials Expiring in 7 Days ({trialExpiringIn7Days.length})
                  </h3>
                  <div className="space-y-2">
                    {trialExpiringIn7Days.map(c => {
                      const profile = profilesByCompany.get(c.id)
                      const daysLeft = Math.ceil((new Date(c.trial_ends_at).getTime() - now.getTime()) / (1000 * 60 * 60 * 24))
                      return (
                        <div key={c.id} className="flex items-center justify-between bg-slate-800/50 rounded-xl p-4 border border-white/5">
                          <div>
                            <span className="font-medium text-white">{c.name}</span>
                            <span className="text-sm text-slate-400 ml-3">{profile?.email}</span>
                          </div>
                          <div className="flex items-center gap-4">
                            <span className="text-sm text-slate-400">
                              {employeeCountByCompany.get(c.id) || 0} emp, {certCountByCompany.get(c.id) || 0} certs
                            </span>
                            <span className="px-2.5 py-1 bg-amber-500/10 border border-amber-500/20 rounded-full text-xs font-semibold text-amber-400">
                              {daysLeft}d left
                            </span>
                          </div>
                        </div>
                      )
                    })}
                  </div>
                </div>
              )}

              {/* Recent Activity */}
              <div className="grid lg:grid-cols-2 gap-6">
                <GlassCard>
                  <h3 className="text-sm font-semibold text-white mb-4 flex items-center gap-2">
                    <UserPlus className="h-4 w-4 text-blue-400" /> Recent Signups
                  </h3>
                  <div className="space-y-2">
                    {recentSignups.length === 0 && <p className="text-sm text-slate-500">No signups yet.</p>}
                    {recentSignups.map(c => {
                      const profile = profilesByCompany.get(c.id)
                      return (
                        <div key={c.id} className="flex items-center justify-between py-2 border-b border-white/5 last:border-0">
                          <div className="flex items-center gap-3">
                            <div className="h-8 w-8 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white text-xs font-bold">
                              {c.name.charAt(0).toUpperCase()}
                            </div>
                            <div>
                              <span className="text-sm font-medium text-white">{c.name}</span>
                              <p className="text-xs text-slate-400">{profile?.email} · {c.signup_source || 'direct'}</p>
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <span className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${TIER_COLORS[c.plan_tier]}`}>
                              {c.plan_tier.toUpperCase()}
                            </span>
                            <span className="text-xs text-slate-500">{timeAgo(c.created_at)}</span>
                          </div>
                        </div>
                      )
                    })}
                  </div>
                </GlassCard>

                <GlassCard>
                  <h3 className="text-sm font-semibold text-white mb-4 flex items-center gap-2">
                    <FileCheck className="h-4 w-4 text-emerald-400" /> Recent Certifications
                  </h3>
                  <div className="space-y-2">
                    {recentCerts.length === 0 && <p className="text-sm text-slate-500">No certifications yet.</p>}
                    {recentCerts.map(cert => {
                      const company = companies.find(c => c.id === cert.company_id)
                      const isExpired = new Date(cert.expiry_date) < now
                      const isExpiring = !isExpired && new Date(cert.expiry_date) <= thirtyDaysFromNow
                      return (
                        <div key={cert.id} className="flex items-center justify-between py-2 border-b border-white/5 last:border-0">
                          <div className="flex items-center gap-3">
                            <div className={`h-2 w-2 rounded-full ${isExpired ? 'bg-red-400' : isExpiring ? 'bg-amber-400' : 'bg-emerald-400'}`} />
                            <div>
                              <span className="text-sm font-medium text-white">{cert.custom_name || 'Certificate'}</span>
                              <p className="text-xs text-slate-400">{company?.name}</p>
                            </div>
                          </div>
                          <div className="text-right">
                            <p className="text-xs text-slate-400">Exp: {new Date(cert.expiry_date).toLocaleDateString()}</p>
                            <p className="text-[10px] text-slate-500">{timeAgo(cert.created_at)}</p>
                          </div>
                        </div>
                      )
                    })}
                  </div>
                </GlassCard>
              </div>
            </div>
          )}

          {activeTab === 'customers' && (
            <div className="space-y-6">
              {/* Customer Table */}
              <GlassCard noPadding>
                <div className="p-6 border-b border-white/5">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <h2 className="font-semibold text-white">All Customers</h2>
                      <p className="text-xs text-slate-400 mt-0.5">{filteredCompanies.length} of {companies.length} companies</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500" />
                        <input
                          type="text"
                          placeholder="Search..."
                          value={search}
                          onChange={e => setSearch(e.target.value)}
                          className="pl-9 pr-3 py-2 bg-slate-800/50 border border-white/10 rounded-lg text-sm text-white w-56 focus:outline-none focus:ring-2 focus:ring-blue-500/40 focus:border-blue-500/40 placeholder:text-slate-500"
                        />
                      </div>
                      <select
                        value={tierFilter}
                        onChange={e => setTierFilter(e.target.value)}
                        className="bg-slate-800/50 border border-white/10 rounded-lg px-3 py-2 text-sm text-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500/40"
                      >
                        <option value="all">All Plans</option>
                        <option value="trial">Trial</option>
                        <option value="starter">Starter</option>
                        <option value="pro">Pro</option>
                        <option value="business">Business</option>
                      </select>
                      <select
                        value={industryFilter}
                        onChange={e => setIndustryFilter(e.target.value)}
                        className="bg-slate-800/50 border border-white/10 rounded-lg px-3 py-2 text-sm text-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500/40"
                      >
                        <option value="all">All Industries</option>
                        {Object.entries(INDUSTRY_LABELS).map(([k, v]) => (
                          <option key={k} value={k}>{v}</option>
                        ))}
                      </select>
                      <button
                        onClick={handleExport}
                        disabled={exporting}
                        className="flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 text-white rounded-lg text-sm hover:bg-white/10 disabled:opacity-50 transition-colors"
                      >
                        <Download className="h-4 w-4" />
                        {exporting ? 'Exporting...' : 'Export CSV'}
                      </button>
                    </div>
                  </div>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead className="bg-slate-800/30 text-left">
                      <tr>
                        <th className="px-4 py-3 text-slate-400 font-medium cursor-pointer select-none" onClick={() => toggleSort('name')}>
                          <span className="flex items-center gap-1">Company <SortIndicator field="name" activeField={sortField} direction={sortDir} /></span>
                        </th>
                        <th className="px-4 py-3 text-slate-400 font-medium">Owner</th>
                        <th className="px-4 py-3 text-slate-400 font-medium">Industry</th>
                        <th className="px-4 py-3 text-slate-400 font-medium cursor-pointer select-none" onClick={() => toggleSort('plan_tier')}>
                          <span className="flex items-center gap-1">Plan <SortIndicator field="plan_tier" activeField={sortField} direction={sortDir} /></span>
                        </th>
                        <th className="px-4 py-3 text-slate-400 font-medium">Status</th>
                        <th className="px-4 py-3 text-slate-400 font-medium cursor-pointer select-none" onClick={() => toggleSort('employees')}>
                          <span className="flex items-center gap-1">Employees <SortIndicator field="employees" activeField={sortField} direction={sortDir} /></span>
                        </th>
                        <th className="px-4 py-3 text-slate-400 font-medium cursor-pointer select-none" onClick={() => toggleSort('certs')}>
                          <span className="flex items-center gap-1">Certs <SortIndicator field="certs" activeField={sortField} direction={sortDir} /></span>
                        </th>
                        <th className="px-4 py-3 text-slate-400 font-medium">Expiring</th>
                        <th className="px-4 py-3 text-slate-400 font-medium cursor-pointer select-none" onClick={() => toggleSort('created_at')}>
                          <span className="flex items-center gap-1">Joined <SortIndicator field="created_at" activeField={sortField} direction={sortDir} /></span>
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                      {filteredCompanies.map(c => {
                        const profile = profilesByCompany.get(c.id)
                        const empCount = employeeCountByCompany.get(c.id) || 0
                        const certCount = certCountByCompany.get(c.id) || 0
                        const expCount = expiringByCompany.get(c.id) || 0
                        const isTrial = c.plan_tier === 'trial'
                        const trialExpired = isTrial && new Date(c.trial_ends_at) <= now
                        const isExpanded = expandedCompany === c.id
                        return (
                          <tr
                            key={c.id}
                            className="hover:bg-white/[0.02] cursor-pointer transition-colors"
                            onClick={() => setExpandedCompany(isExpanded ? null : c.id)}
                          >
                            <td className="px-4 py-3">
                              <div className="flex items-center gap-3">
                                <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-slate-600 to-slate-700 flex items-center justify-center text-white text-xs font-bold">
                                  {c.name.charAt(0).toUpperCase()}
                                </div>
                                <span className="font-medium text-white">{c.name}</span>
                              </div>
                            </td>
                            <td className="px-4 py-3">
                              <div className="text-white text-sm">{profile?.full_name || '—'}</div>
                              <div className="text-xs text-slate-500">{profile?.email || ''}</div>
                            </td>
                            <td className="px-4 py-3 text-slate-400">{INDUSTRY_LABELS[c.industry] || c.industry}</td>
                            <td className="px-4 py-3">
                              <span className={`px-2.5 py-1 rounded-full text-[10px] font-semibold ${TIER_COLORS[c.plan_tier]}`}>
                                {c.plan_tier.toUpperCase()}
                              </span>
                            </td>
                            <td className="px-4 py-3">
                              {isTrial ? (
                                trialExpired
                                  ? <span className="text-xs text-red-400 font-medium">Expired</span>
                                  : <span className="text-xs text-emerald-400">{Math.ceil((new Date(c.trial_ends_at).getTime() - now.getTime()) / (1000 * 60 * 60 * 24))}d left</span>
                              ) : (
                                <span className={`text-xs font-medium ${c.billing_status === 'active' || c.billing_status === 'trialing' ? 'text-emerald-400' : c.billing_status === 'past_due' || c.billing_status === 'paused' || c.billing_status === 'canceled' ? 'text-amber-400' : 'text-slate-400'}`}>
                                  {BILLING_STATUS_LABELS[c.billing_status || 'unknown']}
                                </span>
                              )}
                            </td>
                            <td className="px-4 py-3 text-slate-300 font-medium">{empCount}</td>
                            <td className="px-4 py-3 text-slate-300 font-medium">{certCount}</td>
                            <td className="px-4 py-3">
                              {expCount > 0
                                ? <span className="text-amber-400 font-medium">{expCount}</span>
                                : <span className="text-slate-600">0</span>
                              }
                            </td>
                            <td className="px-4 py-3 text-slate-500 text-xs">{timeAgo(c.created_at)}</td>
                          </tr>
                        )
                      })}
                      {filteredCompanies.length === 0 && (
                        <tr>
                          <td colSpan={9} className="px-4 py-12 text-center text-slate-500">
                            No companies found.
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </GlassCard>
            </div>
          )}

          {activeTab === 'revenue' && (
            <div className="space-y-6">
              {/* Revenue Hero */}
              <div className="grid lg:grid-cols-3 gap-4">
                <RevenueCard label="Paddle Balance (snapshot)" value="-$5.45" icon={DollarSign} gradient="from-rose-500 to-orange-500" />
                <RevenueCard
                  label="Monthly Recurring Revenue"
                  value={`$${mrr.toLocaleString()}`}
                  icon={DollarSign}
                  gradient="from-emerald-500 to-teal-500"
                />
                <RevenueCard
                  label="Annual Run Rate"
                  value={`$${arr.toLocaleString()}`}
                  icon={TrendingUp}
                  gradient="from-blue-500 to-indigo-500"
                />
                <RevenueCard
                  label="Avg Revenue/Customer"
                  value={paidCustomers.length > 0 ? `$${Math.round(mrr / paidCustomers.length)}` : '$0'}
                  icon={Target}
                  gradient="from-purple-500 to-pink-500"
                />
              </div>

              {/* Revenue Chart */}
              <GlassCard>
                <h3 className="text-sm font-semibold text-white flex items-center gap-2 mb-4">
                  <BarChart3 className="h-4 w-4 text-emerald-400" /> Revenue Trend (6 Months)
                </h3>
                <div className="h-72">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={monthlyRevenue}>
                      <defs>
                        <linearGradient id="revenueGrad" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                          <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                      <XAxis dataKey="label" stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                      <YAxis stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} tickFormatter={v => `$${v}`} />
                      <Tooltip content={<CustomTooltip />} />
                      <Area type="monotone" dataKey="revenue" name="Revenue" stroke="#10b981" strokeWidth={2.5} fill="url(#revenueGrad)" />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </GlassCard>

              {/* Revenue by Plan */}
              <GlassCard>
                <h3 className="text-sm font-semibold text-white flex items-center gap-2 mb-4">
                  <Layers className="h-4 w-4 text-purple-400" /> Revenue by Plan
                </h3>
                <div className="space-y-4">
                  {['starter', 'pro', 'business'].map(tier => {
                    const count = planDistribution[tier] || 0
                    const revenue = (PLAN_PRICES[tier] || 0) * count
                    const pct = mrr > 0 ? (revenue / mrr) * 100 : 0
                    return (
                      <div key={tier}>
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center gap-3">
                            <span className={`px-2.5 py-1 rounded-full text-[10px] font-semibold ${TIER_COLORS[tier]}`}>
                              {tier.toUpperCase()}
                            </span>
                            <span className="text-sm text-slate-300">{count} customers x ${PLAN_PRICES[tier]}/mo</span>
                          </div>
                          <span className="text-sm font-bold text-white">${revenue}/mo</span>
                        </div>
                        <div className="w-full bg-slate-700/30 rounded-full h-2 overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${pct}%` }}
                            transition={{ duration: 0.8, ease: 'easeOut' }}
                            className="h-2 rounded-full"
                            style={{
                              background: tier === 'starter' ? '#3b82f6' : tier === 'pro' ? '#8b5cf6' : '#f59e0b'
                            }}
                          />
                        </div>
                      </div>
                    )
                  })}
                </div>
              </GlassCard>

              {/* Paying Customers List */}
              <GlassCard>
                <h3 className="text-sm font-semibold text-white flex items-center gap-2 mb-4">
                  <CreditCard className="h-4 w-4 text-emerald-400" /> Paying Customers ({paidCustomers.length})
                </h3>
                {paidCustomers.length === 0 ? (
                  <p className="text-sm text-slate-500 py-8 text-center">No paying customers yet.</p>
                ) : (
                  <div className="space-y-2">
                    {paidCustomers.map(c => {
                      const profile = profilesByCompany.get(c.id)
                      return (
                        <div key={c.id} className="flex items-center justify-between py-3 border-b border-white/5 last:border-0">
                          <div className="flex items-center gap-3">
                            <div className="h-9 w-9 rounded-lg bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center text-white text-xs font-bold">
                              {c.name.charAt(0).toUpperCase()}
                            </div>
                            <div>
                              <span className="text-sm font-medium text-white">{c.name}</span>
                              <p className="text-xs text-slate-400">{profile?.email}</p>
                            </div>
                          </div>
                          <div className="flex items-center gap-4">
                            <span className={`px-2.5 py-1 rounded-full text-[10px] font-semibold ${TIER_COLORS[c.plan_tier]}`}>
                              {c.plan_tier.toUpperCase()}
                            </span>
                            <span className="text-sm font-bold text-emerald-400">${PLAN_PRICES[c.plan_tier]}/mo</span>
                          </div>
                        </div>
                      )
                    })}
                  </div>
                )}
              </GlassCard>
            </div>
          )}

          {activeTab === 'activity' && (
            <div className="space-y-6">
              {/* Activity Timeline */}
              <GlassCard>
                <h3 className="text-sm font-semibold text-white flex items-center gap-2 mb-6">
                  <Activity className="h-4 w-4 text-blue-400" /> Activity Timeline
                </h3>
                <div className="relative">
                  <div className="absolute left-[18px] top-0 bottom-0 w-px bg-white/5" />
                  <div className="space-y-0">
                    {getTimeline(companies, certifications, employees, profilesByCompany).map((event, i) => (
                      <div key={i} className="flex gap-4 pb-6 relative">
                        <div className={`h-9 w-9 rounded-full flex items-center justify-center shrink-0 z-10 ${
                          event.type === 'signup' ? 'bg-blue-500/10 border border-blue-500/30' :
                          event.type === 'cert' ? 'bg-emerald-500/10 border border-emerald-500/30' :
                          'bg-purple-500/10 border border-purple-500/30'
                        }`}>
                          {event.type === 'signup' ? <UserPlus className="h-4 w-4 text-blue-400" /> :
                           event.type === 'cert' ? <Award className="h-4 w-4 text-emerald-400" /> :
                           <Users className="h-4 w-4 text-purple-400" />}
                        </div>
                        <div className="flex-1 pt-1">
                          <p className="text-sm text-white">{event.text}</p>
                          <p className="text-xs text-slate-500 mt-0.5">{event.detail}</p>
                        </div>
                        <span className="text-xs text-slate-500 pt-1.5 shrink-0">{timeAgo(event.date)}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </GlassCard>

              {/* Growth Metrics */}
              <div className="grid lg:grid-cols-2 gap-6">
                <GlassCard>
                  <h3 className="text-sm font-semibold text-white flex items-center gap-2 mb-4">
                    <CalendarDays className="h-4 w-4 text-blue-400" /> Weekly Activity
                  </h3>
                  <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={weeklySignups}>
                        <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                        <XAxis dataKey="label" stroke="#64748b" fontSize={11} tickLine={false} axisLine={false} />
                        <YAxis stroke="#64748b" fontSize={11} tickLine={false} axisLine={false} />
                        <Tooltip content={<CustomTooltip />} />
                        <Legend wrapperStyle={{ fontSize: '12px', color: '#94a3b8' }} />
                        <Bar dataKey="signups" name="Signups" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                        <Bar dataKey="employees" name="Employees" fill="#8b5cf6" radius={[4, 4, 0, 0]} />
                        <Bar dataKey="certs" name="Certs" fill="#10b981" radius={[4, 4, 0, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </GlassCard>

                {/* Platform Stats */}
                <GlassCard>
                  <h3 className="text-sm font-semibold text-white flex items-center gap-2 mb-4">
                    <Hash className="h-4 w-4 text-cyan-400" /> Platform Numbers
                  </h3>
                  <div className="grid grid-cols-2 gap-4">
                    <NumberCard label="Total Users" value={profiles.length} />
                    <NumberCard label="Total Companies" value={companies.length} />
                    <NumberCard label="Active Employees" value={activeEmployees.length} />
                    <NumberCard label="Certifications" value={certifications.length} />
                    <NumberCard label="Expiring (30d)" value={expiringCerts.length} accent="amber" />
                    <NumberCard label="Expired" value={expiredCerts.length} accent="red" />
                    <NumberCard label="New (30d)" value={newSignupsLast30Days} accent="green" />
                    <NumberCard label="MRR" value={`$${mrr}`} accent="green" />
                  </div>
                </GlassCard>
              </div>
            </div>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  )
}

function GlassCard({ children, noPadding }: { children: React.ReactNode; noPadding?: boolean }) {
  return (
    <div className={`bg-white/[0.03] backdrop-blur-sm border border-white/[0.06] rounded-2xl shadow-xl ${noPadding ? '' : 'p-6'}`}>
      {children}
    </div>
  )
}

function HeroStat({ icon: Icon, label, value, subtext, gradient }: {
  icon: React.ComponentType<{ className?: string }>
  label: string
  value: string | number
  subtext: string
  gradient: string
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="relative group"
    >
      <div className={`absolute inset-0 bg-gradient-to-r ${gradient} rounded-2xl blur-xl opacity-20 group-hover:opacity-30 transition-opacity`} />
      <div className="relative bg-white/[0.03] backdrop-blur-sm border border-white/[0.06] rounded-2xl p-5">
        <div className="flex items-center gap-3 mb-3">
          <div className={`p-2.5 rounded-xl bg-gradient-to-r ${gradient} shadow-lg`}>
            <Icon className="h-5 w-5 text-white" />
          </div>
          <span className="text-xs font-medium text-slate-400 uppercase tracking-wider">{label}</span>
        </div>
        <div className="text-3xl font-bold text-white tracking-tight">{value}</div>
        <p className="text-xs text-slate-500 mt-1">{subtext}</p>
      </div>
    </motion.div>
  )
}

function MiniStat({ label, value, icon: Icon, color }: {
  label: string
  value: string | number
  icon: React.ComponentType<{ className?: string }>
  color: string
}) {
  return (
    <div className="bg-white/[0.03] border border-white/[0.06] rounded-xl p-3.5">
      <div className="flex items-center gap-2 mb-1">
        <Icon className={`h-3.5 w-3.5 ${color}`} />
        <span className="text-[10px] font-medium text-slate-500 uppercase tracking-wider">{label}</span>
      </div>
      <div className="text-xl font-bold text-white">{value}</div>
    </div>
  )
}

function RevenueCard({ label, value, icon: Icon, gradient }: {
  label: string
  value: string
  icon: React.ComponentType<{ className?: string }>
  gradient: string
}) {
  return (
    <div className="relative group">
      <div className={`absolute inset-0 bg-gradient-to-r ${gradient} rounded-2xl blur-xl opacity-15 group-hover:opacity-25 transition-opacity`} />
      <div className="relative bg-white/[0.03] backdrop-blur-sm border border-white/[0.06] rounded-2xl p-6 text-center">
        <div className={`mx-auto p-3 rounded-xl bg-gradient-to-r ${gradient} w-fit mb-3 shadow-lg`}>
          <Icon className="h-6 w-6 text-white" />
        </div>
        <div className="text-3xl font-bold text-white tracking-tight">{value}</div>
        <p className="text-xs text-slate-400 mt-1">{label}</p>
      </div>
    </div>
  )
}

function NumberCard({ label, value, accent }: { label: string; value: string | number; accent?: string }) {
  const colorMap: Record<string, string> = {
    amber: 'text-amber-400',
    red: 'text-red-400',
    green: 'text-emerald-400',
  }
  return (
    <div className="bg-slate-800/30 rounded-xl p-3.5 border border-white/5">
      <div className={`text-xl font-bold ${accent ? colorMap[accent] : 'text-white'}`}>{value}</div>
      <div className="text-[10px] text-slate-500 uppercase tracking-wider mt-0.5">{label}</div>
    </div>
  )
}

function timeAgo(dateStr: string): string {
  const now = Date.now()
  const date = new Date(dateStr).getTime()
  const diff = now - date
  const mins = Math.floor(diff / 60000)
  const hours = Math.floor(diff / 3600000)
  const days = Math.floor(diff / 86400000)
  if (mins < 1) return 'just now'
  if (mins < 60) return `${mins}m ago`
  if (hours < 24) return `${hours}h ago`
  if (days < 7) return `${days}d ago`
  if (days < 30) return `${Math.floor(days / 7)}w ago`
  return `${Math.floor(days / 30)}mo ago`
}

function getTimeline(
  companies: Company[],
  certifications: Certification[],
  employees: Employee[],
  profilesByCompany: Map<string, Profile>
) {
  const events: { type: 'signup' | 'cert' | 'employee'; text: string; detail: string; date: string }[] = []

  companies.forEach(c => {
    const profile = profilesByCompany.get(c.id)
    events.push({
      type: 'signup',
      text: `${c.name} signed up`,
      detail: `${profile?.full_name || ''} (${profile?.email || ''}) - ${INDUSTRY_LABELS[c.industry] || c.industry}`,
      date: c.created_at,
    })
  })

  certifications.forEach(cert => {
    const company = companies.find(c => c.id === cert.company_id)
    events.push({
      type: 'cert',
      text: `New certification added`,
      detail: `${cert.custom_name || 'Certificate'} - ${company?.name || ''}`,
      date: cert.created_at,
    })
  })

  employees.forEach(emp => {
    const company = companies.find(c => c.id === emp.company_id)
    events.push({
      type: 'employee',
      text: `Employee added`,
      detail: company?.name || '',
      date: emp.created_at,
    })
  })

  return events.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()).slice(0, 20)
}

'use client'

import { useState, useMemo } from 'react'
import { PLANS } from '@/lib/stripe'
import {
  Building2, Users, Award, AlertTriangle, DollarSign, TrendingUp,
  Clock, Search, Download, ChevronDown, ChevronUp, ArrowUpDown,
  UserPlus, FileCheck
} from 'lucide-react'

type Company = {
  id: string
  name: string
  industry: string
  plan_tier: string
  trial_ends_at: string
  created_at: string
  stripe_customer_id: string | null
  stripe_subscription_id: string | null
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

const PLAN_PRICES: Record<string, number> = {
  starter: 49,
  pro: 99,
  business: 149,
}

const TIER_COLORS: Record<string, string> = {
  trial: 'bg-gray-100 text-gray-700',
  starter: 'bg-blue-100 text-blue-700',
  pro: 'bg-purple-100 text-purple-700',
  business: 'bg-amber-100 text-amber-700',
  enterprise: 'bg-emerald-100 text-emerald-700',
}

const INDUSTRY_LABELS: Record<string, string> = {
  trucking: 'Trucking',
  construction: 'Construction',
  healthcare: 'Healthcare',
  food_service: 'Food Service',
  manufacturing: 'Manufacturing',
  other: 'Other',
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
  const [search, setSearch] = useState('')
  const [tierFilter, setTierFilter] = useState<string>('all')
  const [industryFilter, setIndustryFilter] = useState<string>('all')
  const [sortField, setSortField] = useState<SortField>('created_at')
  const [sortDir, setSortDir] = useState<SortDir>('desc')
  const [exporting, setExporting] = useState(false)

  const now = new Date()
  const thirtyDaysFromNow = new Date(now.getTime() + 30 * 24 * 60 * 60 * 1000)
  const sevenDaysFromNow = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000)

  const profilesByCompany = useMemo(() => {
    const map = new Map<string, Profile>()
    profiles.forEach(p => {
      if (!map.has(p.company_id)) map.set(p.company_id, p)
    })
    return map
  }, [profiles])

  const employeeCountByCompany = useMemo(() => {
    const map = new Map<string, number>()
    employees.forEach(e => {
      if (e.status === 'active') {
        map.set(e.company_id, (map.get(e.company_id) || 0) + 1)
      }
    })
    return map
  }, [employees])

  const certCountByCompany = useMemo(() => {
    const map = new Map<string, number>()
    certifications.forEach(c => {
      map.set(c.company_id, (map.get(c.company_id) || 0) + 1)
    })
    return map
  }, [certifications])

  const expiringByCompany = useMemo(() => {
    const map = new Map<string, number>()
    certifications.forEach(c => {
      const exp = new Date(c.expiry_date)
      if (exp <= thirtyDaysFromNow && exp >= now) {
        map.set(c.company_id, (map.get(c.company_id) || 0) + 1)
      }
    })
    return map
  }, [certifications])

  const activeTrials = companies.filter(c => c.plan_tier === 'trial' && new Date(c.trial_ends_at) > now)
  const expiredTrials = companies.filter(c => c.plan_tier === 'trial' && new Date(c.trial_ends_at) <= now)
  const paidCustomers = companies.filter(c => ['starter', 'pro', 'business', 'enterprise'].includes(c.plan_tier))
  const activeEmployees = employees.filter(e => e.status === 'active')
  const expiringCerts = certifications.filter(c => {
    const exp = new Date(c.expiry_date)
    return exp <= thirtyDaysFromNow && exp >= now
  })

  const mrr = paidCustomers.reduce((sum, c) => sum + (PLAN_PRICES[c.plan_tier] || 0), 0)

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

  const industryDistribution = useMemo(() => {
    const dist: Record<string, number> = {}
    companies.forEach(c => { dist[c.industry] = (dist[c.industry] || 0) + 1 })
    return dist
  }, [companies])

  const weeklySignups = useMemo(() => {
    const weeks: { label: string; count: number }[] = []
    for (let i = 11; i >= 0; i--) {
      const weekStart = new Date(now.getTime() - (i + 1) * 7 * 24 * 60 * 60 * 1000)
      const weekEnd = new Date(now.getTime() - i * 7 * 24 * 60 * 60 * 1000)
      const count = companies.filter(c => {
        const d = new Date(c.created_at)
        return d >= weekStart && d < weekEnd
      }).length
      const label = `${weekStart.getMonth() + 1}/${weekStart.getDate()}`
      weeks.push({ label, count })
    }
    return weeks
  }, [companies])

  const maxWeeklySignup = Math.max(...weeklySignups.map(w => w.count), 1)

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
  ).slice(0, 10)

  const recentCerts = [...certifications].sort((a, b) =>
    new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
  ).slice(0, 10)

  function toggleSort(field: SortField) {
    if (sortField === field) {
      setSortDir(d => d === 'asc' ? 'desc' : 'asc')
    } else {
      setSortField(field)
      setSortDir('desc')
    }
  }

  function SortIcon({ field }: { field: SortField }) {
    if (sortField !== field) return <ArrowUpDown className="h-3.5 w-3.5 text-gray-400" />
    return sortDir === 'asc' ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />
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
    } catch {
      alert('Export failed. Please try again.')
    } finally {
      setExporting(false)
    }
  }

  const conversionRate = companies.length > 0
    ? ((paidCustomers.length / companies.length) * 100).toFixed(1)
    : '0'

  return (
    <div className="space-y-8">
      {/* Overview Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <StatCard icon={Building2} label="Total Companies" value={companies.length} color="blue" />
        <StatCard icon={Clock} label="Active Trials" value={activeTrials.length} color="yellow" />
        <StatCard icon={TrendingUp} label="Paid Customers" value={paidCustomers.length} color="green" />
        <StatCard icon={AlertTriangle} label="Expired Trials" value={expiredTrials.length} color="red" />
        <StatCard icon={DollarSign} label="MRR" value={`$${mrr.toLocaleString()}`} color="emerald" />
        <StatCard icon={Users} label="Total Employees" value={activeEmployees.length} color="indigo" />
        <StatCard icon={Award} label="Total Certs" value={certifications.length} color="purple" />
        <StatCard icon={AlertTriangle} label="Expiring (30d)" value={expiringCerts.length} color="orange" />
      </div>

      {/* Conversion Rate */}
      <div className="bg-white rounded-xl border p-6">
        <div className="flex items-center justify-between mb-1">
          <h2 className="font-semibold text-gray-900">Trial → Paid Conversion</h2>
          <span className="text-2xl font-bold text-green-600">{conversionRate}%</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-3">
          <div
            className="bg-green-500 h-3 rounded-full transition-all"
            style={{ width: `${Math.min(parseFloat(conversionRate), 100)}%` }}
          />
        </div>
        <p className="text-xs text-gray-500 mt-2">
          {paidCustomers.length} paid out of {companies.length} total signups
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {/* Growth Chart */}
        <div className="bg-white rounded-xl border p-6">
          <h2 className="font-semibold text-gray-900 mb-4">Signups (last 12 weeks)</h2>
          <div className="flex items-end gap-1.5 h-40">
            {weeklySignups.map((w, i) => (
              <div key={i} className="flex-1 flex flex-col items-center gap-1">
                <span className="text-xs font-medium text-gray-700">{w.count || ''}</span>
                <div
                  className="w-full bg-blue-500 rounded-t transition-all"
                  style={{ height: `${(w.count / maxWeeklySignup) * 100}%`, minHeight: w.count > 0 ? 4 : 0 }}
                />
                <span className="text-[10px] text-gray-400">{w.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Revenue Breakdown */}
        <div className="bg-white rounded-xl border p-6">
          <h2 className="font-semibold text-gray-900 mb-4">Plan Distribution</h2>
          <div className="space-y-3">
            {Object.entries(planDistribution).map(([tier, count]) => {
              const pct = companies.length > 0 ? (count / companies.length) * 100 : 0
              const revenue = (PLAN_PRICES[tier] || 0) * count
              return (
                <div key={tier}>
                  <div className="flex items-center justify-between text-sm mb-1">
                    <div className="flex items-center gap-2">
                      <span className={`px-2 py-0.5 rounded text-xs font-medium ${TIER_COLORS[tier] || 'bg-gray-100 text-gray-700'}`}>
                        {tier.charAt(0).toUpperCase() + tier.slice(1)}
                      </span>
                      <span className="text-gray-600">{count} companies</span>
                    </div>
                    {revenue > 0 && <span className="text-gray-500 text-xs">${revenue}/mo</span>}
                  </div>
                  <div className="w-full bg-gray-100 rounded-full h-2">
                    <div className="bg-blue-500 h-2 rounded-full" style={{ width: `${pct}%` }} />
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>

      {/* Industry Breakdown */}
      <div className="bg-white rounded-xl border p-6">
        <h2 className="font-semibold text-gray-900 mb-4">Industry Breakdown</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {Object.entries(industryDistribution).sort((a, b) => b[1] - a[1]).map(([industry, count]) => (
            <div key={industry} className="text-center p-3 bg-gray-50 rounded-lg">
              <div className="text-2xl font-bold text-gray-900">{count}</div>
              <div className="text-xs text-gray-500">{INDUSTRY_LABELS[industry] || industry}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Trial Expiry Alerts */}
      {trialExpiringIn7Days.length > 0 && (
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-6">
          <h2 className="font-semibold text-amber-900 mb-3 flex items-center gap-2">
            <AlertTriangle className="h-5 w-5" />
            Trials Expiring in 7 Days ({trialExpiringIn7Days.length})
          </h2>
          <div className="space-y-2">
            {trialExpiringIn7Days.map(c => {
              const profile = profilesByCompany.get(c.id)
              const daysLeft = Math.ceil((new Date(c.trial_ends_at).getTime() - now.getTime()) / (1000 * 60 * 60 * 24))
              return (
                <div key={c.id} className="flex items-center justify-between bg-white rounded-lg p-3 border border-amber-100">
                  <div>
                    <span className="font-medium text-gray-900">{c.name}</span>
                    <span className="text-sm text-gray-500 ml-3">{profile?.email}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-sm text-gray-500">
                      {employeeCountByCompany.get(c.id) || 0} employees, {certCountByCompany.get(c.id) || 0} certs
                    </span>
                    <span className="text-sm font-medium text-amber-700">{daysLeft}d left</span>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      )}

      {/* Customer Table */}
      <div className="bg-white rounded-xl border">
        <div className="p-6 border-b">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <h2 className="font-semibold text-gray-900">All Customers ({filteredCompanies.length})</h2>
            <div className="flex items-center gap-3">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search name or email..."
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                  className="pl-9 pr-3 py-2 border rounded-lg text-sm w-64 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <select
                value={tierFilter}
                onChange={e => setTierFilter(e.target.value)}
                className="border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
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
                className="border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="all">All Industries</option>
                {Object.entries(INDUSTRY_LABELS).map(([k, v]) => (
                  <option key={k} value={k}>{v}</option>
                ))}
              </select>
              <button
                onClick={handleExport}
                disabled={exporting}
                className="flex items-center gap-2 px-3 py-2 bg-gray-900 text-white rounded-lg text-sm hover:bg-gray-800 disabled:opacity-50"
              >
                <Download className="h-4 w-4" />
                {exporting ? 'Exporting...' : 'CSV'}
              </button>
            </div>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 text-left text-gray-500">
              <tr>
                <th className="px-4 py-3 cursor-pointer select-none" onClick={() => toggleSort('name')}>
                  <span className="flex items-center gap-1">Company <SortIcon field="name" /></span>
                </th>
                <th className="px-4 py-3">Owner</th>
                <th className="px-4 py-3">Industry</th>
                <th className="px-4 py-3 cursor-pointer select-none" onClick={() => toggleSort('plan_tier')}>
                  <span className="flex items-center gap-1">Plan <SortIcon field="plan_tier" /></span>
                </th>
                <th className="px-4 py-3">Trial Expires</th>
                <th className="px-4 py-3 cursor-pointer select-none" onClick={() => toggleSort('employees')}>
                  <span className="flex items-center gap-1">Employees <SortIcon field="employees" /></span>
                </th>
                <th className="px-4 py-3 cursor-pointer select-none" onClick={() => toggleSort('certs')}>
                  <span className="flex items-center gap-1">Certs <SortIcon field="certs" /></span>
                </th>
                <th className="px-4 py-3">Expiring</th>
                <th className="px-4 py-3 cursor-pointer select-none" onClick={() => toggleSort('created_at')}>
                  <span className="flex items-center gap-1">Signed Up <SortIcon field="created_at" /></span>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {filteredCompanies.map(c => {
                const profile = profilesByCompany.get(c.id)
                const empCount = employeeCountByCompany.get(c.id) || 0
                const certCount = certCountByCompany.get(c.id) || 0
                const expCount = expiringByCompany.get(c.id) || 0
                const isTrial = c.plan_tier === 'trial'
                const trialExpired = isTrial && new Date(c.trial_ends_at) <= now
                return (
                  <tr key={c.id} className="hover:bg-gray-50">
                    <td className="px-4 py-3 font-medium text-gray-900">{c.name}</td>
                    <td className="px-4 py-3">
                      <div className="text-gray-900">{profile?.full_name || '—'}</div>
                      <div className="text-xs text-gray-500">{profile?.email || ''}</div>
                    </td>
                    <td className="px-4 py-3 text-gray-600">{INDUSTRY_LABELS[c.industry] || c.industry}</td>
                    <td className="px-4 py-3">
                      <span className={`px-2 py-0.5 rounded text-xs font-medium ${TIER_COLORS[c.plan_tier] || 'bg-gray-100'}`}>
                        {c.plan_tier.charAt(0).toUpperCase() + c.plan_tier.slice(1)}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-sm">
                      {isTrial ? (
                        <span className={trialExpired ? 'text-red-600 font-medium' : 'text-gray-600'}>
                          {trialExpired ? 'Expired' : new Date(c.trial_ends_at).toLocaleDateString()}
                        </span>
                      ) : '—'}
                    </td>
                    <td className="px-4 py-3 text-gray-600">{empCount}</td>
                    <td className="px-4 py-3 text-gray-600">{certCount}</td>
                    <td className="px-4 py-3">
                      {expCount > 0 ? (
                        <span className="text-amber-600 font-medium">{expCount}</span>
                      ) : (
                        <span className="text-gray-400">0</span>
                      )}
                    </td>
                    <td className="px-4 py-3 text-gray-500 text-xs">
                      {new Date(c.created_at).toLocaleDateString()}
                    </td>
                  </tr>
                )
              })}
              {filteredCompanies.length === 0 && (
                <tr>
                  <td colSpan={9} className="px-4 py-8 text-center text-gray-500">
                    No companies found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl border p-6">
          <h2 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
            <UserPlus className="h-4 w-4" /> Recent Signups
          </h2>
          <div className="space-y-3">
            {recentSignups.length === 0 && <p className="text-sm text-gray-500">No signups yet.</p>}
            {recentSignups.map(c => {
              const profile = profilesByCompany.get(c.id)
              return (
                <div key={c.id} className="flex items-center justify-between">
                  <div>
                    <span className="text-sm font-medium text-gray-900">{c.name}</span>
                    <span className="text-xs text-gray-500 ml-2">{profile?.email}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className={`px-2 py-0.5 rounded text-xs font-medium ${TIER_COLORS[c.plan_tier]}`}>
                      {c.plan_tier}
                    </span>
                    <span className="text-xs text-gray-400">
                      {new Date(c.created_at).toLocaleDateString()}
                    </span>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        <div className="bg-white rounded-xl border p-6">
          <h2 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
            <FileCheck className="h-4 w-4" /> Recent Certifications
          </h2>
          <div className="space-y-3">
            {recentCerts.length === 0 && <p className="text-sm text-gray-500">No certifications yet.</p>}
            {recentCerts.map(cert => {
              const company = companies.find(c => c.id === cert.company_id)
              return (
                <div key={cert.id} className="flex items-center justify-between">
                  <div>
                    <span className="text-sm font-medium text-gray-900">
                      {cert.custom_name || 'Certificate'}
                    </span>
                    <span className="text-xs text-gray-500 ml-2">{company?.name}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-gray-500">
                      Exp: {new Date(cert.expiry_date).toLocaleDateString()}
                    </span>
                    <span className="text-xs text-gray-400">
                      {new Date(cert.created_at).toLocaleDateString()}
                    </span>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}

function StatCard({ icon: Icon, label, value, color }: {
  icon: React.ComponentType<{ className?: string }>
  label: string
  value: string | number
  color: string
}) {
  const colorMap: Record<string, string> = {
    blue: 'bg-blue-50 text-blue-600',
    yellow: 'bg-yellow-50 text-yellow-600',
    green: 'bg-green-50 text-green-600',
    red: 'bg-red-50 text-red-600',
    emerald: 'bg-emerald-50 text-emerald-600',
    indigo: 'bg-indigo-50 text-indigo-600',
    purple: 'bg-purple-50 text-purple-600',
    orange: 'bg-orange-50 text-orange-600',
  }
  return (
    <div className="bg-white rounded-xl border p-4">
      <div className="flex items-center gap-3">
        <div className={`p-2 rounded-lg ${colorMap[color]}`}>
          <Icon className="h-5 w-5" />
        </div>
        <div>
          <div className="text-2xl font-bold text-gray-900">{value}</div>
          <div className="text-xs text-gray-500">{label}</div>
        </div>
      </div>
    </div>
  )
}

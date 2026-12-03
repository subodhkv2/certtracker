'use client'

import { useState, useMemo, Fragment, useEffect, useTransition } from 'react'
import { useRouter } from 'next/navigation'
import {
  Building2, Users, Award, AlertTriangle, DollarSign, TrendingUp,
  Clock, Search, Download, ChevronDown, ChevronUp, ArrowUpDown,
  UserPlus, FileCheck, Activity, BarChart3, PieChart as PieChartIcon,
  Target, Globe, ShieldCheck,
  Layers, CreditCard, CalendarDays, Hash, Server, RefreshCw,
  ExternalLink, Copy, Check, Mail, Bell, Inbox, Settings
} from 'lucide-react'
import { PLANS } from '@/lib/plans'
import { isOwnerEmail } from '@/lib/owner'
import type { PaddleAdminData, PaddleAdminSubscription, PaddleAdminTransaction } from '@/lib/paddle'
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

type ReminderLog = {
  sent_at: string
  channel: string
  certification_id: string
}

type Lead = {
  id: string
  name: string
  email: string
  company: string
  source: string
  created_at: string
}

type SortField = 'name' | 'plan_tier' | 'employees' | 'certs' | 'created_at'
type SortDir = 'asc' | 'desc'
type Tab = 'overview' | 'customers' | 'revenue' | 'activity' | 'system'

// Single source of truth: prices come from lib/plans.ts (cents) so the admin
// can never drift from the public pricing page. Tiers without a list price
// (e.g. legacy "enterprise") render as "Custom" instead of a wrong number.
function planMonthlyPrice(tier: string): number {
  const plan = (PLANS as Record<string, { price?: number } | undefined>)[tier]
  return plan?.price ? plan.price / 100 : 0
}

function planPriceLabel(tier: string): string {
  const price = planMonthlyPrice(tier)
  return price > 0 ? `$${price}/mo` : 'Custom'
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
  reminderLogs,
  leads,
  paddle,
  fetchedAt,
  deployedCommit,
}: {
  companies: Company[]
  profiles: Profile[]
  employees: Employee[]
  certifications: Certification[]
  reminderLogs: ReminderLog[]
  leads: Lead[]
  paddle: PaddleAdminData
  fetchedAt: string
  deployedCommit: string | null
}) {
  const router = useRouter()
  const [copiedId, setCopiedId] = useState<string | null>(null)
  const [activeTab, setActiveTab] = useState<Tab>('overview')
  const [search, setSearch] = useState('')
  const [tierFilter, setTierFilter] = useState<string>('all')
  const [industryFilter, setIndustryFilter] = useState<string>('all')
  const [sortField, setSortField] = useState<SortField>('created_at')
  const [sortDir, setSortDir] = useState<SortDir>('desc')
  const [exporting, setExporting] = useState(false)
  const [expandedCompany, setExpandedCompany] = useState<string | null>(null)
  const [autoRefresh, setAutoRefresh] = useState(true)
  const [isRefreshing, startRefreshTransition] = useTransition()
  const [lastUpdatedAt, setLastUpdatedAt] = useState(fetchedAt)

  // Keep the "Updated" clock in sync whenever the server re-renders us
  // with a newer fetchedAt (manual Refresh or an auto-refresh tick).
  useEffect(() => { setLastUpdatedAt(fetchedAt) }, [fetchedAt])

  // AUTO-UPDATE: re-fetch the whole page from the database + Paddle every
  // 60 seconds while this tab is visible, so the numbers never go stale.
  // No polling while the tab is hidden, and the owner can pause it.
  useEffect(() => {
    if (!autoRefresh) return
    const id = setInterval(() => {
      if (document.visibilityState !== 'visible') return
      startRefreshTransition(() => { router.refresh() })
    }, 60000)
    return () => clearInterval(id)
  }, [autoRefresh, router])

  function handleRefresh() {
    startRefreshTransition(() => { router.refresh() })
  }

  // The clock must follow the freshest server fetch, not the mount time:
  // every auto-refresh tick re-renders us with a new fetchedAt, so all
  // time windows (trials, expiring certs, 30-day stats) stay live too.
  // (The old mount-time `now` froze every time window at page load.)
  const now = useMemo(() => new Date(fetchedAt), [fetchedAt])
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

  // The owner's own shell company (getcerttracker) is not a customer: it
  // sits on an expired trial by design, so counting it as an 'expired
  // trial' or in the conversion funnel would misstate the real business.
  const ownerCompanyIds = useMemo(() => {
    const ids = new Set<string>()
    profiles.forEach(p => { if (isOwnerEmail(p.email)) ids.add(p.company_id) })
    return ids
  }, [profiles])
  const customerCompanies = useMemo(() => companies.filter(c => !ownerCompanyIds.has(c.id)), [companies, ownerCompanyIds])
  const activeTrials = customerCompanies.filter(c => c.plan_tier === 'trial' && new Date(c.trial_ends_at) > now)
  const expiredTrials = customerCompanies.filter(c => c.plan_tier === 'trial' && new Date(c.trial_ends_at) <= now)
  const paidCustomers = companies.filter(c => ['starter', 'pro', 'business', 'enterprise', 'fleet'].includes(c.plan_tier))
  const confirmedPaidCustomers = paidCustomers.filter(c => c.billing_status === 'active' || c.billing_status === 'trialing')
  const unverifiedPaidCustomers = paidCustomers.filter(c => !c.billing_status || c.billing_status === 'unknown')
  const activeEmployees = employees.filter(e => e.status === 'active')
  const expiringCerts = certifications.filter(c => {
    const exp = new Date(c.expiry_date)
    return exp <= thirtyDaysFromNow && exp >= now
  })
  const expiredCerts = certifications.filter(c => new Date(c.expiry_date) < now)

  // MRR is GROSS list-price MRR (annual plans counted at their monthly list
  // price — the companies table stores no billing interval). "Confirmed"
  // counts only billing_status active/trialing; anything else stays
  // unverified until the Paddle reconciliation cron or a live Paddle lookup
  // confirms it.
  const mrr = paidCustomers.reduce((sum, c) => sum + planMonthlyPrice(c.plan_tier), 0)
  const confirmedMrr = confirmedPaidCustomers.reduce((sum, c) => sum + planMonthlyPrice(c.plan_tier), 0)
  const arr = confirmedMrr * 12

  // NET MRR — Paddle's fee is 5% + $0.50 on the amount actually charged,
  // which INCLUDES tax. Applying the fee to the list price alone understates
  // it by 5% of the tax (verified: Pro $99 + $8.29 NY tax = $107.29 gross,
  // fee $5.86, net $93.14 — the old list-price formula gave $93.55).
  // So when a live Paddle transaction exists for a subscription, the fee is
  // computed from that transaction's total (the real gross); an annual
  // transaction's fee is spread over 12 months. Only when no transaction is
  // available do we fall back to the list-price estimate, and the UI marks
  // the net as estimated.
  const latestTxnBySubscription = useMemo(() => {
    const map = new Map<string, PaddleAdminTransaction>()
    // Transactions arrive newest-first (order_by created_at desc), so the
    // first one seen per subscription is its latest completed payment.
    for (const t of paddle.transactions) {
      if (t.subscriptionId && !map.has(t.subscriptionId)) map.set(t.subscriptionId, t)
    }
    return map
  }, [paddle])
  const paddleSubById = useMemo(() => {
    const map = new Map<string, PaddleAdminSubscription>()
    paddle.subscriptions.forEach(s => map.set(s.id, s))
    return map
  }, [paddle])
  const netMrrResult = useMemo(() => {
    let net = 0
    let estimated = false
    for (const c of confirmedPaidCustomers) {
      const list = planMonthlyPrice(c.plan_tier)
      if (list <= 0) continue
      const sub = c.paddle_subscription_id ? paddleSubById.get(c.paddle_subscription_id) : undefined
      const txn = sub ? latestTxnBySubscription.get(sub.id) : undefined
      if (sub && txn && txn.currency === 'USD' && txn.total > 0) {
        const months = sub.interval === 'year' ? 12 : 1
        const feePerMonth = (txn.total * 0.05 + 0.5) / months
        net += Math.max(list - feePerMonth, 0)
      } else {
        estimated = true
        net += Math.max(list * 0.95 - 0.5, 0)
      }
    }
    return { net, estimated }
  }, [confirmedPaidCustomers, paddleSubById, latestTxnBySubscription])
  const netMrr = netMrrResult.net
  const netMrrEstimated = netMrrResult.estimated

  // Most recent completed Paddle payment (any customer) — shown in Revenue
  // so a $0 "cash collected (30d)" is understandable at a glance.
  const lastPaddlePaymentAt = paddle.transactions.length > 0
    ? paddle.transactions.reduce((latest, t) => (t.createdAt > latest ? t.createdAt : latest), paddle.transactions[0].createdAt)
    : null

  const newSignupsLast30Days = companies.filter(c => new Date(c.created_at) >= thirtyDaysAgo).length
  const newEmployeesLast30Days = employees.filter(e => new Date(e.created_at) >= thirtyDaysAgo).length
  const newCertsLast30Days = certifications.filter(c => new Date(c.created_at) >= thirtyDaysAgo).length

  const avgCertsPerEmployee = activeEmployees.length > 0
    ? (certifications.length / activeEmployees.length).toFixed(1)
    : '0'

  const conversionRate = customerCompanies.length > 0
    ? ((paidCustomers.length / customerCompanies.length) * 100).toFixed(1)
    : '0'

  const activatedCompanies = customerCompanies.filter(c =>
    (employeeCountByCompany.get(c.id) || 0) > 0 && (certCountByCompany.get(c.id) || 0) > 0
  )
  const activationRate = customerCompanies.length > 0
    ? ((activatedCompanies.length / customerCompanies.length) * 100).toFixed(1)
    : '0'
  const activationRisks = customerCompanies
    .filter(c => {
      const employeeCount = employeeCountByCompany.get(c.id) || 0
      const certCount = certCountByCompany.get(c.id) || 0
      return (['starter', 'pro', 'business', 'enterprise', 'fleet'].includes(c.plan_tier) || new Date(c.trial_ends_at) > now) &&
        (employeeCount === 0 || certCount === 0)
    })
    .sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())

  const trialExpiringIn7Days = customerCompanies.filter(c => {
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
        revenue: planMonthlyPrice(tier) * count,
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
      const revenue = paidAtTime.reduce((sum, c) => sum + planMonthlyPrice(c.plan_tier), 0)
      months.push({ label, revenue, customers: paidAtTime.length })
    }
    return months
  }, [companies, now])

  // --- Live Paddle (real money, not estimates) ---
  const paddleAvailable = !paddle.error
  const paddleMrr = paddle.subscriptions.reduce((sum, s) => sum + s.monthlyAmount, 0)
  const paddleCash30d = useMemo(() => {
    const cutoff = now.getTime() - 30 * 24 * 60 * 60 * 1000
    return paddle.transactions
      .filter(t => t.currency === 'USD' && new Date(t.createdAt).getTime() >= cutoff)
      .reduce((sum, t) => sum + t.total, 0)
  }, [paddle, now])
  const paddleMonthlyCash = useMemo(() => {
    const months: { label: string; revenue: number; customers: number }[] = []
    for (let i = 5; i >= 0; i--) {
      const d = new Date(now.getFullYear(), now.getMonth() - i, 1)
      const label = d.toLocaleDateString('en-US', { month: 'short' })
      const revenue = paddle.transactions
        .filter(t => {
          const td = new Date(t.createdAt)
          return t.currency === 'USD' && td.getFullYear() === d.getFullYear() && td.getMonth() === d.getMonth()
        })
        .reduce((sum, t) => sum + t.total, 0)
      months.push({ label, revenue, customers: 0 })
    }
    return months
  }, [paddle, now])
  const paddleHasCashHistory = paddleMonthlyCash.some(m => m.revenue > 0)
  const revenueChartData = paddleHasCashHistory ? paddleMonthlyCash : monthlyRevenue
  const revenueChartEstimated = !paddleHasCashHistory

  // --- Reminder delivery (last 30 days) ---
  const reminderStats = useMemo(() => {
    const cutoff = now.getTime() - 30 * 24 * 60 * 60 * 1000
    const recent = reminderLogs.filter(r => new Date(r.sent_at).getTime() >= cutoff)
    return {
      total: recent.length,
      email: recent.filter(r => r.channel === 'email').length,
      sms: recent.filter(r => r.channel === 'sms').length,
      lastSentAt: reminderLogs.length > 0 ? reminderLogs[0].sent_at : null,
    }
  }, [reminderLogs, now])

  // --- Leads ---
  const leadsLast7d = leads.filter(l => new Date(l.created_at).getTime() >= now.getTime() - 7 * 24 * 60 * 60 * 1000).length
  const leadsLast30d = leads.filter(l => new Date(l.created_at).getTime() >= thirtyDaysAgo.getTime()).length

  // --- Founder attention: billing that needs a human ---
  const pastDueCompanies = companies.filter(c => c.billing_status === 'past_due' || c.billing_status === 'canceled')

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
    { id: 'system', label: 'System', icon: Server },
  ]

  return (
    <div className="space-y-6">
      {/* Tab Navigation + freshness */}
      <div className="flex items-center justify-between gap-4 flex-wrap">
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
      <div className="flex items-center gap-3">
        <span className="flex items-center gap-1.5 text-xs text-slate-400">
          <span className={`h-2 w-2 rounded-full ${autoRefresh ? 'bg-emerald-400 animate-pulse' : 'bg-slate-500'}`} />
          {autoRefresh ? 'Live · auto-refresh 60s' : 'Auto-refresh paused'}
        </span>
        <span className="text-xs text-slate-500">Updated {new Date(lastUpdatedAt).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', second: '2-digit' })}</span>
        <button
          onClick={() => setAutoRefresh(v => !v)}
          title={autoRefresh ? 'Pause auto-refresh' : 'Resume auto-refresh'}
          className="px-2.5 py-2 bg-white/5 border border-white/10 text-white rounded-lg text-xs hover:bg-white/10 transition-colors"
        >
          {autoRefresh ? 'Pause' : 'Resume'}
        </button>
        <button
          onClick={handleRefresh}
          disabled={isRefreshing}
          className="flex items-center gap-1.5 px-3 py-2 bg-white/5 border border-white/10 text-white rounded-lg text-sm hover:bg-white/10 disabled:opacity-60 transition-colors"
        >
          <RefreshCw className={`h-3.5 w-3.5 ${isRefreshing ? 'animate-spin' : ''}`} /> {isRefreshing ? 'Refreshing…' : 'Refresh'}
        </button>
      </div>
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
              {/* Needs attention today */}
              {(() => {
                const items: { label: string; count: number; detail: string; tab: Tab; tone: string }[] = []
                if (trialExpiringIn7Days.length > 0) items.push({ label: 'Trials expiring in 7 days', count: trialExpiringIn7Days.length, detail: 'Follow up before they lapse — open Customers →', tab: 'customers', tone: 'text-amber-400 border-amber-500/20 bg-amber-500/5' })
                if (activationRisks.length > 0) items.push({ label: 'Paid / active trials never activated', count: activationRisks.length, detail: 'No employees or no certifications yet — open Customers →', tab: 'customers', tone: 'text-blue-400 border-blue-500/20 bg-blue-500/5' })
                if (pastDueCompanies.length > 0) items.push({ label: 'Past due / canceled billing', count: pastDueCompanies.length, detail: 'Needs a human check — open Customers →', tab: 'customers', tone: 'text-red-400 border-red-500/20 bg-red-500/5' })
                if (unverifiedPaidCustomers.length > 0) items.push({ label: 'Paid tier, billing unverified', count: unverifiedPaidCustomers.length, detail: 'Reconcile against Paddle — open Revenue →', tab: 'revenue', tone: 'text-amber-400 border-amber-500/20 bg-amber-500/5' })
                if (leadsLast7d > 0) items.push({ label: 'New leads (7 days)', count: leadsLast7d, detail: 'From the free template — see Recent leads below', tab: 'overview', tone: 'text-emerald-400 border-emerald-500/20 bg-emerald-500/5' })
                if (items.length === 0) return (
                  <div className="bg-emerald-500/5 border border-emerald-500/20 rounded-2xl px-6 py-4 flex items-center gap-3">
                    <Check className="h-5 w-5 text-emerald-400" />
                    <p className="text-sm text-emerald-300 font-medium">All clear — nothing needs attention today.</p>
                  </div>
                )
                return (
                  <div className="bg-slate-800/40 border border-white/5 rounded-2xl p-5">
                    <h3 className="text-sm font-semibold text-white flex items-center gap-2 mb-3">
                      <Bell className="h-4 w-4 text-amber-400" /> Needs attention today ({items.reduce((s, i) => s + i.count, 0)})
                    </h3>
                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
                      {items.map(item => (
                        <button key={item.label} onClick={() => setActiveTab(item.tab)} className={`text-left rounded-xl border px-4 py-3 ${item.tone} hover:opacity-90 transition-opacity`}>
                          <div className="flex items-baseline gap-2">
                            <span className="text-2xl font-bold">{item.count}</span>
                            <span className="text-sm font-medium text-white">{item.label}</span>
                          </div>
                          <p className="text-xs text-slate-400 mt-1">{item.detail}</p>
                        </button>
                      ))}
                    </div>
                  </div>
                )
              })()}
              <p className="text-xs text-slate-500 -mt-2">MRR is gross list-price MRR (annual plans counted at monthly list). Net MRR subtracts Paddle&apos;s fee — 5% + $0.50 on the amount actually charged, including tax — using live Paddle transactions when available, otherwise estimated from the list price. “Confirmed” counts only billing_status active / trialing.</p>

              {/* Hero Stats */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                <HeroStat
                  icon={DollarSign}
                  label="Confirmed MRR"
                  value={`$${confirmedMrr.toLocaleString()}`}
                  subtext={unverifiedPaidCustomers.length > 0 ? `${unverifiedPaidCustomers.length} unverified · gross $${mrr.toLocaleString()}` : `${netMrrEstimated ? 'Net (est.)' : 'Net'} $${Math.round(netMrr).toLocaleString()} · $${arr.toLocaleString()} ARR`}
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

              {/* Recent leads (free template) */}
              <GlassCard>
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-sm font-semibold text-white flex items-center gap-2">
                    <Inbox className="h-4 w-4 text-cyan-400" /> Recent Leads
                  </h3>
                  <span className="text-xs text-slate-500">{leads.length} total · {leadsLast30d} last 30d</span>
                </div>
                {leads.length === 0 ? (
                  <p className="text-sm text-slate-500 py-6 text-center">No leads yet.</p>
                ) : (
                  <div className="space-y-2">
                    {leads.slice(0, 8).map(l => (
                      <div key={l.id} className="flex items-center justify-between py-2 border-b border-white/5 last:border-0">
                        <div className="flex items-center gap-3">
                          <div className="h-8 w-8 rounded-full bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center text-white text-xs font-bold">
                            {l.name.charAt(0).toUpperCase()}
                          </div>
                          <div>
                            <span className="text-sm font-medium text-white">{l.name} · {l.company}</span>
                            <p className="text-xs text-slate-400">{l.email} · {l.source}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <a href={`mailto:${l.email}`} className="flex items-center gap-1 px-2.5 py-1 bg-white/5 border border-white/10 rounded-lg text-xs text-white hover:bg-white/10">
                            <Mail className="h-3 w-3" /> Email
                          </a>
                          <span className="text-xs text-slate-500">{timeAgo(l.created_at)}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </GlassCard>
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
                        <th className="px-4 py-3 text-slate-400 font-medium">Expiring (30d)</th>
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
                          <Fragment key={c.id}>
                          <tr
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
                          {isExpanded && (
                            <tr key={`${c.id}-detail`}>
                              <td colSpan={9} className="px-4 py-5 bg-slate-800/30">
                                <div className="grid md:grid-cols-3 gap-5">
                                  <div>
                                    <p className="text-xs font-medium text-slate-500 uppercase tracking-wider mb-2">Contact</p>
                                    <p className="text-sm text-white font-medium">{profile?.full_name || '—'}</p>
                                    <p className="text-sm text-slate-400">{profile?.email || '—'}</p>
                                    <div className="flex items-center gap-2 mt-2">
                                      {profile?.email && (
                                        <a href={`mailto:${profile.email}`} className="flex items-center gap-1 px-2.5 py-1 bg-white/5 border border-white/10 rounded-lg text-xs text-white hover:bg-white/10">
                                          <Mail className="h-3 w-3" /> Email owner
                                        </a>
                                      )}
                                      <button
                                        onClick={e => {
                                          e.stopPropagation()
                                          navigator.clipboard?.writeText(c.id)
                                          setCopiedId(c.id)
                                          setTimeout(() => setCopiedId(null), 1500)
                                        }}
                                        className="flex items-center gap-1 px-2.5 py-1 bg-white/5 border border-white/10 rounded-lg text-xs text-white hover:bg-white/10"
                                      >
                                        {copiedId === c.id ? <Check className="h-3 w-3 text-emerald-400" /> : <Copy className="h-3 w-3" />}
                                        {copiedId === c.id ? 'Copied' : 'Copy company ID'}
                                      </button>
                                    </div>
                                    <p className="text-[11px] text-slate-600 mt-2 font-mono break-all">{c.id}</p>
                                  </div>
                                  <div>
                                    <p className="text-xs font-medium text-slate-500 uppercase tracking-wider mb-2">Billing</p>
                                    <p className="text-sm text-slate-300">Plan: <span className="text-white font-medium">{c.plan_tier.toUpperCase()}</span> · {planPriceLabel(c.plan_tier)}</p>
                                    <p className="text-sm text-slate-300">Status: <span className="text-white font-medium">{isTrial ? (trialExpired ? 'Trial expired' : 'Trialing') : BILLING_STATUS_LABELS[c.billing_status || 'unknown']}</span></p>
                                    {isTrial && <p className="text-sm text-slate-300">Trial ends: <span className="text-white">{new Date(c.trial_ends_at).toLocaleDateString()}</span></p>}
                                    {c.billing_status_updated_at && <p className="text-sm text-slate-300">Billing updated: <span className="text-white">{new Date(c.billing_status_updated_at).toLocaleDateString()}</span></p>}
                                    <p className="text-sm text-slate-300">Joined: <span className="text-white">{new Date(c.created_at).toLocaleDateString()}</span> · Source: {c.signup_source || 'direct'}</p>
                                  </div>
                                  <div>
                                    <p className="text-xs font-medium text-slate-500 uppercase tracking-wider mb-2">Links</p>
                                    <div className="space-y-1.5">
                                      {c.paddle_customer_id && (
                                        <a href={`https://vendors.paddle.com/customers/${c.paddle_customer_id}`} target="_blank" rel="noreferrer" className="flex items-center gap-1.5 text-sm text-blue-400 hover:text-blue-300">
                                          Paddle customer <ExternalLink className="h-3 w-3" />
                                        </a>
                                      )}
                                      {c.paddle_subscription_id && (
                                        <a href={`https://vendors.paddle.com/subscriptions/${c.paddle_subscription_id}`} target="_blank" rel="noreferrer" className="flex items-center gap-1.5 text-sm text-blue-400 hover:text-blue-300">
                                          Paddle subscription <ExternalLink className="h-3 w-3" />
                                        </a>
                                      )}
                                      <a href="https://supabase.com/dashboard/project/wevetfcezztyltocyebs/database/tables" target="_blank" rel="noreferrer" className="flex items-center gap-1.5 text-sm text-blue-400 hover:text-blue-300">
                                        Open in Supabase <ExternalLink className="h-3 w-3" />
                                      </a>
                                      <p className="text-xs text-slate-500 pt-1">{empCount} employees · {certCount} certifications · {expCount} expiring in 30d</p>
                                    </div>
                                  </div>
                                </div>
                              </td>
                            </tr>
                          )}
                          </Fragment>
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
              {!paddleAvailable && (
                <div className="bg-amber-500/5 border border-amber-500/20 rounded-2xl px-6 py-4">
                  <p className="text-sm text-amber-300 font-medium">Paddle live data unavailable: {paddle.error}</p>
                  <p className="text-xs text-slate-400 mt-1">Figures below are estimates from signup data, not Paddle transactions. <a href="https://vendors.paddle.com/" target="_blank" rel="noreferrer" className="text-amber-400 underline">Open Paddle dashboard →</a></p>
                </div>
              )}
              {/* Revenue Hero */}
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <RevenueCard label={paddleAvailable ? 'Cash collected (30d, Paddle)' : 'Cash collected (30d) — unavailable'} value={paddleAvailable ? `$${Math.round(paddleCash30d).toLocaleString()}` : '—'} icon={DollarSign} gradient="from-rose-500 to-orange-500" />
                <RevenueCard
                  label="Monthly Recurring Revenue"
                  value={`$${confirmedMrr.toLocaleString()}`}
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
                  value={confirmedPaidCustomers.length > 0 ? `$${Math.round(confirmedMrr / confirmedPaidCustomers.length)}` : '$0'}
                  icon={Target}
                  gradient="from-purple-500 to-pink-500"
                />
              </div>
              {paddleAvailable && (
                <p className="text-xs text-slate-500 -mt-2">
                  Cash collected counts completed Paddle payments in the last 30 days
                  {lastPaddlePaymentAt ? ` · Last payment ${new Date(lastPaddlePaymentAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}` : ' · No completed payments on record'}.
                </p>
              )}

              {paddleAvailable && (
                <GlassCard>
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-sm font-semibold text-white flex items-center gap-2">
                      <CreditCard className="h-4 w-4 text-emerald-400" /> Paddle — live
                    </h3>
                    <span className="text-xs text-slate-500">Live MRR ${paddleMrr.toLocaleString()} · {paddle.subscriptions.length} active · fetched {new Date(paddle.fetchedAt).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}</span>
                  </div>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <p className="text-xs font-medium text-slate-400 uppercase tracking-wider mb-2">Active subscriptions</p>
                      {paddle.subscriptions.length === 0 ? <p className="text-sm text-slate-500">None.</p> : paddle.subscriptions.map(s => {
                        const company = companies.find(c => c.paddle_subscription_id === s.id)
                        return (
                          <div key={s.id} className="flex items-center justify-between py-2 border-b border-white/5 last:border-0">
                            <div>
                              <span className="text-sm font-medium text-white">{company?.name || s.customerId || s.id}</span>
                              <p className="text-xs text-slate-400">{s.planKey ? s.planKey.toUpperCase() : 'Unknown plan'} · next bill {s.nextBilledAt ? new Date(s.nextBilledAt).toLocaleDateString() : '—'}</p>
                            </div>
                            <div className="flex items-center gap-2">
                              <span className="text-sm font-bold text-emerald-400">${s.monthlyAmount.toLocaleString()}/mo</span>
                              <a href={`https://vendors.paddle.com/subscriptions/${s.id}`} target="_blank" rel="noreferrer" className="text-slate-500 hover:text-white"><ExternalLink className="h-3.5 w-3.5" /></a>
                            </div>
                          </div>
                        )
                      })}
                    </div>
                    <div>
                      <p className="text-xs font-medium text-slate-400 uppercase tracking-wider mb-2">Recent payments (completed)</p>
                      {paddle.transactions.length === 0 ? <p className="text-sm text-slate-500">None yet.</p> : paddle.transactions.slice(0, 8).map(t => {
                        const company = companies.find(c => c.paddle_customer_id === t.customerId || c.paddle_subscription_id === t.subscriptionId)
                        return (
                          <div key={t.id} className="flex items-center justify-between py-2 border-b border-white/5 last:border-0">
                            <div>
                              <span className="text-sm font-medium text-white">{company?.name || t.customerId || 'Unknown'}</span>
                              <p className="text-xs text-slate-400">{new Date(t.createdAt).toLocaleDateString()} · {t.id}</p>
                            </div>
                            <span className="text-sm font-bold text-emerald-400">${t.total.toLocaleString()} {t.currency}</span>
                          </div>
                        )
                      })}
                    </div>
                  </div>
                </GlassCard>
              )}

              {/* Revenue Chart */}
              <GlassCard>
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-sm font-semibold text-white flex items-center gap-2">
                    <BarChart3 className="h-4 w-4 text-emerald-400" /> {revenueChartEstimated ? 'Revenue Trend (6 Months)' : 'Cash Collected (6 Months, Paddle)'}
                  </h3>
                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${revenueChartEstimated ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20' : 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'}`}>
                    {revenueChartEstimated ? 'Estimated — from signup dates' : 'Live — Paddle transactions'}
                  </span>
                </div>
                <div className="h-72">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={revenueChartData}>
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
                  {['starter', 'pro', 'business', 'fleet'].map(tier => {
                    const count = planDistribution[tier] || 0
                    const revenue = planMonthlyPrice(tier) * count
                    const pct = mrr > 0 ? (revenue / mrr) * 100 : 0
                    return (
                      <div key={tier}>
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center gap-3">
                            <span className={`px-2.5 py-1 rounded-full text-[10px] font-semibold ${TIER_COLORS[tier] || TIER_COLORS.trial}`}>
                              {tier.toUpperCase()}
                            </span>
                            <span className="text-sm text-slate-300">{count} customers x {planPriceLabel(tier)}</span>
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
                              background: tier === 'starter' ? '#3b82f6' : tier === 'pro' ? '#8b5cf6' : tier === 'fleet' ? '#06b6d4' : '#f59e0b'
                            }}
                          />
                        </div>
                      </div>
                    )
                  })}
                  {(planDistribution.enterprise || 0) > 0 && (
                    <div className="flex items-center justify-between pt-1">
                      <span className="text-sm text-slate-300">{planDistribution.enterprise} enterprise customers — price not in PLANS (custom)</span>
                      <span className="text-sm font-bold text-white">—</span>
                    </div>
                  )}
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
                            <span className="text-sm font-bold text-emerald-400">{planPriceLabel(c.plan_tier)}</span>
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
                    <NumberCard label="Confirmed MRR" value={`$${confirmedMrr}`} accent="green" />
                  </div>
                </GlassCard>
              </div>
            </div>
          )}

          {activeTab === 'system' && (
            <div className="space-y-6">
              {/* Scheduled jobs */}
              <GlassCard>
                <h3 className="text-sm font-semibold text-white flex items-center gap-2 mb-1">
                  <Clock className="h-4 w-4 text-blue-400" /> Scheduled jobs (Vercel crons)
                </h3>
                <p className="text-xs text-slate-400 mb-4">Times in UTC; IST = UTC + 5:30. “Last evidence” is the newest matching database row — a cron with no stored log can only be checked in Vercel logs.</p>
                <div className="space-y-3">
                  {[
                    { path: '/api/cron/check-expirations', schedule: '0 13 * * *', ist: '18:30 IST', purpose: 'Sends expiry reminders (90/60/30/7/1 days)', evidence: reminderStats.lastSentAt ? `Last reminder sent ${timeAgo(reminderStats.lastSentAt)}` : 'No reminders sent in the last 90 days' },
                    { path: '/api/cron/trial-drip', schedule: '0 14 * * *', ist: '19:30 IST', purpose: 'Trial drip emails (days 1, 3, 7, 12, 14)', evidence: 'No run log stored — check Vercel logs' },
                    { path: '/api/cron/reconcile-paddle', schedule: '0 15 * * *', ist: '20:30 IST', purpose: 'Upgrades trial → paid when a Paddle webhook was lost', evidence: 'No run log stored — check Vercel logs' },
                  ].map(cron => (
                    <div key={cron.path} className="flex flex-wrap items-center justify-between gap-3 bg-slate-800/30 rounded-xl px-4 py-3 border border-white/5">
                      <div>
                        <span className="text-sm font-mono text-white">{cron.path}</span>
                        <p className="text-xs text-slate-400 mt-0.5">{cron.purpose}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-xs text-slate-300 font-mono">{cron.schedule} UTC · {cron.ist}</p>
                        <p className="text-xs text-slate-500 mt-0.5">{cron.evidence}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <a href="https://vercel.com/dashboard" target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 text-sm text-blue-400 hover:text-blue-300 mt-4">
                  Open Vercel logs <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </GlassCard>

              <div className="grid lg:grid-cols-2 gap-6">
                {/* Reminder delivery */}
                <GlassCard>
                  <h3 className="text-sm font-semibold text-white flex items-center gap-2 mb-4">
                    <Mail className="h-4 w-4 text-emerald-400" /> Reminder delivery (last 30 days)
                  </h3>
                  <div className="grid grid-cols-3 gap-3 mb-4">
                    <NumberCard label="Sent" value={reminderStats.total} />
                    <NumberCard label="Email" value={reminderStats.email} accent="green" />
                    <NumberCard label="SMS" value={reminderStats.sms} accent="amber" />
                  </div>
                  <p className="text-xs text-slate-400">Last reminder sent: <span className="text-white">{reminderStats.lastSentAt ? new Date(reminderStats.lastSentAt).toLocaleString() : '—'}</span></p>
                  <p className="text-xs text-slate-500 mt-2">Known gap: the cron only alerts for certificates expiring exactly on a reminder day (90/60/30/7/1). Already-expired certificates and certificates whose window already passed never alert — a catch-up fix is planned.</p>
                </GlassCard>

                {/* Deployment */}
                <GlassCard>
                  <h3 className="text-sm font-semibold text-white flex items-center gap-2 mb-4">
                    <Settings className="h-4 w-4 text-cyan-400" /> Deployment
                  </h3>
                  <p className="text-sm text-slate-300">Live commit: <span className="text-white font-mono text-xs">{deployedCommit ? deployedCommit.slice(0, 7) : 'Not available (local/dev)'}</span></p>
                  {deployedCommit && (
                    <a href={`https://github.com/subodhkv2/certtracker/commit/${deployedCommit}`} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 text-sm text-blue-400 hover:text-blue-300 mt-2">
                      View commit on GitHub <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  )}
                  <div className="flex flex-wrap gap-2 mt-4">
                    <a href="https://github.com/subodhkv2/certtracker" target="_blank" rel="noreferrer" className="px-3 py-1.5 bg-white/5 border border-white/10 rounded-lg text-xs text-white hover:bg-white/10">GitHub repo</a>
                    <a href="https://vercel.com/dashboard" target="_blank" rel="noreferrer" className="px-3 py-1.5 bg-white/5 border border-white/10 rounded-lg text-xs text-white hover:bg-white/10">Vercel dashboard</a>
                  </div>
                  <p className="text-xs text-slate-500 mt-4">Data on this page was fetched at {new Date(fetchedAt).toLocaleString()}. It auto-refreshes every 60s while this tab is open — or use Refresh (top right) to re-fetch now.</p>
                </GlassCard>
              </div>

              {/* Services & accounts */}
              <GlassCard>
                <h3 className="text-sm font-semibold text-white flex items-center gap-2 mb-4">
                  <Server className="h-4 w-4 text-purple-400" /> Services &amp; accounts
                </h3>
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {[
                    { name: 'Paddle (payments)', note: paddleAvailable ? `${paddle.subscriptions.length} active subs · live` : `Unavailable: ${paddle.error}`, href: 'https://vendors.paddle.com/' },
                    { name: 'Supabase (database)', note: 'Project wevetfcezztyltocyebs · Free tier', href: 'https://supabase.com/dashboard/project/wevetfcezztyltocyebs' },
                    { name: 'Vercel (hosting + crons)', note: 'Project certtracker-v2 · Hobby', href: 'https://vercel.com/dashboard' },
                    { name: 'Resend (email)', note: 'Free plan · usage & limits in the Resend dashboard', href: 'https://resend.com/emails' },
                    { name: 'Twilio (SMS)', note: 'Trial vs paid, balance & A2P status unchecked — verify in console', href: 'https://console.twilio.com/' },
                    { name: 'Search Console (SEO)', note: 'Check indexing & performance in Search Console', href: 'https://search.google.com/search-console' },
                    { name: 'Hostinger (domain + mail)', note: 'Auto-renew ON · getcerttracker.com expires 2027-05-06', href: 'https://hpanel.hostinger.com/' },
                  ].map(svc => (
                    <a key={svc.name} href={svc.href} target="_blank" rel="noreferrer" className="block rounded-xl border border-white/5 bg-slate-800/30 px-4 py-3 hover:bg-slate-800/50 transition-colors">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-sm font-medium text-white">{svc.name}</span>
                        <ExternalLink className="h-3.5 w-3.5 text-slate-500 shrink-0" />
                      </div>
                      <p className="text-xs text-slate-400 mt-1">{svc.note}</p>
                    </a>
                  ))}
                </div>
              </GlassCard>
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

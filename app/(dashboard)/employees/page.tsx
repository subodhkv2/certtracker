'use client'

import { useEffect, useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { EmployeeTable } from '@/components/employees/employee-table'
import { EmployeeForm } from '@/components/employees/employee-form'
import { CsvImport } from '@/components/employees/csv-import'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Plus, Upload, Users, MapPin } from 'lucide-react'
import { type Employee, type PlanTier, PLAN_LIMITS } from '@/types'
import { getEffectivePlanTier } from '@/lib/owner'
import { motion } from 'framer-motion'
import { fetchAllRows } from '@/lib/supabase/fetch-all'
import { PageHeader, Badge } from '@/components/dashboard/ui'

const dialogPanelClass =
  'rounded-[1.75rem] border border-slate-200/70 bg-white shadow-soft-lg dark:border-white/10 dark:bg-slate-900'
const shimmer =
  'bg-gradient-to-r from-slate-100 via-slate-200/70 to-slate-100 dark:from-slate-800 dark:via-slate-700/70 dark:to-slate-800 animate-[shimmer_2s_infinite] bg-[length:200%_100%]'

export default function EmployeesPage() {
  const [employees, setEmployees] = useState<Employee[]>([])
  const [companyId, setCompanyId] = useState<string>('')
  const [open, setOpen] = useState(false)
  const [csvOpen, setCsvOpen] = useState(false)
  const [loading, setLoading] = useState(true)
  const [planTier, setPlanTier] = useState('')
  const [locationFilter, setLocationFilter] = useState('all')
  const [canManage, setCanManage] = useState(false)

  async function fetchData() {
    const supabase = createClient()
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) { setLoading(false); return }

    const { data: profile } = await supabase
      .from('profiles')
      .select('company_id, role')
      .eq('id', user.id)
      .single()

    if (profile) {
      setCompanyId(profile.company_id)
      const { data: company } = await supabase
        .from('companies')
        .select('plan_tier, trial_ends_at')
        .eq('id', profile.company_id)
        .single()
      if (company) {
        const effectiveTier = getEffectivePlanTier(company.plan_tier, user.email)
        setPlanTier(effectiveTier)
        const trialExpired = effectiveTier === 'trial' && new Date(company.trial_ends_at) < new Date()
        setCanManage(profile.role === 'admin' && !trialExpired)
      }

      const { data } = await fetchAllRows((from, to) => supabase
        .from('employees')
        .select('*')
        .eq('company_id', profile.company_id)
        .eq('status', 'active')
        .order('created_at', { ascending: false })
        .range(from, to))

      setEmployees(data || [])
    }
    setLoading(false)
  }

  useEffect(() => {
    const timer = window.setTimeout(() => { void fetchData().catch(console.error) }, 0)
    return () => window.clearTimeout(timer)
  }, [])

  // Deep link (item 9): the dashboard "Add Driver" / "Add Employee"
  // button links here with ?add=1. Open the form once the page knows
  // the user may manage employees (and the form has a companyId), then
  // clean the URL so a refresh does not reopen it.
  useEffect(() => {
    if (!canManage || !companyId) return
    const params = new URLSearchParams(window.location.search)
    if (params.get('add') === '1') {
      setOpen(true)
      params.delete('add')
      const qs = params.toString()
      window.history.replaceState(null, '', qs ? `${window.location.pathname}?${qs}` : window.location.pathname)
    }
  }, [canManage, companyId])

  function handleClose() {
    setOpen(false)
    fetchData()
  }

  function handleCsvClose() {
    setCsvOpen(false)
    fetchData()
  }

  if (loading) return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className={`h-7 w-36 rounded-2xl ${shimmer}`} />
          <div className={`h-4 w-28 rounded-lg mt-2 ${shimmer}`} />
        </div>
        <div className="flex gap-2">
          <div className={`h-10 w-28 rounded-full ${shimmer}`} />
          <div className={`h-10 w-32 rounded-full ${shimmer}`} />
        </div>
      </div>
      <div className={`h-10 w-full rounded-2xl ${shimmer}`} />
      <div className="overflow-hidden rounded-3xl border border-slate-200/70 bg-white shadow-soft dark:border-white/10 dark:bg-slate-900">
        {[...Array(5)].map((_, i) => (
          <div key={i} className="flex items-center gap-4 px-5 py-4 border-b border-slate-100 dark:border-white/10 last:border-0">
            <div className={`h-10 w-10 rounded-full ${shimmer}`} />
            <div className="flex-1">
              <div className={`h-4 w-32 rounded ${shimmer}`} />
              <div className={`h-3 w-24 rounded mt-1.5 ${shimmer}`} />
            </div>
            <div className={`h-6 w-20 rounded-full ${shimmer}`} />
          </div>
        ))}
      </div>
    </div>
  )

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="space-y-6"
    >
      {planTier && planTier in PLAN_LIMITS && PLAN_LIMITS[planTier as PlanTier] !== Infinity && employees.length >= 0.8 * (PLAN_LIMITS[planTier as PlanTier] as number) && (
        <div className="flex items-center gap-3 rounded-2xl border border-amber-200/70 bg-amber-50/60 px-4 py-3 text-sm font-medium text-amber-800 dark:border-amber-500/20 dark:bg-amber-500/5 dark:text-amber-300">
          <span>You&apos;re using {employees.length} of {PLAN_LIMITS[planTier as PlanTier]} employee seats.</span>
          <a href="/settings#billing" className="font-bold underline underline-offset-2">Upgrade your plan →</a>
          <span>before you hit the limit.</span>
        </div>
      )}
      <PageHeader
        title={
          <span className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500 via-indigo-500 to-violet-500 shadow-glow-blue">
              <Users className="h-5 w-5 text-white" />
            </span>
            Employees
            <Badge color="blue">{employees.length}</Badge>
          </span>
        }
        description={`${employees.length} / ${planTier && planTier in PLAN_LIMITS ? (PLAN_LIMITS[planTier as PlanTier] === Infinity ? 'Unlimited' : PLAN_LIMITS[planTier as PlanTier]) : 50} employees`}
        actions={
          <>
            <Dialog open={csvOpen} onOpenChange={(nextOpen) => { if (canManage) setCsvOpen(nextOpen) }}>
              <DialogTrigger
                disabled={!canManage}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-200 bg-white px-5 py-2.5 text-sm font-bold text-slate-700 shadow-soft transition-all hover:-translate-y-0.5 hover:border-slate-300 disabled:opacity-60 disabled:hover:translate-y-0 dark:border-white/15 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-white/25"
              >
                <Upload className="h-4 w-4" /> Import CSV
              </DialogTrigger>
              <DialogContent className={`max-w-lg ${dialogPanelClass}`}>
                <DialogHeader>
                  <DialogTitle>Import Employees from CSV</DialogTitle>
                </DialogHeader>
                <CsvImport companyId={companyId} currentCount={employees.length} onClose={handleCsvClose} />
              </DialogContent>
            </Dialog>

            <Dialog open={open} onOpenChange={(nextOpen) => { if (canManage) setOpen(nextOpen) }}>
              <DialogTrigger
                disabled={!canManage}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 px-5 py-2.5 text-sm font-bold text-white shadow-glow-blue transition-all hover:-translate-y-0.5 disabled:opacity-60 disabled:hover:translate-y-0"
              >
                <Plus className="h-4 w-4" /> Add Employee
              </DialogTrigger>
              <DialogContent className={dialogPanelClass}>
                <DialogHeader>
                  <DialogTitle>Add New Employee</DialogTitle>
                </DialogHeader>
                <EmployeeForm companyId={companyId} onClose={handleClose} />
              </DialogContent>
            </Dialog>
          </>
        }
      />

      {['business', 'enterprise', 'fleet'].includes(planTier) && (
        <div className="flex items-center gap-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-100 text-slate-500 dark:bg-white/10 dark:text-slate-400">
            <MapPin className="h-4 w-4" />
          </span>
          <Select value={locationFilter} onValueChange={(v) => setLocationFilter(v ?? 'all')}>
            <SelectTrigger className="w-48 rounded-2xl border-slate-200 dark:border-white/15 dark:bg-slate-800">
              <SelectValue>{locationFilter === 'all' ? 'All Locations' : locationFilter}</SelectValue>
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Locations</SelectItem>
              {[...new Set(employees.map(e => e.location).filter(Boolean))].sort().map(loc => (
                <SelectItem key={loc!} value={loc!}>{loc}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      )}

      <EmployeeTable
        employees={locationFilter === 'all' ? employees : employees.filter(e => e.location === locationFilter)}
        onChanged={fetchData}
        canManage={canManage}
      />
    </motion.div>
  )
}

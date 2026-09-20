'use client'

import { useEffect, useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { EmployeeTable } from '@/components/employees/employee-table'
import { EmployeeForm } from '@/components/employees/employee-form'
import { CsvImport } from '@/components/employees/csv-import'
import { Badge } from '@/components/ui/badge'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Plus, Upload, Users, MapPin } from 'lucide-react'
import { type Employee, type PlanTier, PLAN_LIMITS } from '@/types'
import { getEffectivePlanTier } from '@/lib/owner'
import { motion } from 'framer-motion'
import { fetchAllRows } from '@/lib/supabase/fetch-all'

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
          <div className="h-7 w-36 bg-gradient-to-r from-gray-100 via-gray-200/70 to-gray-100 dark:from-slate-800 dark:via-slate-700/70 dark:to-slate-800 animate-[shimmer_2s_infinite] bg-[length:200%_100%] rounded-lg" />
          <div className="h-4 w-28 bg-gradient-to-r from-gray-100 via-gray-200/70 to-gray-100 dark:from-slate-800 dark:via-slate-700/70 dark:to-slate-800 animate-[shimmer_2s_infinite] bg-[length:200%_100%] rounded-lg mt-2" />
        </div>
        <div className="flex gap-2">
          <div className="h-9 w-28 bg-gradient-to-r from-gray-100 via-gray-200/70 to-gray-100 dark:from-slate-800 dark:via-slate-700/70 dark:to-slate-800 animate-[shimmer_2s_infinite] bg-[length:200%_100%] rounded-lg" />
          <div className="h-9 w-32 bg-gradient-to-r from-gray-100 via-gray-200/70 to-gray-100 dark:from-slate-800 dark:via-slate-700/70 dark:to-slate-800 animate-[shimmer_2s_infinite] bg-[length:200%_100%] rounded-lg" />
        </div>
      </div>
      <div className="h-10 w-full bg-gradient-to-r from-gray-100 via-gray-200/70 to-gray-100 dark:from-slate-800 dark:via-slate-700/70 dark:to-slate-800 animate-[shimmer_2s_infinite] bg-[length:200%_100%] rounded-lg" />
      <div className="border rounded-lg overflow-hidden bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm">
        {[...Array(5)].map((_, i) => (
          <div key={i} className="flex items-center gap-4 px-4 py-3 border-b border-gray-100 dark:border-white/10 last:border-0">
            <div className="h-8 w-8 rounded-full bg-gradient-to-r from-gray-100 via-gray-200/70 to-gray-100 dark:from-slate-800 dark:via-slate-700/70 dark:to-slate-800 animate-[shimmer_2s_infinite] bg-[length:200%_100%]" />
            <div className="flex-1">
              <div className="h-4 w-32 bg-gradient-to-r from-gray-100 via-gray-200/70 to-gray-100 dark:from-slate-800 dark:via-slate-700/70 dark:to-slate-800 animate-[shimmer_2s_infinite] bg-[length:200%_100%] rounded" />
              <div className="h-3 w-24 bg-gradient-to-r from-gray-100 via-gray-200/70 to-gray-100 dark:from-slate-800 dark:via-slate-700/70 dark:to-slate-800 animate-[shimmer_2s_infinite] bg-[length:200%_100%] rounded mt-1" />
            </div>
            <div className="h-5 w-16 bg-gradient-to-r from-gray-100 via-gray-200/70 to-gray-100 dark:from-slate-800 dark:via-slate-700/70 dark:to-slate-800 animate-[shimmer_2s_infinite] bg-[length:200%_100%] rounded-full" />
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
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-foreground flex items-center gap-2">
            <div className="bg-gradient-to-br from-blue-500 to-indigo-600 p-1.5 rounded-lg">
              <Users className="h-5 w-5 text-white" />
            </div>
            Employees
            <Badge className="bg-gradient-to-r from-blue-500 to-indigo-500 text-white hover:from-blue-600 hover:to-indigo-600 text-sm font-semibold">{employees.length}</Badge>
          </h1>
          <p className="text-gray-500 dark:text-gray-400">
            {employees.length} / {planTier && planTier in PLAN_LIMITS ? (PLAN_LIMITS[planTier as PlanTier] === Infinity ? 'Unlimited' : PLAN_LIMITS[planTier as PlanTier]) : 10} employees
          </p>
        </div>
        <div className="flex gap-2">
          <Dialog open={csvOpen} onOpenChange={(nextOpen) => { if (canManage) setCsvOpen(nextOpen) }}>
            <DialogTrigger
              disabled={!canManage}
              className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium border border-gray-200 dark:border-white/10 bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm shadow-sm hover:bg-gray-50 dark:hover:bg-white/5 hover:shadow-md h-9 px-4 py-2 transition-all duration-300"
            >
              <Upload className="h-4 w-4 mr-1" /> Import CSV
            </DialogTrigger>
            <DialogContent className="max-w-lg">
              <DialogHeader>
                <DialogTitle>Import Employees from CSV</DialogTitle>
              </DialogHeader>
              <CsvImport companyId={companyId} currentCount={employees.length} onClose={handleCsvClose} />
            </DialogContent>
          </Dialog>

          <Dialog open={open} onOpenChange={(nextOpen) => { if (canManage) setOpen(nextOpen) }}>
            <DialogTrigger
              disabled={!canManage}
              className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white shadow-md hover:shadow-lg h-9 px-4 py-2 transition-all duration-300"
            >
              <Plus className="h-4 w-4 mr-1" /> Add Employee
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Add New Employee</DialogTitle>
              </DialogHeader>
              <EmployeeForm companyId={companyId} onClose={handleClose} />
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {['business', 'enterprise'].includes(planTier) && (
        <div className="flex items-center gap-2">
          <div className="bg-gradient-to-br from-gray-100 to-gray-200 dark:from-slate-800 dark:to-slate-700 p-1.5 rounded-lg">
            <MapPin className="h-4 w-4 text-gray-600 dark:text-gray-300" />
          </div>
          <Select value={locationFilter} onValueChange={(v) => setLocationFilter(v ?? 'all')}>
            <SelectTrigger className="w-48 focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all duration-200">
              <SelectValue placeholder="All Locations" />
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

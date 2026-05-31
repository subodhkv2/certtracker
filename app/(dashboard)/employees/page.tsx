'use client'

import { useEffect, useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { EmployeeTable } from '@/components/employees/employee-table'
import { EmployeeForm } from '@/components/employees/employee-form'
import { CsvImport } from '@/components/employees/csv-import'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Plus, Upload, Users, MapPin } from 'lucide-react'
import { type Employee, type PlanTier, PLAN_LIMITS } from '@/types'

export default function EmployeesPage() {
  const [employees, setEmployees] = useState<Employee[]>([])
  const [companyId, setCompanyId] = useState<string>('')
  const [open, setOpen] = useState(false)
  const [csvOpen, setCsvOpen] = useState(false)
  const [loading, setLoading] = useState(true)
  const [planTier, setPlanTier] = useState('')
  const [locationFilter, setLocationFilter] = useState('all')

  async function fetchData() {
    const supabase = createClient()
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) { setLoading(false); return }

    const { data: profile, error: profileError } = await supabase
      .from('profiles')
      .select('company_id')
      .eq('id', user.id)
      .single()

    if (profile) {
      setCompanyId(profile.company_id)
      const { data: company } = await supabase
        .from('companies')
        .select('plan_tier')
        .eq('id', profile.company_id)
        .single()
      if (company) setPlanTier(company.plan_tier)

      const { data } = await supabase
        .from('employees')
        .select('*')
        .eq('company_id', profile.company_id)
        .eq('status', 'active')
        .order('created_at', { ascending: false })

      setEmployees(data || [])
    }
    setLoading(false)
  }

  useEffect(() => {
    fetchData()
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
    <div className="space-y-6 animate-in fade-in duration-500 fill-mode-both">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="h-7 w-36 bg-gray-200 rounded-lg animate-pulse" />
          <div className="h-4 w-28 bg-gray-100 rounded-lg animate-pulse mt-2" />
        </div>
        <div className="flex gap-2">
          <div className="h-9 w-28 bg-gray-100 rounded-lg animate-pulse" />
          <div className="h-9 w-32 bg-gray-200 rounded-lg animate-pulse" />
        </div>
      </div>
      <div className="h-10 w-full bg-gray-100 rounded-lg animate-pulse" />
      <div className="border rounded-lg overflow-hidden">
        {[...Array(5)].map((_, i) => (
          <div key={i} className="flex items-center gap-4 px-4 py-3 border-b border-gray-100 last:border-0">
            <div className="h-8 w-8 rounded-full bg-gray-200 animate-pulse" />
            <div className="flex-1">
              <div className="h-4 w-32 bg-gray-200 rounded animate-pulse" />
              <div className="h-3 w-24 bg-gray-100 rounded animate-pulse mt-1" />
            </div>
            <div className="h-5 w-16 bg-gray-100 rounded-full animate-pulse" />
          </div>
        ))}
      </div>
    </div>
  )

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500 fill-mode-both">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
            Employees
            <Badge className="bg-blue-100 text-blue-700 hover:bg-blue-100 text-sm font-semibold">{employees.length}</Badge>
          </h1>
          <p className="text-gray-500">
            {employees.length} / {PLAN_LIMITS[planTier as PlanTier] || 10} employees
          </p>
        </div>
        <div className="flex gap-2">
          <Dialog open={csvOpen} onOpenChange={setCsvOpen}>
            <DialogTrigger
              className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium border border-input bg-background shadow-xs hover:bg-accent hover:text-accent-foreground h-9 px-4 py-2"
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

          <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger
              className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium bg-primary text-primary-foreground shadow-xs hover:bg-primary/90 h-9 px-4 py-2"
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
          <MapPin className="h-4 w-4 text-gray-400" />
          <Select value={locationFilter} onValueChange={(v) => setLocationFilter(v ?? 'all')}>
            <SelectTrigger className="w-48">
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

      <EmployeeTable employees={locationFilter === 'all' ? employees : employees.filter(e => e.location === locationFilter)} />
    </div>
  )
}

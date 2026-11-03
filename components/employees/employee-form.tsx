'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { DashButton, DashGhostButton, inputClass, labelClass } from '@/components/dashboard/ui'
import { type Employee, type PlanTier, PLAN_LIMITS } from '@/types'

interface EmployeeFormProps {
  companyId: string
  employee?: Employee
  onClose?: () => void
}

export function EmployeeForm({ companyId, employee, onClose }: EmployeeFormProps) {
  const [firstName, setFirstName] = useState(employee?.first_name || '')
  const [lastName, setLastName] = useState(employee?.last_name || '')
  const [email, setEmail] = useState(employee?.email || '')
  const [phone, setPhone] = useState(employee?.phone || '')
  const [jobTitle, setJobTitle] = useState(employee?.job_title || '')
  const [location, setLocation] = useState(employee?.location || '')
  const [employeeCode, setEmployeeCode] = useState(employee?.employee_code || '')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const router = useRouter()

  useEffect(() => {
    if (employee) return
    async function fetchNextCode() {
      const supabase = createClient()
      const { data: existing } = await supabase
        .from('employees')
        .select('employee_code')
        .eq('company_id', companyId)
        .not('employee_code', 'is', null)
        .order('employee_code', { ascending: false })
        .limit(1)

      let nextCode = 'EMP-001'
      if (existing && existing.length > 0 && existing[0].employee_code) {
        const match = existing[0].employee_code.match(/(\d+)$/)
        if (match) {
          nextCode = `EMP-${String(parseInt(match[1], 10) + 1).padStart(3, '0')}`
        }
      }
      setEmployeeCode(nextCode)
    }
    fetchNextCode()
  }, [companyId, employee])

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setError('')

    const supabase = createClient()
    const data = {
      company_id: companyId,
      first_name: firstName,
      last_name: lastName,
      email: email || null,
      phone: phone || null,
      job_title: jobTitle || null,
      location: location || null,
    }

    const fullData = { ...data, employee_code: employeeCode || null }

    if (employee) {
      const { error } = await supabase
        .from('employees')
        .update(fullData)
        .eq('id', employee.id)

      if (error) {
        setError(error.message)
        setLoading(false)
        return
      }
    } else {
      const { data: company } = await supabase
        .from('companies')
        .select('plan_tier')
        .eq('id', companyId)
        .single()

      if (company) {
        const limit = PLAN_LIMITS[company.plan_tier as PlanTier]
        const { count } = await supabase
          .from('employees')
          .select('id', { count: 'exact', head: true })
          .eq('company_id', companyId)

        if ((count ?? 0) >= limit) {
          setError(`Your ${company.plan_tier} plan allows up to ${limit} employees. Please upgrade to add more.`)
          setLoading(false)
          return
        }
      }

      const { error } = await supabase
        .from('employees')
        .insert(fullData)

      if (error) {
        setError(error.message)
        setLoading(false)
        return
      }
    }

    router.refresh()
    onClose?.()
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {error && (
        <div className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-medium text-rose-700 dark:border-rose-500/25 dark:bg-rose-500/10 dark:text-rose-300">
          {error}{error.includes('upgrade') && (<span> <a href="/settings#billing" className="font-bold underline underline-offset-2">Upgrade your plan →</a></span>)}
        </div>
      )}
      <div className="space-y-2">
        <Label htmlFor="employeeCode" className={labelClass}>Employee ID</Label>
        <Input
          className={inputClass}
          id="employeeCode"
          placeholder="e.g. EMP-001, DRV-042"
          value={employeeCode}
          onChange={(e) => setEmployeeCode(e.target.value)}
        />
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="firstName" className={labelClass}>First Name *</Label>
          <Input
          className={inputClass}
            id="firstName"
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
            required
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="lastName" className={labelClass}>Last Name *</Label>
          <Input
          className={inputClass}
            id="lastName"
            value={lastName}
            onChange={(e) => setLastName(e.target.value)}
            required
          />
        </div>
      </div>
      <div className="space-y-2">
        <Label htmlFor="email" className={labelClass}>Email</Label>
        <Input
          className={inputClass}
          id="email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
      </div>
      <div className="space-y-2">
        <Label htmlFor="phone" className={labelClass}>Phone</Label>
        <Input
          className={inputClass}
          id="phone"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
        />
      </div>
      <div className="space-y-2">
        <Label htmlFor="jobTitle" className={labelClass}>Job Title / Role</Label>
        <Input
          className={inputClass}
          id="jobTitle"
          placeholder="e.g. CDL Driver, Electrician, RN"
          value={jobTitle}
          onChange={(e) => setJobTitle(e.target.value)}
        />
      </div>
      <div className="space-y-2">
        <Label htmlFor="location" className={labelClass}>Location</Label>
        <Input
          className={inputClass}
          id="location"
          placeholder="e.g. Dallas Warehouse, NYC Office"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
        />
      </div>
      <div className="flex gap-3 pt-2">
        <DashButton type="submit" disabled={loading}>
          {loading ? 'Saving...' : employee ? 'Update Employee' : 'Add Employee'}
        </DashButton>
        {onClose && (
          <DashGhostButton onClick={onClose}>
            Cancel
          </DashGhostButton>
        )}
      </div>
    </form>
  )
}

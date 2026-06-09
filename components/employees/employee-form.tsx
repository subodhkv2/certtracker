'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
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
        <div className="bg-red-50 dark:bg-red-500/10 border border-red-200 dark:border-red-500/20 text-red-700 dark:text-red-400 px-4 py-3 rounded text-sm">
          {error}
        </div>
      )}
      <div className="space-y-2">
        <Label htmlFor="employeeCode">Employee ID</Label>
        <Input
          id="employeeCode"
          placeholder="e.g. EMP-001, DRV-042"
          value={employeeCode}
          onChange={(e) => setEmployeeCode(e.target.value)}
        />
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="firstName">First Name *</Label>
          <Input
            id="firstName"
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
            required
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="lastName">Last Name *</Label>
          <Input
            id="lastName"
            value={lastName}
            onChange={(e) => setLastName(e.target.value)}
            required
          />
        </div>
      </div>
      <div className="space-y-2">
        <Label htmlFor="email">Email</Label>
        <Input
          id="email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
      </div>
      <div className="space-y-2">
        <Label htmlFor="phone">Phone</Label>
        <Input
          id="phone"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
        />
      </div>
      <div className="space-y-2">
        <Label htmlFor="jobTitle">Job Title / Role</Label>
        <Input
          id="jobTitle"
          placeholder="e.g. CDL Driver, Electrician, RN"
          value={jobTitle}
          onChange={(e) => setJobTitle(e.target.value)}
        />
      </div>
      <div className="space-y-2">
        <Label htmlFor="location">Location</Label>
        <Input
          id="location"
          placeholder="e.g. Dallas Warehouse, NYC Office"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
        />
      </div>
      <div className="flex gap-3 pt-2">
        <Button type="submit" disabled={loading}>
          {loading ? 'Saving...' : employee ? 'Update Employee' : 'Add Employee'}
        </Button>
        {onClose && (
          <Button type="button" variant="outline" onClick={onClose}>
            Cancel
          </Button>
        )}
      </div>
    </form>
  )
}

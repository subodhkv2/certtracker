'use client'

import { useMemo, useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { Button } from '@/components/ui/button'
import type { Employee, TrainingEnrollment, TrainingEnrollmentStatus, TrainingSession } from '@/types'

interface EnrollmentManagerProps {
  companyId: string
  session: TrainingSession
  employees: Employee[]
  enrollments: TrainingEnrollment[]
  canManage: boolean
  onSaved: () => void
}

const statusLabels: Record<TrainingEnrollmentStatus, string> = {
  assigned: 'Assigned',
  attended: 'Attended',
  completed: 'Completed',
  no_show: 'No show',
  cancelled: 'Cancelled',
}

export function EnrollmentManager({ companyId, session, employees, enrollments, canManage, onSaved }: EnrollmentManagerProps) {
  const existingByEmployee = useMemo(() => new Map(enrollments.map((item) => [item.employee_id, item])), [enrollments])
  const [selectedIds, setSelectedIds] = useState(() => new Set(enrollments.map((item) => item.employee_id)))
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  function toggleEmployee(employeeId: string, checked: boolean) {
    setSelectedIds((current) => {
      const next = new Set(current)
      if (checked) next.add(employeeId)
      else next.delete(employeeId)
      return next
    })
  }

  async function saveAssignments() {
    setSaving(true)
    setError('')
    const supabase = createClient()
    const additions = [...selectedIds]
      .filter((employeeId) => !existingByEmployee.has(employeeId))
      .map((employeeId) => ({ company_id: companyId, session_id: session.id, employee_id: employeeId }))
    const removableIds = enrollments
      .filter((item) => !selectedIds.has(item.employee_id) && item.status === 'assigned')
      .map((item) => item.id)

    if (additions.length > 0) {
      const { error: insertError } = await supabase.from('training_enrollments').insert(additions)
      if (insertError) {
        setSaving(false)
        setError(insertError.message)
        return
      }
    }
    if (removableIds.length > 0) {
      const { error: deleteError } = await supabase.from('training_enrollments').delete().in('id', removableIds).eq('company_id', companyId)
      if (deleteError) {
        setSaving(false)
        setError(deleteError.message)
        return
      }
    }
    setSaving(false)
    onSaved()
  }

  async function updateStatus(enrollment: TrainingEnrollment, status: TrainingEnrollmentStatus) {
    setError('')
    const supabase = createClient()
    const { error: updateError } = await supabase
      .from('training_enrollments')
      .update({ status })
      .eq('id', enrollment.id)
      .eq('company_id', companyId)
    if (updateError) {
      setError(updateError.message)
      return
    }
    onSaved()
  }

  const assignedCount = [...selectedIds].filter((employeeId) => existingByEmployee.get(employeeId)?.status !== 'cancelled').length
  const capacityReached = session.capacity !== null && assignedCount >= session.capacity

  return (
    <div className="space-y-5">
      {error && <p className="rounded-lg bg-red-50 p-3 text-sm text-red-700 dark:bg-red-500/10 dark:text-red-300">{error}</p>}
      <div>
        <div className="mb-3 flex items-center justify-between">
          <h3 className="font-medium">Assign employees</h3>
          <span className="text-xs text-muted-foreground">
            {assignedCount}{session.capacity ? ` / ${session.capacity}` : ''} assigned
          </span>
        </div>
        <div className="max-h-56 space-y-1 overflow-y-auto rounded-lg border p-2">
          {employees.map((employee) => {
            const existing = existingByEmployee.get(employee.id)
            const hasHistory = existing && existing.status !== 'assigned'
            const checked = selectedIds.has(employee.id)
            return (
              <label key={employee.id} className="flex items-center justify-between gap-3 rounded-md px-2 py-2 hover:bg-muted/50">
                <span className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    checked={checked}
                    disabled={!canManage || Boolean(hasHistory) || (!checked && capacityReached)}
                    onChange={(event) => toggleEmployee(employee.id, event.target.checked)}
                    className="h-4 w-4 rounded border-gray-300 accent-blue-600"
                  />
                  <span>
                    <span className="block text-sm font-medium">{employee.first_name} {employee.last_name}</span>
                    <span className="block text-xs text-muted-foreground">{employee.job_title || employee.email || 'Employee'}</span>
                  </span>
                </span>
                {existing && <span className="text-xs text-muted-foreground">{statusLabels[existing.status]}</span>}
              </label>
            )
          })}
          {employees.length === 0 && <p className="p-4 text-center text-sm text-muted-foreground">No active employees available.</p>}
        </div>
        <Button className="mt-3 w-full" onClick={() => void saveAssignments()} disabled={!canManage || saving}>
          {saving ? 'Saving assignments…' : 'Save Assignments'}
        </Button>
      </div>

      {enrollments.length > 0 && (
        <div>
          <h3 className="mb-3 font-medium">Attendance and completion</h3>
          <div className="space-y-2">
            {enrollments.map((enrollment) => {
              const employee = enrollment.employee || employees.find((item) => item.id === enrollment.employee_id)
              return (
                <div key={enrollment.id} className="flex flex-col gap-2 rounded-lg border p-3 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="text-sm font-medium">{employee ? `${employee.first_name} ${employee.last_name}` : 'Employee'}</p>
                    {enrollment.completed_at && <p className="text-xs text-emerald-600">Completed {enrollment.completed_at}</p>}
                  </div>
                  <select
                    value={enrollment.status}
                    onChange={(event) => void updateStatus(enrollment, event.target.value as TrainingEnrollmentStatus)}
                    disabled={!canManage}
                    className="h-9 rounded-lg border border-input bg-background px-3 text-sm"
                    aria-label={`Training status for ${employee ? `${employee.first_name} ${employee.last_name}` : 'employee'}`}
                  >
                    {Object.entries(statusLabels).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
                  </select>
                </div>
              )
            })}
          </div>
        </div>
      )}
    </div>
  )
}

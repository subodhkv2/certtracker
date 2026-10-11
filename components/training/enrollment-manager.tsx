'use client'

import { useMemo, useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { DashButton, Badge } from '@/components/dashboard/ui'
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
      {error && <p className="rounded-2xl border border-rose-200 bg-rose-50 p-3.5 text-sm font-medium text-rose-700 dark:border-rose-500/25 dark:bg-rose-500/10 dark:text-rose-300">{error}</p>}
      <div>
        <div className="mb-3 flex items-center justify-between">
          <h3 className="font-extrabold tracking-tight text-slate-900 dark:text-white">Assign employees</h3>
          <span className="text-xs font-bold text-slate-500 dark:text-slate-400">
            {assignedCount}{session.capacity ? ` / ${session.capacity}` : ''} assigned
          </span>
        </div>
        <div className="max-h-56 space-y-1 overflow-y-auto rounded-2xl border border-slate-200/70 bg-white p-2 shadow-soft dark:border-white/10 dark:bg-slate-900">
          {employees.map((employee) => {
            const existing = existingByEmployee.get(employee.id)
            const hasHistory = existing && existing.status !== 'assigned'
            const checked = selectedIds.has(employee.id)
            return (
              <label key={employee.id} className="flex cursor-pointer items-center justify-between gap-3 rounded-xl px-3 py-2.5 transition-colors hover:bg-slate-50 dark:hover:bg-white/5">
                <span className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    checked={checked}
                    disabled={!canManage || Boolean(hasHistory) || (!checked && capacityReached)}
                    onChange={(event) => toggleEmployee(employee.id, event.target.checked)}
                    className="h-4 w-4 rounded accent-indigo-600"
                  />
                  <span>
                    <span className="block text-sm font-bold text-slate-800 dark:text-slate-100">{employee.first_name} {employee.last_name}</span>
                    <span className="block text-xs text-slate-500 dark:text-slate-400">{employee.job_title || employee.email || 'Employee'}</span>
                  </span>
                </span>
                {existing && <Badge color={existing.status === 'completed' || existing.status === 'attended' ? 'emerald' : existing.status === 'no_show' ? 'rose' : existing.status === 'cancelled' ? 'slate' : 'blue'}>{statusLabels[existing.status]}</Badge>}
              </label>
            )
          })}
          {employees.length === 0 && <p className="p-4 text-center text-sm text-slate-500 dark:text-slate-400">No active employees available.</p>}
        </div>
        <DashButton className="mt-3 w-full" onClick={() => void saveAssignments()} disabled={!canManage || saving}>
          {saving ? 'Saving assignments…' : 'Save Assignments'}
        </DashButton>
      </div>

      {enrollments.length > 0 && (
        <div>
          <h3 className="mb-3 font-extrabold tracking-tight text-slate-900 dark:text-white">Attendance and completion</h3>
          <div className="space-y-2">
            {enrollments.map((enrollment) => {
              const employee = enrollment.employee || employees.find((item) => item.id === enrollment.employee_id)
              return (
                <div key={enrollment.id} className="flex flex-col gap-3 rounded-2xl border border-slate-200/70 bg-white p-4 shadow-soft sm:flex-row sm:items-center sm:justify-between dark:border-white/10 dark:bg-slate-900">
                  <div>
                    <p className="text-sm font-bold text-slate-800 dark:text-slate-100">{employee ? `${employee.first_name} ${employee.last_name}` : 'Employee'}</p>
                    {enrollment.completed_at && <p className="text-xs font-medium text-emerald-600 dark:text-emerald-400">Completed {enrollment.completed_at}</p>}
                  </div>
                  <select
                    value={enrollment.status}
                    onChange={(event) => void updateStatus(enrollment, event.target.value as TrainingEnrollmentStatus)}
                    disabled={!canManage}
                    className="h-10 rounded-2xl border border-slate-200 bg-white px-3 text-sm font-medium text-slate-800 shadow-soft outline-none transition focus:border-indigo-300 focus:ring-4 focus:ring-indigo-100 dark:border-white/15 dark:bg-slate-800 dark:text-slate-100 dark:focus:ring-indigo-500/20"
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

'use client'

import { useState } from 'react'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/client'
import { Input } from '@/components/ui/input'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog'
import { EmployeeForm } from '@/components/employees/employee-form'
import { Eye, Pencil, Trash2, Search, Users } from 'lucide-react'
import { type Employee } from '@/types'
import { toast } from 'sonner'
import { Badge, DashGhostButton, EmptyState, statTints, tableWrap, tableHeadCell, tableCell, tableRow } from '@/components/dashboard/ui'

interface EmployeeTableProps {
  employees: Employee[]
  onChanged: () => void | Promise<void>
  canManage: boolean
}

const PAGE_SIZE = 25

const searchInputClass =
  'h-11 w-full rounded-2xl border border-slate-200 bg-white pl-11 pr-4 text-sm text-slate-900 shadow-soft outline-none transition placeholder:text-slate-400 focus:border-indigo-300 focus:ring-4 focus:ring-indigo-100 dark:border-white/15 dark:bg-slate-800 dark:text-white dark:placeholder:text-slate-500 dark:focus:ring-indigo-500/20'

const iconBtnClass =
  'rounded-xl p-2 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700 dark:text-slate-500 dark:hover:bg-white/10 dark:hover:text-slate-200'

export function EmployeeTable({ employees, onChanged, canManage }: EmployeeTableProps) {
  const [search, setSearch] = useState('')
  const [page, setPage] = useState(1)
  const [editingEmployee, setEditingEmployee] = useState<Employee | null>(null)
  const [deactivatingEmployee, setDeactivatingEmployee] = useState<Employee | null>(null)
  const [deactivating, setDeactivating] = useState(false)

  const filtered = employees.filter((emp) => {
    const q = search.toLowerCase()
    const name = `${emp.first_name} ${emp.last_name}`.toLowerCase()
    return name.includes(q) ||
      emp.email?.toLowerCase().includes(q) ||
      emp.job_title?.toLowerCase().includes(q) ||
      emp.employee_code?.toLowerCase().includes(q)
  })

  const totalPages = Math.ceil(filtered.length / PAGE_SIZE)
  const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)

  async function handleDeactivate() {
    if (!deactivatingEmployee) return
    setDeactivating(true)
    const supabase = createClient()
    const { error } = await supabase
      .from('employees')
      .update({ status: 'inactive' })
      .eq('id', deactivatingEmployee.id)
      .eq('company_id', deactivatingEmployee.company_id)
    setDeactivating(false)
    if (error) {
      toast.error(error.message)
      return
    }
    setDeactivatingEmployee(null)
    await onChanged()
  }

  return (
    <div className="space-y-4">
      <div className="relative">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
        <Input
          placeholder="Search employees..."
          value={search}
          onChange={(e) => { setSearch(e.target.value); setPage(1) }}
          className={searchInputClass}
        />
      </div>

      {paginated.length === 0 ? (
        <EmptyState
          icon="users"
          tint={statTints.blue}
          title="No employees found"
          copy="Add your first employee to get started."
        />
      ) : (
        <div className={tableWrap}>
          <table className="w-full">
            <thead>
              <tr>
                <th className={tableHeadCell}>Name</th>
                <th className={`${tableHeadCell} hidden sm:table-cell`}>Job Title</th>
                <th className={`${tableHeadCell} hidden md:table-cell`}>Location</th>
                <th className={`${tableHeadCell} hidden lg:table-cell`}>Email</th>
                <th className={tableHeadCell}>Status</th>
                <th className={`${tableHeadCell} text-right`}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {paginated.map((emp) => (
                <tr key={emp.id} className={tableRow}>
                  <td className={`${tableCell} font-medium`}>
                    <Link href={`/employees/${emp.id}`} className="flex items-center gap-3 transition-opacity hover:opacity-80">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 via-indigo-500 to-violet-500 text-xs font-bold text-white shadow-soft">
                        {(emp.first_name || '?')[0]}{(emp.last_name || '?')[0]}
                      </div>
                      <div>
                        <span className="text-indigo-600 hover:underline dark:text-indigo-400">{emp.first_name} {emp.last_name}</span>
                        {emp.employee_code && (
                          <span className="ml-2 hidden rounded-md bg-slate-100 px-1.5 py-0.5 font-mono text-[10px] text-slate-400 sm:inline dark:bg-white/10 dark:text-slate-500">
                            {emp.employee_code}
                          </span>
                        )}
                        {emp.job_title && (
                          <p className="text-xs text-slate-500 sm:hidden dark:text-slate-400">{emp.job_title}</p>
                        )}
                        {emp.employee_code && (
                          <p className="font-mono text-[10px] text-slate-400 sm:hidden dark:text-slate-500">{emp.employee_code}</p>
                        )}
                      </div>
                    </Link>
                  </td>
                  <td className={`${tableCell} hidden sm:table-cell`}>{emp.job_title || '-'}</td>
                  <td className={`${tableCell} hidden md:table-cell`}>{emp.location || '-'}</td>
                  <td className={`${tableCell} hidden lg:table-cell`}>{emp.email || '-'}</td>
                  <td className={tableCell}>
                    <Badge color={emp.status === 'active' ? 'emerald' : 'slate'}>
                      {emp.status}
                    </Badge>
                  </td>
                  <td className={`${tableCell} text-right`}>
                    <div className="flex justify-end gap-1">
                      <Link href={`/employees/${emp.id}`} title="View details" className={iconBtnClass}>
                        <Eye className="h-4 w-4" />
                      </Link>
                      {canManage && (
                        <>
                          <button type="button" title="Edit employee" onClick={() => setEditingEmployee(emp)} className={iconBtnClass}>
                            <Pencil className="h-4 w-4" />
                          </button>
                          <button
                            type="button"
                            title="Deactivate employee"
                            onClick={() => setDeactivatingEmployee(emp)}
                            className={`${iconBtnClass} hover:bg-rose-50 hover:text-rose-600 dark:hover:bg-rose-500/10 dark:hover:text-rose-400`}
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {totalPages > 1 && (
        <div className="flex items-center justify-between pt-2">
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Showing {(page - 1) * PAGE_SIZE + 1}–{Math.min(page * PAGE_SIZE, filtered.length)} of {filtered.length}
          </p>
          <div className="flex items-center gap-2">
            <DashGhostButton disabled={page === 1} onClick={() => setPage(page - 1)} className="px-4 py-2 text-xs">
              Previous
            </DashGhostButton>
            <span className="px-2 text-sm font-bold text-slate-700 dark:text-slate-200">{page} / {totalPages}</span>
            <DashGhostButton disabled={page === totalPages} onClick={() => setPage(page + 1)} className="px-4 py-2 text-xs">
              Next
            </DashGhostButton>
          </div>
        </div>
      )}

      <Dialog open={!!editingEmployee} onOpenChange={(open) => { if (!open) setEditingEmployee(null) }}>
        <DialogContent className="rounded-[1.75rem] border border-slate-200/70 bg-white p-6 text-slate-900 shadow-soft-lg sm:max-w-lg sm:p-8 dark:border-white/10 dark:bg-slate-900 dark:text-white">
          <DialogHeader>
            <DialogTitle className="text-xl font-extrabold tracking-tight text-slate-900 dark:text-white">Edit Employee</DialogTitle>
          </DialogHeader>
          {editingEmployee && (
            <EmployeeForm
              companyId={editingEmployee.company_id}
              employee={editingEmployee}
              onClose={() => { setEditingEmployee(null); void onChanged() }}
            />
          )}
        </DialogContent>
      </Dialog>

      <Dialog open={!!deactivatingEmployee} onOpenChange={(open) => { if (!open) setDeactivatingEmployee(null) }}>
        <DialogContent className="rounded-[1.75rem] border border-slate-200/70 bg-white p-6 text-slate-900 shadow-soft-lg sm:p-8 dark:border-white/10 dark:bg-slate-900 dark:text-white">
          <DialogHeader>
            <DialogTitle className="text-xl font-extrabold tracking-tight text-slate-900 dark:text-white">Deactivate Employee</DialogTitle>
            <DialogDescription className="text-sm text-slate-500 dark:text-slate-400">
              Are you sure you want to deactivate{' '}
              <strong className="text-slate-900 dark:text-white">{deactivatingEmployee?.first_name} {deactivatingEmployee?.last_name}</strong>?
              They will no longer appear in active reports.
            </DialogDescription>
          </DialogHeader>
          <div className="mt-4 flex gap-3">
            <DashGhostButton onClick={() => setDeactivatingEmployee(null)} className="flex-1">
              Cancel
            </DashGhostButton>
            <button
              type="button"
              onClick={() => void handleDeactivate()}
              disabled={deactivating}
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-rose-500 to-red-600 px-5 py-2.5 text-sm font-bold text-white shadow transition-all hover:-translate-y-0.5 disabled:opacity-60 disabled:hover:translate-y-0"
            >
              {deactivating ? 'Deactivating...' : 'Deactivate'}
            </button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}

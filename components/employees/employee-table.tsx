'use client'

import { useState } from 'react'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/client'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog'
import { EmployeeForm } from '@/components/employees/employee-form'
import { Eye, Pencil, Trash2, Search } from 'lucide-react'
import { type Employee } from '@/types'
import { toast } from 'sonner'

interface EmployeeTableProps {
  employees: Employee[]
  onChanged: () => void | Promise<void>
}

const PAGE_SIZE = 25

export function EmployeeTable({ employees, onChanged }: EmployeeTableProps) {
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
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400 dark:text-gray-500" />
        <Input
          placeholder="Search employees..."
          value={search}
          onChange={(e) => { setSearch(e.target.value); setPage(1) }}
          className="pl-9"
        />
      </div>

      {paginated.length === 0 ? (
        <div className="text-center py-12 text-gray-500 dark:text-gray-400">
          <p className="text-lg font-medium">No employees found</p>
          <p className="text-sm mt-1">Add your first employee to get started.</p>
        </div>
      ) : (
        <div className="border rounded-lg overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead className="hidden sm:table-cell">Job Title</TableHead>
                <TableHead className="hidden md:table-cell">Location</TableHead>
                <TableHead className="hidden lg:table-cell">Email</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {paginated.map((emp) => (
                <TableRow key={emp.id}>
                  <TableCell className="font-medium">
                    <Link href={`/employees/${emp.id}`} className="flex items-center gap-3 hover:opacity-80 transition-opacity">
                      <div className="h-8 w-8 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white text-xs font-bold shrink-0 shadow-sm">
                        {(emp.first_name || '?')[0]}{(emp.last_name || '?')[0]}
                      </div>
                      <div>
                        <span className="text-blue-600 hover:underline">{emp.first_name} {emp.last_name}</span>
                        {emp.employee_code && (
                          <span className="ml-2 text-[10px] font-mono text-gray-400 dark:text-gray-500 bg-gray-100 dark:bg-slate-800 px-1.5 py-0.5 rounded hidden sm:inline">
                            {emp.employee_code}
                          </span>
                        )}
                        {emp.job_title && (
                          <p className="text-xs text-gray-500 dark:text-gray-400 sm:hidden">{emp.job_title}</p>
                        )}
                        {emp.employee_code && (
                          <p className="text-[10px] font-mono text-gray-400 dark:text-gray-500 sm:hidden">{emp.employee_code}</p>
                        )}
                      </div>
                    </Link>
                  </TableCell>
                  <TableCell className="hidden sm:table-cell">{emp.job_title || '-'}</TableCell>
                  <TableCell className="hidden md:table-cell">{emp.location || '-'}</TableCell>
                  <TableCell className="hidden lg:table-cell">{emp.email || '-'}</TableCell>
                  <TableCell>
                    <Badge
                      className={emp.status === 'active'
                        ? 'bg-green-100 dark:bg-green-500/10 text-green-800 dark:text-green-400 hover:bg-green-100'
                        : 'bg-gray-100 dark:bg-slate-800 text-gray-600 dark:text-gray-300 hover:bg-gray-100'
                      }
                    >
                      {emp.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-2">
                      <Link href={`/employees/${emp.id}`}>
                        <Button variant="ghost" size="sm" title="View details">
                          <Eye className="h-4 w-4" />
                        </Button>
                      </Link>
                      <Button
                        variant="ghost"
                        size="sm"
                        title="Edit employee"
                        onClick={() => setEditingEmployee(emp)}
                      >
                        <Pencil className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        title="Deactivate employee"
                        onClick={() => setDeactivatingEmployee(emp)}
                        className="text-red-500 hover:text-red-700"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}

      {totalPages > 1 && (
        <div className="flex items-center justify-between pt-2">
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Showing {(page - 1) * PAGE_SIZE + 1}–{Math.min(page * PAGE_SIZE, filtered.length)} of {filtered.length}
          </p>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" disabled={page === 1} onClick={() => setPage(page - 1)}>
              Previous
            </Button>
            <span className="text-sm font-medium text-gray-700 dark:text-gray-200 px-2">{page} / {totalPages}</span>
            <Button variant="outline" size="sm" disabled={page === totalPages} onClick={() => setPage(page + 1)}>
              Next
            </Button>
          </div>
        </div>
      )}

      <Dialog open={!!editingEmployee} onOpenChange={(open) => { if (!open) setEditingEmployee(null) }}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>Edit Employee</DialogTitle>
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
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Deactivate Employee</DialogTitle>
            <DialogDescription>
              Are you sure you want to deactivate{' '}
              <strong>{deactivatingEmployee?.first_name} {deactivatingEmployee?.last_name}</strong>?
              They will no longer appear in active reports.
            </DialogDescription>
          </DialogHeader>
          <div className="flex gap-3 mt-4">
            <Button variant="outline" onClick={() => setDeactivatingEmployee(null)} className="flex-1">
              Cancel
            </Button>
            <Button
              variant="destructive"
              onClick={handleDeactivate}
              disabled={deactivating}
              className="flex-1"
            >
              {deactivating ? 'Deactivating...' : 'Deactivate'}
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}

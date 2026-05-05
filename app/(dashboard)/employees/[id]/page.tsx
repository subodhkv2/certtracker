'use client'

import { useEffect, useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import { EmployeeForm } from '@/components/employees/employee-form'
import { CertStatusBadge } from '@/components/dashboard/cert-status-badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { ArrowLeft, Award, Edit, User } from 'lucide-react'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { getCertStatus, type Employee, type Certification, type CertType } from '@/types'
import { format } from 'date-fns'
import Link from 'next/link'

export default function EmployeeDetailPage() {
  const params = useParams()
  const router = useRouter()
  const [employee, setEmployee] = useState<Employee | null>(null)
  const [certs, setCerts] = useState<(Certification & { cert_type: CertType | null })[]>([])
  const [editOpen, setEditOpen] = useState(false)
  const [loading, setLoading] = useState(true)

  async function fetchData() {
    const supabase = createClient()
    const { data: emp } = await supabase
      .from('employees')
      .select('*')
      .eq('id', params.id)
      .single()

    if (emp) {
      setEmployee(emp)
      const { data: certData } = await supabase
        .from('certifications')
        .select('*, cert_type:cert_types(*)')
        .eq('employee_id', emp.id)
        .order('expiry_date', { ascending: true })

      setCerts(certData || [])
    }
    setLoading(false)
  }

  useEffect(() => {
    fetchData()
  }, [params.id])

  if (loading) return <div className="p-8 text-gray-500">Loading...</div>
  if (!employee) return <div className="p-8 text-red-500">Employee not found</div>

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="sm" onClick={() => router.back()}>
          <ArrowLeft className="h-4 w-4 mr-1" /> Back
        </Button>
      </div>

      <div className="flex items-start justify-between">
        <div className="flex items-center gap-4">
          <div className="bg-blue-100 p-3 rounded-full">
            <User className="h-8 w-8 text-blue-600" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">
              {employee.first_name} {employee.last_name}
            </h1>
            <p className="text-gray-500">{employee.job_title || 'No title'}</p>
            <div className="flex gap-4 mt-1 text-sm text-gray-500">
              {employee.email && <span>{employee.email}</span>}
              {employee.phone && <span>{employee.phone}</span>}
            </div>
          </div>
        </div>
        <Dialog open={editOpen} onOpenChange={setEditOpen}>
          <DialogTrigger
            className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium border border-input bg-background shadow-xs hover:bg-accent hover:text-accent-foreground h-8 px-3"
          >
            <Edit className="h-4 w-4 mr-1" /> Edit
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Edit Employee</DialogTitle>
            </DialogHeader>
            <EmployeeForm
              companyId={employee.company_id}
              employee={employee}
              onClose={() => { setEditOpen(false); fetchData() }}
            />
          </DialogContent>
        </Dialog>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Award className="h-5 w-5" />
            Certifications ({certs.length})
          </CardTitle>
        </CardHeader>
        <CardContent>
          {certs.length === 0 ? (
            <div className="text-center py-8 text-gray-500">
              <p>No certifications tracked yet.</p>
              <Link href="/certifications">
                <Button variant="outline" size="sm" className="mt-2">
                  Add Certification
                </Button>
              </Link>
            </div>
          ) : (
            <div className="divide-y">
              {certs.map((cert) => {
                const status = getCertStatus(cert.expiry_date)
                return (
                  <div key={cert.id} className="py-3 flex items-center justify-between">
                    <div>
                      <p className="font-medium text-gray-900">
                        {cert.cert_type?.name || cert.custom_name}
                      </p>
                      <p className="text-sm text-gray-500">
                        Issued: {format(new Date(cert.issue_date), 'MMM d, yyyy')} &middot;
                        Expires: {format(new Date(cert.expiry_date), 'MMM d, yyyy')}
                      </p>
                    </div>
                    <CertStatusBadge status={status} expiryDate={cert.expiry_date} />
                  </div>
                )
              })}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}

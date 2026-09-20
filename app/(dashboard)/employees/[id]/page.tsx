'use client'

import { useCallback, useEffect, useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import { EmployeeForm } from '@/components/employees/employee-form'
import { CertStatusBadge } from '@/components/dashboard/cert-status-badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { ArrowLeft, Award, Edit, Link2, Copy, User, GraduationCap, History } from 'lucide-react'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { getCertStatus, type Employee, type Certification, type CertType, type TrainingCourse, type TrainingEnrollment, type TrainingSession } from '@/types'
import { getEffectivePlanTier } from '@/lib/owner'
import { cn } from '@/lib/utils'
import { format } from 'date-fns'
import Link from 'next/link'

export default function EmployeeDetailPage() {
  const params = useParams()
  const router = useRouter()
  const [employee, setEmployee] = useState<Employee | null>(null)
  const [certs, setCerts] = useState<(Certification & { cert_type: CertType | null })[]>([])
  const [trainingRecords, setTrainingRecords] = useState<(TrainingEnrollment & { session: (TrainingSession & { course: TrainingCourse | null }) | null })[]>([])
  const [editOpen, setEditOpen] = useState(false)
  const [linkOpen, setLinkOpen] = useState(false)
  const [uploadLink, setUploadLink] = useState('')
  const [linkLoading, setLinkLoading] = useState(false)
  const [linkError, setLinkError] = useState('')
  const [copied, setCopied] = useState(false)
  const [planTier, setPlanTier] = useState('')
  const [loading, setLoading] = useState(true)

  const fetchData = useCallback(async () => {
    const supabase = createClient()
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) { setLoading(false); return }

    const { data: userProfile } = await supabase
      .from('profiles')
      .select('company_id')
      .eq('id', user.id)
      .single()
    if (!userProfile) { setLoading(false); return }

    const { data: emp } = await supabase
      .from('employees')
      .select('*')
      .eq('id', params.id)
      .eq('company_id', userProfile.company_id)
      .single()

    if (emp) {
      setEmployee(emp)
      const { data: company } = await supabase
        .from('companies')
        .select('plan_tier')
        .eq('id', emp.company_id)
        .single()
      if (company) setPlanTier(getEffectivePlanTier(company.plan_tier, user.email))

      const [{ data: certData }, { data: trainingData }] = await Promise.all([
        supabase
          .from('certifications')
          .select('*, cert_type:cert_types(*)')
          .eq('employee_id', emp.id)
          .order('expiry_date', { ascending: true }),
        supabase
          .from('training_enrollments')
          .select('*, session:training_sessions(*, course:training_courses(*))')
          .eq('employee_id', emp.id)
          .order('created_at', { ascending: false }),
      ])
      setCerts(certData || [])
      setTrainingRecords(trainingData || [])
    }
    setLoading(false)
  }, [params.id])

  useEffect(() => {
    const timer = window.setTimeout(() => { void fetchData() }, 0)
    return () => window.clearTimeout(timer)
  }, [fetchData])

  async function generateUploadLink() {
    if (!employee) return
    setLinkLoading(true)
    setLinkError('')
    setUploadLink('')
    setCopied(false)
    try {
      const res = await fetch('/api/upload-token', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ employeeId: employee.id }),
      })
      const data = await res.json()
      if (!res.ok) {
        setLinkError(data.error || 'Failed to generate link')
      } else {
        setUploadLink(data.url)
      }
    } catch {
      setLinkError('Failed to generate link')
    }
    setLinkLoading(false)
  }

  function copyLink() {
    navigator.clipboard.writeText(uploadLink)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  if (loading) return (
    <div className="space-y-6 animate-in fade-in duration-500 fill-mode-both">
      <div className="h-8 w-16 bg-gray-100 dark:bg-slate-800 rounded animate-pulse" />
      <div className="flex items-center gap-4">
        <div className="h-16 w-16 rounded-full bg-gray-200 dark:bg-slate-700 animate-pulse" />
        <div>
          <div className="h-6 w-48 bg-gray-200 dark:bg-slate-700 rounded animate-pulse" />
          <div className="h-4 w-32 bg-gray-100 dark:bg-slate-800 rounded animate-pulse mt-2" />
        </div>
      </div>
      <div className="rounded-xl border bg-card p-6">
        <div className="h-5 w-40 bg-gray-200 dark:bg-slate-700 rounded animate-pulse mb-4" />
        {[...Array(3)].map((_, i) => (
          <div key={i} className="py-3 flex items-center justify-between border-b border-gray-100 dark:border-white/10 last:border-0">
            <div className="flex items-center gap-3">
              <div className="h-2 w-2 rounded-full bg-gray-200 dark:bg-slate-700 animate-pulse" />
              <div>
                <div className="h-4 w-36 bg-gray-200 dark:bg-slate-700 rounded animate-pulse" />
                <div className="h-3 w-48 bg-gray-100 dark:bg-slate-800 rounded animate-pulse mt-1" />
              </div>
            </div>
            <div className="h-5 w-24 bg-gray-100 dark:bg-slate-800 rounded-full animate-pulse" />
          </div>
        ))}
      </div>
    </div>
  )
  if (!employee) return <div className="p-8 text-red-500">Employee not found</div>

  const activity = [
    ...certs.map((cert) => ({
      id: `cert-${cert.id}`,
      date: cert.issue_date,
      title: cert.cert_type?.name || cert.custom_name || 'Certification',
      detail: `Certification issued · expires ${format(new Date(cert.expiry_date), 'MMM d, yyyy')}`,
      type: 'certification' as const,
    })),
    ...trainingRecords.map((record) => ({
      id: `training-${record.id}`,
      date: record.completed_at || record.session?.starts_at || record.created_at,
      title: record.session?.course?.title || 'Training course',
      detail: record.status === 'completed' ? 'Training completed' : `Training ${record.status.replace('_', ' ')}`,
      type: 'training' as const,
    })),
  ].filter((item) => item.date).sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500 fill-mode-both">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="sm" onClick={() => router.back()}>
          <ArrowLeft className="h-4 w-4 mr-1" /> Back
        </Button>
      </div>

      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="bg-gradient-to-br from-blue-100 to-indigo-100 dark:from-blue-900/30 dark:to-indigo-900/30 p-4 rounded-full shrink-0 shadow-sm">
            <User className="h-10 w-10 text-blue-600" />
          </div>
          <div className="min-w-0">
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white truncate">
              {employee.first_name} {employee.last_name}
            </h1>
            {employee.employee_code && (
              <span className="text-xs font-mono text-gray-400 dark:text-gray-500">{employee.employee_code}</span>
            )}
            <p className="text-gray-500 dark:text-gray-400">{employee.job_title || 'No title'}</p>
            {employee.location && (
              <p className="text-sm text-gray-500 dark:text-gray-400">{employee.location}</p>
            )}
            <div className="flex flex-wrap gap-x-4 gap-y-1 mt-1 text-sm text-gray-500 dark:text-gray-400">
              {employee.email && <span className="truncate">{employee.email}</span>}
              {employee.phone && <span>{employee.phone}</span>}
            </div>
          </div>
        </div>
        <div className="flex gap-2 shrink-0">
          {['pro', 'business', 'enterprise'].includes(planTier) && (
            <Dialog open={linkOpen} onOpenChange={setLinkOpen}>
              <DialogTrigger
                className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium border border-input bg-background shadow-xs hover:bg-accent hover:text-accent-foreground h-8 px-3"
                onClick={() => { if (!uploadLink) generateUploadLink() }}
              >
                <Link2 className="h-4 w-4 mr-1" /> Upload Link
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Employee Upload Link</DialogTitle>
                </DialogHeader>
                <div className="space-y-4">
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    Share this link with {employee.first_name} so they can upload their certifications directly. The link expires in 7 days.
                  </p>
                  {linkLoading && <p className="text-sm text-gray-400 dark:text-gray-500">Generating link...</p>}
                  {linkError && <p className="text-sm text-red-600">{linkError}</p>}
                  {uploadLink && (
                    <div className="flex gap-2">
                      <Input value={uploadLink} readOnly className="text-xs bg-gray-50 dark:bg-slate-800/50" />
                      <Button size="sm" variant="outline" onClick={copyLink}>
                        <Copy className="h-4 w-4" />
                        {copied ? 'Copied!' : 'Copy'}
                      </Button>
                    </div>
                  )}
                </div>
              </DialogContent>
            </Dialog>
          )}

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
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2"><History className="h-5 w-5" />Compliance timeline</CardTitle>
        </CardHeader>
        <CardContent>
          {activity.length === 0 ? (
            <p className="py-6 text-center text-sm text-muted-foreground">Certification and training activity will appear here.</p>
          ) : (
            <div className="relative ml-2 border-l border-slate-200 pl-6 dark:border-white/10">
              {activity.slice(0, 12).map((item) => (
                <div key={item.id} className="relative pb-5 last:pb-0">
                  <span className={`absolute -left-[31px] top-1.5 h-3 w-3 rounded-full ring-4 ring-card ${item.type === 'certification' ? 'bg-blue-500' : 'bg-violet-500'}`} />
                  <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-start">
                    <div><p className="text-sm font-medium">{item.title}</p><p className="mt-0.5 text-xs text-muted-foreground">{item.detail}</p></div>
                    <time className="shrink-0 text-xs text-muted-foreground">{format(new Date(item.date), 'MMM d, yyyy')}</time>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Award className="h-5 w-5" />
            Certifications ({certs.length})
          </CardTitle>
        </CardHeader>
        <CardContent>
          {certs.length === 0 ? (
            <div className="text-center py-8 text-gray-500 dark:text-gray-400">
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
                  <div key={cert.id} className="py-3 flex items-center justify-between hover:bg-gray-50 dark:hover:bg-white/5 rounded-lg transition-colors px-2 -mx-2">
                    <div className="flex items-center gap-3">
                      <div className={cn(
                        'h-2 w-2 rounded-full shrink-0',
                        status === 'expired' ? 'bg-red-500' :
                        status === 'expiring_soon' ? 'bg-yellow-500' :
                        'bg-green-500'
                      )} />
                      <div>
                        <p className="font-medium text-gray-900 dark:text-white">
                          {cert.cert_type?.name || cert.custom_name}
                        </p>
                        <p className="text-sm text-gray-500 dark:text-gray-400">
                          Issued: {cert.issue_date ? format(new Date(cert.issue_date), 'MMM d, yyyy') : '—'} &middot;
                          Expires: {cert.expiry_date ? format(new Date(cert.expiry_date), 'MMM d, yyyy') : '—'}
                        </p>
                      </div>
                    </div>
                    <CertStatusBadge status={status} expiryDate={cert.expiry_date} />
                  </div>
                )
              })}
            </div>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <GraduationCap className="h-5 w-5" />
            Training & Learning ({trainingRecords.length})
          </CardTitle>
        </CardHeader>
        <CardContent>
          {trainingRecords.length === 0 ? (
            <div className="py-8 text-center text-gray-500 dark:text-gray-400">
              <p>No training assigned yet.</p>
              <Link href="/training">
                <Button variant="outline" size="sm" className="mt-2">Manage Training</Button>
              </Link>
            </div>
          ) : (
            <div className="divide-y">
              {trainingRecords.map((record) => (
                <div key={record.id} className="flex items-center justify-between gap-4 px-2 py-3 -mx-2 rounded-lg transition-colors hover:bg-gray-50 dark:hover:bg-white/5">
                  <div>
                    <p className="font-medium text-gray-900 dark:text-white">{record.session?.course?.title || 'Training course'}</p>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      {record.session ? format(new Date(record.session.starts_at), 'MMM d, yyyy') : 'Class removed'}
                      {record.completed_at ? ` · Completed ${format(new Date(`${record.completed_at}T00:00:00`), 'MMM d, yyyy')}` : ''}
                    </p>
                  </div>
                  <Badge variant={record.status === 'completed' ? 'default' : 'outline'} className="capitalize">{record.status.replace('_', ' ')}</Badge>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}

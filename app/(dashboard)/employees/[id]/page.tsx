'use client'

import { useCallback, useEffect, useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import { EmployeeForm } from '@/components/employees/employee-form'
import { CertStatusBadge } from '@/components/dashboard/cert-status-badge'
import { Input } from '@/components/ui/input'
import { ArrowLeft, Award, Edit, Link2, Copy, User, GraduationCap, History } from 'lucide-react'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { getCertStatus, type Employee, type Certification, type CertType, type TrainingCourse, type TrainingEnrollment, type TrainingSession } from '@/types'
import { getEffectivePlanTier } from '@/lib/owner'
import { cn } from '@/lib/utils'
import { format } from 'date-fns'
import { DashCard, CardTitle as DashCardTitle, EmptyState, Badge, DashGhostButton, DashLinkButton, statTints, inputClass } from '@/components/dashboard/ui'

const dialogPanelClass =
  'rounded-[1.75rem] border border-slate-200/70 bg-white shadow-soft-lg dark:border-white/10 dark:bg-slate-900'
const shimmer =
  'bg-gradient-to-r from-slate-100 via-slate-200/70 to-slate-100 dark:from-slate-800 dark:via-slate-700/70 dark:to-slate-800 animate-[shimmer_2s_infinite] bg-[length:200%_100%]'
const ghostTriggerClass =
  'inline-flex items-center justify-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-bold text-slate-700 shadow-soft transition-all hover:-translate-y-0.5 hover:border-slate-300 dark:border-white/15 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-white/25'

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
    <div className="space-y-6">
      <div className={`h-9 w-24 rounded-full ${shimmer}`} />
      <div className="flex items-center gap-4">
        <div className={`h-16 w-16 rounded-full ${shimmer}`} />
        <div>
          <div className={`h-7 w-48 rounded-lg ${shimmer}`} />
          <div className={`h-4 w-32 rounded mt-2 ${shimmer}`} />
        </div>
      </div>
      <DashCard className="p-6">
        <div className={`h-5 w-40 rounded mb-4 ${shimmer}`} />
        {[...Array(3)].map((_, i) => (
          <div key={i} className="py-3 flex items-center justify-between border-b border-slate-100 dark:border-white/10 last:border-0">
            <div className="flex items-center gap-3">
              <div className={`h-2 w-2 rounded-full ${shimmer}`} />
              <div>
                <div className={`h-4 w-36 rounded ${shimmer}`} />
                <div className={`h-3 w-48 rounded mt-1.5 ${shimmer}`} />
              </div>
            </div>
            <div className={`h-6 w-24 rounded-full ${shimmer}`} />
          </div>
        ))}
      </DashCard>
    </div>
  )
  if (!employee) return <div className="p-8 text-rose-500 font-medium">Employee not found</div>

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
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <DashGhostButton onClick={() => router.back()} className="h-9 px-4 text-xs">
          <ArrowLeft className="h-4 w-4" /> Back
        </DashGhostButton>
      </div>

      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
        <div className="flex items-center gap-4">
          <span className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full bg-blue-100 text-blue-600 shadow-soft dark:bg-blue-500/15 dark:text-blue-400">
            <User className="h-10 w-10" />
          </span>
          <div className="min-w-0">
            <h1 className="text-2xl font-black tracking-tight text-slate-900 dark:text-white truncate">
              {employee.first_name} {employee.last_name}
            </h1>
            {employee.employee_code && (
              <span className="text-xs font-mono text-slate-400 dark:text-slate-500">{employee.employee_code}</span>
            )}
            <p className="text-slate-500 dark:text-slate-400">{employee.job_title || 'No title'}</p>
            {employee.location && (
              <p className="text-sm text-slate-500 dark:text-slate-400">{employee.location}</p>
            )}
            <div className="flex flex-wrap gap-x-4 gap-y-1 mt-1 text-sm text-slate-500 dark:text-slate-400">
              {employee.email && <span className="truncate">{employee.email}</span>}
              {employee.phone && <span>{employee.phone}</span>}
            </div>
          </div>
        </div>
        <div className="flex gap-2 shrink-0">
          {['pro', 'business', 'enterprise', 'fleet'].includes(planTier) && (
            <Dialog open={linkOpen} onOpenChange={setLinkOpen}>
              <DialogTrigger
                className={ghostTriggerClass}
                onClick={() => { if (!uploadLink) generateUploadLink() }}
              >
                <Link2 className="h-4 w-4" /> Upload Link
              </DialogTrigger>
              <DialogContent className={dialogPanelClass}>
                <DialogHeader>
                  <DialogTitle>Employee Upload Link</DialogTitle>
                </DialogHeader>
                <div className="space-y-4">
                  <p className="text-sm text-slate-500 dark:text-slate-400">
                    Share this link with {employee.first_name} so they can upload their certifications directly. The link expires in 7 days.
                  </p>
                  {linkLoading && <p className="text-sm text-slate-400 dark:text-slate-500">Generating link...</p>}
                  {linkError && <p className="text-sm font-medium text-rose-600 dark:text-rose-400">{linkError}</p>}
                  {uploadLink && (
                    <div className="flex gap-2">
                      <Input value={uploadLink} readOnly className={cn(inputClass, 'h-10 text-xs')} />
                      <DashGhostButton onClick={copyLink} className="h-10 shrink-0 px-4 text-xs">
                        <Copy className="h-4 w-4" />
                        {copied ? 'Copied!' : 'Copy'}
                      </DashGhostButton>
                    </div>
                  )}
                </div>
              </DialogContent>
            </Dialog>
          )}

          <Dialog open={editOpen} onOpenChange={setEditOpen}>
            <DialogTrigger className={ghostTriggerClass}>
              <Edit className="h-4 w-4" /> Edit
            </DialogTrigger>
            <DialogContent className={dialogPanelClass}>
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

      <DashCard className="p-6">
        <DashCardTitle>
          <span className="flex items-center gap-2"><History className="h-5 w-5" />Compliance timeline</span>
        </DashCardTitle>
        {activity.length === 0 ? (
          <p className="py-6 text-center text-sm text-slate-500 dark:text-slate-400">Certification and training activity will appear here.</p>
        ) : (
          <div className="relative ml-2 border-l border-slate-200 pl-6 dark:border-white/10">
            {activity.slice(0, 12).map((item) => (
              <div key={item.id} className="relative pb-5 last:pb-0">
                <span className={`absolute -left-[31px] top-1.5 h-3 w-3 rounded-full ring-4 ring-white dark:ring-slate-900 ${item.type === 'certification' ? 'bg-blue-500' : 'bg-violet-500'}`} />
                <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-start">
                  <div><p className="text-sm font-semibold text-slate-900 dark:text-white">{item.title}</p><p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">{item.detail}</p></div>
                  <time className="shrink-0 text-xs text-slate-500 dark:text-slate-400">{format(new Date(item.date), 'MMM d, yyyy')}</time>
                </div>
              </div>
            ))}
          </div>
        )}
      </DashCard>

      <DashCard className="p-6">
        <DashCardTitle>
          <span className="flex items-center gap-2">
            <Award className="h-5 w-5" />
            Certifications ({certs.length})
          </span>
        </DashCardTitle>
        {certs.length === 0 ? (
          <EmptyState
            icon="award"
            tint={statTints.blue}
            title="No certifications tracked yet."
            action={<DashLinkButton href="/certifications">Add Certification</DashLinkButton>}
          />
        ) : (
          <div className="divide-y divide-slate-100 dark:divide-white/5">
            {certs.map((cert) => {
              const status = getCertStatus(cert.expiry_date)
              return (
                <div key={cert.id} className="py-3 flex items-center justify-between hover:bg-slate-50/70 dark:hover:bg-white/5 rounded-2xl transition-colors px-3 -mx-3">
                  <div className="flex items-center gap-3">
                    <div className={cn(
                      'h-2 w-2 rounded-full shrink-0',
                      status === 'expired' ? 'bg-red-500' :
                      status === 'expiring_soon' ? 'bg-yellow-500' :
                      'bg-green-500'
                    )} />
                    <div>
                      <p className="font-semibold text-slate-900 dark:text-white">
                        {cert.cert_type?.name || cert.custom_name}
                      </p>
                      <p className="text-sm text-slate-500 dark:text-slate-400">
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
      </DashCard>

      <DashCard className="p-6">
        <DashCardTitle>
          <span className="flex items-center gap-2">
            <GraduationCap className="h-5 w-5" />
            Training & Learning ({trainingRecords.length})
          </span>
        </DashCardTitle>
        {trainingRecords.length === 0 ? (
          <EmptyState
            icon="graduation-cap"
            tint={statTints.violet}
            title="No training assigned yet."
            action={<DashLinkButton href="/training">Manage Training</DashLinkButton>}
          />
        ) : (
          <div className="divide-y divide-slate-100 dark:divide-white/5">
            {trainingRecords.map((record) => (
              <div key={record.id} className="flex items-center justify-between gap-4 px-3 py-3 -mx-3 rounded-2xl transition-colors hover:bg-slate-50/70 dark:hover:bg-white/5">
                <div>
                  <p className="font-semibold text-slate-900 dark:text-white">{record.session?.course?.title || 'Training course'}</p>
                  <p className="text-sm text-slate-500 dark:text-slate-400">
                    {record.session ? format(new Date(record.session.starts_at), 'MMM d, yyyy') : 'Class removed'}
                    {record.completed_at ? ` · Completed ${format(new Date(`${record.completed_at}T00:00:00`), 'MMM d, yyyy')}` : ''}
                  </p>
                </div>
                <Badge color={record.status === 'completed' ? 'emerald' : 'slate'} className="capitalize">{record.status.replace('_', ' ')}</Badge>
              </div>
            ))}
          </div>
        )}
      </DashCard>
    </div>
  )
}

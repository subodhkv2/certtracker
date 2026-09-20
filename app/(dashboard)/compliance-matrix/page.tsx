import Link from 'next/link'
import { AlertTriangle, CheckCircle2, ClipboardCheck, GraduationCap, ShieldAlert } from 'lucide-react'
import { createClient } from '@/lib/supabase/server'
import { fetchAllRows } from '@/lib/supabase/fetch-all'
import { getCertStatus, type Certification, type CertType, type Employee, type TrainingCourse, type TrainingEnrollment, type TrainingSession } from '@/types'

export const dynamic = 'force-dynamic'

type CertificationRow = Certification & { cert_type: Pick<CertType, 'name'> | null }
type EnrollmentRow = TrainingEnrollment & { session: (Pick<TrainingSession, 'course_id'> & { course: Pick<TrainingCourse, 'title'> | null }) | null }
type MatrixStatus = 'Current' | 'Expiring' | 'Expired' | 'Complete' | 'Assigned' | 'Missing'

function Status({ value }: { value: MatrixStatus }) {
  const style = value === 'Current' || value === 'Complete'
    ? 'bg-emerald-50 text-emerald-700 ring-emerald-200 dark:bg-emerald-500/10 dark:text-emerald-300 dark:ring-emerald-500/20'
    : value === 'Expiring' || value === 'Assigned'
      ? 'bg-amber-50 text-amber-700 ring-amber-200 dark:bg-amber-500/10 dark:text-amber-300 dark:ring-amber-500/20'
      : 'bg-red-50 text-red-700 ring-red-200 dark:bg-red-500/10 dark:text-red-300 dark:ring-red-500/20'
  return <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ${style}`}>{value}</span>
}

export default async function ComplianceMatrixPage() {
  const supabase = await createClient()
  const { data: profile } = await supabase.from('profiles').select('company_id').single()

  if (!profile) return <div className="rounded-xl border bg-card p-8 text-center text-muted-foreground">Unable to load your company workspace.</div>

  const [employeeResult, certResult, courseResult, enrollmentResult] = await Promise.all([
    fetchAllRows<Employee>((from, to) => supabase.from('employees').select('*').eq('company_id', profile.company_id).eq('status', 'active').order('first_name').range(from, to)),
    fetchAllRows<CertificationRow>((from, to) => supabase.from('certifications').select('*, cert_type:cert_types(name)').eq('company_id', profile.company_id).range(from, to)),
    fetchAllRows<TrainingCourse>((from, to) => supabase.from('training_courses').select('*').eq('company_id', profile.company_id).eq('status', 'active').order('title').range(from, to)),
    fetchAllRows<EnrollmentRow>((from, to) => supabase.from('training_enrollments').select('*, session:training_sessions(course_id, course:training_courses(title))').eq('company_id', profile.company_id).range(from, to)),
  ])

  const employees = employeeResult.data || []
  const certifications = certResult.data || []
  const courses = courseResult.data || []
  const enrollments = enrollmentResult.data || []

  const certificationNames = Array.from(new Set(certifications.map((cert) => cert.cert_type?.name || cert.custom_name || 'Certification'))).sort().slice(0, 8)
  const courseColumns = courses.slice(0, 8)

  function certificationStatus(employeeId: string, name: string): MatrixStatus {
    const matching = certifications.filter((cert) => cert.employee_id === employeeId && (cert.cert_type?.name || cert.custom_name || 'Certification') === name)
    if (matching.length === 0) return 'Missing'
    const statuses = matching.map((cert) => getCertStatus(cert.expiry_date))
    if (statuses.includes('valid')) return 'Current'
    if (statuses.includes('expiring_soon')) return 'Expiring'
    return 'Expired'
  }

  function trainingStatus(employeeId: string, courseId: string): MatrixStatus {
    const records = enrollments.filter((item) => item.employee_id === employeeId && item.session?.course_id === courseId)
    if (records.some((record) => record.status === 'completed')) return 'Complete'
    if (records.some((record) => ['assigned', 'attended'].includes(record.status))) return 'Assigned'
    return 'Missing'
  }

  const totalCells = employees.length * (certificationNames.length + courseColumns.length)
  const completeCells = employees.reduce((total, employee) => total
    + certificationNames.filter((name) => certificationStatus(employee.id, name) === 'Current').length
    + courseColumns.filter((course) => trainingStatus(employee.id, course.id) === 'Complete').length, 0)
  const attentionCells = Math.max(totalCells - completeCells, 0)

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div><div className="flex items-center gap-2 text-sm font-semibold text-blue-600"><ClipboardCheck className="h-4 w-4" />Organization view</div><h1 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">Compliance matrix</h1><p className="mt-1 text-sm text-muted-foreground">See certification and training status across every active employee.</p></div>
        <div className="flex gap-2"><Link href="/certifications" className="inline-flex items-center rounded-lg border border-border bg-background px-3 py-2 text-sm font-medium hover:bg-muted">Add certification</Link><Link href="/training" className="inline-flex items-center rounded-lg bg-blue-600 px-3 py-2 text-sm font-medium text-white hover:bg-blue-700">Manage training</Link></div>
      </div>

      <div className="grid gap-3 sm:grid-cols-3">
        <div className="rounded-2xl border bg-card p-5"><div className="flex items-center gap-3"><span className="rounded-xl bg-blue-50 p-2.5 text-blue-600 dark:bg-blue-500/10"><CheckCircle2 className="h-5 w-5" /></span><div><p className="text-2xl font-bold">{employees.length}</p><p className="text-xs text-muted-foreground">Active employees</p></div></div></div>
        <div className="rounded-2xl border bg-card p-5"><div className="flex items-center gap-3"><span className="rounded-xl bg-emerald-50 p-2.5 text-emerald-600 dark:bg-emerald-500/10"><GraduationCap className="h-5 w-5" /></span><div><p className="text-2xl font-bold">{completeCells}</p><p className="text-xs text-muted-foreground">Current records</p></div></div></div>
        <div className="rounded-2xl border bg-card p-5"><div className="flex items-center gap-3"><span className="rounded-xl bg-amber-50 p-2.5 text-amber-600 dark:bg-amber-500/10"><AlertTriangle className="h-5 w-5" /></span><div><p className="text-2xl font-bold">{attentionCells}</p><p className="text-xs text-muted-foreground">Missing or need attention</p></div></div></div>
      </div>

      {employees.length === 0 ? (
        <div className="rounded-2xl border border-dashed bg-card px-6 py-16 text-center"><ShieldAlert className="mx-auto h-10 w-10 text-muted-foreground/40" /><h2 className="mt-4 font-semibold">Add employees to build your matrix</h2><p className="mx-auto mt-2 max-w-md text-sm text-muted-foreground">The matrix fills automatically from employee certifications and learning records.</p><Link href="/employees" className="mt-5 inline-flex rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white">Add employees</Link></div>
      ) : certificationNames.length === 0 && courseColumns.length === 0 ? (
        <div className="rounded-2xl border border-dashed bg-card px-6 py-16 text-center"><ClipboardCheck className="mx-auto h-10 w-10 text-muted-foreground/40" /><h2 className="mt-4 font-semibold">Your compliance matrix is ready to populate</h2><p className="mx-auto mt-2 max-w-md text-sm text-muted-foreground">Add certifications or create training courses to see requirements across your team.</p><div className="mt-5 flex justify-center gap-2"><Link href="/certifications" className="rounded-lg border px-4 py-2 text-sm font-semibold">Add certification</Link><Link href="/training" className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white">Create course</Link></div></div>
      ) : (
        <div className="overflow-hidden rounded-2xl border bg-card">
          <div className="border-b px-5 py-4"><h2 className="font-semibold">Team requirements</h2><p className="mt-1 text-xs text-muted-foreground">Columns are generated from the certifications and active courses in your workspace.</p></div>
          <div className="overflow-x-auto"><table className="w-full min-w-max text-sm"><thead><tr className="bg-muted/50 text-left text-xs uppercase tracking-wider text-muted-foreground"><th className="sticky left-0 z-10 min-w-52 bg-muted px-5 py-3 font-medium">Employee</th>{certificationNames.map((name) => <th key={`cert-${name}`} className="max-w-48 px-4 py-3 font-medium"><span className="line-clamp-2">{name}</span><span className="mt-1 block text-[10px] font-normal text-blue-600">Certification</span></th>)}{courseColumns.map((course) => <th key={`course-${course.id}`} className="max-w-48 px-4 py-3 font-medium"><span className="line-clamp-2">{course.title}</span><span className="mt-1 block text-[10px] font-normal text-violet-600">Training</span></th>)}</tr></thead><tbody>{employees.map((employee) => <tr key={employee.id} className="border-t hover:bg-muted/30"><td className="sticky left-0 z-10 bg-card px-5 py-4"><Link href={`/employees/${employee.id}`} className="font-medium hover:text-blue-600">{employee.first_name} {employee.last_name}</Link><p className="mt-0.5 text-xs text-muted-foreground">{employee.job_title || employee.location || 'Employee'}</p></td>{certificationNames.map((name) => <td key={`${employee.id}-${name}`} className="px-4 py-4"><Status value={certificationStatus(employee.id, name)} /></td>)}{courseColumns.map((course) => <td key={`${employee.id}-${course.id}`} className="px-4 py-4"><Status value={trainingStatus(employee.id, course.id)} /></td>)}</tr>)}</tbody></table></div>
          {(certificationNames.length === 8 || courseColumns.length === 8) && <p className="border-t px-5 py-3 text-xs text-muted-foreground">Showing the first eight certification types and eight active courses.</p>}
        </div>
      )}
    </div>
  )
}

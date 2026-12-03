import Link from 'next/link'
import { AlertTriangle, ClipboardCheck, GraduationCap, ShieldAlert } from 'lucide-react'
import { createClient } from '@/lib/supabase/server'
import { fetchAllRows } from '@/lib/supabase/fetch-all'
import { getCertStatus, type Certification, type CertType, type Employee, type TrainingCourse, type TrainingEnrollment, type TrainingSession } from '@/types'
import { Badge, PageHeader, StatCard, statTints, DashLinkButton, EmptyState } from '@/components/dashboard/ui'

export const dynamic = 'force-dynamic'

type CertificationRow = Certification & { cert_type: Pick<CertType, 'name'> | null }
type EnrollmentRow = TrainingEnrollment & { session: (Pick<TrainingSession, 'course_id'> & { course: Pick<TrainingCourse, 'title'> | null }) | null }
type MatrixStatus = 'Current' | 'Expiring' | 'Expired' | 'Complete' | 'Assigned' | 'Missing'

function Status({ value }: { value: MatrixStatus }) {
  const color = value === 'Current' || value === 'Complete'
    ? 'emerald' as const
    : value === 'Expiring' || value === 'Assigned'
      ? 'amber' as const
      : 'rose' as const
  return <Badge color={color}>{value}</Badge>
}

const ghostLinkClass = 'inline-flex items-center justify-center gap-2 rounded-full border border-slate-200 bg-white px-5 py-2.5 text-sm font-bold text-slate-700 shadow-soft transition-all hover:-translate-y-0.5 hover:border-slate-300 dark:border-white/15 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-white/25'

export default async function ComplianceMatrixPage() {
  const supabase = await createClient()
  // Scope to the signed-in user: the profiles SELECT policy returns every
  // profile in the company, so an unfiltered .single() errors once the
  // company has 2+ team members (PGRST116) and the page shows its
  // "Unable to load" fallback.
  const { data: { user } } = await supabase.auth.getUser()
  const { data: profile } = await supabase.from('profiles').select('company_id').eq('id', user?.id ?? '').single()

  if (!profile) return <div className="rounded-3xl border border-slate-200/70 bg-white p-8 text-center text-slate-500 shadow-soft dark:border-white/10 dark:bg-slate-900 dark:text-slate-400">Unable to load your company workspace.</div>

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
      <PageHeader
        title="Compliance matrix"
        description="See certification and training status across every active employee."
        actions={
          <>
            <Link href="/certifications" className={ghostLinkClass}>Add certification</Link>
            <DashLinkButton href="/training">Manage training</DashLinkButton>
          </>
        }
      />
      <div className="flex items-center gap-2 text-sm font-bold text-blue-600 dark:text-blue-400 -mt-4">
        <ClipboardCheck className="h-4 w-4" />Organization view
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard icon="check" tint={statTints.blue} label="Active employees" value={employees.length} />
        <StatCard icon="graduation-cap" tint={statTints.emerald} label="Current records" value={completeCells} />
        <StatCard icon="alert" tint={statTints.amber} label="Needs attention" value={attentionCells} />
      </div>

      {employees.length === 0 ? (
        <EmptyState
          icon="shield-alert"
          tint={statTints.blue}
          title="Add employees to build your matrix"
          copy="The matrix fills automatically from employee certifications and learning records."
          action={<DashLinkButton href="/employees">Add employees</DashLinkButton>}
        />
      ) : certificationNames.length === 0 && courseColumns.length === 0 ? (
        <EmptyState
          icon="clipboard-check"
          tint={statTints.violet}
          title="Your compliance matrix is ready to populate"
          copy="Add certifications or create training courses to see requirements across your team."
          action={<div className="flex justify-center gap-2"><Link href="/certifications" className={ghostLinkClass}>Add certification</Link><DashLinkButton href="/training">Create course</DashLinkButton></div>}
        />
      ) : (
        <div className="overflow-hidden rounded-3xl border border-slate-200/70 bg-white shadow-soft dark:border-white/10 dark:bg-slate-900">
          <div className="border-b border-slate-100 px-5 py-4 dark:border-white/5"><h2 className="font-extrabold text-slate-900 dark:text-white">Team requirements</h2><p className="mt-1 text-xs text-slate-500 dark:text-slate-400">Columns are generated from the certifications and active courses in your workspace.</p></div>
          <div className="overflow-x-auto"><table className="w-full min-w-max text-sm"><thead><tr className="bg-slate-50/80 text-left text-xs uppercase tracking-wider text-slate-400 dark:bg-white/5 dark:text-slate-500"><th className="sticky left-0 z-10 min-w-52 bg-slate-100 px-5 py-3 font-bold dark:bg-slate-800">Employee</th>{certificationNames.map((name) => <th key={`cert-${name}`} className="max-w-48 px-4 py-3 font-bold"><span className="line-clamp-2">{name}</span><span className="mt-1 block text-[10px] font-bold normal-case text-blue-600 dark:text-blue-400">Certification</span></th>)}{courseColumns.map((course) => <th key={`course-${course.id}`} className="max-w-48 px-4 py-3 font-bold"><span className="line-clamp-2">{course.title}</span><span className="mt-1 block text-[10px] font-bold normal-case text-violet-600 dark:text-violet-400">Training</span></th>)}</tr></thead><tbody>{employees.map((employee) => <tr key={employee.id} className="border-t border-slate-100 hover:bg-slate-50/70 dark:border-white/5 dark:hover:bg-white/5"><td className="sticky left-0 z-10 bg-white px-5 py-4 dark:bg-slate-900"><Link href={`/employees/${employee.id}`} className="font-bold text-slate-900 hover:text-blue-600 dark:text-white dark:hover:text-blue-400">{employee.first_name} {employee.last_name}</Link><p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">{employee.job_title || employee.location || 'Employee'}</p></td>{certificationNames.map((name) => <td key={`${employee.id}-${name}`} className="px-4 py-4"><Status value={certificationStatus(employee.id, name)} /></td>)}{courseColumns.map((course) => <td key={`${employee.id}-${course.id}`} className="px-4 py-4"><Status value={trainingStatus(employee.id, course.id)} /></td>)}</tr>)}</tbody></table></div>
          {(certificationNames.length === 8 || courseColumns.length === 8) && <p className="border-t border-slate-100 px-5 py-3 text-xs text-slate-500 dark:border-white/5 dark:text-slate-400">Showing the first eight certification types and eight active courses.</p>}
        </div>
      )}
    </div>
  )
}

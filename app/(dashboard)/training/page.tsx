'use client'

import { useEffect, useMemo, useState } from 'react'
import { format } from 'date-fns'
import { createClient } from '@/lib/supabase/client'
import { fetchAllRows } from '@/lib/supabase/fetch-all'
import { getEffectivePlanTier } from '@/lib/owner'
import { CourseForm } from '@/components/training/course-form'
import { SessionForm } from '@/components/training/session-form'
import { EnrollmentManager } from '@/components/training/enrollment-manager'
import {
  Badge,
  PageHeader,
  StatCard,
  statTints,
  DashButton,
  DashGhostButton,
  DashLinkButton,
  EmptyState,
  tableWrap,
  tableHeadCell,
  tableCell,
  tableRow,
  inputClass,
} from '@/components/dashboard/ui'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { toast } from 'sonner'
import { cn } from '@/lib/utils'
import type {
  Employee,
  TrainingCourse,
  TrainingEnrollment,
  TrainingEnrollmentStatus,
  TrainingSession,
  TrainingSessionStatus,
} from '@/types'
import {
  Archive,
  BookOpen,
  CalendarClock,
  ClipboardCheck,
  Download,
  GraduationCap,
  Lock,
  Pencil,
  Plus,
  Search,
  Users,
} from 'lucide-react'

type TrainingTab = 'courses' | 'classes' | 'records'

const enrollmentLabels: Record<TrainingEnrollmentStatus, string> = {
  assigned: 'Assigned',
  attended: 'Attended',
  completed: 'Completed',
  no_show: 'No show',
  cancelled: 'Cancelled',
}

const sessionLabels: Record<TrainingSessionStatus, string> = {
  scheduled: 'Scheduled',
  completed: 'Completed',
  cancelled: 'Cancelled',
}

function deliveryLabel(value: TrainingCourse['delivery_method']) {
  return value.replace('_', ' ').replace(/\b\w/g, (letter) => letter.toUpperCase())
}

function csvCell(value: string) {
  const protectedValue = /^[=+\-@]/.test(value) ? `'${value}` : value
  return `"${protectedValue.replace(/"/g, '""')}"`
}

export default function TrainingPage() {
  const [companyId, setCompanyId] = useState('')
  const [planTier, setPlanTier] = useState('')
  const [courses, setCourses] = useState<TrainingCourse[]>([])
  const [sessions, setSessions] = useState<TrainingSession[]>([])
  const [enrollments, setEnrollments] = useState<TrainingEnrollment[]>([])
  const [employees, setEmployees] = useState<Employee[]>([])
  const [loading, setLoading] = useState(true)
  const [canManage, setCanManage] = useState(false)
  const [error, setError] = useState('')
  const [activeTab, setActiveTab] = useState<TrainingTab>('courses')
  const [search, setSearch] = useState('')
  const [courseDialogOpen, setCourseDialogOpen] = useState(false)
  const [sessionDialogOpen, setSessionDialogOpen] = useState(false)
  const [learnersDialogOpen, setLearnersDialogOpen] = useState(false)
  const [editingCourse, setEditingCourse] = useState<TrainingCourse | null>(null)
  const [selectedSessionId, setSelectedSessionId] = useState<string | null>(null)

  async function fetchData() {
    setError('')
    const supabase = createClient()
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) {
      setLoading(false)
      return
    }

    const { data: profile, error: profileError } = await supabase
      .from('profiles')
      .select('company_id, role')
      .eq('id', user.id)
      .single()
    if (profileError || !profile) {
      setError(profileError?.message || 'Unable to load your company profile.')
      setLoading(false)
      return
    }

    setCompanyId(profile.company_id)
    const { data: company } = await supabase
      .from('companies')
      .select('plan_tier, trial_ends_at')
      .eq('id', profile.company_id)
      .single()
    if (company) {
      const tier = getEffectivePlanTier(company.plan_tier, user.email)
      setPlanTier(tier)
      const trialExpired = tier === 'trial' && new Date(company.trial_ends_at) < new Date()
      setCanManage(profile.role === 'admin' && !trialExpired)
      // Training is a Pro feature (lib/plans.ts lists it under Pro,
      // Business and Fleet — not Starter, and a trial is Starter-level).
      // Trial/Starter companies get an honest upgrade gate instead of a
      // working training workspace; no training data is loaded for them.
      if (!['pro', 'business', 'enterprise', 'fleet'].includes(tier)) {
        setLoading(false)
        return
      }
    }

    const [courseResult, sessionResult, enrollmentResult, employeeResult] = await Promise.all([
      fetchAllRows<TrainingCourse>((from, to) => supabase.from('training_courses').select('*').eq('company_id', profile.company_id).order('title').range(from, to)),
      fetchAllRows<TrainingSession>((from, to) => supabase.from('training_sessions').select('*').eq('company_id', profile.company_id).order('starts_at', { ascending: false }).range(from, to)),
      fetchAllRows<TrainingEnrollment>((from, to) => supabase.from('training_enrollments').select('*').eq('company_id', profile.company_id).order('created_at', { ascending: false }).range(from, to)),
      fetchAllRows<Employee>((from, to) => supabase.from('employees').select('*').eq('company_id', profile.company_id).order('first_name').range(from, to)),
    ])

    const firstError = courseResult.error || sessionResult.error || enrollmentResult.error || employeeResult.error
    if (firstError) setError(firstError instanceof Error ? firstError.message : 'Unable to load training data.')
    setCourses(courseResult.data || [])
    setSessions(sessionResult.data || [])
    setEnrollments(enrollmentResult.data || [])
    setEmployees(employeeResult.data || [])
    setLoading(false)
  }

  useEffect(() => {
    const timer = window.setTimeout(() => { void fetchData() }, 0)
    return () => window.clearTimeout(timer)
  }, [])

  const coursesById = useMemo(() => new Map(courses.map((course) => [course.id, course])), [courses])
  const sessionsById = useMemo(() => new Map(sessions.map((session) => [session.id, session])), [sessions])
  const employeesById = useMemo(() => new Map(employees.map((employee) => [employee.id, employee])), [employees])
  const selectedSession = selectedSessionId ? sessionsById.get(selectedSessionId) || null : null
  const selectedSessionEnrollments = selectedSession
    ? enrollments.filter((item) => item.session_id === selectedSession.id).map((item) => ({ ...item, employee: employeesById.get(item.employee_id) }))
    : []

  const activeCourses = courses.filter((course) => course.status === 'active')
  const activeEmployees = employees.filter((employee) => employee.status === 'active')
  const upcomingClasses = sessions.filter((session) => session.status === 'scheduled' && new Date(session.starts_at) >= new Date())
  const completedRecords = enrollments.filter((item) => item.status === 'completed').length
  const completionRate = enrollments.length > 0 ? Math.round((completedRecords / enrollments.length) * 100) : 0

  const query = search.trim().toLowerCase()
  const filteredCourses = courses.filter((course) => !query || [course.title, course.category, course.provider].some((value) => value?.toLowerCase().includes(query)))
  const filteredSessions = sessions.filter((session) => {
    const course = coursesById.get(session.course_id)
    return !query || [course?.title, session.location, session.instructor].some((value) => value?.toLowerCase().includes(query))
  })
  const recordRows = enrollments.map((enrollment) => ({
    ...enrollment,
    employee: employeesById.get(enrollment.employee_id),
    session: sessionsById.get(enrollment.session_id),
  })).filter((enrollment) => {
    const course = enrollment.session ? coursesById.get(enrollment.session.course_id) : null
    const employeeName = enrollment.employee ? `${enrollment.employee.first_name} ${enrollment.employee.last_name}` : ''
    return !query || [course?.title, employeeName, enrollment.status].some((value) => value?.toLowerCase().includes(query))
  })

  async function toggleCourseStatus(course: TrainingCourse) {
    if (!canManage) return
    setError('')
    const supabase = createClient()
    const { error: updateError } = await supabase
      .from('training_courses')
      .update({ status: course.status === 'active' ? 'archived' : 'active' })
      .eq('id', course.id)
      .eq('company_id', companyId)
    if (updateError) setError(updateError.message)
    else await fetchData()
  }

  async function updateSessionStatus(session: TrainingSession, status: TrainingSessionStatus) {
    if (!canManage) return
    setError('')
    const supabase = createClient()
    const { error: updateError } = await supabase
      .from('training_sessions')
      .update({ status })
      .eq('id', session.id)
      .eq('company_id', companyId)
    if (updateError) setError(updateError.message)
    else await fetchData()
  }

  function exportTrainingCsv() {
    // Item 4: the button used to be dead (pointer-events-none) with no
    // records and no feedback. It is always clickable now; with no
    // records it says so instead of silently doing nothing.
    if (recordRows.length === 0) {
      toast.info('No learning records to export yet')
      return
    }
    const headers = ['Employee', 'Employee ID', 'Course', 'Class date', 'Status', 'Completed date', 'Score']
    const rows = recordRows.map((record) => {
      const course = record.session ? coursesById.get(record.session.course_id) : null
      return [
        record.employee ? `${record.employee.first_name} ${record.employee.last_name}` : '',
        record.employee?.employee_code || '',
        course?.title || '',
        record.session ? format(new Date(record.session.starts_at), 'yyyy-MM-dd HH:mm') : '',
        enrollmentLabels[record.status],
        record.completed_at || '',
        record.score?.toString() || '',
      ]
    })
    const csv = [headers, ...rows].map((row) => row.map(csvCell).join(',')).join('\n')
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = `training-records-${format(new Date(), 'yyyy-MM-dd')}.csv`
    link.click()
    URL.revokeObjectURL(url)
  }

  function openCourseDialog(course: TrainingCourse | null = null) {
    setEditingCourse(course)
    setCourseDialogOpen(true)
  }

  function openLearners(session: TrainingSession) {
    setSelectedSessionId(session.id)
    setLearnersDialogOpen(true)
  }

  if (loading) {
    return <div className="space-y-5"><div className="h-9 w-64 animate-pulse rounded-2xl bg-slate-200/70 dark:bg-white/5" /><div className="grid gap-4 md:grid-cols-3">{[1, 2, 3].map((item) => <div key={item} className="h-28 animate-pulse rounded-3xl bg-slate-200/70 dark:bg-white/5" />)}</div><div className="h-80 animate-pulse rounded-3xl bg-slate-200/70 dark:bg-white/5" /></div>
  }

  // Pro gate: Training is sold as a Pro+ feature. A trial/Starter company
  // sees an honest "Upgrade to Pro" gate (same pattern as Reports) instead
  // of a working training workspace. planTier '' means the company lookup
  // failed — fall through to the normal page rather than locking anyone out.
  const isTrainingAllowed = planTier === '' || ['pro', 'business', 'enterprise', 'fleet'].includes(planTier)

  if (!isTrainingAllowed) {
    return (
      <div className="space-y-6">
        <PageHeader
          title={<span className="flex items-center gap-2"><span className="rounded-2xl bg-gradient-to-br from-violet-500 to-indigo-600 p-1.5"><GraduationCap className="h-5 w-5 text-white" /></span>Training & Learning</span>}
          description="Manage courses, schedule classes, assign employees, and track completion."
        />
        <EmptyState
          icon="graduation-cap"
          tint={statTints.violet}
          title="Training is a Pro feature"
          copy="Training courses, classes, and completion tracking are included with Pro and above. Upgrade to Pro to build courses, schedule classes, and track learning for your team."
          action={
            <DashLinkButton href="/settings#billing">
              <span className="bg-white/20 p-1 rounded-lg">
                <Lock className="h-3 w-3 text-white" />
              </span>
              Upgrade to Pro
            </DashLinkButton>
          }
        />
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title={<span className="flex items-center gap-2"><span className="rounded-2xl bg-gradient-to-br from-violet-500 to-indigo-600 p-1.5"><GraduationCap className="h-5 w-5 text-white" /></span>Training & Learning</span>}
        description="Manage courses, schedule classes, assign employees, and track completion."
        actions={
          <>
            <DashGhostButton onClick={exportTrainingCsv}><Download className="h-4 w-4" />Export CSV</DashGhostButton>
            <DashButton onClick={() => openCourseDialog()} disabled={!canManage}><Plus className="h-4 w-4" />New Course</DashButton>
          </>
        }
      />

      {error && <div className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-medium text-rose-700 dark:border-rose-500/20 dark:bg-rose-500/10 dark:text-rose-300">{error}</div>}

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard icon="book-open" tint={statTints.violet} label="Active courses" value={activeCourses.length} />
        <StatCard icon="calendar-clock" tint={statTints.blue} label="Upcoming classes" value={upcomingClasses.length} />
        <StatCard icon="users" tint={statTints.amber} label="Learning records" value={enrollments.length} />
        <StatCard icon="check" tint={statTints.emerald} label="Completion rate" value={`${completionRate}%`} />
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="inline-flex self-start rounded-full border border-slate-200/70 bg-white p-1 shadow-soft dark:border-white/10 dark:bg-slate-900">
          {([['courses', 'Courses'], ['classes', 'Classes'], ['records', 'Learning records']] as const).map(([value, label]) => (
            <button key={value} onClick={() => setActiveTab(value)} className={cn('rounded-full px-4 py-2 text-sm font-bold transition', activeTab === value ? 'bg-gradient-to-r from-blue-600 to-violet-600 text-white shadow-glow-blue' : 'text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white')}>{label}</button>
          ))}
        </div>
        <div className="relative w-full sm:w-72"><Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" /><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search training…" className={`${inputClass} pl-10`} /></div>
      </div>

      {activeTab === 'courses' && (
        filteredCourses.length === 0 ? (
          <EmptyState
            icon="book-open"
            tint={statTints.violet}
            title="Build your first learning workflow"
            copy="Start with a required course, schedule a class, then assign employees and record attendance or completion."
            action={<div className="flex flex-col justify-center gap-2 sm:flex-row"><DashButton onClick={() => openCourseDialog()} disabled={!canManage}><Plus className="h-4 w-4" />Create first course</DashButton><DashGhostButton onClick={() => setActiveTab('classes')}>View class workflow</DashGhostButton></div>}
          />
        ) : (
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {filteredCourses.map((course) => (
              <div key={course.id} className={cn('rounded-3xl border border-slate-200/70 bg-white p-5 shadow-soft dark:border-white/10 dark:bg-slate-900', course.status === 'archived' && 'opacity-70')}>
                <div className="space-y-4">
                  <div className="flex items-start justify-between gap-3"><div><h2 className="font-extrabold text-slate-900 dark:text-white">{course.title}</h2><p className="mt-1 text-xs text-slate-500 dark:text-slate-400">{course.category || 'General training'}</p></div><Badge color={course.status === 'active' ? 'emerald' : 'slate'}>{course.status}</Badge></div>
                  <p className="line-clamp-2 min-h-10 text-sm text-slate-500 dark:text-slate-400">{course.description || 'No description provided.'}</p>
                  <div className="flex flex-wrap gap-2"><Badge color="slate">{deliveryLabel(course.delivery_method)}</Badge>{course.duration_minutes && <Badge color="slate">{course.duration_minutes} min</Badge>}{course.validity_months && <Badge color="slate">Renew every {course.validity_months} mo</Badge>}</div>
                  {course.provider && <p className="text-xs text-slate-500 dark:text-slate-400">Provider: {course.provider}</p>}
                  {canManage && <div className="flex gap-2 border-t border-slate-100 pt-4 dark:border-white/5"><DashGhostButton className="px-4 py-2 text-xs" onClick={() => openCourseDialog(course)}><Pencil className="h-3.5 w-3.5" />Edit</DashGhostButton><DashGhostButton className="px-4 py-2 text-xs" onClick={() => void toggleCourseStatus(course)}><Archive className="h-3.5 w-3.5" />{course.status === 'active' ? 'Archive' : 'Restore'}</DashGhostButton></div>}
                </div>
              </div>
            ))}
          </div>
        )
      )}

      {activeTab === 'classes' && (
        <div className="space-y-4">
          <div className="flex justify-end"><DashButton onClick={() => setSessionDialogOpen(true)} disabled={!canManage || activeCourses.length === 0}><Plus className="h-4 w-4" />Schedule Class</DashButton></div>
          {filteredSessions.length === 0 ? (
            <EmptyState icon="calendar-clock" tint={statTints.blue} title="No classes scheduled" copy="Schedule a class after creating an active course." />
          ) : (
            <div className={tableWrap}><table className="w-full text-sm"><thead><tr><th className={tableHeadCell}>Course</th><th className={tableHeadCell}>Date and time</th><th className={tableHeadCell}>Location</th><th className={tableHeadCell}>Learners</th><th className={tableHeadCell}>Status</th><th className={cn(tableHeadCell, 'text-right')}>Actions</th></tr></thead><tbody>
              {filteredSessions.map((session) => {
                const course = coursesById.get(session.course_id)
                const sessionEnrollments = enrollments.filter((item) => item.session_id === session.id && item.status !== 'cancelled')
                return <tr key={session.id} className={tableRow}><td className={tableCell}><p className="font-bold text-slate-900 dark:text-white">{course?.title || 'Course'}</p>{session.instructor && <p className="text-xs text-slate-500 dark:text-slate-400">Instructor: {session.instructor}</p>}</td><td className={tableCell}><p>{format(new Date(session.starts_at), 'MMM d, yyyy')}</p><p className="text-xs text-slate-500 dark:text-slate-400">{format(new Date(session.starts_at), 'h:mm a')}{session.ends_at ? ` – ${format(new Date(session.ends_at), 'h:mm a')}` : ''}</p></td><td className={tableCell}>{session.location || '—'}</td><td className={tableCell}>{sessionEnrollments.length}{session.capacity ? ` / ${session.capacity}` : ''}</td><td className={tableCell}><select value={session.status} disabled={!canManage} onChange={(event) => void updateSessionStatus(session, event.target.value as TrainingSessionStatus)} className="h-9 rounded-xl border border-slate-200 bg-white px-2 text-xs font-bold text-slate-700 dark:border-white/15 dark:bg-slate-800 dark:text-slate-200" aria-label={`Status for ${course?.title || 'class'}`}>{Object.entries(sessionLabels).map(([value, label]) => <option key={value} value={value}>{label}</option>)}</select></td><td className={cn(tableCell, 'text-right')}><DashGhostButton className="px-4 py-2 text-xs" onClick={() => openLearners(session)}><Users className="h-3.5 w-3.5" />Learners</DashGhostButton></td></tr>
              })}
            </tbody></table></div>
          )}
        </div>
      )}

      {activeTab === 'records' && (
        recordRows.length === 0 ? (
          <EmptyState icon="clipboard-check" tint={statTints.emerald} title="No learning records" copy="Assign employees to a class to begin tracking attendance and completion." />
        ) : (
          <div className={tableWrap}><table className="w-full text-sm"><thead><tr><th className={tableHeadCell}>Employee</th><th className={tableHeadCell}>Course</th><th className={tableHeadCell}>Class date</th><th className={tableHeadCell}>Status</th><th className={tableHeadCell}>Completed</th></tr></thead><tbody>
            {recordRows.map((record) => { const course = record.session ? coursesById.get(record.session.course_id) : null; return <tr key={record.id} className={tableRow}><td className={tableCell}><p className="font-bold text-slate-900 dark:text-white">{record.employee ? `${record.employee.first_name} ${record.employee.last_name}` : 'Former employee'}</p><p className="text-xs text-slate-500 dark:text-slate-400">{record.employee?.employee_code || record.employee?.job_title || ''}</p></td><td className={tableCell}>{course?.title || 'Course'}</td><td className={tableCell}>{record.session ? format(new Date(record.session.starts_at), 'MMM d, yyyy') : '—'}</td><td className={tableCell}><Badge color={record.status === 'completed' ? 'emerald' : 'slate'}>{enrollmentLabels[record.status]}</Badge></td><td className={tableCell}>{record.completed_at ? format(new Date(`${record.completed_at}T00:00:00`), 'MMM d, yyyy') : '—'}</td></tr> })}
          </tbody></table></div>
        )
      )}

      <Dialog open={courseDialogOpen} onOpenChange={setCourseDialogOpen}><DialogContent><DialogHeader><DialogTitle>{editingCourse ? 'Edit Course' : 'Create Training Course'}</DialogTitle><DialogDescription>Define reusable training that can be scheduled as classes and assigned to employees.</DialogDescription></DialogHeader><CourseForm companyId={companyId} course={editingCourse} onSaved={() => { setCourseDialogOpen(false); void fetchData() }} /></DialogContent></Dialog>
      <Dialog open={sessionDialogOpen} onOpenChange={setSessionDialogOpen}><DialogContent><DialogHeader><DialogTitle>Schedule a Class</DialogTitle><DialogDescription>Choose a course, date, instructor, location, and optional capacity.</DialogDescription></DialogHeader><SessionForm companyId={companyId} courses={activeCourses} onSaved={() => { setSessionDialogOpen(false); void fetchData() }} /></DialogContent></Dialog>
      <Dialog open={learnersDialogOpen} onOpenChange={setLearnersDialogOpen}><DialogContent className="sm:max-w-2xl"><DialogHeader><DialogTitle>{canManage ? 'Manage Learners' : 'Class Learners'}</DialogTitle><DialogDescription>{selectedSession ? `${coursesById.get(selectedSession.course_id)?.title || 'Class'} · ${format(new Date(selectedSession.starts_at), 'MMM d, yyyy h:mm a')}` : 'Assign employees and record completion.'}</DialogDescription></DialogHeader>{selectedSession && <EnrollmentManager companyId={companyId} session={selectedSession} employees={activeEmployees} enrollments={selectedSessionEnrollments} canManage={canManage} onSaved={() => void fetchData()} />}</DialogContent></Dialog>
    </div>
  )
}

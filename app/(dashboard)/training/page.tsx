'use client'

import { useEffect, useMemo, useState } from 'react'
import { format } from 'date-fns'
import { createClient } from '@/lib/supabase/client'
import { fetchAllRows } from '@/lib/supabase/fetch-all'
import { getEffectivePlanTier } from '@/lib/owner'
import { CourseForm } from '@/components/training/course-form'
import { SessionForm } from '@/components/training/session-form'
import { EnrollmentManager } from '@/components/training/enrollment-manager'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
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
  CheckCircle2,
  ClipboardCheck,
  Download,
  GraduationCap,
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
      const trialExpired = tier === 'trial' && new Date(company.trial_ends_at) < new Date()
      setCanManage(profile.role === 'admin' && !trialExpired)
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
    return <div className="space-y-5"><div className="h-9 w-64 animate-pulse rounded-lg bg-muted" /><div className="grid gap-4 md:grid-cols-3">{[1, 2, 3].map((item) => <div key={item} className="h-28 animate-pulse rounded-xl bg-muted" />)}</div><div className="h-80 animate-pulse rounded-xl bg-muted" /></div>
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="flex items-center gap-2 text-2xl font-bold"><span className="rounded-lg bg-gradient-to-br from-violet-500 to-indigo-600 p-1.5"><GraduationCap className="h-5 w-5 text-white" /></span>Training & Learning</h1>
          <p className="mt-1 text-sm text-muted-foreground">Manage courses, schedule classes, assign employees, and track completion.</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button variant="outline" onClick={exportTrainingCsv} disabled={recordRows.length === 0}><Download className="mr-2 h-4 w-4" />Export CSV</Button>
          <Button onClick={() => openCourseDialog()} disabled={!canManage}><Plus className="mr-2 h-4 w-4" />New Course</Button>
        </div>
      </div>

      {error && <div className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700 dark:border-red-500/20 dark:bg-red-500/10 dark:text-red-300">{error}</div>}

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card><CardContent className="flex items-center gap-4 p-5"><span className="rounded-xl bg-violet-100 p-3 dark:bg-violet-500/10"><BookOpen className="h-5 w-5 text-violet-600" /></span><div><p className="text-2xl font-bold">{activeCourses.length}</p><p className="text-xs text-muted-foreground">Active courses</p></div></CardContent></Card>
        <Card><CardContent className="flex items-center gap-4 p-5"><span className="rounded-xl bg-blue-100 p-3 dark:bg-blue-500/10"><CalendarClock className="h-5 w-5 text-blue-600" /></span><div><p className="text-2xl font-bold">{upcomingClasses.length}</p><p className="text-xs text-muted-foreground">Upcoming classes</p></div></CardContent></Card>
        <Card><CardContent className="flex items-center gap-4 p-5"><span className="rounded-xl bg-amber-100 p-3 dark:bg-amber-500/10"><Users className="h-5 w-5 text-amber-600" /></span><div><p className="text-2xl font-bold">{enrollments.length}</p><p className="text-xs text-muted-foreground">Learning records</p></div></CardContent></Card>
        <Card><CardContent className="flex items-center gap-4 p-5"><span className="rounded-xl bg-emerald-100 p-3 dark:bg-emerald-500/10"><CheckCircle2 className="h-5 w-5 text-emerald-600" /></span><div><p className="text-2xl font-bold">{completionRate}%</p><p className="text-xs text-muted-foreground">Completion rate</p></div></CardContent></Card>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex rounded-lg bg-muted p-1">
          {([['courses', 'Courses'], ['classes', 'Classes'], ['records', 'Learning records']] as const).map(([value, label]) => (
            <button key={value} onClick={() => setActiveTab(value)} className={`rounded-md px-4 py-2 text-sm font-medium transition ${activeTab === value ? 'bg-background text-foreground shadow-sm' : 'text-muted-foreground hover:text-foreground'}`}>{label}</button>
          ))}
        </div>
        <div className="relative w-full sm:w-72"><Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" /><Input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search training…" className="pl-9" /></div>
      </div>

      {activeTab === 'courses' && (
        filteredCourses.length === 0 ? (
          <Card className="border-dashed"><CardContent className="mx-auto max-w-xl py-16 text-center"><span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-violet-50 text-violet-600 dark:bg-violet-500/10"><BookOpen className="h-7 w-7" /></span><p className="mt-5 text-lg font-semibold">Build your first learning workflow</p><p className="mx-auto mt-2 max-w-md text-sm leading-6 text-muted-foreground">Start with a required course, schedule a class, then assign employees and record attendance or completion.</p><div className="mt-6 flex flex-col justify-center gap-2 sm:flex-row"><Button onClick={() => openCourseDialog()} disabled={!canManage}><Plus className="mr-2 h-4 w-4" />Create first course</Button><Button variant="outline" onClick={() => setActiveTab('classes')}>View class workflow</Button></div></CardContent></Card>
        ) : (
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {filteredCourses.map((course) => (
              <Card key={course.id} className={course.status === 'archived' ? 'opacity-70' : ''}>
                <CardContent className="space-y-4 p-5">
                  <div className="flex items-start justify-between gap-3"><div><h2 className="font-semibold">{course.title}</h2><p className="mt-1 text-xs text-muted-foreground">{course.category || 'General training'}</p></div><Badge variant={course.status === 'active' ? 'default' : 'secondary'}>{course.status}</Badge></div>
                  <p className="line-clamp-2 min-h-10 text-sm text-muted-foreground">{course.description || 'No description provided.'}</p>
                  <div className="flex flex-wrap gap-2 text-xs"><Badge variant="outline">{deliveryLabel(course.delivery_method)}</Badge>{course.duration_minutes && <Badge variant="outline">{course.duration_minutes} min</Badge>}{course.validity_months && <Badge variant="outline">Renew every {course.validity_months} mo</Badge>}</div>
                  {course.provider && <p className="text-xs text-muted-foreground">Provider: {course.provider}</p>}
                  {canManage && <div className="flex gap-2 border-t pt-3"><Button variant="outline" size="sm" onClick={() => openCourseDialog(course)}><Pencil className="mr-1 h-3.5 w-3.5" />Edit</Button><Button variant="ghost" size="sm" onClick={() => void toggleCourseStatus(course)}><Archive className="mr-1 h-3.5 w-3.5" />{course.status === 'active' ? 'Archive' : 'Restore'}</Button></div>}
                </CardContent>
              </Card>
            ))}
          </div>
        )
      )}

      {activeTab === 'classes' && (
        <div className="space-y-4">
          <div className="flex justify-end"><Button onClick={() => setSessionDialogOpen(true)} disabled={!canManage || activeCourses.length === 0}><Plus className="mr-2 h-4 w-4" />Schedule Class</Button></div>
          {filteredSessions.length === 0 ? (
            <Card><CardContent className="py-16 text-center"><CalendarClock className="mx-auto mb-3 h-10 w-10 text-muted-foreground/40" /><p className="font-medium">No classes scheduled</p><p className="mt-1 text-sm text-muted-foreground">Schedule a class after creating an active course.</p></CardContent></Card>
          ) : (
            <div className="overflow-x-auto rounded-xl border bg-card"><Table><TableHeader><TableRow><TableHead>Course</TableHead><TableHead>Date and time</TableHead><TableHead>Location</TableHead><TableHead>Learners</TableHead><TableHead>Status</TableHead><TableHead className="text-right">Actions</TableHead></TableRow></TableHeader><TableBody>
              {filteredSessions.map((session) => {
                const course = coursesById.get(session.course_id)
                const sessionEnrollments = enrollments.filter((item) => item.session_id === session.id && item.status !== 'cancelled')
                return <TableRow key={session.id}><TableCell><p className="font-medium">{course?.title || 'Course'}</p>{session.instructor && <p className="text-xs text-muted-foreground">Instructor: {session.instructor}</p>}</TableCell><TableCell><p>{format(new Date(session.starts_at), 'MMM d, yyyy')}</p><p className="text-xs text-muted-foreground">{format(new Date(session.starts_at), 'h:mm a')}{session.ends_at ? ` – ${format(new Date(session.ends_at), 'h:mm a')}` : ''}</p></TableCell><TableCell>{session.location || '—'}</TableCell><TableCell>{sessionEnrollments.length}{session.capacity ? ` / ${session.capacity}` : ''}</TableCell><TableCell><select value={session.status} disabled={!canManage} onChange={(event) => void updateSessionStatus(session, event.target.value as TrainingSessionStatus)} className="h-8 rounded-md border border-input bg-background px-2 text-xs" aria-label={`Status for ${course?.title || 'class'}`}>{Object.entries(sessionLabels).map(([value, label]) => <option key={value} value={value}>{label}</option>)}</select></TableCell><TableCell className="text-right"><Button variant="outline" size="sm" onClick={() => openLearners(session)}><Users className="mr-1 h-3.5 w-3.5" />Learners</Button></TableCell></TableRow>
              })}
            </TableBody></Table></div>
          )}
        </div>
      )}

      {activeTab === 'records' && (
        recordRows.length === 0 ? (
          <Card><CardContent className="py-16 text-center"><ClipboardCheck className="mx-auto mb-3 h-10 w-10 text-muted-foreground/40" /><p className="font-medium">No learning records</p><p className="mt-1 text-sm text-muted-foreground">Assign employees to a class to begin tracking attendance and completion.</p></CardContent></Card>
        ) : (
          <div className="overflow-x-auto rounded-xl border bg-card"><Table><TableHeader><TableRow><TableHead>Employee</TableHead><TableHead>Course</TableHead><TableHead>Class date</TableHead><TableHead>Status</TableHead><TableHead>Completed</TableHead></TableRow></TableHeader><TableBody>
            {recordRows.map((record) => { const course = record.session ? coursesById.get(record.session.course_id) : null; return <TableRow key={record.id}><TableCell><p className="font-medium">{record.employee ? `${record.employee.first_name} ${record.employee.last_name}` : 'Former employee'}</p><p className="text-xs text-muted-foreground">{record.employee?.employee_code || record.employee?.job_title || ''}</p></TableCell><TableCell>{course?.title || 'Course'}</TableCell><TableCell>{record.session ? format(new Date(record.session.starts_at), 'MMM d, yyyy') : '—'}</TableCell><TableCell><Badge variant={record.status === 'completed' ? 'default' : 'outline'}>{enrollmentLabels[record.status]}</Badge></TableCell><TableCell>{record.completed_at ? format(new Date(`${record.completed_at}T00:00:00`), 'MMM d, yyyy') : '—'}</TableCell></TableRow> })}
          </TableBody></Table></div>
        )
      )}

      <Dialog open={courseDialogOpen} onOpenChange={setCourseDialogOpen}><DialogContent><DialogHeader><DialogTitle>{editingCourse ? 'Edit Course' : 'Create Training Course'}</DialogTitle><DialogDescription>Define reusable training that can be scheduled as classes and assigned to employees.</DialogDescription></DialogHeader><CourseForm companyId={companyId} course={editingCourse} onSaved={() => { setCourseDialogOpen(false); void fetchData() }} /></DialogContent></Dialog>
      <Dialog open={sessionDialogOpen} onOpenChange={setSessionDialogOpen}><DialogContent><DialogHeader><DialogTitle>Schedule a Class</DialogTitle><DialogDescription>Choose a course, date, instructor, location, and optional capacity.</DialogDescription></DialogHeader><SessionForm companyId={companyId} courses={activeCourses} onSaved={() => { setSessionDialogOpen(false); void fetchData() }} /></DialogContent></Dialog>
      <Dialog open={learnersDialogOpen} onOpenChange={setLearnersDialogOpen}><DialogContent className="sm:max-w-2xl"><DialogHeader><DialogTitle>{canManage ? 'Manage Learners' : 'Class Learners'}</DialogTitle><DialogDescription>{selectedSession ? `${coursesById.get(selectedSession.course_id)?.title || 'Class'} · ${format(new Date(selectedSession.starts_at), 'MMM d, yyyy h:mm a')}` : 'Assign employees and record completion.'}</DialogDescription></DialogHeader>{selectedSession && <EnrollmentManager companyId={companyId} session={selectedSession} employees={activeEmployees} enrollments={selectedSessionEnrollments} canManage={canManage} onSaved={() => void fetchData()} />}</DialogContent></Dialog>
    </div>
  )
}

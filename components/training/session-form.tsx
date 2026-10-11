'use client'

import { useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { DashButton, inputClass, labelClass } from '@/components/dashboard/ui'
import type { TrainingCourse } from '@/types'

interface SessionFormProps {
  companyId: string
  courses: TrainingCourse[]
  onSaved: () => void
}

export function SessionForm({ companyId, courses, onSaved }: SessionFormProps) {
  const [courseId, setCourseId] = useState(courses[0]?.id || '')
  const [startsAt, setStartsAt] = useState('')
  const [endsAt, setEndsAt] = useState('')
  const [location, setLocation] = useState('')
  const [instructor, setInstructor] = useState('')
  const [capacity, setCapacity] = useState('')
  const [notes, setNotes] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault()
    setError('')
    if (!courseId || !startsAt) return
    if (endsAt && new Date(endsAt) <= new Date(startsAt)) {
      setError('The end time must be after the start time.')
      return
    }

    setLoading(true)
    const supabase = createClient()
    const { error: insertError } = await supabase.from('training_sessions').insert({
      company_id: companyId,
      course_id: courseId,
      starts_at: new Date(startsAt).toISOString(),
      ends_at: endsAt ? new Date(endsAt).toISOString() : null,
      location: location.trim() || null,
      instructor: instructor.trim() || null,
      capacity: capacity ? Number(capacity) : null,
      notes: notes.trim() || null,
    })
    setLoading(false)
    if (insertError) {
      setError(insertError.message)
      return
    }
    onSaved()
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {error && <p className="rounded-2xl border border-rose-200 bg-rose-50 p-3.5 text-sm font-medium text-rose-700 dark:border-rose-500/25 dark:bg-rose-500/10 dark:text-rose-300">{error}</p>}
      <div className="space-y-2">
        <Label htmlFor="session-course" className={labelClass}>Course *</Label>
        <select id="session-course" value={courseId} onChange={(event) => setCourseId(event.target.value)} className="h-11 w-full rounded-2xl border border-slate-200 bg-white px-4 text-sm text-slate-900 shadow-soft outline-none transition focus:border-indigo-300 focus:ring-4 focus:ring-indigo-100 dark:border-white/15 dark:bg-slate-800 dark:text-white dark:focus:ring-indigo-500/20" required>
          {courses.map((course) => <option key={course.id} value={course.id}>{course.title}</option>)}
        </select>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="session-start" className={labelClass}>Starts *</Label>
          <Input className={inputClass} id="session-start" type="datetime-local" value={startsAt} onChange={(event) => setStartsAt(event.target.value)} required />
        </div>
        <div className="space-y-2">
          <Label htmlFor="session-end" className={labelClass}>Ends</Label>
          <Input className={inputClass} id="session-end" type="datetime-local" value={endsAt} onChange={(event) => setEndsAt(event.target.value)} />
        </div>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="session-location" className={labelClass}>Location or meeting link</Label>
          <Input className={inputClass} id="session-location" value={location} onChange={(event) => setLocation(event.target.value)} placeholder="Ballroom A or video URL" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="session-instructor" className={labelClass}>Instructor</Label>
          <Input className={inputClass} id="session-instructor" value={instructor} onChange={(event) => setInstructor(event.target.value)} placeholder="Instructor name" />
        </div>
      </div>
      <div className="space-y-2">
        <Label htmlFor="session-capacity" className={labelClass}>Maximum learners</Label>
        <Input className={inputClass} id="session-capacity" type="number" min="1" value={capacity} onChange={(event) => setCapacity(event.target.value)} placeholder="Leave blank for unlimited" />
      </div>
      <div className="space-y-2">
        <Label htmlFor="session-notes" className={labelClass}>Class notes</Label>
        <Textarea id="session-notes" value={notes} onChange={(event) => setNotes(event.target.value)} rows={3} placeholder="Preparation, materials, or attendance instructions" className="min-h-20 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 shadow-soft outline-none transition placeholder:text-slate-400 focus:border-indigo-300 focus:ring-4 focus:ring-indigo-100 dark:border-white/15 dark:bg-slate-800 dark:text-white dark:placeholder:text-slate-500 dark:focus:ring-indigo-500/20" />
      </div>
      <DashButton type="submit" className="w-full" disabled={loading || !courseId || !startsAt}>
        {loading ? 'Scheduling…' : 'Schedule Class'}
      </DashButton>
    </form>
  )
}

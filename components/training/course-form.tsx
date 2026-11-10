'use client'

import { useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { DashButton, inputClass, labelClass } from '@/components/dashboard/ui'
import type { TrainingCourse, TrainingDeliveryMethod } from '@/types'

interface CourseFormProps {
  companyId: string
  course?: TrainingCourse | null
  onSaved: () => void
}

export function CourseForm({ companyId, course, onSaved }: CourseFormProps) {
  const [title, setTitle] = useState(course?.title || '')
  const [description, setDescription] = useState(course?.description || '')
  const [category, setCategory] = useState(course?.category || '')
  const [provider, setProvider] = useState(course?.provider || '')
  const [deliveryMethod, setDeliveryMethod] = useState<TrainingDeliveryMethod>(course?.delivery_method || 'in_person')
  const [durationMinutes, setDurationMinutes] = useState(course?.duration_minutes?.toString() || '')
  const [validityMonths, setValidityMonths] = useState(course?.validity_months?.toString() || '')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault()
    if (!title.trim()) return
    setLoading(true)
    setError('')

    const payload = {
      company_id: companyId,
      title: title.trim(),
      description: description.trim() || null,
      category: category.trim() || null,
      provider: provider.trim() || null,
      delivery_method: deliveryMethod,
      duration_minutes: durationMinutes ? Number(durationMinutes) : null,
      validity_months: validityMonths ? Number(validityMonths) : null,
    }

    const supabase = createClient()
    const result = course
      ? await supabase.from('training_courses').update(payload).eq('id', course.id).eq('company_id', companyId)
      : await supabase.from('training_courses').insert(payload)

    setLoading(false)
    if (result.error) {
      setError(result.error.code === '23505' ? 'A course with this title already exists.' : result.error.message)
      return
    }
    onSaved()
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {error && <p className="rounded-2xl border border-rose-200 bg-rose-50 p-3.5 text-sm font-medium text-rose-700 dark:border-rose-500/25 dark:bg-rose-500/10 dark:text-rose-300">{error}</p>}
      <div className="space-y-2">
        <Label htmlFor="course-title" className={labelClass}>Course or training name *</Label>
        <Input className={inputClass} id="course-title" value={title} onChange={(event) => setTitle(event.target.value)} placeholder="Guest safety and emergency response" required />
      </div>
      <div className="space-y-2">
        <Label htmlFor="course-description" className={labelClass}>Description</Label>
        <Textarea id="course-description" value={description} onChange={(event) => setDescription(event.target.value)} placeholder="What employees learn and any completion requirements" rows={3} className="min-h-20 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 shadow-soft outline-none transition placeholder:text-slate-400 focus:border-indigo-300 focus:ring-4 focus:ring-indigo-100 dark:border-white/15 dark:bg-slate-800 dark:text-white dark:placeholder:text-slate-500 dark:focus:ring-indigo-500/20" />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="course-category" className={labelClass}>Category</Label>
          <Input className={inputClass} id="course-category" value={category} onChange={(event) => setCategory(event.target.value)} placeholder="Safety, HR, Operations" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="course-provider" className={labelClass}>Provider</Label>
          <Input className={inputClass} id="course-provider" value={provider} onChange={(event) => setProvider(event.target.value)} placeholder="Internal or vendor name" />
        </div>
      </div>
      <div className="space-y-2">
        <Label htmlFor="delivery-method" className={labelClass}>Delivery method</Label>
        <select
          id="delivery-method"
          value={deliveryMethod}
          onChange={(event) => setDeliveryMethod(event.target.value as TrainingDeliveryMethod)}
          className="h-11 w-full rounded-2xl border border-slate-200 bg-white px-4 text-sm text-slate-900 shadow-soft outline-none transition focus:border-indigo-300 focus:ring-4 focus:ring-indigo-100 dark:border-white/15 dark:bg-slate-800 dark:text-white dark:focus:ring-indigo-500/20"
        >
          <option value="in_person">In person</option>
          <option value="online">Online</option>
          <option value="hybrid">Hybrid</option>
          <option value="self_paced">Self-paced</option>
        </select>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="duration-minutes" className={labelClass}>Duration (minutes)</Label>
          <Input className={inputClass} id="duration-minutes" type="number" min="1" value={durationMinutes} onChange={(event) => setDurationMinutes(event.target.value)} placeholder="60" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="validity-months" className={labelClass}>Renew after (months)</Label>
          <Input className={inputClass} id="validity-months" type="number" min="1" value={validityMonths} onChange={(event) => setValidityMonths(event.target.value)} placeholder="Leave blank if one-time" />
        </div>
      </div>
      {/* Item 12: the dialog already caps at 90vh with internal scroll,
          but on a short viewport the submit sat below the fold with no
          cue. This footer pins to the dialog's bottom edge while the
          fields scroll above it, so the submit is always reachable. */}
      <div className="sticky bottom-0 border-t border-slate-100 bg-white pt-4 dark:border-white/10 dark:bg-slate-900">
        <DashButton type="submit" className="w-full" disabled={loading || !title.trim()}>
          {loading ? 'Saving…' : course ? 'Save Course' : 'Create Course'}
        </DashButton>
      </div>
    </form>
  )
}

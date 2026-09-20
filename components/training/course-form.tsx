'use client'

import { useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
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
      {error && <p className="rounded-lg bg-red-50 p-3 text-sm text-red-700 dark:bg-red-500/10 dark:text-red-300">{error}</p>}
      <div className="space-y-2">
        <Label htmlFor="course-title">Course or training name *</Label>
        <Input id="course-title" value={title} onChange={(event) => setTitle(event.target.value)} placeholder="Guest safety and emergency response" required />
      </div>
      <div className="space-y-2">
        <Label htmlFor="course-description">Description</Label>
        <Textarea id="course-description" value={description} onChange={(event) => setDescription(event.target.value)} placeholder="What employees learn and any completion requirements" rows={3} />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="course-category">Category</Label>
          <Input id="course-category" value={category} onChange={(event) => setCategory(event.target.value)} placeholder="Safety, HR, Operations" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="course-provider">Provider</Label>
          <Input id="course-provider" value={provider} onChange={(event) => setProvider(event.target.value)} placeholder="Internal or vendor name" />
        </div>
      </div>
      <div className="space-y-2">
        <Label htmlFor="delivery-method">Delivery method</Label>
        <select
          id="delivery-method"
          value={deliveryMethod}
          onChange={(event) => setDeliveryMethod(event.target.value as TrainingDeliveryMethod)}
          className="h-10 w-full rounded-lg border border-input bg-background px-3 text-sm"
        >
          <option value="in_person">In person</option>
          <option value="online">Online</option>
          <option value="hybrid">Hybrid</option>
          <option value="self_paced">Self-paced</option>
        </select>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="duration-minutes">Duration (minutes)</Label>
          <Input id="duration-minutes" type="number" min="1" value={durationMinutes} onChange={(event) => setDurationMinutes(event.target.value)} placeholder="60" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="validity-months">Renew after (months)</Label>
          <Input id="validity-months" type="number" min="1" value={validityMonths} onChange={(event) => setValidityMonths(event.target.value)} placeholder="Leave blank if one-time" />
        </div>
      </div>
      <Button type="submit" className="w-full" disabled={loading || !title.trim()}>
        {loading ? 'Saving…' : course ? 'Save Course' : 'Create Course'}
      </Button>
    </form>
  )
}

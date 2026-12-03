'use client'

import { useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { DashCard, Badge, DashButton, inputClass, labelClass } from '@/components/dashboard/ui'
import { User } from 'lucide-react'
import { type Profile } from '@/types'
import { format } from 'date-fns'

interface Props {
  profile: Profile
  onUpdate: () => void
}

function getInitials(name: string): string {
  const parts = (name || '').split(' ').filter(Boolean)
  if (parts.length === 0) return '?'
  return parts.map(w => w[0]).join('').toUpperCase().slice(0, 2)
}

export function ProfileSection({ profile, onUpdate }: Props) {
  const [fullName, setFullName] = useState(profile.full_name)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)

  async function handleSave(e: React.FormEvent) {
    e.preventDefault()
    setError('')
    setSuccess(false)
    if (!fullName.trim()) {
      setError('Your name is required.')
      return
    }
    setSaving(true)
    const supabase = createClient()
    const { error: err } = await supabase
      .from('profiles')
      .update({ full_name: fullName.trim() })
      .eq('id', profile.id)
    setSaving(false)
    if (err) {
      setError('Couldn\'t save your profile. Please try again or contact support@getcerttracker.com.')
      return
    }
    setSuccess(true)
    onUpdate()
    setTimeout(() => setSuccess(false), 3000)
  }

  return (
    <DashCard className="p-6 sm:p-8">
      <div className="mb-6 flex items-center gap-3">
        <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-blue-100 text-blue-600 dark:bg-blue-500/15 dark:text-blue-400">
          <User className="h-5 w-5" />
        </span>
        <div>
          <h2 className="text-lg font-extrabold tracking-tight text-slate-900 dark:text-white">Profile & Account</h2>
          <p className="text-sm text-slate-500 dark:text-slate-400">Manage your personal information</p>
        </div>
      </div>

      <div className="flex items-center gap-4 mb-6 pb-6 border-b border-slate-100 dark:border-white/5">
        <div className="h-16 w-16 rounded-full bg-gradient-to-br from-blue-500 to-violet-600 text-white flex items-center justify-center text-xl font-black shadow-glow-blue">
          {getInitials(profile.full_name)}
        </div>
        <div>
          <div className="flex items-center gap-2">
            <p className="text-lg font-extrabold text-slate-900 dark:text-white">{profile.full_name}</p>
            <Badge color={profile.role === 'admin' ? 'blue' : 'slate'}>
              {profile.role === 'admin' ? 'Admin' : 'Viewer'}
            </Badge>
          </div>
          <p className="text-sm text-slate-500 dark:text-slate-400">{profile.email}</p>
          {profile.created_at && (
            <p className="text-xs text-slate-400 dark:text-slate-500 mt-1">
              Member since {format(new Date(profile.created_at), 'MMMM yyyy')}
            </p>
          )}
        </div>
      </div>

      <form onSubmit={handleSave} className="space-y-4">
        <div>
          <label htmlFor="profile-name" className={labelClass}>Full Name</label>
          <input id="profile-name" value={fullName} onChange={(e) => setFullName(e.target.value)} className={inputClass} />
        </div>
        <div>
          <label htmlFor="profile-email" className={labelClass}>Email Address</label>
          <input id="profile-email" value={profile.email} disabled className={`${inputClass} opacity-60`} />
          <p className="mt-1.5 text-xs text-slate-400 dark:text-slate-500">Email cannot be changed. Contact support if you need to update it.</p>
        </div>
        {error && <div className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-medium text-rose-700 dark:border-rose-500/20 dark:bg-rose-500/10 dark:text-rose-300">{error}</div>}
        {success && <div className="rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-700 dark:border-emerald-500/20 dark:bg-emerald-500/10 dark:text-emerald-300">Profile saved successfully.</div>}
        <DashButton type="submit" disabled={saving}>{saving ? 'Saving...' : 'Save Profile'}</DashButton>
      </form>
    </DashCard>
  )
}

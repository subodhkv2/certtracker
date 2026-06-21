'use client'

import { useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Badge } from '@/components/ui/badge'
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
      setError(err.message)
      return
    }
    setSuccess(true)
    onUpdate()
    setTimeout(() => setSuccess(false), 3000)
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <User className="h-5 w-5" /> Profile & Account
        </CardTitle>
        <CardDescription>Manage your personal information</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex items-center gap-4 mb-6 pb-6 border-b border-gray-100 dark:border-white/10">
          <div className="h-16 w-16 rounded-full bg-blue-100 dark:bg-blue-500/10 text-blue-700 dark:text-blue-400 flex items-center justify-center text-xl font-bold">
            {getInitials(profile.full_name)}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <p className="text-lg font-semibold text-gray-900 dark:text-white">{profile.full_name}</p>
              <Badge className={profile.role === 'admin' ? 'bg-blue-100 dark:bg-blue-500/10 text-blue-800 dark:text-blue-400 hover:bg-blue-100 dark:hover:bg-blue-500/10' : 'bg-gray-100 dark:bg-slate-800 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-slate-800'}>
                {profile.role === 'admin' ? 'Admin' : 'Viewer'}
              </Badge>
            </div>
            <p className="text-sm text-gray-500 dark:text-gray-400">{profile.email}</p>
            {profile.created_at && (
              <p className="text-xs text-gray-400 dark:text-gray-500 mt-1">
                Member since {format(new Date(profile.created_at), 'MMMM yyyy')}
              </p>
            )}
          </div>
        </div>

        <form onSubmit={handleSave} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="profile-name">Full Name</Label>
            <Input id="profile-name" value={fullName} onChange={(e) => setFullName(e.target.value)} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="profile-email">Email Address</Label>
            <Input id="profile-email" value={profile.email} disabled className="bg-gray-50 dark:bg-slate-800/50" />
            <p className="text-xs text-gray-400 dark:text-gray-500">Email cannot be changed. Contact support if you need to update it.</p>
          </div>
          {error && <div className="bg-red-50 dark:bg-red-500/10 border border-red-200 dark:border-red-500/20 text-red-700 dark:text-red-400 px-4 py-3 rounded text-sm">{error}</div>}
          {success && <div className="bg-green-50 dark:bg-green-500/10 border border-green-200 dark:border-green-500/20 text-green-700 dark:text-green-400 px-4 py-3 rounded text-sm">Profile saved successfully.</div>}
          <Button type="submit" disabled={saving}>{saving ? 'Saving...' : 'Save Profile'}</Button>
        </form>
      </CardContent>
    </Card>
  )
}

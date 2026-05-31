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
  return name.split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2)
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
        <div className="flex items-center gap-4 mb-6 pb-6 border-b border-gray-100">
          <div className="h-16 w-16 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center text-xl font-bold">
            {getInitials(profile.full_name)}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <p className="text-lg font-semibold text-gray-900">{profile.full_name}</p>
              <Badge className={profile.role === 'admin' ? 'bg-blue-100 text-blue-800 hover:bg-blue-100' : 'bg-gray-100 text-gray-600 hover:bg-gray-100'}>
                {profile.role === 'admin' ? 'Admin' : 'Viewer'}
              </Badge>
            </div>
            <p className="text-sm text-gray-500">{profile.email}</p>
            {profile.created_at && (
              <p className="text-xs text-gray-400 mt-1">
                Member since {format(new Date(profile.created_at), 'MMMM yyyy')}
              </p>
            )}
          </div>
        </div>

        <form onSubmit={handleSave} className="space-y-4">
          <div className="space-y-2">
            <Label>Full Name</Label>
            <Input value={fullName} onChange={(e) => setFullName(e.target.value)} />
          </div>
          <div className="space-y-2">
            <Label>Email Address</Label>
            <Input value={profile.email} disabled className="bg-gray-50" />
            <p className="text-xs text-gray-400">Email cannot be changed. Contact support if you need to update it.</p>
          </div>
          {error && <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded text-sm">{error}</div>}
          {success && <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded text-sm">Profile saved successfully.</div>}
          <Button type="submit" disabled={saving}>{saving ? 'Saving...' : 'Save Profile'}</Button>
        </form>
      </CardContent>
    </Card>
  )
}

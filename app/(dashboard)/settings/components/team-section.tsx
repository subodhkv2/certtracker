'use client'

import { useCallback, useEffect, useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { DashCard, Badge, DashButton, DashGhostButton, inputClass, labelClass } from '@/components/dashboard/ui'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog'
import { Users, UserPlus, Shield, Eye } from 'lucide-react'
import { type Profile, type Company, type UserRole } from '@/types'

interface Props {
  profile: Profile
  company: Company
}

export function TeamSection({ profile, company }: Props) {
  const [inviteOpen, setInviteOpen] = useState(false)
  const [members, setMembers] = useState<Profile[]>([profile])
  const [email, setEmail] = useState('')
  const [role, setRole] = useState<UserRole>('viewer')
  const [inviting, setInviting] = useState(false)
  const [error, setError] = useState('')

  const fetchMembers = useCallback(async () => {
    const { data } = await createClient()
      .from('profiles')
      .select('*')
      .eq('company_id', company.id)
      .order('created_at')
    if (data) setMembers(data)
  }, [company.id])

  useEffect(() => {
    const timer = window.setTimeout(() => void fetchMembers(), 0)
    return () => window.clearTimeout(timer)
  }, [fetchMembers])

  async function handleInvite(event: React.FormEvent) {
    event.preventDefault()
    setInviting(true)
    setError('')
    const response = await fetch('/api/team/invite', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, role }),
    })
    const data = await response.json()
    setInviting(false)
    if (!response.ok) {
      setError(data.error || 'Could not send invitation')
      return
    }
    setInviteOpen(false)
    setEmail('')
    setRole('viewer')
    await fetchMembers()
  }

  return (
    <div className="space-y-6">
      <DashCard className="p-6 sm:p-8">
        <div className="mb-6 flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-sky-100 text-sky-600 dark:bg-sky-500/15 dark:text-sky-400">
            <Users className="h-5 w-5" />
          </span>
          <div>
            <h2 className="text-lg font-extrabold tracking-tight text-slate-900 dark:text-white">Team Members</h2>
            <p className="text-sm text-slate-500 dark:text-slate-400">Manage who has access to your CertTracker account</p>
          </div>
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-white/5">
            <p className="text-sm text-slate-600 dark:text-slate-300">
              <span className="font-extrabold text-slate-900 dark:text-white">{members.length}</span> {members.length === 1 ? 'team member' : 'team members'}
            </p>
            {profile.role === 'admin' && (
              <DashGhostButton className="px-4 py-2 text-xs" onClick={() => setInviteOpen(true)}>
                <UserPlus className="h-4 w-4" /> Invite Member
              </DashGhostButton>
            )}
            <Dialog open={inviteOpen} onOpenChange={setInviteOpen}>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Invite Team Member</DialogTitle>
                  <DialogDescription>Add someone to your CertTracker account</DialogDescription>
                </DialogHeader>
                <form onSubmit={handleInvite} className="space-y-4">
                  {error && <div role="alert" className="rounded-2xl border border-rose-200 bg-rose-50 p-3 text-sm font-medium text-rose-700 dark:border-rose-500/20 dark:bg-rose-500/10 dark:text-rose-300">{error}</div>}
                  <div>
                    <label className={labelClass}>Email Address</label>
                    <input type="email" placeholder="colleague@company.com" value={email} onChange={(event) => setEmail(event.target.value)} required className={inputClass} />
                  </div>
                  <div>
                    <label className={labelClass}>Role</label>
                    <Select value={role} onValueChange={(value) => setRole((value || 'viewer') as UserRole)}>
                      <SelectTrigger className="rounded-2xl"><SelectValue>{role === 'admin' ? 'Admin' : 'Viewer'}</SelectValue></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="admin">Admin</SelectItem>
                        <SelectItem value="viewer">Viewer</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <DashButton type="submit" disabled={inviting} className="w-full">{inviting ? 'Sending…' : 'Send Invitation'}</DashButton>
                </form>
              </DialogContent>
            </Dialog>
          </div>

          <div className="space-y-2">
            {members.map(member => (
              <div key={member.id} className="flex items-center gap-4 p-4 bg-slate-50 dark:bg-white/5 rounded-2xl">
                <div className="h-10 w-10 rounded-full bg-gradient-to-br from-blue-500 to-violet-600 text-white flex items-center justify-center text-sm font-black shadow-glow-blue">
                  {member.full_name.split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2)}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <p className="text-sm font-bold text-slate-900 dark:text-white truncate">{member.full_name}</p>
                    <Badge color="blue">{member.role === 'admin' ? 'Admin' : 'Viewer'}</Badge>
                    {member.id === profile.id && <span className="text-xs text-slate-400 dark:text-slate-500">You</span>}
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400 truncate">{member.email}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </DashCard>

      <DashCard className="p-5 bg-slate-50/60 dark:bg-white/5">
        <p className="text-sm font-extrabold text-slate-900 dark:text-white mb-3">Role Permissions</p>
        <div className="space-y-3">
          <div className="flex gap-3">
            <Shield className="h-4 w-4 text-blue-600 dark:text-blue-400 shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-bold text-slate-800 dark:text-slate-200">Admin</p>
              <p className="text-xs text-slate-500 dark:text-slate-400">Full access — manage employees, certifications, reports, settings, and billing</p>
            </div>
          </div>
          <div className="flex gap-3">
            <Eye className="h-4 w-4 text-slate-500 dark:text-slate-400 shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-bold text-slate-800 dark:text-slate-200">Viewer</p>
              <p className="text-xs text-slate-500 dark:text-slate-400">Read-only access — view dashboard, reports, and calendar</p>
            </div>
          </div>
        </div>
      </DashCard>
    </div>
  )
}

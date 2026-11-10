'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import { DashCard, DashGhostButton } from '@/components/dashboard/ui'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog'
import { Shield, KeyRound, LogOut, CheckCircle, Mail } from 'lucide-react'
import { type Profile } from '@/types'
import { format } from 'date-fns'

interface Props {
  profile: Profile
  lastSignIn?: string | null
}

export function SecuritySection({ profile, lastSignIn }: Props) {
  const [resetSent, setResetSent] = useState(false)
  const [resetLoading, setResetLoading] = useState(false)
  const [signOutOpen, setSignOutOpen] = useState(false)
  const [signOutLoading, setSignOutLoading] = useState(false)
  const router = useRouter()

  async function handlePasswordReset() {
    setResetLoading(true)
    const supabase = createClient()
    await supabase.auth.resetPasswordForEmail(profile.email, {
      redirectTo: `${window.location.origin}/auth/callback?next=/reset-password`,
    })
    setResetLoading(false)
    setResetSent(true)
  }

  async function handleSignOutAll() {
    setSignOutLoading(true)
    const supabase = createClient()
    await supabase.auth.signOut({ scope: 'global' })
    router.push('/login')
  }

  return (
    <DashCard className="p-6 sm:p-8">
      <div className="mb-6 flex items-center gap-3">
        <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-violet-100 text-violet-600 dark:bg-violet-500/15 dark:text-violet-400">
          <Shield className="h-5 w-5" />
        </span>
        <div>
          <h2 className="text-lg font-extrabold tracking-tight text-slate-900 dark:text-white">Security</h2>
          <p className="text-sm text-slate-500 dark:text-slate-400">Manage your password and account security</p>
        </div>
      </div>

      <div className="space-y-4">
        <div className="flex items-center justify-between gap-3 p-4 border border-slate-200/70 dark:border-white/10 rounded-2xl">
          <div className="flex items-center gap-3">
            <KeyRound className="h-5 w-5 text-slate-500 dark:text-slate-400" />
            <div>
              <p className="text-sm font-bold text-slate-900 dark:text-white">Password</p>
              <p className="text-xs text-slate-500 dark:text-slate-400">Send a password reset link to your email</p>
            </div>
          </div>
          {resetSent ? (
            <span className="flex items-center gap-1.5 text-sm font-bold text-emerald-600 dark:text-emerald-400">
              <CheckCircle className="h-4 w-4" /> Reset link sent
            </span>
          ) : (
            <DashGhostButton
              className={`px-4 py-2 text-xs${resetLoading ? ' pointer-events-none opacity-60' : ''}`}
              onClick={handlePasswordReset}
            >
              {resetLoading ? 'Sending...' : 'Change Password'}
            </DashGhostButton>
          )}
        </div>

        <div className="p-4 border border-slate-200/70 dark:border-white/10 rounded-2xl space-y-3">
          <p className="text-sm font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
            <Mail className="h-4 w-4 text-slate-500 dark:text-slate-400" /> Session Information
          </p>
          <div className="grid sm:grid-cols-2 gap-3 text-sm">
            <div>
              <p className="text-xs text-slate-500 dark:text-slate-400">Email</p>
              <p className="font-medium text-slate-900 dark:text-white">{profile.email}</p>
            </div>
            <div>
              <p className="text-xs text-slate-500 dark:text-slate-400">Last Sign In</p>
              <p className="font-medium text-slate-900 dark:text-white">
                {lastSignIn ? format(new Date(lastSignIn), 'MMM d, yyyy h:mm a zzz') : 'Current session'}
              </p>
            </div>
            <div>
              <p className="text-xs text-slate-500 dark:text-slate-400">Auth Method</p>
              <p className="font-medium text-slate-900 dark:text-white">Email & Password</p>
            </div>
            <div>
              <p className="text-xs text-slate-500 dark:text-slate-400">Status</p>
              <p className="text-emerald-600 dark:text-emerald-400 font-bold flex items-center gap-1">
                <CheckCircle className="h-3.5 w-3.5" /> Verified
              </p>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between gap-3 p-4 border border-slate-200/70 dark:border-white/10 rounded-2xl">
          <div className="flex items-center gap-3">
            <LogOut className="h-5 w-5 text-slate-500 dark:text-slate-400" />
            <div>
              <p className="text-sm font-bold text-slate-900 dark:text-white">Sign Out All Devices</p>
              <p className="text-xs text-slate-500 dark:text-slate-400">End all active sessions including this one</p>
            </div>
          </div>
          <DashGhostButton
            className="px-4 py-2 text-xs text-rose-600 border-rose-200 hover:border-rose-300 dark:border-rose-500/20 dark:text-rose-300"
            onClick={() => setSignOutOpen(true)}
          >
            Sign Out All
          </DashGhostButton>
        </div>

        <Dialog open={signOutOpen} onOpenChange={setSignOutOpen}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Sign Out All Devices</DialogTitle>
              <DialogDescription>
                This will end all active sessions, including this one. You&apos;ll need to sign in again.
              </DialogDescription>
            </DialogHeader>
            <div className="flex gap-3 mt-4">
              <DashGhostButton onClick={() => setSignOutOpen(false)} className="flex-1">
                Cancel
              </DashGhostButton>
              <Button
                variant="destructive"
                onClick={handleSignOutAll}
                disabled={signOutLoading}
                className="flex-1 rounded-full"
              >
                {signOutLoading ? 'Signing out...' : 'Sign Out Everywhere'}
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </DashCard>
  )
}

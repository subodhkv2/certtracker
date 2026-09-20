'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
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
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Shield className="h-5 w-5" /> Security
          </CardTitle>
          <CardDescription>Manage your password and account security</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex items-center justify-between p-4 border border-gray-200 dark:border-white/10 rounded-lg">
            <div className="flex items-center gap-3">
              <KeyRound className="h-5 w-5 text-gray-500 dark:text-gray-400" />
              <div>
                <p className="text-sm font-medium text-gray-900 dark:text-white">Password</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">Send a password reset link to your email</p>
              </div>
            </div>
            {resetSent ? (
              <span className="flex items-center gap-1.5 text-sm text-green-600">
                <CheckCircle className="h-4 w-4" /> Reset link sent
              </span>
            ) : (
              <Button
                size="sm"
                variant="outline"
                onClick={handlePasswordReset}
                disabled={resetLoading}
              >
                {resetLoading ? 'Sending...' : 'Change Password'}
              </Button>
            )}
          </div>

          <div className="p-4 border border-gray-200 dark:border-white/10 rounded-lg space-y-3">
            <p className="text-sm font-medium text-gray-900 dark:text-white flex items-center gap-2">
              <Mail className="h-4 w-4 text-gray-500 dark:text-gray-400" /> Session Information
            </p>
            <div className="grid sm:grid-cols-2 gap-3 text-sm">
              <div>
                <p className="text-xs text-gray-500 dark:text-gray-400">Email</p>
                <p className="text-gray-900 dark:text-white">{profile.email}</p>
              </div>
              <div>
                <p className="text-xs text-gray-500 dark:text-gray-400">Last Sign In</p>
                <p className="text-gray-900 dark:text-white">
                  {lastSignIn ? format(new Date(lastSignIn), 'MMM d, yyyy h:mm a') : 'Current session'}
                </p>
              </div>
              <div>
                <p className="text-xs text-gray-500 dark:text-gray-400">Auth Method</p>
                <p className="text-gray-900 dark:text-white">Email & Password</p>
              </div>
              <div>
                <p className="text-xs text-gray-500 dark:text-gray-400">Status</p>
                <p className="text-green-600 flex items-center gap-1">
                  <CheckCircle className="h-3.5 w-3.5" /> Verified
                </p>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between p-4 border border-gray-200 dark:border-white/10 rounded-lg">
            <div className="flex items-center gap-3">
              <LogOut className="h-5 w-5 text-gray-500 dark:text-gray-400" />
              <div>
                <p className="text-sm font-medium text-gray-900 dark:text-white">Sign Out All Devices</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">End all active sessions including this one</p>
              </div>
            </div>
            <Button
              size="sm"
              variant="outline"
              className="text-red-600 hover:text-red-700"
              onClick={() => setSignOutOpen(true)}
            >
              Sign Out All
            </Button>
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
                <Button variant="outline" onClick={() => setSignOutOpen(false)} className="flex-1">
                  Cancel
                </Button>
                <Button
                  variant="destructive"
                  onClick={handleSignOutAll}
                  disabled={signOutLoading}
                  className="flex-1"
                >
                  {signOutLoading ? 'Signing out...' : 'Sign Out Everywhere'}
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </CardContent>
      </Card>
    </div>
  )
}

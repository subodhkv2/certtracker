'use client'

import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog'
import { Users, UserPlus, Shield, Eye, Info } from 'lucide-react'
import { type Profile, type Company, PLAN_LIMITS } from '@/types'

interface Props {
  profile: Profile
  company: Company
}

export function TeamSection({ profile, company }: Props) {
  const [inviteOpen, setInviteOpen] = useState(false)
  const limit = PLAN_LIMITS[company.plan_tier]

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Users className="h-5 w-5" /> Team Members
          </CardTitle>
          <CardDescription>Manage who has access to your CertTracker account</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between pb-4 border-b border-gray-100">
            <p className="text-sm text-gray-600">
              <span className="font-semibold text-gray-900">1</span> team member
            </p>
            <Button size="sm" variant="outline" onClick={() => setInviteOpen(true)}>
              <UserPlus className="h-4 w-4 mr-1.5" /> Invite Member
            </Button>
            <Dialog open={inviteOpen} onOpenChange={setInviteOpen}>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Invite Team Member</DialogTitle>
                  <DialogDescription>Add someone to your CertTracker account</DialogDescription>
                </DialogHeader>
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-4">
                  <div className="flex gap-2">
                    <Info className="h-5 w-5 text-blue-600 shrink-0" />
                    <div>
                      <p className="text-sm font-medium text-blue-900">Coming Soon</p>
                      <p className="text-xs text-blue-700 mt-1">
                        Team invitations are coming soon. We&apos;ll notify you when this feature is available.
                      </p>
                    </div>
                  </div>
                </div>
                <div className="space-y-4 opacity-50 pointer-events-none">
                  <div className="space-y-2">
                    <Label>Email Address</Label>
                    <Input placeholder="colleague@company.com" disabled />
                  </div>
                  <div className="space-y-2">
                    <Label>Role</Label>
                    <Select disabled>
                      <SelectTrigger><SelectValue placeholder="Select role" /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="admin">Admin</SelectItem>
                        <SelectItem value="viewer">Viewer</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <Button disabled className="w-full">Send Invitation</Button>
                </div>
              </DialogContent>
            </Dialog>
          </div>

          <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg">
            <div className="h-10 w-10 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center text-sm font-bold">
              {profile.full_name.split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2)}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <p className="text-sm font-medium text-gray-900 truncate">{profile.full_name}</p>
                <Badge className="bg-blue-100 text-blue-800 hover:bg-blue-100 text-xs">Admin</Badge>
                <span className="text-xs text-gray-400">You</span>
              </div>
              <p className="text-xs text-gray-500 truncate">{profile.email}</p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="bg-gray-50 border-gray-200">
        <CardContent className="py-4">
          <p className="text-sm font-medium text-gray-900 mb-3">Role Permissions</p>
          <div className="space-y-3">
            <div className="flex gap-3">
              <Shield className="h-4 w-4 text-blue-600 shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-medium text-gray-800">Admin</p>
                <p className="text-xs text-gray-500">Full access — manage employees, certifications, reports, settings, and billing</p>
              </div>
            </div>
            <div className="flex gap-3">
              <Eye className="h-4 w-4 text-gray-500 shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-medium text-gray-800">Viewer</p>
                <p className="text-xs text-gray-500">Read-only access — view dashboard, reports, and calendar</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

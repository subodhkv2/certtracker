'use client'

import { useState } from 'react'
import { DashCard, DashButton, DashGhostButton } from '@/components/dashboard/ui'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog'
import { AlertTriangle, Trash2, Download } from 'lucide-react'

interface Props {
  companyName: string
  onNavigateToData: () => void
}

export function DangerZoneSection({ companyName, onNavigateToData }: Props) {
  const [deleteOpen, setDeleteOpen] = useState(false)

  return (
    <DashCard className="p-6 sm:p-8 border-rose-200/70 bg-rose-50/40 dark:border-rose-500/20 dark:bg-rose-500/5">
      <div className="mb-6 flex items-center gap-3">
        <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-rose-100 text-rose-600 dark:bg-rose-500/15 dark:text-rose-400">
          <AlertTriangle className="h-5 w-5" />
        </span>
        <div>
          <h2 className="text-lg font-extrabold tracking-tight text-rose-900 dark:text-rose-300">Danger Zone</h2>
          <p className="text-sm text-rose-600/80 dark:text-rose-400/70">Irreversible actions for your account</p>
        </div>
      </div>

      <div className="space-y-4">
        <div className="flex items-center justify-between gap-3 p-4 border border-rose-200/70 dark:border-rose-500/20 rounded-2xl bg-white/60 dark:bg-white/5">
          <div>
            <p className="text-sm font-bold text-slate-900 dark:text-white">Delete Account</p>
            <p className="text-xs text-slate-500 dark:text-slate-400">Permanently delete your company account and all associated data</p>
          </div>
          <DashGhostButton
            className="px-4 py-2 text-xs text-rose-600 border-rose-200 hover:border-rose-300 dark:border-rose-500/20 dark:text-rose-300"
            onClick={() => setDeleteOpen(true)}
          >
            <Trash2 className="h-4 w-4" /> Delete
          </DashGhostButton>
        </div>

        <Dialog open={deleteOpen} onOpenChange={setDeleteOpen}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2 text-rose-700 dark:text-rose-300">
                <AlertTriangle className="h-5 w-5" /> Delete Account
              </DialogTitle>
              <DialogDescription>
                This action is permanent and cannot be undone. All employees, certifications,
                documents, and account data for <strong>{companyName}</strong> will be permanently deleted.
              </DialogDescription>
            </DialogHeader>

            <div className="bg-amber-50 dark:bg-amber-500/10 border border-amber-200 dark:border-amber-500/20 rounded-2xl p-4 mt-2">
              <p className="text-sm font-medium text-amber-800 dark:text-amber-300">
                Before deleting, we recommend exporting your data.
              </p>
              <DashGhostButton
                className="mt-2 px-4 py-2 text-xs"
                onClick={() => { setDeleteOpen(false); onNavigateToData(); }}
              >
                <Download className="h-4 w-4" /> Go to Data & Export
              </DashGhostButton>
            </div>

            <div className="bg-slate-50 dark:bg-white/5 border border-slate-200/70 dark:border-white/10 rounded-2xl p-4 mt-2">
              <p className="text-sm font-medium text-slate-700 dark:text-slate-200">
                To delete your account, please contact our support team:
              </p>
              <a
                href="mailto:support@getcerttracker.com?subject=Account Deletion Request"
                className="text-sm text-blue-600 dark:text-blue-400 underline mt-1 inline-block"
              >
                support@getcerttracker.com
              </a>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-2">
                We&apos;ll verify your identity and process the deletion within 48 hours.
              </p>
            </div>

            <DashGhostButton onClick={() => setDeleteOpen(false)} className="w-full mt-2">
              Cancel
            </DashGhostButton>
          </DialogContent>
        </Dialog>
      </div>
    </DashCard>
  )
}

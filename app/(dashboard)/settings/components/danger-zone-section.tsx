'use client'

import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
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
    <Card className="border-red-200 dark:border-red-500/20">
      <CardHeader className="bg-red-50 dark:bg-red-500/10 rounded-t-lg border-b border-red-200 dark:border-red-500/20">
        <CardTitle className="flex items-center gap-2 text-red-800 dark:text-red-400">
          <AlertTriangle className="h-5 w-5" /> Danger Zone
        </CardTitle>
        <CardDescription className="text-red-600 dark:text-red-400/80">Irreversible actions for your account</CardDescription>
      </CardHeader>
      <CardContent className="pt-6 space-y-4">
        <div className="flex items-center justify-between p-4 border border-red-200 dark:border-red-500/20 rounded-lg">
          <div>
            <p className="text-sm font-medium text-gray-900 dark:text-white">Delete Account</p>
            <p className="text-xs text-gray-500 dark:text-gray-400">Permanently delete your company account and all associated data</p>
          </div>
          <Button
            size="sm"
            variant="outline"
            className="text-red-600 border-red-200 dark:border-red-500/20 hover:bg-red-50 dark:hover:bg-red-500/10 hover:text-red-700"
            onClick={() => setDeleteOpen(true)}
          >
            <Trash2 className="h-4 w-4 mr-1.5" /> Delete
          </Button>
        </div>

        <Dialog open={deleteOpen} onOpenChange={setDeleteOpen}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2 text-red-800">
                <AlertTriangle className="h-5 w-5" /> Delete Account
              </DialogTitle>
              <DialogDescription>
                This action is permanent and cannot be undone. All employees, certifications,
                documents, and account data for <strong>{companyName}</strong> will be permanently deleted.
              </DialogDescription>
            </DialogHeader>

            <div className="bg-yellow-50 dark:bg-yellow-500/10 border border-yellow-200 dark:border-yellow-500/20 rounded-lg p-4 mt-2">
              <p className="text-sm text-yellow-800 dark:text-yellow-400">
                Before deleting, we recommend exporting your data.
              </p>
              <Button
                size="sm"
                variant="outline"
                className="mt-2"
                onClick={() => { setDeleteOpen(false); onNavigateToData(); }}
              >
                <Download className="h-4 w-4 mr-1.5" /> Go to Data & Export
              </Button>
            </div>

            <div className="bg-gray-50 dark:bg-slate-800/50 border border-gray-200 dark:border-white/10 rounded-lg p-4 mt-2">
              <p className="text-sm text-gray-700 dark:text-gray-200">
                To delete your account, please contact our support team:
              </p>
              <a
                href="mailto:support@getcerttracker.com?subject=Account Deletion Request"
                className="text-sm text-blue-600 underline mt-1 inline-block"
              >
                support@getcerttracker.com
              </a>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">
                We&apos;ll verify your identity and process the deletion within 48 hours.
              </p>
            </div>

            <Button variant="outline" onClick={() => setDeleteOpen(false)} className="w-full mt-2">
              Cancel
            </Button>
          </DialogContent>
        </Dialog>
      </CardContent>
    </Card>
  )
}

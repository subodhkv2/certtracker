'use client'

import { useState, useEffect } from 'react'
import { Dialog, DialogContent } from '@/components/ui/dialog'
import { CheckCircle, X, AlertTriangle, Zap } from 'lucide-react'

/**
 * Trial-expired notice. Copy and behaviour are unchanged (banner + modal,
 * modal at most once per browser session via sessionStorage).
 * Redesign: solid amber banner and solid indigo modal header/button
 * instead of the gradient washes.
 */
export function TrialExpiredNotice() {
  const [showPopup, setShowPopup] = useState(false)
  const [bannerDismissed, setBannerDismissed] = useState(false)

  // Popup shows at most once per browser session: dismissing it sets a
  // sessionStorage flag, and the persistent banner remains the reminder.
  // Previously it re-appeared every 10 minutes.
  useEffect(() => {
    if (!sessionStorage.getItem('certtracker_trial_popup')) setShowPopup(true)
  }, [])


  function dismissPopup() {
    setShowPopup(false)
    sessionStorage.setItem('certtracker_trial_popup', Date.now().toString())
  }

  return (
    <>
      {!showPopup && !bannerDismissed && (
        <div className="mb-4 flex items-center gap-3 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 shadow-sm dark:border-amber-500/20 dark:bg-amber-500/10 relative">
          <AlertTriangle className="h-5 w-5 text-amber-500 shrink-0" />
          <p className="text-sm text-amber-900 dark:text-amber-200 flex-1">
            Your Starter trial has expired.{' '}
            <a
              href="/settings#billing"
              className="font-semibold text-amber-700 dark:text-amber-400 underline underline-offset-2 hover:text-amber-900 dark:hover:text-amber-300"
            >
              Choose a plan
            </a>{' '}
            to keep managing certifications and training records.
          </p>
          <button
            onClick={() => setBannerDismissed(true)}
            className="p-1 hover:bg-amber-100 dark:hover:bg-amber-500/10 rounded-full text-amber-500 shrink-0"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

      <Dialog open={showPopup} onOpenChange={(open) => { if (!open) dismissPopup() }}>
        <DialogContent className="max-w-md p-0 overflow-hidden rounded-2xl border-slate-200/70 dark:border-white/10">
          <div className="bg-indigo-600 px-6 py-8 text-white text-center">
            <div className="h-14 w-14 bg-white/20 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-sm">
              <Zap className="h-7 w-7 text-white" />
            </div>
            <h2 className="text-xl font-bold tracking-tight">Your Starter Trial Has Ended</h2>
            <p className="text-indigo-100 text-sm mt-2">
              Choose a plan to keep certifications, training, and audit records active.
            </p>
          </div>

          <div className="px-6 py-5 space-y-3 bg-white dark:bg-slate-900">
            <p className="text-sm font-bold text-slate-700 dark:text-slate-200">What you get with a paid plan:</p>
            {[
              'Employee certification tracking',
              'Courses, classes & learning records',
              'Email & SMS expiry reminders',
              'Compliance reports & audit exports',
              'Team collaboration & role management',
            ].map((item) => (
              <div key={item} className="flex items-center gap-2.5 text-sm text-slate-600 dark:text-slate-300">
                <CheckCircle className="h-4 w-4 text-emerald-500 shrink-0" />
                {item}
              </div>
            ))}
          </div>

          <div className="px-6 pb-6 space-y-3 bg-white dark:bg-slate-900">
            <a
              href="/settings#billing"
              className="flex items-center justify-center w-full rounded-xl bg-indigo-600 px-4 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-indigo-700"
            >
              View Plans & Upgrade
            </a>
            <button
              onClick={dismissPopup}
              className="w-full text-center text-sm font-medium text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 py-1"
            >
              Maybe later
            </button>
            <p className="text-xs text-center text-slate-400 dark:text-slate-500">
              30-day money-back guarantee for new subscriptions
            </p>
          </div>
        </DialogContent>
      </Dialog>
    </>
  )
}

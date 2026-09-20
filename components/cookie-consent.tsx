'use client'

import { useSyncExternalStore } from 'react'
import Link from 'next/link'

type Consent = 'analytics' | 'essential'

export function CookieConsent() {
  const consent = useSyncExternalStore(
    (callback) => {
      window.addEventListener('certtracker-consent-updated', callback)
      window.addEventListener('storage', callback)
      return () => {
        window.removeEventListener('certtracker-consent-updated', callback)
        window.removeEventListener('storage', callback)
      }
    },
    () => window.localStorage.getItem('certtracker-cookie-consent') ?? 'unset',
    () => 'loading',
  )

  function choose(value: Consent) {
    window.localStorage.setItem('certtracker-cookie-consent', value)
    window.dispatchEvent(new Event('certtracker-consent-updated'))
  }

  if (consent !== 'unset') return null

  return (
    <aside aria-label="Cookie choices" className="fixed inset-x-4 bottom-4 z-[90] mx-auto max-w-3xl rounded-2xl border border-slate-200 bg-white p-5 shadow-2xl dark:border-white/10 dark:bg-slate-900 sm:p-6">
      <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="font-semibold text-slate-950 dark:text-white">Your privacy choices</h2>
          <p className="mt-1.5 text-sm leading-6 text-slate-600 dark:text-slate-300">Essential cookies keep sign-in working. With your permission, analytics cookies help us understand which pages are useful. We do not use advertising cookies. <Link href="/cookies" className="font-medium text-blue-600 hover:underline dark:text-blue-400">Cookie policy</Link></p>
        </div>
        <div className="flex shrink-0 flex-col gap-2 sm:flex-row">
          <button type="button" onClick={() => choose('essential')} className="rounded-xl border border-slate-300 px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 dark:border-white/15 dark:text-white dark:hover:bg-white/5">Essential only</button>
          <button type="button" onClick={() => choose('analytics')} className="rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-700">Accept analytics</button>
        </div>
      </div>
    </aside>
  )
}

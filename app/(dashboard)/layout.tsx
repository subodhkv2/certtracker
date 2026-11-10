import { headers } from 'next/headers'
import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { Sidebar } from '@/components/dashboard/sidebar'
import { TrialExpiredNotice } from '@/components/dashboard/trial-expired-notice'
import { NotificationBell } from '@/components/dashboard/notification-bell'
import { ThemeToggle } from '@/components/theme-toggle'
import { dashBg } from '@/components/dashboard/ui'
import { isOwnerEmail } from '@/lib/owner'
import type { Metadata } from 'next'

export const dynamic = 'force-dynamic'
export const metadata: Metadata = {
  robots: { index: false, follow: false, noarchive: true, nosnippet: true },
}

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const headersList = await headers()
  const pathname = headersList.get('x-pathname') || ''

  const isSettings = pathname === '/settings' || pathname.startsWith('/settings/')

  let trialExpired = false
  let trialDaysLeft: number | null = null
  let companyName: string | null = null

  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    redirect('/login')
  }

  if (user) {
    const { data: profile } = await supabase
      .from('profiles')
      .select('company_id')
      .eq('id', user.id)
      .single()

    if (profile) {
      const { data: company } = await supabase
        .from('companies')
        .select('plan_tier, trial_ends_at, name')
        .eq('id', profile.company_id)
        .single()

      if (company) {
        companyName = company.name ?? null
        // Same query as before — only the name column was added so the
        // top bar can say which fleet this workspace belongs to.
        if (company.plan_tier === 'trial' && company.trial_ends_at && !isOwnerEmail(user.email)) {
          const endsAt = new Date(company.trial_ends_at)
          if (endsAt < new Date()) {
            trialExpired = true
          } else {
            trialDaysLeft = Math.ceil((endsAt.getTime() - Date.now()) / 86400000)
          }
        }
      }
    }
  }

  return (
    <div className={`flex min-h-screen ${dashBg}`}>
      <Sidebar companyName={companyName} trialDaysLeft={trialDaysLeft} />
      {/* pt-16 on mobile clears the fixed 64px mobile header bar; on
          desktop the sticky header below is in flow, so no offset. (The
          offset used to live on <main> as pt-20; it moved here so the
          trial banner below can sit above the header.) */}
      <div className="flex min-w-0 flex-1 flex-col pt-16 lg:pt-0">
        {/* Trial-expired banner — rendered ABOVE the sticky top bar, not
            inside <main>. Verified live (10 Nov 2026): the open
            notification dropdown hangs below the top bar and partly
            covers the first content in <main>, so a banner there is
            covered while the dropdown is open. Above the bar it can never
            be covered; the trial-days-left pill in the bar itself is
            never covered either (the dropdown hangs below the bar, not
            over it). The banner still scrolls away with the page, exactly
            as it did inside <main>. */}
        {trialExpired && !isSettings && (
          <div className="px-4 pt-4 sm:px-6 lg:px-8 lg:pt-6">
            <div className="mx-auto w-full max-w-[1200px]">
              <TrialExpiredNotice />
            </div>
          </div>
        )}
        {/* Desktop top bar — the bell and theme live here now, not in the
            sidebar footer, so the notification dropdown always opens
            downward into free space (it used to open from the bottom of
            the sidebar and could run off the viewport). Hidden on mobile,
            where the fixed header bar already carries the bell.
            Solid background, no blur: the old translucent header smeared
            scrolled content (blue "Apply this pack" buttons sliced and
            blurred behind it) — verified live 10 Nov 2026. */}
        <header className="sticky top-0 z-30 hidden h-16 shrink-0 items-center justify-between gap-4 border-b border-slate-200/70 bg-white px-6 lg:flex dark:border-white/10 dark:bg-slate-900">
          <div className="flex min-w-0 items-center gap-3">
            {companyName && (
              <p className="truncate text-sm font-semibold text-slate-800 dark:text-slate-100">
                {companyName}
              </p>
            )}
            {trialDaysLeft !== null && (
              <span className="shrink-0 rounded-full bg-amber-100 px-2.5 py-1 text-xs font-bold text-amber-700 dark:bg-amber-500/15 dark:text-amber-300">
                {trialDaysLeft === 0
                  ? 'Trial ends today'
                  : `Trial · ${trialDaysLeft} ${trialDaysLeft === 1 ? 'day' : 'days'} left`}
              </span>
            )}
          </div>
          <div className="flex shrink-0 items-center gap-1">
            <ThemeToggle />
            <NotificationBell />
          </div>
        </header>

        {/* pb-24 bottom clearance: the global "Ask CertTracker" floating
            button sits fixed at bottom-right and used to cover the end of
            the page's last section (verified live at 912px on
            /compliance-packs). 96px clears the ~64px the button occupies,
            on every dashboard page. */}
        <main className="flex-1 p-4 pb-24 sm:p-6 sm:pb-24 lg:p-8 lg:pb-24">
          <div className="mx-auto w-full max-w-[1200px]">
            {children}
          </div>
        </main>
      </div>
    </div>
  )
}

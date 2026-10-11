import { headers } from 'next/headers'
import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { Sidebar } from '@/components/dashboard/sidebar'
import { TrialExpiredNotice } from '@/components/dashboard/trial-expired-notice'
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
        .select('plan_tier, trial_ends_at')
        .eq('id', profile.company_id)
        .single()

      if (company?.plan_tier === 'trial' && company.trial_ends_at && new Date(company.trial_ends_at) < new Date() && !isOwnerEmail(user.email)) {
        trialExpired = true
      }
    }
  }

  return (
    <div className="flex min-h-screen bg-[#f4f5fa] dark:bg-slate-950">
      <Sidebar />
      <main className="flex-1 overflow-auto p-4 pt-18 sm:p-6 sm:pt-18 lg:p-8 lg:pt-8">
        <div className="mx-auto w-full max-w-[1500px]">
          {trialExpired && !isSettings && <TrialExpiredNotice />}
          {children}
        </div>
      </main>
    </div>
  )
}

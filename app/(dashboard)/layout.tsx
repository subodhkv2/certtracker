import { headers } from 'next/headers'
import { createClient } from '@/lib/supabase/server'
import { Sidebar } from '@/components/dashboard/sidebar'
import { TrialExpiredNotice } from '@/components/dashboard/trial-expired-notice'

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

      if (company?.plan_tier === 'trial' && new Date(company.trial_ends_at) < new Date()) {
        trialExpired = true
      }
    }
  }

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-50/80">
      <Sidebar />
      <main className="flex-1 p-4 pt-18 sm:p-6 sm:pt-18 lg:p-8 lg:pt-8 overflow-auto">
        {trialExpired && !isSettings && <TrialExpiredNotice />}
        {children}
      </main>
    </div>
  )
}

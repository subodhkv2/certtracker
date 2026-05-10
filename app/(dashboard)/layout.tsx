import { headers } from 'next/headers'
import { createClient } from '@/lib/supabase/server'
import { Sidebar } from '@/components/dashboard/sidebar'
import Link from 'next/link'
import { AlertTriangle } from 'lucide-react'

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const headersList = await headers()
  const pathname = headersList.get('x-pathname') || ''

  if (pathname !== '/settings') {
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
          return (
            <div className="flex min-h-screen bg-gray-50">
              <Sidebar />
              <main className="flex-1 p-4 pt-18 sm:p-6 sm:pt-18 lg:p-8 lg:pt-8 overflow-auto">
                <div className="max-w-lg mx-auto mt-20 text-center">
                  <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8">
                    <AlertTriangle className="h-12 w-12 text-yellow-500 mx-auto mb-4" />
                    <h1 className="text-2xl font-bold text-gray-900 mb-2">Your free trial has expired</h1>
                    <p className="text-gray-600 mb-6">
                      Upgrade to a paid plan to continue tracking certifications and keeping your business compliant.
                      Your data is safe and will be available once you upgrade.
                    </p>
                    <Link
                      href="/settings"
                      className="inline-flex items-center justify-center rounded-md bg-blue-600 px-6 py-3 text-sm font-medium text-white hover:bg-blue-700"
                    >
                      Upgrade Now
                    </Link>
                    <p className="text-xs text-gray-400 mt-4">30-day money-back guarantee on all plans</p>
                  </div>
                </div>
              </main>
            </div>
          )
        }
      }
    }
  }

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar />
      <main className="flex-1 p-4 pt-18 sm:p-6 sm:pt-18 lg:p-8 lg:pt-8 overflow-auto">
        {children}
      </main>
    </div>
  )
}

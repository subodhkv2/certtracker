import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { createServerClient } from '@supabase/ssr'
import { AdminDashboard } from './admin-dashboard'
import { isOwnerEmail } from '@/lib/owner'
import { fetchAllRows } from '@/lib/supabase/fetch-all'
import { fetchPaddleAdminData } from '@/lib/paddle'

export const metadata = {
  title: 'Admin Console | CertTracker',
  robots: { index: false, follow: false },
}

// The owner console must always show live database + Paddle data — never a
// cached copy. The page reads the user session (cookies), so it is dynamic
// by default, but these two lines make that explicit and defeat any
// route-level / RSC-payload caching.
export const dynamic = 'force-dynamic'
export const revalidate = 0

export default async function AdminPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) redirect('/login')
  if (!isOwnerEmail(user.email)) redirect('/dashboard')

  const serviceClient = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!,
    { cookies: { getAll: () => [], setAll: () => {} } }
  )

  const ninetyDaysAgo = new Date(Date.now() - 90 * 24 * 60 * 60 * 1000).toISOString()

  // Paddle live data never throws (it returns an error field instead), so a
  // slow or failing Paddle API can never take the admin page down.
  const [companiesRes, profilesRes, employeesRes, certsRes, reminderLogsRes, leadsRes, paddleData] = await Promise.all([
    fetchAllRows((from, to) => serviceClient.from('companies').select('*').range(from, to)),
    fetchAllRows((from, to) => serviceClient.from('profiles').select('*').range(from, to)),
    fetchAllRows((from, to) => serviceClient.from('employees').select('id, company_id, status, created_at').range(from, to)),
    fetchAllRows((from, to) => serviceClient.from('certifications').select('id, company_id, employee_id, cert_type_id, custom_name, expiry_date, created_at').range(from, to)),
    fetchAllRows((from, to) => serviceClient.from('reminder_logs').select('sent_at, channel, certification_id').gte('sent_at', ninetyDaysAgo).order('sent_at', { ascending: false }).range(from, to)),
    serviceClient.from('leads').select('*').order('created_at', { ascending: false }).limit(50),
    fetchPaddleAdminData(),
  ])

  return (
    <AdminDashboard
      companies={companiesRes.data || []}
      profiles={profilesRes.data || []}
      employees={employeesRes.data || []}
      certifications={certsRes.data || []}
      reminderLogs={reminderLogsRes.data || []}
      leads={leadsRes.data || []}
      paddle={paddleData}
      fetchedAt={new Date().toISOString()}
      deployedCommit={process.env.VERCEL_GIT_COMMIT_SHA || null}
    />
  )
}

import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { createServerClient } from '@supabase/ssr'
import { AdminDashboard } from './admin-dashboard'
import { isOwnerEmail } from '@/lib/owner'
import { fetchAllRows } from '@/lib/supabase/fetch-all'

export const metadata = {
  title: 'Admin Console | CertTracker',
  robots: { index: false, follow: false },
}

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

  const [companiesRes, profilesRes, employeesRes, certsRes] = await Promise.all([
    fetchAllRows((from, to) => serviceClient.from('companies').select('*').range(from, to)),
    fetchAllRows((from, to) => serviceClient.from('profiles').select('*').range(from, to)),
    fetchAllRows((from, to) => serviceClient.from('employees').select('id, company_id, status, created_at').range(from, to)),
    fetchAllRows((from, to) => serviceClient.from('certifications').select('id, company_id, employee_id, cert_type_id, custom_name, expiry_date, created_at').range(from, to)),
  ])

  return (
    <AdminDashboard
      companies={companiesRes.data || []}
      profiles={profilesRes.data || []}
      employees={employeesRes.data || []}
      certifications={certsRes.data || []}
    />
  )
}

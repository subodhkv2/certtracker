import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { createServerClient } from '@supabase/ssr'
import { AdminDashboard } from './admin-dashboard'

export const metadata = {
  title: 'Admin Console | CertTracker',
  robots: { index: false, follow: false },
}

export default async function AdminPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) redirect('/login')
  const ownerEmails = (process.env.OWNER_EMAIL || '').split(',').map(e => e.trim().toLowerCase())
  if (!ownerEmails.includes(user.email?.toLowerCase() || '')) redirect('/dashboard')

  const serviceClient = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!,
    { cookies: { getAll: () => [], setAll: () => {} } }
  )

  const [companiesRes, profilesRes, employeesRes, certsRes] = await Promise.all([
    serviceClient.from('companies').select('*'),
    serviceClient.from('profiles').select('*'),
    serviceClient.from('employees').select('id, company_id, status, created_at'),
    serviceClient.from('certifications').select('id, company_id, employee_id, cert_type_id, custom_name, expiry_date, created_at'),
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

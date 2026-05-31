import { createClient } from '@/lib/supabase/server'
import { StatsCards } from '@/components/dashboard/stats-cards'
import { CertStatusBadge } from '@/components/dashboard/cert-status-badge'
import { getCertStatus } from '@/types'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Plus, AlertTriangle, CheckCircle } from 'lucide-react'
import Link from 'next/link'
import { format } from 'date-fns'

export default async function DashboardPage() {
  const supabase = await createClient()

  const { data: profile } = await supabase
    .from('profiles')
    .select('company_id, full_name')
    .single()

  if (!profile) {
    return (
      <div className="space-y-6 animate-in fade-in duration-500 fill-mode-both">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="h-7 w-48 bg-gray-200 rounded-lg animate-pulse" />
            <div className="h-4 w-32 bg-gray-100 rounded-lg animate-pulse mt-2" />
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="rounded-xl border bg-card p-5">
              <div className="flex items-center justify-between">
                <div>
                  <div className="h-3 w-24 bg-gray-200 rounded animate-pulse" />
                  <div className="h-8 w-16 bg-gray-200 rounded animate-pulse mt-2" />
                </div>
                <div className="h-12 w-12 bg-gray-100 rounded-lg animate-pulse" />
              </div>
            </div>
          ))}
        </div>
        <div className="rounded-xl border bg-card p-6">
          <div className="h-5 w-40 bg-gray-200 rounded animate-pulse mb-4" />
          {[...Array(3)].map((_, i) => (
            <div key={i} className="py-3 flex items-center justify-between border-b border-gray-100 last:border-0">
              <div>
                <div className="h-4 w-36 bg-gray-200 rounded animate-pulse" />
                <div className="h-3 w-48 bg-gray-100 rounded animate-pulse mt-1" />
              </div>
              <div className="h-5 w-24 bg-gray-100 rounded-full animate-pulse" />
            </div>
          ))}
        </div>
      </div>
    )
  }

  const [employeesRes, certsRes, companyRes] = await Promise.all([
    supabase
      .from('employees')
      .select('id', { count: 'exact' })
      .eq('company_id', profile.company_id)
      .eq('status', 'active'),
    supabase
      .from('certifications')
      .select('*, employee:employees(first_name, last_name), cert_type:cert_types(name)')
      .eq('company_id', profile.company_id),
    supabase
      .from('companies')
      .select('name, industry, plan_tier, trial_ends_at')
      .eq('id', profile.company_id)
      .single(),
  ])

  const certs = certsRes.data || []
  const totalEmployees = employeesRes.count || 0
  const totalCerts = certs.length

  const expiringSoon = certs.filter(c => getCertStatus(c.expiry_date) === 'expiring_soon').length
  const expired = certs.filter(c => getCertStatus(c.expiry_date) === 'expired').length

  const urgentCerts = certs
    .filter(c => getCertStatus(c.expiry_date) !== 'valid')
    .sort((a, b) => new Date(a.expiry_date).getTime() - new Date(b.expiry_date).getTime())
    .slice(0, 10)

  const firstName = profile.full_name?.split(' ')[0] || 'there'

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 animate-in fade-in slide-in-from-bottom-4 duration-500 fill-mode-both">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Welcome back, {firstName}</h1>
          <p className="text-gray-500">{companyRes.data?.name || 'Your compliance overview'}</p>
        </div>
        <div className="flex gap-3">
          <Link href="/employees">
            <Button variant="outline" size="sm">
              <Plus className="h-4 w-4 mr-1" /> Add Employee
            </Button>
          </Link>
          <Link href="/certifications">
            <Button size="sm">
              <Plus className="h-4 w-4 mr-1" /> Add Certification
            </Button>
          </Link>
        </div>
      </div>

      <StatsCards
        totalEmployees={totalEmployees}
        totalCerts={totalCerts}
        expiringSoon={expiringSoon}
        expired={expired}
      />

      <Card className="animate-in fade-in slide-in-from-bottom-4 duration-500 delay-300 fill-mode-both">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <AlertTriangle className="h-5 w-5 text-yellow-500" />
            Attention Required
          </CardTitle>
        </CardHeader>
        <CardContent>
          {urgentCerts.length === 0 ? (
            <div className="text-center py-8">
              <CheckCircle className="h-10 w-10 text-green-300 mx-auto mb-3" />
              <p className="text-lg font-medium text-green-600">All certifications are up to date!</p>
              <p className="text-sm mt-1 text-gray-500">No certifications are expiring within 90 days.</p>
            </div>
          ) : (
            <div className="divide-y">
              {urgentCerts.map((cert) => {
                const status = getCertStatus(cert.expiry_date)
                const employee = cert.employee as { first_name: string; last_name: string } | null
                const certType = cert.cert_type as { name: string } | null
                return (
                  <div key={cert.id} className="py-3 flex items-center justify-between hover:bg-gray-50 rounded-lg transition-colors px-2 -mx-2">
                    <div>
                      <p className="font-medium text-gray-900">
                        {certType?.name || cert.custom_name}
                      </p>
                      <p className="text-sm text-gray-500">
                        {employee ? `${employee.first_name} ${employee.last_name}` : 'Unknown'} &middot; Expires {format(new Date(cert.expiry_date), 'MMM d, yyyy')}
                      </p>
                    </div>
                    <CertStatusBadge status={status} expiryDate={cert.expiry_date} />
                  </div>
                )
              })}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}

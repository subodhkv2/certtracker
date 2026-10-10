import { createClient } from '@/lib/supabase/server'
import { StatsCards } from '@/components/dashboard/stats-cards'
import { CertStatusBadge } from '@/components/dashboard/cert-status-badge'
import { getCertStatus } from '@/types'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Plus, AlertTriangle, CheckCircle, ChevronRight } from 'lucide-react'
import Link from 'next/link'
import { format } from 'date-fns'
import { fetchAllRows } from '@/lib/supabase/fetch-all'
import { OnboardingChecklist } from '@/components/dashboard/onboarding-checklist'

export const dynamic = 'force-dynamic'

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
            <div className="h-8 w-56 bg-gray-200/60 dark:bg-slate-700/60 rounded-xl animate-pulse" />
            <div className="h-4 w-36 bg-gray-100/80 dark:bg-slate-800/80 rounded-lg animate-pulse mt-3" />
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="rounded-xl border bg-white/60 dark:bg-slate-900/60 backdrop-blur-sm p-5">
              <div className="flex items-center justify-between">
                <div>
                  <div className="h-3 w-24 bg-gray-200/60 dark:bg-slate-700/60 rounded animate-pulse" />
                  <div className="h-8 w-16 bg-gray-200/60 dark:bg-slate-700/60 rounded animate-pulse mt-2" />
                </div>
                <div className="h-12 w-12 bg-gray-100/80 dark:bg-slate-800/80 rounded-xl animate-pulse" />
              </div>
            </div>
          ))}
        </div>
        <div className="rounded-xl border bg-white/60 dark:bg-slate-900/60 backdrop-blur-sm p-6">
          <div className="h-5 w-40 bg-gray-200/60 dark:bg-slate-700/60 rounded animate-pulse mb-4" />
          {[...Array(3)].map((_, i) => (
            <div key={i} className="py-3 flex items-center justify-between border-b border-gray-100 dark:border-white/10 last:border-0">
              <div className="flex items-center gap-3">
                <div className="h-8 w-8 rounded-full bg-gray-200/60 dark:bg-slate-700/60 animate-pulse" />
                <div>
                  <div className="h-4 w-36 bg-gray-200/60 dark:bg-slate-700/60 rounded animate-pulse" />
                  <div className="h-3 w-48 bg-gray-100/80 dark:bg-slate-800/80 rounded animate-pulse mt-1" />
                </div>
              </div>
              <div className="h-5 w-24 bg-gray-100/80 dark:bg-slate-800/80 rounded-full animate-pulse" />
            </div>
          ))}
        </div>
      </div>
    )
  }

  const [employeesRes, certsRes, coursesRes, companyRes] = await Promise.all([
    supabase
      .from('employees')
      .select('id', { count: 'exact' })
      .eq('company_id', profile.company_id)
      .eq('status', 'active'),
    fetchAllRows((from, to) => supabase
      .from('certifications')
      .select('*, employee:employees(first_name, last_name, job_title), cert_type:cert_types(name)')
      .eq('company_id', profile.company_id)
      .range(from, to)),
    supabase
      .from('training_courses')
      .select('id', { count: 'exact', head: true })
      .eq('company_id', profile.company_id)
      .eq('status', 'active'),
    supabase
      .from('companies')
      .select('industry')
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
  const isTrucking = companyRes.data?.industry === 'trucking'

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 animate-in fade-in slide-in-from-bottom-4 duration-500 fill-mode-both">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white tracking-tight">
            Welcome back, <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">{firstName}</span>
          </h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1">{format(new Date(), 'EEEE, MMMM d, yyyy')}</p>
        </div>
        <div className="flex gap-3">
          <Link href="/employees">
            <Button variant="outline" size="sm" className="shadow-sm hover:shadow-md transition-shadow duration-200">
              <Plus className="h-4 w-4 mr-1" /> {isTrucking ? 'Add Driver' : 'Add Employee'}
            </Button>
          </Link>
          <Link href="/certifications">
            <Button size="sm" className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 shadow-md shadow-blue-500/20 hover:shadow-lg hover:shadow-blue-500/30 transition-all duration-200">
              <Plus className="h-4 w-4 mr-1" /> {isTrucking ? 'Add Driver Credential' : 'Add Certification'}
            </Button>
          </Link>
        </div>
      </div>

      {/* Stats */}
      <StatsCards
        totalEmployees={totalEmployees}
        totalCerts={totalCerts}
        expiringSoon={expiringSoon}
        expired={expired}
      />

      <OnboardingChecklist employees={totalEmployees} certifications={totalCerts} courses={coursesRes.count || 0} industry={companyRes.data?.industry} />

      {/* Attention Required */}
      <Card className="relative overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-500 delay-300 fill-mode-both bg-white/60 dark:bg-slate-900/60 backdrop-blur-sm">
        {/* Gradient top border */}
        <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-yellow-400 via-amber-500 to-orange-400" />
        <CardHeader className="pb-2">
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2 text-base">
              <div className="p-1.5 bg-yellow-50 dark:bg-yellow-500/10 rounded-lg">
                <AlertTriangle className="h-4.5 w-4.5 text-yellow-500" />
              </div>
              Attention Required
            </CardTitle>
            <Link href="/certifications" className="text-sm text-blue-600 font-semibold flex items-center gap-0.5 hover:text-blue-700 transition-colors duration-200 group/viewall">
              View all <ChevronRight className="h-4 w-4 transition-transform duration-200 group-hover/viewall:translate-x-0.5" />
            </Link>
          </div>
        </CardHeader>
        <CardContent>
          {urgentCerts.length === 0 ? (
            <div className="text-center py-10">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-500/10 dark:to-emerald-500/10 mb-4">
                <CheckCircle className="h-8 w-8 text-green-500" />
              </div>
              <p className="text-lg font-semibold text-green-600">All certifications are up to date!</p>
              <p className="text-sm mt-1.5 text-gray-500 dark:text-gray-400 max-w-sm mx-auto">
                No certifications are expiring within 90 days. Great job keeping everything current.
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto -mx-4">
              <table className="w-full min-w-[500px]">
                <thead>
                  <tr className="text-left text-xs text-gray-400 dark:text-gray-500 uppercase tracking-wider border-b border-gray-100 dark:border-white/10">
                    <th className="pb-3 pl-4 font-medium">Employee</th>
                    <th className="pb-3 font-medium hidden sm:table-cell">Certification</th>
                    <th className="pb-3 font-medium">Status</th>
                    <th className="pb-3 pr-4 font-medium text-right hidden sm:table-cell">Expiry</th>
                  </tr>
                </thead>
                <tbody>
                  {urgentCerts.map((cert, index) => {
                    const status = getCertStatus(cert.expiry_date)
                    const employee = cert.employee as { first_name: string; last_name: string; job_title?: string } | null
                    const certType = cert.cert_type as { name: string } | null
                    const initials = employee ? `${(employee.first_name || '?')[0]}${(employee.last_name || '?')[0]}` : '??'
                    return (
                      <tr
                        key={cert.id}
                        className={`border-b border-gray-50 dark:border-white/5 last:border-0 hover:bg-blue-50/30 dark:hover:bg-blue-500/10 transition-colors duration-150 ${
                          index % 2 === 1 ? 'bg-slate-50/40 dark:bg-slate-800/40' : ''
                        }`}
                      >
                        <td className="py-3.5 pr-4 pl-4">
                          <div className="flex items-center gap-3">
                            <div className="h-8 w-8 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white text-xs font-bold shrink-0 shadow-sm">
                              {initials}
                            </div>
                            <div>
                              <p className="font-medium text-gray-900 dark:text-white text-sm">
                                {employee ? `${employee.first_name} ${employee.last_name}` : 'Unknown'}
                              </p>
                              {employee?.job_title && (
                                <p className="text-xs text-gray-400 dark:text-gray-500">{employee.job_title}</p>
                              )}
                              <p className="text-xs text-gray-500 dark:text-gray-400 sm:hidden">
                                {certType?.name || cert.custom_name}
                              </p>
                            </div>
                          </div>
                        </td>
                        <td className="py-3.5 pr-4 text-sm text-gray-600 dark:text-gray-300 hidden sm:table-cell">
                          {certType?.name || cert.custom_name}
                        </td>
                        <td className="py-3.5 pr-4">
                          <CertStatusBadge status={status} expiryDate={cert.expiry_date} />
                        </td>
                        <td className="py-3.5 pr-4 text-sm text-gray-500 dark:text-gray-400 text-right hidden sm:table-cell font-medium">
                          {format(new Date(cert.expiry_date), 'MMM yyyy')}
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}

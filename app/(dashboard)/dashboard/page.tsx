import { createClient } from '@/lib/supabase/server'
import { StatsCards } from '@/components/dashboard/stats-cards'
import { CertStatusBadge } from '@/components/dashboard/cert-status-badge'
import { getCertStatus } from '@/types'
import {
  PageHeader,
  DashCard,
  CardTitle,
  EmptyState,
  DashLinkButton,
  statTints,
  tableHeadCell,
  tableCell,
  tableRow,
} from '@/components/dashboard/ui'
import { Plus, AlertTriangle, CheckCircle, ChevronRight, Mail } from 'lucide-react'
import Link from 'next/link'
import { format } from 'date-fns'
import { fetchAllRows } from '@/lib/supabase/fetch-all'
import { OnboardingChecklist } from '@/components/dashboard/onboarding-checklist'
import { IMPORT_REQUEST_MAILTO } from '@/lib/import-request'

export const dynamic = 'force-dynamic'

export default async function DashboardPage() {
  const supabase = await createClient()

  const { data: profile } = await supabase
    .from('profiles')
    .select('company_id, full_name')
    .single()

  // Loading skeleton — the pulse on the skeleton blocks is the only motion
  // here; the wrapper itself has no entrance animation.
  if (!profile) {
    return (
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="h-8 w-56 bg-slate-200/60 dark:bg-slate-700/60 rounded-xl animate-pulse" />
            <div className="h-4 w-36 bg-slate-100/80 dark:bg-slate-800/80 rounded-lg animate-pulse mt-3" />
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="rounded-2xl border border-slate-200/70 bg-white/60 dark:bg-slate-900/60 shadow-sm p-5">
              <div className="flex items-center justify-between">
                <div>
                  <div className="h-3 w-24 bg-slate-200/60 dark:bg-slate-700/60 rounded animate-pulse" />
                  <div className="h-8 w-16 bg-slate-200/60 dark:bg-slate-700/60 rounded animate-pulse mt-2" />
                </div>
                <div className="h-10 w-10 bg-slate-100/80 dark:bg-slate-800/80 rounded-xl animate-pulse" />
              </div>
            </div>
          ))}
        </div>
        <div className="rounded-2xl border border-slate-200/70 bg-white/60 dark:bg-slate-900/60 shadow-sm p-6">
          <div className="h-5 w-40 bg-slate-200/60 dark:bg-slate-700/60 rounded animate-pulse mb-4" />
          {[...Array(3)].map((_, i) => (
            <div key={i} className="py-3 flex items-center justify-between border-b border-slate-100 dark:border-white/10 last:border-0">
              <div className="flex items-center gap-3">
                <div className="h-8 w-8 rounded-full bg-slate-200/60 dark:bg-slate-700/60 animate-pulse" />
                <div>
                  <div className="h-4 w-36 bg-slate-200/60 dark:bg-slate-700/60 rounded animate-pulse" />
                  <div className="h-3 w-48 bg-slate-100/80 dark:bg-slate-800/80 rounded animate-pulse mt-1" />
                </div>
              </div>
              <div className="h-5 w-24 bg-slate-100/80 dark:bg-slate-800/80 rounded-full animate-pulse" />
            </div>
          ))}
        </div>
      </div>
    )
  }

  // Queries unchanged — same data as before the redesign.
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
      {/* Header — no entrance animation (Linear/Stripe): this page is
          opened many times a day, so motion is reserved for state
          changes (counters, the bell panel, the progress bar), not for
          re-announcing the page on every visit. */}
      <div>
        <PageHeader
          title={<>Welcome back, <span className="text-indigo-600 dark:text-indigo-400">{firstName}</span></>}
          description={format(new Date(), 'EEEE, MMMM d, yyyy')}
          actions={
            <>
              <Link
                href="/employees?add=1"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 shadow-sm transition-colors hover:border-slate-300 hover:bg-slate-50 dark:border-white/15 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-white/25 dark:hover:bg-white/5"
              >
                <Plus className="h-4 w-4" /> {isTrucking ? 'Add Driver' : 'Add Employee'}
              </Link>
              <DashLinkButton href="/certifications?add=1">
                <Plus className="h-4 w-4" /> {isTrucking ? 'Add Driver Credential' : 'Add Certification'}
              </DashLinkButton>
            </>
          }
        />
      </div>

      {/* Stats */}
      <StatsCards
        totalEmployees={totalEmployees}
        totalCerts={totalCerts}
        expiringSoon={expiringSoon}
        expired={expired}
      />

      <OnboardingChecklist employees={totalEmployees} certifications={totalCerts} courses={coursesRes.count || 0} industry={companyRes.data?.industry} />

      {/* Attention Required.
          Redesign: the empty state is no longer nested inside this card
          (EmptyState renders its own card), the table no longer sits in a
          second bordered wrapper inside the card, and expiry shows the day
          (a compliance deadline needs the day, not just month + year). */}
      {urgentCerts.length === 0 ? (
        totalCerts === 0 ? (
          // Item 7: with zero certifications the old emerald "All
          // certifications are up to date!" was false praise — there is
          // nothing to be up to date about. A neutral no-data state
          // instead; the success state below only shows once certs exist.
          // Import-first (multi-angle review, 10 Nov): the primary action
          // is the free 48-hour done-for-you import — email the spreadsheet
          // to the same address the trial drip uses (hello@, "reply to this
          // email"). Manual entry is demoted to a secondary text link.
          // Title stays neutral ("No certifications tracked yet").
          <EmptyState
            icon="shield-alert"
            tint={statTints.blue}
            title="No certifications tracked yet"
            copy="Send your spreadsheet and we'll import it free within 48 hours — no typing. Or add employees and certifications yourself to see expirations, renewals, and what needs attention here."
            action={
              <div className="flex flex-col items-center gap-3">
                <DashLinkButton href={IMPORT_REQUEST_MAILTO}>
                  <Mail className="h-4 w-4" /> Send your spreadsheet — we&apos;ll import it free within 48 hours
                </DashLinkButton>
                {totalEmployees === 0 ? (
                  <Link
                    href="/employees?add=1"
                    className="text-sm font-semibold text-slate-500 transition-colors hover:text-indigo-600 dark:text-slate-400 dark:hover:text-indigo-400"
                  >
                    Or add employees manually
                  </Link>
                ) : (
                  <Link
                    href="/certifications?add=1"
                    className="text-sm font-semibold text-slate-500 transition-colors hover:text-indigo-600 dark:text-slate-400 dark:hover:text-indigo-400"
                  >
                    Or add a certification manually
                  </Link>
                )}
              </div>
            }
          />
        ) : (
          <div>
            <EmptyState
              icon="check"
              tint={statTints.emerald}
              title="All certifications are up to date!"
              copy="No certifications are expiring within 90 days. Great job keeping everything current."
              action={
                <DashLinkButton href="/certifications">
                  View all certifications
                </DashLinkButton>
              }
            />
          </div>
        )
      ) : (
        <DashCard className="relative overflow-hidden border-t-4 border-t-amber-400">
          <div className="p-6">
            <CardTitle
              action={
                <Link href="/certifications" className="text-sm text-indigo-600 dark:text-indigo-400 font-semibold flex items-center gap-0.5 hover:text-indigo-700 dark:hover:text-indigo-300 transition-colors duration-200 group/viewall">
                  View all <ChevronRight className="h-4 w-4 transition-transform duration-200 group-hover/viewall:translate-x-0.5" />
                </Link>
              }
            >
              <span className="flex items-center gap-2">
                <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-amber-100 text-amber-600 dark:bg-amber-500/15 dark:text-amber-400">
                  <AlertTriangle className="h-4 w-4" />
                </span>
                Attention Required
                {/* Count pill (Stripe pattern): the number of items needing
                    action, beside the heading, so the page answers its one
                    question in the first glance. */}
                <span className="rounded-full bg-rose-100 px-2 py-0.5 text-xs font-bold tabular-nums text-rose-600 dark:bg-rose-500/15 dark:text-rose-300">
                  {urgentCerts.length}
                </span>
              </span>
            </CardTitle>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[500px]">
                <thead>
                  <tr className="border-b border-slate-100 dark:border-white/10">
                    <th scope="col" className={tableHeadCell}>Employee</th>
                    <th scope="col" className={`${tableHeadCell} hidden sm:table-cell`}>Certification</th>
                    <th scope="col" className={tableHeadCell}>Status</th>
                    <th scope="col" className={`${tableHeadCell} text-right hidden sm:table-cell`}>Expiry</th>
                  </tr>
                </thead>
                <tbody>
                  {urgentCerts.map((cert) => {
                    const status = getCertStatus(cert.expiry_date)
                    const employee = cert.employee as { first_name: string; last_name: string; job_title?: string } | null
                    const certType = cert.cert_type as { name: string } | null
                    const initials = employee ? `${(employee.first_name || '?')[0]}${(employee.last_name || '?')[0]}` : '??'
                    return (
                      <tr
                        key={cert.id}
                        // No zebra striping (Linear/Stripe): hairline row
                        // separators only, so the status badge is the only
                        // colour on the row and scans cleanly.
                        className={tableRow}
                      >
                        <td className={tableCell}>
                          <div className="flex items-center gap-3">
                            <div className="h-8 w-8 rounded-full bg-indigo-600 flex items-center justify-center text-white text-xs font-bold shrink-0 shadow-sm">
                              {initials}
                            </div>
                            <div>
                              <p className="font-medium text-slate-900 dark:text-white text-sm">
                                {employee ? `${employee.first_name} ${employee.last_name}` : 'Unknown'}
                              </p>
                              {employee?.job_title && (
                                <p className="text-xs text-slate-400 dark:text-slate-500">{employee.job_title}</p>
                              )}
                              <p className="text-xs text-slate-500 dark:text-slate-400 sm:hidden">
                                {certType?.name || cert.custom_name}
                              </p>
                            </div>
                          </div>
                        </td>
                        <td className={`${tableCell} hidden sm:table-cell`}>
                          {certType?.name || cert.custom_name}
                        </td>
                        <td className={tableCell}>
                          <CertStatusBadge status={status} expiryDate={cert.expiry_date} />
                        </td>
                        <td className={`${tableCell} text-right hidden sm:table-cell font-medium tabular-nums`}>
                          {format(new Date(cert.expiry_date), 'MMM d, yyyy')}
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </DashCard>
      )}
    </div>
  )
}

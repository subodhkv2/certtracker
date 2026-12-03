'use client'

import { useEffect, useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { getEffectivePlanTier } from '@/lib/owner'
import { DashCard, PageHeader, CardTitle, DashButton, DashGhostButton, DashLinkButton, labelClass, inputClass } from '@/components/dashboard/ui'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { FileText, Download, Loader2, Table2, Lock, ShieldCheck } from 'lucide-react'
import { toast } from 'sonner'
import { motion } from 'framer-motion'
import { fetchAllRows } from '@/lib/supabase/fetch-all'
import { cn } from '@/lib/utils'

// Display labels for the status filter values. Base UI's <Select.Value>
// renders the raw value by default ("all", "expired"), so the label is
// passed explicitly as children instead.
const statusLabels: Record<string, string> = {
  all: 'All Status',
  valid: 'Valid',
  expiring_soon: 'Expiring Soon',
  expired: 'Expired',
}

export default function ReportsPage() {
  const [pdfLoading, setPdfLoading] = useState(false)
  const [csvLoading, setCsvLoading] = useState(false)
  const [expiringLoading, setExpiringLoading] = useState(false)
  const [auditLoading, setAuditLoading] = useState(false)
  const [planTier, setPlanTier] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [fromDate, setFromDate] = useState('')
  const [toDate, setToDate] = useState('')
  const [locationFilter, setLocationFilter] = useState('')
  const [locations, setLocations] = useState<string[]>([])

  useEffect(() => {
    async function fetchPlan() {
      const supabase = createClient()
      const { data: { user } } = await supabase.auth.getUser()
      const { data: profile } = await supabase.from('profiles').select('company_id').eq('id', user?.id ?? '').single()
      if (!profile) return
      const { data: company } = await supabase
        .from('companies')
        .select('plan_tier')
        .eq('id', profile.company_id)
        .single()
      const tier = getEffectivePlanTier(company?.plan_tier || 'trial', user?.email)
      setPlanTier(tier)

      if (['business', 'enterprise', 'fleet'].includes(tier)) {
        const { data: emps } = await fetchAllRows((from, to) => supabase
          .from('employees')
          .select('location')
          .eq('company_id', profile.company_id)
          .not('location', 'is', null)
          .range(from, to))
        const locs = [...new Set((emps || []).map(e => e.location as string).filter(Boolean))].sort()
        setLocations(locs)
      }
    }
    fetchPlan()
  }, [])

  const isAdvanced = ['pro', 'business', 'enterprise', 'fleet'].includes(planTier)
  const isBusiness = ['business', 'enterprise', 'fleet'].includes(planTier)

  function buildQueryParams() {
    const params = new URLSearchParams()
    if (statusFilter !== 'all') params.set('status', statusFilter)
    if (fromDate) params.set('from', fromDate)
    if (toDate) params.set('to', toDate)
    if (locationFilter) params.set('location', locationFilter)
    const qs = params.toString()
    return qs ? `?${qs}` : ''
  }

  async function handleDownloadPdf() {
    setPdfLoading(true)
    try {
      const response = await fetch(`/api/reports/generate${buildQueryParams()}`)
      if (!response.ok) throw new Error('Failed to generate report')
      const blob = await response.blob()
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = `compliance-report-${new Date().toISOString().split('T')[0]}.pdf`
      a.click()
      URL.revokeObjectURL(url)
    } catch {
      toast.error('Failed to generate report. Please try again.')
    } finally {
      setPdfLoading(false)
    }
  }

  async function handleDownloadExpiring() {
    setExpiringLoading(true)
    try {
      const response = await fetch('/api/reports/generate?status=expiring_soon')
      if (!response.ok) throw new Error('Failed to generate report')
      const blob = await response.blob()
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = `expiring-certs-${new Date().toISOString().split('T')[0]}.pdf`
      a.click()
      URL.revokeObjectURL(url)
    } catch {
      toast.error('Failed to generate report. Please try again.')
    } finally {
      setExpiringLoading(false)
    }
  }

  async function handleDownloadAuditPackage() {
    setAuditLoading(true)
    try {
      const response = await fetch('/api/audit-package')
      if (!response.ok) throw new Error('Failed to generate audit package')
      const blob = await response.blob()
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = `audit-defense-package-${new Date().toISOString().split('T')[0]}.pdf`
      a.click()
      URL.revokeObjectURL(url)
      toast.success('Audit Defense Package downloaded')
    } catch {
      toast.error('Failed to generate audit package. Please try again.')
    } finally {
      setAuditLoading(false)
    }
  }

  async function handleDownloadCsv() {
    setCsvLoading(true)
    try {
      const response = await fetch(`/api/reports/csv${buildQueryParams()}`)
      if (!response.ok) throw new Error('Failed to export CSV')
      const blob = await response.blob()
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = `certifications-export-${new Date().toISOString().split('T')[0]}.csv`
      a.click()
      URL.revokeObjectURL(url)
    } catch {
      toast.error('Failed to export CSV. Please try again.')
    } finally {
      setCsvLoading(false)
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="space-y-6"
    >
      <PageHeader
        title={<span className="flex items-center gap-2"><span className="rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-600 p-1.5"><FileText className="h-5 w-5 text-white" /></span>Reports</span>}
        description="Generate compliance reports for audits and inspections"
      />

      {isAdvanced && (
        <DashCard className="p-5">
          <CardTitle>Report Filters</CardTitle>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div>
              <label className={labelClass}>Status</label>
              <Select value={statusFilter} onValueChange={(v) => setStatusFilter(v ?? 'all')}>
                <SelectTrigger className="rounded-2xl"><SelectValue>{statusLabels[statusFilter] ?? 'All Status'}</SelectValue></SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="valid">Valid</SelectItem>
                  <SelectItem value="expiring_soon">Expiring Soon</SelectItem>
                  <SelectItem value="expired">Expired</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <label htmlFor="report-from-date" className={labelClass}>Expiry From</label>
              <input id="report-from-date" type="date" value={fromDate} onChange={(e) => setFromDate(e.target.value)} className={inputClass} />
            </div>
            <div>
              <label htmlFor="report-to-date" className={labelClass}>Expiry To</label>
              <input id="report-to-date" type="date" value={toDate} onChange={(e) => setToDate(e.target.value)} className={inputClass} />
            </div>
            {isBusiness && locations.length > 0 && (
              <div>
                <label className={labelClass}>Location</label>
                <Select value={locationFilter} onValueChange={(v) => setLocationFilter(v === 'all' ? '' : (v ?? ''))}>
                  <SelectTrigger className="rounded-2xl"><SelectValue>{locationFilter || 'All Locations'}</SelectValue></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Locations</SelectItem>
                    {locations.map(loc => (
                      <SelectItem key={loc} value={loc}>{loc}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            )}
          </div>
        </DashCard>
      )}

      <div className="grid md:grid-cols-2 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.05 }}
          className="md:col-span-2"
        >
          <DashCard className={cn('relative overflow-hidden', !isAdvanced && 'opacity-60')}>
            <div className={cn('absolute top-0 left-0 right-0 h-1.5', isAdvanced ? 'bg-gradient-to-r from-emerald-400 to-teal-500' : 'bg-gradient-to-r from-slate-300 to-slate-400 dark:from-slate-600 dark:to-slate-500')} />
            {!isAdvanced && (
              <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-white/60 dark:to-slate-900/60 z-10 pointer-events-none" />
            )}
            <div className="p-6">
              <div className="mb-4 flex items-center gap-3">
                <div className={cn('p-2.5 rounded-2xl', isAdvanced ? 'bg-gradient-to-br from-emerald-100 to-teal-100 dark:from-emerald-500/15 dark:to-teal-500/15' : 'bg-slate-100 dark:bg-white/5')}>
                  <ShieldCheck className={cn('h-6 w-6', isAdvanced ? 'text-emerald-600 dark:text-emerald-400' : 'text-slate-400 dark:text-slate-500')} />
                </div>
                <div>
                  <h2 className="text-lg font-extrabold tracking-tight text-slate-900 dark:text-white">Audit Defense Package</h2>
                  <p className="text-sm text-slate-500 dark:text-slate-400">One-click evidence pack for auditors</p>
                </div>
              </div>
              <p className="text-sm text-slate-600 dark:text-slate-300 mb-5">
                Generates a complete audit-ready package in one click: cover sheet, executive compliance
                summary with your compliance rate, full certification register, action-required list,
                and training records — every page timestamped for audit-trail integrity.
                Hand it to FMCSA, OSHA, or client auditors with confidence.
              </p>
              {isAdvanced ? (
                <DashButton onClick={handleDownloadAuditPackage} disabled={auditLoading}>
                  {auditLoading ? (
                    <><Loader2 className="h-4 w-4 animate-spin" /> Building package...</>
                  ) : (
                    <><ShieldCheck className="h-4 w-4" /> Download Audit Package</>
                  )}
                </DashButton>
              ) : (
                <DashLinkButton href="/settings#billing">
                  <span className="bg-white/20 p-1 rounded-lg">
                    <Lock className="h-3 w-3 text-white" />
                  </span>
                  Upgrade to Pro
                </DashLinkButton>
              )}
            </div>
          </DashCard>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <DashCard className="relative overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-blue-500 to-indigo-500" />
            <div className="p-6">
              <div className="mb-4 flex items-center gap-3">
                <div className="bg-gradient-to-br from-blue-100 to-indigo-100 dark:from-blue-500/15 dark:to-indigo-500/15 p-2.5 rounded-2xl">
                  <FileText className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                </div>
                <div>
                  <h2 className="text-lg font-extrabold tracking-tight text-slate-900 dark:text-white">Full Compliance Report</h2>
                  <p className="text-sm text-slate-500 dark:text-slate-400">All employees and their certification status</p>
                </div>
              </div>
              <p className="text-sm text-slate-600 dark:text-slate-300 mb-5">
                Generates a professional PDF report showing every employee&apos;s certifications,
                their status (valid, expiring, expired), issue dates, and expiry dates.
                Suitable for FMCSA, OSHA, and health department auditors.
              </p>
              <div className="flex flex-wrap gap-2">
                <DashButton onClick={handleDownloadPdf} disabled={pdfLoading}>
                  {pdfLoading ? (
                    <><Loader2 className="h-4 w-4 animate-spin" /> Generating...</>
                  ) : (
                    <><Download className="h-4 w-4" /> Download PDF</>
                  )}
                </DashButton>
                {isAdvanced && (
                  <DashGhostButton onClick={handleDownloadCsv} className={cn(csvLoading && 'pointer-events-none opacity-60')}>
                    {csvLoading ? (
                      <><Loader2 className="h-4 w-4 animate-spin" /> Exporting...</>
                    ) : (
                      <><Table2 className="h-4 w-4" /> Export CSV</>
                    )}
                  </DashGhostButton>
                )}
              </div>
            </div>
          </DashCard>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.25 }}
        >
          <DashCard className={cn('relative overflow-hidden', !isAdvanced && 'opacity-60')}>
            <div className={cn('absolute top-0 left-0 right-0 h-1.5', isAdvanced ? 'bg-gradient-to-r from-amber-400 to-orange-500' : 'bg-gradient-to-r from-slate-300 to-slate-400 dark:from-slate-600 dark:to-slate-500')} />
            {!isAdvanced && (
              <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-white/60 dark:to-slate-900/60 z-10 pointer-events-none" />
            )}
            <div className="p-6">
              <div className="mb-4 flex items-center gap-3">
                <div className={cn('p-2.5 rounded-2xl', isAdvanced ? 'bg-gradient-to-br from-amber-100 to-orange-100 dark:from-amber-500/15 dark:to-orange-500/15' : 'bg-slate-100 dark:bg-white/5')}>
                  <FileText className={cn('h-6 w-6', isAdvanced ? 'text-amber-600 dark:text-amber-400' : 'text-slate-400 dark:text-slate-500')} />
                </div>
                <div>
                  <h2 className="text-lg font-extrabold tracking-tight text-slate-900 dark:text-white">Expiring Certifications Report</h2>
                  <p className="text-sm text-slate-500 dark:text-slate-400">Only certs expiring within 90 days</p>
                </div>
              </div>
              <p className="text-sm text-slate-600 dark:text-slate-300 mb-5">
                A focused report showing only the certifications that need attention.
                Useful for weekly compliance meetings and action planning.
              </p>
              {isAdvanced ? (
                <DashButton onClick={handleDownloadExpiring} disabled={expiringLoading}>
                  {expiringLoading ? (
                    <><Loader2 className="h-4 w-4 animate-spin" /> Generating...</>
                  ) : (
                    <><Download className="h-4 w-4" /> Download PDF</>
                  )}
                </DashButton>
              ) : (
                <DashLinkButton href="/settings#billing">
                  <span className="bg-white/20 p-1 rounded-lg">
                    <Lock className="h-3 w-3 text-white" />
                  </span>
                  Upgrade to Pro
                </DashLinkButton>
              )}
            </div>
          </DashCard>
        </motion.div>
      </div>
    </motion.div>
  )
}

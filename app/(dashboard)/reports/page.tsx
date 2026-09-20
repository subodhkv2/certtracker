'use client'

import { useEffect, useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { getEffectivePlanTier } from '@/lib/owner'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { FileText, Download, Loader2, Table2, Lock } from 'lucide-react'
import { toast } from 'sonner'
import { motion } from 'framer-motion'
import { fetchAllRows } from '@/lib/supabase/fetch-all'

export default function ReportsPage() {
  const [pdfLoading, setPdfLoading] = useState(false)
  const [csvLoading, setCsvLoading] = useState(false)
  const [expiringLoading, setExpiringLoading] = useState(false)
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
      const { data: profile } = await supabase.from('profiles').select('company_id').single()
      if (!profile) return
      const { data: company } = await supabase
        .from('companies')
        .select('plan_tier')
        .eq('id', profile.company_id)
        .single()
      const tier = getEffectivePlanTier(company?.plan_tier || 'trial', user?.email)
      setPlanTier(tier)

      if (['business', 'enterprise'].includes(tier)) {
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

  const isAdvanced = ['pro', 'business', 'enterprise'].includes(planTier)
  const isBusiness = ['business', 'enterprise'].includes(planTier)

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
      <div>
        <h1 className="text-2xl font-bold text-foreground flex items-center gap-2">
          <div className="bg-gradient-to-br from-blue-500 to-indigo-600 p-1.5 rounded-lg">
            <FileText className="h-5 w-5 text-white" />
          </div>
          Reports
        </h1>
        <p className="text-gray-500 dark:text-gray-400">Generate compliance reports for audits and inspections</p>
      </div>

      {isAdvanced && (
        <Card className="border-0 bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm shadow-elevated hover:shadow-elevated-lg transition-all duration-300">
          <CardHeader>
            <CardTitle className="text-base">Report Filters</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="space-y-1">
                <Label className="text-xs text-gray-500 dark:text-gray-400">Status</Label>
                <Select value={statusFilter} onValueChange={(v) => setStatusFilter(v ?? 'all')}>
                  <SelectTrigger className="focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all duration-200"><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Status</SelectItem>
                    <SelectItem value="valid">Valid</SelectItem>
                    <SelectItem value="expiring_soon">Expiring Soon</SelectItem>
                    <SelectItem value="expired">Expired</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-1">
                <Label htmlFor="report-from-date" className="text-xs text-gray-500 dark:text-gray-400">Expiry From</Label>
                <Input id="report-from-date" type="date" value={fromDate} onChange={(e) => setFromDate(e.target.value)} className="focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all duration-200" />
              </div>
              <div className="space-y-1">
                <Label htmlFor="report-to-date" className="text-xs text-gray-500 dark:text-gray-400">Expiry To</Label>
                <Input id="report-to-date" type="date" value={toDate} onChange={(e) => setToDate(e.target.value)} className="focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all duration-200" />
              </div>
              {isBusiness && locations.length > 0 && (
                <div className="space-y-1">
                  <Label className="text-xs text-gray-500 dark:text-gray-400">Location</Label>
                  <Select value={locationFilter} onValueChange={(v) => setLocationFilter(v === 'all' ? '' : (v ?? ''))}>
                    <SelectTrigger className="focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all duration-200"><SelectValue placeholder="All Locations" /></SelectTrigger>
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
          </CardContent>
        </Card>
      )}

      <div className="grid md:grid-cols-2 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <Card className="border-0 bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm shadow-elevated hover:shadow-elevated-lg transition-all duration-300 overflow-hidden relative">
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 to-indigo-500" />
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-500/10 dark:to-indigo-500/10 p-2.5 rounded-xl">
                  <FileText className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                </div>
                <div>
                  <CardTitle className="text-lg">Full Compliance Report</CardTitle>
                  <CardDescription>All employees and their certification status</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-600 dark:text-gray-300 mb-4">
                Generates a professional PDF report showing every employee&apos;s certifications,
                their status (valid, expiring, expired), issue dates, and expiry dates.
                Suitable for FMCSA, OSHA, and health department auditors.
              </p>
              <div className="flex flex-wrap gap-2">
                <Button
                  onClick={handleDownloadPdf}
                  disabled={pdfLoading}
                  className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 shadow-md hover:shadow-lg transition-all duration-300 group"
                >
                  {pdfLoading ? (
                    <><Loader2 className="h-4 w-4 mr-2 animate-spin" /> Generating...</>
                  ) : (
                    <><Download className="h-4 w-4 mr-2 group-hover:translate-y-0.5 transition-transform duration-200" /> Download PDF</>
                  )}
                </Button>
                {isAdvanced && (
                  <Button variant="outline" onClick={handleDownloadCsv} disabled={csvLoading} className="hover:bg-blue-50 dark:hover:bg-blue-500/10 hover:border-blue-300 transition-all duration-200 group">
                    {csvLoading ? (
                      <><Loader2 className="h-4 w-4 mr-2 animate-spin" /> Exporting...</>
                    ) : (
                      <><Table2 className="h-4 w-4 mr-2 group-hover:translate-y-0.5 transition-transform duration-200" /> Export CSV</>
                    )}
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.25 }}
        >
          <Card className={`border-0 bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm shadow-elevated hover:shadow-elevated-lg transition-all duration-300 overflow-hidden relative ${isAdvanced ? '' : 'opacity-60'}`}>
            <div className={`absolute top-0 left-0 right-0 h-1 ${isAdvanced ? 'bg-gradient-to-r from-amber-400 to-orange-500' : 'bg-gradient-to-r from-gray-300 to-gray-400 dark:from-gray-600 dark:to-gray-500'}`} />
            {!isAdvanced && (
              <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-white/60 dark:to-slate-900/60 z-10 pointer-events-none" />
            )}
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className={`${isAdvanced ? 'bg-gradient-to-br from-amber-50 to-orange-50 dark:from-amber-500/10 dark:to-orange-500/10' : 'bg-gray-50 dark:bg-slate-800/50'} p-2.5 rounded-xl`}>
                  <FileText className={`h-6 w-6 ${isAdvanced ? 'text-amber-600 dark:text-amber-400' : 'text-gray-400 dark:text-gray-500'}`} />
                </div>
                <div>
                  <CardTitle className="text-lg">Expiring Certifications Report</CardTitle>
                  <CardDescription>Only certs expiring within 90 days</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-600 dark:text-gray-300 mb-4">
                A focused report showing only the certifications that need attention.
                Useful for weekly compliance meetings and action planning.
              </p>
              {isAdvanced ? (
                <Button
                  onClick={handleDownloadExpiring}
                  disabled={expiringLoading}
                  className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 shadow-md hover:shadow-lg transition-all duration-300 group"
                >
                  {expiringLoading ? (
                    <><Loader2 className="h-4 w-4 mr-2 animate-spin" /> Generating...</>
                  ) : (
                    <><Download className="h-4 w-4 mr-2 group-hover:translate-y-0.5 transition-transform duration-200" /> Download PDF</>
                  )}
                </Button>
              ) : (
                <Button disabled variant="outline" className="gap-2">
                  <div className="bg-gray-200 dark:bg-slate-700 p-1 rounded">
                    <Lock className="h-3 w-3 text-gray-500 dark:text-gray-400" />
                  </div>
                  Pro Plan Required
                </Button>
              )}
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </motion.div>
  )
}

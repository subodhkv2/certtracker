'use client'

import { useEffect, useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { FileText, Download, Loader2, Table2, Lock } from 'lucide-react'
import { toast } from 'sonner'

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
      const { data: profile } = await supabase.from('profiles').select('company_id').single()
      if (!profile) return
      const { data: company } = await supabase
        .from('companies')
        .select('plan_tier')
        .eq('id', profile.company_id)
        .single()
      if (company) setPlanTier(company.plan_tier)

      if (['business', 'enterprise'].includes(company?.plan_tier || '')) {
        const { data: emps } = await supabase
          .from('employees')
          .select('location')
          .eq('company_id', profile.company_id)
          .not('location', 'is', null)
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
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500 fill-mode-both">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Reports</h1>
        <p className="text-gray-500">Generate compliance reports for audits and inspections</p>
      </div>

      {isAdvanced && (
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Report Filters</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="space-y-1">
                <Label className="text-xs text-gray-500">Status</Label>
                <Select value={statusFilter} onValueChange={(v) => setStatusFilter(v ?? 'all')}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Status</SelectItem>
                    <SelectItem value="valid">Valid</SelectItem>
                    <SelectItem value="expiring_soon">Expiring Soon</SelectItem>
                    <SelectItem value="expired">Expired</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-1">
                <Label className="text-xs text-gray-500">Expiry From</Label>
                <Input type="date" value={fromDate} onChange={(e) => setFromDate(e.target.value)} />
              </div>
              <div className="space-y-1">
                <Label className="text-xs text-gray-500">Expiry To</Label>
                <Input type="date" value={toDate} onChange={(e) => setToDate(e.target.value)} />
              </div>
              {isBusiness && locations.length > 0 && (
                <div className="space-y-1">
                  <Label className="text-xs text-gray-500">Location</Label>
                  <Select value={locationFilter} onValueChange={(v) => setLocationFilter(v === 'all' ? '' : (v ?? ''))}>
                    <SelectTrigger><SelectValue placeholder="All Locations" /></SelectTrigger>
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
        <Card className="hover:shadow-md transition-shadow duration-300 animate-in fade-in slide-in-from-bottom-4 duration-500 fill-mode-both">
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="bg-blue-50 p-2 rounded-lg">
                <FileText className="h-6 w-6 text-blue-600" />
              </div>
              <div>
                <CardTitle className="text-lg">Full Compliance Report</CardTitle>
                <CardDescription>All employees and their certification status</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-gray-600 mb-4">
              Generates a professional PDF report showing every employee&apos;s certifications,
              their status (valid, expiring, expired), issue dates, and expiry dates.
              Suitable for FMCSA, OSHA, and health department auditors.
            </p>
            <div className="flex flex-wrap gap-2">
              <Button onClick={handleDownloadPdf} disabled={pdfLoading}>
                {pdfLoading ? (
                  <><Loader2 className="h-4 w-4 mr-2 animate-spin" /> Generating...</>
                ) : (
                  <><Download className="h-4 w-4 mr-2" /> Download PDF</>
                )}
              </Button>
              {isAdvanced && (
                <Button variant="outline" onClick={handleDownloadCsv} disabled={csvLoading}>
                  {csvLoading ? (
                    <><Loader2 className="h-4 w-4 mr-2 animate-spin" /> Exporting...</>
                  ) : (
                    <><Table2 className="h-4 w-4 mr-2" /> Export CSV</>
                  )}
                </Button>
              )}
            </div>
          </CardContent>
        </Card>

        <Card className={`hover:shadow-md transition-shadow duration-300 animate-in fade-in slide-in-from-bottom-4 duration-500 delay-150 fill-mode-both ${isAdvanced ? '' : 'opacity-60'}`}>
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className={`${isAdvanced ? 'bg-yellow-50' : 'bg-gray-50'} p-2 rounded-lg`}>
                <FileText className={`h-6 w-6 ${isAdvanced ? 'text-yellow-600' : 'text-gray-400'}`} />
              </div>
              <div>
                <CardTitle className="text-lg">Expiring Certifications Report</CardTitle>
                <CardDescription>Only certs expiring within 90 days</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-gray-600 mb-4">
              A focused report showing only the certifications that need attention.
              Useful for weekly compliance meetings and action planning.
            </p>
            {isAdvanced ? (
              <Button onClick={handleDownloadExpiring} disabled={expiringLoading}>
                {expiringLoading ? (
                  <><Loader2 className="h-4 w-4 mr-2 animate-spin" /> Generating...</>
                ) : (
                  <><Download className="h-4 w-4 mr-2" /> Download PDF</>
                )}
              </Button>
            ) : (
              <Button disabled variant="outline">
                <Lock className="h-4 w-4 mr-2" /> Pro Plan Required
              </Button>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

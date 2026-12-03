'use client'

import { useEffect, useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { CertForm } from '@/components/certifications/cert-form'
import { CertStatusBadge } from '@/components/dashboard/cert-status-badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogTrigger } from '@/components/ui/dialog'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Plus, Search, Trash2, FileText, Pencil, AlertTriangle, Award, ScanLine } from 'lucide-react'
import { CertScanner, type ScanResult } from '@/components/certifications/cert-scanner'
import { getCertStatus, type Certification, type CertType, type Employee } from '@/types'
import { format } from 'date-fns'
import { motion } from 'framer-motion'
import { getEffectivePlanTier } from '@/lib/owner'
import { fetchAllRows } from '@/lib/supabase/fetch-all'
import { cn } from '@/lib/utils'
import { PageHeader, Badge, EmptyState, DashGhostButton, statTints, tableWrap, tableHeadCell, tableCell, tableRow, inputClass } from '@/components/dashboard/ui'

const dialogPanelClass =
  'rounded-[1.75rem] border border-slate-200/70 bg-white shadow-soft-lg dark:border-white/10 dark:bg-slate-900'
const shimmer =
  'bg-gradient-to-r from-slate-100 via-slate-200/70 to-slate-100 dark:from-slate-800 dark:via-slate-700/70 dark:to-slate-800 animate-[shimmer_2s_infinite] bg-[length:200%_100%]'

// Display labels for the status filter values. Base UI's <Select.Value>
// renders the raw value by default ("all", "expired"), so the label is
// passed explicitly as children instead.
const statusLabels: Record<string, string> = {
  all: 'All Status',
  valid: 'Valid',
  expiring_soon: 'Expiring Soon',
  expired: 'Expired',
}
const statusValues = ['all', 'valid', 'expiring_soon', 'expired']

export default function CertificationsPage() {
  const [certs, setCerts] = useState<(Certification & { employee: Employee | null; cert_type: CertType | null })[]>([])
  const [companyId, setCompanyId] = useState('')
  const [open, setOpen] = useState(false)
  const [editingCert, setEditingCert] = useState<(Certification & { employee: Employee | null; cert_type: CertType | null }) | null>(null)
  const [deletingCertId, setDeletingCertId] = useState<string | null>(null)
  const [deleting, setDeleting] = useState(false)
  const [docError, setDocError] = useState<string | null>(null)
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [loading, setLoading] = useState(true)
  const [page, setPage] = useState(1)
  const [canManage, setCanManage] = useState(false)
  const [scanOpen, setScanOpen] = useState(false)
  const [scanResult, setScanResult] = useState<ScanResult | null>(null)
  // Round-3 defect 2: the Compliance Packs "Add now" banner links here
  // with ?add=1&certType=<id> so the add form opens with the first
  // missing required certification pre-selected. Read + consumed in the
  // deep-link effect below; cleared when the form closes.
  const [initialCertTypeId, setInitialCertTypeId] = useState<string | null>(null)
  const PAGE_SIZE = 25

  async function fetchData() {
    const supabase = createClient()
    const { data: { user } } = await supabase.auth.getUser()
    const { data: profile } = await supabase
      .from('profiles')
      .select('company_id, role')
      .eq('id', user?.id ?? '')
      .single()

    if (profile) {
      setCompanyId(profile.company_id)
      const { data: company } = await supabase
        .from('companies')
        .select('plan_tier, trial_ends_at')
        .eq('id', profile.company_id)
        .single()
      if (company) {
        const effectiveTier = getEffectivePlanTier(company.plan_tier, user?.email)
        const trialExpired = effectiveTier === 'trial' && new Date(company.trial_ends_at) < new Date()
        setCanManage(profile.role === 'admin' && !trialExpired)
      }
      const { data } = await fetchAllRows((from, to) => supabase
        .from('certifications')
        .select('*, employee:employees(*), cert_type:cert_types(*)')
        .eq('company_id', profile.company_id)
        .order('expiry_date', { ascending: true })
        .range(from, to))

      setCerts(data || [])
    }
    setLoading(false)
  }

  useEffect(() => {
    const timer = window.setTimeout(() => { void fetchData().catch(console.error) }, 0)
    return () => window.clearTimeout(timer)
  }, [])

  // Deep links (items 8 + 9): the dashboard stat cards link here with
  // ?status=…, and the dashboard "Add Driver Credential" button links
  // with ?add=1. Read from the URL directly (no useSearchParams, so no
  // Suspense boundary is needed). The ?status= param is left in the URL
  // on purpose — the filtered view stays shareable and survives a
  // refresh. The ?add=1 param is consumed once the form opens, so a
  // refresh does not reopen it. The ?add=1 open waits for canManage —
  // a viewer never gets the form.
  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    const status = params.get('status')
    if (status && statusValues.includes(status)) {
      setStatusFilter(status)
      setPage(1)
    }
    if (params.get('add') === '1' && canManage && companyId) {
      // Round-3 defect 2: ?certType= pre-selects a certification in the
      // form (from the Compliance Packs "Add now" banner). Consumed with
      // ?add=1 so a refresh does not reopen the form with a stale type.
      setInitialCertTypeId(params.get('certType') || null)
      setOpen(true)
      params.delete('add')
      params.delete('certType')
      const qs = params.toString()
      window.history.replaceState(null, '', qs ? `${window.location.pathname}?${qs}` : window.location.pathname)
    }
  }, [canManage, companyId])

  async function handleDelete() {
    if (!deletingCertId || !companyId) return
    setDeleting(true)
    const supabase = createClient()
    const cert = certs.find(item => item.id === deletingCertId)
    const { error } = await supabase.from('certifications').delete().eq('id', deletingCertId).eq('company_id', companyId)
    setDeleting(false)
    if (error) {
      setDocError(error.message)
      return
    }
    if (cert?.document_url) {
      const path = cert.document_url.includes('/object/public/cert-documents/')
        ? cert.document_url.split('/object/public/cert-documents/')[1]
        : cert.document_url
      const { error: cleanupError } = await supabase.storage.from('cert-documents').remove([path])
      if (cleanupError) console.error('Failed to remove certification document:', cleanupError)
    }
    setDeletingCertId(null)
    await fetchData()
  }

  const filtered = certs.filter((cert) => {
    const name = cert.cert_type?.name || cert.custom_name || ''
    const empName = cert.employee ? `${cert.employee.first_name} ${cert.employee.last_name}` : ''
    const matchesSearch = name.toLowerCase().includes(search.toLowerCase()) ||
      empName.toLowerCase().includes(search.toLowerCase())
    const status = getCertStatus(cert.expiry_date)
    const matchesStatus = statusFilter === 'all' || status === statusFilter
    return matchesSearch && matchesStatus
  })

  const totalPages = Math.ceil(filtered.length / PAGE_SIZE)
  const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)

  if (loading) return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className={`h-7 w-44 rounded-2xl ${shimmer}`} />
          <div className={`h-4 w-28 rounded-lg mt-2 ${shimmer}`} />
        </div>
        <div className={`h-10 w-40 rounded-full ${shimmer}`} />
      </div>
      <div className="flex gap-4">
        <div className={`h-11 flex-1 rounded-2xl ${shimmer}`} />
        <div className={`h-11 w-40 rounded-2xl ${shimmer}`} />
      </div>
      <div className="overflow-hidden rounded-3xl border border-slate-200/70 bg-white shadow-soft dark:border-white/10 dark:bg-slate-900">
        {[...Array(5)].map((_, i) => (
          <div key={i} className="flex items-center gap-4 px-5 py-4 border-b border-slate-100 dark:border-white/10 last:border-0">
            <div className="flex-1">
              <div className={`h-4 w-36 rounded ${shimmer}`} />
              <div className={`h-3 w-24 rounded mt-1.5 ${shimmer}`} />
            </div>
            <div className={`h-6 w-24 rounded-full ${shimmer}`} />
          </div>
        ))}
      </div>
    </div>
  )

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="space-y-6"
    >
      <PageHeader
        title={
          <span className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500 via-indigo-500 to-violet-500 shadow-glow-blue">
              <Award className="h-5 w-5 text-white" />
            </span>
            Certifications
            <Badge color="blue">{certs.length}</Badge>
          </span>
        }
        description="Track and manage all certifications"
        actions={
          <div className="flex items-center gap-2">
            <Dialog open={scanOpen} onOpenChange={(v) => { if (canManage) setScanOpen(v) }}>
              <DialogTrigger
                disabled={!canManage}
                className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-blue-600/30 bg-blue-50 px-5 py-2.5 text-sm font-bold text-blue-700 shadow-soft transition-all hover:-translate-y-0.5 hover:border-blue-600/60 hover:bg-blue-100 disabled:opacity-60 disabled:hover:translate-y-0 dark:border-blue-400/30 dark:bg-blue-950/40 dark:text-blue-300 dark:hover:bg-blue-900/40"
              >
                <ScanLine className="h-4 w-4" /> Scan Certificate
              </DialogTrigger>
              <DialogContent className={`max-w-lg ${dialogPanelClass}`}>
                <CertScanner
                  onUseResult={(result) => {
                    setScanResult(result)
                    setScanOpen(false)
                    setEditingCert(null)
                    setOpen(true)
                  }}
                />
              </DialogContent>
            </Dialog>
          <Dialog open={open} onOpenChange={(nextOpen) => { if (canManage) setOpen(nextOpen) }}>
            <DialogTrigger
              disabled={!canManage}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 px-5 py-2.5 text-sm font-bold text-white shadow-glow-blue transition-all hover:-translate-y-0.5 disabled:opacity-60 disabled:hover:translate-y-0"
            >
              <Plus className="h-4 w-4" /> Add Certification
            </DialogTrigger>
            <DialogContent className={`max-w-lg ${dialogPanelClass}`}>
              <DialogHeader>
                <DialogTitle>Add New Certification</DialogTitle>
                <DialogDescription className="sr-only">Form to add a new certification</DialogDescription>
              </DialogHeader>
              <CertForm
                companyId={companyId}
                onClose={() => { setOpen(false); setScanResult(null); setInitialCertTypeId(null); fetchData() }}
                initialScan={scanResult}
                initialCertTypeId={initialCertTypeId}
              />
            </DialogContent>
          </Dialog>
          </div>
        }
      />

      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
          <Input
            placeholder="Search by cert name or employee..."
            value={search}
            onChange={(e) => { setSearch(e.target.value); setPage(1) }}
            aria-label="Search certifications"
            className={cn(inputClass, 'pl-11')}
          />
        </div>
        <Select value={statusFilter} onValueChange={(v) => { setStatusFilter(v ?? 'all'); setPage(1) }}>
          <SelectTrigger className="w-full sm:w-44 rounded-2xl border-slate-200 dark:border-white/15 dark:bg-slate-800">
            <SelectValue>{statusLabels[statusFilter] ?? 'All Status'}</SelectValue>
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Status</SelectItem>
            <SelectItem value="valid">
              <span className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-green-500" />
                Valid
              </span>
            </SelectItem>
            <SelectItem value="expiring_soon">
              <span className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-yellow-500" />
                Expiring Soon
              </span>
            </SelectItem>
            <SelectItem value="expired">
              <span className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-red-500" />
                Expired
              </span>
            </SelectItem>
          </SelectContent>
        </Select>
      </div>

      {docError && (
        <div className="flex items-center gap-3 rounded-2xl border border-red-200 bg-red-50 p-4 shadow-soft dark:border-red-500/25 dark:bg-red-500/10">
          <AlertTriangle className="h-5 w-5 text-red-500 shrink-0" />
          <p className="text-sm font-medium text-red-800 dark:text-red-300 flex-1">{docError}</p>
          <DashGhostButton onClick={() => setDocError(null)} className="h-8 shrink-0 px-3 text-xs text-red-600 dark:text-red-300">
            Dismiss
          </DashGhostButton>
        </div>
      )}

      {filtered.length === 0 ? (
        <EmptyState
          icon="award"
          tint={statTints.blue}
          title="No certifications found"
          copy={certs.length === 0
            ? 'Add your first certification to start tracking.'
            : 'Try clearing your search or status filter.'}
        />
      ) : (
        <div className={tableWrap}>
          <Table>
            <TableHeader>
              <TableRow className="border-b border-slate-200/70 dark:border-white/10 hover:bg-transparent">
                <TableHead className={tableHeadCell}>Certification</TableHead>
                <TableHead className={tableHeadCell}>Employee</TableHead>
                <TableHead className={cn(tableHeadCell, 'hidden md:table-cell')}>Issue Date</TableHead>
                <TableHead className={tableHeadCell}>Expiry Date</TableHead>
                <TableHead className={tableHeadCell}>Status</TableHead>
                <TableHead className={cn(tableHeadCell, 'hidden sm:table-cell')}>Document</TableHead>
                <TableHead className={cn(tableHeadCell, 'text-right')}>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {paginated.map((cert) => {
                const status = getCertStatus(cert.expiry_date)
                return (
                  <TableRow key={cert.id} className={tableRow}>
                    <TableCell className={cn(tableCell, 'font-semibold text-slate-900 dark:text-white')}>
                      {cert.cert_type?.name || cert.custom_name}
                    </TableCell>
                    <TableCell className={tableCell}>
                      {cert.employee
                        ? `${cert.employee.first_name} ${cert.employee.last_name}`
                        : '-'}
                    </TableCell>
                    <TableCell className={cn(tableCell, 'hidden md:table-cell')}>{cert.issue_date ? format(new Date(cert.issue_date), 'MMM d, yyyy') : '—'}</TableCell>
                    <TableCell className={tableCell}>{cert.expiry_date ? format(new Date(cert.expiry_date), 'MMM d, yyyy') : '—'}</TableCell>
                    <TableCell className={tableCell}>
                      <CertStatusBadge status={status} expiryDate={cert.expiry_date} />
                    </TableCell>
                    <TableCell className={cn(tableCell, 'hidden sm:table-cell')}>
                      {cert.document_url ? (
                        <Button
                          variant="ghost"
                          size="sm"
                          className="text-indigo-600 hover:text-indigo-800 hover:bg-indigo-500/10 dark:text-indigo-400 dark:hover:text-indigo-300 dark:hover:bg-indigo-500/10 cursor-pointer transition-all duration-200"
                          onClick={async () => {
                            setDocError(null)
                            const preview = window.open('', '_blank')
                            let path = cert.document_url!
                            const marker = '/object/public/cert-documents/'
                            if (path.includes(marker)) {
                              path = path.split(marker)[1]
                            }
                            const supabase = createClient()
                            const { data, error } = await supabase.storage
                              .from('cert-documents')
                              .createSignedUrl(path, 3600)
                            if (data?.signedUrl) {
                              if (preview) preview.location.href = data.signedUrl
                              else window.location.href = data.signedUrl
                            } else {
                              preview?.close()
                              console.error('Signed URL error:', error)
                              setDocError('Could not open document. Please try re-uploading.')
                            }
                          }}
                        >
                          <FileText className="h-4 w-4 mr-1" /> View
                        </Button>
                      ) : (
                        <span className="text-slate-400 dark:text-slate-500 text-sm">None</span>
                      )}
                    </TableCell>
                    <TableCell className={cn(tableCell, 'text-right')}>
                      <div className="flex justify-end gap-1">
                        {canManage && <Button
                          variant="ghost"
                          size="sm"
                          aria-label="Edit certification"
                          onClick={() => setEditingCert(cert)}
                          className="hover:bg-indigo-500/10 hover:text-indigo-700 dark:hover:text-indigo-400 transition-all duration-200"
                        >
                          <Pencil className="h-4 w-4" />
                        </Button>}
                        {canManage && <Button
                          variant="ghost"
                          size="sm"
                          aria-label="Delete certification"
                          onClick={() => setDeletingCertId(cert.id)}
                          className="text-rose-500 hover:text-rose-700 hover:bg-rose-500/10 dark:text-rose-400 dark:hover:text-rose-300 transition-all duration-200"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>}
                      </div>
                    </TableCell>
                  </TableRow>
                )
              })}
            </TableBody>
          </Table>
        </div>
      )}

      {totalPages > 1 && (
        <div className="flex items-center justify-between pt-2">
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Showing {(page - 1) * PAGE_SIZE + 1}–{Math.min(page * PAGE_SIZE, filtered.length)} of {filtered.length}
          </p>
          <div className="flex gap-2">
            <button
              disabled={page === 1}
              onClick={() => setPage(page - 1)}
              className="inline-flex h-9 items-center justify-center gap-2 rounded-full border border-slate-200 bg-white px-4 text-xs font-bold text-slate-700 shadow-soft transition-all hover:-translate-y-0.5 hover:border-slate-300 disabled:opacity-40 disabled:hover:translate-y-0 dark:border-white/15 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-white/25"
            >
              Previous
            </button>
            <button
              disabled={page === totalPages}
              onClick={() => setPage(page + 1)}
              className="inline-flex h-9 items-center justify-center gap-2 rounded-full border border-slate-200 bg-white px-4 text-xs font-bold text-slate-700 shadow-soft transition-all hover:-translate-y-0.5 hover:border-slate-300 disabled:opacity-40 disabled:hover:translate-y-0 dark:border-white/15 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-white/25"
            >
              Next
            </button>
          </div>
        </div>
      )}

      <Dialog open={!!editingCert} onOpenChange={(open) => { if (!open) setEditingCert(null) }}>
        <DialogContent className={`max-w-lg ${dialogPanelClass}`}>
          <DialogHeader>
            <DialogTitle>Edit Certification</DialogTitle>
          </DialogHeader>
          {editingCert && (
            <CertForm
              companyId={companyId}
              certification={editingCert}
              onClose={() => { setEditingCert(null); fetchData() }}
            />
          )}
        </DialogContent>
      </Dialog>

      <Dialog open={!!deletingCertId} onOpenChange={(open) => { if (!open) setDeletingCertId(null) }}>
        <DialogContent className={dialogPanelClass}>
          <DialogHeader>
            <DialogTitle>Delete Certification</DialogTitle>
            <DialogDescription className="text-slate-500 dark:text-slate-400">
              Are you sure you want to delete this certification? This action cannot be undone.
            </DialogDescription>
          </DialogHeader>
          <div className="flex gap-3 mt-4">
            <DashGhostButton onClick={() => setDeletingCertId(null)} className="flex-1">
              Cancel
            </DashGhostButton>
            <Button
              variant="destructive"
              onClick={handleDelete}
              disabled={deleting}
              className="flex-1 rounded-full font-bold"
            >
              {deleting ? 'Deleting...' : 'Delete'}
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </motion.div>
  )
}

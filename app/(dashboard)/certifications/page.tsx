'use client'

import { useEffect, useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { CertForm } from '@/components/certifications/cert-form'
import { CertStatusBadge } from '@/components/dashboard/cert-status-badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent } from '@/components/ui/card'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogTrigger } from '@/components/ui/dialog'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Plus, Search, Trash2, FileText, Pencil, AlertTriangle, Award } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { getCertStatus, type Certification, type CertType, type Employee } from '@/types'
import { format } from 'date-fns'
import { motion } from 'framer-motion'
import { getEffectivePlanTier } from '@/lib/owner'
import { fetchAllRows } from '@/lib/supabase/fetch-all'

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
  const PAGE_SIZE = 25

  async function fetchData() {
    const supabase = createClient()
    const { data: { user } } = await supabase.auth.getUser()
    const { data: profile } = await supabase
      .from('profiles')
      .select('company_id, role')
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
          <div className="h-7 w-40 bg-gradient-to-r from-gray-100 via-gray-200/70 to-gray-100 dark:from-slate-800 dark:via-slate-700/70 dark:to-slate-800 animate-[shimmer_2s_infinite] bg-[length:200%_100%] rounded-lg" />
          <div className="h-4 w-28 bg-gradient-to-r from-gray-100 via-gray-200/70 to-gray-100 dark:from-slate-800 dark:via-slate-700/70 dark:to-slate-800 animate-[shimmer_2s_infinite] bg-[length:200%_100%] rounded-lg mt-2" />
        </div>
        <div className="h-9 w-36 bg-gradient-to-r from-gray-100 via-gray-200/70 to-gray-100 dark:from-slate-800 dark:via-slate-700/70 dark:to-slate-800 animate-[shimmer_2s_infinite] bg-[length:200%_100%] rounded-lg" />
      </div>
      <div className="flex gap-4">
        <div className="h-10 flex-1 bg-gradient-to-r from-gray-100 via-gray-200/70 to-gray-100 dark:from-slate-800 dark:via-slate-700/70 dark:to-slate-800 animate-[shimmer_2s_infinite] bg-[length:200%_100%] rounded-lg" />
        <div className="h-10 w-40 bg-gradient-to-r from-gray-100 via-gray-200/70 to-gray-100 dark:from-slate-800 dark:via-slate-700/70 dark:to-slate-800 animate-[shimmer_2s_infinite] bg-[length:200%_100%] rounded-lg" />
      </div>
      <div className="border rounded-lg overflow-hidden bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm">
        {[...Array(5)].map((_, i) => (
          <div key={i} className="flex items-center gap-4 px-4 py-3 border-b border-gray-100 dark:border-white/10 last:border-0">
            <div className="flex-1">
              <div className="h-4 w-36 bg-gradient-to-r from-gray-100 via-gray-200/70 to-gray-100 dark:from-slate-800 dark:via-slate-700/70 dark:to-slate-800 animate-[shimmer_2s_infinite] bg-[length:200%_100%] rounded" />
              <div className="h-3 w-24 bg-gradient-to-r from-gray-100 via-gray-200/70 to-gray-100 dark:from-slate-800 dark:via-slate-700/70 dark:to-slate-800 animate-[shimmer_2s_infinite] bg-[length:200%_100%] rounded mt-1" />
            </div>
            <div className="h-5 w-24 bg-gradient-to-r from-gray-100 via-gray-200/70 to-gray-100 dark:from-slate-800 dark:via-slate-700/70 dark:to-slate-800 animate-[shimmer_2s_infinite] bg-[length:200%_100%] rounded-full" />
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
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-foreground flex items-center gap-2">
            <div className="bg-gradient-to-br from-blue-500 to-indigo-600 p-1.5 rounded-lg">
              <Award className="h-5 w-5 text-white" />
            </div>
            Certifications
            <Badge className="bg-gradient-to-r from-blue-500 to-indigo-500 text-white hover:from-blue-600 hover:to-indigo-600 text-sm font-semibold">{certs.length}</Badge>
          </h1>
          <p className="text-gray-500 dark:text-gray-400">Track and manage all certifications</p>
        </div>
        <Dialog open={open} onOpenChange={(nextOpen) => { if (canManage) setOpen(nextOpen) }}>
          <DialogTrigger
            disabled={!canManage}
            className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white shadow-md hover:shadow-lg h-9 px-4 py-2 transition-all duration-300"
          >
            <Plus className="h-4 w-4 mr-1" /> Add Certification
          </DialogTrigger>
          <DialogContent className="max-w-lg">
            <DialogHeader>
              <DialogTitle>Add New Certification</DialogTitle>
              <DialogDescription className="sr-only">Form to add a new certification</DialogDescription>
            </DialogHeader>
            <CertForm companyId={companyId} onClose={() => { setOpen(false); fetchData() }} />
          </DialogContent>
        </Dialog>
      </div>

      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400 dark:text-gray-500" />
          <Input
            placeholder="Search by cert name or employee..."
            value={search}
            onChange={(e) => { setSearch(e.target.value); setPage(1) }}
            aria-label="Search certifications"
            className="pl-9 focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all duration-200"
          />
        </div>
        <Select value={statusFilter} onValueChange={(v) => { setStatusFilter(v ?? 'all'); setPage(1) }}>
          <SelectTrigger className="w-full sm:w-40 focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all duration-200">
            <SelectValue />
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
        <div className="flex items-center gap-3 bg-red-50 dark:bg-red-500/10 border border-red-200 dark:border-white/10 rounded-lg p-4">
          <AlertTriangle className="h-5 w-5 text-red-500 shrink-0" />
          <p className="text-sm text-red-800 dark:text-red-400 flex-1">{docError}</p>
          <Button variant="ghost" size="sm" onClick={() => setDocError(null)} className="text-red-600 shrink-0">
            Dismiss
          </Button>
        </div>
      )}

      {filtered.length === 0 ? (
        <Card className="border-0 bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm shadow-elevated">
          <CardContent className="text-center py-16">
            <div className="bg-gradient-to-br from-gray-50 to-gray-100 dark:from-slate-800/50 dark:to-slate-800 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-4">
              <Award className="h-10 w-10 text-gray-300 dark:text-gray-600" />
            </div>
            <p className="text-lg font-medium text-gray-500 dark:text-gray-400">No certifications found</p>
            <p className="text-sm mt-1 text-gray-400 dark:text-gray-500">
              {certs.length === 0
                ? 'Add your first certification to start tracking.'
                : 'Try clearing your search or status filter.'}
            </p>
          </CardContent>
        </Card>
      ) : (
        <div className="border-0 rounded-lg overflow-x-auto bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm shadow-elevated">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Certification</TableHead>
                <TableHead>Employee</TableHead>
                <TableHead className="hidden md:table-cell">Issue Date</TableHead>
                <TableHead>Expiry Date</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="hidden sm:table-cell">Document</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {paginated.map((cert) => {
                const status = getCertStatus(cert.expiry_date)
                return (
                  <TableRow key={cert.id} className="hover:bg-blue-50/50 dark:hover:bg-blue-500/5 transition-colors duration-150">
                    <TableCell className="font-medium">
                      {cert.cert_type?.name || cert.custom_name}
                    </TableCell>
                    <TableCell>
                      {cert.employee
                        ? `${cert.employee.first_name} ${cert.employee.last_name}`
                        : '-'}
                    </TableCell>
                    <TableCell className="hidden md:table-cell">{cert.issue_date ? format(new Date(cert.issue_date), 'MMM d, yyyy') : '—'}</TableCell>
                    <TableCell>{cert.expiry_date ? format(new Date(cert.expiry_date), 'MMM d, yyyy') : '—'}</TableCell>
                    <TableCell>
                      <CertStatusBadge status={status} expiryDate={cert.expiry_date} />
                    </TableCell>
                    <TableCell className="hidden sm:table-cell">
                      {cert.document_url ? (
                        <Button
                          variant="ghost"
                          size="sm"
                          className="text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300 hover:bg-blue-50/80 dark:hover:bg-blue-500/10 backdrop-blur-sm cursor-pointer transition-all duration-200"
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
                        <span className="text-gray-400 dark:text-gray-500 text-sm">None</span>
                      )}
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-1">
                        {canManage && <Button
                          variant="ghost"
                          size="sm"
                          aria-label="Edit certification"
                          onClick={() => setEditingCert(cert)}
                          className="hover:bg-blue-50 dark:hover:bg-blue-500/10 hover:text-blue-700 dark:hover:text-blue-400 transition-all duration-200"
                        >
                          <Pencil className="h-4 w-4" />
                        </Button>}
                        {canManage && <Button
                          variant="ghost"
                          size="sm"
                          aria-label="Delete certification"
                          onClick={() => setDeletingCertId(cert.id)}
                          className="text-red-500 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-500/10 hover:shadow-[0_0_8px_rgba(239,68,68,0.2)] transition-all duration-200"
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
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Showing {(page - 1) * PAGE_SIZE + 1}–{Math.min(page * PAGE_SIZE, filtered.length)} of {filtered.length}
          </p>
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              disabled={page === 1}
              onClick={() => setPage(page - 1)}
              className="hover:bg-blue-50 dark:hover:bg-blue-500/10 hover:border-blue-300 transition-all duration-200 disabled:opacity-40"
            >
              Previous
            </Button>
            <Button
              variant="outline"
              size="sm"
              disabled={page === totalPages}
              onClick={() => setPage(page + 1)}
              className="hover:bg-blue-50 dark:hover:bg-blue-500/10 hover:border-blue-300 transition-all duration-200 disabled:opacity-40"
            >
              Next
            </Button>
          </div>
        </div>
      )}

      <Dialog open={!!editingCert} onOpenChange={(open) => { if (!open) setEditingCert(null) }}>
        <DialogContent className="max-w-lg">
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
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Delete Certification</DialogTitle>
            <DialogDescription>
              Are you sure you want to delete this certification? This action cannot be undone.
            </DialogDescription>
          </DialogHeader>
          <div className="flex gap-3 mt-4">
            <Button variant="outline" onClick={() => setDeletingCertId(null)} className="flex-1">
              Cancel
            </Button>
            <Button
              variant="destructive"
              onClick={handleDelete}
              disabled={deleting}
              className="flex-1"
            >
              {deleting ? 'Deleting...' : 'Delete'}
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </motion.div>
  )
}

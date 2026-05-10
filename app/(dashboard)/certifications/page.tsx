'use client'

import { useEffect, useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { CertForm } from '@/components/certifications/cert-form'
import { CertStatusBadge } from '@/components/dashboard/cert-status-badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent } from '@/components/ui/card'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Plus, Search, Trash2, FileText, Download } from 'lucide-react'
import { getCertStatus, type Certification, type CertType, type Employee } from '@/types'
import { format } from 'date-fns'

export default function CertificationsPage() {
  const [certs, setCerts] = useState<(Certification & { employee: Employee | null; cert_type: CertType | null })[]>([])
  const [companyId, setCompanyId] = useState('')
  const [open, setOpen] = useState(false)
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [loading, setLoading] = useState(true)
  const [page, setPage] = useState(1)
  const PAGE_SIZE = 25

  async function fetchData() {
    const supabase = createClient()
    const { data: profile } = await supabase
      .from('profiles')
      .select('company_id')
      .single()

    if (profile) {
      setCompanyId(profile.company_id)
      const { data } = await supabase
        .from('certifications')
        .select('*, employee:employees(*), cert_type:cert_types(*)')
        .eq('company_id', profile.company_id)
        .order('expiry_date', { ascending: true })

      setCerts(data || [])
    }
    setLoading(false)
  }

  useEffect(() => { fetchData() }, [])

  async function handleDelete(id: string) {
    if (!confirm('Are you sure you want to delete this certification?')) return
    const supabase = createClient()
    await supabase.from('certifications').delete().eq('id', id).eq('company_id', companyId)
    fetchData()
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

  useEffect(() => { setPage(1) }, [search, statusFilter])

  if (loading) return <div className="p-8 text-gray-500">Loading...</div>

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Certifications</h1>
          <p className="text-gray-500">{certs.length} total certifications</p>
        </div>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger
            className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium bg-primary text-primary-foreground shadow-xs hover:bg-primary/90 h-9 px-4 py-2"
          >
            <Plus className="h-4 w-4 mr-1" /> Add Certification
          </DialogTrigger>
          <DialogContent className="max-w-lg">
            <DialogHeader>
              <DialogTitle>Add New Certification</DialogTitle>
            </DialogHeader>
            <CertForm companyId={companyId} onClose={() => { setOpen(false); fetchData() }} />
          </DialogContent>
        </Dialog>
      </div>

      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
          <Input
            placeholder="Search by cert name or employee..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9"
          />
        </div>
        <Select value={statusFilter} onValueChange={(v) => setStatusFilter(v ?? 'all')}>
          <SelectTrigger className="w-full sm:w-40">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Status</SelectItem>
            <SelectItem value="valid">Valid</SelectItem>
            <SelectItem value="expiring_soon">Expiring Soon</SelectItem>
            <SelectItem value="expired">Expired</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {filtered.length === 0 ? (
        <Card>
          <CardContent className="text-center py-12 text-gray-500">
            <p className="text-lg font-medium">No certifications found</p>
            <p className="text-sm mt-1">Add your first certification to start tracking.</p>
          </CardContent>
        </Card>
      ) : (
        <div className="border rounded-lg overflow-x-auto">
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
                  <TableRow key={cert.id}>
                    <TableCell className="font-medium">
                      {cert.cert_type?.name || cert.custom_name}
                    </TableCell>
                    <TableCell>
                      {cert.employee
                        ? `${cert.employee.first_name} ${cert.employee.last_name}`
                        : '-'}
                    </TableCell>
                    <TableCell className="hidden md:table-cell">{format(new Date(cert.issue_date), 'MMM d, yyyy')}</TableCell>
                    <TableCell>{format(new Date(cert.expiry_date), 'MMM d, yyyy')}</TableCell>
                    <TableCell>
                      <CertStatusBadge status={status} expiryDate={cert.expiry_date} />
                    </TableCell>
                    <TableCell className="hidden sm:table-cell">
                      {cert.document_url ? (
                        <Button
                          variant="ghost"
                          size="sm"
                          className="text-blue-600 hover:text-blue-800 cursor-pointer"
                          onClick={async () => {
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
                              window.open(data.signedUrl, '_blank')
                            } else {
                              console.error('Signed URL error:', error)
                              alert('Could not open document. Please try re-uploading.')
                            }
                          }}
                        >
                          <FileText className="h-4 w-4 mr-1" /> View
                        </Button>
                      ) : (
                        <span className="text-gray-400 text-sm">None</span>
                      )}
                    </TableCell>
                    <TableCell className="text-right">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleDelete(cert.id)}
                        className="text-red-500 hover:text-red-700"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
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
          <p className="text-sm text-gray-500">
            Showing {(page - 1) * PAGE_SIZE + 1}–{Math.min(page * PAGE_SIZE, filtered.length)} of {filtered.length}
          </p>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" disabled={page === 1} onClick={() => setPage(page - 1)}>
              Previous
            </Button>
            <Button variant="outline" size="sm" disabled={page === totalPages} onClick={() => setPage(page + 1)}>
              Next
            </Button>
          </div>
        </div>
      )}
    </div>
  )
}

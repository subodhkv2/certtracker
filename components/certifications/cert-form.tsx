'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger } from '@/components/ui/select'
import { type Employee, type CertType, type Certification } from '@/types'
import { addMonths, format } from 'date-fns'

const MAX_DOCUMENT_SIZE = 10 * 1024 * 1024
const ALLOWED_DOCUMENT_TYPES = new Set(['application/pdf', 'image/jpeg', 'image/png'])

interface CertFormProps {
  companyId: string
  certification?: Certification
  onClose?: () => void
}

export function CertForm({ companyId, certification, onClose }: CertFormProps) {
  const [employees, setEmployees] = useState<Employee[]>([])
  const [certTypes, setCertTypes] = useState<CertType[]>([])
  const [employeeId, setEmployeeId] = useState(certification?.employee_id || '')
  const [certTypeId, setCertTypeId] = useState(certification?.cert_type_id || 'custom')
  const [customName, setCustomName] = useState(certification?.custom_name || '')
  const [issueDate, setIssueDate] = useState(certification?.issue_date || '')
  const [expiryDate, setExpiryDate] = useState(certification?.expiry_date || '')
  const [notes, setNotes] = useState(certification?.notes || '')
  const [file, setFile] = useState<File | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const router = useRouter()

  useEffect(() => {
    async function fetch() {
      const supabase = createClient()
      const [empRes, certTypeRes] = await Promise.all([
        supabase.from('employees').select('*').eq('company_id', companyId).eq('status', 'active').order('first_name'),
        supabase.from('cert_types').select('*').order('industry').order('name'),
      ])
      setEmployees(empRes.data || [])
      setCertTypes(certTypeRes.data || [])
    }
    fetch()
  }, [companyId])

  function handleCertTypeChange(value: string) {
    setCertTypeId(value)
    if (value !== 'custom' && issueDate) {
      const ct = certTypes.find(c => c.id === value)
      if (ct?.typical_validity_months) {
        const expiry = addMonths(new Date(issueDate), ct.typical_validity_months)
        setExpiryDate(format(expiry, 'yyyy-MM-dd'))
      }
    }
  }

  function handleIssueDateChange(value: string) {
    setIssueDate(value)
    if (certTypeId !== 'custom') {
      const ct = certTypes.find(c => c.id === certTypeId)
      if (ct?.typical_validity_months && value) {
        const expiry = addMonths(new Date(value), ct.typical_validity_months)
        setExpiryDate(format(expiry, 'yyyy-MM-dd'))
      }
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setError('')

    const supabase = createClient()
    let documentUrl = certification?.document_url || null
    let uploadedPath: string | null = null

    if (file) {
      if (!ALLOWED_DOCUMENT_TYPES.has(file.type)) {
        setError('Please upload a PDF, JPG, or PNG document.')
        setLoading(false)
        return
      }
      if (file.size > MAX_DOCUMENT_SIZE) {
        setError('Document must be 10 MB or smaller.')
        setLoading(false)
        return
      }

      const ext = file.name.split('.').pop()?.toLowerCase() || 'bin'
      const path = `${companyId}/${employeeId}/${Date.now()}.${ext}`
      const { error: uploadError } = await supabase.storage
        .from('cert-documents')
        .upload(path, file)

      if (uploadError) {
        setError('Failed to upload document: ' + uploadError.message)
        setLoading(false)
        return
      }

      documentUrl = path
      uploadedPath = path
    }

    const data = {
      employee_id: employeeId,
      company_id: companyId,
      cert_type_id: certTypeId === 'custom' ? null : certTypeId,
      custom_name: certTypeId === 'custom' ? customName : null,
      issue_date: issueDate,
      expiry_date: expiryDate,
      document_url: documentUrl,
      notes: notes || null,
    }

    if (certification) {
      const { error } = await supabase
        .from('certifications')
        .update(data)
        .eq('id', certification.id)
        .eq('company_id', companyId)
      if (error) {
        if (uploadedPath) await supabase.storage.from('cert-documents').remove([uploadedPath])
        setError(error.message)
        setLoading(false)
        return
      }
    } else {
      const { error } = await supabase
        .from('certifications')
        .insert(data)
      if (error) {
        if (uploadedPath) await supabase.storage.from('cert-documents').remove([uploadedPath])
        setError(error.message)
        setLoading(false)
        return
      }
    }

    if (uploadedPath && certification?.document_url && certification.document_url !== uploadedPath) {
      const oldPath = certification.document_url.includes('/object/public/cert-documents/')
        ? certification.document_url.split('/object/public/cert-documents/')[1]
        : certification.document_url
      const { error: cleanupError } = await supabase.storage.from('cert-documents').remove([oldPath])
      if (cleanupError) console.error('Failed to remove replaced document:', cleanupError)
    }

    router.refresh()
    onClose?.()
  }

  const selectedEmployee = employees.find(emp => emp.id === employeeId)
  const selectedCertType = certTypes.find(certType => certType.id === certTypeId)

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {error && (
        <div className="bg-red-50 dark:bg-red-950/50 border border-red-200 dark:border-red-800 text-red-700 dark:text-red-400 px-4 py-3 rounded text-sm">
          {error}
        </div>
      )}

      <div className="space-y-2">
        <Label>Employee *</Label>
        <Select value={employeeId} onValueChange={(v) => setEmployeeId(v ?? '')} required>
          <SelectTrigger>
            <span className="truncate">
              {selectedEmployee
                ? `${selectedEmployee.first_name} ${selectedEmployee.last_name}${selectedEmployee.job_title ? ` (${selectedEmployee.job_title})` : ''}`
                : 'Select employee'}
            </span>
          </SelectTrigger>
          <SelectContent>
            {employees.map((emp) => (
              <SelectItem key={emp.id} value={emp.id}>
                {emp.first_name} {emp.last_name} {emp.job_title ? `(${emp.job_title})` : ''}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label>Certification Type *</Label>
        <Select value={certTypeId} onValueChange={(v) => handleCertTypeChange(v ?? 'custom')}>
          <SelectTrigger>
            <span className="truncate">
              {certTypeId === 'custom'
                ? 'Custom (enter name below)'
                : selectedCertType
                  ? `[${selectedCertType.industry}] ${selectedCertType.name}`
                  : 'Select cert type'}
            </span>
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="custom">Custom (enter name below)</SelectItem>
            {certTypes.map((ct) => (
              <SelectItem key={ct.id} value={ct.id}>
                [{ct.industry}] {ct.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {certTypeId === 'custom' && (
        <div className="space-y-2">
          <Label>Certification Name *</Label>
          <Input
            value={customName}
            onChange={(e) => setCustomName(e.target.value)}
            placeholder="e.g. Welding Certification"
            required={certTypeId === 'custom'}
          />
        </div>
      )}

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label>Issue Date *</Label>
          <Input
            type="date"
            value={issueDate}
            onChange={(e) => handleIssueDateChange(e.target.value)}
            required
          />
        </div>
        <div className="space-y-2">
          <Label>Expiry Date *</Label>
          <Input
            type="date"
            value={expiryDate}
            onChange={(e) => setExpiryDate(e.target.value)}
            required
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label>Upload Document (PDF/Image)</Label>
        <Input
          type="file"
          accept=".pdf,.jpg,.jpeg,.png"
          onChange={(e) => {
            const nextFile = e.target.files?.[0] || null
            setFile(nextFile)
            if (nextFile && (!ALLOWED_DOCUMENT_TYPES.has(nextFile.type) || nextFile.size > MAX_DOCUMENT_SIZE)) {
              setError(!ALLOWED_DOCUMENT_TYPES.has(nextFile.type)
                ? 'Please upload a PDF, JPG, or PNG document.'
                : 'Document must be 10 MB or smaller.')
            } else {
              setError('')
            }
          }}
        />
        <p className="text-xs text-gray-500 dark:text-gray-400">PDF, JPG, or PNG. Maximum 10 MB.</p>
      </div>

      <div className="space-y-2">
        <Label>Notes</Label>
        <Textarea
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Optional notes..."
          rows={2}
        />
      </div>

      <div className="flex gap-3 pt-2">
        <Button type="submit" disabled={loading}>
          {loading ? 'Saving...' : certification ? 'Update Certification' : 'Add Certification'}
        </Button>
        {onClose && (
          <Button type="button" variant="outline" onClick={onClose}>Cancel</Button>
        )}
      </div>
    </form>
  )
}

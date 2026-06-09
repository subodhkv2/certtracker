'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { type Employee, type CertType, type Certification } from '@/types'
import { addMonths, format } from 'date-fns'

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

    if (file) {
      const ext = file.name.split('.').pop()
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
      if (error) { setError(error.message); setLoading(false); return }
    } else {
      const { error } = await supabase
        .from('certifications')
        .insert(data)
      if (error) { setError(error.message); setLoading(false); return }
    }

    router.refresh()
    onClose?.()
  }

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
            <SelectValue placeholder="Select employee">
              {(value: string) => {
                const emp = employees.find(e => e.id === value)
                return emp ? `${emp.first_name} ${emp.last_name}${emp.job_title ? ` (${emp.job_title})` : ''}` : 'Select employee'
              }}
            </SelectValue>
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
            <SelectValue placeholder="Select cert type">
              {(value: string) => {
                if (value === 'custom') return 'Custom (enter name below)'
                const ct = certTypes.find(c => c.id === value)
                return ct ? `[${ct.industry}] ${ct.name}` : 'Select cert type'
              }}
            </SelectValue>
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
          onChange={(e) => setFile(e.target.files?.[0] || null)}
        />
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

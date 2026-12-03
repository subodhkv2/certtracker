'use client'

import { useState, useEffect, useMemo } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { DashButton, DashGhostButton, inputClass, labelClass } from '@/components/dashboard/ui'
import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger } from '@/components/ui/select'
import { type Employee, type CertType, type Certification } from '@/types'
import { addMonths, format } from 'date-fns'

const MAX_DOCUMENT_SIZE = 10 * 1024 * 1024
const ALLOWED_DOCUMENT_TYPES = new Set(['application/pdf', 'image/jpeg', 'image/png'])

// Human-readable headings for the cert_types.industry slugs, in display
// order. "all" is the seed for cross-industry certifications.
const INDUSTRY_LABELS: Record<string, string> = {
  all: 'General',
  trucking: 'Trucking',
  construction: 'Construction',
  healthcare: 'Healthcare',
  food_service: 'Food Service',
  manufacturing: 'Manufacturing',
}
const INDUSTRY_ORDER = ['all', 'trucking', 'construction', 'healthcare', 'food_service', 'manufacturing']

interface CertFormProps {
  companyId: string
  certification?: Certification
  onClose?: () => void
  /** Pre-fill from an AI scan result */
  initialScan?: {
    certTypeId: string | null
    certTypeName: string | null
    issueDate: string | null
    expiryDate: string | null
  } | null
  /** Pre-select a certification type (Compliance Packs "Add now" banner:
      ?add=1&certType=<id>). Precedence after an edit / a scan result. */
  initialCertTypeId?: string | null
}

export function CertForm({ companyId, certification, onClose, initialScan, initialCertTypeId }: CertFormProps) {
  const [employees, setEmployees] = useState<Employee[]>([])
  const [certTypes, setCertTypes] = useState<CertType[]>([])
  const [employeeId, setEmployeeId] = useState(certification?.employee_id || '')
  const [certTypeId, setCertTypeId] = useState(
    certification?.cert_type_id || initialScan?.certTypeId || initialCertTypeId || 'custom'
  )
  const [customName, setCustomName] = useState(
    certification?.custom_name || (!initialScan?.certTypeId && initialScan?.certTypeName ? initialScan.certTypeName : '')
  )
  const [issueDate, setIssueDate] = useState(certification?.issue_date || initialScan?.issueDate || '')
  const [expiryDate, setExpiryDate] = useState(certification?.expiry_date || initialScan?.expiryDate || '')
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

  // Cert-type dropdown: the cert_types table seeds the same certification
  // under several industries (e.g. "Forklift Operator License" under both
  // Construction and Manufacturing, "First Aid/CPR" under Construction and
  // "all") and stores internal slugs ("trucking", "all") as industry. Show
  // human-readable names only, deduplicated by name, grouped under a
  // readable industry heading. Duplicates share the same validity period,
  // so keeping the first row per name changes nothing about the saved data.
  const certTypeGroups = useMemo(() => {
    const seen = new Set<string>()
    const groups = new Map<string, CertType[]>()
    for (const ct of certTypes) {
      if (seen.has(ct.name)) continue
      seen.add(ct.name)
      const list = groups.get(ct.industry) || []
      list.push(ct)
      groups.set(ct.industry, list)
    }
    return INDUSTRY_ORDER.filter((industry) => groups.has(industry)).map((industry) => ({
      industry,
      label: INDUSTRY_LABELS[industry] || industry,
      types: groups.get(industry) || [],
    }))
  }, [certTypes])

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {error && (
        <div className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-medium text-rose-700 dark:border-rose-500/25 dark:bg-rose-500/10 dark:text-rose-300">
          {error}
        </div>
      )}

      <div className="space-y-2">
        <Label className={labelClass}>Employee *</Label>
        <Select value={employeeId} onValueChange={(v) => setEmployeeId(v ?? '')} required>
          <SelectTrigger className="h-11 w-full rounded-2xl border border-slate-200 bg-white px-4 text-sm text-slate-900 shadow-soft outline-none transition focus:border-indigo-300 focus:ring-4 focus:ring-indigo-100 dark:border-white/15 dark:bg-slate-800 dark:text-white dark:focus:ring-indigo-500/20">
            <span className="truncate">
              {selectedEmployee
                ? `${selectedEmployee.first_name} ${selectedEmployee.last_name}${selectedEmployee.job_title ? ` (${selectedEmployee.job_title})` : ''}`
                : 'Select employee'}
            </span>
          </SelectTrigger>
          <SelectContent className="rounded-2xl border border-slate-200/70 bg-white p-1.5 shadow-soft-lg dark:border-white/10 dark:bg-slate-900">
            {employees.map((emp) => (
              <SelectItem key={emp.id} value={emp.id}>
                {emp.first_name} {emp.last_name} {emp.job_title ? `(${emp.job_title})` : ''}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label className={labelClass}>Certification Type *</Label>
        <Select value={certTypeId} onValueChange={(v) => handleCertTypeChange(v ?? 'custom')}>
          <SelectTrigger className="h-11 w-full rounded-2xl border border-slate-200 bg-white px-4 text-sm text-slate-900 shadow-soft outline-none transition focus:border-indigo-300 focus:ring-4 focus:ring-indigo-100 dark:border-white/15 dark:bg-slate-800 dark:text-white dark:focus:ring-indigo-500/20">
            <span className="truncate">
              {certTypeId === 'custom'
                ? 'Custom (enter name below)'
                : selectedCertType
                  ? selectedCertType.name
                  : 'Select cert type'}
            </span>
          </SelectTrigger>
          <SelectContent className="rounded-2xl border border-slate-200/70 bg-white p-1.5 shadow-soft-lg dark:border-white/10 dark:bg-slate-900">
            <SelectItem value="custom">Custom (enter name below)</SelectItem>
            {certTypeGroups.map((group) => (
              <SelectGroup key={group.industry}>
                <SelectLabel>{group.label}</SelectLabel>
                {group.types.map((ct) => (
                  <SelectItem key={ct.id} value={ct.id}>
                    {ct.name}
                  </SelectItem>
                ))}
              </SelectGroup>
            ))}
          </SelectContent>
        </Select>
      </div>

      {certTypeId === 'custom' && (
        <div className="space-y-2">
          <Label className={labelClass}>Certification Name *</Label>
          <Input
          className={inputClass}
            value={customName}
            onChange={(e) => setCustomName(e.target.value)}
            placeholder="e.g. Welding Certification"
            required={certTypeId === 'custom'}
          />
        </div>
      )}

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label className={labelClass}>Issue Date *</Label>
          <Input
          className={inputClass}
            type="date"
            value={issueDate}
            onChange={(e) => handleIssueDateChange(e.target.value)}
            required
          />
        </div>
        <div className="space-y-2">
          <Label className={labelClass}>Expiry Date *</Label>
          <Input
          className={inputClass}
            type="date"
            value={expiryDate}
            onChange={(e) => setExpiryDate(e.target.value)}
            required
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label className={labelClass}>Upload Document (PDF/Image)</Label>
        <Input
          className={`${inputClass} file:mr-3 file:rounded-full file:border-0 file:bg-slate-100 file:px-3 file:py-1.5 file:text-xs file:font-bold file:text-slate-600 dark:file:bg-white/10 dark:file:text-slate-300`}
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
        <p className="text-xs text-slate-400 dark:text-slate-500">PDF, JPG, or PNG. Maximum 10 MB.</p>
      </div>

      <div className="space-y-2">
        <Label className={labelClass}>Notes</Label>
        <Textarea
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Optional notes..."
          rows={2}
          className="min-h-20 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 shadow-soft outline-none transition placeholder:text-slate-400 focus:border-indigo-300 focus:ring-4 focus:ring-indigo-100 dark:border-white/15 dark:bg-slate-800 dark:text-white dark:placeholder:text-slate-500 dark:focus:ring-indigo-500/20"
        />
      </div>

      {/* Item 12: the dialog already caps at 90vh with internal scroll,
          but on a short viewport the submit sat below the fold with no
          cue. This footer pins to the dialog's bottom edge while the
          fields scroll above it, so the submit is always reachable. */}
      <div className="sticky bottom-0 flex gap-3 border-t border-slate-100 bg-white pt-4 dark:border-white/10 dark:bg-slate-900">
        <DashButton type="submit" disabled={loading}>
          {loading ? 'Saving...' : certification ? 'Update Certification' : 'Add Certification'}
        </DashButton>
        {onClose && (
          <DashGhostButton onClick={onClose}>Cancel</DashGhostButton>
        )}
      </div>
    </form>
  )
}

'use client'

import { useEffect, useState } from 'react'
import { useParams } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { CheckCircle2, AlertCircle, Shield, Upload } from 'lucide-react'
import { addMonths, format } from 'date-fns'

interface TokenInfo {
  employee_name: string
  company_name: string
  expired: boolean
}

interface CertType {
  id: string
  industry: string
  name: string
  typical_validity_months: number | null
}

export default function UploadPage() {
  const params = useParams()
  const token = params.token as string

  const [tokenInfo, setTokenInfo] = useState<TokenInfo | null>(null)
  const [certTypes, setCertTypes] = useState<CertType[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const [certTypeId, setCertTypeId] = useState('custom')
  const [customName, setCustomName] = useState('')
  const [issueDate, setIssueDate] = useState('')
  const [expiryDate, setExpiryDate] = useState('')
  const [notes, setNotes] = useState('')
  const [file, setFile] = useState<File | null>(null)
  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [submitError, setSubmitError] = useState('')

  useEffect(() => {
    async function fetchTokenInfo() {
      try {
        const res = await fetch(`/api/upload/${token}?info=true`)
        if (!res.ok) {
          const data = await res.json()
          setError(data.error || 'Invalid link')
          setLoading(false)
          return
        }
        const data = await res.json()
        setTokenInfo(data)
        setCertTypes(data.cert_types || [])
      } catch {
        setError('Failed to load upload page')
      }
      setLoading(false)
    }
    fetchTokenInfo()
  }, [token])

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
    setSubmitting(true)
    setSubmitError('')

    const formData = new FormData()
    formData.append('cert_type_id', certTypeId)
    if (certTypeId === 'custom') {
      formData.append('custom_name', customName)
    }
    formData.append('issue_date', issueDate)
    formData.append('expiry_date', expiryDate)
    if (notes) formData.append('notes', notes)
    if (file) formData.append('file', file)

    try {
      const res = await fetch(`/api/upload/${token}`, {
        method: 'POST',
        body: formData,
      })
      const data = await res.json()

      if (!res.ok) {
        setSubmitError(data.error || 'Upload failed')
        setSubmitting(false)
        return
      }

      setSubmitted(true)
    } catch {
      setSubmitError('Upload failed. Please try again.')
    }
    setSubmitting(false)
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-slate-800/50 flex items-center justify-center">
        <p className="text-gray-500 dark:text-gray-400">Loading...</p>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-slate-800/50 flex items-center justify-center p-4">
        <Card className="max-w-md w-full">
          <CardContent className="pt-6 text-center space-y-4">
            <AlertCircle className="h-12 w-12 text-red-500 mx-auto" />
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Link Unavailable</h2>
            <p className="text-gray-500 dark:text-gray-400">{error}</p>
          </CardContent>
        </Card>
      </div>
    )
  }

  if (submitted) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-slate-800/50 flex items-center justify-center p-4">
        <Card className="max-w-md w-full">
          <CardContent className="pt-6 text-center space-y-4">
            <CheckCircle2 className="h-12 w-12 text-green-500 mx-auto" />
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Upload Complete</h2>
            <p className="text-gray-500 dark:text-gray-400">
              Your certification has been submitted successfully. Your employer will be able to see it in their dashboard.
            </p>
            <Button
              variant="outline"
              onClick={() => {
                setSubmitted(false)
                setCertTypeId('custom')
                setCustomName('')
                setIssueDate('')
                setExpiryDate('')
                setNotes('')
                setFile(null)
                setSubmitError('')
              }}
              className="w-full"
            >
              <Upload className="h-4 w-4 mr-2" /> Upload Another Certification
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-slate-800/50 py-8 px-4">
      <div className="max-w-lg mx-auto space-y-6">
        <div className="text-center space-y-2">
          <h1 className="text-2xl font-bold text-blue-800">CertTracker</h1>
          <p className="text-gray-500 dark:text-gray-400">Upload your certification</p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg">
              <Upload className="h-5 w-5" />
              Certification Upload
            </CardTitle>
            <div className="text-sm text-gray-500 dark:text-gray-400 space-y-1">
              <p>Employee: <span className="font-medium text-gray-900 dark:text-white">{tokenInfo?.employee_name}</span></p>
              <p>Company: <span className="font-medium text-gray-900 dark:text-white">{tokenInfo?.company_name}</span></p>
            </div>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              {submitError && (
                <div className="bg-red-50 dark:bg-red-500/10 border border-red-200 dark:border-red-500/20 text-red-700 dark:text-red-400 px-4 py-3 rounded text-sm">
                  {submitError}
                </div>
              )}

              <div className="space-y-2">
                <Label>Certification Type *</Label>
                <Select value={certTypeId} onValueChange={(v) => handleCertTypeChange(v ?? 'custom')}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select type">
                      {(value: string) => {
                        if (value === 'custom') return 'Custom (enter name below)'
                        const ct = certTypes.find(c => c.id === value)
                        return ct ? ct.name : 'Select type'
                      }}
                    </SelectValue>
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="custom">Custom (enter name below)</SelectItem>
                    {certTypes.map((ct) => (
                      <SelectItem key={ct.id} value={ct.id}>
                        {ct.name}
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
                <Label>Upload Document (PDF/Image) *</Label>
                <Input
                  type="file"
                  accept=".pdf,.jpg,.jpeg,.png"
                  onChange={(e) => setFile(e.target.files?.[0] || null)}
                  required
                />
                <p className="text-xs text-gray-400 dark:text-gray-500">Max 10MB. PDF, JPG, or PNG.</p>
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

              <Button type="submit" disabled={submitting} className="w-full">
                {submitting ? 'Uploading...' : 'Submit Certification'}
              </Button>
            </form>
          </CardContent>
        </Card>

        <div className="flex items-center justify-center gap-2 text-xs text-gray-400 dark:text-gray-500">
          <Shield className="h-3 w-3" />
          <span>Secured by CertTracker</span>
        </div>
      </div>
    </div>
  )
}

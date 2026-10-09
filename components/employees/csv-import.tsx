'use client'

import { useState, useRef } from 'react'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/client'
import { Button, buttonVariants } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Badge } from '@/components/ui/badge'
import { Upload, AlertCircle, CheckCircle2, Download, ArrowRight } from 'lucide-react'
import { PLAN_LIMITS, type PlanTier } from '@/types'

interface ParsedRow {
  first_name: string
  last_name: string
  email: string | null
  phone: string | null
  job_title: string | null
  location: string | null
  valid: boolean
  error?: string
}

interface ImportResult {
  imported: number
  skipped: number
  errors: string[]
}

interface CsvImportProps {
  companyId: string
  currentCount: number
  onClose: () => void
}

function parseCSVLine(line: string): string[] {
  const fields: string[] = []
  let current = ''
  let inQuotes = false

  for (let i = 0; i < line.length; i++) {
    const ch = line[i]
    if (ch === '"') {
      if (inQuotes && i + 1 < line.length && line[i + 1] === '"') {
        current += '"'
        i++
      } else {
        inQuotes = !inQuotes
      }
    } else if (ch === ',' && !inQuotes) {
      fields.push(current.trim())
      current = ''
    } else {
      current += ch
    }
  }
  fields.push(current.trim())
  return fields
}

function validateEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
}

export function CsvImport({ companyId, currentCount, onClose }: CsvImportProps) {
  const [parsedRows, setParsedRows] = useState<ParsedRow[]>([])
  const [headerError, setHeaderError] = useState('')
  const [importing, setImporting] = useState(false)
  const [result, setResult] = useState<ImportResult | null>(null)
  const [limitError, setLimitError] = useState('')
  const fileRef = useRef<HTMLInputElement>(null)

  function handleFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (!file) return

    setHeaderError('')
    setLimitError('')
    setResult(null)

    const reader = new FileReader()
    reader.onload = (ev) => {
      const text = ev.target?.result as string
      const lines = text.split(/\r?\n/).filter(l => l.trim() !== '')

      if (lines.length < 2) {
        setHeaderError('CSV must have a header row and at least one data row.')
        setParsedRows([])
        return
      }

      const headers = parseCSVLine(lines[0]).map(h => h.toLowerCase().replace(/\s+/g, '_'))

      const firstNameIdx = headers.indexOf('first_name')
      const lastNameIdx = headers.indexOf('last_name')

      if (firstNameIdx === -1 || lastNameIdx === -1) {
        setHeaderError('CSV must have "first_name" and "last_name" columns.')
        setParsedRows([])
        return
      }

      const emailIdx = headers.indexOf('email')
      const phoneIdx = headers.indexOf('phone')
      const jobTitleIdx = headers.indexOf('job_title')
      const locationIdx = headers.indexOf('location')

      const rows: ParsedRow[] = []

      for (let i = 1; i < lines.length; i++) {
        const fields = parseCSVLine(lines[i])
        const firstName = fields[firstNameIdx]?.trim() || ''
        const lastName = fields[lastNameIdx]?.trim() || ''
        const email = emailIdx >= 0 ? fields[emailIdx]?.trim() || '' : ''
        const phone = phoneIdx >= 0 ? fields[phoneIdx]?.trim() || '' : ''
        const jobTitle = jobTitleIdx >= 0 ? fields[jobTitleIdx]?.trim() || '' : ''
        const location = locationIdx >= 0 ? fields[locationIdx]?.trim() || '' : ''

        let valid = true
        let error = ''

        if (!firstName || !lastName) {
          valid = false
          error = 'Missing first_name or last_name'
        } else if (email && !validateEmail(email)) {
          valid = false
          error = 'Invalid email format'
        }

        rows.push({
          first_name: firstName,
          last_name: lastName,
          email: email || null,
          phone: phone || null,
          job_title: jobTitle || null,
          location: location || null,
          valid,
          error,
        })
      }

      setParsedRows(rows)
    }
    reader.readAsText(file)
  }

  async function handleImport() {
    const validRows = parsedRows.filter(r => r.valid)
    if (validRows.length === 0) return

    setImporting(true)
    setLimitError('')

    const supabase = createClient()

    const { data: company } = await supabase
      .from('companies')
      .select('plan_tier')
      .eq('id', companyId)
      .single()

    if (company) {
      const limit = PLAN_LIMITS[company.plan_tier as PlanTier]
      if (currentCount + validRows.length > limit) {
        setLimitError(
          `Your ${company.plan_tier} plan allows ${limit} employees. You currently have ${currentCount} and are trying to add ${validRows.length}. Please upgrade your plan or reduce the CSV.`
        )
        setImporting(false)
        return
      }
    }

    const { data: existing } = await supabase
      .from('employees')
      .select('employee_code')
      .eq('company_id', companyId)
      .not('employee_code', 'is', null)
      .order('employee_code', { ascending: false })
      .limit(1)

    let nextNum = 1
    if (existing && existing.length > 0 && existing[0].employee_code) {
      const match = existing[0].employee_code.match(/(\d+)$/)
      if (match) {
        nextNum = parseInt(match[1], 10) + 1
      }
    }

    const insertData = validRows.map((r, i) => ({
      company_id: companyId,
      first_name: r.first_name,
      last_name: r.last_name,
      email: r.email,
      phone: r.phone,
      job_title: r.job_title,
      location: r.location,
      employee_code: `EMP-${String(nextNum + i).padStart(3, '0')}`,
    }))

    const { error } = await supabase.from('employees').insert(insertData)

    const skipped = parsedRows.filter(r => !r.valid)

    if (error) {
      setResult({
        imported: 0,
        skipped: parsedRows.length,
        errors: [error.message],
      })
    } else {
      setResult({
        imported: validRows.length,
        skipped: skipped.length,
        errors: skipped.map((r, i) => `Row ${i + 1}: ${r.error}`),
      })
    }

    setImporting(false)
  }

  function downloadSample() {
    const csv = 'first_name,last_name,email,phone,job_title,location\nJohn,Doe,john@example.com,555-0101,Driver,Dallas Warehouse\nJane,Smith,jane@example.com,555-0102,Dispatcher,NYC Office\nBob,Johnson,,,Mechanic,\n'
    const blob = new Blob([csv], { type: 'text/csv' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'employees-sample.csv'
    a.click()
    URL.revokeObjectURL(url)
  }

  const validCount = parsedRows.filter(r => r.valid).length
  const invalidCount = parsedRows.filter(r => !r.valid).length

  if (result) {
    return (
      <div className="space-y-4">
        <div className="flex items-center gap-2 text-green-700 dark:text-green-400">
          <CheckCircle2 className="h-5 w-5" />
          <span className="font-medium">Import Complete</span>
        </div>
        <div className="space-y-2 text-sm">
          <p className="text-gray-700 dark:text-gray-200">{result.imported} employees imported successfully.</p>
          {result.skipped > 0 && (
            <p className="text-amber-600">{result.skipped} rows skipped.</p>
          )}
          {result.errors.length > 0 && (
            <div className="mt-2 max-h-32 overflow-y-auto rounded border border-red-200 dark:border-red-500/20 bg-red-50 dark:bg-red-500/10 p-2 text-red-700 dark:text-red-400 text-xs">
              {result.errors.map((err, i) => (
                <p key={i}>{err}</p>
              ))}
            </div>
          )}
        </div>
        {result.imported > 0 && (
          <div className="rounded-lg border border-blue-200 bg-blue-50 p-3 dark:border-blue-500/20 dark:bg-blue-500/10">
            <p className="text-sm font-semibold text-blue-900 dark:text-blue-100">Next: track a certification</p>
            <p className="mt-1 text-xs leading-5 text-blue-800 dark:text-blue-200">Add one certification now to activate compliance alerts and see your dashboard working.</p>
            <Link href="/certifications" onClick={onClose} className={buttonVariants({ className: 'mt-3 w-full' })}>
              Add the first certification <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </div>
        )}
        <Button onClick={onClose} variant={result.imported > 0 ? 'outline' : 'default'} className="w-full">
          {result.imported > 0 ? 'I’ll do this later' : 'Done'}
        </Button>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      <div className="space-y-2">
        <Label>Upload CSV File</Label>
        <Input
          ref={fileRef}
          type="file"
          accept=".csv"
          onChange={handleFile}
        />
        <button
          onClick={downloadSample}
          className="flex items-center gap-1 text-xs text-blue-600 hover:underline"
        >
          <Download className="h-3 w-3" /> Download sample CSV
        </button>
      </div>

      <div className="rounded border border-gray-200 dark:border-white/10 bg-gray-50 dark:bg-slate-800/50 p-3 text-xs text-gray-600 dark:text-gray-300">
        <p className="font-medium mb-1">Expected columns:</p>
        <p><strong>Required:</strong> first_name, last_name</p>
        <p><strong>Optional:</strong> email, phone, job_title, location</p>
      </div>

      {headerError && (
        <div className="flex items-center gap-2 text-red-600 text-sm">
          <AlertCircle className="h-4 w-4" />
          {headerError}
        </div>
      )}

      {limitError && (
        <div className="flex items-start gap-2 rounded border border-red-200 dark:border-red-500/20 bg-red-50 dark:bg-red-500/10 p-3 text-red-700 dark:text-red-400 text-sm">
          <AlertCircle className="h-4 w-4 mt-0.5 shrink-0" />
          {limitError}
        </div>
      )}

      {parsedRows.length > 0 && (
        <>
          <div className="flex items-center gap-3 text-sm">
            <Badge className="bg-green-100 dark:bg-green-500/10 text-green-800 dark:text-green-400 hover:bg-green-100">{validCount} valid</Badge>
            {invalidCount > 0 && (
              <Badge className="bg-red-100 dark:bg-red-900/50 text-red-800 dark:text-red-200 hover:bg-red-100">{invalidCount} invalid</Badge>
            )}
          </div>

          <div className="max-h-48 overflow-y-auto rounded border">
            <table className="w-full text-xs">
              <thead className="bg-gray-50 dark:bg-slate-800/50 sticky top-0">
                <tr>
                  <th className="p-2 text-left">#</th>
                  <th className="p-2 text-left">Name</th>
                  <th className="p-2 text-left">Email</th>
                  <th className="p-2 text-left">Job Title</th>
                  <th className="p-2 text-left">Status</th>
                </tr>
              </thead>
              <tbody>
                {parsedRows.slice(0, 20).map((row, i) => (
                  <tr key={i} className={row.valid ? '' : 'bg-red-50 dark:bg-red-500/10'}>
                    <td className="p-2 text-gray-500 dark:text-gray-400">{i + 1}</td>
                    <td className="p-2">{row.first_name} {row.last_name}</td>
                    <td className="p-2 text-gray-500 dark:text-gray-400">{row.email || '-'}</td>
                    <td className="p-2 text-gray-500 dark:text-gray-400">{row.job_title || '-'}</td>
                    <td className="p-2">
                      {row.valid ? (
                        <CheckCircle2 className="h-3.5 w-3.5 text-green-600" />
                      ) : (
                        <span className="text-red-600">{row.error}</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {parsedRows.length > 20 && (
              <p className="p-2 text-xs text-gray-500 dark:text-gray-400 text-center">
                ...and {parsedRows.length - 20} more rows
              </p>
            )}
          </div>

          <Button
            onClick={handleImport}
            disabled={importing || validCount === 0}
            className="w-full"
          >
            {importing ? (
              'Importing...'
            ) : (
              <>
                <Upload className="h-4 w-4 mr-2" />
                Import {validCount} Employee{validCount !== 1 ? 's' : ''}
              </>
            )}
          </Button>
        </>
      )}
    </div>
  )
}

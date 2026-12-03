'use client'

import { useState, useRef } from 'react'
import { createClient } from '@/lib/supabase/client'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Upload, AlertCircle, CheckCircle2, Download, ArrowRight, FileUp } from 'lucide-react'
import { PLAN_LIMITS, type PlanTier } from '@/types'
import { Badge, DashButton, DashGhostButton, DashLinkButton, labelClass, statTints, tableWrap } from '@/components/dashboard/ui'
import { cn } from '@/lib/utils'

interface ParsedRow {
  /** Original row number in the uploaded file (header = row 1), so
      skipped-row messages point at the real spreadsheet row. */
  rowNumber: number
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
  const [dragOver, setDragOver] = useState(false)
  const [result, setResult] = useState<ImportResult | null>(null)
  const [limitError, setLimitError] = useState('')
  const fileRef = useRef<HTMLInputElement>(null)

  function processFile(file: File) {
    setHeaderError('')
    setLimitError('')
    setResult(null)

    const reader = new FileReader()
    reader.onload = (ev) => {
      const text = ev.target?.result as string
      // Keep each line's original file row number (header = row 1) even
      // when blank lines are dropped, so errors name the real row.
      const lines = text
        .split(/\r?\n/)
        .map((line, idx) => ({ line, rowNumber: idx + 1 }))
        .filter((entry) => entry.line.trim() !== '')

      if (lines.length < 2) {
        setHeaderError('CSV must have a header row and at least one data row.')
        setParsedRows([])
        return
      }

      const headers = parseCSVLine(lines[0].line).map(h => h.toLowerCase().replace(/\s+/g, '_'))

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
        const fields = parseCSVLine(lines[i].line)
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
          rowNumber: lines[i].rowNumber,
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

  function handleFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (!file) return
    processFile(file)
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
        errors: skipped.map((r) => `Row ${r.rowNumber}: ${r.error}`),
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
        <div className="flex items-center gap-3">
          <span className={cn('flex h-11 w-11 items-center justify-center rounded-2xl', statTints.emerald)}>
            <CheckCircle2 className="h-6 w-6" />
          </span>
          <span className="text-lg font-extrabold text-slate-900 dark:text-white">Import Complete</span>
        </div>
        <div className="space-y-2 text-sm">
          <p className="font-medium text-slate-700 dark:text-slate-200">{result.imported} employees imported successfully.</p>
          {result.skipped > 0 && (
            <p className="font-medium text-amber-600 dark:text-amber-400">{result.skipped} rows skipped.</p>
          )}
          {result.errors.length > 0 && (
            <div className="max-h-32 overflow-y-auto rounded-2xl border border-rose-200 bg-rose-50 p-3 text-xs text-rose-700 dark:border-rose-500/20 dark:bg-rose-500/10 dark:text-rose-300">
              {result.errors.map((err, i) => (
                <p key={i}>{err}</p>
              ))}
            </div>
          )}
        </div>
        {result.imported > 0 && (
          <div className="rounded-3xl border border-indigo-200/70 bg-gradient-to-br from-indigo-50 to-violet-50 p-5 dark:border-indigo-500/20 dark:from-indigo-500/10 dark:to-violet-500/10">
            <p className="text-sm font-extrabold text-indigo-900 dark:text-indigo-100">Next: track a certification</p>
            <p className="mt-1 text-xs leading-5 text-indigo-700 dark:text-indigo-200">Add one certification now to activate compliance alerts and see your dashboard working.</p>
            <DashLinkButton href="/certifications" className="mt-4 w-full">
              Add the first certification <ArrowRight className="h-4 w-4" />
            </DashLinkButton>
          </div>
        )}
        <DashGhostButton onClick={onClose} className="w-full">
          {result.imported > 0 ? 'I’ll do this later' : 'Done'}
        </DashGhostButton>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      <div className="space-y-2">
        <Label className={labelClass}>Upload CSV File</Label>
        <button
          type="button"
          onClick={() => fileRef.current?.click()}
          onDragOver={(e) => { e.preventDefault(); setDragOver(true) }}
          onDragLeave={() => setDragOver(false)}
          onDrop={(e) => {
            e.preventDefault()
            setDragOver(false)
            const file = e.dataTransfer.files?.[0]
            if (file) processFile(file)
          }}
          className={cn(
            'flex w-full flex-col items-center justify-center gap-3 rounded-3xl border-2 border-dashed px-6 py-10 text-center transition-all',
            dragOver
              ? 'border-indigo-400 bg-indigo-50 dark:border-indigo-500/50 dark:bg-indigo-500/10'
              : 'border-slate-200 bg-slate-50/60 hover:border-indigo-300 hover:bg-indigo-50/50 dark:border-white/10 dark:bg-white/5 dark:hover:border-indigo-500/40 dark:hover:bg-indigo-500/5'
          )}
        >
          <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500 via-indigo-500 to-violet-500 shadow-glow-blue">
            <FileUp className="h-7 w-7 text-white" />
          </span>
          <span>
            <span className="block text-sm font-extrabold text-slate-900 dark:text-white">
              Drop your CSV here or <span className="text-indigo-600 dark:text-indigo-400">browse files</span>
            </span>
            <span className="mt-1 block text-xs text-slate-500 dark:text-slate-400">first_name and last_name columns required</span>
          </span>
        </button>
        <Input ref={fileRef} type="file" accept=".csv" onChange={handleFile} className="hidden" />
        <button
          type="button"
          onClick={downloadSample}
          className="flex items-center gap-1.5 text-xs font-bold text-indigo-600 hover:underline dark:text-indigo-400"
        >
          <Download className="h-3.5 w-3.5" /> Download sample CSV
        </button>
      </div>

      <div className="rounded-2xl border border-slate-200/70 bg-slate-50/70 p-4 text-xs text-slate-600 dark:border-white/10 dark:bg-white/5 dark:text-slate-300">
        <p className="mb-1.5 font-extrabold text-slate-900 dark:text-white">Expected columns</p>
        <p><strong>Required:</strong> first_name, last_name</p>
        <p><strong>Optional:</strong> email, phone, job_title, location</p>
      </div>

      {headerError && (
        <div className="flex items-center gap-2 rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-medium text-rose-700 dark:border-rose-500/25 dark:bg-rose-500/10 dark:text-rose-300">
          <AlertCircle className="h-4 w-4 shrink-0" />
          {headerError}
        </div>
      )}

      {limitError && (
        <div className="flex items-start gap-2 rounded-2xl border border-rose-200 bg-rose-50 p-4 text-sm font-medium text-rose-700 dark:border-rose-500/25 dark:bg-rose-500/10 dark:text-rose-300">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          {limitError}<span> <a href="/settings#billing" className="font-bold underline underline-offset-2">Upgrade your plan →</a></span>
        </div>
      )}

      {parsedRows.length > 0 && (
        <>
          <div className="flex items-center gap-2 text-sm">
            <Badge color="emerald">{validCount} valid</Badge>
            {invalidCount > 0 && (
              <Badge color="rose">{invalidCount} invalid</Badge>
            )}
          </div>

          <div className={cn(tableWrap, 'max-h-48')}>
            <table className="w-full text-xs">
              <thead className="sticky top-0 bg-white dark:bg-slate-900">
                <tr>
                  <th className="p-2.5 text-left font-bold text-slate-400 dark:text-slate-500">#</th>
                  <th className="p-2.5 text-left font-bold text-slate-400 dark:text-slate-500">Name</th>
                  <th className="p-2.5 text-left font-bold text-slate-400 dark:text-slate-500">Email</th>
                  <th className="p-2.5 text-left font-bold text-slate-400 dark:text-slate-500">Job Title</th>
                  <th className="p-2.5 text-left font-bold text-slate-400 dark:text-slate-500">Status</th>
                </tr>
              </thead>
              <tbody>
                {parsedRows.slice(0, 20).map((row, i) => (
                  <tr key={i} className={cn('border-t border-slate-100 dark:border-white/5', !row.valid && 'bg-rose-50/60 dark:bg-rose-500/5')}>
                    <td className="p-2.5 text-slate-400 dark:text-slate-500">{row.rowNumber}</td>
                    <td className="p-2.5 font-medium text-slate-800 dark:text-slate-100">{row.first_name} {row.last_name}</td>
                    <td className="p-2.5 text-slate-500 dark:text-slate-400">{row.email || '-'}</td>
                    <td className="p-2.5 text-slate-500 dark:text-slate-400">{row.job_title || '-'}</td>
                    <td className="p-2.5">
                      {row.valid ? (
                        <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                      ) : (
                        <span className="font-medium text-rose-600 dark:text-rose-400">{row.error}</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {parsedRows.length > 20 && (
              <p className="p-2.5 text-center text-xs text-slate-500 dark:text-slate-400">
                ...and {parsedRows.length - 20} more rows
              </p>
            )}
          </div>

          <DashButton
            onClick={() => void handleImport()}
            disabled={importing || validCount === 0}
            className="w-full"
          >
            {importing ? (
              'Importing...'
            ) : (
              <>
                <Upload className="h-4 w-4" />
                Import {validCount} Employee{validCount !== 1 ? 's' : ''}
              </>
            )}
          </DashButton>
        </>
      )}
    </div>
  )
}

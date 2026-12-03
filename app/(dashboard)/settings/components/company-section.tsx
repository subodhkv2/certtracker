'use client'

import { useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { DashCard, DashButton, inputClass, labelClass } from '@/components/dashboard/ui'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Building, Globe, Calendar } from 'lucide-react'
import { type Company } from '@/types'

const TIMEZONES = [
  'UTC', 'America/New_York', 'America/Chicago', 'America/Denver', 'America/Los_Angeles',
  'Europe/London', 'Europe/Paris', 'Europe/Berlin', 'Asia/Dubai', 'Asia/Kolkata',
  'Asia/Singapore', 'Asia/Tokyo', 'Australia/Sydney', 'Pacific/Auckland',
]

const DATE_FORMATS = [
  { value: 'MM/dd/yyyy', label: 'MM/DD/YYYY' },
  { value: 'dd/MM/yyyy', label: 'DD/MM/YYYY' },
  { value: 'yyyy-MM-dd', label: 'YYYY-MM-DD' },
]

// Display labels for the industry values. Base UI's <Select.Value>
// renders the raw value by default, which is why the trigger showed
// lowercase "trucking" instead of the label.
const INDUSTRY_LABELS: Record<string, string> = {
  trucking: 'Trucking & Transportation',
  construction: 'Construction',
  healthcare: 'Healthcare',
  food_service: 'Food Service',
  manufacturing: 'Manufacturing',
  other: 'Other',
}

interface Props {
  company: Company
  onUpdate: () => void
  isAdmin: boolean
}

export function CompanySection({ company, onUpdate, isAdmin }: Props) {
  const [companyName, setCompanyName] = useState(company.name)
  const [industry, setIndustry] = useState(company.industry)
  const [timezone, setTimezone] = useState(company.timezone || 'UTC')
  const [dateFormat, setDateFormat] = useState(company.date_format || 'MM/dd/yyyy')
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)

  async function handleSave(e: React.FormEvent) {
    e.preventDefault()
    setError('')
    setSuccess(false)
    if (!companyName.trim()) {
      setError('Company name is required.')
      return
    }
    setSaving(true)
    const supabase = createClient()
    const { error: err } = await supabase
      .from('companies')
      .update({ name: companyName.trim(), industry, timezone, date_format: dateFormat })
      .eq('id', company.id)
    setSaving(false)
    if (err) {
      setError('Couldn\'t save company settings. Please try again or contact support@getcerttracker.com.')
      return
    }
    setSuccess(true)
    onUpdate()
    setTimeout(() => setSuccess(false), 3000)
  }

  return (
    <DashCard className="p-6 sm:p-8">
      <div className="mb-6 flex items-center gap-3">
        <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-violet-100 text-violet-600 dark:bg-violet-500/15 dark:text-violet-400">
          <Building className="h-5 w-5" />
        </span>
        <div>
          <h2 className="text-lg font-extrabold tracking-tight text-slate-900 dark:text-white">Company Settings</h2>
          <p className="text-sm text-slate-500 dark:text-slate-400">Configure your company details and preferences</p>
        </div>
      </div>

      {!isAdmin && (
        <p className="mb-4 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-medium text-slate-600 dark:border-white/10 dark:bg-white/5 dark:text-slate-300">You&apos;re signed in as a Viewer. Only admins can change company settings.</p>
      )}

      <form onSubmit={handleSave} className="space-y-4">
        <div>
          <label htmlFor="company-name" className={labelClass}>Company Name</label>
          <input id="company-name" value={companyName} onChange={(e) => setCompanyName(e.target.value)} disabled={!isAdmin} className={inputClass} />
        </div>
        <div>
          <label className={labelClass}>Industry</label>
          <Select value={industry} onValueChange={(v) => setIndustry(v as Company['industry'])}>
            <SelectTrigger className="rounded-2xl" disabled={!isAdmin}><SelectValue>{INDUSTRY_LABELS[industry] ?? industry}</SelectValue></SelectTrigger>
            <SelectContent>
              <SelectItem value="trucking">Trucking & Transportation</SelectItem>
              <SelectItem value="construction">Construction</SelectItem>
              <SelectItem value="healthcare">Healthcare</SelectItem>
              <SelectItem value="food_service">Food Service</SelectItem>
              <SelectItem value="manufacturing">Manufacturing</SelectItem>
              <SelectItem value="other">Other</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="border-t border-slate-100 dark:border-white/5 pt-5 mt-5">
          <p className="text-sm font-extrabold text-slate-700 dark:text-slate-200 mb-4 flex items-center gap-2">
            <Globe className="h-4 w-4" /> Display Preferences
          </p>
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className={labelClass}><span className="flex items-center gap-1.5"><Calendar className="h-3.5 w-3.5" /> Timezone</span></label>
              <Select value={timezone} onValueChange={(v) => v && setTimezone(v)}>
                <SelectTrigger className="rounded-2xl" disabled={!isAdmin}><SelectValue /></SelectTrigger>
                <SelectContent>
                  {TIMEZONES.map(tz => (
                    <SelectItem key={tz} value={tz}>{tz.replace(/_/g, ' ')}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <label className={labelClass}>Date Format</label>
              <Select value={dateFormat} onValueChange={(v) => v && setDateFormat(v)}>
                <SelectTrigger className="rounded-2xl" disabled={!isAdmin}><SelectValue /></SelectTrigger>
                <SelectContent>
                  {DATE_FORMATS.map(f => (
                    <SelectItem key={f.value} value={f.value}>{f.label}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>
        {error && <div className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-medium text-rose-700 dark:border-rose-500/20 dark:bg-rose-500/10 dark:text-rose-300">{error}</div>}
        {success && <div className="rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-700 dark:border-emerald-500/20 dark:bg-emerald-500/10 dark:text-emerald-300">Company settings saved.</div>}
        <DashButton type="submit" disabled={saving || !isAdmin}>{saving ? 'Saving...' : 'Save Company Settings'}</DashButton>
      </form>
    </DashCard>
  )
}

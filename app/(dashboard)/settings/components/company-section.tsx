'use client'

import { useState, useEffect } from 'react'
import { createClient } from '@/lib/supabase/client'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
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

interface Props {
  company: Company
  onUpdate: () => void
}

export function CompanySection({ company, onUpdate }: Props) {
  const [companyName, setCompanyName] = useState(company.name)
  const [industry, setIndustry] = useState(company.industry)
  const [timezone, setTimezone] = useState('UTC')
  const [dateFormat, setDateFormat] = useState('MM/dd/yyyy')
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)

  useEffect(() => {
    setTimezone(localStorage.getItem('certtracker_timezone') || 'UTC')
    setDateFormat(localStorage.getItem('certtracker_dateformat') || 'MM/dd/yyyy')
  }, [])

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
      .update({ name: companyName.trim(), industry })
      .eq('id', company.id)
    setSaving(false)
    if (err) {
      setError(err.message)
      return
    }
    localStorage.setItem('certtracker_timezone', timezone)
    localStorage.setItem('certtracker_dateformat', dateFormat)
    setSuccess(true)
    onUpdate()
    setTimeout(() => setSuccess(false), 3000)
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Building className="h-5 w-5" /> Company Settings
        </CardTitle>
        <CardDescription>Configure your company details and preferences</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSave} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="company-name">Company Name</Label>
            <Input id="company-name" value={companyName} onChange={(e) => setCompanyName(e.target.value)} />
          </div>
          <div className="space-y-2">
            <Label>Industry</Label>
            <Select value={industry} onValueChange={(v) => setIndustry(v as Company['industry'])}>
              <SelectTrigger><SelectValue /></SelectTrigger>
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
          <div className="border-t border-gray-100 dark:border-white/10 pt-4 mt-4">
            <p className="text-sm font-medium text-gray-700 dark:text-gray-200 mb-3 flex items-center gap-2">
              <Globe className="h-4 w-4" /> Display Preferences
              <span className="text-xs text-gray-400 dark:text-gray-500 font-normal">(saved locally)</span>
            </p>
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label className="flex items-center gap-1.5"><Calendar className="h-3.5 w-3.5" /> Timezone</Label>
                <Select value={timezone} onValueChange={(v) => v && setTimezone(v)}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    {TIMEZONES.map(tz => (
                      <SelectItem key={tz} value={tz}>{tz.replace(/_/g, ' ')}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Date Format</Label>
                <Select value={dateFormat} onValueChange={(v) => v && setDateFormat(v)}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    {DATE_FORMATS.map(f => (
                      <SelectItem key={f.value} value={f.value}>{f.label}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>
          {error && <div className="bg-red-50 dark:bg-red-500/10 border border-red-200 dark:border-red-500/20 text-red-700 dark:text-red-400 px-4 py-3 rounded text-sm">{error}</div>}
          {success && <div className="bg-green-50 dark:bg-green-500/10 border border-green-200 dark:border-green-500/20 text-green-700 dark:text-green-400 px-4 py-3 rounded text-sm">Company settings saved.</div>}
          <Button type="submit" disabled={saving}>{saving ? 'Saving...' : 'Save Company Settings'}</Button>
        </form>
      </CardContent>
    </Card>
  )
}

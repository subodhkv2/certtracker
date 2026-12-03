'use client'

import { useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { DashCard } from '@/components/dashboard/ui'
import { Label } from '@/components/ui/label'
import { Switch } from '@/components/ui/switch'
import { Checkbox } from '@/components/ui/checkbox'
import { Bell } from 'lucide-react'
import { type Company } from '@/types'

const REMINDER_DAYS = [
  { days: 90, label: '90 days before' },
  { days: 60, label: '60 days before' },
  { days: 30, label: '30 days before' },
  { days: 7, label: '7 days before (urgent)' },
  { days: 1, label: '1 day before (final notice)' },
]

interface Props {
  company: Company
  profileEmail: string
  isAdmin: boolean
}

export function NotificationSection({ company, profileEmail, isAdmin }: Props) {
  const [emailEnabled, setEmailEnabled] = useState(company.email_reminders_enabled ?? true)
  const [smsEnabled, setSmsEnabled] = useState(company.sms_reminders_enabled ?? true)
  const [selectedDays, setSelectedDays] = useState<number[]>(company.reminder_days ?? [90, 60, 30, 7, 1])
  const [saved, setSaved] = useState(false)
  const [error, setError] = useState('')

  async function savePreferences(updates: Partial<Pick<Company, 'email_reminders_enabled' | 'sms_reminders_enabled' | 'reminder_days'>>) {
    setError('')
    const { error: updateError } = await createClient()
      .from('companies')
      .update(updates)
      .eq('id', company.id)
    if (updateError) {
      setError('Couldn\'t save notification preferences. Please try again or contact support@getcerttracker.com.')
      return false
    }
    flashSaved()
    return true
  }

  async function toggleDay(day: number) {
    const updated = selectedDays.includes(day)
      ? selectedDays.filter(d => d !== day)
      : [...selectedDays, day].sort((a, b) => b - a)
    setSelectedDays(updated)
    if (!await savePreferences({ reminder_days: updated })) setSelectedDays(selectedDays)
  }

  async function toggleEmail(checked: boolean) {
    setEmailEnabled(checked)
    if (!await savePreferences({ email_reminders_enabled: checked })) setEmailEnabled(!checked)
  }

  async function toggleSms(checked: boolean) {
    setSmsEnabled(checked)
    if (!await savePreferences({ sms_reminders_enabled: checked })) setSmsEnabled(!checked)
  }

  function flashSaved() {
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  const smsAvailable = ['pro', 'business', 'enterprise', 'fleet'].includes(company.plan_tier)

  return (
    <DashCard className="p-6 sm:p-8">
      <div className="mb-6 flex items-center gap-3">
        <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-amber-100 text-amber-600 dark:bg-amber-500/15 dark:text-amber-400">
          <Bell className="h-5 w-5" />
        </span>
        <div>
          <h2 className="text-lg font-extrabold tracking-tight text-slate-900 dark:text-white">Notification Preferences</h2>
          <p className="text-sm text-slate-500 dark:text-slate-400">Configure how and when you receive certification reminders</p>
        </div>
      </div>

      {!isAdmin && (
        <p className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-medium text-slate-600 dark:border-white/10 dark:bg-white/5 dark:text-slate-300">You&apos;re signed in as a Viewer. Only admins can change notification preferences.</p>
      )}

      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <Label className="text-sm font-bold text-slate-700 dark:text-slate-200">Email Reminders</Label>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">Receive email alerts before certifications expire</p>
          </div>
          <Switch checked={emailEnabled} disabled={!isAdmin} onCheckedChange={(checked) => void toggleEmail(checked)} />
        </div>

        <div className="flex items-center justify-between">
          <div>
            <Label className="text-sm font-bold text-slate-700 dark:text-slate-200">SMS Reminders</Label>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              {smsAvailable ? 'Text message alerts for urgent expirations' : 'Available on Pro plan and above'}
            </p>
          </div>
          <Switch checked={smsAvailable && smsEnabled} disabled={!smsAvailable || !isAdmin} onCheckedChange={(checked) => void toggleSms(checked)} />
        </div>

        <div className="border-t border-slate-100 dark:border-white/5 pt-5">
          <Label className="text-sm font-bold text-slate-700 dark:text-slate-200 mb-1 block">Reminder Schedule</Label>
          <p className="text-xs text-slate-500 dark:text-slate-400 mb-4">Choose when to receive reminders before a certification expires</p>
          <div className="space-y-3">
            {REMINDER_DAYS.map(({ days, label }) => (
              <label key={days} className="flex items-center gap-3 cursor-pointer rounded-2xl px-3 py-2 -mx-3 hover:bg-slate-50 dark:hover:bg-white/5 transition-colors">
                <Checkbox
                  checked={selectedDays.includes(days)}
                  disabled={!isAdmin}
                  onCheckedChange={() => void toggleDay(days)}
                />
                <span className="text-sm font-medium text-slate-700 dark:text-slate-200">{label}</span>
              </label>
            ))}
          </div>
        </div>

        <div className="border-t border-slate-100 dark:border-white/5 pt-5">
          <Label className="text-sm font-bold text-slate-700 dark:text-slate-200">Notification Email</Label>
          <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">{profileEmail}</p>
          <p className="text-xs text-slate-400 dark:text-slate-500 mt-1">Reminders are sent to admin email and each employee&apos;s email address.</p>
        </div>

        {saved && (
          <div className="rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-700 dark:border-emerald-500/20 dark:bg-emerald-500/10 dark:text-emerald-300">
            Preferences saved.
          </div>
        )}
        {error && (
          <div role="alert" className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-medium text-rose-700 dark:border-rose-500/20 dark:bg-rose-500/10 dark:text-rose-300">
            {error}
          </div>
        )}
      </div>
    </DashCard>
  )
}

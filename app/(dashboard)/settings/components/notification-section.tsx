'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Label } from '@/components/ui/label'
import { Switch } from '@/components/ui/switch'
import { Checkbox } from '@/components/ui/checkbox'
import { Bell, Info } from 'lucide-react'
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
}

export function NotificationSection({ company, profileEmail }: Props) {
  const [emailEnabled, setEmailEnabled] = useState(true)
  const [selectedDays, setSelectedDays] = useState<number[]>([90, 60, 30, 7, 1])
  const [saved, setSaved] = useState(false)

  useEffect(() => {
    const stored = localStorage.getItem('certtracker_notifications_enabled')
    if (stored !== null) setEmailEnabled(stored === 'true')
    const days = localStorage.getItem('certtracker_reminder_days')
    if (days) {
      try {
        const parsed = JSON.parse(days)
        if (Array.isArray(parsed)) setSelectedDays(parsed)
      } catch {}
    }
  }, [])

  function toggleDay(day: number) {
    const updated = selectedDays.includes(day)
      ? selectedDays.filter(d => d !== day)
      : [...selectedDays, day].sort((a, b) => b - a)
    setSelectedDays(updated)
    localStorage.setItem('certtracker_reminder_days', JSON.stringify(updated))
    flashSaved()
  }

  function toggleEmail(checked: boolean) {
    setEmailEnabled(checked)
    localStorage.setItem('certtracker_notifications_enabled', String(checked))
    flashSaved()
  }

  function flashSaved() {
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  const smsAvailable = ['pro', 'business', 'enterprise'].includes(company.plan_tier)

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Bell className="h-5 w-5" /> Notification Preferences
          </CardTitle>
          <CardDescription>Configure how and when you receive certification reminders</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <Label className="text-sm font-medium">Email Reminders</Label>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">Receive email alerts before certifications expire</p>
            </div>
            <Switch checked={emailEnabled} onCheckedChange={toggleEmail} />
          </div>

          <div className="flex items-center justify-between">
            <div>
              <Label className="text-sm font-medium">SMS Reminders</Label>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
                {smsAvailable ? 'Text message alerts for urgent expirations' : 'Available on Pro plan and above'}
              </p>
            </div>
            <Switch checked={smsAvailable} disabled={!smsAvailable} />
          </div>

          <div className="border-t border-gray-100 dark:border-white/10 pt-4">
            <Label className="text-sm font-medium mb-3 block">Reminder Schedule</Label>
            <p className="text-xs text-gray-500 dark:text-gray-400 mb-4">Choose when to receive reminders before a certification expires</p>
            <div className="space-y-3">
              {REMINDER_DAYS.map(({ days, label }) => (
                <label key={days} className="flex items-center gap-3 cursor-pointer">
                  <Checkbox
                    checked={selectedDays.includes(days)}
                    onCheckedChange={() => toggleDay(days)}
                  />
                  <span className="text-sm text-gray-700 dark:text-gray-200">{label}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="border-t border-gray-100 dark:border-white/10 pt-4">
            <Label className="text-sm font-medium">Notification Email</Label>
            <p className="text-sm text-gray-600 dark:text-gray-300 mt-1">{profileEmail}</p>
            <p className="text-xs text-gray-400 dark:text-gray-500 mt-1">Reminders are sent to admin email and each employee&apos;s email address.</p>
          </div>

          {saved && (
            <div className="bg-green-50 dark:bg-green-500/10 border border-green-200 dark:border-green-500/20 text-green-700 dark:text-green-400 px-4 py-3 rounded text-sm">
              Preferences saved.
            </div>
          )}
        </CardContent>
      </Card>

      <Card className="bg-amber-50 dark:bg-amber-500/10 border-amber-200 dark:border-amber-500/20">
        <CardContent className="py-4">
          <div className="flex gap-3">
            <Info className="h-5 w-5 text-amber-600 shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-medium text-amber-900 dark:text-amber-400">Preference customization coming soon</p>
              <p className="text-xs text-amber-700 dark:text-amber-400/80 mt-1">
                CertTracker currently sends automatic email reminders at 90, 60, 30, 7, and 1 day before expiry for all certifications.
                Custom reminder schedules are coming soon. SMS reminders (Pro+) are sent at 90, 60, 30, 7, and 1 day to employees with phone numbers on file.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

'use client'

import { useState, useEffect } from 'react'
import { createClient } from '@/lib/supabase/client'
import { DashCard, StatCard, statTints, Badge, DashGhostButton } from '@/components/dashboard/ui'
import { Download, FileText, Database, Shield, Users, Award } from 'lucide-react'
import { type Company } from '@/types'
import { cn } from '@/lib/utils'

interface Props {
  company: Company
}

export function DataExportSection({ company }: Props) {
  const [stats, setStats] = useState({ employees: 0, certifications: 0 })
  const [downloading, setDownloading] = useState<string | null>(null)
  const [exportError, setExportError] = useState<string | null>(null)

  useEffect(() => {
    async function fetchStats() {
      const supabase = createClient()
      const [empRes, certRes] = await Promise.all([
        supabase.from('employees').select('id', { count: 'exact' }).eq('company_id', company.id).eq('status', 'active'),
        supabase.from('certifications').select('id', { count: 'exact' }).eq('company_id', company.id),
      ])
      setStats({ employees: empRes.count || 0, certifications: certRes.count || 0 })
    }
    fetchStats()
  }, [company.id])

  const canExportCSV = ['pro', 'business', 'enterprise', 'fleet'].includes(company.plan_tier)

  async function handleExport(type: 'pdf' | 'csv') {
    setDownloading(type)
    setExportError(null)
    try {
      const endpoint = type === 'pdf' ? '/api/reports/generate' : '/api/reports/csv'
      const res = await window.fetch(endpoint)
      if (res.ok) {
        const blob = await res.blob()
        const url = URL.createObjectURL(blob)
        const a = document.createElement('a')
        a.href = url
        a.download = `certtracker-${type === 'pdf' ? 'report' : 'export'}-${new Date().toISOString().split('T')[0]}.${type}`
        a.click()
        URL.revokeObjectURL(url)
      } else {
        setExportError(`Failed to generate ${type.toUpperCase()} export. Please try again.`)
      }
    } catch {
      setExportError('Unable to connect to the server. Please check your connection and try again.')
    }
    setDownloading(null)
  }

  return (
    <div className="space-y-6">
      <DashCard className="p-6 sm:p-8">
        <div className="mb-6 flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-blue-100 text-blue-600 dark:bg-blue-500/15 dark:text-blue-400">
            <Download className="h-5 w-5" />
          </span>
          <div>
            <h2 className="text-lg font-extrabold tracking-tight text-slate-900 dark:text-white">Data & Export</h2>
            <p className="text-sm text-slate-500 dark:text-slate-400">Export your data and generate reports</p>
          </div>
        </div>

        <div className="space-y-6">
          <div className="grid sm:grid-cols-2 gap-4">
            <StatCard icon="users" tint={statTints.blue} label="Active Employees" value={stats.employees} />
            <StatCard icon="award" tint={statTints.emerald} label="Total Certifications" value={stats.certifications} />
          </div>

          {exportError && (
            <div className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-medium text-rose-700 dark:border-rose-500/20 dark:bg-rose-500/10 dark:text-rose-300">
              {exportError}
            </div>
          )}

          <div className="space-y-3">
            <div className="flex items-center justify-between gap-3 p-4 border border-slate-200/70 dark:border-white/10 rounded-2xl">
              <div className="flex items-center gap-3">
                <FileText className="h-5 w-5 text-rose-500" />
                <div>
                  <p className="text-sm font-bold text-slate-900 dark:text-white">Compliance Report (PDF)</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">Full audit-ready report with all employees and certifications</p>
                </div>
              </div>
              <DashGhostButton
                className={cn('px-4 py-2 text-xs', downloading === 'pdf' && 'pointer-events-none opacity-60')}
                onClick={() => handleExport('pdf')}
              >
                {downloading === 'pdf' ? 'Generating...' : 'Download'}
              </DashGhostButton>
            </div>

            <div className="flex items-center justify-between gap-3 p-4 border border-slate-200/70 dark:border-white/10 rounded-2xl">
              <div className="flex items-center gap-3">
                <Database className="h-5 w-5 text-emerald-500" />
                <div>
                  <p className="text-sm font-bold text-slate-900 dark:text-white">Export All Data (CSV)</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {canExportCSV
                      ? 'Download all certification data as a spreadsheet'
                      : 'Available on Pro plan and above'}
                  </p>
                </div>
              </div>
              {canExportCSV ? (
                <DashGhostButton
                  className={cn('px-4 py-2 text-xs', downloading === 'csv' && 'pointer-events-none opacity-60')}
                  onClick={() => handleExport('csv')}
                >
                  {downloading === 'csv' ? 'Exporting...' : 'Download'}
                </DashGhostButton>
              ) : (
                <Badge color="slate">Pro+</Badge>
              )}
            </div>
          </div>
        </div>
      </DashCard>

      <DashCard className="p-5 bg-slate-50/60 dark:bg-white/5">
        <div className="flex gap-3">
          <Shield className="h-5 w-5 text-slate-500 dark:text-slate-400 shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-extrabold text-slate-800 dark:text-slate-200">Data Security & Retention</p>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              Your data is securely stored with enterprise-grade encryption. All records are retained for as long as your account is active.
              Upon account deletion, data is permanently removed within 30 days.
            </p>
          </div>
        </div>
      </DashCard>
    </div>
  )
}

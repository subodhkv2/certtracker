'use client'

import { useState, useEffect } from 'react'
import { createClient } from '@/lib/supabase/client'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Download, FileText, Database, Shield, Users, Award } from 'lucide-react'
import { type Company } from '@/types'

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

  const canExportCSV = ['pro', 'business', 'enterprise'].includes(company.plan_tier)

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
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Download className="h-5 w-5" /> Data & Export
          </CardTitle>
          <CardDescription>Export your data and generate reports</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="flex items-center gap-3 p-4 bg-gray-50 dark:bg-slate-800/50 rounded-lg">
              <Users className="h-8 w-8 text-blue-500" />
              <div>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">{stats.employees}</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">Active Employees</p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-4 bg-gray-50 dark:bg-slate-800/50 rounded-lg">
              <Award className="h-8 w-8 text-green-500" />
              <div>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">{stats.certifications}</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">Total Certifications</p>
              </div>
            </div>
          </div>

          {exportError && (
            <div className="bg-red-50 dark:bg-red-500/10 border border-red-200 dark:border-red-500/20 text-red-700 dark:text-red-400 px-4 py-3 rounded-lg text-sm">
              {exportError}
            </div>
          )}

          <div className="space-y-3">
            <div className="flex items-center justify-between p-4 border border-gray-200 dark:border-white/10 rounded-lg">
              <div className="flex items-center gap-3">
                <FileText className="h-5 w-5 text-red-500" />
                <div>
                  <p className="text-sm font-medium text-gray-900 dark:text-white">Compliance Report (PDF)</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">Full audit-ready report with all employees and certifications</p>
                </div>
              </div>
              <Button
                size="sm"
                variant="outline"
                onClick={() => handleExport('pdf')}
                disabled={downloading === 'pdf'}
              >
                {downloading === 'pdf' ? 'Generating...' : 'Download'}
              </Button>
            </div>

            <div className="flex items-center justify-between p-4 border border-gray-200 dark:border-white/10 rounded-lg">
              <div className="flex items-center gap-3">
                <Database className="h-5 w-5 text-green-500" />
                <div>
                  <p className="text-sm font-medium text-gray-900 dark:text-white">Export All Data (CSV)</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    {canExportCSV
                      ? 'Download all certification data as a spreadsheet'
                      : 'Available on Pro plan and above'}
                  </p>
                </div>
              </div>
              {canExportCSV ? (
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => handleExport('csv')}
                  disabled={downloading === 'csv'}
                >
                  {downloading === 'csv' ? 'Exporting...' : 'Download'}
                </Button>
              ) : (
                <Badge className="bg-gray-100 dark:bg-slate-800 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-slate-800">Pro+</Badge>
              )}
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="bg-gray-50 dark:bg-slate-800/50 border-gray-200 dark:border-white/10">
        <CardContent className="py-4">
          <div className="flex gap-3">
            <Shield className="h-5 w-5 text-gray-500 dark:text-gray-400 shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-medium text-gray-800 dark:text-gray-200">Data Security & Retention</p>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                Your data is securely stored with enterprise-grade encryption. All records are retained for as long as your account is active.
                Upon account deletion, data is permanently removed within 30 days.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

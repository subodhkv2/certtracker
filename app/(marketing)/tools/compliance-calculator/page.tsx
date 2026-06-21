'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Navbar } from '@/components/marketing/navbar'
import { Footer } from '@/components/marketing/footer'
import { Button } from '@/components/ui/button'
import { Calculator, AlertTriangle, ArrowRight, Shield } from 'lucide-react'

const industryData = {
  trucking: {
    name: 'Trucking & DOT',
    avgFinePerViolation: 16864,
    avgCertsPerEmployee: 3.5,
    violationRateManual: 0.15,
    violationRateSpreadsheet: 0.08,
    regulatoryBody: 'FMCSA',
  },
  construction: {
    name: 'Construction & OSHA',
    avgFinePerViolation: 16131,
    avgCertsPerEmployee: 4,
    violationRateManual: 0.12,
    violationRateSpreadsheet: 0.06,
    regulatoryBody: 'OSHA',
  },
  healthcare: {
    name: 'Healthcare',
    avgFinePerViolation: 50000,
    avgCertsPerEmployee: 5,
    violationRateManual: 0.10,
    violationRateSpreadsheet: 0.05,
    regulatoryBody: 'CMS/HIPAA',
  },
  food_service: {
    name: 'Food Service',
    avgFinePerViolation: 5000,
    avgCertsPerEmployee: 2,
    violationRateManual: 0.20,
    violationRateSpreadsheet: 0.10,
    regulatoryBody: 'FDA/State Health Dept',
  },
}

type TrackingMethod = 'none' | 'paper' | 'spreadsheet'

export default function ComplianceCalculatorPage() {
  const [industry, setIndustry] = useState('')
  const [employees, setEmployees] = useState('')
  const [method, setMethod] = useState<TrackingMethod>('spreadsheet')
  const [result, setResult] = useState<{
    annualRisk: number
    certsAtRisk: number
    potentialViolations: number
    regulatoryBody: string
  } | null>(null)

  function calculate() {
    if (!industry || !employees) return
    const data = industryData[industry as keyof typeof industryData]
    const empCount = parseInt(employees)
    if (!data || isNaN(empCount) || empCount <= 0) return

    const totalCerts = empCount * data.avgCertsPerEmployee
    const violationRate = method === 'none' || method === 'paper'
      ? data.violationRateManual
      : data.violationRateSpreadsheet
    const potentialViolations = Math.round(totalCerts * violationRate)
    const annualRisk = potentialViolations * data.avgFinePerViolation

    setResult({
      annualRisk,
      certsAtRisk: potentialViolations,
      potentialViolations,
      regulatoryBody: data.regulatoryBody,
    })
  }

  return (
    <>
      <Navbar />
      <main className="py-16 bg-gradient-to-b from-blue-50 to-white dark:from-slate-900 dark:to-slate-900 min-h-screen">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <div className="inline-flex p-3 rounded-lg bg-blue-100 dark:bg-blue-500/10 text-blue-600 mb-4">
              <Calculator className="h-8 w-8" />
            </div>
            <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white">
              Compliance Cost Calculator
            </h1>
            <p className="mt-3 text-lg text-gray-600 dark:text-gray-300 max-w-xl mx-auto">
              Estimate your annual financial risk from expired or lapsed employee certifications.
            </p>
          </div>

          <div className="bg-white dark:bg-slate-900 rounded-xl shadow-lg border border-gray-200 dark:border-white/10 p-6 sm:p-8">
            <div className="space-y-5">
              <div>
                <label htmlFor="calc-industry" className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-1.5">Industry</label>
                <select
                  id="calc-industry"
                  value={industry}
                  onChange={(e) => setIndustry(e.target.value)}
                  className="w-full border border-gray-300 dark:border-white/15 rounded-lg px-3 py-2.5 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-slate-800 dark:text-white"
                >
                  <option value="">Select your industry</option>
                  {Object.entries(industryData).map(([key, data]) => (
                    <option key={key} value={key}>{data.name}</option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="calc-employees" className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-1.5">Number of Employees</label>
                <input
                  id="calc-employees"
                  type="number"
                  value={employees}
                  onChange={(e) => setEmployees(e.target.value)}
                  placeholder="e.g. 25"
                  min="1"
                  className="w-full border border-gray-300 dark:border-white/15 rounded-lg px-3 py-2.5 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-slate-800 dark:text-white"
                />
              </div>

              <div>
                <label htmlFor="calc-method" className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-1.5">Current Tracking Method</label>
                <select
                  id="calc-method"
                  value={method}
                  onChange={(e) => setMethod(e.target.value as TrackingMethod)}
                  className="w-full border border-gray-300 dark:border-white/15 rounded-lg px-3 py-2.5 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-slate-800 dark:text-white"
                >
                  <option value="none">No system / memory-based</option>
                  <option value="paper">Paper records / filing cabinet</option>
                  <option value="spreadsheet">Spreadsheet (Excel/Google Sheets)</option>
                </select>
              </div>

              <Button onClick={calculate} className="w-full py-5 text-base" disabled={!industry || !employees}>
                Calculate My Risk
              </Button>
            </div>

            {result && (
              <div className="mt-8 pt-6 border-t border-gray-200 dark:border-white/10">
                <div className="bg-red-50 dark:bg-red-500/10 border border-red-200 dark:border-red-500/20 rounded-lg p-5 mb-6">
                  <div className="flex items-start gap-3">
                    <AlertTriangle className="h-6 w-6 text-red-500 mt-0.5 shrink-0" />
                    <div>
                      <p className="text-sm text-red-700 dark:text-red-400 font-medium">Estimated Annual Compliance Risk</p>
                      <p className="text-3xl font-bold text-red-600 dark:text-red-400 mt-1">
                        ${result.annualRisk.toLocaleString()}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div className="bg-gray-50 dark:bg-slate-800/50 rounded-lg p-4 text-center">
                    <div className="text-2xl font-bold text-gray-900 dark:text-white">{result.certsAtRisk}</div>
                    <div className="text-xs text-gray-500 dark:text-gray-400 mt-1">Certifications at risk</div>
                  </div>
                  <div className="bg-gray-50 dark:bg-slate-800/50 rounded-lg p-4 text-center">
                    <div className="text-2xl font-bold text-gray-900 dark:text-white">{result.regulatoryBody}</div>
                    <div className="text-xs text-gray-500 dark:text-gray-400 mt-1">Primary regulator</div>
                  </div>
                </div>

                <div className="bg-blue-50 dark:bg-blue-500/10 border border-blue-200 dark:border-blue-500/20 rounded-lg p-5">
                  <div className="flex items-start gap-3">
                    <Shield className="h-6 w-6 text-blue-600 mt-0.5 shrink-0" />
                    <div>
                      <p className="text-sm font-medium text-blue-800 dark:text-blue-300">
                        CertTracker eliminates this risk for ${employees && parseInt(employees) <= 25 ? '49' : employees && parseInt(employees) <= 75 ? '99' : '149'}/month
                      </p>
                      <p className="text-xs text-blue-600 dark:text-blue-400 mt-1">
                        Automatic reminders 90 days before expiry. Audit-ready reports in seconds.
                      </p>
                      <Link href="/signup" className="inline-flex items-center gap-1 text-sm font-bold text-blue-700 dark:text-blue-400 mt-3 hover:text-blue-800 dark:hover:text-blue-300">
                        Start Free 14-Day Trial <ArrowRight className="h-4 w-4" />
                      </Link>
                    </div>
                  </div>
                </div>

                <p className="text-[10px] text-gray-400 dark:text-gray-500 mt-4 text-center">
                  Estimates based on published federal penalty schedules and industry average violation rates. Actual risk varies.
                </p>
              </div>
            )}
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}

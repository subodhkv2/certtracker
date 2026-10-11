'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Navbar } from '@/components/marketing/navbar'
import { Footer } from '@/components/marketing/footer'
import { PageHero, PageCTA, SoftCard, Pill } from '@/components/marketing/soft'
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

  const inputClass =
    'w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 shadow-soft outline-none transition focus:border-blue-400 focus:ring-4 focus:ring-blue-100 dark:border-white/15 dark:bg-slate-800 dark:text-white dark:focus:ring-blue-500/20'

  return (
    <>
      <Navbar />
      <main id="main-content">
        <PageHero
          pill={<Pill color="blue"><Calculator className="h-3.5 w-3.5" />Free tool · No signup required</Pill>}
          title="Compliance cost calculator"
          lede="Estimate your annual financial risk from expired or lapsed employee certifications."
          primaryCta={{ label: <>Start free trial<ArrowRight className="h-4 w-4" /></>, href: '/signup' }}
          secondaryCta={{ label: 'All free tools', href: '/tools' }}
        />

        <section className="bg-white py-16 dark:bg-slate-950 sm:py-20">
          <div className="mx-auto max-w-3xl px-4 sm:px-6">
            <SoftCard hover={false} className="p-6 shadow-soft-lg dark:bg-slate-900 dark:border-white/10 sm:p-9">
              <div className="space-y-5">
                <div>
                  <label htmlFor="calc-industry" className="mb-1.5 block text-sm font-bold text-slate-700 dark:text-slate-200">Industry</label>
                  <select
                    id="calc-industry"
                    value={industry}
                    onChange={(e) => setIndustry(e.target.value)}
                    className={inputClass}
                  >
                    <option value="">Select your industry</option>
                    {Object.entries(industryData).map(([key, data]) => (
                      <option key={key} value={key}>{data.name}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="calc-employees" className="mb-1.5 block text-sm font-bold text-slate-700 dark:text-slate-200">Number of Employees</label>
                  <input
                    id="calc-employees"
                    type="number"
                    value={employees}
                    onChange={(e) => setEmployees(e.target.value)}
                    placeholder="e.g. 25"
                    min="1"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label htmlFor="calc-method" className="mb-1.5 block text-sm font-bold text-slate-700 dark:text-slate-200">Current Tracking Method</label>
                  <select
                    id="calc-method"
                    value={method}
                    onChange={(e) => setMethod(e.target.value as TrackingMethod)}
                    className={inputClass}
                  >
                    <option value="none">No system / memory-based</option>
                    <option value="paper">Paper records / filing cabinet</option>
                    <option value="spreadsheet">Spreadsheet (Excel/Google Sheets)</option>
                  </select>
                </div>

                <button
                  onClick={calculate}
                  disabled={!industry || !employees}
                  className="w-full rounded-full bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 py-4 text-base font-bold text-white shadow-glow-blue transition-all hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:translate-y-0"
                >
                  Calculate My Risk
                </button>
              </div>

              {result && (
                <div className="mt-8 border-t border-slate-100 pt-8 dark:border-white/10">
                  <div className="rounded-[1.5rem] border border-rose-200 bg-rose-50 p-6 dark:border-rose-500/20 dark:bg-rose-500/10">
                    <div className="flex items-start gap-4">
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-rose-100 text-rose-600 dark:bg-rose-500/20">
                        <AlertTriangle className="h-5 w-5" />
                      </span>
                      <div>
                        <p className="text-sm font-bold text-rose-700 dark:text-rose-300">Estimated Annual Compliance Risk</p>
                        <p className="mt-1 text-4xl font-black tracking-tight text-rose-600 dark:text-rose-400">
                          ${result.annualRisk.toLocaleString()}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="mb-6 mt-5 grid grid-cols-2 gap-4">
                    <div className="rounded-[1.5rem] border border-slate-100 bg-slate-50 p-5 text-center dark:border-white/10 dark:bg-slate-800/50">
                      <div className="text-2xl font-black text-slate-900 dark:text-white">{result.certsAtRisk}</div>
                      <div className="mt-1 text-xs font-medium text-slate-500 dark:text-slate-400">Certifications at risk</div>
                    </div>
                    <div className="rounded-[1.5rem] border border-slate-100 bg-slate-50 p-5 text-center dark:border-white/10 dark:bg-slate-800/50">
                      <div className="text-2xl font-black text-slate-900 dark:text-white">{result.regulatoryBody}</div>
                      <div className="mt-1 text-xs font-medium text-slate-500 dark:text-slate-400">Primary regulator</div>
                    </div>
                  </div>

                  <div className="mesh-cta relative overflow-hidden rounded-[1.5rem] p-6">
                    <div className="relative flex items-start gap-4">
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-white/15 text-white">
                        <Shield className="h-5 w-5" />
                      </span>
                      <div>
                        <p className="text-sm font-bold text-white">
                          CertTracker eliminates this risk for ${employees && parseInt(employees) <= 25 ? '49' : employees && parseInt(employees) <= 75 ? '99' : '149'}/month
                        </p>
                        <p className="mt-1 text-xs leading-5 text-indigo-100">
                          Automatic reminders 90 days before expiry. Audit-ready reports in seconds.
                        </p>
                        <Link href="/signup" className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-sm font-bold text-indigo-700 transition-transform hover:-translate-y-0.5">
                          Start Free 14-Day Trial <ArrowRight className="h-4 w-4" />
                        </Link>
                      </div>
                    </div>
                  </div>

                  <p className="mt-4 text-center text-[11px] text-slate-400 dark:text-slate-500">
                    Estimates based on published federal penalty schedules and industry average violation rates. Actual risk varies.
                  </p>
                </div>
              )}
            </SoftCard>
          </div>
        </section>

        <PageCTA
          title="Turn that risk number into zero"
          copy="Automatic reminders at 90, 60, 30, 7, and 1 day before any certification expires — for your entire team."
          primaryLabel="Start free trial"
        />
      </main>
      <Footer />
    </>
  )
}

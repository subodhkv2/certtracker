'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Navbar } from '@/components/marketing/navbar'
import { Footer } from '@/components/marketing/footer'
import { Button } from '@/components/ui/button'
import { CalendarClock, CheckCircle, AlertTriangle, ArrowRight, Bell } from 'lucide-react'

const certTypes = [
  { name: 'CDL Class A/B', validityYears: 5, industry: 'Trucking' },
  { name: 'DOT Medical Card', validityYears: 2, industry: 'Trucking' },
  { name: 'HAZMAT Endorsement', validityYears: 5, industry: 'Trucking' },
  { name: 'OSHA 10-Hour', validityYears: 5, industry: 'Construction' },
  { name: 'OSHA 30-Hour', validityYears: 5, industry: 'Construction' },
  { name: 'Fall Protection', validityYears: 2, industry: 'Construction' },
  { name: 'Crane Operator (NCCCO)', validityYears: 5, industry: 'Construction' },
  { name: 'BLS/CPR', validityYears: 2, industry: 'Healthcare' },
  { name: 'ACLS', validityYears: 2, industry: 'Healthcare' },
  { name: 'Nursing License (RN/LPN)', validityYears: 2, industry: 'Healthcare' },
  { name: 'HIPAA Training', validityYears: 1, industry: 'Healthcare' },
  { name: 'Food Handler Permit', validityYears: 3, industry: 'Food Service' },
  { name: 'ServSafe Manager', validityYears: 5, industry: 'Food Service' },
  { name: 'Allergen Awareness', validityYears: 2, industry: 'Food Service' },
]

export default function ExpiryCheckerPage() {
  const [certIndex, setCertIndex] = useState('')
  const [issueDate, setIssueDate] = useState('')
  const [result, setResult] = useState<{
    certName: string
    expiryDate: Date
    daysUntil: number
    renewByDate: Date
    status: 'valid' | 'expiring' | 'expired'
  } | null>(null)

  function check() {
    if (certIndex === '' || !issueDate) return
    const cert = certTypes[parseInt(certIndex)]
    if (!cert) return

    const issue = new Date(issueDate)
    const expiry = new Date(issue)
    expiry.setFullYear(expiry.getFullYear() + cert.validityYears)

    const renewBy = new Date(expiry)
    renewBy.setDate(renewBy.getDate() - 90)

    const now = new Date()
    const daysUntil = Math.ceil((expiry.getTime() - now.getTime()) / (1000 * 60 * 60 * 24))

    let status: 'valid' | 'expiring' | 'expired' = 'valid'
    if (daysUntil < 0) status = 'expired'
    else if (daysUntil <= 90) status = 'expiring'

    setResult({
      certName: cert.name,
      expiryDate: expiry,
      daysUntil,
      renewByDate: renewBy,
      status,
    })
  }

  const statusConfig = {
    valid: { bg: 'bg-green-50 dark:bg-green-500/10 border-green-200 dark:border-green-500/20', text: 'text-green-700 dark:text-green-400', icon: CheckCircle, label: 'Valid' },
    expiring: { bg: 'bg-yellow-50 dark:bg-yellow-500/10 border-yellow-200 dark:border-yellow-500/20', text: 'text-yellow-700 dark:text-yellow-400', icon: AlertTriangle, label: 'Expiring Soon' },
    expired: { bg: 'bg-red-50 dark:bg-red-500/10 border-red-200 dark:border-red-500/20', text: 'text-red-700 dark:text-red-400', icon: AlertTriangle, label: 'Expired' },
  }

  return (
    <>
      <Navbar />
      <main className="py-16 bg-gradient-to-b from-emerald-50 to-white dark:from-slate-900 dark:to-slate-900 min-h-screen">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <div className="inline-flex p-3 rounded-lg bg-emerald-100 dark:bg-emerald-500/10 text-emerald-600 mb-4">
              <CalendarClock className="h-8 w-8" />
            </div>
            <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white">
              Certification Expiry Checker
            </h1>
            <p className="mt-3 text-lg text-gray-600 dark:text-gray-300 max-w-xl mx-auto">
              Find out when a certification expires and when to start the renewal process.
            </p>
          </div>

          <div className="bg-white dark:bg-slate-900 rounded-xl shadow-lg border border-gray-200 dark:border-white/10 p-6 sm:p-8">
            <div className="space-y-5">
              <div>
                <label htmlFor="cert-type" className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-1.5">Certification Type</label>
                <select
                  id="cert-type"
                  value={certIndex}
                  onChange={(e) => setCertIndex(e.target.value)}
                  className="w-full border border-gray-300 dark:border-white/15 rounded-lg px-3 py-2.5 text-sm focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 dark:bg-slate-800 dark:text-white"
                >
                  <option value="">Select a certification</option>
                  {certTypes.map((cert, i) => (
                    <option key={cert.name} value={i}>
                      {cert.name} ({cert.industry})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="issue-date" className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-1.5">Issue Date</label>
                <input
                  id="issue-date"
                  type="date"
                  value={issueDate}
                  onChange={(e) => setIssueDate(e.target.value)}
                  className="w-full border border-gray-300 dark:border-white/15 rounded-lg px-3 py-2.5 text-sm focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 dark:bg-slate-800 dark:text-white"
                />
              </div>

              <Button
                onClick={check}
                className="w-full py-5 text-base bg-emerald-600 hover:bg-emerald-700"
                disabled={certIndex === '' || !issueDate}
              >
                Check Expiry Date
              </Button>
            </div>

            {result && (() => {
              const config = statusConfig[result.status]
              const StatusIcon = config.icon
              return (
                <div className="mt-8 pt-6 border-t border-gray-200 dark:border-white/10">
                  <div className={`${config.bg} border rounded-lg p-5 mb-6`}>
                    <div className="flex items-start gap-3">
                      <StatusIcon className={`h-6 w-6 ${config.text} mt-0.5 shrink-0`} />
                      <div>
                        <p className={`text-sm font-medium ${config.text}`}>{result.certName}</p>
                        <p className={`text-2xl font-bold ${config.text} mt-1`}>
                          {result.status === 'expired'
                            ? `Expired ${Math.abs(result.daysUntil)} days ago`
                            : `Expires in ${result.daysUntil} days`
                          }
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4 mb-6">
                    <div className="bg-gray-50 dark:bg-slate-800/50 rounded-lg p-4 text-center">
                      <div className="text-sm font-bold text-gray-900 dark:text-white">
                        {result.expiryDate.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
                      </div>
                      <div className="text-xs text-gray-500 dark:text-gray-400 mt-1">Expiration date</div>
                    </div>
                    <div className="bg-gray-50 dark:bg-slate-800/50 rounded-lg p-4 text-center">
                      <div className="text-sm font-bold text-gray-900 dark:text-white">
                        {result.renewByDate.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
                      </div>
                      <div className="text-xs text-gray-500 dark:text-gray-400 mt-1">Start renewal by</div>
                    </div>
                  </div>

                  <div className="bg-blue-50 dark:bg-blue-500/10 border border-blue-200 dark:border-blue-500/20 rounded-lg p-5">
                    <div className="flex items-start gap-3">
                      <Bell className="h-6 w-6 text-blue-600 mt-0.5 shrink-0" />
                      <div>
                        <p className="text-sm font-medium text-blue-800 dark:text-blue-300">
                          Want automatic reminders?
                        </p>
                        <p className="text-xs text-blue-600 dark:text-blue-400 mt-1">
                          CertTracker sends alerts at 90, 60, 30, 7, and 1 day before expiry for all your employee certifications.
                        </p>
                        <Link href="/signup" className="inline-flex items-center gap-1 text-sm font-bold text-blue-700 dark:text-blue-400 mt-3 hover:text-blue-800 dark:hover:text-blue-300">
                          Start Free 14-Day Trial <ArrowRight className="h-4 w-4" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              )
            })()}
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}

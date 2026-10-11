'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Navbar } from '@/components/marketing/navbar'
import { Footer } from '@/components/marketing/footer'
import { PageHero, PageCTA, SoftCard, Pill } from '@/components/marketing/soft'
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
    valid: { panel: 'border-emerald-200 bg-emerald-50 dark:border-emerald-500/20 dark:bg-emerald-500/10', text: 'text-emerald-700 dark:text-emerald-400', icon: CheckCircle, label: 'Valid' },
    expiring: { panel: 'border-amber-200 bg-amber-50 dark:border-amber-500/20 dark:bg-amber-500/10', text: 'text-amber-700 dark:text-amber-400', icon: AlertTriangle, label: 'Expiring Soon' },
    expired: { panel: 'border-rose-200 bg-rose-50 dark:border-rose-500/20 dark:bg-rose-500/10', text: 'text-rose-700 dark:text-rose-400', icon: AlertTriangle, label: 'Expired' },
  }

  const inputClass =
    'w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 shadow-soft outline-none transition focus:border-emerald-400 focus:ring-4 focus:ring-emerald-100 dark:border-white/15 dark:bg-slate-800 dark:text-white dark:focus:ring-emerald-500/20'

  return (
    <>
      <Navbar />
      <main id="main-content">
        <PageHero
          pill={<Pill color="emerald"><CalendarClock className="h-3.5 w-3.5" />Free tool · No signup required</Pill>}
          title="Certification expiry checker"
          lede="Find out when a certification expires and when to start the renewal process."
          primaryCta={{ label: <>Start free trial<ArrowRight className="h-4 w-4" /></>, href: '/signup' }}
          secondaryCta={{ label: 'All free tools', href: '/tools' }}
        />

        <section className="bg-white py-16 dark:bg-slate-950 sm:py-20">
          <div className="mx-auto max-w-3xl px-4 sm:px-6">
            <SoftCard hover={false} className="p-6 shadow-soft-lg dark:bg-slate-900 dark:border-white/10 sm:p-9">
              <div className="space-y-5">
                <div>
                  <label htmlFor="cert-type" className="mb-1.5 block text-sm font-bold text-slate-700 dark:text-slate-200">Certification Type</label>
                  <select
                    id="cert-type"
                    value={certIndex}
                    onChange={(e) => setCertIndex(e.target.value)}
                    className={inputClass}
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
                  <label htmlFor="issue-date" className="mb-1.5 block text-sm font-bold text-slate-700 dark:text-slate-200">Issue Date</label>
                  <input
                    id="issue-date"
                    type="date"
                    value={issueDate}
                    onChange={(e) => setIssueDate(e.target.value)}
                    className={inputClass}
                  />
                </div>

                <button
                  onClick={check}
                  disabled={certIndex === '' || !issueDate}
                  className="w-full rounded-full bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600 py-4 text-base font-bold text-white shadow-soft transition-all hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:translate-y-0"
                >
                  Check Expiry Date
                </button>
              </div>

              {result && (() => {
                const config = statusConfig[result.status]
                const StatusIcon = config.icon
                return (
                  <div className="mt-8 border-t border-slate-100 pt-8 dark:border-white/10">
                    <div className={`rounded-[1.5rem] border p-6 ${config.panel}`}>
                      <div className="flex items-start gap-4">
                        <StatusIcon className={`h-7 w-7 ${config.text} mt-0.5 shrink-0`} />
                        <div>
                          <p className={`text-sm font-bold ${config.text}`}>{result.certName} · {config.label}</p>
                          <p className={`mt-1 text-3xl font-black tracking-tight ${config.text}`}>
                            {result.status === 'expired'
                              ? `Expired ${Math.abs(result.daysUntil)} days ago`
                              : `Expires in ${result.daysUntil} days`
                            }
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="mb-6 mt-5 grid grid-cols-2 gap-4">
                      <div className="rounded-[1.5rem] border border-slate-100 bg-slate-50 p-5 text-center dark:border-white/10 dark:bg-slate-800/50">
                        <div className="text-sm font-black text-slate-900 dark:text-white">
                          {result.expiryDate.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
                        </div>
                        <div className="mt-1 text-xs font-medium text-slate-500 dark:text-slate-400">Expiration date</div>
                      </div>
                      <div className="rounded-[1.5rem] border border-slate-100 bg-slate-50 p-5 text-center dark:border-white/10 dark:bg-slate-800/50">
                        <div className="text-sm font-black text-slate-900 dark:text-white">
                          {result.renewByDate.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
                        </div>
                        <div className="mt-1 text-xs font-medium text-slate-500 dark:text-slate-400">Start renewal by</div>
                      </div>
                    </div>

                    <div className="mesh-cta relative overflow-hidden rounded-[1.5rem] p-6">
                      <div className="relative flex items-start gap-4">
                        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-white/15 text-white">
                          <Bell className="h-5 w-5" />
                        </span>
                        <div>
                          <p className="text-sm font-bold text-white">
                            Want automatic reminders?
                          </p>
                          <p className="mt-1 text-xs leading-5 text-indigo-100">
                            CertTracker sends alerts at 90, 60, 30, 7, and 1 day before expiry for all your employee certifications.
                          </p>
                          <Link href="/signup" className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-sm font-bold text-indigo-700 transition-transform hover:-translate-y-0.5">
                            Start Free 14-Day Trial <ArrowRight className="h-4 w-4" />
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                )
              })()}
            </SoftCard>
          </div>
        </section>

        <PageCTA
          title="Never calculate an expiry date again"
          copy="CertTracker tracks every certification, computes every renewal date, and reminds you automatically."
          primaryLabel="Start free trial"
        />
      </main>
      <Footer />
    </>
  )
}

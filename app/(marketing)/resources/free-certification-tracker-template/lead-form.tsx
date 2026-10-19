'use client'

import { useState } from 'react'
import { Download, Loader2, CheckCircle2, FileSpreadsheet } from 'lucide-react'

const DOWNLOAD_URL = '/templates/certification-tracker-template.xlsx'

export function LeadForm() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [company, setCompany] = useState('')
  const [status, setStatus] = useState<'idle' | 'sending' | 'done' | 'error'>('idle')
  const [error, setError] = useState('')

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    setStatus('sending')
    setError('')
    try {
      const res = await fetch('/api/lead-capture', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, company, source: 'free-certification-tracker-template' }),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error || 'Something went wrong')
      setStatus('done')
      // Trigger the download immediately after a successful capture
      const a = document.createElement('a')
      a.href = DOWNLOAD_URL
      a.download = 'certification-tracker-template.xlsx'
      document.body.appendChild(a)
      a.click()
      a.remove()
    } catch (err) {
      setStatus('error')
      setError(err instanceof Error ? err.message : 'Something went wrong')
    }
  }

  if (status === 'done') {
    return (
      <div className="rounded-[1.75rem] border border-emerald-200 bg-emerald-50/70 p-8 text-center dark:border-emerald-500/20 dark:bg-emerald-500/10">
        <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-600 dark:bg-emerald-500/15">
          <CheckCircle2 className="h-7 w-7" />
        </span>
        <h3 className="mt-4 text-xl font-extrabold text-slate-900 dark:text-white">Your template is downloading</h3>
        <p className="mt-2 text-sm leading-6 text-slate-500 dark:text-slate-400">
          If the download didn&apos;t start,{' '}
          <a href={DOWNLOAD_URL} download className="font-bold text-emerald-700 underline dark:text-emerald-300">
            click here to download it again
          </a>
          .
        </p>
        <div className="mt-6 rounded-2xl bg-white p-5 text-left dark:bg-slate-900">
          <p className="font-bold text-slate-900 dark:text-white">Tired of manual spreadsheets?</p>
          <p className="mt-1.5 text-sm leading-6 text-slate-500 dark:text-slate-400">
            CertTracker automates all of this — automatic email &amp; SMS reminders before anything expires,
            one-click audit reports, employee self-upload, and AI cert scanning. No more formula maintenance.
          </p>
          <a
            href="/signup"
            className="mt-4 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-blue-600 to-violet-600 px-6 py-3 text-sm font-bold text-white shadow-soft transition-transform hover:-translate-y-0.5"
          >
            Try CertTracker free <span aria-hidden>→</span>
          </a>
          <p className="mt-2 text-xs text-slate-400">14-day free trial · No credit card required</p>
        </div>
      </div>
    )
  }

  return (
    <form onSubmit={onSubmit} className="rounded-[1.75rem] border border-slate-200/80 bg-white p-6 shadow-soft dark:border-white/10 dark:bg-slate-900 sm:p-8">
      <div className="flex items-center gap-4">
        <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-600 dark:bg-emerald-500/15">
          <FileSpreadsheet className="h-6 w-6" />
        </span>
        <div>
          <p className="font-bold text-slate-900 dark:text-white">Get the free Excel template</p>
          <p className="text-sm text-slate-500 dark:text-slate-400">XLSX with auto-calculating status · 5 sample rows</p>
        </div>
      </div>

      <div className="mt-6 space-y-4">
        <div>
          <label htmlFor="lead-name" className="mb-1.5 block text-sm font-bold text-slate-700 dark:text-slate-200">Your name</label>
          <input
            id="lead-name" type="text" required minLength={2} value={name}
            onChange={(e) => setName(e.target.value)} placeholder="Jordan Lee"
            className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition-colors placeholder:text-slate-400 focus:border-indigo-400 dark:border-white/10 dark:bg-slate-800 dark:text-white"
          />
        </div>
        <div>
          <label htmlFor="lead-email" className="mb-1.5 block text-sm font-bold text-slate-700 dark:text-slate-200">Work email</label>
          <input
            id="lead-email" type="email" required value={email}
            onChange={(e) => setEmail(e.target.value)} placeholder="you@company.com"
            className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition-colors placeholder:text-slate-400 focus:border-indigo-400 dark:border-white/10 dark:bg-slate-800 dark:text-white"
          />
        </div>
        <div>
          <label htmlFor="lead-company" className="mb-1.5 block text-sm font-bold text-slate-700 dark:text-slate-200">Company</label>
          <input
            id="lead-company" type="text" required minLength={2} value={company}
            onChange={(e) => setCompany(e.target.value)} placeholder="Acme Trucking LLC"
            className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition-colors placeholder:text-slate-400 focus:border-indigo-400 dark:border-white/10 dark:bg-slate-800 dark:text-white"
          />
        </div>
      </div>

      {status === 'error' && (
        <p className="mt-4 rounded-2xl bg-rose-50 px-4 py-3 text-sm font-semibold text-rose-600 dark:bg-rose-500/10 dark:text-rose-300">{error}</p>
      )}

      <button
        type="submit" disabled={status === 'sending'}
        className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-emerald-600 to-teal-600 px-6 py-4 text-base font-extrabold text-white shadow-soft-lg transition-transform hover:-translate-y-0.5 disabled:opacity-60"
      >
        {status === 'sending' ? <Loader2 className="h-5 w-5 animate-spin" /> : <Download className="h-5 w-5" />}
        {status === 'sending' ? 'Preparing your download…' : 'Download free template'}
      </button>
      <p className="mt-4 text-center text-xs leading-5 text-slate-400 dark:text-slate-500">
        We&apos;ll email you the template link too. No spam — unsubscribe anytime.
      </p>
    </form>
  )
}

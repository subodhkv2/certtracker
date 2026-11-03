'use client'

import { useState } from 'react'

export function RefundRequestForm() {
  const [email, setEmail] = useState('')
  const [orderRef, setOrderRef] = useState('')
  const [reason, setReason] = useState('')
  const [sending, setSending] = useState(false)
  const [msg, setMsg] = useState('')

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setSending(true)
    setMsg('')
    try {
      const res = await fetch('/api/support/refund-request', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, orderRef, reason }),
      })
      const data = await res.json()
      if (!res.ok) {
        setMsg(data.error || 'Could not send your request. Please email support@getcerttracker.com instead.')
      } else {
        setMsg('Request sent. Our support team will reply to your email within 5–10 business days.')
        setEmail('')
        setOrderRef('')
        setReason('')
      }
    } catch {
      setMsg('Could not send your request. Please email support@getcerttracker.com instead.')
    }
    setSending(false)
  }

  return (
    <form onSubmit={handleSubmit} className="mt-6 space-y-3 rounded-2xl border border-slate-200/70 bg-white p-5 dark:border-white/10 dark:bg-slate-900">
      <p className="text-sm font-bold text-slate-800 dark:text-slate-100">Request a refund online</p>
      <input
        type="email"
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Account email address"
        className="h-11 w-full rounded-xl border border-slate-200 px-4 text-sm dark:border-white/15 dark:bg-slate-800"
      />
      <input
        value={orderRef}
        onChange={(e) => setOrderRef(e.target.value)}
        placeholder="Subscription or invoice reference (optional)"
        className="h-11 w-full rounded-xl border border-slate-200 px-4 text-sm dark:border-white/15 dark:bg-slate-800"
      />
      <textarea
        value={reason}
        onChange={(e) => setReason(e.target.value)}
        placeholder="Reason for your refund request (optional)"
        maxLength={500}
        rows={3}
        className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm dark:border-white/15 dark:bg-slate-800"
      />
      <button
        type="submit"
        disabled={sending}
        className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-blue-600 to-violet-600 px-6 py-2.5 text-sm font-bold text-white disabled:opacity-70"
      >
        {sending ? 'Sending…' : 'Send refund request'}
      </button>
      {msg && <p className="text-sm text-slate-500 dark:text-slate-400">{msg}</p>}
    </form>
  )
}

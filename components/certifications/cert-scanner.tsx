'use client'

import { useRef, useState } from 'react'
import { ScanLine, Loader2, CheckCircle2, AlertTriangle, X } from 'lucide-react'
import { DashButton, DashGhostButton } from '@/components/dashboard/ui'
import { cn } from '@/lib/utils'

export type ScanResult = {
  expiryDate: string | null
  issueDate: string | null
  certTypeId: string | null
  certTypeName: string | null
  confidence: number
  allDates: string[]
  text: string
}

export function CertScanner({ onUseResult, onClose }: {
  onUseResult: (result: ScanResult) => void
  onClose: () => void
}) {
  const fileRef = useRef<HTMLInputElement>(null)
  const [scanning, setScanning] = useState(false)
  const [result, setResult] = useState<ScanResult | null>(null)
  const [error, setError] = useState('')

  const handleFile = async (file: File) => {
    setScanning(true)
    setError('')
    setResult(null)
    try {
      // Parse a response safely: a timed-out serverless function returns
      // HTML, not JSON, and res.json() on HTML throws a cryptic
      // "Unexpected token" error. Surface a human message instead.
      const parseJson = async (res: Response) => {
        const text = await res.text()
        try {
          return JSON.parse(text)
        } catch {
          throw new Error(res.ok ? 'Scan failed' : 'Scan timed out on the server. Please try again or enter the details manually.')
        }
      }

      // Primary path: OCR in the browser. Server-side tesseract workers
      // time out on Vercel (live test 2026-11-03: >90s, then HTML error),
      // while browser OCR has no server timeout.
      try {
        const { createWorker } = await import('tesseract.js')
        const worker = await createWorker('eng')
        try {
          const { data } = await worker.recognize(file)
          const ocrText: string = data?.text || ''
          if (!ocrText.trim()) throw new Error('No text found in the image. Try a clearer photo.')
          const res = await fetch('/api/scan-cert', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ text: ocrText }),
          })
          const dataJson = await parseJson(res)
          if (!res.ok) throw new Error(dataJson.error || 'Scan failed')
          setResult({ ...dataJson.extracted, text: ocrText })
          return
        } finally {
          await worker.terminate().catch(() => {})
        }
      } catch (clientErr) {
        // Fall through to the server OCR path below, unless the client
        // already produced a user-facing error from a successful OCR.
        if (clientErr instanceof Error && /No text found/.test(clientErr.message)) throw clientErr
        // Otherwise try server OCR as a fallback.
      }

      const form = new FormData()
      form.append('file', file)
      const res = await fetch('/api/scan-cert', { method: 'POST', body: form })
      const data = await parseJson(res)
      if (!res.ok) throw new Error(data.error || 'Scan failed')
      setResult(data.extracted)
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Scan failed')
    } finally {
      setScanning(false)
    }
  }

  return (
    <div className="space-y-5">
      <div className="flex items-start justify-between">
        <div>
          <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <ScanLine className="h-5 w-5 text-blue-500" />
            Scan Certificate
          </h3>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Take a photo of any certificate — we&apos;ll read the dates and cert type for you.
          </p>
        </div>
        <button
          onClick={onClose}
          className="rounded-full p-1.5 text-slate-400 hover:text-slate-600 hover:bg-slate-100 dark:hover:bg-white/10"
          aria-label="Close scanner"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      {!result && !scanning && (
        <button
          onClick={() => fileRef.current?.click()}
          className="w-full rounded-3xl border-2 border-dashed border-slate-200 dark:border-white/15 bg-slate-50/50 dark:bg-white/5 p-10 text-center hover:border-blue-400 hover:bg-blue-50/50 dark:hover:bg-blue-950/20 transition-all group"
        >
          <ScanLine className="h-10 w-10 mx-auto text-slate-300 group-hover:text-blue-400 transition-colors" />
          <p className="mt-3 font-semibold text-slate-700 dark:text-slate-200">
            Tap to take a photo or upload
          </p>
          <p className="text-xs text-slate-400 mt-1">JPEG, PNG or WebP — max 10MB</p>
        </button>
      )}
      <input
        ref={fileRef}
        type="file"
        accept="image/jpeg,image/png,image/webp"
        capture="environment"
        className="hidden"
        onChange={(e) => {
          const f = e.target.files?.[0]
          if (f) handleFile(f)
          e.target.value = ''
        }}
      />

      {scanning && (
        <div className="rounded-3xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200/60 dark:border-blue-800/40 p-8 text-center">
          <Loader2 className="h-8 w-8 mx-auto text-blue-500 animate-spin" />
          <p className="mt-3 font-medium text-slate-700 dark:text-slate-200">Reading your certificate…</p>
          <p className="text-xs text-slate-400 mt-1">This usually takes 5–10 seconds</p>
        </div>
      )}

      {error && (
        <div className="rounded-2xl bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-800 text-red-700 dark:text-red-300 px-4 py-3 text-sm flex items-start gap-2">
          <AlertTriangle className="h-4 w-4 shrink-0 mt-0.5" />
          <span>{error}</span>
        </div>
      )}

      {result && (
        <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
          <div className={cn(
            'rounded-2xl border px-4 py-3 flex items-center gap-3',
            result.confidence >= 60
              ? 'bg-green-50 dark:bg-green-950/30 border-green-200 dark:border-green-800'
              : 'bg-amber-50 dark:bg-amber-950/30 border-amber-200 dark:border-amber-800'
          )}>
            <CheckCircle2 className={cn(
              'h-5 w-5 shrink-0',
              result.confidence >= 60 ? 'text-green-500' : 'text-amber-500'
            )} />
            <div className="text-sm">
              <span className="font-semibold">
                {result.confidence >= 60 ? 'Looks good!' : 'Please review —'}
              </span>{' '}
              <span className="text-slate-600 dark:text-slate-300">
                confidence {result.confidence}%. Always double-check the dates.
              </span>
            </div>
          </div>

          <dl className="rounded-2xl border border-slate-200 dark:border-white/10 divide-y divide-slate-100 dark:divide-white/5 overflow-hidden">
            <div className="flex justify-between px-4 py-3 bg-white dark:bg-white/5">
              <dt className="text-sm text-slate-500">Certification</dt>
              <dd className="text-sm font-semibold text-right">{result.certTypeName || '—'}</dd>
            </div>
            <div className="flex justify-between px-4 py-3 bg-white dark:bg-white/5">
              <dt className="text-sm text-slate-500">Expiry date</dt>
              <dd className="text-sm font-semibold text-right">{result.expiryDate || '—'}</dd>
            </div>
            <div className="flex justify-between px-4 py-3 bg-white dark:bg-white/5">
              <dt className="text-sm text-slate-500">Issue date</dt>
              <dd className="text-sm font-semibold text-right">{result.issueDate || '—'}</dd>
            </div>
          </dl>

          <div className="flex gap-3">
            <DashButton
              onClick={() => onUseResult(result)}
              className="flex-1"
            >
              <CheckCircle2 className="h-4 w-4" />
              Use these details
            </DashButton>
            <DashGhostButton onClick={() => { setResult(null); fileRef.current?.click() }}>
              Rescan
            </DashGhostButton>
          </div>
        </div>
      )}
    </div>
  )
}

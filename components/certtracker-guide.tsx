'use client'

import { FormEvent, useMemo, useState } from 'react'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { ChevronRight, MessageCircle, Send, Sparkles, X } from 'lucide-react'

type GuideAnswer = {
  title: string
  body: string
  href?: string
  action?: string
}

const answers: Record<string, GuideAnswer> = {
  certifications: {
    title: 'Keep every credential current',
    body: 'Track issue and expiry dates, store supporting documents, and send reminders before credentials expire.',
    href: '/demo?view=certifications',
    action: 'See certification tracking',
  },
  training: {
    title: 'Manage training from assignment to completion',
    body: 'Create courses, schedule classes, assign employees, record attendance, and keep a complete learning history.',
    href: '/demo?view=training',
    action: 'Explore training management',
  },
  audits: {
    title: 'Be ready when records are requested',
    body: 'Use status dashboards, compliance reports, CSV exports, and employee histories to assemble evidence quickly.',
    href: '/demo?view=matrix',
    action: 'Open the compliance demo',
  },
  hospitality: {
    title: 'Built for hotel operations',
    body: 'Track food safety, alcohol service, CPR, security, onboarding, and department training across hotel teams.',
    href: '/hospitality',
    action: 'See hospitality workflows',
  },
  pricing: {
    title: 'Choose by team size',
    body: 'Starter supports up to 50 employees. Pro supports up to 200 and adds training management. Business supports unlimited employees and multiple locations.',
    href: '/pricing',
    action: 'Compare plans',
  },
}

const prompts = [
  ['certifications', 'Track certifications'],
  ['training', 'Manage training & classes'],
  ['audits', 'Prepare for an audit'],
  ['hospitality', 'Run hotel compliance'],
  ['pricing', 'Choose a plan'],
] as const

function matchAnswer(input: string): GuideAnswer {
  const value = input.toLowerCase()
  if (/hotel|hospitality|food|restaurant/.test(value)) return answers.hospitality
  if (/training|class|course|learning|attendance/.test(value)) return answers.training
  if (/audit|report|matrix|compliance/.test(value)) return answers.audits
  if (/price|pricing|plan|cost|employee/.test(value)) return answers.pricing
  if (/cert|licen[cs]e|expiry|expire|renew/.test(value)) return answers.certifications
  return {
    title: 'I can guide you through CertTracker',
    body: 'Choose a topic below, explore the interactive demo, or email support for a question that needs a person.',
    href: '/demo',
    action: 'Explore the interactive demo',
  }
}

export function CertTrackerGuide() {
  const pathname = usePathname()
  const router = useRouter()
  const [open, setOpen] = useState(false)
  const [input, setInput] = useState('')
  const [answerKey, setAnswerKey] = useState<string | null>(null)
  const [customAnswer, setCustomAnswer] = useState<GuideAnswer | null>(null)

  const answer = useMemo(() => customAnswer || (answerKey ? answers[answerKey] : null), [answerKey, customAnswer])
  const signedIn = ['/dashboard', '/employees', '/certifications', '/training', '/compliance-matrix', '/reports', '/calendar', '/settings'].some((path) => pathname.startsWith(path))

  // In-app destinations for the guide's topics. The public demo links
  // (/demo?view=…, /hospitality, /pricing) are only correct for signed-out
  // visitors; a signed-in user must stay inside the app.
  const inAppRoutes: Record<string, string> = {
    certifications: '/certifications',
    training: '/training',
    audits: '/compliance-matrix',
    hospitality: '/compliance-packs',
    pricing: '/settings#billing',
  }

  // Item 1: when signed in, the answer card links to the in-app page
  // instead of the public demo. Hospitality has no in-app page of its
  // own — the industry packs page is the closest in-app equivalent.
  const resolvedAnswer = useMemo(() => {
    if (!answer || !signedIn) return answer
    const inApp: Record<string, { href: string; action?: string; body?: string }> = {
      '/demo?view=certifications': { href: '/certifications' },
      '/demo?view=training': { href: '/training' },
      '/demo?view=matrix': { href: '/compliance-matrix', action: 'Open the compliance matrix' },
      '/hospitality': { href: '/compliance-packs', action: 'See industry packs' },
      '/pricing': { href: '/settings#billing' },
      '/demo': { href: '/dashboard', action: 'Open your dashboard', body: 'Choose a topic below, open your dashboard, or email support for a question that needs a person.' },
    }
    const mapped = answer.href ? inApp[answer.href] : undefined
    return mapped ? { ...answer, ...mapped } : answer
  }, [answer, signedIn])

  function choose(key: string) {
    // Item 2: signed-in quick links navigate straight to the in-app
    // page (and close the panel). Signed-out visitors keep the old
    // behaviour — the answer card with its public demo link.
    if (signedIn) {
      const href = inAppRoutes[key]
      if (href) {
        setOpen(false)
        router.push(href)
        return
      }
    }
    setCustomAnswer(null)
    setAnswerKey(key)
  }

  function submit(event: FormEvent) {
    event.preventDefault()
    if (!input.trim()) return
    setAnswerKey(null)
    setCustomAnswer(matchAnswer(input))
    setInput('')
  }

  return (
    <div className="fixed bottom-5 right-5 z-[80]">
      {open && (
        <div className="mb-3 flex h-[min(620px,calc(100vh-7rem))] w-[min(390px,calc(100vw-2rem))] flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl shadow-slate-900/20 dark:border-white/10 dark:bg-slate-900">
          <div className="relative overflow-hidden bg-slate-950 px-5 py-5 text-white">
            <div className="absolute -right-8 -top-10 h-32 w-32 rounded-full bg-blue-500/30 blur-2xl" />
            <div className="relative flex items-start justify-between gap-4">
              <div className="flex gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-blue-500 shadow-lg shadow-blue-500/25">
                  <Sparkles className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-semibold">CertTracker Guide</p>
                  <p className="mt-0.5 text-xs text-slate-300">Self-service product assistant</p>
                </div>
              </div>
              <button onClick={() => setOpen(false)} className="rounded-lg p-1.5 text-slate-300 transition hover:bg-white/10 hover:text-white" aria-label="Close product guide">
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="flex-1 space-y-4 overflow-y-auto px-5 py-5">
            <div className="rounded-2xl rounded-tl-md bg-slate-100 p-4 text-sm leading-6 text-slate-700 dark:bg-slate-800 dark:text-slate-200">
              {signedIn
                ? 'Tell me what you want to accomplish and I’ll take you to the right workflow.'
                : 'What would you like to manage? I can explain the product and show you a working example.'}
            </div>

            {resolvedAnswer && (
              <div className="rounded-2xl border border-blue-100 bg-blue-50/70 p-4 dark:border-blue-500/20 dark:bg-blue-500/10">
                <p className="font-semibold text-slate-900 dark:text-white">{resolvedAnswer.title}</p>
                <p className="mt-1.5 text-sm leading-6 text-slate-600 dark:text-slate-300">{resolvedAnswer.body}</p>
                {resolvedAnswer.href && (
                  <Link href={resolvedAnswer.href} onClick={() => setOpen(false)} className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-blue-700 hover:text-blue-800 dark:text-blue-400">
                    {resolvedAnswer.action}<ChevronRight className="h-4 w-4" />
                  </Link>
                )}
              </div>
            )}

            <div className="space-y-2">
              {prompts.map(([key, label]) => (
                <button key={key} onClick={() => choose(key)} className="flex w-full items-center justify-between rounded-xl border border-slate-200 px-3.5 py-3 text-left text-sm font-medium text-slate-700 transition hover:border-blue-300 hover:bg-blue-50/60 dark:border-white/10 dark:text-slate-200 dark:hover:border-blue-500/40 dark:hover:bg-blue-500/10">
                  {label}<ChevronRight className="h-4 w-4 text-slate-400" />
                </button>
              ))}
            </div>
          </div>

          <form onSubmit={submit} className="border-t border-slate-200 p-3 dark:border-white/10">
            <div className="flex items-center gap-2 rounded-2xl bg-slate-100 p-1.5 dark:bg-slate-800">
              <input value={input} onChange={(event) => setInput(event.target.value)} placeholder="Ask about features, pricing, or setup…" className="min-w-0 flex-1 bg-transparent px-2.5 py-2 text-sm outline-none placeholder:text-slate-400" aria-label="Ask CertTracker Guide" />
              <button type="submit" className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-600 text-white transition hover:bg-blue-700" aria-label="Send question">
                <Send className="h-4 w-4" />
              </button>
            </div>
            <p className="mt-2 text-center text-[11px] text-slate-400">Curated product guidance · Support available by email</p>
          </form>
        </div>
      )}

      <button onClick={() => setOpen((value) => !value)} className="group flex items-center gap-2 rounded-full bg-slate-950 px-4 py-3 text-sm font-semibold text-white shadow-xl shadow-slate-900/25 transition hover:-translate-y-0.5 hover:bg-blue-700 dark:bg-blue-600 dark:hover:bg-blue-500" aria-label={open ? 'Close CertTracker Guide' : 'Open CertTracker Guide'}>
        {open ? <X className="h-5 w-5" /> : <MessageCircle className="h-5 w-5" />}
        <span className="hidden sm:inline">Ask CertTracker</span>
      </button>
    </div>
  )
}

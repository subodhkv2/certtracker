'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import {
  PageHeader,
  DashCard,
  CardTitle,
  EmptyState,
} from '@/components/dashboard/ui'
import {
  CheckCircle2, Circle, Sparkles, ChevronDown,
  Loader2, ShieldCheck, ArrowRight,
} from 'lucide-react'
import { cn } from '@/lib/utils'

type PackItem = {
  certTypeId: string
  name: string
  description: string
  typicalValidityMonths: number | null
  isRequired: boolean
  notes: string | null
  tracked: boolean
}

type Pack = {
  id: string
  industry: string
  slug: string
  name: string
  description: string
  isCompanyIndustry: boolean
  appliedAt: string | null
  coverage: { requiredTotal: number; requiredTracked: number; total: number }
  items: PackItem[]
}

const industryEmoji: Record<string, string> = {
  trucking: '🚛',
  construction: '🏗️',
  healthcare: '🏥',
  food_service: '🍽️',
  manufacturing: '🏭',
  other: '📦',
}

export default function CompliancePacksPage() {
  const [packs, setPacks] = useState<Pack[]>([])
  const [loading, setLoading] = useState(true)
  const [applying, setApplying] = useState<string | null>(null)
  const [expanded, setExpanded] = useState<string | null>(null)
  const [error, setError] = useState('')

  const fetchPacks = async (): Promise<Pack[]> => {
    const res = await fetch('/api/compliance-packs')
    const data = await res.json()
    if (!res.ok) throw new Error(data.error || 'Failed to load packs')
    return data.packs || []
  }

  useEffect(() => {
    let cancelled = false
    async function init() {
      try {
        const list = await fetchPacks()
        if (cancelled) return
        setPacks(list)
        // Auto-expand the company's industry pack
        const mine = list.find(p => p.isCompanyIndustry)
        if (mine) setExpanded(mine.id)
      } catch (e) {
        if (!cancelled) setError(e instanceof Error ? e.message : 'Failed to load packs')
      } finally {
        if (!cancelled) setLoading(false)
      }
    }
    init()
    return () => { cancelled = true }
  }, [])

  const applyPack = async (packId: string) => {
    setApplying(packId)
    try {
      const res = await fetch('/api/compliance-packs/apply', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ packId }),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error || 'Failed to apply pack')
      setPacks(await fetchPacks())
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Failed to apply pack')
    } finally {
      setApplying(null)
    }
  }

  if (loading) {
    return (
      <div className="space-y-6">
        <PageHeader title="Compliance Packs" description="One-click industry compliance templates" />
        <div className="grid gap-4 md:grid-cols-2">
          {[0, 1].map(i => (
            <div key={i} className="rounded-3xl border border-slate-200/70 bg-white/60 dark:bg-slate-900/60 shadow-soft p-6">
              <div className="h-6 w-48 bg-slate-200/60 rounded animate-pulse" />
              <div className="h-4 w-full bg-slate-100/80 rounded animate-pulse mt-3" />
              <div className="h-4 w-2/3 bg-slate-100/80 rounded animate-pulse mt-2" />
            </div>
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <PageHeader
        title="Compliance Packs"
        description="One-click templates with every certification your industry requires"
      />

      {error && (
        <div className="rounded-2xl bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-800 text-red-700 dark:text-red-300 px-4 py-3 text-sm">
          {error}
        </div>
      )}

      {packs.length === 0 && !error && (
        <EmptyState
          icon="shield"
          title="No packs available"
          copy="Compliance packs are coming soon."
        />
      )}

      <div className="grid gap-5 md:grid-cols-2">
        {packs.map(pack => {
          const pct = pack.coverage.requiredTotal > 0
            ? Math.round((pack.coverage.requiredTracked / pack.coverage.requiredTotal) * 100)
            : 0
          const isOpen = expanded === pack.id
          const untrackedRequired = pack.items.filter(i => i.isRequired && !i.tracked)

          return (
            <DashCard key={pack.id} className={cn(
              'relative overflow-hidden transition-all',
              pack.isCompanyIndustry && 'ring-2 ring-blue-500/40'
            )}>
              {pack.isCompanyIndustry && (
                <div className="absolute top-4 right-4 flex items-center gap-1.5 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-600 dark:text-blue-400 px-3 py-1 text-xs font-semibold">
                  <Sparkles className="h-3.5 w-3.5" />
                  Your industry
                </div>
              )}

              <div className="flex items-start gap-4">
                <div className="text-4xl">{industryEmoji[pack.industry] || '📦'}</div>
                <div className="flex-1 pr-24">
                  <CardTitle>{pack.name}</CardTitle>
                  <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                    {pack.description}
                  </p>
                </div>
              </div>

              {/* Coverage bar */}
              <div className="mt-5">
                <div className="flex items-center justify-between text-sm mb-2">
                  <span className="font-medium text-slate-700 dark:text-slate-300">
                    {pack.coverage.requiredTracked} of {pack.coverage.requiredTotal} required certs tracked
                  </span>
                  <span className={cn(
                    'font-bold',
                    pct === 100 ? 'text-green-600 dark:text-green-400'
                    : pct >= 50 ? 'text-amber-600 dark:text-amber-400'
                    : 'text-slate-500'
                  )}>
                    {pct}%
                  </span>
                </div>
                <div className="h-2.5 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                  <div
                    className={cn(
                      'h-full rounded-full transition-all duration-700',
                      pct === 100 ? 'bg-gradient-to-r from-green-400 to-emerald-500'
                      : 'bg-gradient-to-r from-blue-400 to-indigo-500'
                    )}
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>

              {/* Actions */}
              <div className="mt-5 flex flex-wrap items-center gap-3">
                {pack.appliedAt ? (
                  <span className="inline-flex items-center gap-1.5 text-sm font-medium text-green-600 dark:text-green-400">
                    <CheckCircle2 className="h-4 w-4" />
                    Pack applied
                  </span>
                ) : (
                  <button
                    onClick={() => applyPack(pack.id)}
                    disabled={applying === pack.id}
                    className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-blue-500 to-indigo-600 text-white font-semibold px-5 py-2.5 text-sm shadow-soft hover:shadow-lg hover:scale-[1.02] active:scale-[0.98] transition-all disabled:opacity-60"
                  >
                    {applying === pack.id
                      ? <Loader2 className="h-4 w-4 animate-spin" />
                      : <ShieldCheck className="h-4 w-4" />}
                    Apply this pack
                  </button>
                )}
                <button
                  onClick={() => setExpanded(isOpen ? null : pack.id)}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200"
                >
                  {pack.items.length} certifications
                  <ChevronDown className={cn('h-4 w-4 transition-transform', isOpen && 'rotate-180')} />
                </button>
              </div>

              {/* Expandable item list */}
              {isOpen && (
                <div className="mt-5 pt-5 border-t border-slate-100 dark:border-white/10 space-y-1 animate-in slide-in-from-top-2 duration-300">
                  {untrackedRequired.length > 0 && (
                    <Link
                      href="/certifications"
                      className="mb-3 flex items-center justify-between rounded-2xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 px-4 py-3 text-sm hover:shadow-soft transition-all"
                    >
                      <span className="font-medium text-amber-800 dark:text-amber-200">
                        ⚠️ {untrackedRequired.length} required {untrackedRequired.length === 1 ? 'certification' : 'certifications'} not tracked yet
                      </span>
                      <span className="inline-flex items-center gap-1 font-semibold text-amber-700 dark:text-amber-300">
                        Add now <ArrowRight className="h-4 w-4" />
                      </span>
                    </Link>
                  )}
                  {pack.items.map(item => (
                    <div
                      key={item.certTypeId}
                      className="flex items-start gap-3 py-2.5 px-3 rounded-xl hover:bg-slate-50 dark:hover:bg-white/5"
                    >
                      {item.tracked
                        ? <CheckCircle2 className="h-5 w-5 text-green-500 shrink-0 mt-0.5" />
                        : <Circle className="h-5 w-5 text-slate-300 dark:text-slate-600 shrink-0 mt-0.5" />}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className={cn(
                            'text-sm font-medium',
                            item.tracked ? 'text-slate-700 dark:text-slate-200' : 'text-slate-900 dark:text-white'
                          )}>
                            {item.name}
                          </span>
                          {!item.isRequired && (
                            <span className="text-[11px] font-medium rounded-full bg-slate-100 dark:bg-white/10 text-slate-500 dark:text-slate-400 px-2 py-0.5">
                              Recommended
                            </span>
                          )}
                          {item.typicalValidityMonths && (
                            <span className="text-[11px] text-slate-400">
                              ~{item.typicalValidityMonths}mo validity
                            </span>
                          )}
                        </div>
                        {item.description && (
                          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 line-clamp-1">
                            {item.description}
                          </p>
                        )}
                        {item.notes && (
                          <p className="text-xs text-amber-600 dark:text-amber-400 mt-0.5">{item.notes}</p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </DashCard>
          )
        })}
      </div>

      <DashCard className="bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-950/40 dark:to-indigo-950/40 border-blue-200/60 dark:border-blue-800/40">
        <div className="flex items-start gap-4">
          <div className="text-3xl">💡</div>
          <div>
            <CardTitle>How packs work</CardTitle>
            <p className="text-sm text-slate-600 dark:text-slate-300 mt-1 leading-relaxed">
              Each pack lists every certification your industry typically requires.
              Apply the pack, then add certifications for your employees — the coverage bar
              shows exactly what&apos;s missing. Required items are based on federal regulations
              (FMCSA, OSHA, etc.); always verify against your specific state and contracts.
            </p>
          </div>
        </div>
      </DashCard>
    </div>
  )
}

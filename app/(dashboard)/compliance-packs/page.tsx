'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import {
  PageHeader,
  DashCard,
  EmptyState,
  Badge,
  DashButton,
} from '@/components/dashboard/ui'
import {
  CheckCircle2, Circle, ChevronDown,
  Loader2, ShieldCheck, ArrowRight, AlertTriangle, Sparkles,
  Truck, HardHat, HeartPulse, UtensilsCrossed, Factory, Package, Lightbulb,
  type LucideIcon,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { IMPORT_REQUEST_MAILTO } from '@/lib/import-request'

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

// Lucide icons in fixed tiles — never emoji. The emoji glyphs used to sit
// half outside the card with their tops cut (the card clips overflow);
// a 48px tile with a 24px vector icon cannot clip.
const industryIcon: Record<string, LucideIcon> = {
  trucking: Truck,
  construction: HardHat,
  healthcare: HeartPulse,
  food_service: UtensilsCrossed,
  manufacturing: Factory,
  other: Package,
}

// The seed (014) stamps every recommended item with exactly this note.
// It restates the "Recommended" pill word for word, so rendering it as a
// separate amber line under the item duplicated the status. A note is only
// shown when it carries information beyond the pill.
const STANDARD_RECOMMENDED_NOTE =
  'Recommended — required only for specific operations'

export default function CompliancePacksPage() {
  const [packs, setPacks] = useState<Pack[]>([])
  const [loading, setLoading] = useState(true)
  const [applying, setApplying] = useState<string | null>(null)
  const [expanded, setExpanded] = useState<string | null>(null)
  const [error, setError] = useState('')

  // Defect 16 hardening: never let a non-JSON response (e.g. a Next.js
  // 404 HTML page) surface as a cryptic JSON parse error. Check the
  // content-type first and throw a readable message instead.
  const readJson = async (res: Response): Promise<Record<string, unknown>> => {
    const contentType = res.headers.get('content-type') || ''
    if (!contentType.includes('application/json')) {
      throw new Error(`Unexpected server response (HTTP ${res.status}). Please try again.`)
    }
    return res.json() as Promise<Record<string, unknown>>
  }

  const fetchPacks = async (): Promise<Pack[]> => {
    const res = await fetch('/api/compliance-packs')
    const data = await readJson(res)
    if (!res.ok) throw new Error((data.error as string) || 'Failed to load packs')
    return (data.packs as Pack[]) || []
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
      const data = await readJson(res)
      if (!res.ok) throw new Error((data.error as string) || 'Failed to apply pack')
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
        <div className="grid items-start gap-4 md:grid-cols-2">
          {[0, 1].map(i => (
            <div key={i} className="rounded-2xl border border-slate-200/70 bg-white shadow-sm dark:border-white/10 dark:bg-slate-900 p-5">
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
    <div className="space-y-6">
      <PageHeader
        title="Compliance Packs"
        description="One-click templates with every certification your industry requires"
      />

      {error && (
        <div role="alert" className="rounded-2xl bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-800 text-red-700 dark:text-red-300 px-4 py-3 text-sm">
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

      {/* items-start: every card sizes to its own content. The old grid
          stretched each row to the tallest card, so a collapsed pack was
          ~500px of blank card. An open card spans both columns so its
          list gets the full width instead of leaving a dead panel beside it. */}
      <div className="grid items-start gap-4 md:grid-cols-2">
        {packs.map(pack => {
          const pct = pack.coverage.requiredTotal > 0
            ? Math.round((pack.coverage.requiredTracked / pack.coverage.requiredTotal) * 100)
            : 0
          const isOpen = expanded === pack.id
          const untrackedRequired = pack.items.filter(i => i.isRequired && !i.tracked)
          const PackIcon = industryIcon[pack.industry] || Package

          return (
            <DashCard key={pack.id} className={cn(
              'p-5',
              isOpen && 'md:col-span-2'
            )}>
              {/* Heading: icon tile + title with the "Your industry" badge
                  attached inline. The badge used to float absolute at the
                  top-right (and wrap awkwardly at 912px); the title used
                  to carry pr-24 to clear it. Both are gone. */}
              <div className="flex items-start gap-3.5">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-400">
                  <PackIcon className="h-6 w-6" />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                    <h2 className="text-[15px] font-bold tracking-tight text-slate-900 dark:text-white">{pack.name}</h2>
                    {pack.isCompanyIndustry && (
                      <Badge color="blue">
                        <Sparkles className="h-3 w-3" />
                        Your industry
                      </Badge>
                    )}
                  </div>
                  <p className="mt-1 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {pack.description}
                  </p>
                </div>
              </div>

              {/* Coverage — an inset panel with real padding and contrast.
                  It used to sit flush on the card (the card has no padding
                  of its own) with a thin bar in dark grey on a near-identical
                  dark background. The track is now slate-200 / slate-700 and
                  the fill is a solid semantic colour, never a gradient. */}
              <div className="mt-4 rounded-xl bg-slate-50 px-4 py-3 dark:bg-white/5">
                <div className="flex items-baseline justify-between gap-3">
                  <span className="text-sm font-medium text-slate-700 dark:text-slate-200">
                    {pack.coverage.requiredTracked} of {pack.coverage.requiredTotal} required certs tracked
                  </span>
                  <span className={cn(
                    'text-sm font-bold tabular-nums',
                    pct === 100 ? 'text-emerald-600 dark:text-emerald-400'
                    : pct >= 50 ? 'text-amber-600 dark:text-amber-400'
                    : 'text-slate-600 dark:text-slate-400'
                  )}>
                    {pct}%
                  </span>
                </div>
                <div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-700">
                  <div
                    className={cn(
                      'h-full rounded-full transition-all duration-700',
                      pct === 100 ? 'bg-emerald-600 dark:bg-emerald-500' : 'bg-indigo-600 dark:bg-indigo-500'
                    )}
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>

              {/* Actions */}
              <div className="mt-4 flex flex-wrap items-center gap-3">
                {pack.appliedAt ? (
                  <span className="inline-flex items-center gap-1.5 text-sm font-medium text-emerald-600 dark:text-emerald-400">
                    <CheckCircle2 className="h-4 w-4" />
                    Pack applied
                  </span>
                ) : (
                  <DashButton
                    onClick={() => applyPack(pack.id)}
                    disabled={applying === pack.id}
                  >
                    {applying === pack.id
                      ? <Loader2 className="h-4 w-4 animate-spin" />
                      : <ShieldCheck className="h-4 w-4" />}
                    Apply this pack
                  </DashButton>
                )}
                <button
                  onClick={() => setExpanded(isOpen ? null : pack.id)}
                  aria-expanded={isOpen}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 transition-colors hover:text-slate-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 dark:text-slate-400 dark:hover:text-slate-200"
                >
                  {/* Toggle names both counts: total items AND the required
                      subset, so it agrees with the coverage bar ("0 of 5
                      required certs tracked") instead of contradicting it
                      ("7 certifications" vs "0 of 5" read as a bug —
                      sweep item 6). The two numbers legitimately differ:
                      the toggle counts every item in the pack, the bar
                      counts only the required subset. */}
                  {pack.items.length} certifications ({pack.coverage.requiredTotal} required)
                  <ChevronDown className={cn('h-4 w-4 transition-transform', isOpen && 'rotate-180')} />
                </button>
              </div>

              {/* Import-first (multi-angle review, 10 Nov): once a pack is
                  applied, the next step is getting the data in — point at
                  the free 48-hour import (mailto to the same address the
                  trial drip uses) instead of leaving the user at a bare
                  "Pack applied" with no next action. */}
              {pack.appliedAt && (
                <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  Pack applied. Next: <a href={IMPORT_REQUEST_MAILTO} className="font-semibold text-indigo-600 hover:underline dark:text-indigo-400">send your spreadsheet</a> and we&apos;ll import your certifications free within 48 hours — no typing.
                </p>
              )}

              {/* Expandable item list */}
              {isOpen && (
                <div className="mt-4 border-t border-slate-100 pt-4 dark:border-white/10">
                  {untrackedRequired.length > 0 && (
                    // Round-3 defect 2: this used to link to the plain
                    // /certifications list. It now opens the add form
                    // (?add=1, the existing deep-link mechanism) with the
                    // first missing required certification pre-selected
                    // (?certType=). The banner covers several missing
                    // certs; the first one is pre-selected and the rest
                    // are picked from the form's dropdown.
                    <Link
                      href={`/certifications?add=1&certType=${untrackedRequired[0].certTypeId}`}
                      className="mb-2 flex items-center justify-between gap-3 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm transition-colors hover:bg-amber-100/70 dark:border-amber-800 dark:bg-amber-950/40 dark:hover:bg-amber-950/60"
                    >
                      <span className="flex min-w-0 items-center gap-2 font-medium text-amber-800 dark:text-amber-200">
                        <AlertTriangle className="h-4 w-4 shrink-0" />
                        <span className="truncate">
                          {untrackedRequired.length} required {untrackedRequired.length === 1 ? 'certification' : 'certifications'} not tracked yet
                          <span className="font-normal text-amber-700/80 dark:text-amber-300/80"> (of {pack.items.length} total in this pack)</span>
                        </span>
                      </span>
                      <span className="inline-flex shrink-0 items-center gap-1 font-semibold text-amber-700 dark:text-amber-300">
                        Add now <ArrowRight className="h-4 w-4" />
                      </span>
                    </Link>
                  )}
                  {pack.items.map(item => (
                    <div
                      key={item.certTypeId}
                      className="flex items-start gap-3 rounded-xl px-3 py-3 hover:bg-slate-50 dark:hover:bg-white/5"
                    >
                      {item.tracked
                        ? <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-500" />
                        : <Circle className="mt-0.5 h-5 w-5 shrink-0 text-slate-300 dark:text-slate-600" />}
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                          <span className="text-sm font-medium text-slate-900 dark:text-white">
                            {item.name}
                          </span>
                          {/* Every row is marked, so the counts can never
                              look contradictory: the toggle says "7
                              certifications (5 required)" and the coverage
                              bar says "0 of 5 required certs tracked" —
                              total vs required subset, both stated. Before,
                              required rows carried no mark at all, so "7"
                              against "0 of 5" read as a bug (sweep item 6).
                              Required is blue (primary), Recommended stays
                              the muted slate pill. */}
                          {item.isRequired
                            ? <Badge color="blue">Required</Badge>
                            : <Badge color="slate">Recommended</Badge>}
                        </div>
                        {(item.description || item.typicalValidityMonths) && (
                          <p className="mt-0.5 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                            {item.description && <span>{item.description}</span>}
                            {item.description && item.typicalValidityMonths && (
                              <span className="mx-1.5 text-slate-300 dark:text-slate-600" aria-hidden="true">·</span>
                            )}
                            {item.typicalValidityMonths && (
                              <span className="tabular-nums">~ {item.typicalValidityMonths} mo validity</span>
                            )}
                          </p>
                        )}
                        {item.notes && item.notes !== STANDARD_RECOMMENDED_NOTE && (
                          <p className="mt-0.5 text-xs leading-relaxed text-slate-500 dark:text-slate-400">{item.notes}</p>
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

      {/* Help note, not a fifth card: dashed border, no shadow, no
          gradient wash. It used to be a full DashCard with a blue
          gradient, indistinguishable from a pack. */}
      <div className="rounded-2xl border border-dashed border-slate-300/80 px-5 py-4 dark:border-white/15">
        <div className="flex items-start gap-3.5">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-100 text-amber-600 dark:bg-amber-500/15 dark:text-amber-400">
            <Lightbulb className="h-5 w-5" />
          </span>
          <div className="min-w-0">
            <h2 className="text-sm font-bold text-slate-900 dark:text-white">How packs work</h2>
            <p className="mt-1 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              Each pack lists every certification your industry typically requires.
              Apply the pack, then add certifications for your employees — the coverage bar
              shows exactly what&apos;s missing. Required items are based on federal regulations
              (FMCSA, OSHA, etc.); always verify against your specific state and contracts.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

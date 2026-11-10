'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/client'
import { getCertStatus, getDaysUntilExpiry } from '@/types'
import { Bell, AlertTriangle, Clock, CheckCircle, ChevronRight, X } from 'lucide-react'
import { cn } from '@/lib/utils'
import { motion, AnimatePresence } from 'framer-motion'

type UrgentCert = {
  id: string
  expiry_date: string
  custom_name: string | null
  employeeName: string
  certName: string
  status: 'expired' | 'expiring_soon'
  days: number
}

function daysText(status: 'expired' | 'expiring_soon', days: number) {
  if (status === 'expired') {
    const d = Math.abs(days)
    return d === 0 ? 'Expired today' : d === 1 ? 'Expired yesterday' : `Expired ${d} days ago`
  }
  if (days === 0) return 'Expires today'
  if (days === 1) return 'Expires tomorrow'
  return `Expires in ${days} days`
}

/**
 * Notification bell. Data fetching and behaviour are unchanged.
 * Redesign: calmer chrome (solid rose count badge, 16px panel radius) and
 * the bell now lives in the desktop top bar (layout.tsx) instead of the
 * sidebar footer, so this dropdown always opens downward into free space
 * instead of from the bottom of the viewport.
 */
export function NotificationBell({ onNavigate }: { onNavigate?: () => void }) {
  const [open, setOpen] = useState(false)
  const [items, setItems] = useState<UrgentCert[]>([])
  const [loaded, setLoaded] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    async function fetchUrgent() {
      try {
        const supabase = createClient()
        const { data: { user } } = await supabase.auth.getUser()
        if (!user) return
        const { data: profile } = await supabase
          .from('profiles')
          .select('company_id')
          .eq('id', user.id)
          .single()
        if (!profile?.company_id) return
        const { data: certs } = await supabase
          .from('certifications')
          .select('id, expiry_date, custom_name, employee:employees(first_name, last_name), cert_type:cert_types(name)')
          .eq('company_id', profile.company_id)
          .order('expiry_date', { ascending: true })
          .limit(200)
        const urgent: UrgentCert[] = (certs || [])
          .map((c: any) => {
            const status = getCertStatus(c.expiry_date)
            if (status === 'valid') return null
            const emp = c.employee
            return {
              id: c.id,
              expiry_date: c.expiry_date,
              custom_name: c.custom_name,
              employeeName: emp ? `${emp.first_name || ''} ${emp.last_name || ''}`.trim() || 'Unknown' : 'Unknown',
              certName: c.cert_type?.name || c.custom_name || 'Certification',
              status: status as 'expired' | 'expiring_soon',
              days: getDaysUntilExpiry(c.expiry_date),
            }
          })
          .filter(Boolean) as UrgentCert[]
        setItems(urgent.slice(0, 8))
      } catch {
        // silent — bell just shows empty
      } finally {
        setLoaded(true)
      }
    }
    fetchUrgent()
  }, [])

  useEffect(() => {
    function onClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false)
    }
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') setOpen(false)
    }
    document.addEventListener('mousedown', onClick)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', onClick)
      document.removeEventListener('keydown', onKey)
    }
  }, [])

  const count = items.length

  // Elevation (fintech alert taxonomy: expired = action required,
  // expiring soon = attention): the panel groups items by severity instead
  // of one undifferentiated list. The fetch already orders by expiry date
  // ascending, so expired items naturally come first and order inside
  // each group is unchanged.
  const expiredItems = items.filter((item) => item.status === 'expired')
  const expiringItems = items.filter((item) => item.status === 'expiring_soon')

  function renderItem(item: UrgentCert) {
    return (
      <Link
        key={item.id}
        href="/certifications"
        onClick={() => {
          setOpen(false)
          onNavigate?.()
        }}
        className="flex items-start gap-3 rounded-xl px-3 py-2.5 transition-colors hover:bg-slate-50 dark:hover:bg-white/5"
      >
        <span
          className={cn(
            'mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl',
            item.status === 'expired'
              ? 'bg-rose-100 text-rose-600 dark:bg-rose-500/15 dark:text-rose-400'
              : 'bg-amber-100 text-amber-600 dark:bg-amber-500/15 dark:text-amber-400'
          )}
        >
          {item.status === 'expired' ? <AlertTriangle className="h-4 w-4" /> : <Clock className="h-4 w-4" />}
        </span>
        <span className="min-w-0 flex-1">
          <span className="block truncate text-sm font-semibold text-slate-800 dark:text-slate-100">
            {item.certName}
          </span>
          <span className="block truncate text-xs text-slate-500 dark:text-slate-400">
            {item.employeeName} · {daysText(item.status, item.days)}
          </span>
        </span>
      </Link>
    )
  }

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen((v) => !v)}
        aria-label={`Notifications${count > 0 ? `, ${count} urgent` : ''}`}
        aria-expanded={open}
        aria-haspopup="true"
        className={cn(
          'relative flex h-10 w-10 items-center justify-center rounded-xl border transition-colors',
          open
            ? 'border-indigo-200 bg-indigo-50 text-indigo-600 dark:border-indigo-500/30 dark:bg-indigo-500/15 dark:text-indigo-300'
            : 'border-slate-200 bg-white text-slate-500 shadow-sm hover:bg-slate-50 hover:text-slate-800 dark:border-white/10 dark:bg-slate-900 dark:text-slate-400 dark:hover:text-white'
        )}
      >
        <Bell className="h-5 w-5" />
        {count > 0 && (
          <span className="absolute -right-1.5 -top-1.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-rose-600 px-1 text-[10px] font-bold text-white shadow-sm">
            {count > 9 ? '9+' : count}
          </span>
        )}
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.97 }}
            transition={{ duration: 0.18 }}
            className="absolute right-0 z-50 mt-2 w-[340px] overflow-hidden rounded-2xl border border-slate-200/70 bg-white shadow-lg dark:border-white/10 dark:bg-slate-900"
          >
            <div className="flex items-center justify-between border-b border-slate-100 px-5 py-3.5 dark:border-white/10">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                Needs attention
                {count > 0 && (
                  <span className="ml-2 rounded-full bg-rose-100 px-2 py-0.5 text-xs font-bold text-rose-600 dark:bg-rose-500/15 dark:text-rose-300">
                    {count}
                  </span>
                )}
              </h3>
              <button
                onClick={() => setOpen(false)}
                aria-label="Close notifications"
                className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600 dark:hover:bg-white/10 dark:hover:text-slate-300"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="max-h-[22rem] overflow-y-auto p-2">
              {!loaded ? (
                <div className="space-y-2 p-3">
                  {[0, 1, 2].map((i) => (
                    <div key={i} className="flex items-center gap-3">
                      <div className="h-9 w-9 animate-pulse rounded-xl bg-slate-100 dark:bg-white/10" />
                      <div className="flex-1">
                        <div className="h-3.5 w-3/4 animate-pulse rounded bg-slate-100 dark:bg-white/10" />
                        <div className="mt-1.5 h-3 w-1/2 animate-pulse rounded bg-slate-100 dark:bg-white/10" />
                      </div>
                    </div>
                  ))}
                </div>
              ) : items.length === 0 ? (
                <div className="flex flex-col items-center px-6 py-8 text-center">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-100 dark:bg-emerald-500/15">
                    <CheckCircle className="h-6 w-6 text-emerald-600 dark:text-emerald-400" />
                  </span>
                  <p className="mt-3 text-sm font-bold text-slate-900 dark:text-white">You&apos;re all caught up</p>
                  <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">No certifications expiring in the next 90 days.</p>
                </div>
              ) : (
                <>
                  {expiredItems.length > 0 && (
                    <div>
                      <p className="px-3 pb-1 pt-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-rose-600 dark:text-rose-400">
                        Expired
                      </p>
                      {expiredItems.map(renderItem)}
                    </div>
                  )}
                  {expiringItems.length > 0 && (
                    <div>
                      <p className="px-3 pb-1 pt-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-amber-600 dark:text-amber-400">
                        Expiring soon
                      </p>
                      {expiringItems.map(renderItem)}
                    </div>
                  )}
                </>
              )}
            </div>

            {/* Always visible (was items.length > 0 only): the all-clear
                empty state gets its way out too — an empty state without
                an action is a dead end. Copy unchanged. */}
            <Link
              href="/certifications"
              onClick={() => {
                setOpen(false)
                onNavigate?.()
              }}
              className="flex items-center justify-center gap-1 border-t border-slate-100 px-5 py-3 text-sm font-semibold text-indigo-600 transition-colors hover:bg-slate-50 dark:border-white/10 dark:text-indigo-400 dark:hover:bg-white/5"
            >
              View all certifications
              <ChevronRight className="h-4 w-4" />
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

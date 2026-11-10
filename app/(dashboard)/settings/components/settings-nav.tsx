'use client'

import { User, Building, Bell, Users, CreditCard, Download, Shield, AlertTriangle } from 'lucide-react'
import { cn } from '@/lib/utils'

const sections = [
  { id: 'profile', label: 'Profile', icon: User },
  { id: 'company', label: 'Company', icon: Building },
  { id: 'notifications', label: 'Notifications', icon: Bell },
  { id: 'team', label: 'Team', icon: Users },
  { id: 'billing', label: 'Billing', icon: CreditCard },
  { id: 'data', label: 'Data & Export', icon: Download },
  { id: 'security', label: 'Security', icon: Shield },
  { id: 'danger', label: 'Danger Zone', icon: AlertTriangle },
] as const

export type SettingsSection = (typeof sections)[number]['id']

interface SettingsNavProps {
  active: SettingsSection
  onChange: (section: SettingsSection) => void
}

export function SettingsNav({ active, onChange }: SettingsNavProps) {
  return (
    <>
      <nav className="hidden lg:block w-56 shrink-0">
        <div className="sticky top-8 rounded-3xl border border-slate-200/70 bg-white p-2 shadow-soft dark:border-white/10 dark:bg-slate-900 space-y-1">
          {sections.map((s) => (
            <button
              key={s.id}
              onClick={() => onChange(s.id)}
              className={cn(
                'flex items-center gap-3 w-full px-3 py-2.5 rounded-2xl text-sm font-bold transition-all text-left',
                active === s.id
                  ? 'bg-gradient-to-r from-blue-600 to-violet-600 text-white shadow-glow-blue'
                  : 'text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-white/5 hover:text-slate-900 dark:hover:text-white'
              )}
            >
              <s.icon className="h-4 w-4" />
              {s.label}
            </button>
          ))}
        </div>
      </nav>
      {/* Item 10, round 2: the row used to scroll horizontally with the
          scrollbar hidden, so at 912px the last pill clipped mid-word
          ("Danger Z…") on load and only became readable by swiping. The
          row now WRAPS onto a second line instead: all 8 pills are fully
          readable on load at every width below lg, with no scroll needed.
          Measured at 912px (content 864px): the 8 pills need ~962px in
          one row, so they wrap 7 + 1 — "Danger Zone" lands on its own
          second line, fully visible. */}
      <div className="lg:hidden flex flex-wrap gap-2 pb-4">
        {sections.map((s) => (
          <button
            key={s.id}
            onClick={() => onChange(s.id)}
            className={cn(
              'flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap transition-all border',
              active === s.id
                ? 'bg-gradient-to-r from-blue-600 to-violet-600 text-white border-transparent shadow-glow-blue'
                : 'text-slate-500 dark:text-slate-400 border-slate-200 dark:border-white/10 hover:bg-slate-100 dark:hover:bg-white/5'
            )}
          >
            <s.icon className="h-3.5 w-3.5" />
            {s.label}
          </button>
        ))}
      </div>
    </>
  )
}

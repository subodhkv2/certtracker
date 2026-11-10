'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import {
  LayoutDashboard, Users, Award, FileText, Calendar,
  Settings, LogOut, Menu, X, Mail, GraduationCap, ClipboardCheck, Package
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { motion, AnimatePresence } from 'framer-motion'
import { Logo } from '@/components/logo'
import { NotificationBell } from '@/components/dashboard/notification-bell'
import { ThemeToggle } from '@/components/theme-toggle'

const navGroups = [
  {
    label: 'Manage',
    items: [
      { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
      { href: '/employees', label: 'Employees', icon: Users },
      { href: '/certifications', label: 'Certifications', icon: Award },
      { href: '/training', label: 'Training & Learning', icon: GraduationCap },
    ],
  },
  {
    label: 'Compliance',
    items: [
      { href: '/compliance-matrix', label: 'Compliance Matrix', icon: ClipboardCheck },
      { href: '/compliance-packs', label: 'Compliance Packs', icon: Package },
      { href: '/reports', label: 'Reports', icon: FileText },
      { href: '/calendar', label: 'Calendar', icon: Calendar },
    ],
  },
]

function SidebarContent({ onNavigate, userName, userRole }: { onNavigate?: () => void; userName?: string; userRole?: string }) {
  const pathname = usePathname()
  const router = useRouter()

  async function handleLogout() {
    const supabase = createClient()
    await supabase.auth.signOut()
    router.push('/login')
    router.refresh()
  }

  const parts = (userName || '').split(' ').filter(Boolean)
  const initials = parts.length >= 2
    ? `${parts[0][0]}${parts[1][0]}`.toUpperCase()
    : (parts[0]?.[0]?.toUpperCase() || '?')

  function NavLink({ href, label, icon: Icon }: { href: string; label: string; icon: typeof LayoutDashboard }) {
    const isActive = pathname === href || pathname.startsWith(href + '/')
    return (
      <Link
        href={href}
        onClick={onNavigate}
        aria-current={isActive ? 'page' : undefined}
        className={cn(
          'flex items-center gap-3 rounded-xl px-3 py-2 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-indigo-600',
          isActive
            // Elevation (Linear): the active item is a quiet tinted
            // background with an indigo icon, not a filled colour block —
            // the accent marks where you are without shouting over the
            // content. Inactive items keep the same hover.
            ? 'bg-indigo-50 text-indigo-700 dark:bg-indigo-500/10 dark:text-indigo-300'
            : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-white/5 dark:hover:text-white'
        )}
      >
        <Icon className="h-[18px] w-[18px] shrink-0" />
        <span className="truncate">{label}</span>
      </Link>
    )
  }

  return (
    <>
      {/* Logo — the one canonical logo component, unchanged */}
      <div className="shrink-0 border-b border-slate-200/70 p-5 dark:border-white/10">
        <Logo iconSize={36} onNavigate={onNavigate} />
      </div>

      {/* Navigation, grouped — same 9 items, same order, same hrefs.
          min-h-0 is load-bearing: without it this flex-1 nav cannot shrink
          below its content height inside the h-screen drawer column, so at
          short viewports (verified live at 912px) it pushes the user card
          + footer below the fold, where nothing can scroll to them. With
          min-h-0 the nav scrolls internally and the footer stays pinned
          at the bottom of the drawer. */}
      <nav className="min-h-0 flex-1 space-y-1 overflow-y-auto px-3 pb-3 pt-1">
        {navGroups.map((group) => (
          <div key={group.label}>
            <p className="px-3 pb-1 pt-4 font-mono text-[11px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
              {group.label}
            </p>
            <div className="space-y-1">
              {group.items.map((item) => (
                <NavLink key={item.href} {...item} />
              ))}
            </div>
          </div>
        ))}
        <div className="pt-3">
          <NavLink href="/settings" label="Settings" icon={Settings} />
        </div>
      </nav>

      {/* User card */}
      {userName && (
        <div className="shrink-0 px-4 pb-2">
          <div className="flex items-center gap-3 rounded-xl border border-slate-200/70 bg-slate-50 px-3 py-2.5 dark:border-white/10 dark:bg-white/5">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-indigo-600 text-xs font-bold text-white">
              {initials}
            </div>
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-slate-800 dark:text-slate-100">{userName}</p>
              {userRole && (
                <p className="text-xs capitalize text-slate-400 dark:text-slate-500">{userRole}</p>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Footer actions — the bell and theme toggle moved to the desktop
          top bar (layout.tsx), where the notification dropdown has room
          to open. Only Support and Sign Out remain here. */}
      <div className="shrink-0 space-y-1 border-t border-slate-200/70 p-4 dark:border-white/10">
        <a
          href="mailto:support@getcerttracker.com"
          className="flex items-center gap-3 rounded-xl px-3 py-2 text-sm font-semibold text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-indigo-600 dark:text-slate-400 dark:hover:bg-white/5 dark:hover:text-white"
        >
          <Mail className="h-[18px] w-[18px]" />
          Support
        </a>
        <button
          onClick={handleLogout}
          className="group flex w-full items-center gap-3 rounded-xl px-3 py-2 text-sm font-semibold text-slate-500 transition-colors hover:bg-rose-50 hover:text-rose-600 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-indigo-600 dark:text-slate-400 dark:hover:bg-rose-500/10 dark:hover:text-rose-400"
        >
          <LogOut className="h-[18px] w-[18px] transition-transform duration-200 group-hover:translate-x-0.5" />
          Sign Out
        </button>
      </div>
    </>
  )
}

export function Sidebar({
  companyName,
  trialDaysLeft,
}: {
  // Company + trial context, fetched once by the dashboard layout (server).
  // Shown in the mobile header bar below the lg breakpoint, where the
  // desktop top bar (which carries them) is hidden — otherwise a narrow
  // viewport shows no company name and no trial countdown at all
  // (verified live at 912px, 10 Nov 2026). Serializable props only.
  companyName?: string | null
  trialDaysLeft?: number | null
}) {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [userName, setUserName] = useState<string | undefined>()
  const [userRole, setUserRole] = useState<string | undefined>()

  useEffect(() => {
    async function fetchUser() {
      const supabase = createClient()
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) return
      const { data: profile } = await supabase
        .from('profiles')
        .select('full_name, role')
        .eq('id', user.id)
        .single()
      if (profile) {
        setUserName(profile.full_name || undefined)
        setUserRole(profile.role || undefined)
      }
    }
    fetchUser()
  }, [])

  return (
    <>
      {/* Mobile header bar — solid background, no blur: the old
          translucent bar smeared scrolled content the same way the
          desktop header did. The company name + trial pill show here
          from 480px up (hidden on phones, where there is no room). */}
      <div className="fixed left-0 right-0 top-0 z-40 flex h-16 items-center justify-between gap-2 border-b border-slate-200/70 bg-white px-4 shadow-sm lg:hidden dark:border-white/10 dark:bg-slate-900">
        <Logo iconSize={32} />
        {(companyName || trialDaysLeft !== null) && (
          <div className="hidden min-w-0 flex-1 items-center gap-2 min-[480px]:flex">
            {companyName && (
              <p className="truncate text-sm font-semibold text-slate-800 dark:text-slate-100">
                {companyName}
              </p>
            )}
            {trialDaysLeft !== null && (
              <span className="shrink-0 rounded-full bg-amber-100 px-2.5 py-1 text-xs font-bold text-amber-700 dark:bg-amber-500/15 dark:text-amber-300">
                {trialDaysLeft === 0
                  ? 'Trial ends today'
                  : `Trial · ${trialDaysLeft} ${trialDaysLeft === 1 ? 'day' : 'days'} left`}
              </span>
            )}
          </div>
        )}
        <div className="flex shrink-0 items-center gap-2">
          {/* Item 5: the theme toggle lived only in the desktop top bar,
              so it vanished below the lg breakpoint. It sits beside the
              bell in the mobile header now, same 40px hit area. */}
          <ThemeToggle className="flex h-10 w-10 items-center justify-center" />
          <NotificationBell onNavigate={() => setMobileOpen(false)} />
          <button
            aria-label="Toggle sidebar"
            onClick={() => setMobileOpen(!mobileOpen)}
            className="flex h-10 w-10 items-center justify-center rounded-xl text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-white/10"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile overlay + drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 z-40 bg-slate-900/40 backdrop-blur-sm lg:hidden"
              onClick={() => setMobileOpen(false)}
            />
            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', stiffness: 350, damping: 35 }}
              className="fixed left-0 top-0 z-50 flex h-screen w-72 flex-col border-r border-slate-200/70 bg-white shadow-sm lg:hidden dark:border-white/10 dark:bg-slate-900"
            >
              <SidebarContent onNavigate={() => setMobileOpen(false)} userName={userName} userRole={userRole} />
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Desktop sidebar — sticky so the nav stays visible on long pages.
          256px (was 272px); the bell and theme toggle live in the top bar now. */}
      <aside className="sticky top-0 hidden h-screen w-64 shrink-0 flex-col border-r border-slate-200/70 bg-white lg:flex dark:border-white/10 dark:bg-slate-900">
        <SidebarContent userName={userName} userRole={userRole} />
      </aside>
    </>
  )
}

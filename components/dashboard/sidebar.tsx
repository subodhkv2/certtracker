'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import {
  LayoutDashboard, Users, Award, FileText, Calendar,
  Settings, LogOut, ShieldCheck, Menu, X, Mail, GraduationCap, ClipboardCheck, Package
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { motion, AnimatePresence } from 'framer-motion'
import { ThemeToggle } from '@/components/theme-toggle'
import { NotificationBell } from '@/components/dashboard/notification-bell'

const navItems = [
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/employees', label: 'Employees', icon: Users },
  { href: '/certifications', label: 'Certifications', icon: Award },
  { href: '/training', label: 'Training & Learning', icon: GraduationCap },
  { href: '/compliance-matrix', label: 'Compliance Matrix', icon: ClipboardCheck },
  { href: '/compliance-packs', label: 'Compliance Packs', icon: Package },
  { href: '/reports', label: 'Reports', icon: FileText },
  { href: '/calendar', label: 'Calendar', icon: Calendar },
  { href: '/settings', label: 'Settings', icon: Settings },
]

function Logo({ onNavigate, size = 'md' }: { onNavigate?: () => void; size?: 'md' | 'sm' }) {
  return (
    <Link href="/" className="flex items-center gap-2.5" onClick={onNavigate}>
      <span className={cn(
        'flex items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500 via-indigo-500 to-violet-500 shadow-glow-blue',
        size === 'md' ? 'h-10 w-10' : 'h-8 w-8'
      )}>
        <ShieldCheck className={cn('text-white', size === 'md' ? 'h-6 w-6' : 'h-4 w-4')} strokeWidth={2.5} />
      </span>
      <span className={cn('font-extrabold tracking-tight text-slate-900 dark:text-white', size === 'md' ? 'text-xl' : 'text-lg')}>
        CertTracker
      </span>
    </Link>
  )
}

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

  return (
    <>
      {/* Logo */}
      <div className="border-b border-slate-100 p-5 pb-5 dark:border-white/10">
        <Logo onNavigate={onNavigate} />
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-1 px-3 py-4">
        {navItems.map((item) => {
          const isActive = pathname === item.href || pathname.startsWith(item.href + '/')
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={onNavigate}
              className={cn(
                'relative flex items-center gap-3 rounded-2xl px-4 py-2.5 text-sm font-bold transition-all duration-200',
                isActive
                  ? 'bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 text-white shadow-glow-blue'
                  : 'text-slate-500 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-white/5 dark:hover:text-white'
              )}
            >
              {isActive && (
                <motion.div
                  layoutId="nav-active-glow"
                  className="absolute inset-0 rounded-2xl bg-white/10"
                  transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                />
              )}
              <item.icon className="relative z-10 h-5 w-5" />
              <span className="relative z-10">{item.label}</span>
            </Link>
          )
        })}
      </nav>

      {/* User card */}
      {userName && (
        <div className="px-4 pb-2">
          <div className="flex items-center gap-3 rounded-2xl border border-slate-100 bg-slate-50/70 px-3 py-2.5 dark:border-white/10 dark:bg-white/5">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 via-indigo-500 to-violet-500 text-xs font-black text-white">
              {initials}
            </div>
            <div className="min-w-0">
              <p className="truncate text-sm font-bold text-slate-800 dark:text-slate-100">{userName}</p>
              {userRole && (
                <p className="text-xs capitalize text-slate-400 dark:text-slate-500">{userRole}</p>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Footer actions */}
      <div className="space-y-1 border-t border-slate-100 p-4 dark:border-white/10">
        <div className="flex items-center justify-between rounded-2xl px-4 py-2">
          <div className="flex items-center gap-3 text-sm font-bold text-slate-500 dark:text-slate-400">
            <ThemeToggle />
            <span>Theme</span>
          </div>
          <NotificationBell onNavigate={onNavigate} />
        </div>
        <a
          href="mailto:support@getcerttracker.com"
          className="flex items-center gap-3 rounded-2xl px-4 py-2.5 text-sm font-bold text-slate-500 transition-all duration-200 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-white/5 dark:hover:text-white"
        >
          <Mail className="h-5 w-5" />
          Support
        </a>
        <button
          onClick={handleLogout}
          className="group flex w-full items-center gap-3 rounded-2xl px-4 py-2.5 text-sm font-bold text-slate-500 transition-all duration-200 hover:bg-rose-50 hover:text-rose-600 dark:text-slate-400 dark:hover:bg-rose-500/10 dark:hover:text-rose-400"
        >
          <LogOut className="h-5 w-5 transition-transform duration-200 group-hover:translate-x-0.5" />
          Sign Out
        </button>
      </div>
    </>
  )
}

export function Sidebar() {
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
      {/* Mobile header bar */}
      <div className="fixed left-0 right-0 top-0 z-40 flex h-16 items-center justify-between border-b border-slate-100 bg-white/90 px-4 shadow-soft backdrop-blur lg:hidden dark:border-white/10 dark:bg-slate-900/90">
        <Logo size="sm" />
        <div className="flex items-center gap-2">
          <NotificationBell onNavigate={() => setMobileOpen(false)} />
          <button
            aria-label="Toggle sidebar"
            onClick={() => setMobileOpen(!mobileOpen)}
            className="flex h-10 w-10 items-center justify-center rounded-2xl text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-white/10"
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
              className="fixed left-0 top-0 z-50 flex min-h-screen w-72 flex-col border-r border-slate-100 bg-white shadow-soft-lg lg:hidden dark:border-white/10 dark:bg-slate-900"
            >
              <SidebarContent onNavigate={() => setMobileOpen(false)} userName={userName} userRole={userRole} />
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Desktop sidebar */}
      <aside className="hidden min-h-screen w-68 shrink-0 flex-col border-r border-slate-100 bg-white lg:flex dark:border-white/10 dark:bg-slate-900">
        <SidebarContent userName={userName} userRole={userRole} />
      </aside>
    </>
  )
}

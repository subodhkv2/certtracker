'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import {
  LayoutDashboard, Users, Award, FileText, Calendar,
  Settings, LogOut, Shield, Menu, X, Mail, GraduationCap, ClipboardCheck
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { motion, AnimatePresence } from 'framer-motion'
import { ThemeToggle } from '@/components/theme-toggle'

const navItems = [
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/employees', label: 'Employees', icon: Users },
  { href: '/certifications', label: 'Certifications', icon: Award },
  { href: '/training', label: 'Training & Learning', icon: GraduationCap },
  { href: '/compliance-matrix', label: 'Compliance Matrix', icon: ClipboardCheck },
  { href: '/reports', label: 'Reports', icon: FileText },
  { href: '/calendar', label: 'Calendar', icon: Calendar },
  { href: '/settings', label: 'Settings', icon: Settings },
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

  return (
    <>
      {/* Logo */}
      <div className="p-5 pb-4 border-b border-gray-100 dark:border-white/10">
        <Link href="/" className="flex items-center gap-2.5" onClick={onNavigate}>
          <div className="h-9 w-9 bg-blue-600 rounded-xl flex items-center justify-center shadow-sm">
            <Shield className="h-4.5 w-4.5 text-white" />
          </div>
          <span className="text-xl font-bold text-gray-900 dark:text-white tracking-tight">CertTracker</span>
        </Link>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-4 space-y-0.5">
        {navItems.map((item) => {
          const isActive = pathname === item.href || pathname.startsWith(item.href + '/')
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={onNavigate}
              className={cn(
                'relative flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200',
                isActive
                  ? 'text-blue-700 dark:text-blue-400'
                  : 'text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100/60 dark:hover:bg-white/5'
              )}
            >
              {isActive && (
                <motion.div
                  layoutId="nav-active"
                  className="absolute inset-0 rounded-xl bg-blue-50 dark:bg-blue-500/10"
                  transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                />
              )}
              <item.icon className={cn(
                'relative z-10 h-5 w-5 transition-colors duration-200',
                isActive ? 'text-blue-600 dark:text-blue-400' : ''
              )} />
              <span className="relative z-10">{item.label}</span>
            </Link>
          )
        })}
      </nav>

      {/* User avatar */}
      {userName && (
        <div className="px-4 py-3 border-t border-gray-100 dark:border-white/10">
          <div className="flex items-center gap-3 px-1">
            <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center text-white text-xs font-bold shrink-0">
              {initials}
            </div>
            <div className="min-w-0">
              <p className="text-sm font-medium text-gray-700 dark:text-gray-200 truncate">{userName}</p>
              {userRole && (
                <p className="text-xs text-gray-400 dark:text-gray-500 capitalize">{userRole}</p>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Footer actions */}
      <div className="p-4 border-t border-gray-100 dark:border-white/10 space-y-0.5">
        <div className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-gray-500 dark:text-gray-400">
          <ThemeToggle />
          <span>Theme</span>
        </div>
        <a
          href="mailto:support@getcerttracker.com"
          className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-gray-500 dark:text-gray-400 hover:bg-gray-100/60 dark:hover:bg-white/5 hover:text-gray-900 dark:hover:text-white transition-all duration-200"
        >
          <Mail className="h-5 w-5" />
          Support
        </a>
        <Button
          variant="ghost"
          className="w-full justify-start text-gray-500 dark:text-gray-400 hover:text-red-600 rounded-xl group/signout"
          onClick={handleLogout}
        >
          <LogOut className="h-5 w-5 mr-2 transition-transform duration-200 group-hover/signout:translate-x-0.5" />
          Sign Out
        </Button>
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
      <div className="lg:hidden fixed top-0 left-0 right-0 z-40 bg-white dark:bg-slate-900 border-b border-gray-200 dark:border-white/10 shadow-sm flex items-center justify-between px-4 h-14">
        <Link href="/" className="flex items-center gap-2">
          <div className="h-7 w-7 bg-blue-600 rounded-lg flex items-center justify-center shadow-sm">
            <Shield className="h-3.5 w-3.5 text-white" />
          </div>
          <span className="text-lg font-bold text-gray-900 dark:text-white tracking-tight">CertTracker</span>
        </Link>
        <Button
          variant="ghost"
          size="sm"
          aria-label="Toggle sidebar"
          onClick={() => setMobileOpen(!mobileOpen)}
          className="p-2"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </Button>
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
              className="lg:hidden fixed inset-0 z-40 bg-black/40 backdrop-blur-sm"
              onClick={() => setMobileOpen(false)}
            />
            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', stiffness: 350, damping: 35 }}
              className="lg:hidden fixed top-0 left-0 z-50 w-64 bg-white dark:bg-slate-900 min-h-screen flex flex-col shadow-xl border-r border-gray-200 dark:border-white/10"
            >
              <SidebarContent onNavigate={() => setMobileOpen(false)} userName={userName} userRole={userRole} />
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Desktop sidebar */}
      <aside className="hidden lg:flex w-64 bg-white dark:bg-slate-900 border-r border-gray-200 dark:border-white/10 min-h-screen flex-col shrink-0">
        <SidebarContent userName={userName} userRole={userRole} />
      </aside>
    </>
  )
}

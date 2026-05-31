'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import {
  LayoutDashboard, Users, Award, FileText, Calendar,
  Settings, LogOut, Shield, Menu, X, Mail
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'

const navItems = [
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/employees', label: 'Employees', icon: Users },
  { href: '/certifications', label: 'Certifications', icon: Award },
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

  const initials = userName
    ? userName.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)
    : '?'

  return (
    <>
      <div className="p-5 pb-4 border-b border-gray-100/80">
        <Link href="/" className="flex items-center gap-2.5" onClick={onNavigate}>
          <div className="h-8 w-8 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-lg flex items-center justify-center shadow-sm shadow-blue-200/50">
            <Shield className="h-4 w-4 text-white" />
          </div>
          <span className="text-xl font-bold text-gray-900 tracking-tight">CertTracker</span>
        </Link>
      </div>

      <nav className="flex-1 px-4 py-4 space-y-1">
        {navItems.map((item) => {
          const isActive = pathname === item.href || pathname.startsWith(item.href + '/')
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={onNavigate}
              className={cn(
                'flex items-center gap-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 border-l-[3px]',
                isActive
                  ? 'bg-blue-50/80 text-blue-700 border-blue-600 pl-[9px] pr-3'
                  : 'text-gray-500 hover:bg-gray-50 hover:text-gray-900 border-transparent pl-[9px] pr-3'
              )}
            >
              <item.icon className="h-5 w-5" />
              {item.label}
            </Link>
          )
        })}
      </nav>

      {userName && (
        <div className="px-4 py-3 border-t border-gray-100/80">
          <div className="flex items-center gap-3 px-1">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white text-xs font-bold shadow-sm shrink-0">
              {initials}
            </div>
            <div className="min-w-0">
              <p className="text-sm font-medium text-gray-700 truncate">{userName}</p>
              {userRole && (
                <p className="text-xs text-gray-400 capitalize">{userRole}</p>
              )}
            </div>
          </div>
        </div>
      )}

      <div className="p-4 border-t border-gray-100/80 space-y-1">
        <a
          href="mailto:support@getcerttracker.com"
          className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-gray-500 hover:bg-gray-50 hover:text-gray-900 transition-colors"
        >
          <Mail className="h-5 w-5" />
          Support
        </a>
        <Button
          variant="ghost"
          className="w-full justify-start text-gray-500 hover:text-red-600"
          onClick={handleLogout}
        >
          <LogOut className="h-5 w-5 mr-2" />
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
      <div className="lg:hidden fixed top-0 left-0 right-0 z-40 bg-white border-b border-gray-200 shadow-sm flex items-center justify-between px-4 h-14">
        <Link href="/" className="flex items-center gap-2">
          <div className="h-7 w-7 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-lg flex items-center justify-center">
            <Shield className="h-3.5 w-3.5 text-white" />
          </div>
          <span className="text-lg font-bold text-gray-900 tracking-tight">CertTracker</span>
        </Link>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setMobileOpen(!mobileOpen)}
          className="p-2"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </Button>
      </div>

      {/* Mobile overlay */}
      {mobileOpen && (
        <div
          className="lg:hidden fixed inset-0 z-40 bg-black/40"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Mobile drawer */}
      <aside
        className={cn(
          'lg:hidden fixed top-0 left-0 z-50 w-64 bg-gradient-to-b from-white to-gray-50/50 min-h-screen flex flex-col transition-transform duration-300 ease-out shadow-xl',
          mobileOpen ? 'translate-x-0' : '-translate-x-full'
        )}
      >
        <SidebarContent onNavigate={() => setMobileOpen(false)} userName={userName} userRole={userRole} />
      </aside>

      {/* Desktop sidebar */}
      <aside className="hidden lg:flex w-64 bg-gradient-to-b from-white to-gray-50/50 border-r border-gray-200/80 min-h-screen flex-col shrink-0">
        <SidebarContent userName={userName} userRole={userRole} />
      </aside>
    </>
  )
}

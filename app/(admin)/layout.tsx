import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import Link from 'next/link'
import { Shield, ArrowLeft, Crown } from 'lucide-react'

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) redirect('/login')
  const ownerEmails = (process.env.OWNER_EMAIL || '').split(',').map(e => e.trim().toLowerCase())
  if (!ownerEmails.includes(user.email?.toLowerCase() || '')) redirect('/dashboard')

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
      <header className="bg-slate-900/80 backdrop-blur-xl border-b border-white/5 sticky top-0 z-50">
        <div className="max-w-[1600px] mx-auto px-6 lg:px-8 flex items-center justify-between h-16">
          <div className="flex items-center gap-5">
            <Link href="/dashboard" className="flex items-center gap-1.5 text-sm text-slate-400 hover:text-white transition-colors">
              <ArrowLeft className="h-4 w-4" /> Dashboard
            </Link>
            <div className="h-5 w-px bg-white/10" />
            <div className="flex items-center gap-2.5">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-amber-500 to-orange-500 rounded-lg blur-sm opacity-50" />
                <div className="relative bg-gradient-to-r from-amber-500 to-orange-500 p-1.5 rounded-lg">
                  <Crown className="h-4 w-4 text-white" />
                </div>
              </div>
              <span className="font-bold text-white tracking-tight">Admin Console</span>
              <span className="px-2 py-0.5 bg-amber-500/10 border border-amber-500/20 rounded-full text-[10px] font-semibold text-amber-400 uppercase tracking-wider">Owner</span>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-xs text-slate-400">{user.email}</span>
          </div>
        </div>
      </header>
      <main className="max-w-[1600px] mx-auto px-6 lg:px-8 py-8">
        {children}
      </main>
    </div>
  )
}

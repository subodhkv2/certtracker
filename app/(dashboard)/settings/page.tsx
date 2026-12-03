'use client'

import { useCallback, useEffect, useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { type Company, type Profile } from '@/types'
import { getEffectivePlanTier } from '@/lib/owner'
import { SettingsNav, type SettingsSection } from './components/settings-nav'
import { ProfileSection } from './components/profile-section'
import { CompanySection } from './components/company-section'
import { NotificationSection } from './components/notification-section'
import { TeamSection } from './components/team-section'
import { BillingSection } from './components/billing-section'
import { DataExportSection } from './components/data-export-section'
import { SecuritySection } from './components/security-section'
import { DangerZoneSection } from './components/danger-zone-section'
import { PageHeader, EmptyState, statTints, DashButton } from '@/components/dashboard/ui'
import { AlertTriangle, Settings } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

export default function SettingsPage() {
  const [company, setCompany] = useState<Company | null>(null)
  const [profile, setProfile] = useState<Profile | null>(null)
  const [lastSignIn, setLastSignIn] = useState<string | null>(null)
  const [activeSection, setActiveSection] = useState<SettingsSection>('profile')
  const [loading, setLoading] = useState(true)
  const [loadError, setLoadError] = useState('')

  useEffect(() => {
    function readHash() {
      const hash = window.location.hash.replace('#', '') as SettingsSection
      if (hash && ['profile', 'company', 'notifications', 'team', 'billing', 'data', 'security', 'danger'].includes(hash)) {
        setActiveSection(hash)
      }
    }
    readHash()
    window.addEventListener('hashchange', readHash)
    return () => window.removeEventListener('hashchange', readHash)
  }, [])

  const fetchData = useCallback(async () => {
      setLoading(true)
      setLoadError('')
      const supabase = createClient()
      try {
        const { data: { user }, error: userError } = await supabase.auth.getUser()
        if (userError || !user) throw new Error(userError?.message || 'Your session has expired. Please sign in again.')

        setLastSignIn(user.last_sign_in_at || null)
        const { data: prof, error: profileError } = await supabase.from('profiles').select('*').eq('id', user.id).single()
        // Never surface raw database errors (e.g. PostgREST "Cannot coerce
        // the result to a single JSON object") — a missing profile means
        // the account was removed or the session is stale.
        if (profileError || !prof) throw new Error('We couldn\'t find your profile. Please sign out and sign in again. If the problem continues, contact support@getcerttracker.com.')

        setProfile(prof)
        const { data: comp, error: companyError } = await supabase
          .from('companies')
          .select('*')
          .eq('id', prof.company_id)
          .single()
        if (companyError || !comp) throw new Error('We couldn\'t find your company workspace. It may have been removed. Please contact support@getcerttracker.com.')

        const effectiveTier = getEffectivePlanTier(comp.plan_tier, user.email)
        setCompany({ ...comp, plan_tier: effectiveTier } as Company)
      } catch (error) {
        setProfile(null)
        setCompany(null)
        setLoadError(error instanceof Error ? error.message : 'Could not load settings.')
      } finally {
        setLoading(false)
      }
  }, [])

  useEffect(() => {
    const timer = window.setTimeout(() => void fetchData(), 0)
    return () => window.clearTimeout(timer)
  }, [fetchData])

  function handleUpdate() {
    void fetchData()
  }

  function handleSectionChange(section: SettingsSection) {
    setActiveSection(section)
    window.history.replaceState(null, '', `#${section}`)
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="text-center">
          <div className="h-8 w-8 rounded-full mx-auto mb-3 border-2 border-transparent animate-spin" style={{ background: `conic-gradient(from 0deg, transparent 30%, #3b82f6 100%)`, WebkitMask: 'radial-gradient(farthest-side, transparent calc(100% - 2px), #000 calc(100% - 2px))' }} />
          <p className="text-sm text-slate-500 dark:text-slate-400">Loading settings...</p>
        </div>
      </div>
    )
  }

  if (loadError || !company || !profile) {
    return (
      <div className="py-10">
        <EmptyState
          icon="alert"
          tint={statTints.rose}
          title="Settings could not be loaded"
          copy={loadError || 'Please try again.'}
          action={<DashButton onClick={() => void fetchData()}>Try again</DashButton>}
        />
      </div>
    )
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="space-y-6"
    >
      <PageHeader
        title={<span className="flex items-center gap-2"><span className="rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-600 p-1.5"><Settings className="h-5 w-5 text-white" /></span>Settings</span>}
        description="Manage your account, company, billing, and preferences"
      />

      <div className="flex flex-col lg:flex-row gap-6">
        <SettingsNav active={activeSection} onChange={handleSectionChange} />

        <div className="flex-1 max-w-2xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeSection}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
            >
              {activeSection === 'profile' && (
                <ProfileSection profile={profile} onUpdate={handleUpdate} />
              )}
              {activeSection === 'company' && (
                <CompanySection company={company} onUpdate={handleUpdate} isAdmin={profile.role === 'admin'} />
              )}
              {activeSection === 'notifications' && (
                <NotificationSection company={company} profileEmail={profile.email} isAdmin={profile.role === 'admin'} />
              )}
              {activeSection === 'team' && (
                <TeamSection profile={profile} company={company} />
              )}
              {activeSection === 'billing' && (
                <BillingSection company={company} />
              )}
              {activeSection === 'data' && (
                <DataExportSection company={company} />
              )}
              {activeSection === 'security' && (
                <SecuritySection profile={profile} lastSignIn={lastSignIn} />
              )}
              {activeSection === 'danger' && (
                <DangerZoneSection
                  companyName={company.name}
                  onNavigateToData={() => handleSectionChange('data')}
                />
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </motion.div>
  )
}

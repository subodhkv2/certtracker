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
import { AlertTriangle, Settings } from 'lucide-react'
import { Button } from '@/components/ui/button'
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
        const { data: prof, error: profileError } = await supabase.from('profiles').select('*').single()
        if (profileError || !prof) throw new Error(profileError?.message || 'Profile not found.')

        setProfile(prof)
        const { data: comp, error: companyError } = await supabase
          .from('companies')
          .select('*')
          .eq('id', prof.company_id)
          .single()
        if (companyError || !comp) throw new Error(companyError?.message || 'Company not found.')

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
          <div className="h-8 w-8 rounded-full mx-auto mb-3 border-2 border-transparent bg-gradient-to-r from-blue-500 to-indigo-500 bg-clip-border animate-spin" style={{ borderTopColor: 'transparent', background: `conic-gradient(from 0deg, transparent 30%, #3b82f6 100%)`, WebkitMask: 'radial-gradient(farthest-side, transparent calc(100% - 2px), #000 calc(100% - 2px))' }} />
          <p className="text-sm text-gray-500 dark:text-gray-400">Loading settings...</p>
        </div>
      </div>
    )
  }

  if (loadError || !company || !profile) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="max-w-md text-center">
          <AlertTriangle className="mx-auto mb-3 h-8 w-8 text-red-500" />
          <p className="font-medium text-foreground">Settings could not be loaded</p>
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">{loadError || 'Please try again.'}</p>
          <Button className="mt-4" onClick={() => void fetchData()}>Try again</Button>
        </div>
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
      <div>
        <h1 className="text-2xl font-bold text-foreground flex items-center gap-2">
          <div className="bg-gradient-to-br from-blue-500 to-indigo-600 p-1.5 rounded-lg">
            <Settings className="h-5 w-5 text-white" />
          </div>
          Settings
        </h1>
        <p className="text-gray-500 dark:text-gray-400">Manage your account, company, billing, and preferences</p>
      </div>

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
                <CompanySection company={company} onUpdate={handleUpdate} />
              )}
              {activeSection === 'notifications' && (
                <NotificationSection company={company} profileEmail={profile.email} />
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

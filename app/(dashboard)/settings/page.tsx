'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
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
import { Settings } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

export default function SettingsPage() {
  const [company, setCompany] = useState<Company | null>(null)
  const [profile, setProfile] = useState<Profile | null>(null)
  const [lastSignIn, setLastSignIn] = useState<string | null>(null)
  const [activeSection, setActiveSection] = useState<SettingsSection>('profile')
  const router = useRouter()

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

  useEffect(() => {
    async function fetchData() {
      const supabase = createClient()
      const { data: { user } } = await supabase.auth.getUser()
      if (user) {
        setLastSignIn(user.last_sign_in_at || null)
      }
      const { data: prof } = await supabase.from('profiles').select('*').single()
      if (prof) {
        setProfile(prof)
        const { data: comp } = await supabase
          .from('companies')
          .select('*')
          .eq('id', prof.company_id)
          .single()
        if (comp) {
          const effectiveTier = getEffectivePlanTier(comp.plan_tier, user?.email)
          setCompany({ ...comp, plan_tier: effectiveTier } as Company)
        }
      }
    }
    fetchData()
  }, [])

  function handleUpdate() {
    router.refresh()
  }

  function handleSectionChange(section: SettingsSection) {
    setActiveSection(section)
    window.history.replaceState(null, '', `#${section}`)
  }

  if (!company || !profile) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="text-center">
          <div className="h-8 w-8 rounded-full mx-auto mb-3 border-2 border-transparent bg-gradient-to-r from-blue-500 to-indigo-500 bg-clip-border animate-spin" style={{ borderTopColor: 'transparent', background: `conic-gradient(from 0deg, transparent 30%, #3b82f6 100%)`, WebkitMask: 'radial-gradient(farthest-side, transparent calc(100% - 2px), #000 calc(100% - 2px))' }} />
          <p className="text-sm text-gray-500 dark:text-gray-400">Loading settings...</p>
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

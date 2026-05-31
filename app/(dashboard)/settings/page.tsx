'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import { type Company, type Profile } from '@/types'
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
        if (comp) setCompany(comp)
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
          <div className="h-8 w-8 border-2 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-3" />
          <p className="text-sm text-gray-500">Loading settings...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
          <Settings className="h-6 w-6" /> Settings
        </h1>
        <p className="text-gray-500">Manage your account, company, billing, and preferences</p>
      </div>

      <div className="flex flex-col lg:flex-row gap-6">
        <SettingsNav active={activeSection} onChange={handleSectionChange} />

        <div className="flex-1 max-w-2xl">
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
        </div>
      </div>
    </div>
  )
}

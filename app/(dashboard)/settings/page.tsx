'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { Building, CreditCard, User, Shield } from 'lucide-react'
import { type Company, type Profile } from '@/types'

export default function SettingsPage() {
  const [company, setCompany] = useState<Company | null>(null)
  const [profile, setProfile] = useState<Profile | null>(null)
  const [companyName, setCompanyName] = useState('')
  const [industry, setIndustry] = useState('')
  const [fullName, setFullName] = useState('')
  const [saving, setSaving] = useState(false)
  const [billingLoading, setBillingLoading] = useState(false)
  const router = useRouter()

  useEffect(() => {
    async function fetch() {
      const supabase = createClient()
      const { data: prof } = await supabase.from('profiles').select('*').single()
      if (prof) {
        setProfile(prof)
        setFullName(prof.full_name)
        const { data: comp } = await supabase
          .from('companies')
          .select('*')
          .eq('id', prof.company_id)
          .single()
        if (comp) {
          setCompany(comp)
          setCompanyName(comp.name)
          setIndustry(comp.industry)
        }
      }
    }
    fetch()
  }, [])

  async function handleSaveCompany(e: React.FormEvent) {
    e.preventDefault()
    setSaving(true)
    const supabase = createClient()
    await supabase
      .from('companies')
      .update({ name: companyName, industry })
      .eq('id', company!.id)
    await supabase
      .from('profiles')
      .update({ full_name: fullName })
      .eq('id', profile!.id)
    setSaving(false)
    router.refresh()
  }

  async function handleManageBilling() {
    setBillingLoading(true)
    try {
      const res = await window.fetch('/api/billing/portal', { method: 'POST' })
      const data = await res.json()
      if (data.url) {
        window.location.href = data.url
      } else {
        alert('No billing account found. Subscribe to a plan first.')
      }
    } catch {
      alert('Failed to open billing portal.')
    }
    setBillingLoading(false)
  }

  async function handleUpgrade(priceId: string) {
    setBillingLoading(true)
    try {
      const res = await window.fetch('/api/billing/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ priceId }),
      })
      const data = await res.json()
      if (data.url) {
        window.location.href = data.url
      }
    } catch {
      alert('Failed to start checkout.')
    }
    setBillingLoading(false)
  }

  if (!company || !profile) return <div className="p-8 text-gray-500">Loading...</div>

  const trialDaysLeft = Math.max(0, Math.ceil(
    (new Date(company.trial_ends_at).getTime() - Date.now()) / (1000 * 60 * 60 * 24)
  ))

  return (
    <div className="space-y-6 max-w-2xl">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Settings</h1>
        <p className="text-gray-500">Manage your account and company settings</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Building className="h-5 w-5" /> Company Profile
          </CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSaveCompany} className="space-y-4">
            <div className="space-y-2">
              <Label>Company Name</Label>
              <Input value={companyName} onChange={(e) => setCompanyName(e.target.value)} />
            </div>
            <div className="space-y-2">
              <Label>Industry</Label>
              <Select value={industry} onValueChange={(v) => setIndustry(v ?? '')}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="trucking">Trucking & Transportation</SelectItem>
                  <SelectItem value="construction">Construction</SelectItem>
                  <SelectItem value="healthcare">Healthcare</SelectItem>
                  <SelectItem value="food_service">Food Service</SelectItem>
                  <SelectItem value="manufacturing">Manufacturing</SelectItem>
                  <SelectItem value="other">Other</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <Separator />
            <div className="space-y-2">
              <Label>Your Name</Label>
              <Input value={fullName} onChange={(e) => setFullName(e.target.value)} />
            </div>
            <div className="space-y-2">
              <Label>Email</Label>
              <Input value={profile.email} disabled className="bg-gray-50" />
            </div>
            <Button type="submit" disabled={saving}>
              {saving ? 'Saving...' : 'Save Changes'}
            </Button>
          </form>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <CreditCard className="h-5 w-5" /> Billing & Plan
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium text-gray-900">Current Plan</p>
              <div className="flex items-center gap-2 mt-1">
                <Badge className="bg-blue-100 text-blue-800 hover:bg-blue-100">
                  {company.plan_tier.charAt(0).toUpperCase() + company.plan_tier.slice(1)}
                </Badge>
                {company.plan_tier === 'trial' && (
                  <span className="text-sm text-gray-500">
                    {trialDaysLeft} days remaining
                  </span>
                )}
              </div>
            </div>
          </div>

          {company.stripe_customer_id ? (
            <Button variant="outline" onClick={handleManageBilling} disabled={billingLoading}>
              {billingLoading ? 'Loading...' : 'Manage Billing'}
            </Button>
          ) : (
            <div className="space-y-3">
              <p className="text-sm text-gray-600">
                Upgrade to keep access after your trial ends.
              </p>
              <div className="flex gap-3">
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => handleUpgrade(process.env.NEXT_PUBLIC_STRIPE_STARTER_PRICE_ID || '')}
                  disabled={billingLoading}
                >
                  Starter $49/mo
                </Button>
                <Button
                  size="sm"
                  onClick={() => handleUpgrade(process.env.NEXT_PUBLIC_STRIPE_PRO_PRICE_ID || '')}
                  disabled={billingLoading}
                >
                  Pro $99/mo
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => handleUpgrade(process.env.NEXT_PUBLIC_STRIPE_BUSINESS_PRICE_ID || '')}
                  disabled={billingLoading}
                >
                  Business $149/mo
                </Button>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}

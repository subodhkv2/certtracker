'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import Script from 'next/script'
import { createClient } from '@/lib/supabase/client'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { Building, CreditCard } from 'lucide-react'
import { type Company, type Profile } from '@/types'

declare global {
  interface Window {
    Razorpay: new (options: Record<string, unknown>) => { open: () => void }
  }
}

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

  async function handleCancelSubscription() {
    if (!confirm('Are you sure you want to cancel your subscription? You will be downgraded to the trial plan.')) return
    setBillingLoading(true)
    try {
      const res = await window.fetch('/api/billing/portal', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'cancel' }),
      })
      const data = await res.json()
      if (data.cancelled) {
        alert('Subscription cancelled. You have been downgraded to the trial plan.')
        window.location.reload()
      } else {
        alert(data.error || 'Failed to cancel subscription.')
      }
    } catch {
      alert('Failed to cancel subscription.')
    }
    setBillingLoading(false)
  }

  async function handleUpgrade(planKey: string) {
    setBillingLoading(true)
    try {
      const res = await window.fetch('/api/billing/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ planKey }),
      })
      const data = await res.json()

      if (data.subscriptionId) {
        const options = {
          key: data.keyId,
          subscription_id: data.subscriptionId,
          name: 'CertTracker',
          description: `${data.planName} Plan - Monthly`,
          handler: function () {
            window.location.href = '/settings?billing=success'
          },
          prefill: { email: profile?.email },
          theme: { color: '#2563eb' },
        }
        const rzp = new window.Razorpay(options)
        rzp.open()
      } else {
        alert(data.error || 'Failed to start checkout.')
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
      <Script src="https://checkout.razorpay.com/v1/checkout.js" strategy="lazyOnload" />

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

          {company.razorpay_subscription_id ? (
            <Button variant="outline" onClick={handleCancelSubscription} disabled={billingLoading} className="text-red-600 hover:text-red-700">
              {billingLoading ? 'Loading...' : 'Cancel Subscription'}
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
                  onClick={() => handleUpgrade('starter')}
                  disabled={billingLoading}
                >
                  Starter $49/mo
                </Button>
                <Button
                  size="sm"
                  onClick={() => handleUpgrade('pro')}
                  disabled={billingLoading}
                >
                  Pro $99/mo
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => handleUpgrade('business')}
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

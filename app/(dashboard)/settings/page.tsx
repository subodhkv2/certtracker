'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { Building, CreditCard, CheckCircle } from 'lucide-react'
import { type Company, type Profile } from '@/types'
import { PLANS, type PlanKey } from '@/lib/lemonsqueezy'

export default function SettingsPage() {
  const [company, setCompany] = useState<Company | null>(null)
  const [profile, setProfile] = useState<Profile | null>(null)
  const [companyName, setCompanyName] = useState('')
  const [industry, setIndustry] = useState('')
  const [fullName, setFullName] = useState('')
  const [saving, setSaving] = useState(false)
  const [billingLoading, setBillingLoading] = useState(false)
  const [saveError, setSaveError] = useState('')
  const [saveSuccess, setSaveSuccess] = useState(false)
  const [selectedPlan, setSelectedPlan] = useState<PlanKey>('pro')
  const [billingInterval, setBillingInterval] = useState<'monthly' | 'annual'>('monthly')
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
    setSaveError('')
    setSaveSuccess(false)

    if (!companyName.trim()) {
      setSaveError('Company name is required.')
      return
    }
    if (!fullName.trim()) {
      setSaveError('Your name is required.')
      return
    }

    setSaving(true)
    const supabase = createClient()
    const { error: companyError } = await supabase
      .from('companies')
      .update({ name: companyName.trim(), industry })
      .eq('id', company!.id)

    if (companyError) {
      setSaveError(companyError.message)
      setSaving(false)
      return
    }

    const { error: profileError } = await supabase
      .from('profiles')
      .update({ full_name: fullName.trim() })
      .eq('id', profile!.id)

    if (profileError) {
      setSaveError(profileError.message)
      setSaving(false)
      return
    }

    setSaving(false)
    setSaveSuccess(true)
    setTimeout(() => setSaveSuccess(false), 3000)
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
        body: JSON.stringify({ planKey, interval: billingInterval }),
      })
      const data = await res.json()
      if (data.url) {
        window.location.href = data.url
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
            {saveError && (
              <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded text-sm">
                {saveError}
              </div>
            )}
            {saveSuccess && (
              <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded text-sm">
                Settings saved successfully.
              </div>
            )}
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

          {company.ls_subscription_id ? (
            <Button variant="outline" onClick={handleCancelSubscription} disabled={billingLoading} className="text-red-600 hover:text-red-700">
              {billingLoading ? 'Loading...' : 'Cancel Subscription'}
            </Button>
          ) : (
            <div className="space-y-4">
              <p className="text-sm text-gray-600">
                Upgrade to keep access after your trial ends.
              </p>
              <div className="flex justify-center mt-2">
                <div className="inline-flex items-center bg-gray-200 rounded-full p-1">
                  <button
                    onClick={() => setBillingInterval('monthly')}
                    className={`px-3 py-1.5 text-xs font-medium rounded-full transition-all ${
                      billingInterval === 'monthly'
                        ? 'bg-white text-gray-900 shadow-sm'
                        : 'text-gray-600 hover:text-gray-900'
                    }`}
                  >
                    Monthly
                  </button>
                  <button
                    onClick={() => setBillingInterval('annual')}
                    className={`px-3 py-1.5 text-xs font-medium rounded-full transition-all ${
                      billingInterval === 'annual'
                        ? 'bg-white text-gray-900 shadow-sm'
                        : 'text-gray-600 hover:text-gray-900'
                    }`}
                  >
                    Annual <span className="text-green-600 font-semibold">Save 17%</span>
                  </button>
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-4">
                {(Object.keys(PLANS) as PlanKey[]).map((key) => {
                  const plan = PLANS[key]
                  const displayPrice = billingInterval === 'monthly'
                    ? `$${plan.price / 100}`
                    : `$${plan.annualPrice / 100}`
                  const period = billingInterval === 'monthly' ? '/mo' : '/yr'

                  return (
                    <div
                      key={key}
                      onClick={() => setSelectedPlan(key)}
                      className={`relative overflow-visible rounded-lg border p-4 space-y-3 cursor-pointer transition-all ${
                        selectedPlan === key ? 'border-blue-500 border-2 shadow-md bg-blue-50' : 'border-gray-200'
                      }`}
                    >
                      {'popular' in plan && plan.popular && (
                        <span className="absolute -top-2.5 left-1/2 -translate-x-1/2 bg-blue-600 text-white text-[10px] font-semibold px-2 py-0.5 rounded-full">
                          Most Popular
                        </span>
                      )}
                      <div className="text-center">
                        <p className="text-sm font-semibold text-gray-700">{plan.name}</p>
                        <p className="text-2xl font-bold text-gray-900">{displayPrice}<span className="text-sm font-normal text-gray-500">{period}</span></p>
                        {billingInterval === 'annual' && (
                          <p className="text-xs text-green-600 font-medium mt-0.5">Save ${plan.annualSavings / 100}/year</p>
                        )}
                      </div>
                      <ul className="space-y-1.5">
                        {plan.features.map((f) => (
                          <li key={f} className="flex items-start gap-1.5 text-xs text-gray-600">
                            <CheckCircle className="h-3.5 w-3.5 text-green-500 shrink-0 mt-0.5" />
                            {f}
                          </li>
                        ))}
                      </ul>
                      <Button
                        size="sm"
                        variant={selectedPlan === key ? 'default' : 'outline'}
                        className="w-full"
                        onClick={() => handleUpgrade(key)}
                        disabled={billingLoading || company.plan_tier === key}
                      >
                        {company.plan_tier === key ? 'Current Plan' : 'Upgrade'}
                      </Button>
                    </div>
                  )
                })}
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}

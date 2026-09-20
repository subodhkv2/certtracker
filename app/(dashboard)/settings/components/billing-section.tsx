'use client'

import { useState, useEffect, useCallback } from 'react'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog'
import { CreditCard, CheckCircle, AlertTriangle, Mail } from 'lucide-react'
import { type Company } from '@/types'
import { PLANS, type PlanKey } from '@/lib/plans'

declare global {
  interface Window {
    Paddle?: {
      Initialize: (config: { token: string; eventCallback?: (event: PaddleEvent) => void }) => void
      Checkout: {
        open: (config: {
          items: { priceId: string; quantity: number }[]
          customData?: Record<string, string>
          customer?: { email: string }
          settings?: { successUrl?: string }
        }) => void
      }
    }
  }
}

interface PaddleEvent {
  name: string
  data?: Record<string, unknown>
}

interface Props {
  company: Company
}

export function BillingSection({ company }: Props) {
  const [selectedPlan, setSelectedPlan] = useState<PlanKey>('pro')
  const [billingInterval, setBillingInterval] = useState<'monthly' | 'annual'>('monthly')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [cancelOpen, setCancelOpen] = useState(false)
  const [cancelLoading, setCancelLoading] = useState(false)
  const [paddleReady, setPaddleReady] = useState(false)
  const [portalLoading, setPortalLoading] = useState(false)
  const [cancellationScheduled, setCancellationScheduled] = useState(false)
  const [renderedAt] = useState(() => Date.now())

  const trialDaysLeft = company.trial_ends_at
    ? Math.max(0, Math.ceil((new Date(company.trial_ends_at).getTime() - renderedAt) / (1000 * 60 * 60 * 24)))
    : 0
  const trialExpired = company.plan_tier === 'trial' && trialDaysLeft === 0
  const trialTotal = 14
  const trialProgress = Math.min(100, ((trialTotal - trialDaysLeft) / trialTotal) * 100)

  const handlePaddleEvent = useCallback((event: PaddleEvent) => {
    if (event.name === 'checkout.completed') {
      setTimeout(() => window.location.reload(), 2000)
    }
  }, [])

  useEffect(() => {
    const clientToken = process.env.NEXT_PUBLIC_PADDLE_CLIENT_TOKEN
    if (!clientToken) return

    if (window.Paddle) {
      window.Paddle.Initialize({ token: clientToken, eventCallback: handlePaddleEvent })
      const timer = window.setTimeout(() => setPaddleReady(true), 0)
      return () => window.clearTimeout(timer)
    }

    const script = document.createElement('script')
    script.src = 'https://cdn.paddle.com/paddle/v2/paddle.js'
    script.async = true
    script.onload = () => {
      if (window.Paddle) {
        window.Paddle.Initialize({ token: clientToken, eventCallback: handlePaddleEvent })
        setPaddleReady(true)
      }
    }
    document.head.appendChild(script)
  }, [handlePaddleEvent])

  async function handleUpgrade(planKey: string) {
    setLoading(true)
    setError(null)
    try {
      const res = await window.fetch('/api/billing/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ planKey, interval: billingInterval }),
      })
      const data = await res.json()

      if (data.priceId && paddleReady && window.Paddle) {
        window.Paddle.Checkout.open({
          items: [{ priceId: data.priceId, quantity: 1 }],
          customData: { company_id: data.companyId, company_token: data.companyToken },
          customer: data.email ? { email: data.email } : undefined,
          settings: { successUrl: `${window.location.origin}/settings#billing` },
        })
      } else {
        setError(
          'Payment processing is being set up. Please contact support@getcerttracker.com or try again later.'
        )
      }
    } catch {
      setError('Unable to connect to payment service. Please try again later.')
    }
    setLoading(false)
  }

  async function handleCancel() {
    setCancelLoading(true)
    try {
      const res = await window.fetch('/api/billing/portal', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'cancel' }),
      })
      const data = await res.json()
      if (data.cancelled) {
        setCancellationScheduled(true)
      } else {
        setError(data.error || 'Failed to cancel subscription.')
      }
    } catch {
      setError('Failed to cancel subscription.')
    }
    setCancelLoading(false)
    setCancelOpen(false)
  }

  async function handleManageBilling() {
    setPortalLoading(true)
    setError(null)
    try {
      const res = await window.fetch('/api/billing/portal', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'manage' }),
      })
      const data = await res.json()
      if (!res.ok || !data.url) throw new Error(data.error || 'Failed to open billing portal.')
      window.location.assign(data.url)
    } catch (portalError) {
      setError(portalError instanceof Error ? portalError.message : 'Failed to open billing portal.')
      setPortalLoading(false)
    }
  }

  return (
    <div className="space-y-6">
      {company.plan_tier === 'trial' && (
        <Card className={trialExpired ? 'border-red-200 dark:border-red-500/20 bg-red-50 dark:bg-red-500/10' : 'border-yellow-200 dark:border-yellow-500/20 bg-yellow-50 dark:bg-yellow-500/10'}>
          <CardContent className="py-4">
            <div className="flex items-start gap-3">
              <AlertTriangle className={`h-5 w-5 shrink-0 mt-0.5 ${trialExpired ? 'text-red-500' : 'text-yellow-500'}`} />
              <div className="flex-1">
                <p className={`text-sm font-medium ${trialExpired ? 'text-red-900 dark:text-red-400' : 'text-yellow-900 dark:text-yellow-400'}`}>
                  {trialExpired ? 'Your Starter trial has expired' : `${trialDaysLeft} days left in your Starter trial`}
                </p>
                <p className={`text-xs mt-1 ${trialExpired ? 'text-red-700 dark:text-red-400/80' : 'text-yellow-700 dark:text-yellow-400/80'}`}>
                  {trialExpired
                    ? 'Choose a plan below to continue tracking certifications. Your data is safe.'
                    : 'Choose a plan to keep your data and unlock all features.'}
                </p>
                {!trialExpired && (
                  <div className="mt-3 h-2 bg-yellow-200 dark:bg-yellow-500/20 rounded-full overflow-hidden">
                    <div className="h-full bg-yellow-500 rounded-full transition-all" style={{ width: `${trialProgress}%` }} />
                  </div>
                )}
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <CreditCard className="h-5 w-5" /> Billing & Subscription
          </CardTitle>
          <CardDescription>Manage your plan and payment details</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-300">Current Plan</p>
              <div className="flex items-center gap-2 mt-1">
                <Badge className="bg-blue-100 dark:bg-blue-500/10 text-blue-800 dark:text-blue-400 hover:bg-blue-100 dark:hover:bg-blue-500/10">
                  {company.plan_tier.charAt(0).toUpperCase() + company.plan_tier.slice(1)}
                </Badge>
                {company.paddle_subscription_id && (
                  <span className="text-xs text-green-600 flex items-center gap-1">
                    <CheckCircle className="h-3 w-3" /> Active
                  </span>
                )}
              </div>
            </div>
          </div>

          {error && (
            <div className="bg-yellow-50 dark:bg-yellow-500/10 border border-yellow-200 dark:border-yellow-500/20 rounded-lg p-4">
              <div className="flex gap-3">
                <Mail className="h-5 w-5 text-yellow-600 shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm text-yellow-800 dark:text-yellow-400">{error}</p>
                  <a
                    href="mailto:support@getcerttracker.com"
                    className="text-xs text-yellow-700 dark:text-yellow-400/80 underline mt-1 inline-block"
                  >
                    support@getcerttracker.com
                  </a>
                </div>
              </div>
            </div>
          )}

          {company.paddle_subscription_id ? (
            <div className="space-y-3">
              <p className="text-sm text-gray-600 dark:text-gray-300">
                Your subscription is active. Open Paddle to change plans, update payment details, download invoices, or review billing history.
              </p>
              {cancellationScheduled && (
                <div className="rounded-lg border border-blue-200 bg-blue-50 p-3 text-sm text-blue-800 dark:border-blue-500/20 dark:bg-blue-500/10 dark:text-blue-300">
                  Cancellation is scheduled for the end of the current billing period. Paid access remains active until then.
                </div>
              )}
              <Button onClick={() => void handleManageBilling()} disabled={portalLoading}>
                {portalLoading ? 'Opening…' : 'Manage Billing'}
              </Button>
              <Button
                variant="outline"
                onClick={() => setCancelOpen(true)}
                className="text-red-600 hover:text-red-700"
              >
                Cancel Subscription
              </Button>
              <Dialog open={cancelOpen} onOpenChange={setCancelOpen}>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Cancel Subscription</DialogTitle>
                    <DialogDescription>
                      Your paid access will remain active until the end of the current billing period, then premium features will be disabled.
                    </DialogDescription>
                  </DialogHeader>
                  <div className="flex gap-3 mt-4">
                    <Button variant="outline" onClick={() => setCancelOpen(false)} className="flex-1">
                      Keep Subscription
                    </Button>
                    <Button
                      variant="destructive"
                      onClick={handleCancel}
                      disabled={cancelLoading}
                      className="flex-1"
                    >
                      {cancelLoading ? 'Cancelling...' : 'Yes, Cancel'}
                    </Button>
                  </div>
                </DialogContent>
              </Dialog>
            </div>
          ) : (
            <div className="space-y-4">
              <p className="text-sm text-gray-600 dark:text-gray-300">
                Choose a plan to unlock all features and keep tracking certifications.
              </p>

              <div className="flex justify-center">
                <div className="inline-flex items-center bg-gray-100 dark:bg-slate-800 rounded-full p-1">
                  <button
                    onClick={() => setBillingInterval('monthly')}
                    className={`px-4 py-1.5 text-xs font-medium rounded-full transition-all ${
                      billingInterval === 'monthly' ? 'bg-white dark:bg-slate-900 text-gray-900 dark:text-white shadow-sm' : 'text-gray-600 dark:text-gray-300'
                    }`}
                  >
                    Monthly
                  </button>
                  <button
                    onClick={() => setBillingInterval('annual')}
                    className={`px-4 py-1.5 text-xs font-medium rounded-full transition-all ${
                      billingInterval === 'annual' ? 'bg-white dark:bg-slate-900 text-gray-900 dark:text-white shadow-sm' : 'text-gray-600 dark:text-gray-300'
                    }`}
                  >
                    Annual <span className="text-green-600 font-semibold">Save 17%</span>
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {(Object.keys(PLANS) as PlanKey[]).map((key) => {
                  const plan = PLANS[key]
                  const price = billingInterval === 'monthly'
                    ? `$${plan.price / 100}`
                    : `$${plan.annualPrice / 100}`
                  const period = billingInterval === 'monthly' ? '/mo' : '/yr'
                  const isSelected = selectedPlan === key
                  const isCurrent = company.plan_tier === key

                  return (
                    <div
                      key={key}
                      onClick={() => setSelectedPlan(key)}
                      className={`relative overflow-visible rounded-xl border p-4 space-y-3 cursor-pointer transition-all ${
                        isSelected ? 'border-blue-500 border-2 shadow-md bg-blue-50 dark:bg-blue-500/10' : 'border-gray-200 dark:border-white/10 hover:border-gray-300 dark:hover:border-white/20'
                      }`}
                    >
                      {'popular' in plan && plan.popular && (
                        <span className="absolute -top-2.5 left-1/2 -translate-x-1/2 bg-blue-600 text-white text-[10px] font-semibold px-2.5 py-0.5 rounded-full">
                          Most Popular
                        </span>
                      )}
                      <div className="text-center">
                        <p className="text-sm font-semibold text-gray-700 dark:text-gray-200">{plan.name}</p>
                        <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">{plan.description}</p>
                        <p className="text-2xl font-bold text-gray-900 dark:text-white">
                          {price}<span className="text-sm font-normal text-gray-500 dark:text-gray-400">{period}</span>
                        </p>
                        {billingInterval === 'annual' && (
                          <p className="text-xs text-green-600 font-medium mt-0.5">Save ${plan.annualSavings / 100}/year</p>
                        )}
                      </div>
                      <ul className="space-y-1.5">
                        {plan.features.map((f) => (
                          <li key={f} className="flex items-start gap-1.5 text-xs text-gray-600 dark:text-gray-300">
                            <CheckCircle className="h-3.5 w-3.5 text-green-500 shrink-0 mt-0.5" />
                            {f}
                          </li>
                        ))}
                      </ul>
                      <Button
                        size="sm"
                        variant={isSelected ? 'default' : 'outline'}
                        className="w-full"
                        onClick={(e) => { e.stopPropagation(); handleUpgrade(key); }}
                        disabled={loading || isCurrent}
                      >
                        {isCurrent ? 'Current Plan' : loading && isSelected ? 'Processing...' : 'Upgrade'}
                      </Button>
                    </div>
                  )
                })}
              </div>

              <p className="text-xs text-center text-gray-400 dark:text-gray-500 mt-2">
                30-day money-back guarantee on all plans. Cancel anytime.
              </p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}

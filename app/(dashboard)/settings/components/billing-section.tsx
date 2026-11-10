'use client'

import { useState, useEffect, useCallback } from 'react'
import { DashCard, Badge, DashButton, DashGhostButton } from '@/components/dashboard/ui'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog'
import { CreditCard, CheckCircle, AlertTriangle, Mail } from 'lucide-react'
import { type Company } from '@/types'
import { PLANS, type PlanKey } from '@/lib/plans'
import { cn } from '@/lib/utils'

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
  const [activationPending, setActivationPending] = useState(false)
  const [adminRequest, setAdminRequest] = useState<string | null>(null)
  const [adminCopied, setAdminCopied] = useState(false)
  const [changePlan, setChangePlan] = useState<PlanKey>('pro')
  const [changeInterval, setChangeInterval] = useState<'monthly' | 'annual'>('monthly')
  const [changeLoading, setChangeLoading] = useState(false)
  const [changeMsg, setChangeMsg] = useState<string | null>(null)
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
      try { window.localStorage.setItem('certtracker-activation-pending', '1') } catch { /* ignore */ }
      setActivationPending(true)
      setTimeout(() => window.location.reload(), 2000)
    }
  }, [])

  useEffect(() => {
    const clientToken = process.env.NEXT_PUBLIC_PADDLE_CLIENT_TOKEN
    if (!clientToken) return

    if (window.Paddle) {
      window.Paddle.Initialize({ token: clientToken, eventCallback: handlePaddleEvent })
      setPaddleReady(true)
      return
    }

    // F8: retry the Paddle script once before giving up, so a transient
    // load failure is not a dead end at checkout.
    let cancelled = false
    let attempts = 0
    const loadScript = () => {
      if (cancelled) return
      const script = document.createElement('script')
      script.src = 'https://cdn.paddle.com/paddle/v2/paddle.js'
      script.async = true
      script.onload = () => {
        if (cancelled) return
        if (window.Paddle) {
          window.Paddle.Initialize({ token: clientToken, eventCallback: handlePaddleEvent })
          setPaddleReady(true)
        }
      }
      script.onerror = () => {
        if (cancelled) return
        if (attempts < 1) {
          attempts += 1
          window.setTimeout(loadScript, 3000)
        } else {
          setError('Payment form could not be loaded. Please refresh the page and try again, or contact support@getcerttracker.com.')
        }
      }
      document.head.appendChild(script)
    }
    loadScript()
    return () => { cancelled = true }
  }, [handlePaddleEvent])

  // F2: honour the plan/interval the buyer picked on the pricing page.
  // F1a: if a checkout completed but the plan has not flipped yet, show an
  // activation banner instead of inviting a second purchase.
  useEffect(() => {
    try {
      const intendedPlan = window.localStorage.getItem('certtracker-intended-plan')
      const intendedInterval = window.localStorage.getItem('certtracker-intended-interval')
      if (intendedPlan && ['starter', 'pro', 'business', 'fleet'].includes(intendedPlan)) {
        setSelectedPlan(intendedPlan as PlanKey)
      }
      if (intendedInterval === 'monthly' || intendedInterval === 'annual') {
        setBillingInterval(intendedInterval)
      }
      window.localStorage.removeItem('certtracker-intended-plan')
      window.localStorage.removeItem('certtracker-intended-interval')
      if (window.localStorage.getItem('certtracker-activation-pending') === '1') {
        if (company.plan_tier === 'trial') {
          setActivationPending(true)
        } else {
          window.localStorage.removeItem('certtracker-activation-pending')
        }
      }
    } catch {
      // storage unavailable — defaults apply
    }
  }, [])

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

      if (data.error === 'admin_required') {
        setAdminRequest(planKey)
        setAdminCopied(false)
        setLoading(false)
        return
      }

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

  async function copyAdminRequest() {
    if (!adminRequest) return
    const planName = (PLANS as Record<string, { name: string }>)[adminRequest]?.name ?? adminRequest
    const msg = `Hi! Could you please upgrade our CertTracker plan to ${planName} (${billingInterval})? You can do it from Settings > Billing: ${window.location.origin}/settings#billing`
    try {
      await navigator.clipboard.writeText(msg)
      setAdminCopied(true)
    } catch {
      setAdminCopied(false)
    }
  }

  async function handleChangePlan() {
    setChangeLoading(true)
    setChangeMsg(null)
    try {
      const res = await window.fetch('/api/billing/change-plan', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ planKey: changePlan, interval: changeInterval }),
      })
      const data = await res.json()
      if (!res.ok) {
        setChangeMsg(data.error || 'Plan change failed. Please use Manage Billing instead.')
      } else {
        setChangeMsg(data.note || 'Plan change accepted.')
      }
    } catch {
      setChangeMsg('Could not reach the billing service. Please use Manage Billing instead.')
    }
    setChangeLoading(false)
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
      {activationPending && company.plan_tier === 'trial' && (
        <DashCard className="p-5 border-emerald-200/70 bg-emerald-50/60 dark:border-emerald-500/20 dark:bg-emerald-500/5">
          <div className="flex items-start gap-3">
            <CheckCircle className="h-5 w-5 shrink-0 mt-0.5 text-emerald-500" />
            <div className="flex-1">
              <p className="text-sm font-extrabold text-emerald-900 dark:text-emerald-300">Payment received — activating your plan…</p>
              <p className="text-xs mt-1 text-emerald-700 dark:text-emerald-400/80">Please do not pay again. Your plan will switch over automatically once activation completes, and we will email you a confirmation.</p>
            </div>
          </div>
        </DashCard>
      )}
      {company.plan_tier === 'trial' && (
        <DashCard className={cn('p-5', trialExpired ? 'border-rose-200/70 bg-rose-50/60 dark:border-rose-500/20 dark:bg-rose-500/5' : 'border-amber-200/70 bg-amber-50/60 dark:border-amber-500/20 dark:bg-amber-500/5')}>
          <div className="flex items-start gap-3">
            <AlertTriangle className={cn('h-5 w-5 shrink-0 mt-0.5', trialExpired ? 'text-rose-500' : 'text-amber-500')} />
            <div className="flex-1">
              <p className={cn('text-sm font-extrabold', trialExpired ? 'text-rose-900 dark:text-rose-300' : 'text-amber-900 dark:text-amber-300')}>
                {trialExpired ? 'Your Starter trial has expired' : `${trialDaysLeft} days left in your Starter trial`}
              </p>
              <p className={cn('text-xs mt-1', trialExpired ? 'text-rose-700 dark:text-rose-400/80' : 'text-amber-700 dark:text-amber-400/80')}>
                {trialExpired
                  ? 'Choose a plan below to continue tracking certifications. Your data is safe.'
                  : 'Choose a plan to keep your data and unlock all features.'}
              </p>
              {!trialExpired && (
                <div className="mt-3 h-2 bg-amber-200 dark:bg-amber-500/20 rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-amber-400 to-orange-500 rounded-full transition-all" style={{ width: `${trialProgress}%` }} />
                </div>
              )}
            </div>
          </div>
        </DashCard>
      )}

      <DashCard className="p-6 sm:p-8">
        <div className="mb-6 flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-400">
            <CreditCard className="h-5 w-5" />
          </span>
          <div>
            <h2 className="text-lg font-extrabold tracking-tight text-slate-900 dark:text-white">Billing & Subscription</h2>
            <p className="text-sm text-slate-500 dark:text-slate-400">Manage your plan and payment details</p>
          </div>
        </div>

        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-bold text-slate-600 dark:text-slate-300">Current Plan</p>
              <div className="flex items-center gap-2 mt-1.5">
                <Badge color="blue">
                  {company.plan_tier.charAt(0).toUpperCase() + company.plan_tier.slice(1)}
                </Badge>
                {company.paddle_subscription_id && (
                  <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 flex items-center gap-1">
                    <CheckCircle className="h-3 w-3" /> Active
                  </span>
                )}
              </div>
            </div>
          </div>

          {error && (
            <div className="rounded-2xl border border-amber-200 bg-amber-50 p-4 dark:border-amber-500/20 dark:bg-amber-500/10">
              <div className="flex gap-3">
                <Mail className="h-5 w-5 text-amber-600 shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-amber-800 dark:text-amber-300">{error}</p>
                  <a
                    href="mailto:support@getcerttracker.com"
                    className="text-xs text-amber-700 dark:text-amber-400/80 underline mt-1 inline-block"
                  >
                    support@getcerttracker.com
                  </a>
                </div>
              </div>
            </div>
          )}

          {adminRequest && (
            <div className="rounded-2xl border border-blue-200 bg-blue-50 p-4 dark:border-blue-500/20 dark:bg-blue-500/10">
              <p className="text-sm font-medium text-blue-800 dark:text-blue-300">Only admins can manage billing. Send this request to your company admin:</p>
              <p className="mt-2 text-sm text-blue-700 dark:text-blue-400/80">Hi! Could you please upgrade our CertTracker plan to {(PLANS as Record<string, { name: string }>)[adminRequest]?.name ?? adminRequest} ({billingInterval})?</p>
              <button onClick={() => void copyAdminRequest()} className="mt-3 rounded-full bg-blue-600 px-4 py-2 text-xs font-bold text-white hover:bg-blue-700">
                {adminCopied ? 'Copied!' : 'Copy request for admin'}
              </button>
            </div>
          )}

          {company.paddle_subscription_id ? (
            <div className="space-y-3">
              <p className="text-sm text-slate-600 dark:text-slate-300">
                Your subscription is active. Open Paddle to change plans, update payment details, download invoices, or review billing history.
              </p>
              {cancellationScheduled && (
                <div className="rounded-2xl border border-blue-200 bg-blue-50 p-3 text-sm font-medium text-blue-800 dark:border-blue-500/20 dark:bg-blue-500/10 dark:text-blue-300">
                  Cancellation is scheduled for the end of the current billing period. Paid access remains active until then.
                </div>
              )}
              <div className="flex flex-wrap gap-2">
                <DashButton onClick={() => void handleManageBilling()} disabled={portalLoading}>
                  {portalLoading ? 'Opening…' : 'Manage Billing'}
                </DashButton>
                <DashGhostButton
                  onClick={() => setCancelOpen(true)}
                  className="text-rose-600 border-rose-200 hover:border-rose-300 dark:border-rose-500/20 dark:text-rose-300"
                >
                  Cancel Subscription
                </DashGhostButton>
              </div>
              <div className="rounded-2xl border border-slate-200/70 bg-white p-4 dark:border-white/10 dark:bg-slate-900">
                <p className="text-sm font-bold text-slate-700 dark:text-slate-200">Change plan</p>
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">Upgrades apply immediately (prorated). Downgrades apply at your next billing period.</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {(Object.keys(PLANS) as PlanKey[]).map((k) => (
                    <button
                      key={k}
                      onClick={() => setChangePlan(k)}
                      className={cn('rounded-full px-4 py-1.5 text-xs font-bold', changePlan === k ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-600 dark:bg-white/5 dark:text-slate-300')}
                    >
                      {PLANS[k].name}
                    </button>
                  ))}
                </div>
                <div className="mt-3 flex flex-wrap items-center gap-2">
                  <button onClick={() => setChangeInterval('monthly')} className={cn('rounded-full px-4 py-1.5 text-xs font-bold', changeInterval === 'monthly' ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-600 dark:bg-white/5 dark:text-slate-300')}>Monthly</button>
                  <button onClick={() => setChangeInterval('annual')} className={cn('rounded-full px-4 py-1.5 text-xs font-bold', changeInterval === 'annual' ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-600 dark:bg-white/5 dark:text-slate-300')}>Annual</button>
                  <DashButton onClick={() => void handleChangePlan()} disabled={changeLoading}>
                    {changeLoading ? 'Changing…' : 'Change plan'}
                  </DashButton>
                </div>
                {changeMsg && <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">{changeMsg}</p>}
              </div>
              <Dialog open={cancelOpen} onOpenChange={setCancelOpen}>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Cancel Subscription</DialogTitle>
                    <DialogDescription>
                      Your paid access will remain active until the end of the current billing period, then premium features will be disabled.
                    </DialogDescription>
                  </DialogHeader>
                  <div className="flex gap-3 mt-4">
                    <DashGhostButton onClick={() => setCancelOpen(false)} className="flex-1">
                      Keep Subscription
                    </DashGhostButton>
                    <Button
                      variant="destructive"
                      onClick={handleCancel}
                      disabled={cancelLoading}
                      className="flex-1 rounded-full"
                    >
                      {cancelLoading ? 'Cancelling...' : 'Yes, Cancel'}
                    </Button>
                  </div>
                </DialogContent>
              </Dialog>
            </div>
          ) : (
            <div className="space-y-4">
              <p className="text-sm text-slate-600 dark:text-slate-300">
                Choose a plan to unlock all features and keep tracking certifications.
              </p>

              <div className="flex justify-center">
                <div className="inline-flex items-center bg-slate-100 dark:bg-white/5 rounded-full p-1">
                  <button
                    onClick={() => setBillingInterval('monthly')}
                    className={cn('px-4 py-1.5 text-xs font-bold rounded-full transition-all',
                      billingInterval === 'monthly' ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-soft' : 'text-slate-500 dark:text-slate-400'
                    )}
                  >
                    Monthly
                  </button>
                  <button
                    onClick={() => setBillingInterval('annual')}
                    aria-label="Annual billing, save 17%"
                    className={cn('px-4 py-1.5 text-xs font-bold rounded-full transition-all',
                      billingInterval === 'annual' ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-soft' : 'text-slate-500 dark:text-slate-400'
                    )}
                  >
                    Annual <span className="text-emerald-600 font-bold">Save 17%</span>
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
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
                      className={cn('relative rounded-3xl border p-4 space-y-3 cursor-pointer transition-all',
                        isSelected ? 'border-indigo-500 border-2 bg-indigo-50/50 shadow-glow-blue dark:border-indigo-400 dark:bg-indigo-500/10' : 'border-slate-200/70 bg-white hover:border-slate-300 dark:border-white/10 dark:bg-slate-900 dark:hover:border-white/20'
                      )}
                    >
                      {'popular' in plan && plan.popular && (
                        <span className="absolute -top-2.5 left-1/2 -translate-x-1/2 bg-gradient-to-r from-blue-600 to-violet-600 text-white text-[10px] font-bold px-2.5 py-0.5 rounded-full shadow-glow-blue">
                          Most Popular
                        </span>
                      )}
                      <div className="text-center">
                        <p className="text-sm font-extrabold text-slate-700 dark:text-slate-200">{plan.name}</p>
                        <p className="text-xs text-slate-500 dark:text-slate-400 mb-1">{plan.description}</p>
                        <p className="text-2xl font-black text-slate-900 dark:text-white">
                          {price}<span className="text-sm font-medium text-slate-500 dark:text-slate-400">{period}</span>
                        </p>
                        <p className="text-[11px] text-center text-slate-400 dark:text-slate-500">plus applicable taxes</p>
                        {billingInterval === 'annual' && (
                          <p className="text-xs text-emerald-600 font-bold mt-0.5">Save ${plan.annualSavings / 100}/year</p>
                        )}
                      </div>
                      <ul className="space-y-1.5">
                        {plan.features.map((f) => (
                          <li key={f} className="flex items-start gap-1.5 text-xs text-slate-600 dark:text-slate-300">
                            <CheckCircle className="h-3.5 w-3.5 text-emerald-500 shrink-0 mt-0.5" />
                            {f}
                          </li>
                        ))}
                      </ul>
                      {isSelected ? (
                        <span onClick={(e) => e.stopPropagation()}>
                          <DashButton
                            className="w-full"
                            onClick={() => handleUpgrade(key)}
                            disabled={loading || isCurrent}
                          >
                            {isCurrent ? 'Current Plan' : loading ? 'Processing...' : 'Upgrade'}
                          </DashButton>
                        </span>
                      ) : (
                        <span onClick={(e) => e.stopPropagation()}>
                          <DashGhostButton
                            className={cn('w-full', (loading || isCurrent) && 'pointer-events-none opacity-60')}
                            onClick={() => handleUpgrade(key)}
                          >
                            {isCurrent ? 'Current Plan' : 'Upgrade'}
                          </DashGhostButton>
                        </span>
                      )}
                    </div>
                  )
                })}
              </div>

              <p className="text-xs text-center text-slate-400 dark:text-slate-500 mt-2">
                30-day money-back guarantee on new subscriptions. Cancel anytime.
              </p>
            </div>
          )}
        </div>
      </DashCard>
    </div>
  )
}

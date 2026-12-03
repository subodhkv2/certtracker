'use client'

import { useState } from 'react'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/client'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { CheckCircle, Check, Loader2, User, Building2, Mail, Lock, ArrowRight, PartyPopper } from 'lucide-react'
import { Logo } from '@/components/logo'
import { motion } from 'framer-motion'

const industries = [
  { value: 'trucking', label: 'Trucking & Transportation' },
  { value: 'construction', label: 'Construction' },
  { value: 'healthcare', label: 'Healthcare' },
  { value: 'food_service', label: 'Food Service & Restaurant' },
  { value: 'manufacturing', label: 'Manufacturing' },
  { value: 'other', label: 'Other' },
]

const trustIndicators = [
  '14-day free trial',
  'No credit card required',
  'Cancel anytime',
  'Free 48-hour spreadsheet import',
]

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, delay: 0.07 * i, ease: [0.22, 1, 0.36, 1] as const },
  }),
}

const inputCls = 'h-12 rounded-2xl border-slate-200 dark:border-white/15 dark:bg-slate-800 pl-11 transition-all focus:border-indigo-300 focus:ring-4 focus:ring-indigo-100 dark:focus:ring-indigo-500/20'
const iconCls = 'absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400'

export function SignupForm({ initialIndustry = '', initialSource = 'direct', initialPlan, initialInterval }: { initialIndustry?: string; initialSource?: string; initialPlan?: string; initialInterval?: 'monthly' | 'annual' }) {
  const [fullName, setFullName] = useState('')
  const [companyName, setCompanyName] = useState('')
  const [industry, setIndustry] = useState(initialIndustry)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [resendSending, setResendSending] = useState(false)
  const [resendMsg, setResendMsg] = useState('')
  const [alreadyRegistered, setAlreadyRegistered] = useState(false)

  async function handleSignup(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setError('')

    const supabase = createClient()
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        emailRedirectTo: `${window.location.origin}/auth/callback`,
        data: {
          full_name: fullName,
          company_name: companyName,
          industry: industry,
          signup_source: initialSource,
        },
      },
    })

    if (error) {
      setError(error.message)
      setLoading(false)
      return
    }

    // Supabase returns the existing user with an empty `identities` array (and
    // sends no confirmation email) when the email is already registered. Show a
    // clear "account already exists" message instead of the fake "Check your
    // email" page, which traps the user in a resend loop that never delivers.
    if (data.user?.identities?.length === 0) {
      setAlreadyRegistered(true)
      setSuccess(true)
      setLoading(false)
      return
    }

    try {
      if (initialPlan) window.localStorage.setItem('certtracker-intended-plan', initialPlan)
      if (initialInterval) window.localStorage.setItem('certtracker-intended-interval', initialInterval)
    } catch {
      // storage unavailable — billing page falls back to defaults
    }

    setSuccess(true)
    setLoading(false)
  }

  async function handleResend() {
    // The email is already registered (signUp returned the empty-identities
    // signal), so Supabase sends no confirmation email for it. Say so instead
    // of the misleading "Confirmation email resent" message.
    if (alreadyRegistered) {
      setResendMsg('This email already has an account. Please sign in instead.')
      return
    }
    setResendSending(true)
    setResendMsg('')
    try {
      const supabase = createClient()
      const { error } = await supabase.auth.resend({
        type: 'signup',
        email,
        options: { emailRedirectTo: `${window.location.origin}/auth/callback` },
      })
      setResendMsg(error ? error.message : 'Confirmation email resent. Check your inbox (and spam folder).')
    } catch {
      setResendMsg('Could not resend right now. Please try again in a minute.')
    }
    setResendSending(false)
  }

  if (success && alreadyRegistered) {
    return (
      <div className="mesh-hero flex min-h-screen items-center justify-center px-4">
        <motion.div
          className="w-full max-w-md rounded-[2rem] border border-slate-100 dark:border-white/10 bg-white dark:bg-slate-900 p-10 text-center shadow-soft-lg"
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: 'spring', stiffness: 200, damping: 15 }}
          >
            <span className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-indigo-100">
              <User className="h-9 w-9 text-indigo-600" />
            </span>
          </motion.div>
          <h2 className="text-2xl font-black tracking-tight text-slate-900 dark:text-white">Account already exists</h2>
          <p className="mt-2 leading-relaxed text-slate-500 dark:text-slate-400">
            The email <strong className="text-slate-900 dark:text-white">{email}</strong> already has a CertTracker
            account. Please sign in — no confirmation email was sent for this address.
          </p>
          <Link
            href="/login"
            className="mt-6 inline-flex w-full items-center justify-center rounded-full bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 px-6 py-3 text-sm font-bold text-white shadow-glow-blue transition-opacity hover:opacity-90"
          >
            Sign in
          </Link>
          <button
            onClick={() => {
              setSuccess(false)
              setAlreadyRegistered(false)
            }}
            className="mt-4 text-sm font-bold text-indigo-600 dark:text-indigo-400 hover:underline"
          >
            Use a different email
          </button>
        </motion.div>
      </div>
    )
  }

  if (success) {
    return (
      <div className="mesh-hero flex min-h-screen items-center justify-center px-4">
        <motion.div
          className="w-full max-w-md rounded-[2rem] border border-slate-100 dark:border-white/10 bg-white dark:bg-slate-900 p-10 text-center shadow-soft-lg"
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: 'spring', stiffness: 200, damping: 15 }}
          >
            <span className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100">
              <CheckCircle className="h-9 w-9 text-emerald-500" />
            </span>
          </motion.div>
          <h2 className="text-2xl font-black tracking-tight text-slate-900 dark:text-white">Check your email</h2>
          <p className="mt-2 leading-relaxed text-slate-500 dark:text-slate-400">
            We&apos;ve sent a confirmation link to <strong className="text-slate-900 dark:text-white">{email}</strong>.
            Click the link to activate your account. Didn&apos;t get it? Check your spam folder, then resend below.
          </p>
          <button
            onClick={() => void handleResend()}
            disabled={resendSending}
            className="mt-4 inline-flex items-center justify-center rounded-full border border-slate-200 dark:border-white/15 px-6 py-2.5 text-sm font-bold text-slate-700 dark:text-slate-200 transition-colors hover:border-slate-300 disabled:opacity-70"
          >
            {resendSending ? 'Sending…' : 'Resend confirmation email'}
          </button>
          {resendMsg && (
            <p className="mt-3 text-sm text-slate-500 dark:text-slate-400">{resendMsg}</p>
          )}
          <Link
            href="/login"
            className="mt-6 inline-flex w-full items-center justify-center rounded-full border border-slate-200 dark:border-white/15 px-6 py-3 text-sm font-bold text-slate-700 dark:text-slate-200 transition-colors hover:border-slate-300"
          >
            Back to login
          </Link>
        </motion.div>
      </div>
    )
  }

  return (
    <div className="flex min-h-screen">
      {/* Left panel - branding */}
      <div className="mesh-hero relative hidden w-1/2 items-center justify-center overflow-hidden p-12 lg:flex">
        <div className="animate-blob pointer-events-none absolute -left-20 top-20 h-72 w-72 bg-blue-200/50 blur-3xl" />
        <div className="animate-blob pointer-events-none absolute -right-16 bottom-16 h-72 w-72 bg-violet-200/50 blur-3xl" style={{ animationDelay: '5s' }} />
        <motion.div
          className="relative max-w-md"
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <Logo iconSize={48} wordmarkClassName="text-3xl font-serif font-bold tracking-tight text-slate-900 dark:text-white" />

          <h1 className="mt-10 text-4xl font-black leading-tight tracking-tight text-slate-900 dark:text-white">
            Start tracking in{' '}
            <span className="bg-gradient-to-r from-blue-600 to-violet-600 bg-clip-text text-transparent">
              minutes.
            </span>
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-slate-500 dark:text-slate-400">
            Bring certifications, training records, renewal dates, and employee documents into one calm workspace.
          </p>

          <div className="mt-8 rounded-[1.75rem] border border-white/70 dark:border-white/10 bg-white/80 dark:bg-slate-900/80 p-5 shadow-soft backdrop-blur">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-violet-100">
                <PartyPopper className="h-5 w-5 text-violet-600" />
              </span>
              <p className="text-sm font-bold text-slate-800 dark:text-slate-100">Join teams ditching spreadsheet chaos</p>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-slate-500 dark:text-slate-400">
              Import your existing spreadsheet in about 30 seconds per person. Your data, your columns — no re-typing.
            </p>
          </div>

          <div className="mt-8 space-y-3">
            {trustIndicators.map((item, i) => (
              <motion.div
                key={item}
                className="flex items-center gap-3"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 + i * 0.1, duration: 0.5 }}
              >
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-emerald-100">
                  <Check className="h-3.5 w-3.5 text-emerald-600" strokeWidth={3} />
                </span>
                <span className="font-medium text-slate-600 dark:text-slate-300">{item}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Right panel - form */}
      <div className="flex flex-1 items-center justify-center bg-white dark:bg-slate-950 p-6 py-10 sm:p-8">
        <div className="w-full max-w-md">
          <motion.div variants={itemVariants} initial="hidden" animate="visible" custom={0} className="mb-6 flex justify-center lg:hidden">
            <Logo iconSize={40} wordmarkClassName="text-2xl font-serif font-bold tracking-tight text-slate-900 dark:text-white" />
          </motion.div>

          <motion.div
            variants={itemVariants}
            initial="hidden"
            animate="visible"
            custom={1}
            className="rounded-[2rem] border border-slate-100 dark:border-white/10 bg-white dark:bg-slate-900 p-8 shadow-soft-lg"
          >
            <div className="mb-6 text-center">
              <h2 className="text-3xl font-black tracking-tight text-slate-900 dark:text-white">Start your free trial</h2>
              <p className="mt-2 text-slate-500 dark:text-slate-400">14 days free. No credit card required.</p>
            </div>

            <form onSubmit={handleSignup} className="space-y-4">
              {error && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  role="alert"
                  className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-medium text-rose-700"
                >
                  {error}
                </motion.div>
              )}

              <div className="space-y-2">
                <Label htmlFor="fullName" className="text-sm font-bold text-slate-700 dark:text-slate-200">Your Name</Label>
                <div className="relative">
                  <User className={iconCls} />
                  <Input id="fullName" placeholder="John Smith" value={fullName} onChange={(e) => setFullName(e.target.value)} required className={inputCls} />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="companyName" className="text-sm font-bold text-slate-700 dark:text-slate-200">Company Name</Label>
                <div className="relative">
                  <Building2 className={iconCls} />
                  <Input id="companyName" placeholder="ABC Trucking LLC" value={companyName} onChange={(e) => setCompanyName(e.target.value)} required className={inputCls} />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="industry" className="text-sm font-bold text-slate-700 dark:text-slate-200">Industry</Label>
                <Select value={industry} onValueChange={(v) => setIndustry(v ?? '')} required>
                  <SelectTrigger className="h-12 rounded-2xl border-slate-200 dark:border-white/15 dark:bg-slate-800 focus:ring-4 focus:ring-indigo-100 dark:focus:ring-indigo-500/20">
                    <SelectValue placeholder="Select your industry" />
                  </SelectTrigger>
                  <SelectContent className="rounded-2xl">
                    {industries.map((ind) => (
                      <SelectItem key={ind.value} value={ind.value}>{ind.label}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="email" className="text-sm font-bold text-slate-700 dark:text-slate-200">Work Email</Label>
                <div className="relative">
                  <Mail className={iconCls} />
                  <Input id="email" type="email" placeholder="you@company.com" value={email} onChange={(e) => setEmail(e.target.value)} required className={inputCls} />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="password" className="text-sm font-bold text-slate-700 dark:text-slate-200">Password</Label>
                <div className="relative">
                  <Lock className={iconCls} />
                  <Input id="password" type="password" placeholder="At least 8 characters" value={password} onChange={(e) => setPassword(e.target.value)} minLength={8} required className={inputCls} />
                </div>
              </div>

              <div className="pt-1">
                <motion.button
                  type="submit"
                  whileHover={{ y: -1 }}
                  whileTap={{ scale: 0.98 }}
                  disabled={loading}
                  className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 font-bold text-white shadow-glow-blue transition-opacity disabled:opacity-70"
                >
                  {loading ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Creating account...
                    </>
                  ) : (
                    <>
                      Start free trial
                      <ArrowRight className="h-4 w-4" />
                    </>
                  )}
                </motion.button>
              </div>

              <p className="text-center text-xs leading-relaxed text-slate-400">
                By signing up, you agree to our{' '}
                <Link href="/terms" className="font-semibold text-indigo-600 dark:text-indigo-400 hover:underline">Terms of Service</Link>
                {' '}and{' '}
                <Link href="/privacy" className="font-semibold text-indigo-600 dark:text-indigo-400 hover:underline">Privacy Policy</Link>.
              </p>
            </form>

            <div className="mt-6 border-t border-slate-100 dark:border-white/10 pt-6 text-center text-sm text-slate-500 dark:text-slate-400">
              Already have an account?{' '}
              <Link href="/login" className="font-bold text-indigo-600 dark:text-indigo-400 hover:underline">
                Sign in
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}

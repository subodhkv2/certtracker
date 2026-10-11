'use client'

import { useState } from 'react'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/client'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { ShieldCheck, Check, CheckCircle, Loader2, Mail, ArrowLeft, ArrowRight, Clock, Lock } from 'lucide-react'
import { motion } from 'framer-motion'

const trustIndicators = [
  'Secure password reset',
  'Link expires in 1 hour',
  'No account data shared',
]

const miniFeatures = [
  { icon: Lock, tint: 'bg-blue-100 text-blue-600 dark:bg-blue-500/15 dark:text-blue-400', label: 'Secure reset' },
  { icon: Clock, tint: 'bg-amber-100 text-amber-600 dark:bg-amber-500/15 dark:text-amber-400', label: '1-hour link' },
  { icon: Mail, tint: 'bg-violet-100 text-violet-600 dark:bg-violet-500/15 dark:text-violet-400', label: 'Email link' },
]

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, delay: 0.08 * i, ease: [0.22, 1, 0.36, 1] as const },
  }),
}

export function ForgotPasswordForm() {
  const [email, setEmail] = useState('')
  const [loading, setLoading] = useState(false)
  const [sent, setSent] = useState(false)
  const [error, setError] = useState('')

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setError('')

    const supabase = createClient()
    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/auth/callback?next=/reset-password`,
    })

    if (error) {
      setError(error.message)
      setLoading(false)
      return
    }

    setSent(true)
    setLoading(false)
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
          <Link href="/" className="flex items-center gap-3">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500 via-indigo-500 to-violet-500 shadow-glow-blue">
              <ShieldCheck className="h-7 w-7 text-white" strokeWidth={2.5} />
            </span>
            <span className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">CertTracker</span>
          </Link>

          <h1 className="mt-10 text-4xl font-black leading-tight tracking-tight text-slate-900 dark:text-white">
            We&apos;ll get you{' '}
            <span className="bg-gradient-to-r from-blue-600 to-violet-600 bg-clip-text text-transparent">
              back in.
            </span>
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-slate-500 dark:text-slate-400">
            No worries — it happens to the best of us. Enter your email and we&apos;ll send you a secure link to reset your password.
          </p>

          <div className="mt-8 flex gap-3">
            {miniFeatures.map((f) => (
              <div key={f.label} className="flex items-center gap-2 rounded-2xl border border-white/70 dark:border-white/10 bg-white/80 dark:bg-slate-900/80 px-4 py-2.5 shadow-soft backdrop-blur">
                <span className={`flex h-8 w-8 items-center justify-center rounded-xl ${f.tint}`}>
                  <f.icon className="h-4 w-4" />
                </span>
                <span className="text-xs font-bold text-slate-700 dark:text-slate-200">{f.label}</span>
              </div>
            ))}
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
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-emerald-100 dark:bg-emerald-500/15">
                  <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" strokeWidth={3} />
                </span>
                <span className="font-medium text-slate-600 dark:text-slate-300">{item}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Right panel - form */}
      <div className="flex flex-1 items-center justify-center bg-white dark:bg-slate-950 p-6 sm:p-8">
        <div className="w-full max-w-md">
          <motion.div variants={itemVariants} initial="hidden" animate="visible" custom={0} className="mb-8 flex justify-center lg:hidden">
            <Link href="/" className="flex items-center gap-2.5">
              <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500 via-indigo-500 to-violet-500 shadow-glow-blue">
                <ShieldCheck className="h-6 w-6 text-white" strokeWidth={2.5} />
              </span>
              <span className="text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white">CertTracker</span>
            </Link>
          </motion.div>

          <motion.div
            variants={itemVariants}
            initial="hidden"
            animate="visible"
            custom={1}
            className="rounded-[2rem] border border-slate-100 dark:border-white/10 bg-white dark:bg-slate-900 p-8 shadow-soft-lg sm:p-10"
          >
            {sent ? (
              <div className="text-center">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', stiffness: 200, damping: 15 }}
                  className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 dark:bg-emerald-500/15"
                >
                  <CheckCircle className="h-9 w-9 text-emerald-500 dark:text-emerald-400" />
                </motion.div>
                <h2 className="text-3xl font-black tracking-tight text-slate-900 dark:text-white">Check your email</h2>
                <p className="mt-3 text-slate-500 dark:text-slate-400">
                  We&apos;ve sent a password reset link to{' '}
                  <strong className="text-slate-900 dark:text-white">{email}</strong>.
                </p>
                <Link
                  href="/login"
                  className="mt-8 flex h-12 w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 font-bold text-white shadow-glow-blue transition-transform hover:-translate-y-0.5"
                >
                  Back to login
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            ) : (
              <>
                <div className="mb-8 text-center">
                  <h2 className="text-3xl font-black tracking-tight text-slate-900 dark:text-white">Reset your password</h2>
                  <p className="mt-2 text-slate-500 dark:text-slate-400">Enter your email and we&apos;ll send you a reset link</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-5">
                  {error && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      role="alert"
                      className="rounded-2xl border border-rose-200 dark:border-rose-500/25 bg-rose-50 dark:bg-rose-500/10 px-4 py-3 text-sm font-medium text-rose-700 dark:text-rose-300"
                    >
                      {error}
                    </motion.div>
                  )}

                  <div className="space-y-2">
                    <Label htmlFor="email" className="text-sm font-bold text-slate-700 dark:text-slate-200">Email</Label>
                    <div className="relative">
                      <Mail className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                      <Input
                        id="email"
                        type="email"
                        placeholder="you@company.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        className="h-12 rounded-2xl border-slate-200 dark:border-white/15 dark:bg-slate-800 pl-11 transition-all focus:border-indigo-300 focus:ring-4 focus:ring-indigo-100 dark:focus:ring-indigo-500/20"
                      />
                    </div>
                  </div>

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
                        Sending...
                      </>
                    ) : (
                      <>
                        Send reset link
                        <ArrowRight className="h-4 w-4" />
                      </>
                    )}
                  </motion.button>
                </form>

                <div className="mt-6 border-t border-slate-100 dark:border-white/10 pt-6 text-center text-sm text-slate-500 dark:text-slate-400">
                  <Link href="/login" className="inline-flex items-center gap-1.5 font-bold text-indigo-600 dark:text-indigo-400 hover:underline">
                    <ArrowLeft className="h-3.5 w-3.5" />
                    Back to login
                  </Link>
                </div>
              </>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  )
}

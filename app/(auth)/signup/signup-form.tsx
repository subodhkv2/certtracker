'use client'

import { useState } from 'react'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/client'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Shield, CheckCircle, Check, Loader2, User, Building2, Mail, Lock } from 'lucide-react'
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
  'Guided setup',
]

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.08, delayChildren: 0.15 },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.25, 0.4, 0.25, 1] as const } },
}

export function SignupForm({ initialIndustry = '', initialSource = 'direct' }: { initialIndustry?: string; initialSource?: string }) {
  const [fullName, setFullName] = useState('')
  const [companyName, setCompanyName] = useState('')
  const [industry, setIndustry] = useState(initialIndustry)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)

  async function handleSignup(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setError('')

    const supabase = createClient()
    const { error } = await supabase.auth.signUp({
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

    setSuccess(true)
    setLoading(false)
  }

  if (success) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-slate-800/50 px-4">
        <motion.div
          className="w-full max-w-md bg-white dark:bg-slate-900 shadow-md rounded-2xl p-10 text-center border border-gray-100 dark:border-white/10"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, ease: [0.25, 0.4, 0.25, 1] }}
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: 'spring', stiffness: 200, damping: 15 }}
          >
            <div className="flex items-center justify-center w-16 h-16 rounded-full bg-green-100 dark:bg-green-500/10 mx-auto mb-6">
              <CheckCircle className="h-9 w-9 text-green-500" />
            </div>
          </motion.div>
          <motion.h2
            className="text-2xl font-bold text-gray-900 dark:text-white mb-2"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35 }}
          >
            Check your email
          </motion.h2>
          <motion.p
            className="text-gray-600 dark:text-gray-300 mb-6"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45 }}
          >
            We&apos;ve sent a confirmation link to <strong className="text-gray-900 dark:text-white">{email}</strong>.
            Click the link to activate your account.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.55 }}
          >
            <Link href="/login">
              <Button variant="outline" className="w-full h-11 rounded-xl cursor-pointer">Back to login</Button>
            </Link>
          </motion.div>
        </motion.div>
      </div>
    )
  }

  return (
    <div className="min-h-screen flex">
      {/* Left panel - branding */}
      <div className="hidden lg:flex lg:w-1/2 bg-blue-50 dark:bg-blue-500/10 items-center justify-center p-12">
        <motion.div
          className="max-w-md"
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: [0.25, 0.4, 0.25, 1] }}
        >
          <div className="flex items-center gap-3 mb-8">
            <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-blue-600 shadow-sm">
              <Shield className="h-7 w-7 text-white" />
            </div>
            <span className="text-3xl font-bold text-blue-700">CertTracker</span>
          </div>

          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4 leading-tight">
            Start tracking in{' '}
            <span className="text-blue-600">minutes.</span>
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300 mb-10">
            Bring certifications, training records, renewal dates, and employee documents into one clear workspace.
          </p>

          <div className="space-y-4">
            {trustIndicators.map((item, i) => (
              <motion.div
                key={item}
                className="flex items-center gap-3"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 + i * 0.1, duration: 0.5 }}
              >
                <div className="flex items-center justify-center w-6 h-6 rounded-full bg-green-100 dark:bg-green-500/10">
                  <Check className="h-3.5 w-3.5 text-green-600" />
                </div>
                <span className="text-gray-700 dark:text-gray-200 font-medium">{item}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Right panel - form */}
      <div className="flex-1 flex items-center justify-center p-6 sm:p-8 bg-white dark:bg-slate-900">
        <div className="absolute top-0 left-0 right-0 h-1 bg-blue-600 lg:hidden" />

        <motion.div
          className="w-full max-w-md"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Logo (mobile only) */}
          <motion.div variants={itemVariants} className="flex justify-center mb-6 lg:hidden">
            <div className="flex items-center gap-2.5">
              <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-blue-600">
                <Shield className="h-6 w-6 text-white" />
              </div>
              <span className="text-2xl font-bold text-gray-900 dark:text-white">CertTracker</span>
            </div>
          </motion.div>

          {/* Card */}
          <motion.div
            variants={itemVariants}
            className="bg-white dark:bg-slate-900 shadow-md rounded-2xl p-8 border border-gray-100 dark:border-white/10"
          >
            <motion.div variants={itemVariants} className="text-center mb-6">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-1">Start your free trial</h2>
              <p className="text-gray-500 dark:text-gray-400">14 days free. No credit card required.</p>
            </motion.div>

            <form onSubmit={handleSignup} className="space-y-4">
              {error && (
                <motion.div
                  initial={{ opacity: 0, y: -10, height: 0 }}
                  animate={{ opacity: 1, y: 0, height: 'auto' }}
                  role="alert"
                  className="bg-red-50 dark:bg-red-500/10 border border-red-200 dark:border-red-500/20 text-red-700 dark:text-red-400 px-4 py-3 rounded-xl text-sm"
                >
                  {error}
                </motion.div>
              )}

              <motion.div variants={itemVariants} className="space-y-2">
                <Label htmlFor="fullName" className="text-sm font-medium text-gray-700 dark:text-gray-200">Your Name</Label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400 dark:text-gray-500" />
                  <Input
                    id="fullName"
                    placeholder="John Smith"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    required
                    className="pl-10 h-11 rounded-xl transition-all duration-200 focus:ring-2 focus:ring-blue-500 border-gray-200 dark:border-white/10 focus:border-blue-400"
                  />
                </div>
              </motion.div>

              <motion.div variants={itemVariants} className="space-y-2">
                <Label htmlFor="companyName" className="text-sm font-medium text-gray-700 dark:text-gray-200">Company Name</Label>
                <div className="relative">
                  <Building2 className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400 dark:text-gray-500" />
                  <Input
                    id="companyName"
                    placeholder="ABC Trucking LLC"
                    value={companyName}
                    onChange={(e) => setCompanyName(e.target.value)}
                    required
                    className="pl-10 h-11 rounded-xl transition-all duration-200 focus:ring-2 focus:ring-blue-500 border-gray-200 dark:border-white/10 focus:border-blue-400"
                  />
                </div>
              </motion.div>

              <motion.div variants={itemVariants} className="space-y-2">
                <Label htmlFor="industry" className="text-sm font-medium text-gray-700 dark:text-gray-200">Industry</Label>
                <Select value={industry} onValueChange={(v) => setIndustry(v ?? '')} required>
                  <SelectTrigger className="h-11 rounded-xl transition-all duration-200 focus:ring-2 focus:ring-blue-500 border-gray-200 dark:border-white/10 focus:border-blue-400">
                    <SelectValue placeholder="Select your industry" />
                  </SelectTrigger>
                  <SelectContent className="rounded-xl">
                    {industries.map((ind) => (
                      <SelectItem key={ind.value} value={ind.value}>
                        {ind.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </motion.div>

              <motion.div variants={itemVariants} className="space-y-2">
                <Label htmlFor="email" className="text-sm font-medium text-gray-700 dark:text-gray-200">Work Email</Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400 dark:text-gray-500" />
                  <Input
                    id="email"
                    type="email"
                    placeholder="you@company.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="pl-10 h-11 rounded-xl transition-all duration-200 focus:ring-2 focus:ring-blue-500 border-gray-200 dark:border-white/10 focus:border-blue-400"
                  />
                </div>
              </motion.div>

              <motion.div variants={itemVariants} className="space-y-2">
                <Label htmlFor="password" className="text-sm font-medium text-gray-700 dark:text-gray-200">Password</Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400 dark:text-gray-500" />
                  <Input
                    id="password"
                    type="password"
                    placeholder="At least 8 characters"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    minLength={8}
                    required
                    className="pl-10 h-11 rounded-xl transition-all duration-200 focus:ring-2 focus:ring-blue-500 border-gray-200 dark:border-white/10 focus:border-blue-400"
                  />
                </div>
              </motion.div>

              <motion.div variants={itemVariants} className="pt-1">
                <Button
                  type="submit"
                  className="w-full h-11 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-medium transition-colors duration-200 cursor-pointer"
                  disabled={loading}
                >
                  {loading ? (
                    <span className="flex items-center gap-2">
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Creating account...
                    </span>
                  ) : (
                    'Start Free Trial'
                  )}
                </Button>
              </motion.div>

              <motion.p variants={itemVariants} className="text-xs text-gray-500 dark:text-gray-400 text-center">
                By signing up, you agree to our{' '}
                <Link href="/terms" className="text-blue-600 hover:text-blue-700 hover:underline transition-colors">Terms of Service</Link>
                {' '}and{' '}
                <Link href="/privacy" className="text-blue-600 hover:text-blue-700 hover:underline transition-colors">Privacy Policy</Link>.
              </motion.p>
            </form>

            <motion.div variants={itemVariants} className="mt-6 text-center text-sm text-gray-500 dark:text-gray-400">
              Already have an account?{' '}
              <Link href="/login" className="text-blue-600 hover:text-blue-700 hover:underline font-medium transition-colors">
                Sign in
              </Link>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  )
}

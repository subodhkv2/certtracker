'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/client'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Shield, Check, Loader2, Mail, Lock } from 'lucide-react'
import { motion } from 'framer-motion'

const trustIndicators = [
  '14-day free trial',
  'No credit card required',
  'Cancel anytime',
  'SOC 2 compliant',
]

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1, delayChildren: 0.2 },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.25, 0.4, 0.25, 1] as const } },
}

export function LoginForm() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const router = useRouter()

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setError('')

    const supabase = createClient()
    const { error } = await supabase.auth.signInWithPassword({ email, password })

    if (error) {
      setError(error.message)
      setLoading(false)
      return
    }

    router.push('/dashboard')
    router.refresh()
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
            Compliance management,{' '}
            <span className="text-blue-600">simplified.</span>
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300 mb-10">
            Track certifications, automate renewals, and stay audit-ready with the platform trusted by thousands of companies.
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
          <motion.div variants={itemVariants} className="flex justify-center mb-8 lg:hidden">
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
            <motion.div variants={itemVariants} className="text-center mb-8">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-1">Welcome back</h2>
              <p className="text-gray-500 dark:text-gray-400">Sign in to your account</p>
            </motion.div>

            <form onSubmit={handleLogin} className="space-y-5">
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
                <Label htmlFor="email" className="text-sm font-medium text-gray-700 dark:text-gray-200">Email</Label>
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
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    className="pl-10 h-11 rounded-xl transition-all duration-200 focus:ring-2 focus:ring-blue-500 border-gray-200 dark:border-white/10 focus:border-blue-400"
                  />
                </div>
              </motion.div>

              <motion.div variants={itemVariants}>
                <Button
                  type="submit"
                  className="w-full h-11 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-medium transition-colors duration-200 cursor-pointer"
                  disabled={loading}
                >
                  {loading ? (
                    <span className="flex items-center gap-2">
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Signing in...
                    </span>
                  ) : (
                    'Sign In'
                  )}
                </Button>
              </motion.div>

              <motion.div variants={itemVariants} className="text-right">
                <Link href="/forgot-password" className="text-xs text-blue-600 hover:text-blue-700 hover:underline transition-colors">
                  Forgot your password?
                </Link>
              </motion.div>
            </form>

            <motion.div variants={itemVariants} className="mt-6 text-center text-sm text-gray-500 dark:text-gray-400">
              Don&apos;t have an account?{' '}
              <Link href="/signup" className="text-blue-600 hover:text-blue-700 hover:underline font-medium transition-colors">
                Start free trial
              </Link>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  )
}

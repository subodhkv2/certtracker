import Link from 'next/link'
import { ArrowRight, Check, Circle, Sparkles } from 'lucide-react'
import { cn } from '@/lib/utils'

export function OnboardingChecklist({ employees, certifications, courses, industry }: { employees: number; certifications: number; courses: number; industry?: string }) {
  const isTrucking = industry === 'trucking'
  const steps = [
    { label: isTrucking ? 'Add or import drivers' : 'Add or import employees', complete: employees > 0, href: '/employees' },
    { label: isTrucking ? 'Track a CDL or DOT medical card' : 'Track the first certification', complete: certifications > 0, href: '/certifications' },
    { label: isTrucking ? 'Create required driver training' : 'Create a required training course', complete: courses > 0, href: '/training' },
    { label: isTrucking ? 'Review driver compliance' : 'Review the compliance matrix', complete: employees > 0 && (certifications > 0 || courses > 0), href: '/compliance-matrix' },
  ]
  const completed = steps.filter((step) => step.complete).length
  if (completed === steps.length) return null

  return (
    <div className="overflow-hidden rounded-3xl border border-blue-200/60 bg-gradient-to-br from-blue-50 via-indigo-50/60 to-white shadow-soft dark:border-blue-500/20 dark:from-blue-500/10 dark:to-slate-900">
      <div className="grid gap-6 p-5 sm:p-6 lg:grid-cols-[.72fr_1.28fr]">
        <div>
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500 via-indigo-500 to-violet-500 text-white shadow-glow-blue">
            <Sparkles className="h-5 w-5" />
          </div>
          <h2 className="mt-4 text-lg font-extrabold tracking-tight text-slate-900 dark:text-white">
            {isTrucking ? 'Set up your driver compliance workspace' : 'Set up your compliance workspace'}
          </h2>
          <p className="mt-1 text-sm leading-6 text-slate-500 dark:text-slate-400">
            {isTrucking ? 'Start with drivers and their CDL or DOT medical-card expiry dates to make alerts useful.' : 'Complete these steps to see useful alerts, records, and reporting.'}
          </p>
          <div className="mt-4 h-2 overflow-hidden rounded-full bg-blue-100 dark:bg-white/10">
            <div className="h-full rounded-full bg-gradient-to-r from-blue-500 to-violet-500 transition-all" style={{ width: `${(completed / steps.length) * 100}%` }} />
          </div>
          <p className="mt-2 text-xs font-bold text-blue-700 dark:text-blue-300">{completed} of {steps.length} complete</p>
        </div>
        <div className="grid gap-2 sm:grid-cols-2">
          {steps.map((step) => (
            <Link
              key={step.label}
              href={step.href}
              className="group flex items-center justify-between gap-3 rounded-2xl border border-slate-200/70 bg-white p-3.5 shadow-soft transition-all hover:-translate-y-0.5 hover:border-blue-200 hover:shadow-card-hover dark:border-white/10 dark:bg-slate-900"
            >
              <div className="flex items-center gap-3">
                {step.complete ? (
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-emerald-100 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300">
                    <Check className="h-4 w-4" />
                  </span>
                ) : (
                  <Circle className="h-7 w-7 text-slate-300 dark:text-slate-600" />
                )}
                <span className={cn('text-sm font-medium', step.complete ? 'text-slate-400 line-through' : 'text-slate-700 dark:text-slate-200')}>
                  {step.label}
                </span>
              </div>
              <ArrowRight className="h-4 w-4 shrink-0 text-slate-300 transition group-hover:translate-x-0.5 group-hover:text-blue-600 dark:text-slate-600" />
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}

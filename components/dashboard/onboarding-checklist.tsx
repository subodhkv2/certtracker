import Link from 'next/link'
import { ArrowRight, Check, Circle, Sparkles } from 'lucide-react'
import { cn } from '@/lib/utils'
import { IMPORT_REQUEST_MAILTO } from '@/lib/import-request'

/**
 * Onboarding checklist. Copy and completion logic are unchanged.
 * Redesign: plain white card with a solid indigo accent instead of the
 * blue gradient wash, so it reads as part of the app rather than a
 * marketing banner.
 *
 * Import-first (multi-angle review, 10 Nov): step 1 is the free 48-hour
 * done-for-you import — a mailto to the same address the trial drip uses
 * (hello@, "reply to this email"). The step counts as done once any data
 * is in (employees or certifications), however it got there — by import
 * or by hand — so a user who added data manually is never asked to send
 * a spreadsheet they no longer need to send. Still 4 steps; the
 * "X of 4 complete" structure is untouched.
 */
export function OnboardingChecklist({ employees, certifications, courses, industry }: { employees: number; certifications: number; courses: number; industry?: string }) {
  const isTrucking = industry === 'trucking'
  const steps = [
    { label: 'Send your spreadsheet — free import in 48 hours', complete: employees > 0 || certifications > 0, href: IMPORT_REQUEST_MAILTO },
    { label: isTrucking ? 'Track a CDL or DOT medical card' : 'Track the first certification', complete: certifications > 0, href: '/certifications' },
    { label: isTrucking ? 'Create required driver training' : 'Create a required training course', complete: courses > 0, href: '/training' },
    { label: isTrucking ? 'Review driver compliance' : 'Review the compliance matrix', complete: employees > 0 && (certifications > 0 || courses > 0), href: '/compliance-matrix' },
  ]
  const completed = steps.filter((step) => step.complete).length
  if (completed === steps.length) return null
  // Elevation: the next incomplete step is named, so the card always ends
  // in a clear next action (Ramp/Stripe pattern) instead of only reporting
  // a count. The label text is existing copy; "Next up:" is the one added
  // microcopy fragment in this pass — see REFERENCES.md.
  const nextStep = steps.find((step) => !step.complete)

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200/70 bg-white shadow-sm dark:border-white/10 dark:bg-slate-900">
      <div className="grid gap-6 p-5 sm:p-6 lg:grid-cols-[.72fr_1.28fr]">
        <div>
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-sm">
            <Sparkles className="h-5 w-5" />
          </div>
          <h2 className="mt-4 text-lg font-bold tracking-tight text-slate-900 dark:text-white">
            {isTrucking ? 'Set up your driver compliance workspace' : 'Set up your compliance workspace'}
          </h2>
          <p className="mt-1 text-sm leading-6 text-slate-500 dark:text-slate-400">
            {isTrucking ? 'Send your spreadsheet and we\'ll import it free within 48 hours — or add drivers and their CDL or DOT medical-card expiry dates yourself.' : 'Send your spreadsheet and we\'ll import it free within 48 hours — or complete these steps yourself to see useful alerts, records, and reporting.'}
          </p>
          {/* Segmented progress (discrete steps light up one by one, so
              progress feels earned rather than poured): one segment per
              step instead of a single fill bar. */}
          <div
            className="mt-4 flex gap-1"
            role="progressbar"
            aria-valuenow={completed}
            aria-valuemin={0}
            aria-valuemax={steps.length}
            aria-label={`${completed} of ${steps.length} complete`}
          >
            {steps.map((step, i) => (
              <div
                key={step.label}
                className={cn(
                  'h-2 flex-1 rounded-full transition-colors duration-300',
                  i < completed ? 'bg-indigo-600' : 'bg-slate-100 dark:bg-white/10'
                )}
              />
            ))}
          </div>
          <p className="mt-2 text-xs font-bold text-indigo-600 dark:text-indigo-400">{completed} of {steps.length} complete</p>
          {nextStep && (
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">Next up: {nextStep.label}</p>
          )}
        </div>
        <div className="grid gap-2 sm:grid-cols-2">
          {steps.map((step) => {
            // The import step is a mailto, not an in-app route: render it
            // as a plain anchor so no router is involved. Every other step
            // keeps the Next Link. The card content is identical either way.
            const cardClassName = "group flex items-center justify-between gap-3 rounded-xl border border-slate-200/70 bg-white p-3.5 shadow-sm transition-colors hover:border-indigo-200 hover:bg-indigo-50/40 dark:border-white/10 dark:bg-slate-900 dark:hover:border-indigo-500/30 dark:hover:bg-indigo-500/5"
            const cardInner = (
              <>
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
                <ArrowRight className="h-4 w-4 shrink-0 text-slate-300 transition group-hover:translate-x-0.5 group-hover:text-indigo-600 dark:text-slate-600" />
              </>
            )
            return step.href.startsWith('mailto:') ? (
              <a key={step.label} href={step.href} className={cardClassName}>
                {cardInner}
              </a>
            ) : (
              <Link
                key={step.label}
                href={step.href}
                className={cardClassName}
              >
                {cardInner}
              </Link>
            )
          })}
        </div>
      </div>
    </div>
  )
}

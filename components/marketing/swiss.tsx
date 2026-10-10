import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

/**
 * Swiss / International Typographic Style primitives.
 * Grid-first, type-led, hairline rules, one accent color, sharp corners.
 */

export function Kicker({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <p
      className={cn(
        'text-[11px] font-bold uppercase tracking-[0.24em] text-blue-700 dark:text-blue-400',
        className
      )}
    >
      {children}
    </p>
  )
}

export function SectionHead({
  index,
  kicker,
  title,
  lede,
  className,
}: {
  index: string
  kicker: string
  title: ReactNode
  lede?: ReactNode
  className?: string
}) {
  return (
    <div className={cn('border-t-2 border-neutral-900 dark:border-white pt-6', className)}>
      <div className="grid grid-cols-12 gap-6">
        <div className="col-span-12 sm:col-span-2">
          <span className="text-5xl font-extrabold tracking-[-0.04em] text-neutral-900 dark:text-white tabular-nums">
            {index}
          </span>
        </div>
        <div className="col-span-12 sm:col-span-10">
          <Kicker>{kicker}</Kicker>
          <h2 className="mt-3 text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold tracking-[-0.03em] leading-[1.05] text-neutral-900 dark:text-white">
            {title}
          </h2>
          {lede ? (
            <p className="mt-4 max-w-2xl text-base sm:text-lg leading-relaxed text-neutral-600 dark:text-neutral-400">
              {lede}
            </p>
          ) : null}
        </div>
      </div>
    </div>
  )
}

/** Thin horizontal rule used between Swiss blocks. */
export function Rule({ className }: { className?: string }) {
  return <div className={cn('border-t border-neutral-200 dark:border-white/10', className)} aria-hidden="true" />
}

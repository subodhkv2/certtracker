import Link from 'next/link'

/**
 * The one canonical CertTracker logo, used everywhere (navbar, footer,
 * dashboard sidebar, auth pages). Circle gradient (blue #2563EB -> indigo
 * -> violet #7C3AED) with a white shield outline + white check, plus the
 * serif "CertTracker" wordmark from the canonical logo lockup.
 * Do not re-create ad-hoc logo blocks elsewhere — use this component.
 */

export function LogoIcon({ size = 36 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      role="img"
      aria-label="CertTracker logo"
      className="shrink-0"
    >
      <defs>
        <linearGradient id="certtracker-logo-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#2563EB" />
          <stop offset="55%" stop-color="#4F46E5" />
          <stop offset="100%" stop-color="#7C3AED" />
        </linearGradient>
      </defs>
      <circle cx="50" cy="50" r="48" fill="url(#certtracker-logo-gradient)" />
      <path
        d="M34 27 L50 24 L66 27 V52 C66 62 59 70 50 76 C41 70 34 62 34 52 Z"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="3.5"
        strokeLinejoin="round"
      />
      <path
        d="M42 51 L48 57 L60 44"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

type LogoProps = {
  /** Icon diameter in px (default 36, matching the navbar/footer). */
  iconSize?: number
  /** Set false for an icon-only mark. */
  showWordmark?: boolean
  /** Wordmark styling; default is the canonical serif wordmark. */
  wordmarkClassName?: string
  /** Passed through to the home link (used by the dashboard sidebar). */
  onNavigate?: () => void
}

export function Logo({
  iconSize = 36,
  showWordmark = true,
  wordmarkClassName = 'text-lg font-serif font-bold tracking-tight text-slate-900 dark:text-white',
  onNavigate,
}: LogoProps) {
  return (
    <Link href="/" className="flex items-center gap-2.5" onClick={onNavigate}>
      <LogoIcon size={iconSize} />
      {showWordmark && <span className={wordmarkClassName}>CertTracker</span>}
    </Link>
  )
}

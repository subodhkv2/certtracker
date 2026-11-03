import Link from 'next/link'

/**
 * The one canonical CertTracker logo, used everywhere (navbar, footer,
 * dashboard sidebar, auth pages).
 *
 * IMPORTANT: The one canonical CertTracker logo, approved by the user
 * on 2026-11-03: Soft 3D glossy C-ring + check mark in a rounded-square
 * tile (blue-to-violet gradient). /logo-icon.png is the tile (square,
 * transparent corners, 512px); /logo.png pairs the tile with a dark
 * wordmark, /logo-dark.png with a white wordmark. Do not re-create
 * ad-hoc logo blocks elsewhere — use this component.
 */

export function LogoIcon({ size = 36 }: { size?: number }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src="/logo-icon.png"
      alt="CertTracker logo"
      width={size}
      height={size}
      className="shrink-0"
      style={{ width: size, height: size }}
    />
  )
}

type LogoProps = {
  /** Lockup height in px (default 36, matching the navbar/footer). */
  iconSize?: number
  /** Set false for an icon-only mark. */
  showWordmark?: boolean
  /** Kept for call-site compatibility; the wordmark is part of the image. */
  wordmarkClassName?: string
  /** Passed through to the home link (used by the dashboard sidebar). */
  onNavigate?: () => void
}

export function Logo({
  iconSize = 36,
  showWordmark = true,
  wordmarkClassName: _wordmarkClassName,
  onNavigate,
}: LogoProps) {
  if (!showWordmark) {
    return (
      <Link href="/" className="flex items-center" onClick={onNavigate}>
        <LogoIcon size={iconSize} />
      </Link>
    )
  }
  return (
    <Link href="/" className="flex items-center" onClick={onNavigate}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/logo.png"
        alt="CertTracker"
        className="block dark:hidden"
        style={{ height: iconSize, width: 'auto' }}
      />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/logo-dark.png"
        alt="CertTracker"
        className="hidden dark:block"
        style={{ height: iconSize, width: 'auto' }}
      />
    </Link>
  )
}

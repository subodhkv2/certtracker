export function isOwnerEmail(email: string | undefined | null): boolean {
  if (!email) return false
  // Next.js only inlines NEXT_PUBLIC_* values when they are accessed statically.
  // The server-only fallback remains useful in route handlers and server components.
  const raw = process.env.NEXT_PUBLIC_OWNER_EMAIL || process.env.OWNER_EMAIL || ''
  const ownerEmails = raw.split(',').map(e => e.trim().toLowerCase()).filter(Boolean)
  return ownerEmails.includes(email.toLowerCase())
}

export function getEffectivePlanTier(planTier: string, email: string | undefined | null): string {
  if (isOwnerEmail(email)) return 'business'
  return planTier
}

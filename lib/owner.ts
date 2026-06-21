const OWNER_EMAILS_KEY = 'OWNER_EMAIL'
const OWNER_EMAILS_PUBLIC_KEY = 'NEXT_PUBLIC_OWNER_EMAIL'

export function isOwnerEmail(email: string | undefined | null): boolean {
  if (!email) return false
  const raw = process.env[OWNER_EMAILS_PUBLIC_KEY] || process.env[OWNER_EMAILS_KEY] || ''
  const ownerEmails = raw.split(',').map(e => e.trim().toLowerCase()).filter(Boolean)
  return ownerEmails.includes(email.toLowerCase())
}

export function getEffectivePlanTier(planTier: string, email: string | undefined | null): string {
  if (isOwnerEmail(email)) return 'business'
  return planTier
}

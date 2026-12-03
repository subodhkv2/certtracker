import type { Metadata } from 'next'
import { LoginForm } from './login-form'

export const metadata: Metadata = {
  title: 'Sign In | CertTracker',
  description: 'Sign in to your CertTracker account to manage employee certifications and compliance.',
  robots: { index: false, follow: false },
}

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const { error } = await searchParams
  // The auth callback redirects here with ?error=auth when a sign-in link
  // (invite, confirmation, or reset) is invalid or expired. Surface that
  // instead of landing the user on a bare login form with no explanation.
  return <LoginForm authError={error === 'auth'} />
}

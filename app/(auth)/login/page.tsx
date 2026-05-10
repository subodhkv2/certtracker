import type { Metadata } from 'next'
import { LoginForm } from './login-form'

export const metadata: Metadata = {
  title: 'Sign In | CertTracker',
  description: 'Sign in to your CertTracker account to manage employee certifications and compliance.',
  robots: { index: false, follow: false },
}

export default function LoginPage() {
  return <LoginForm />
}

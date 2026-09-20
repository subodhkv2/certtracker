export type Industry = 'trucking' | 'construction' | 'healthcare' | 'food_service' | 'manufacturing' | 'other'

export type PlanTier = 'trial' | 'starter' | 'pro' | 'business' | 'enterprise'

export type CertStatus = 'valid' | 'expiring_soon' | 'expired'

export type UserRole = 'admin' | 'viewer'

export type EmployeeStatus = 'active' | 'inactive'

export interface Company {
  id: string
  name: string
  industry: Industry
  plan_tier: PlanTier
  paddle_customer_id: string | null
  paddle_subscription_id: string | null
  trial_ends_at: string
  email_reminders_enabled: boolean
  sms_reminders_enabled: boolean
  reminder_days: number[]
  timezone: string
  date_format: 'MM/dd/yyyy' | 'dd/MM/yyyy' | 'yyyy-MM-dd'
  created_at: string
}

export interface Profile {
  id: string
  company_id: string
  full_name: string
  role: UserRole
  email: string
  created_at?: string
}

export interface Employee {
  id: string
  company_id: string
  first_name: string
  last_name: string
  email: string | null
  phone: string | null
  job_title: string | null
  location: string | null
  employee_code: string | null
  status: EmployeeStatus
  created_at: string
}

export interface CertType {
  id: string
  industry: Industry | 'all'
  name: string
  description: string | null
  typical_validity_months: number | null
}

export interface Certification {
  id: string
  employee_id: string
  company_id: string
  cert_type_id: string | null
  custom_name: string | null
  issue_date: string
  expiry_date: string
  document_url: string | null
  notes: string | null
  created_at: string
  // Joined fields
  employee?: Employee
  cert_type?: CertType
}

export interface ReminderLog {
  id: string
  certification_id: string
  reminder_type: number
  sent_at: string
  channel: 'email' | 'sms'
  recipient_email: string
}

export function getCertStatus(expiryDate: string): CertStatus {
  const today = new Date()
  const expiry = new Date(expiryDate)
  const diffDays = Math.ceil((expiry.getTime() - today.getTime()) / (1000 * 60 * 60 * 24))

  if (diffDays < 0) return 'expired'
  if (diffDays <= 90) return 'expiring_soon'
  return 'valid'
}

export function getDaysUntilExpiry(expiryDate: string): number {
  const today = new Date()
  const expiry = new Date(expiryDate)
  return Math.ceil((expiry.getTime() - today.getTime()) / (1000 * 60 * 60 * 24))
}

export const PLAN_LIMITS: Record<PlanTier, number> = {
  trial: 10,
  starter: 50,
  pro: 200,
  business: Infinity,
  enterprise: Infinity,
}

import { jsPDF } from 'jspdf'
import fs from 'fs'

const doc = new jsPDF({ unit: 'mm', format: 'a4' })
const pageWidth = 210
const margin = 20
const contentWidth = pageWidth - margin * 2
let y = 20

function addPage() {
  doc.addPage()
  y = 20
}

function checkPage(needed = 20) {
  if (y + needed > 275) addPage()
}

function title(text) {
  doc.setFont('helvetica', 'bold')
  doc.setFontSize(24)
  doc.setTextColor(30, 64, 175)
  doc.text(text, pageWidth / 2, y, { align: 'center' })
  y += 12
}

function subtitle(text) {
  doc.setFont('helvetica', 'normal')
  doc.setFontSize(12)
  doc.setTextColor(100, 100, 100)
  doc.text(text, pageWidth / 2, y, { align: 'center' })
  y += 10
}

function heading(text) {
  checkPage(15)
  doc.setFont('helvetica', 'bold')
  doc.setFontSize(16)
  doc.setTextColor(30, 64, 175)
  doc.text(text, margin, y)
  y += 3
  doc.setDrawColor(30, 64, 175)
  doc.setLineWidth(0.5)
  doc.line(margin, y, margin + contentWidth, y)
  y += 8
}

function subheading(text) {
  checkPage(12)
  doc.setFont('helvetica', 'bold')
  doc.setFontSize(13)
  doc.setTextColor(50, 50, 50)
  doc.text(text, margin, y)
  y += 7
}

function body(text) {
  doc.setFont('helvetica', 'normal')
  doc.setFontSize(11)
  doc.setTextColor(60, 60, 60)
  const lines = doc.splitTextToSize(text, contentWidth)
  for (const line of lines) {
    checkPage(7)
    doc.text(line, margin, y)
    y += 6
  }
  y += 3
}

function bullet(text) {
  doc.setFont('helvetica', 'normal')
  doc.setFontSize(11)
  doc.setTextColor(60, 60, 60)
  const lines = doc.splitTextToSize(text, contentWidth - 8)
  for (let i = 0; i < lines.length; i++) {
    checkPage(7)
    if (i === 0) {
      doc.setTextColor(30, 64, 175)
      doc.text('•', margin + 2, y)
      doc.setTextColor(60, 60, 60)
    }
    doc.text(lines[i], margin + 8, y)
    y += 6
  }
}

function gap(n = 5) { y += n }

// ── Cover ──
y = 60
doc.setFont('helvetica', 'bold')
doc.setFontSize(36)
doc.setTextColor(30, 64, 175)
doc.text('CertTracker', pageWidth / 2, y, { align: 'center' })
y += 14
doc.setFont('helvetica', 'normal')
doc.setFontSize(16)
doc.setTextColor(100, 100, 100)
doc.text('Employee Certification Tracking SaaS', pageWidth / 2, y, { align: 'center' })
y += 10
doc.text('getcerttracker.com', pageWidth / 2, y, { align: 'center' })
y += 30

doc.setFontSize(12)
doc.setTextColor(80, 80, 80)
doc.text('Project Documentation', pageWidth / 2, y, { align: 'center' })
y += 8
doc.text('May 2026', pageWidth / 2, y, { align: 'center' })
y += 8
doc.text('Subodh Kumar', pageWidth / 2, y, { align: 'center' })

// ── Page 2: Problem ──
addPage()

heading('1. The Problem')
body('Small and medium businesses in regulated US industries face significant compliance challenges when managing employee certifications. Government agencies require up-to-date certifications for all workers — and the penalties for non-compliance are severe.')
gap()

subheading('Industries Affected')
bullet('Trucking & Transportation — CDL, hazmat endorsements, medical cards')
bullet('Construction — OSHA safety, crane operator, scaffolding')
bullet('Healthcare — nursing licenses, CPR, HIPAA compliance')
bullet('Food Service — food handler permits, ServSafe, allergen training')
bullet('Manufacturing — forklift operation, lockout/tagout, PPE training')
gap()

subheading('The Cost of Non-Compliance')
bullet('Average fine per expired certification: $16,000+')
bullet('DOT audit penalties can reach $100,000+ for trucking companies')
bullet('OSHA fines up to $156,259 per willful violation')
bullet('Risk of project shutdowns, lost contracts, and liability exposure')
gap()

subheading('How Companies Manage Today')
body('Most small businesses track certifications using spreadsheets, sticky notes, or memory. This leads to:')
bullet('Certifications expiring without anyone noticing')
bullet('No centralized record of employee compliance status')
bullet('Scrambling during audits to locate documents')
bullet('Inability to generate compliance reports on demand')

// ── Page 3: Solution ──
addPage()

heading('2. The Solution: CertTracker')
body('CertTracker is a cloud-based SaaS platform purpose-built for small US businesses to track employee certifications, receive automated expiry reminders, and generate audit-ready compliance reports — all from a simple web dashboard.')
gap()

subheading('Key Value Propositions')
bullet('Never miss an expiring certification — automated email reminders at 90, 60, 30, and 7 days before expiry')
bullet('Instant compliance visibility — dashboard shows red/yellow/green status for every employee')
bullet('Audit-ready reports — generate PDF compliance reports with one click')
bullet('Document storage — upload and access certification documents anytime')
bullet('Industry-specific — pre-loaded certification types for trucking, construction, healthcare, food service, and manufacturing')
gap()

subheading('Target Customers')
body('Small to medium businesses in the US (5-200 employees) operating in regulated industries where employee certifications are legally required. Primary decision makers are operations managers, HR managers, and business owners.')

// ── Page 4: Features ──
addPage()

heading('3. Features')

subheading('Dashboard')
bullet('Real-time overview of total employees, valid/expiring/expired certifications')
bullet('Color-coded status badges (green = valid, yellow = expiring soon, red = expired)')
bullet('Quick-access cards for recently expiring certifications')
gap()

subheading('Employee Management')
bullet('Add, edit, and deactivate employees with full contact details')
bullet('View all certifications per employee in a single profile')
bullet('Search and filter employees by name, status, or department')
gap()

subheading('Certification Tracking')
bullet('Add certifications with issue date, expiry date, and document upload')
bullet('Pre-loaded industry-specific certification types')
bullet('Custom certification names for company-specific requirements')
bullet('Document storage via Supabase Storage (secure cloud)')
gap()

subheading('Automated Reminders')
bullet('Email reminders sent at 90, 60, 30, and 7 days before expiry')
bullet('Sent from alerts@getcerttracker.com (custom domain, DKIM-verified)')
bullet('Powered by Resend email API for reliable delivery')
gap()

subheading('Audit Reports')
bullet('One-click PDF generation of full compliance status')
bullet('Includes employee details, certification status, and expiry dates')
bullet('Filterable by status (all, expiring, expired)')
gap()

subheading('Settings & Billing')
bullet('Company profile management (name, industry)')
bullet('User profile management (name, email)')
bullet('Subscription management with upgrade and cancel options')
bullet('Plan tier display with trial countdown')

// ── Page 5: Tech Stack ──
addPage()

heading('4. Technology Stack')

subheading('Frontend')
bullet('Next.js 16 (App Router with Turbopack) — React-based framework for server and client rendering')
bullet('TypeScript — full type safety across the codebase')
bullet('Tailwind CSS — utility-first CSS framework for responsive design')
bullet('shadcn/ui — accessible, customizable React component library')
bullet('Lucide React — icon library')
bullet('jsPDF — client-side PDF report generation')
gap()

subheading('Backend & Database')
bullet('Supabase (PostgreSQL) — managed database with Row Level Security (RLS)')
bullet('Supabase Auth — email/password authentication with session management')
bullet('Supabase Storage — secure document upload and retrieval')
bullet('Next.js API Routes — serverless API endpoints for billing and webhooks')
gap()

subheading('Payments')
bullet('LemonSqueezy — Merchant of Record handling USD payments globally')
bullet('Subscription-based billing with three tiers')
bullet('Webhook-driven subscription lifecycle management')
bullet('LemonSqueezy handles tax, compliance, and payment processing')
gap()

subheading('Email')
bullet('Resend — transactional email API')
bullet('Custom domain: alerts@getcerttracker.com')
bullet('DNS-verified with DKIM, SPF, and DMARC records')
gap()

subheading('Deployment & Infrastructure')
bullet('Vercel — serverless deployment with edge network')
bullet('Custom domain: getcerttracker.com (DNS via Vercel)')
bullet('Environment variables managed via Vercel CLI')

// ── Page 6: Architecture ──
addPage()

heading('5. System Architecture')

body('CertTracker follows a modern serverless architecture:')
gap()

subheading('Data Flow')
bullet('User authenticates via Supabase Auth (email/password)')
bullet('Client-side components fetch data directly from Supabase with RLS')
bullet('API routes handle billing operations (checkout, cancel, webhooks)')
bullet('Resend sends automated reminder emails via scheduled Supabase Edge Functions')
bullet('LemonSqueezy webhooks update subscription status in real-time')
gap()

subheading('Database Schema')
bullet('companies — organization details, plan tier, subscription IDs')
bullet('profiles — user accounts linked to companies with roles (admin/viewer)')
bullet('employees — employee records with contact info and status')
bullet('cert_types — industry-specific certification type catalog')
bullet('certifications — individual certification records with dates and documents')
bullet('reminder_logs — audit trail of all sent reminders')
gap()

subheading('Security')
bullet('Row Level Security (RLS) on all tables — users can only access their company data')
bullet('Server-side authentication verification on all API routes')
bullet('HMAC SHA256 webhook signature verification')
bullet('Secure document storage with authenticated URLs')

// ── Page 7: Pricing ──
addPage()

heading('6. Pricing')

body('CertTracker uses a simple, transparent pricing model with three subscription tiers plus a free trial:')
gap()

subheading('Free Trial')
bullet('14-day trial with full feature access')
bullet('Up to 10 employees')
bullet('No credit card required to start')
gap()

subheading('Starter — $49/month')
bullet('Up to 25 employees')
bullet('Email reminders')
bullet('Basic audit reports')
bullet('Email support')
gap()

subheading('Pro — $99/month')
bullet('Up to 75 employees')
bullet('Email + SMS reminders')
bullet('Advanced audit reports')
bullet('Employee self-upload portal')
bullet('Email + chat support')
gap()

subheading('Business — $149/month')
bullet('Up to 200 employees')
bullet('Email + SMS reminders')
bullet('Advanced audit reports')
bullet('Employee self-upload portal')
bullet('Multi-location support')
bullet('Priority support')
gap()

subheading('Enterprise')
body('Custom pricing for organizations with 200+ employees. Contact sales for a tailored solution.')

// ── Page 8: Payment Journey ──
addPage()

heading('7. Payment Provider Journey')

body('Selecting the right payment provider was a critical decision, especially for an India-based founder accepting USD payments from US customers. The journey went through three providers before finding the right fit:')
gap()

subheading('Attempt 1: Stripe')
bullet('Initial choice — industry standard for SaaS billing')
bullet('Problem: Stripe India is invite-only and not publicly available')
bullet('Tried registering as US entity — requires SSN and US address for verification')
bullet('Result: Not viable for an Indian founder without US entity')
gap()

subheading('Attempt 2: Razorpay')
bullet('Indian payment gateway with international payment support')
bullet('Problem: Razorpay subscription API only supports INR currency')
bullet('Created plans in INR (equivalent USD amounts) — but US customers would see prices in Rupees')
bullet('Confusing UX for US customers seeing unfamiliar currency')
bullet('Result: Poor customer experience for target US market')
gap()

subheading('Attempt 3: LemonSqueezy (Final Choice)')
bullet('Merchant of Record — handles global payments in USD')
bullet('Indian founders can receive payouts to Indian bank accounts')
bullet('Handles tax compliance, invoicing, and payment processing')
bullet('Clean checkout experience showing USD pricing to US customers')
bullet('Simple webhook integration for subscription lifecycle')
bullet('Result: Perfect fit — USD payments, Indian bank payouts, no entity required')

// ── Page 9: Deployment ──
addPage()

heading('8. Deployment & Configuration')

subheading('Vercel Deployment')
bullet('Production deployment via npx vercel --prod')
bullet('Custom domain: getcerttracker.com')
bullet('DNS managed through Vercel (nameservers migrated from Hostinger)')
bullet('Automatic SSL/TLS certificates')
gap()

subheading('Environment Variables')
body('All secrets and configuration are managed via Vercel environment variables:')
bullet('NEXT_PUBLIC_SUPABASE_URL — Supabase project URL')
bullet('NEXT_PUBLIC_SUPABASE_ANON_KEY — Supabase anonymous key')
bullet('SUPABASE_SERVICE_ROLE_KEY — server-side Supabase access')
bullet('LEMONSQUEEZY_API_KEY — LemonSqueezy API authentication')
bullet('LEMONSQUEEZY_STORE_ID — LemonSqueezy store identifier')
bullet('LEMONSQUEEZY_WEBHOOK_SECRET — webhook signature verification')
bullet('LEMONSQUEEZY_VARIANT_ID_STARTER/PRO/BUSINESS — plan variant IDs')
bullet('RESEND_API_KEY — email sending authentication')
gap()

subheading('DNS Records (getcerttracker.com)')
bullet('DKIM TXT record — email authentication for Resend')
bullet('SPF MX record — mail routing for Resend')
bullet('SPF TXT record — sender policy framework')
bullet('DMARC TXT record — domain-based message authentication')

// ── Page 10: Roadmap ──
addPage()

heading('9. What\'s Next')

subheading('Immediate (Post-Launch)')
bullet('LemonSqueezy store activation approval (pending review)')
bullet('Test end-to-end payment flow with real credit card')
bullet('Set up Supabase Edge Function for automated daily reminder emails')
bullet('Add SMS reminders via Twilio for Pro and Business plans')
gap()

subheading('Short-Term (1-3 Months)')
bullet('Employee self-upload portal — employees upload their own certificates')
bullet('Multi-location support for Business tier')
bullet('Team member invites with viewer role')
bullet('Bulk employee import via CSV')
bullet('Mobile-responsive optimization')
gap()

subheading('Medium-Term (3-6 Months)')
bullet('Mobile app (React Native) for on-the-go access')
bullet('Integration with HR systems (Gusto, ADP)')
bullet('Custom reminder schedules per certification type')
bullet('Compliance calendar view')
bullet('API access for enterprise customers')
gap()

subheading('Long-Term Vision')
bullet('AI-powered certification recognition from document photos')
bullet('Regulatory change alerts by industry')
bullet('Multi-company management for consultants and franchises')
bullet('Marketplace for certified training providers')

// ── Final Page ──
addPage()
y = 80
doc.setFont('helvetica', 'bold')
doc.setFontSize(28)
doc.setTextColor(30, 64, 175)
doc.text('CertTracker', pageWidth / 2, y, { align: 'center' })
y += 14
doc.setFont('helvetica', 'normal')
doc.setFontSize(14)
doc.setTextColor(100, 100, 100)
doc.text('Never miss an expiring certification.', pageWidth / 2, y, { align: 'center' })
y += 20
doc.setFontSize(12)
doc.text('getcerttracker.com', pageWidth / 2, y, { align: 'center' })
y += 10
doc.text('Built by Subodh Kumar', pageWidth / 2, y, { align: 'center' })
y += 10
doc.text('May 2026', pageWidth / 2, y, { align: 'center' })

// ── Save ──
const buffer = Buffer.from(doc.output('arraybuffer'))
fs.writeFileSync('CertTracker_Documentation.pdf', buffer)
console.log('PDF generated: CertTracker_Documentation.pdf')
console.log(`Pages: ${doc.getNumberOfPages()}`)

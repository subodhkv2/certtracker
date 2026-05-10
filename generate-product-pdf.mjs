import pkg from 'jspdf'
const { jsPDF } = pkg
import autoTable from 'jspdf-autotable'
import fs from 'fs'

const doc = new jsPDF()
const W = doc.internal.pageSize.getWidth()
const H = doc.internal.pageSize.getHeight()
let y = 0

function addPage() {
  doc.addPage()
  y = 20
}

function header(text, size = 18) {
  if (y > H - 40) addPage()
  doc.setFontSize(size)
  doc.setTextColor(30, 58, 122)
  doc.setFont('helvetica', 'bold')
  doc.text(text, 14, y)
  y += size * 0.6
}

function subheader(text) {
  if (y > H - 30) addPage()
  doc.setFontSize(13)
  doc.setTextColor(50, 50, 50)
  doc.setFont('helvetica', 'bold')
  doc.text(text, 14, y)
  y += 7
}

function body(text, indent = 14) {
  if (y > H - 25) addPage()
  doc.setFontSize(10)
  doc.setTextColor(60, 60, 60)
  doc.setFont('helvetica', 'normal')
  const lines = doc.splitTextToSize(text, W - indent - 14)
  doc.text(lines, indent, y)
  y += lines.length * 5
}

function bullet(text, indent = 20) {
  if (y > H - 25) addPage()
  doc.setFontSize(10)
  doc.setTextColor(60, 60, 60)
  doc.setFont('helvetica', 'normal')
  doc.text('•', indent - 5, y)
  const lines = doc.splitTextToSize(text, W - indent - 14)
  doc.text(lines, indent, y)
  y += lines.length * 5 + 1
}

function spacer(h = 6) { y += h }

// ============================
// COVER PAGE
// ============================
doc.setFillColor(30, 58, 122)
doc.rect(0, 0, W, H, 'F')

doc.setTextColor(255, 255, 255)
doc.setFontSize(40)
doc.setFont('helvetica', 'bold')
doc.text('CertTracker', W / 2, 80, { align: 'center' })

doc.setFontSize(16)
doc.setFont('helvetica', 'normal')
doc.text('Employee Certification Tracking', W / 2, 95, { align: 'center' })
doc.text('for Regulated Industries', W / 2, 103, { align: 'center' })

doc.setFontSize(12)
doc.text('Product Documentation — Source of Truth', W / 2, 130, { align: 'center' })

doc.setFontSize(10)
doc.text('getcerttracker.com', W / 2, 155, { align: 'center' })
doc.text(`Version 1.0 — ${new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}`, W / 2, 163, { align: 'center' })

doc.setFontSize(9)
doc.text('Confidential', W / 2, H - 30, { align: 'center' })

// ============================
// PAGE 2: THE PROBLEM
// ============================
addPage()
y = 25

header('THE PROBLEM', 22)
spacer(4)

body('Regulated industries in the United States — trucking, construction, healthcare, food service, and manufacturing — require employees to hold valid certifications at all times. When certifications expire, companies face severe consequences:')
spacer(4)

autoTable(doc, {
  startY: y,
  head: [['Industry', 'Certification Example', 'Fine / Consequence']],
  body: [
    ['Trucking', 'CDL Medical Card, HAZMAT', '$16,000 per violation (FMCSA)'],
    ['Construction', 'OSHA 10/30, Crane Operator', '$161,323 per willful violation (OSHA)'],
    ['Healthcare', 'RN License, HIPAA Training', 'Up to $1.5 million/year (HIPAA)'],
    ['Food Service', 'Food Handler Permit', 'Same-day restaurant shutdown'],
    ['Manufacturing', 'Forklift License, LOTO', '$16,131+ per violation (OSHA)'],
  ],
  styles: { fontSize: 9, cellPadding: 4 },
  headStyles: { fillColor: [30, 58, 122], textColor: [255, 255, 255] },
  margin: { left: 14 },
})
y = doc.lastAutoTable.finalY + 10

subheader('How Companies Track Certifications Today')
spacer(2)
bullet('Spreadsheets — error-prone, no reminders, no audit trail')
bullet('Paper files — lost, damaged, impossible to search')
bullet('Memory — "I think John renewed his CDL last month"')
bullet('Nothing — discovered during an audit or DOT inspection')
spacer(4)
body('The result: companies discover expired certifications only when an auditor shows up, a driver gets pulled over, or an accident triggers an investigation. By then, the fine is already issued.')

// ============================
// PAGE 3: THE SOLUTION
// ============================
addPage()
y = 25

header('THE SOLUTION', 22)
spacer(4)

body('CertTracker is a web-based SaaS platform that automatically tracks employee certifications, sends reminders before they expire, and generates audit-ready compliance reports. It replaces spreadsheets and paper files with a simple, purpose-built system.')
spacer(6)

subheader('How It Works')
spacer(2)
bullet('Step 1: Add Your Employees — 30 seconds per person. Enter name, role, location.')
bullet('Step 2: Track Their Certifications — Select from industry-specific templates (CDL, OSHA 30, ServSafe, etc.) or add custom certs. Upload document photos or PDFs.')
bullet('Step 3: Get Automatic Alerts — Email reminders at 90, 60, 30, and 7 days before expiry. SMS reminders for Pro/Business plans. Never miss a renewal deadline.')
bullet('Step 4: Stay Audit-Ready — Generate professional PDF compliance reports in one click. Filter by status, date range, or location.')
spacer(6)

subheader('Key Value Propositions')
spacer(2)
bullet('15-minute setup — no training, no implementation consultants')
bullet('90-day advance warning — catch expiring certs before they become fines')
bullet('Audit-ready reports — hand a professional PDF to any auditor')
bullet('Pre-loaded templates — CDL, DOT, OSHA, HAZMAT, ServSafe, RN, and 30+ more')
bullet('No employee login needed — employees upload certs via shareable link')

// ============================
// PAGE 4: FEATURES
// ============================
addPage()
y = 25

header('FEATURES', 22)
spacer(4)

autoTable(doc, {
  startY: y,
  head: [['Feature', 'Description', 'Plan']],
  body: [
    ['Employee Management', 'Add employees individually or bulk import via CSV. Track name, role, location, contact info.', 'All'],
    ['Certification Tracking', 'Select from 35+ industry cert templates or add custom certs. Upload document photos/PDFs.', 'All'],
    ['Email Reminders', 'Automated email alerts at 90, 60, 30, and 7 days before expiry. Sent to employee + all admins.', 'All'],
    ['SMS Reminders', 'Text message alerts to employee phone numbers for urgent reminders.', 'Pro+'],
    ['Compliance Dashboard', 'Real-time overview: total employees, active certs, expiring soon (yellow), expired (red).', 'All'],
    ['Basic Audit Reports', 'PDF report of all employees and certification statuses. One-click download.', 'All'],
    ['Advanced Audit Reports', 'Filtered reports by status, date range, location. Expiring-only report. CSV export.', 'Pro+'],
    ['Document Storage', 'Upload and store certification documents (PDF, JPG, PNG). Access anytime via signed URLs.', 'All'],
    ['Employee Self-Upload', 'Generate a shareable link — employees upload their own certs without logging in. 7-day expiry.', 'Pro+'],
    ['Bulk CSV Import', 'Import employees from CSV file. Validates data, shows preview, enforces plan limits.', 'All'],
    ['Multi-Location Support', 'Assign employees to locations (e.g. "Dallas Warehouse"). Filter by location.', 'Business'],
    ['Industry Templates', '35+ pre-loaded cert types for trucking, construction, healthcare, food service, manufacturing.', 'All'],
    ['Mobile Responsive', 'Full dashboard works on phones and tablets. Hamburger menu, responsive tables.', 'All'],
  ],
  styles: { fontSize: 8, cellPadding: 3 },
  headStyles: { fillColor: [30, 58, 122], textColor: [255, 255, 255] },
  columnStyles: {
    0: { cellWidth: 40, fontStyle: 'bold' },
    2: { cellWidth: 25, halign: 'center' },
  },
  margin: { left: 14 },
})
y = doc.lastAutoTable.finalY + 10

// ============================
// PAGE 5: PRICING
// ============================
addPage()
y = 25

header('PRICING', 22)
spacer(2)
body('All plans include a 30-day free trial. No credit card required.')
spacer(4)

autoTable(doc, {
  startY: y,
  head: [['', 'Starter', 'Pro (Most Popular)', 'Business']],
  body: [
    ['Price', '$49/month', '$99/month', '$149/month'],
    ['Employees', 'Up to 25', 'Up to 75', 'Up to 200'],
    ['Email Reminders', '✓', '✓', '✓'],
    ['SMS Reminders', '—', '✓', '✓'],
    ['Basic Reports', '✓', '✓', '✓'],
    ['Advanced Reports + CSV', '—', '✓', '✓'],
    ['Document Upload', '✓', '✓', '✓'],
    ['Self-Upload Portal', '—', '✓', '✓'],
    ['Multi-Location', '—', '—', '✓'],
    ['Cert Templates', '✓', '✓', '✓'],
    ['Support', 'Email', 'Email + Chat', 'Priority'],
  ],
  styles: { fontSize: 9, cellPadding: 4, halign: 'center' },
  headStyles: { fillColor: [30, 58, 122], textColor: [255, 255, 255] },
  columnStyles: {
    0: { halign: 'left', fontStyle: 'bold', cellWidth: 45 },
  },
  margin: { left: 14 },
  didParseCell: function (data) {
    if (data.section === 'body') {
      const val = data.cell.raw
      if (val === '✓') data.cell.styles.textColor = [22, 163, 74]
      if (val === '—') data.cell.styles.textColor = [180, 180, 180]
    }
  },
})
y = doc.lastAutoTable.finalY + 10

spacer(2)
body('Pricing tagline: "Pay $49/month or risk a $16,000 fine. The math is simple."')

// ============================
// PAGE 6: CERTIFICATION TEMPLATES
// ============================
addPage()
y = 25

header('CERTIFICATION TEMPLATES', 22)
spacer(2)
body('CertTracker comes pre-loaded with 35+ certification types across 5 regulated industries. Companies can also add custom certifications.')
spacer(4)

subheader('Trucking (7 cert types)')
spacer(1)
autoTable(doc, {
  startY: y,
  head: [['Certification', 'Typical Validity']],
  body: [
    ['Commercial Driver\'s License (CDL)', '48 months'],
    ['DOT Medical Card', '24 months'],
    ['HAZMAT Endorsement', '48 months'],
    ['TWIC Card', '60 months'],
    ['Drug & Alcohol Test (DOT)', '12 months'],
    ['Defensive Driving Course', '12 months'],
    ['ELD Training', '12 months'],
  ],
  styles: { fontSize: 8, cellPadding: 3 },
  headStyles: { fillColor: [59, 130, 246], textColor: [255, 255, 255] },
  margin: { left: 14 },
})
y = doc.lastAutoTable.finalY + 8

subheader('Construction (8 cert types)')
spacer(1)
autoTable(doc, {
  startY: y,
  head: [['Certification', 'Typical Validity']],
  body: [
    ['OSHA 10-Hour', 'No expiration'],
    ['OSHA 30-Hour', 'No expiration'],
    ['Fall Protection Training', '12 months'],
    ['Crane Operator (NCCCO)', '60 months'],
    ['Forklift Operator License', '36 months'],
    ['Confined Space Entry', '12 months'],
    ['First Aid/CPR', '24 months'],
    ['Scaffold Safety', '12 months'],
  ],
  styles: { fontSize: 8, cellPadding: 3 },
  headStyles: { fillColor: [245, 158, 11], textColor: [255, 255, 255] },
  margin: { left: 14 },
})
y = doc.lastAutoTable.finalY + 8

if (y > H - 80) addPage()

subheader('Healthcare (8 cert types)')
spacer(1)
autoTable(doc, {
  startY: y,
  head: [['Certification', 'Typical Validity']],
  body: [
    ['Registered Nurse License (RN)', '24 months'],
    ['Licensed Practical Nurse (LPN)', '24 months'],
    ['BLS/CPR Certification', '24 months'],
    ['ACLS Certification', '24 months'],
    ['HIPAA Training', '12 months'],
    ['DEA Registration', '36 months'],
    ['Medical License (state)', '24 months'],
    ['CNA Certification', '24 months'],
  ],
  styles: { fontSize: 8, cellPadding: 3 },
  headStyles: { fillColor: [16, 185, 129], textColor: [255, 255, 255] },
  margin: { left: 14 },
})
y = doc.lastAutoTable.finalY + 8

if (y > H - 60) addPage()

subheader('Food Service (4 cert types)')
spacer(1)
autoTable(doc, {
  startY: y,
  head: [['Certification', 'Typical Validity']],
  body: [
    ['Food Handler\'s Permit', '24 months'],
    ['Food Manager Certification (ServSafe)', '60 months'],
    ['Alcohol Server Certification', '24 months'],
    ['Food Allergen Training', '24 months'],
  ],
  styles: { fontSize: 8, cellPadding: 3 },
  headStyles: { fillColor: [239, 68, 68], textColor: [255, 255, 255] },
  margin: { left: 14 },
})
y = doc.lastAutoTable.finalY + 8

if (y > H - 60) addPage()

subheader('Manufacturing (5 cert types)')
spacer(1)
autoTable(doc, {
  startY: y,
  head: [['Certification', 'Typical Validity']],
  body: [
    ['Forklift Operator License', '36 months'],
    ['LOTO Training (Lockout/Tagout)', '12 months'],
    ['Confined Space Entry', '12 months'],
    ['Hazard Communication (HazCom/GHS)', '12 months'],
    ['Respiratory Protection', '12 months'],
  ],
  styles: { fontSize: 8, cellPadding: 3 },
  headStyles: { fillColor: [107, 114, 128], textColor: [255, 255, 255] },
  margin: { left: 14 },
})
y = doc.lastAutoTable.finalY + 8

if (y > H - 50) addPage()

subheader('General — All Industries (4 cert types)')
spacer(1)
autoTable(doc, {
  startY: y,
  head: [['Certification', 'Typical Validity']],
  body: [
    ['First Aid/CPR', '24 months'],
    ['Fire Safety Training', '12 months'],
    ['Sexual Harassment Training', '12 months'],
    ['Workers\' Compensation Training', '12 months'],
  ],
  styles: { fontSize: 8, cellPadding: 3 },
  headStyles: { fillColor: [139, 92, 246], textColor: [255, 255, 255] },
  margin: { left: 14 },
})
y = doc.lastAutoTable.finalY + 10

// ============================
// PAGE: TECH STACK
// ============================
addPage()
y = 25

header('TECH STACK', 22)
spacer(4)

autoTable(doc, {
  startY: y,
  head: [['Layer', 'Technology', 'Purpose']],
  body: [
    ['Frontend', 'Next.js 16 (App Router)', 'React framework with SSR, routing, API routes'],
    ['Frontend', 'React 19', 'UI rendering'],
    ['Frontend', 'Tailwind CSS 4', 'Styling'],
    ['Frontend', 'shadcn/ui', 'Pre-built accessible UI components'],
    ['Frontend', 'Lucide React', 'Icon library'],
    ['Database', 'Supabase (PostgreSQL)', 'Database, auth, file storage, RLS'],
    ['Auth', 'Supabase Auth', 'Email/password authentication, session management'],
    ['File Storage', 'Supabase Storage', 'Certification document storage (PDF, JPG, PNG)'],
    ['Payments', 'LemonSqueezy', 'Subscription billing, checkout, webhooks'],
    ['Email', 'Resend', 'Transactional email (reminders, alerts)'],
    ['SMS', 'Twilio', 'SMS reminders for Pro/Business plans'],
    ['PDF Reports', 'jsPDF + jspdf-autotable', 'Compliance report PDF generation'],
    ['Hosting', 'Vercel', 'Serverless deployment, edge functions, cron jobs'],
    ['Testing', 'Vitest', 'Unit and integration tests (75 tests)'],
    ['Language', 'TypeScript', 'Type-safe development'],
  ],
  styles: { fontSize: 9, cellPadding: 3 },
  headStyles: { fillColor: [30, 58, 122], textColor: [255, 255, 255] },
  columnStyles: {
    0: { cellWidth: 30, fontStyle: 'bold' },
    1: { cellWidth: 50 },
  },
  margin: { left: 14 },
})
y = doc.lastAutoTable.finalY + 10

subheader('Architecture Overview')
spacer(2)
bullet('Server-side rendering (SSR) for dashboard pages via Next.js App Router')
bullet('Client-side components for interactive forms and real-time updates')
bullet('API routes handle billing, reports, uploads, and cron jobs')
bullet('Supabase Row Level Security (RLS) ensures data isolation per company')
bullet('Service role key used only server-side for public upload portal and cron jobs')
bullet('Vercel Cron triggers daily expiration checks at 1 PM UTC')
bullet('Middleware protects dashboard routes, allows public access to /upload/:token')
spacer(6)

subheader('API Endpoints')
spacer(2)
autoTable(doc, {
  startY: y,
  head: [['Endpoint', 'Method', 'Purpose']],
  body: [
    ['/api/billing/checkout', 'POST', 'Create LemonSqueezy checkout session'],
    ['/api/billing/portal', 'POST', 'Cancel subscription / manage billing'],
    ['/api/webhooks/lemonsqueezy', 'POST', 'Handle payment events (subscription lifecycle)'],
    ['/api/cron/check-expirations', 'GET', 'Daily cron: send email + SMS reminders'],
    ['/api/reports/generate', 'GET', 'Generate filtered PDF compliance report'],
    ['/api/reports/csv', 'GET', 'Export certifications as CSV (Pro+)'],
    ['/api/upload-token', 'POST', 'Generate employee self-upload link (Pro+)'],
    ['/api/upload/[token]', 'GET/POST', 'Public cert upload via token (no auth)'],
  ],
  styles: { fontSize: 8, cellPadding: 3 },
  headStyles: { fillColor: [30, 58, 122], textColor: [255, 255, 255] },
  columnStyles: {
    0: { cellWidth: 50 },
    1: { cellWidth: 20, halign: 'center' },
  },
  margin: { left: 14 },
})
y = doc.lastAutoTable.finalY + 10

// ============================
// PAGE: SECURITY & COMPLIANCE
// ============================
addPage()
y = 25

header('SECURITY & DATA HANDLING', 22)
spacer(4)

bullet('All data encrypted in transit (HTTPS/TLS) and at rest (Supabase/AWS encryption)')
bullet('Supabase Row Level Security — each company can only access its own data')
bullet('Authentication via Supabase Auth with secure session tokens')
bullet('Upload tokens are cryptographically random (32-char hex), expire after 7 days')
bullet('File uploads restricted to PDF, JPG, PNG — max 10MB per file')
bullet('LemonSqueezy webhook signatures verified via HMAC SHA-256')
bullet('Service role key never exposed to client — used only in server-side API routes')
bullet('Middleware enforces auth on all dashboard routes')
spacer(8)

header('TARGET MARKET', 22)
spacer(4)

body('CertTracker targets small-to-medium businesses (10-200 employees) in five regulated US industries that face significant financial penalties for expired employee certifications:')
spacer(4)

bullet('Trucking & Transportation — Fleet operators, carriers, logistics companies')
bullet('Construction — General contractors, specialty trades, site operators')
bullet('Healthcare — Clinics, nursing facilities, medical practices')
bullet('Food Service — Restaurants, catering, food production facilities')
bullet('Manufacturing — Production plants, warehouses, industrial facilities')
spacer(4)

body('These businesses currently track certifications in spreadsheets or paper files. CertTracker replaces this manual process with automated tracking and reminders, eliminating the risk of compliance violations.')
spacer(8)

header('CONTACT', 22)
spacer(4)
body('Website: getcerttracker.com')
body('Email: hello@getcerttracker.com')

// ============================
// PAGE NUMBERS
// ============================
const pageCount = doc.getNumberOfPages()
for (let i = 2; i <= pageCount; i++) {
  doc.setPage(i)
  doc.setFontSize(8)
  doc.setTextColor(150, 150, 150)
  doc.text(
    `CertTracker — Product Documentation  |  Page ${i - 1} of ${pageCount - 1}`,
    W / 2,
    H - 10,
    { align: 'center' }
  )
}

const buffer = Buffer.from(doc.output('arraybuffer'))
fs.writeFileSync('CertTracker_Product_Overview.pdf', buffer)
console.log(`Generated CertTracker_Product_Overview.pdf (${pageCount} pages)`)

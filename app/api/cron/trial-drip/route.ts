import { NextRequest, NextResponse } from 'next/server'
import { createServerClient } from '@supabase/ssr'
import { timingSafeEqual } from 'crypto'
import { Resend } from 'resend'

function getResend() {
  return new Resend(process.env.RESEND_API_KEY)
}

const FROM = 'Subodh Kumar <hello@getcerttracker.com>'

// Standing boundary: never send drip/outreach email to Subodh's own
// test or personal addresses — they are not real customers.
// Plus-aliases of the same Gmail are normalized away before matching.
const SELF_EMAILS = new Set([
  'subodhkumarvermakv@gmail.com', // his own SimpliLife test account
  'subodhkv2@gmail.com',          // his personal Gmail
])

function isSelfEmail(email: string): boolean {
  const normalized = email
    .trim()
    .toLowerCase()
    .replace(/(\+[^@]*)@gmail\.com$/, '@gmail.com')
  return SELF_EMAILS.has(normalized)
}

// Drip schedule: which trial-day each email goes out on
const DRIP_DAYS = [1, 3, 7, 12] as const

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

function emailShell(inner: string): string {
  return `<!DOCTYPE html><html><body style="font-family: Arial, Helvetica, sans-serif; max-width: 600px; margin: 0 auto; padding: 24px; color: #1e293b;">
<div style="text-align: center; padding: 8px 0 20px; border-bottom: 1px solid #e2e8f0; margin-bottom: 24px;"><img src="https://getcerttracker.com/logo.png" width="180" alt="CertTracker" style="display: block; margin: 0 auto; max-width: 180px; height: auto;" /></div>
${inner}
<p style="margin-top: 32px; font-size: 13px; color: #64748b;">Best,<br/>Subodh Kumar<br/>Founder, CertTracker<br/><a href="https://getcerttracker.com" style="color: #2563eb;">getcerttracker.com</a></p>
</body></html>`
}

function dripContent(day: number, firstName: string, companyName: string, industry: string): { subject: string; html: string } {
  const name = escapeHtml(firstName)
  const company = escapeHtml(companyName)

  if (day === 1) {
    return {
      subject: `${company} — your CertTracker trial is live (14 days)`,
      html: emailShell(`
<p>Hi ${name},</p>
<p>Welcome aboard! Your 14-day free trial of CertTracker for <strong>${company}</strong> just started — no credit card, no strings.</p>
<p>Most teams get stuck in the same place: <strong>moving their existing employee and certification data in.</strong> So here's my offer:</p>
<p style="background: #eff6ff; border-left: 4px solid #2563eb; padding: 12px 16px; border-radius: 8px;"><strong>Send me your spreadsheet (or even photos of the certificates)</strong> — reply to this email — and I'll have everything imported for you within 24 hours. Free.</p>
<p>Or do it yourself in 3 steps:</p>
<ol>
<li>Add your employees (Employees → Add)</li>
<li>Add their certifications with expiry dates</li>
<li>Turn on expiry reminders — we'll email you at 90, 60, 30, 7 and 1 day before anything expires</li>
</ol>
<p><a href="https://getcerttracker.com/dashboard" style="display: inline-block; background: #2563eb; color: #fff; padding: 12px 24px; border-radius: 10px; text-decoration: none; font-weight: bold;">Open your dashboard</a></p>
<p>Questions? Just reply — I read every email.</p>`),
    }
  }

  if (day === 3) {
    return {
      subject: `Quick check-in: how's the setup going, ${name}?`,
      html: emailShell(`
<p>Hi ${name},</p>
<p>Day 3 of your trial — wanted to check in.</p>
<p>If you haven't finished setup yet, you're not alone. The #1 reason teams stall is data entry. Remember: <strong>you don't have to do it yourself.</strong></p>
<p style="background: #eff6ff; border-left: 4px solid #2563eb; padding: 12px 16px; border-radius: 8px;">Reply with your spreadsheet or cert photos and I'll import everything within 24 hours — free, no catch.</p>
<p>Once your data is in, here's what runs on autopilot:</p>
<ul>
<li><strong>Expiry alerts</strong> before any certification lapses</li>
<li><strong>Compliance dashboard</strong> — who's qualified, who's not, at a glance</li>
<li><strong>Audit-ready reports</strong> in one click</li>
</ul>
<p>What industry are you in${industry && industry !== 'other' ? ` (${escapeHtml(industry)})` : ''}? I can suggest which certifications to track first — just reply.</p>`),
    }
  }

  if (day === 7) {
    return {
      subject: `Halfway through your trial — are you audit-ready?`,
      html: emailShell(`
<p>Hi ${name},</p>
<p>You're halfway through your CertTracker trial. Quick question:</p>
<p><strong>If an auditor walked in tomorrow, could you prove every employee's certifications are current — in under 5 minutes?</strong></p>
<p>That's the real job of this software. Not "tracking" — <strong>being able to prove compliance on demand</strong>, without digging through spreadsheets and filing cabinets.</p>
<p>Your 3-minute audit-readiness checklist:</p>
<ol>
<li>All employees added? <a href="https://getcerttracker.com/dashboard/employees" style="color: #2563eb;">Check →</a></li>
<li>Certifications with expiry dates entered?</li>
<li>Reminder emails turned on? <a href="https://getcerttracker.com/dashboard/settings" style="color: #2563eb;">Check →</a></li>
</ol>
<p>Stuck on any step? Reply and I'll help personally — or send your data and I'll import it free.</p>`),
    }
  }

  if (day === 14) {
    return {
      subject: `Your CertTracker trial has ended — your data is safe`,
      html: emailShell(`
<p>Hi ${name},</p>
<p>Your 14-day CertTracker trial for <strong>${company}</strong> has now ended.</p>
<p><strong>What happens:</strong> your data stays safe. Nothing gets deleted. But expiry reminders and compliance tracking stay paused until you pick a plan.</p>
<p>Plans start at <strong>$49/month</strong> — less than the cost of a single lapsed-certification fine. Annual billing saves you 2 months, and new subscriptions come with our 30-day money-back guarantee.</p>
<p><a href="https://getcerttracker.com/pricing" style="display: inline-block; background: #2563eb; color: #fff; padding: 12px 24px; border-radius: 10px; text-decoration: none; font-weight: bold;">Pick a plan to resume</a></p>
<p>Questions, or not the right fit? Just reply — I read every email, and a one-line answer genuinely helps me build something better.</p>
<p>Thanks for trying CertTracker.</p>`),
    }
  }

  // day 12
  return {
    subject: `Your trial ends in 2 days — here's what happens next`,
    html: emailShell(`
<p>Hi ${name},</p>
<p>Your CertTracker trial for <strong>${company}</strong> ends in 2 days.</p>
<p><strong>What happens:</strong> your data stays safe. Nothing gets deleted. But expiry reminders and compliance tracking pause until you pick a plan.</p>
<p>Plans start at <strong>$49/month</strong> — less than the cost of a single lapsed-certification fine. Annual billing saves you 2 months.</p>
<p><a href="https://getcerttracker.com/pricing" style="display: inline-block; background: #2563eb; color: #fff; padding: 12px 24px; border-radius: 10px; text-decoration: none; font-weight: bold;">See plans</a></p>
<p>Not the right fit? I'd genuinely love to know why — a one-line reply would mean a lot, and it helps me build something better.</p>
<p>Thanks for trying us out.</p>`),
  }
}

export async function GET(request: NextRequest) {
  const authHeader = request.headers.get('authorization')
  const cronSecret = process.env.CRON_SECRET
  if (!cronSecret || !authHeader) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }
  const expected = `Bearer ${cronSecret}`
  const isValid = authHeader.length === expected.length && timingSafeEqual(Buffer.from(authHeader), Buffer.from(expected))
  if (!isValid) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!,
    { cookies: { getAll: () => [], setAll: () => {} } }
  )

  const resend = getResend()
  let totalSent = 0
  const errors: string[] = []

  const today = new Date()
  today.setHours(0, 0, 0, 0)

  for (const day of DRIP_DAYS) {
    // Companies whose trial started `day` days ago and are still on trial
    const targetStart = new Date(today)
    targetStart.setDate(targetStart.getDate() - day)
    const dayStart = targetStart.toISOString()
    const dayEnd = new Date(targetStart.getTime() + 24 * 60 * 60 * 1000).toISOString()

    const { data: companies, error: qErr } = await supabase
      .from('companies')
      .select('id, name, industry, created_at, trial_ends_at')
      .eq('plan_tier', 'trial')
      .gte('created_at', dayStart)
      .lt('created_at', dayEnd)

    if (qErr) {
      errors.push(`day ${day} query: ${qErr.message}`)
      continue
    }
    if (!companies || companies.length === 0) continue

    for (const company of companies) {
      // Skip expired trials
      if (new Date(company.trial_ends_at) < new Date()) continue

      // Skip if this drip email was already sent
      const { data: already } = await supabase
        .from('trial_drip_sends')
        .select('id')
        .eq('company_id', company.id)
        .eq('drip_day', day)
        .maybeSingle()
      if (already) continue

      // Get an admin contact for the company
      const { data: admin } = await supabase
        .from('profiles')
        .select('email, full_name')
        .eq('company_id', company.id)
        .eq('role', 'admin')
        .order('created_at', { ascending: true })
        .limit(1)
        .maybeSingle()

      if (!admin?.email) {
        errors.push(`day ${day} send to ${company.name}: no admin email`)
        continue
      }

      // Standing boundary: skip Subodh's own test/personal accounts
      if (isSelfEmail(admin.email)) {
        continue
      }

      const firstName = (admin.full_name || '').split(' ')[0] || 'there'
      const { subject, html } = dripContent(day, firstName, company.name, company.industry)

      try {
        await resend.emails.send({ from: FROM, to: admin.email, subject, html })
        await supabase.from('trial_drip_sends').insert({ company_id: company.id, drip_day: day })
        totalSent++
      } catch (e) {
        errors.push(`day ${day} send to ${admin.email}: ${e instanceof Error ? e.message : 'unknown'}`)
      }
    }
  }

  // Day 14 (post-expiry): trials that ended in the last 24 hours, still
  // on the trial tier. Keyed on trial_ends_at — not created_at — because
  // a trial ending today usually expires before this cron's 14:00 UTC run,
  // so the day-loop's "skip expired" check would never catch it. The
  // 24-hour window also means long-expired trials are never mailed here.
  {
    const now = new Date()
    const windowStart = new Date(now.getTime() - 24 * 60 * 60 * 1000).toISOString()
    const { data: ended, error: eErr } = await supabase
      .from('companies')
      .select('id, name, industry, trial_ends_at')
      .eq('plan_tier', 'trial')
      .lt('trial_ends_at', now.toISOString())
      .gte('trial_ends_at', windowStart)
    if (eErr) {
      errors.push(`day 14 query: ${eErr.message}`)
    } else if (ended) {
      for (const company of ended) {
        const { data: already } = await supabase
          .from('trial_drip_sends')
          .select('id')
          .eq('company_id', company.id)
          .eq('drip_day', 14)
          .maybeSingle()
        if (already) continue

        const { data: admin } = await supabase
          .from('profiles')
          .select('email, full_name')
          .eq('company_id', company.id)
          .eq('role', 'admin')
          .order('created_at', { ascending: true })
          .limit(1)
          .maybeSingle()
        if (!admin?.email) {
          errors.push(`day 14 send to ${company.name}: no admin email`)
          continue
        }
        if (isSelfEmail(admin.email)) {
          continue
        }

        const firstName = (admin.full_name || '').split(' ')[0] || 'there'
        const { subject, html } = dripContent(14, firstName, company.name, company.industry)
        try {
          await resend.emails.send({ from: FROM, to: admin.email, subject, html })
          await supabase.from('trial_drip_sends').insert({ company_id: company.id, drip_day: 14 })
          totalSent++
        } catch (e) {
          errors.push(`day 14 send to ${admin.email}: ${e instanceof Error ? e.message : 'unknown'}`)
        }
      }
    }
  }

  return NextResponse.json({ sent: totalSent, errors: errors.slice(0, 10) })
}

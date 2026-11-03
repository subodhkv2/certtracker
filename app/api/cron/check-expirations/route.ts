import { NextRequest, NextResponse } from 'next/server'
import { createServerClient } from '@supabase/ssr'
import { timingSafeEqual } from 'crypto'
import { Resend } from 'resend'
import twilio from 'twilio'

function getResend() {
  return new Resend(process.env.RESEND_API_KEY)
}

function getTwilioClient() {
  return twilio(process.env.TWILIO_ACCOUNT_SID, process.env.TWILIO_AUTH_TOKEN)
}

const SMS_ELIGIBLE_PLANS = ['pro', 'business', 'enterprise', 'fleet']

const REMINDER_DAYS = [90, 60, 30, 7, 1]

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

function dayLabel(days: number): string {
  return days === 1 ? '1 day' : `${days} days`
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

  const today = new Date()
  let totalSent = 0

  for (const days of REMINDER_DAYS) {
    const targetDate = new Date(today)
    targetDate.setDate(targetDate.getDate() + days)
    const dateStr = targetDate.toISOString().split('T')[0]

    const { data: certs } = await supabase
      .from('certifications')
      .select(`
        id, expiry_date, custom_name, company_id,
        cert_type:cert_types(name),
        employee:employees(first_name, last_name, email, phone, status),
        company:companies(name, plan_tier, email_reminders_enabled, sms_reminders_enabled, reminder_days)
      `)
      .eq('expiry_date', dateStr)

    if (!certs || certs.length === 0) continue

    for (const cert of certs) {
      const employeeRaw = cert.employee as unknown
      const employee = Array.isArray(employeeRaw) ? employeeRaw[0] as { first_name: string; last_name: string; email: string | null; phone: string | null; status: string } | undefined : employeeRaw as { first_name: string; last_name: string; email: string | null; phone: string | null; status: string } | null
      if (!employee || employee.status === 'inactive') continue
      const certTypeRaw = cert.cert_type as unknown
      const certType = Array.isArray(certTypeRaw) ? certTypeRaw[0] as { name: string } | undefined : certTypeRaw as { name: string } | null
      const companyRaw = cert.company as unknown
      const company = Array.isArray(companyRaw) ? companyRaw[0] as { name: string; plan_tier: string; email_reminders_enabled: boolean; sms_reminders_enabled: boolean; reminder_days: number[] } | undefined : companyRaw as { name: string; plan_tier: string; email_reminders_enabled: boolean; sms_reminders_enabled: boolean; reminder_days: number[] } | null
      if (company?.reminder_days && !company.reminder_days.includes(days)) continue
      const certNameRaw = certType?.name || cert.custom_name || 'Unknown Certification'
      const empNameRaw = employee ? `${employee.first_name} ${employee.last_name}` : 'Unknown'
      const companyNameRaw = company?.name || 'N/A'
      const certName = escapeHtml(certNameRaw)
      const empName = escapeHtml(empNameRaw)
      const companyName = escapeHtml(companyNameRaw)

      const { data: profiles } = await supabase
        .from('profiles')
        .select('email')
        .eq('company_id', (cert as Record<string, unknown>).company_id as string)
        .eq('role', 'admin')

      const recipients: string[] = []
      if (employee?.email) recipients.push(employee.email)
      profiles?.forEach(p => { if (p.email) recipients.push(p.email) })

      const { data: existingLogs } = await supabase
        .from('reminder_logs')
        .select('channel, recipient_email')
        .eq('certification_id', cert.id)
        .eq('reminder_type', days)

      const delivered = new Set((existingLogs || []).map(log => `${log.channel}:${log.recipient_email.toLowerCase()}`))
      const pendingEmailRecipients = [...new Set(recipients.map(email => email.trim().toLowerCase()))]
        .filter(email => !delivered.has(`email:${email}`))

      if (company?.email_reminders_enabled !== false && pendingEmailRecipients.length > 0) try {
        const { error: sendError } = await getResend().emails.send({
          from: 'CertTracker <alerts@getcerttracker.com>',
          to: pendingEmailRecipients,
          subject: `[CertTracker] ${certName} expires in ${dayLabel(days)} - ${empName}`,
          html: `
            <div style="font-family: Arial, Helvetica, sans-serif; max-width: 600px; margin: 0 auto; padding: 24px; color: #1e293b;">
              <div style="background: #ffffff; padding: 8px 0 20px; text-align: center; border-bottom: 1px solid #e2e8f0;">
                <img src="https://getcerttracker.com/logo.png" width="180" alt="CertTracker" style="display: block; margin: 0 auto; max-width: 180px; height: auto;" />
              </div>
              <div style="padding: 28px 4px 8px; background: #ffffff;">
                <h2 style="color: #111827; margin: 0 0 12px; font-size: 22px; line-height: 1.3;">Certification Expiring in ${dayLabel(days)}</h2>
                ${days <= 7 ? `<p style="margin: 0 0 20px;"><span style="display: inline-block; background: #dc2626; color: #ffffff; font-size: 12px; font-weight: bold; padding: 5px 12px; border-radius: 999px;">Urgent &mdash; action needed soon</span></p>` : ''}
                <table style="width: 100%; border-collapse: collapse;">
                  <tr>
                    <td style="padding: 10px 0; color: #64748b; width: 140px; border-bottom: 1px solid #f1f5f9;">Employee</td>
                    <td style="padding: 10px 0; font-weight: bold; color: #111827; border-bottom: 1px solid #f1f5f9;">${empName}</td>
                  </tr>
                  <tr>
                    <td style="padding: 10px 0; color: #64748b; border-bottom: 1px solid #f1f5f9;">Certification</td>
                    <td style="padding: 10px 0; font-weight: bold; color: #111827; border-bottom: 1px solid #f1f5f9;">${certName}</td>
                  </tr>
                  <tr>
                    <td style="padding: 10px 0; color: #64748b; border-bottom: 1px solid #f1f5f9;">Expiry Date</td>
                    <td style="padding: 10px 0; font-weight: bold; color: ${days <= 30 ? '#dc2626' : '#f59e0b'}; border-bottom: 1px solid #f1f5f9;">${cert.expiry_date}</td>
                  </tr>
                  <tr>
                    <td style="padding: 10px 0; color: #64748b;">Company</td>
                    <td style="padding: 10px 0; color: #111827;">${companyName}</td>
                  </tr>
                </table>
                <div style="margin-top: 20px; padding: 15px; background: ${days <= 30 ? '#fef2f2' : '#fffbeb'}; border-radius: 8px;">
                  <p style="margin: 0; color: ${days <= 30 ? '#dc2626' : '#d97706'}; font-weight: bold;">
                    Action required within ${dayLabel(days)} to maintain compliance.
                  </p>
                </div>
                <div style="margin-top: 24px; padding: 16px; background: #eff6ff; border-left: 4px solid #2563eb; border-radius: 8px;">
                  <p style="margin: 0 0 10px; font-weight: bold; color: #111827;">What to do next</p>
                  <ol style="margin: 0; padding-left: 20px; color: #334155; line-height: 1.7;">
                    <li>Renew the certification before the expiry date.</li>
                    <li>Upload the renewed certificate in the dashboard.</li>
                    <li>The reminder stops once the new expiry date is saved.</li>
                  </ol>
                </div>
                <a href="${process.env.NEXT_PUBLIC_APP_URL}/dashboard"
                   style="display: inline-block; margin-top: 24px; padding: 12px 24px; background: #2563eb; color: white; text-decoration: none; border-radius: 8px; font-weight: bold;">
                  View Dashboard
                </a>
              </div>
              <div style="padding: 20px 4px 8px; text-align: center; color: #64748b; font-size: 12px; line-height: 1.6; border-top: 1px solid #e2e8f0; margin-top: 24px;">
                <p style="margin: 0 0 6px;">You&rsquo;re receiving this because expiry reminders are turned on for ${companyName}. You can manage reminders in Settings &gt; Notifications.</p>
                <p style="margin: 0;">CertTracker Support Team &middot; <a href="mailto:support@getcerttracker.com" style="color: #2563eb;">support@getcerttracker.com</a> &middot; <a href="https://getcerttracker.com" style="color: #2563eb;">https://getcerttracker.com</a></p>
              </div>
            </div>
          `,
        })
        if (sendError) throw sendError

        for (const email of pendingEmailRecipients) {
          const { error: logError } = await supabase.from('reminder_logs').insert({
            certification_id: cert.id,
            reminder_type: days,
            channel: 'email',
            recipient_email: email,
          })
          if (logError) console.error('Failed to log email reminder:', logError)
        }

        totalSent += pendingEmailRecipients.length
      } catch (err) {
        console.error(`Failed to send email for cert ${cert.id}:`, err)
      }

      if (
        SMS_ELIGIBLE_PLANS.includes(company?.plan_tier || '') &&
        company?.sms_reminders_enabled !== false &&
        employee?.phone &&
        !delivered.has(`sms:${employee.phone.toLowerCase()}`) &&
        process.env.TWILIO_ACCOUNT_SID &&
        process.env.TWILIO_PHONE_NUMBER
      ) {
        try {
          const smsBody = `[CertTracker] ${certNameRaw} for ${empNameRaw} expires in ${dayLabel(days)}. Renew now to stay compliant.`
          await getTwilioClient().messages.create({
            body: smsBody,
            from: process.env.TWILIO_PHONE_NUMBER,
            to: employee.phone,
          })

          const { error: smsLogError } = await supabase.from('reminder_logs').insert({
            certification_id: cert.id,
            reminder_type: days,
            channel: 'sms',
            recipient_email: employee.phone,
          })
          if (smsLogError) console.error('Failed to log SMS reminder:', smsLogError)
          totalSent++
        } catch (err) {
          console.error(`Failed to send SMS for cert ${cert.id}:`, err)
        }
      }
    }
  }

  return NextResponse.json({ success: true, remindersSent: totalSent })
}

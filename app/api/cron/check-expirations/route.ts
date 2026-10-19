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
            <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
              <div style="background: #1e3a7a; padding: 20px; text-align: center;">
                <h1 style="color: white; margin: 0;">CertTracker Alert</h1>
              </div>
              <div style="padding: 30px; background: #ffffff;">
                <h2 style="color: #333; margin-top: 0;">Certification Expiring in ${dayLabel(days)}</h2>
                <table style="width: 100%; border-collapse: collapse;">
                  <tr>
                    <td style="padding: 8px 0; color: #666; width: 140px;">Employee:</td>
                    <td style="padding: 8px 0; font-weight: bold;">${empName}</td>
                  </tr>
                  <tr>
                    <td style="padding: 8px 0; color: #666;">Certification:</td>
                    <td style="padding: 8px 0; font-weight: bold;">${certName}</td>
                  </tr>
                  <tr>
                    <td style="padding: 8px 0; color: #666;">Expiry Date:</td>
                    <td style="padding: 8px 0; font-weight: bold; color: ${days <= 30 ? '#dc2626' : '#f59e0b'};">${cert.expiry_date}</td>
                  </tr>
                  <tr>
                    <td style="padding: 8px 0; color: #666;">Company:</td>
                    <td style="padding: 8px 0;">${companyName}</td>
                  </tr>
                </table>
                <div style="margin-top: 20px; padding: 15px; background: ${days <= 30 ? '#fef2f2' : '#fffbeb'}; border-radius: 8px;">
                  <p style="margin: 0; color: ${days <= 30 ? '#dc2626' : '#d97706'}; font-weight: bold;">
                    ${days <= 7 ? 'URGENT: ' : ''}Action required within ${dayLabel(days)} to maintain compliance.
                  </p>
                </div>
                <a href="${process.env.NEXT_PUBLIC_APP_URL}/dashboard"
                   style="display: inline-block; margin-top: 20px; padding: 12px 24px; background: #2563eb; color: white; text-decoration: none; border-radius: 6px; font-weight: bold;">
                  View Dashboard
                </a>
              </div>
              <div style="padding: 15px; text-align: center; color: #999; font-size: 12px;">
                CertTracker - Employee Certification Tracking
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

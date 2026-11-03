import { NextRequest, NextResponse } from 'next/server'
import { Resend } from 'resend'

export async function POST(request: NextRequest) {
  try {
    const { email, orderRef, reason } = (await request.json()) as {
      email?: string
      orderRef?: string
      reason?: string
    }
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ error: 'A valid account email address is required.' }, { status: 400 })
    }
    if (reason && reason.length > 500) {
      return NextResponse.json({ error: 'Reason must be under 500 characters.' }, { status: 400 })
    }
    if (!process.env.RESEND_API_KEY) {
      return NextResponse.json({ error: 'Email service is not configured.' }, { status: 500 })
    }
    const resend = new Resend(process.env.RESEND_API_KEY)
    await resend.emails.send({
      from: 'CertTracker <alerts@getcerttracker.com>',
      to: 'support@getcerttracker.com',
      replyTo: email,
      subject: `Refund request: ${email}`,
      text: `Refund request received via the refund policy page.

Account email: ${email}
Subscription/invoice reference: ${orderRef || '(not provided)'}
Reason: ${reason || '(not provided)'}

Received: ${new Date().toISOString()}`,
    })
    return NextResponse.json({ ok: true })
  } catch {
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

import { NextRequest, NextResponse } from 'next/server'
import { createServerClient } from '@supabase/ssr'
import { createClient } from '@/lib/supabase/server'
import { Resend } from 'resend'
import type { SupabaseClient } from '@supabase/supabase-js'

const LOG_TAG = '[team-invite]'
const FALLBACK_APP_URL = 'https://getcerttracker.com'
const INVITE_FROM = 'CertTracker <alerts@getcerttracker.com>'

function getResend() {
  return new Resend(process.env.RESEND_API_KEY)
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

type RedirectSource = 'env' | 'origin' | 'fallback'

/**
 * Resolve the app base URL used for invite links.
 * NEXT_PUBLIC_APP_URL is preferred, but only when it parses as a valid https
 * URL — a wrong value used to silently break every invite, because Supabase
 * rejects a redirect URL that is not on the allowlist. Falls back to the
 * request origin, then to the production URL. The chosen source is logged so
 * a bad env value is visible in Vercel logs instead of failing silently.
 */
function resolveAppBase(request: NextRequest): { base: string; source: RedirectSource } {
  const envUrl = (process.env.NEXT_PUBLIC_APP_URL || '').trim()
  if (envUrl) {
    try {
      const parsed = new URL(envUrl)
      if (parsed.protocol === 'https:' && parsed.hostname) {
        return { base: `${parsed.protocol}//${parsed.host}`, source: 'env' }
      }
      console.error(`${LOG_TAG} NEXT_PUBLIC_APP_URL is not a valid https URL`, { value: envUrl })
    } catch {
      console.error(`${LOG_TAG} NEXT_PUBLIC_APP_URL could not be parsed as a URL`, { value: envUrl })
    }
  } else {
    console.error(`${LOG_TAG} NEXT_PUBLIC_APP_URL is not set`)
  }
  try {
    const origin = request.nextUrl.origin
    const parsed = new URL(origin)
    if (parsed.protocol === 'https:' && parsed.hostname) {
      return { base: `${parsed.protocol}//${parsed.host}`, source: 'origin' }
    }
  } catch {
    // fall through to the hardcoded fallback
  }
  console.error(`${LOG_TAG} falling back to hardcoded app URL`)
  return { base: FALLBACK_APP_URL, source: 'fallback' }
}

function roleLabel(role: 'admin' | 'viewer'): string {
  return role === 'admin' ? 'Admin' : 'Viewer'
}

/**
 * Build a direct accept link to the app's auth callback, carrying the
 * hashed token from generateLink. This bypasses GoTrue's /auth/v1/verify
 * endpoint: the action_link goes through that endpoint, and invitees were
 * landing on the login page instead of being signed in — no usable token
 * reached the callback. The hashed_token is exactly the token_hash the
 * callback's verifyOtp expects, so linking straight to the callback with
 * token_hash + type signs the invitee in directly. No password is needed
 * for that first session; the invite link itself is the credential.
 */
function buildDirectAcceptLink(args: { base: string; hashedToken: string; type: 'invite' | 'recovery'; next: string }): string {
  const params = new URLSearchParams({
    token_hash: args.hashedToken,
    type: args.type,
    next: args.next,
  })
  return `${args.base}/auth/callback?${params.toString()}`
}

function emailShell(title: string, body: string): string {
  return `
    <div style="font-family: Arial, Helvetica, sans-serif; max-width: 600px; margin: 0 auto; padding: 24px; color: #1e293b;">
      <div style="background: #ffffff; padding: 8px 0 20px; text-align: center; border-bottom: 1px solid #e2e8f0;">
        <img src="https://getcerttracker.com/logo.png" width="180" alt="CertTracker" style="display: block; margin: 0 auto; max-width: 180px; height: auto;" />
      </div>
      <div style="padding: 28px 4px 8px; background: #ffffff;">
        <h2 style="color: #111827; margin: 0 0 12px; font-size: 22px; line-height: 1.3;">${title}</h2>
        ${body}
        <p style="margin: 28px 0 0; color: #64748b; font-size: 13px; line-height: 1.6; border-top: 1px solid #f1f5f9; padding-top: 16px;">
          CertTracker — Every certificate. Every deadline. Under control.<br />
          <a href="https://getcerttracker.com" style="color: #2563eb;">getcerttracker.com</a>
        </p>
      </div>
    </div>`
}

function inviteEmailHtml(args: { companyName: string; inviterName: string; role: 'admin' | 'viewer'; actionLink: string; email: string }): string {
  const companyName = escapeHtml(args.companyName)
  const inviterName = escapeHtml(args.inviterName)
  const email = escapeHtml(args.email)
  return emailShell(
    `You've been invited to join ${companyName} on CertTracker`,
    `
      <p style="margin: 0 0 16px; line-height: 1.6;">${inviterName} invited you to join <strong>${companyName}</strong> as <strong>${roleLabel(args.role)}</strong>.</p>
      <p style="margin: 0 0 16px; line-height: 1.6;">CertTracker keeps your team's certifications, licenses, and training in one place — with automatic reminders before anything expires, and an audit-ready report when you need one.</p>
      <a href="${escapeHtml(args.actionLink)}" style="display: inline-block; margin-top: 8px; padding: 12px 24px; background: #2563eb; color: white; text-decoration: none; border-radius: 8px; font-weight: bold;">Accept Invitation</a>
      <p style="margin: 20px 0 0; color: #64748b; font-size: 13px; line-height: 1.6;">This invitation was sent to ${email}. If you weren't expecting it, you can ignore this email.</p>
    `,
  )
}

function addedEmailHtml(args: { companyName: string; inviterName: string; role: 'admin' | 'viewer'; loginUrl: string; email: string }): string {
  const companyName = escapeHtml(args.companyName)
  const inviterName = escapeHtml(args.inviterName)
  const email = escapeHtml(args.email)
  return emailShell(
    `You've been added to ${companyName} on CertTracker`,
    `
      <p style="margin: 0 0 16px; line-height: 1.6;">${inviterName} added you to <strong>${companyName}</strong> as <strong>${roleLabel(args.role)}</strong>.</p>
      <p style="margin: 0 0 16px; line-height: 1.6;">You already have a CertTracker account, so there's nothing to set up — just sign in and you'll see ${companyName} in your dashboard.</p>
      <a href="${args.loginUrl}" style="display: inline-block; margin-top: 8px; padding: 12px 24px; background: #2563eb; color: white; text-decoration: none; border-radius: 8px; font-weight: bold;">Sign In to CertTracker</a>
      <p style="margin: 20px 0 0; color: #64748b; font-size: 13px; line-height: 1.6;">If you don't remember your password, use "Forgot password" on the sign-in page. This message was sent to ${email}.</p>
    `,
  )
}

function resendInviteEmailHtml(args: { companyName: string; role: 'admin' | 'viewer'; actionLink: string; email: string }): string {
  const companyName = escapeHtml(args.companyName)
  const email = escapeHtml(args.email)
  return emailShell(
    `Your invitation to join ${companyName} on CertTracker`,
    `
      <p style="margin: 0 0 16px; line-height: 1.6;">Here's a fresh link to set your password and join <strong>${companyName}</strong> as <strong>${roleLabel(args.role)}</strong>.</p>
      <a href="${escapeHtml(args.actionLink)}" style="display: inline-block; margin-top: 8px; padding: 12px 24px; background: #2563eb; color: white; text-decoration: none; border-radius: 8px; font-weight: bold;">Set Your Password &amp; Join</a>
      <p style="margin: 20px 0 0; color: #64748b; font-size: 13px; line-height: 1.6;">This link expires soon. This invitation was sent to ${email}. If you weren't expecting it, you can ignore this email.</p>
    `,
  )
}

function isRateLimitError(message: string | undefined, status: number | undefined): boolean {
  if (status === 429) return true
  return !!message && message.toLowerCase().includes('rate limit')
}

function isAlreadyRegisteredError(message: string | undefined, status: number | undefined): boolean {
  if (status === 422) return true
  const m = (message || '').toLowerCase()
  return m.includes('already registered') || m.includes('already exists') || m.includes('user already')
}

async function findAuthUserByEmail(service: SupabaseClient, email: string) {
  const { data, error } = await service.auth.admin.listUsers({ perPage: 100 })
  if (error || !data) {
    console.error(`${LOG_TAG} listUsers failed`, { email, error: error?.message })
    return null
  }
  return data.users.find((u) => (u.email || '').toLowerCase() === email) ?? null
}

/**
 * The invitee already has a profile. If they have never signed in, this is a
 * pending invite whose email never arrived — send them a fresh link to set
 * their password. Otherwise they genuinely have an active account and cannot
 * be invited again.
 */
async function handleExistingProfile(args: {
  service: SupabaseClient
  request: NextRequest
  email: string
  companyName: string
  existingRole: 'admin' | 'viewer'
}): Promise<NextResponse> {
  const { service, request, email, companyName, existingRole } = args
  const authUser = await findAuthUserByEmail(service, email)
  const neverSignedIn = !!authUser && !authUser.last_sign_in_at && !authUser.email_confirmed_at
  if (authUser && neverSignedIn) {
    const { base, source } = resolveAppBase(request)
    const redirectTo = `${base}/auth/callback?next=/dashboard`
    console.info(`${LOG_TAG} re-sending invite to pending user`, { email, redirectSource: source })
    const { data: linkData, error: linkError } = await service.auth.admin.generateLink({
      type: 'recovery',
      email,
      options: { redirectTo },
    })
    const hashedToken = linkData?.properties?.hashed_token
    const actionLink = hashedToken
      ? buildDirectAcceptLink({ base, hashedToken, type: 'recovery', next: '/dashboard' })
      : linkData?.properties?.action_link
    if (linkError || !actionLink) {
      console.error(`${LOG_TAG} recovery link failed for pending invite`, { email, error: linkError?.message })
      return NextResponse.json({ error: 'This email already has an account. Please ask them to sign in or reset their password.' }, { status: 409 })
    }
    if (!hashedToken) {
      console.error(`${LOG_TAG} recovery link has no hashed_token, falling back to action_link`, { email })
    }
    const { error: sendError } = await getResend().emails.send({
      from: INVITE_FROM,
      to: email,
      subject: `Your invitation to join ${companyName} on CertTracker`,
      html: resendInviteEmailHtml({ companyName, role: existingRole, actionLink, email }),
    })
    if (sendError) {
      console.error(`${LOG_TAG} Resend re-invite email failed`, { email, error: sendError.message })
      return NextResponse.json({ error: "We couldn't send the invite email — please try again in a few minutes." }, { status: 502 })
    }
    console.info(`${LOG_TAG} invite re-sent to pending user`, { email })
    return NextResponse.json({ invited: true, resent: true })
  }
  console.error(`${LOG_TAG} invite to email that already has an account`, { email })
  return NextResponse.json({ error: 'This email already has an account' }, { status: 409 })
}

/**
 * generateLink('invite') failed because the person already has an auth
 * account (but no profile). The handle_new_user trigger only runs when an
 * auth user is first created, so it cannot attach someone who already has an
 * account — attach them directly instead, then email them a sign-in link.
 */
async function handleAlreadyRegistered(args: {
  service: SupabaseClient
  email: string
  role: 'admin' | 'viewer'
  companyId: string
  companyName: string
  inviterName: string
  base: string
}): Promise<NextResponse> {
  const { service, email, role, companyId, companyName, inviterName, base } = args
  const authUser = await findAuthUserByEmail(service, email)
  if (!authUser) {
    // Keep the invitation row so the invite can be retried.
    console.error(`${LOG_TAG} invite failed (already registered) but auth user not found`, { email })
    return NextResponse.json({ error: 'This email already has an account. Please ask them to sign in.' }, { status: 409 })
  }
  const metaName = (authUser.user_metadata as Record<string, unknown> | undefined)?.full_name
  const fullName = typeof metaName === 'string' && metaName.trim() ? metaName.trim() : email
  const { error: profileError } = await service.from('profiles').insert({
    id: authUser.id,
    company_id: companyId,
    full_name: fullName,
    role,
    email,
  })
  if (profileError) {
    console.error(`${LOG_TAG} could not attach existing user to company`, { email, error: profileError.message })
    return NextResponse.json({ error: 'This email already has an account. Please ask them to sign in.' }, { status: 409 })
  }
  // Invitation fulfilled — remove the pending row.
  await service.from('team_invitations').delete().eq('email', email)
  const { error: sendError } = await getResend().emails.send({
    from: INVITE_FROM,
    to: email,
    subject: `You've been added to ${companyName} on CertTracker`,
    html: addedEmailHtml({ companyName, inviterName, role, loginUrl: `${base}/login`, email }),
  })
  if (sendError) {
    // The user is attached now; the email is a courtesy. Report success so
    // the inviter knows the person is on the team and can tell them to sign in.
    console.error(`${LOG_TAG} Resend added-email failed (user already attached)`, { email, error: sendError.message })
    console.info(`${LOG_TAG} existing user attached (email failed)`, { email, role, companyId })
    return NextResponse.json({ invited: true, existingAccount: true, emailFailed: true })
  }
  console.info(`${LOG_TAG} existing user attached and emailed`, { email, role, companyId })
  return NextResponse.json({ invited: true, existingAccount: true })
}

export async function POST(request: NextRequest) {
  const supabase = await createClient()
  const { data: { user }, error: authError } = await supabase.auth.getUser()
  if (authError || !user) {
    console.error(`${LOG_TAG} unauthenticated invite attempt`, { error: authError?.message })
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const { data: profile } = await supabase
    .from('profiles')
    .select('company_id, role, full_name, email')
    .eq('id', user.id)
    .single()
  if (!profile || profile.role !== 'admin') {
    console.error(`${LOG_TAG} non-admin invite attempt`, { userId: user.id })
    return NextResponse.json({ error: 'Only admins can invite team members' }, { status: 403 })
  }

  const { data: company } = await supabase
    .from('companies')
    .select('name')
    .eq('id', profile.company_id)
    .single()
  const companyName = company?.name || 'your company'
  const inviterName = profile.full_name || profile.email || 'A team admin'

  let email: string
  let role: 'admin' | 'viewer'
  try {
    const body = await request.json()
    email = String(body.email || '').trim().toLowerCase()
    role = body.role === 'admin' ? 'admin' : 'viewer'
  } catch (err) {
    console.error(`${LOG_TAG} invalid request body`, { error: err instanceof Error ? err.message : String(err) })
    return NextResponse.json({ error: 'Invalid request body' }, { status: 400 })
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    console.error(`${LOG_TAG} invalid email address`, { email })
    return NextResponse.json({ error: 'Enter a valid email address' }, { status: 400 })
  }

  const service = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!,
    { cookies: { getAll: () => [], setAll: () => {} } }
  )

  // If a profile already exists for this email, the person is already on a
  // team — except for a pending invite whose email never arrived (profile
  // exists, never signed in), which gets a fresh link instead.
  const { data: existingProfile } = await service
    .from('profiles')
    .select('id, role')
    .ilike('email', email)
    .maybeSingle()
  if (existingProfile) {
    return await handleExistingProfile({
      service,
      request,
      email,
      companyName,
      existingRole: existingProfile.role === 'admin' ? 'admin' : 'viewer',
    })
  }

  const { error: pendingError } = await service.from('team_invitations').upsert({
    company_id: profile.company_id,
    email,
    role,
    invited_by: user.id,
  }, { onConflict: 'email' })
  if (pendingError) {
    console.error(`${LOG_TAG} team_invitations upsert failed`, { email, companyId: profile.company_id, error: pendingError.message, code: pendingError.code })
    return NextResponse.json({ error: 'Could not create invitation' }, { status: 500 })
  }

  const { base, source } = resolveAppBase(request)
  const redirectTo = `${base}/auth/callback?next=/dashboard`
  console.info(`${LOG_TAG} redirect base resolved`, { source, base })

  // Generate the invite link WITHOUT sending email through Supabase SMTP.
  // Supabase's own SMTP credential has been a suspected failure point; the
  // email is sent below through the app's own Resend client instead.
  const { data: linkData, error: linkError } = await service.auth.admin.generateLink({
    type: 'invite',
    email,
    options: { redirectTo },
  })

  if (linkError) {
    if (isAlreadyRegisteredError(linkError.message, linkError.status)) {
      // The person already has an auth account (but no profile). Attach them
      // to this company directly and email them a sign-in link.
      return await handleAlreadyRegistered({
        service,
        email,
        role,
        companyId: profile.company_id,
        companyName,
        inviterName,
        base,
      })
    }
    console.error(`${LOG_TAG} generateLink failed`, { email, error: linkError.message, status: linkError.status })
    await service.from('team_invitations').delete().eq('email', email)
    if (isRateLimitError(linkError.message, linkError.status)) {
      return NextResponse.json({ error: 'Too many invites — please wait a few minutes and try again.' }, { status: 429 })
    }
    return NextResponse.json({ error: 'Could not create invitation. Please try again in a few minutes.' }, { status: 400 })
  }

  // Prefer a direct link to the callback carrying the hashed token. The
  // action_link goes through GoTrue's verify endpoint, and invitees were
  // landing on the login page instead of being signed in (no usable token
  // reached the callback). The hashed_token is exactly the token_hash the
  // callback's verifyOtp expects, so this signs the invitee in directly.
  const hashedToken = linkData?.properties?.hashed_token
  const actionLink = hashedToken
    ? buildDirectAcceptLink({ base, hashedToken, type: 'invite', next: '/dashboard' })
    : linkData?.properties?.action_link
  if (!actionLink) {
    console.error(`${LOG_TAG} generateLink returned no usable link`, { email })
    await service.from('team_invitations').delete().eq('email', email)
    return NextResponse.json({ error: 'Could not create invitation. Please try again in a few minutes.' }, { status: 400 })
  }
  if (!hashedToken) {
    console.error(`${LOG_TAG} generateLink returned no hashed_token, falling back to action_link`, { email })
  }

  const { error: sendError } = await getResend().emails.send({
    from: INVITE_FROM,
    to: email,
    subject: `You've been invited to join ${companyName} on CertTracker`,
    html: inviteEmailHtml({ companyName, inviterName, role, actionLink, email }),
  })
  if (sendError) {
    console.error(`${LOG_TAG} Resend invite email failed`, { email, error: sendError.message })
    // The auth user and profile were already created by generateLink and the
    // handle_new_user trigger, so the invitee can still be reached: a retry
    // hits the pending-invite path (profile exists, never signed in) and
    // re-sends a fresh link.
    if (isRateLimitError(sendError.message, undefined)) {
      return NextResponse.json({ error: 'Too many invites — please wait a few minutes and try again.' }, { status: 429 })
    }
    return NextResponse.json({ error: "We couldn't send the invite email — please try again in a few minutes." }, { status: 502 })
  }

  console.info(`${LOG_TAG} invite sent`, { email, role, companyId: profile.company_id })
  return NextResponse.json({ invited: true })
}

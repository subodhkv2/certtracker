import { NextResponse } from 'next/server'
import { createServerClient } from '@supabase/ssr'
import { appendFile, mkdir } from 'fs/promises'
import { join } from 'path'

/**
 * POST /api/lead-capture
 *
 * Captures leads from the free-template download form (name + email + company).
 * Primary sink: Supabase `leads` table (migration 016). Fallback: local JSONL
 * (dev only — ephemeral on Vercel).
 */

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

function serviceClient() {
  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!,
    { cookies: { getAll: () => [], setAll: () => {} } }
  )
}

export async function POST(req: Request) {
  let body: unknown
  try {
    body = await req.json()
  } catch {
    return NextResponse.json({ error: 'Invalid JSON body' }, { status: 400 })
  }

  const { name, email, company, source } = (body ?? {}) as Record<string, unknown>

  if (typeof name !== 'string' || name.trim().length < 2) {
    return NextResponse.json({ error: 'Please enter your name' }, { status: 400 })
  }
  if (typeof email !== 'string' || !EMAIL_RE.test(email.trim())) {
    return NextResponse.json({ error: 'Please enter a valid email address' }, { status: 400 })
  }
  if (typeof company !== 'string' || company.trim().length < 2) {
    return NextResponse.json({ error: 'Please enter your company' }, { status: 400 })
  }

  const lead = {
    name: name.trim(),
    email: email.trim().toLowerCase(),
    company: company.trim(),
    source: typeof source === 'string' ? source : 'free-certification-tracker-template',
  }

  // Primary: Supabase leads table
  try {
    const supabase = serviceClient()
    const { error } = await supabase.from('leads').insert(lead)
    if (error) throw error
    return NextResponse.json({ ok: true })
  } catch (err) {
    console.error('[lead-capture] Supabase insert failed, trying local fallback', err)
  }

  // Fallback: local JSONL (dev only)
  try {
    const dir = join(process.cwd(), 'lead-data')
    await mkdir(dir, { recursive: true })
    await appendFile(
      join(dir, 'lead-captures.jsonl'),
      JSON.stringify({ ...lead, capturedAt: new Date().toISOString() }) + '\n',
      'utf8'
    )
    return NextResponse.json({ ok: true, warning: 'Lead saved locally only' }, { status: 200 })
  } catch {
    return NextResponse.json({ ok: true, warning: 'Lead received but not persisted' }, { status: 200 })
  }
}

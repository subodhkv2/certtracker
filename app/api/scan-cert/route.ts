import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { extractCertData, type CertTypeRef } from '@/lib/cert-scan'
import { createWorker } from 'tesseract.js'

// tesseract.js needs the Node.js runtime (WASM) — not Edge.
export const runtime = 'nodejs'
export const maxDuration = 60

const MAX_FILE_SIZE = 10 * 1024 * 1024
const ALLOWED_TYPES = new Set(['image/jpeg', 'image/png', 'image/webp'])

// Reuse a single worker across requests in the same server instance.
let workerPromise: Promise<{ recognize: (input: Buffer) => Promise<{ data: { text: string } }> }> | null = null

async function getWorker() {
  if (!workerPromise) {
    workerPromise = (async () => {
      const worker = await createWorker('eng')
      return worker
    })()
  }
  return workerPromise
}

/**
 * POST /api/scan-cert
 * Body: multipart/form-data with `file` (image)
 * Returns extracted cert data: { expiryDate, issueDate, certTypeId, certTypeName, confidence, allDates }
 */
export async function POST(request: NextRequest) {
  const supabase = await createClient()

  const { data: { user } } = await supabase.auth.getUser()
  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const { data: profile } = await supabase
    .from('profiles')
    .select('company_id')
    .eq('id', user.id)
    .single()

  if (!profile) {
    return NextResponse.json({ error: 'Profile not found' }, { status: 404 })
  }

  // Client-side OCR path: the browser runs tesseract.js (serverless
  // workers time out on Vercel — the 2026-11-03 live test hung >90s then
  // returned HTML, not JSON). If the client already OCR'd the image, it
  // posts { text } and the server only does extraction + cert matching,
  // which is instant and never needs a worker.
  const contentType = request.headers.get('content-type') || ''
  if (contentType.includes('application/json')) {
    let body: { text?: unknown } = {}
    try {
      body = await request.json()
    } catch {
      return NextResponse.json({ error: 'Invalid JSON body' }, { status: 400 })
    }
    if (typeof body.text !== 'string' || !body.text.trim()) {
      return NextResponse.json({ error: 'No text provided' }, { status: 400 })
    }
    const { data: certTypesRaw } = await supabase
      .from('cert_types')
      .select('id, name, typical_validity_months')
    const certTypes: CertTypeRef[] = (certTypesRaw || []).map((c: { id: string; name: string; typical_validity_months: number | null }) => ({
      id: c.id,
      name: c.name,
      typical_validity_months: c.typical_validity_months,
    }))
    const extracted = extractCertData(body.text, certTypes)
    return NextResponse.json({ extracted })
  }

  let file: File | null = null
  try {
    const form = await request.formData()
    const f = form.get('file')
    if (f instanceof File) file = f
  } catch {
    return NextResponse.json({ error: 'Invalid form data' }, { status: 400 })
  }

  if (!file) {
    return NextResponse.json({ error: 'No file provided' }, { status: 400 })
  }
  if (!ALLOWED_TYPES.has(file.type)) {
    return NextResponse.json({ error: 'Only JPEG, PNG or WebP images are supported' }, { status: 400 })
  }
  if (file.size > MAX_FILE_SIZE) {
    return NextResponse.json({ error: 'File too large (max 10MB)' }, { status: 400 })
  }

  // Cert types for suggestion matching
  const { data: certTypesRaw } = await supabase
    .from('cert_types')
    .select('id, name, typical_validity_months')

  const certTypes: CertTypeRef[] = (certTypesRaw || []).map((c: { id: string; name: string; typical_validity_months: number | null }) => ({
    id: c.id,
    name: c.name,
    typical_validity_months: c.typical_validity_months,
  }))

  try {
    const buffer = Buffer.from(await file.arrayBuffer())
    const worker = await getWorker()
    const { data } = await worker.recognize(buffer)
    const text: string = data?.text || ''

    if (!text.trim()) {
      return NextResponse.json(
        { error: 'No text found in the image. Try a clearer photo.', extracted: null },
        { status: 422 }
      )
    }

    const extracted = extractCertData(text, certTypes)
    return NextResponse.json({ extracted })
  } catch (e) {
    console.error('scan-cert error:', e)
    // Reset worker so a poisoned instance doesn't stick around
    workerPromise = null
    return NextResponse.json({ error: 'Scan failed. Please try again.' }, { status: 500 })
  }
}

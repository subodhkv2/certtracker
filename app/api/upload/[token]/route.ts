import { NextRequest, NextResponse } from 'next/server'
import { createServerClient } from '@supabase/ssr'

function getServiceSupabase() {
  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!,
    { cookies: { getAll: () => [], setAll: () => {} } }
  )
}

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ token: string }> }
) {
  const { token } = await params
  const supabase = getServiceSupabase()

  const { data: uploadToken } = await supabase
    .from('upload_tokens')
    .select('employee_id, company_id, expires_at')
    .eq('token', token)
    .single()

  if (!uploadToken) {
    return NextResponse.json({ error: 'Invalid or expired link' }, { status: 404 })
  }

  if (new Date(uploadToken.expires_at) < new Date()) {
    return NextResponse.json({ error: 'This upload link has expired. Please ask your employer for a new link.' }, { status: 410 })
  }

  const [employeeRes, companyRes, certTypesRes] = await Promise.all([
    supabase.from('employees').select('first_name, last_name').eq('id', uploadToken.employee_id).single(),
    supabase.from('companies').select('name, industry').eq('id', uploadToken.company_id).single(),
    supabase.from('cert_types').select('id, industry, name, typical_validity_months').order('industry').order('name'),
  ])

  const employee = employeeRes.data
  const company = companyRes.data

  const certTypes = (certTypesRes.data || []).filter(
    ct => ct.industry === 'all' || ct.industry === company?.industry
  )

  return NextResponse.json({
    employee_name: employee ? `${employee.first_name} ${employee.last_name}` : 'Unknown',
    company_name: company?.name || 'Unknown',
    cert_types: certTypes,
  })
}

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ token: string }> }
) {
  const { token } = await params
  const supabase = getServiceSupabase()

  const { data: uploadToken } = await supabase
    .from('upload_tokens')
    .select('employee_id, company_id, expires_at')
    .eq('token', token)
    .single()

  if (!uploadToken) {
    return NextResponse.json({ error: 'Invalid or expired link' }, { status: 404 })
  }

  if (new Date(uploadToken.expires_at) < new Date()) {
    return NextResponse.json({ error: 'This upload link has expired' }, { status: 410 })
  }

  const formData = await request.formData()
  const certTypeId = formData.get('cert_type_id') as string | null
  const customName = formData.get('custom_name') as string | null
  const issueDate = formData.get('issue_date') as string
  const expiryDate = formData.get('expiry_date') as string
  const notes = formData.get('notes') as string | null
  const file = formData.get('file') as File | null

  if (!issueDate || !expiryDate) {
    return NextResponse.json({ error: 'Issue date and expiry date are required' }, { status: 400 })
  }

  if (!certTypeId && !customName) {
    return NextResponse.json({ error: 'Certification type or custom name is required' }, { status: 400 })
  }

  let documentUrl: string | null = null

  if (file && file.size > 0) {
    const ext = file.name.split('.').pop()?.toLowerCase()
    const allowed = ['pdf', 'jpg', 'jpeg', 'png']
    if (!ext || !allowed.includes(ext)) {
      return NextResponse.json({ error: 'Only PDF, JPG, and PNG files are allowed' }, { status: 400 })
    }

    if (file.size > 10 * 1024 * 1024) {
      return NextResponse.json({ error: 'File size must be under 10MB' }, { status: 400 })
    }

    const path = `${uploadToken.company_id}/${uploadToken.employee_id}/${Date.now()}.${ext}`
    const buffer = Buffer.from(await file.arrayBuffer())

    const extToMime: Record<string, string> = {
      pdf: 'application/pdf',
      jpg: 'image/jpeg',
      jpeg: 'image/jpeg',
      png: 'image/png',
    }
    const contentType = extToMime[ext] || 'application/octet-stream'

    const { error: uploadError } = await supabase.storage
      .from('cert-documents')
      .upload(path, buffer, { contentType })

    if (uploadError) {
      return NextResponse.json({ error: 'Failed to upload document' }, { status: 500 })
    }

    documentUrl = path
  }

  const { error } = await supabase
    .from('certifications')
    .insert({
      employee_id: uploadToken.employee_id,
      company_id: uploadToken.company_id,
      cert_type_id: certTypeId === 'custom' || !certTypeId ? null : certTypeId,
      custom_name: certTypeId === 'custom' || !certTypeId ? customName : null,
      issue_date: issueDate,
      expiry_date: expiryDate,
      document_url: documentUrl,
      notes: notes || null,
    })

  if (error) {
    return NextResponse.json({ error: 'Failed to save certification' }, { status: 500 })
  }

  return NextResponse.json({ success: true })
}

import { NextRequest, NextResponse } from 'next/server'
import { createServerClient } from '@supabase/ssr'

const LOG_TAG = '[auth-callback]'

export async function GET(request: NextRequest) {
  const { searchParams, origin } = request.nextUrl
  const code = searchParams.get('code')
  const token_hash = searchParams.get('token_hash')
  const type = searchParams.get('type')
  const nextParam = searchParams.get('next') ?? '/dashboard'
  const next = (nextParam.startsWith('/') && !nextParam.startsWith('//')) ? nextParam : '/dashboard'

  const redirectTo = `${origin}${next}`
  const errorRedirect = `${origin}/login?error=auth`

  function makeSupabase(response: NextResponse) {
    return createServerClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
      {
        cookies: {
          getAll() {
            return request.cookies.getAll()
          },
          setAll(cookiesToSet) {
            cookiesToSet.forEach(({ name, value }) =>
              request.cookies.set(name, value)
            )
            cookiesToSet.forEach(({ name, value, options }) => {
              response.cookies.set(name, value, options)
            })
          },
        },
      }
    )
  }

  if (code) {
    // Create the redirect response FIRST so the exchanged session is
    // written onto it as cookies. (Bug: the exchange used to run on a
    // client with no response, so the session never reached the browser
    // and /reset-password failed with "Auth session missing!".)
    const response = NextResponse.redirect(redirectTo)
    const supabase = makeSupabase(response)
    const { error } = await supabase.auth.exchangeCodeForSession(code)
    if (!error) {
      console.info(`${LOG_TAG} code exchange succeeded`, { next })
      return response
    }
    console.error(`${LOG_TAG} code exchange failed`, { error: error.message })
  }

  if (token_hash && type) {
    const target =
      type === 'recovery' ? `${origin}/reset-password` : redirectTo
    const response = NextResponse.redirect(target)
    const supabase = makeSupabase(response)
    const { error } = await supabase.auth.verifyOtp({
      token_hash,
      type: (['signup', 'email', 'recovery', 'invite'].includes(type!) ? type : 'email') as 'signup' | 'email' | 'recovery' | 'invite',
    })
    if (!error) {
      console.info(`${LOG_TAG} verifyOtp succeeded`, { type, next })
      return response
    }
    console.error(`${LOG_TAG} verifyOtp failed`, { type, error: error.message })
  }

  console.error(`${LOG_TAG} no usable auth params`, { hasCode: !!code, hasTokenHash: !!token_hash, type: type ?? null })
  return NextResponse.redirect(errorRedirect)
}

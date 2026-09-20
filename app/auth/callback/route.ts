import { NextRequest, NextResponse } from 'next/server'
import { createServerClient } from '@supabase/ssr'

export async function GET(request: NextRequest) {
  const { searchParams, origin } = request.nextUrl
  const code = searchParams.get('code')
  const token_hash = searchParams.get('token_hash')
  const type = searchParams.get('type')
  const nextParam = searchParams.get('next') ?? '/dashboard'
  const next = (nextParam.startsWith('/') && !nextParam.startsWith('//')) ? nextParam : '/dashboard'

  const redirectTo = `${origin}${next}`
  const errorRedirect = `${origin}/login?error=auth`

  function makeSupabase(response?: NextResponse) {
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
            if (response) {
              cookiesToSet.forEach(({ name, value, options }) => {
                response.cookies.set(name, value, options)
              })
            }
          },
        },
      }
    )
  }

  if (code) {
    const supabase = makeSupabase()
    const { error } = await supabase.auth.exchangeCodeForSession(code)

    if (!error) {
      const response = NextResponse.redirect(redirectTo)
      const supabaseWithResponse = makeSupabase(response)
      await supabaseWithResponse.auth.getUser()
      return response
    }
  }

  if (token_hash && type) {
    const supabase = makeSupabase()
    const { error } = await supabase.auth.verifyOtp({
      token_hash,
      type: (['signup', 'email', 'recovery', 'invite'].includes(type!) ? type : 'email') as 'signup' | 'email' | 'recovery' | 'invite',
    })

    if (!error) {
      const response = NextResponse.redirect(
        type === 'recovery' ? `${origin}/reset-password` : redirectTo
      )
      const supabaseWithResponse = makeSupabase(response)
      await supabaseWithResponse.auth.getUser()
      return response
    }
  }

  return NextResponse.redirect(errorRedirect)
}

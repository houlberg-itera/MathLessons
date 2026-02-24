import { NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'

export async function POST(request: Request) {
  try {
    const { email, password } = await request.json()

    if (!email || !password) {
      return NextResponse.json({
        success: false,
        error: 'Email and password required'
      }, { status: 400 })
    }

    // Try to sign in with the provided credentials
    const supabase = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
    )

    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    })

    if (error) {
      return NextResponse.json({
        success: false,
        error: error.message,
        errorCode: error.status,
        details: {
          name: error.name,
          message: error.message,
          hint: getErrorHint(error.message)
        }
      })
    }

    return NextResponse.json({
      success: true,
      message: 'Login successful!',
      user: {
        id: data.user?.id,
        email: data.user?.email,
        confirmed: data.user?.email_confirmed_at ? 'Yes' : 'No - Check your email',
      },
      session: {
        accessToken: data.session?.access_token ? 'Present' : 'Missing',
        expiresAt: data.session?.expires_at
      }
    })
  } catch (error) {
    return NextResponse.json({
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error'
    }, { status: 500 })
  }
}

function getErrorHint(errorMessage: string): string {
  if (errorMessage.includes('Invalid login credentials')) {
    return 'Wrong email or password. Make sure you entered them correctly.'
  }
  if (errorMessage.includes('Email not confirmed')) {
    return 'Please check your email and click the confirmation link.'
  }
  if (errorMessage.includes('User not found')) {
    return 'No account exists with this email. Try signing up first.'
  }
  return 'Check the error message above for details.'
}

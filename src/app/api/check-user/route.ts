import { NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const email = searchParams.get('email')

    if (!email) {
      return NextResponse.json({
        success: false,
        error: 'Email parameter required'
      }, { status: 400 })
    }

    // Use service role to check auth.users table
    const supabase = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.SUPABASE_SERVICE_ROLE_KEY!,
      {
        auth: {
          autoRefreshToken: false,
          persistSession: false
        }
      }
    )

    // Check if user exists in auth.users
    const { data: users, error: usersError } = await supabase
      .from('auth.users')
      .select('id, email, email_confirmed_at, confirmed_at, created_at, last_sign_in_at')
      .eq('email', email)

    // Alternative: Use admin API
    const { data: { users: adminUsers }, error: adminError } = await supabase.auth.admin.listUsers()
    
    const user = adminUsers?.find(u => u.email === email)

    if (!user) {
      return NextResponse.json({
        success: false,
        message: 'User not found',
        email,
        hint: 'This user does not exist. Try signing up first.'
      })
    }

    return NextResponse.json({
      success: true,
      message: 'User found!',
      user: {
        id: user.id,
        email: user.email,
        email_confirmed: user.email_confirmed_at ? 'Yes' : 'No',
        created_at: user.created_at,
        last_sign_in: user.last_sign_in_at || 'Never',
        banned: user.banned_until ? 'Yes - until ' + user.banned_until : 'No',
        role: user.role
      }
    })
  } catch (error) {
    return NextResponse.json({
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error',
      stack: error instanceof Error ? error.stack : undefined
    }, { status: 500 })
  }
}

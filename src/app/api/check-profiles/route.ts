import { NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const parentEmail = searchParams.get('email')

    if (!parentEmail) {
      return NextResponse.json({
        success: false,
        error: 'Email parameter required'
      }, { status: 400 })
    }

    // Use service role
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

    // Get parent user ID
    const { data: { users } } = await supabase.auth.admin.listUsers()
    const parent = users?.find(u => u.email === parentEmail)

    if (!parent) {
      return NextResponse.json({
        success: false,
        message: 'Parent not found'
      })
    }

    // Check for child profiles
    const { data: childProfiles, error } = await supabase
      .from('child_profiles')
      .select('*')
      .eq('parent_id', parent.id)

    return NextResponse.json({
      success: true,
      parentEmail,
      parentId: parent.id,
      childProfilesCount: childProfiles?.length || 0,
      childProfiles: childProfiles || [],
      message: childProfiles && childProfiles.length > 0 
        ? `Found ${childProfiles.length} child profile(s)`
        : 'No child profiles found. You need to create one!'
    })
  } catch (error) {
    return NextResponse.json({
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error'
    }, { status: 500 })
  }
}

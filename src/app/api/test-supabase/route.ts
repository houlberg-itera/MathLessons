/**
 * Supabase Connection Test API Route
 * 
 * Test your Supabase connection by visiting:
 * http://localhost:3000/api/test-supabase
 */

import { createServerSupabaseClient } from '@/lib/supabase'
import { NextResponse } from 'next/server'

export async function GET() {
  try {
    const supabase = createServerSupabaseClient()
    
    // Test 1: Check connection
    const { data, error } = await supabase
      .from('lessons')
      .select('count')
      .limit(1)
    
    if (error) {
      // If table doesn't exist yet, that's okay - connection still works
      if (error.code === '42P01') {
        return NextResponse.json({
          success: true,
          message: '✅ Supabase connection successful!',
          note: 'Database tables not yet created. This is expected for initial setup.',
          nextSteps: 'Run database migrations to create tables (Issue #2)',
          connection: {
            url: process.env.NEXT_PUBLIC_SUPABASE_URL,
            configured: true,
          }
        })
      }
      
      // Other errors
      return NextResponse.json({
        success: false,
        error: error.message,
        code: error.code,
        hint: error.hint,
      }, { status: 500 })
    }
    
    // Connection successful and tables exist
    return NextResponse.json({
      success: true,
      message: '✅ Supabase connection successful!',
      message2: '✅ Database tables exist!',
      connection: {
        url: process.env.NEXT_PUBLIC_SUPABASE_URL,
        configured: true,
      }
    })
    
  } catch (error) {
    return NextResponse.json({
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error',
      hint: 'Check your .env.local file and ensure NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY are set correctly.',
    }, { status: 500 })
  }
}

import { NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'

export async function POST() {
  try {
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

    // Add RLS policies for anonymous access
    const queries = [
      {
        name: 'lessons_anon_select',
        sql: `
          CREATE POLICY IF NOT EXISTS "Anonymous users can view active lessons"
          ON lessons FOR SELECT
          TO anon
          USING (is_active = true);
        `
      },
      {
        name: 'exercises_anon_select',
        sql: `
          CREATE POLICY IF NOT EXISTS "Anonymous users can view exercises"
          ON exercises FOR SELECT
          TO anon
          USING (
            EXISTS (
              SELECT 1 FROM lessons 
              WHERE lessons.id = exercises.lesson_id 
              AND lessons.is_active = true
            )
          );
        `
      },
      {
        name: 'achievements_anon_select',
        sql: `
          CREATE POLICY IF NOT EXISTS "Anonymous users can view active achievements"
          ON achievements FOR SELECT
          TO anon
          USING (is_active = true);
        `
      }
    ]

    const results = []
    
    for (const query of queries) {
      const { data, error } = await supabase.rpc('exec_sql', {
        sql_query: query.sql
      })
      
      results.push({
        policy: query.name,
        success: !error,
        error: error?.message
      })
    }

    // Alternative: Use raw SQL if rpc doesn't work
    const { data: policyData, error: policyError } = await supabase
      .from('pg_policies')
      .select('*')
      .in('tablename', ['lessons', 'exercises', 'achievements'])

    return NextResponse.json({
      success: true,
      message: 'RLS policies updated',
      results,
      note: 'If policies failed to create, run the SQL manually in Supabase Dashboard',
      sqlFile: 'supabase/fix_rls_anon_access.sql',
      dashboardUrl: 'https://supabase.com/dashboard/project/vvrcgroxipwgpoghkdrs/sql/new'
    })
  } catch (error) {
    return NextResponse.json({
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error',
      message: 'Failed to update RLS policies',
      instruction: 'Please run the SQL script manually in Supabase Dashboard',
      sqlFile: 'supabase/fix_rls_anon_access.sql',
      dashboardUrl: 'https://supabase.com/dashboard/project/vvrcgroxipwgpoghkdrs/sql/new'
    }, { status: 500 })
  }
}

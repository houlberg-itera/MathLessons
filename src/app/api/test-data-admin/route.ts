import { NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'

export async function GET() {
  try {
    // Use service role key to bypass RLS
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

    // Check for lessons
    const { data: lessons, error: lessonsError, count: lessonsCount } = await supabase
      .from('lessons')
      .select('*', { count: 'exact' })
      .eq('grade_level', 1)

    // Check for exercises  
    const { data: exercises, error: exercisesError, count: exercisesCount } = await supabase
      .from('exercises')
      .select('*', { count: 'exact' })
      .limit(5)

    if (lessonsError) {
      return NextResponse.json({
        success: false,
        error: lessonsError,
        message: 'Error querying lessons table',
        hint: 'Check if the lessons table exists in your database'
      })
    }

    if (exercisesError) {
      return NextResponse.json({
        success: false,
        error: exercisesError,
        message: 'Error querying exercises table'
      })
    }

    return NextResponse.json({
      success: true,
      message: '✅ Database query successful (using service role)!',
      data: {
        totalLessons: lessonsCount,
        totalExercises: exercisesCount,
        grade1Lessons: lessons,
        sampleExercises: exercises
      },
      needsSeeding: (lessonsCount || 0) === 0,
      note: lessonsCount === 0 ? 'Database is empty - needs seeding' : 'Database has data!'
    })
  } catch (error) {
    return NextResponse.json({
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error',
      message: 'Exception occurred',
      stack: error instanceof Error ? error.stack : undefined
    }, { status: 500 })
  }
}

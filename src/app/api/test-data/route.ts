import { NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'

export async function GET() {
  try {
    const supabase = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
    )

    // Check for lessons
    const { data: lessons, error: lessonsError } = await supabase
      .from('lessons')
      .select('id, grade_level, title')
      .limit(5)

    // Check for exercises
    const { data: exercises, error: exercisesError } = await supabase
      .from('exercises')
      .select('id, lesson_id, type')
      .limit(5)

    if (lessonsError || exercisesError) {
      return NextResponse.json({
        success: false,
        error: lessonsError || exercisesError,
        message: 'Error querying database'
      })
    }

    return NextResponse.json({
      success: true,
      message: '✅ Database query successful!',
      data: {
        lessonsCount: lessons?.length || 0,
        exercisesCount: exercises?.length || 0,
        sampleLessons: lessons,
        sampleExercises: exercises
      },
      needsSeeding: (lessons?.length || 0) === 0
    })
  } catch (error) {
    return NextResponse.json({
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error',
      message: 'Exception occurred'
    }, { status: 500 })
  }
}

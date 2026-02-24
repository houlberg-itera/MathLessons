/**
 * Lesson Exercise Session Page
 * /lesson/[id]
 */

import { createServerClient } from '@supabase/ssr';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { ExerciseSessionContainer } from '@/components/exercise/ExerciseSessionContainer';
import { ExerciseSessionProvider } from '@/contexts/ExerciseContext';
import type { DbLesson, DbExercise } from '@/types/database.types';

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function LessonPage({ params }: PageProps) {
  const { id } = await params;
  const lessonId = parseInt(id);

  const cookieStore = await cookies();

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return cookieStore.getAll();
        },
        setAll(cookiesToSet) {
          try {
            cookiesToSet.forEach(({ name, value, options }) =>
              cookieStore.set(name, value, options)
            );
          } catch {
            // Ignore
          }
        },
      },
    }
  );

  // Check auth
  const { data: { user }, error: authError } = await supabase.auth.getUser();
  
  console.log('🔍 Lesson page - Auth check:', {
    lessonId,
    hasUser: !!user,
    userId: user?.id,
    authError: authError?.message,
  });
  
  if (!user) {
    console.log('❌ No user found, redirecting to login');
    redirect('/auth/login');
  }

  // Get lesson
  const { data: lesson, error: lessonError } = await supabase
    .from('lessons')
    .select('*')
    .eq('id', lessonId)
    .eq('is_active', true)
    .single();

  console.log('📚 Lesson fetch result:', {
    lessonId,
    found: !!lesson,
    lessonTitle: lesson?.title,
    error: lessonError?.message,
    errorDetails: lessonError,
  });

  if (lessonError || !lesson) {
    console.error('❌ Lesson not found or error:', lessonError);
    redirect('/404');
  }

  // Get exercises for this lesson
  const { data: exercises, error: exercisesError } = await supabase
    .from('exercises')
    .select('*')
    .eq('lesson_id', lessonId)
    .order('order_num', { ascending: true });

  console.log('📝 Exercises fetch result:', {
    lessonId,
    count: exercises?.length || 0,
    error: exercisesError?.message,
  });

  if (exercisesError || !exercises || exercises.length === 0) {
    console.warn('⚠️ No exercises found, redirecting to grade dashboard');
    redirect(`/grade/${lesson.grade_level}`);
  }

  // Cast types
  const typedLesson = lesson as unknown as DbLesson;
  const typedExercises = exercises as unknown as DbExercise[];

  return (
    <main className="min-h-screen bg-warm-sand">
      <ExerciseSessionProvider
        lesson={typedLesson}
        exercises={typedExercises}
      >
        <ExerciseSessionContainer />
      </ExerciseSessionProvider>
    </main>
  );
}

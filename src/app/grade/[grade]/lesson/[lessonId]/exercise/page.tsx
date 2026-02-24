/**
 * Exercise Session Page
 * 
 * Main page for exercise sessions - fetches lesson and exercises, provides context
 */

import { notFound, redirect } from 'next/navigation';
import { createServerClient } from '@supabase/ssr';
import { cookies } from 'next/headers';
import { ExerciseSessionProvider } from '@/contexts/ExerciseContext';
import { ExerciseSessionContainer } from '@/components/exercise/ExerciseSessionContainer';
import type { DbLesson, DbExercise } from '@/types/database.types';

interface ExercisePageProps {
  params: Promise<{
    grade: string;
    lessonId: string;
  }>;
}

export default async function ExercisePage({ params }: ExercisePageProps) {
  const { grade, lessonId } = await params;
  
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

  // Validate grade
  const gradeNum = parseInt(grade);
  if (isNaN(gradeNum) || gradeNum < 1 || gradeNum > 5) {
    notFound();
  }

  // Validate lessonId
  const lessonIdNum = parseInt(lessonId);
  if (isNaN(lessonIdNum)) {
    notFound();
  }

  // Fetch lesson
  const { data: lesson, error: lessonError } = await supabase
    .from('lessons')
    .select('*')
    .eq('id', lessonIdNum)
    .eq('grade_level', gradeNum)
    .eq('is_active', true)
    .single();

  if (lessonError || !lesson) {
    console.error('Error fetching lesson:', lessonError);
    notFound();
  }

  // Fetch exercises for this lesson (ordered by order_num)
  const { data: exercises, error: exercisesError } = await supabase
    .from('exercises')
    .select('*')
    .eq('lesson_id', lessonIdNum)
    .order('order_num', { ascending: true });

  if (exercisesError) {
    console.error('Error fetching exercises:', exercisesError);
    redirect(`/grade/${grade}`);
  }

  // If no exercises, redirect back
  if (!exercises || exercises.length === 0) {
    console.warn(`No exercises found for lesson ${lessonIdNum}`);
    redirect(`/grade/${grade}`);
  }

  return (
    <ExerciseSessionProvider
      lesson={lesson as DbLesson}
      exercises={exercises as DbExercise[]}
    >
      <ExerciseSessionContainer />
    </ExerciseSessionProvider>
  );
}

// Generate metadata for SEO
export async function generateMetadata({ params }: ExercisePageProps) {
  const { grade, lessonId } = await params;
  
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

  const { data: lesson } = await supabase
    .from('lessons')
    .select('title, description')
    .eq('id', parseInt(lessonId))
    .single();

  return {
    title: lesson?.title || 'Øvelse',
    description: lesson?.description || 'Matematik øvelse',
  };
}

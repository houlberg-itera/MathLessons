/**
 * Server Actions for Progress Tracking
 * 
 * Submit exercise attempts and update user progress
 */

'use server';

import { createServerClient } from '@supabase/ssr';
import { cookies } from 'next/headers';
import { revalidatePath } from 'next/cache';
import type { ExerciseSubmission } from '@/types/exercise.types';
import { validateAnswer } from '@/lib/exercise-utils';

/**
 * Create authenticated Supabase client for server actions
 */
async function createAuthenticatedClient() {
  const cookieStore = await cookies();

  return createServerClient(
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
}

/**
 * Submit an exercise attempt
 */
export async function submitExerciseAttempt(submission: ExerciseSubmission) {
  const supabase = await createAuthenticatedClient();
  
  // Get current user
  const { data: { user }, error: authError } = await supabase.auth.getUser();
  
  if (authError || !user) {
    return { success: false, error: 'Not authenticated' };
  }

  try {
    // Get exercise details to validate
    const { data: exercise, error: exerciseError } = await supabase
      .from('exercises')
      .select('*')
      .eq('id', submission.exerciseId)
      .single();

    if (exerciseError || !exercise) {
      return { success: false, error: 'Exercise not found' };
    }

    // Validate answer
    const isCorrect = validateAnswer(
      exercise.type,
      exercise.question_data,
      submission.answerGiven,
      exercise.correct_answer
    );

    // Calculate points (reduce for hints used)
    const basePoints = exercise.points;
    const pointsEarned = isCorrect 
      ? Math.max(Math.floor(basePoints * (1 - submission.hintsUsed * 0.2)), basePoints * 0.5)
      : 0;

    // Insert attempt record
    const { error: insertError } = await supabase
      .from('exercise_attempts')
      .insert({
        user_id: user.id,
        exercise_id: submission.exerciseId,
        answer_given: submission.answerGiven,
        is_correct: isCorrect,
        time_taken: submission.timeTaken,
        hints_used: submission.hintsUsed,
        points_earned: pointsEarned,
      });

    if (insertError) {
      console.error('Insert attempt error:', insertError);
      return { success: false, error: 'Failed to save attempt' };
    }

    // Update user points if correct
    if (isCorrect && pointsEarned > 0) {
      const { error: pointsError } = await supabase.rpc('increment_user_points', {
        user_id: user.id,
        points_to_add: pointsEarned
      });

      if (pointsError) {
        console.warn('Points update warning:', pointsError);
      }
    }

    return {
      success: true,
      isCorrect,
      pointsEarned,
      correctAnswer: exercise.correct_answer,
    };
  } catch (error) {
    console.error('Submit exercise error:', error);
    return { success: false, error: 'Unexpected error' };
  }
}

/**
 * Update lesson progress
 */
export async function updateLessonProgress(
  lessonId: number,
  score: number,
  status: 'in_progress' | 'completed'
) {
  const supabase = await createAuthenticatedClient();
  
  const { data: { user }, error: authError } = await supabase.auth.getUser();
  
  if (authError || !user) {
    return { success: false, error: 'Not authenticated' };
  }

  try {
    // Calculate stars based on score
    let stars = 0;
    if (score >= 90) stars = 3;
    else if (score >= 75) stars = 2;
    else if (score >= 60) stars = 1;

    // Check if progress record exists
    const { data: existing } = await supabase
      .from('user_progress')
      .select('*')
      .eq('user_id', user.id)
      .eq('lesson_id', lessonId)
      .single();

    if (existing) {
      // Update existing record
      const { error: updateError } = await supabase
        .from('user_progress')
        .update({
          status,
          score,
          stars,
          attempts: existing.attempts + 1,
          completed_at: status === 'completed' ? new Date().toISOString() : null,
        })
        .eq('user_id', user.id)
        .eq('lesson_id', lessonId);

      if (updateError) {
        console.error('Update progress error:', updateError);
        return { success: false, error: 'Failed to update progress' };
      }
    } else {
      // Create new progress record
      const { error: insertError } = await supabase
        .from('user_progress')
        .insert({
          user_id: user.id,
          lesson_id: lessonId,
          status,
          score,
          stars,
          attempts: 1,
          started_at: new Date().toISOString(),
          completed_at: status === 'completed' ? new Date().toISOString() : null,
        });

      if (insertError) {
        console.error('Insert progress error:', insertError);
        return { success: false, error: 'Failed to create progress' };
      }
    }

    // Revalidate dashboard page
    revalidatePath('/grade/[grade]', 'page');

    return { success: true, stars };
  } catch (error) {
    console.error('Update lesson progress error:', error);
    return { success: false, error: 'Unexpected error' };
  }
}

/**
 * Start a lesson (mark as in_progress)
 */
export async function startLesson(lessonId: number) {
  const supabase = await createAuthenticatedClient();
  
  const { data: { user }, error: authError } = await supabase.auth.getUser();
  
  if (authError || !user) {
    return { success: false, error: 'Not authenticated' };
  }

  try {
    // Check if already started
    const { data: existing } = await supabase
      .from('user_progress')
      .select('*')
      .eq('user_id', user.id)
      .eq('lesson_id', lessonId)
      .single();

    if (!existing) {
      // Create progress record
      const { error: insertError } = await supabase
        .from('user_progress')
        .insert({
          user_id: user.id,
          lesson_id: lessonId,
          status: 'in_progress',
          started_at: new Date().toISOString(),
        });

      if (insertError) {
        console.error('Start lesson error:', insertError);
        return { success: false, error: 'Failed to start lesson' };
      }
    }

    return { success: true };
  } catch (error) {
    console.error('Start lesson error:', error);
    return { success: false, error: 'Unexpected error' };
  }
}

/**
 * Get user's overall statistics
 */
export async function getUserStats() {
  const supabase = await createAuthenticatedClient();
  
  const { data: { user }, error: authError } = await supabase.auth.getUser();
  
  if (authError || !user) {
    return null;
  }

  try {
    // Get profile with points and streak
    const { data: profile } = await supabase
      .from('profiles')
      .select('points, streak_days')
      .eq('id', user.id)
      .single();

    // Get completed lessons count
    const { count: completedLessons } = await supabase
      .from('user_progress')
      .select('*', { count: 'exact', head: true })
      .eq('user_id', user.id)
      .eq('status', 'completed');

    // Get total stars
    const { data: progressData } = await supabase
      .from('user_progress')
      .select('stars')
      .eq('user_id', user.id);

    const totalStars = progressData?.reduce((sum, p) => sum + (p.stars || 0), 0) || 0;

    return {
      points: profile?.points || 0,
      streakDays: profile?.streak_days || 0,
      completedLessons: completedLessons || 0,
      totalStars,
    };
  } catch (error) {
    console.error('Get user stats error:', error);
    return null;
  }
}

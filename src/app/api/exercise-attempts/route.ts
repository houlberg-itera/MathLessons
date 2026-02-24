/**
 * API Route: Save Exercise Attempts
 * 
 * POST /api/exercise-attempts
 * Bulk save exercise attempt records for analytics
 */

import { NextRequest, NextResponse } from 'next/server';
import { createServerClient } from '@supabase/ssr';
import { cookies } from 'next/headers';

async function createAuthenticatedClient() {
  const cookieStore = await cookies();
  
  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll: () => cookieStore.getAll(),
        setAll: (cookiesToSet) => {
          cookiesToSet.forEach(({ name, value, options }) => cookieStore.set(name, value, options));
        },
      },
    }
  );
}

export async function POST(request: NextRequest) {
  try {
    const supabase = await createAuthenticatedClient();

    // Get current user (parent)
    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser();

    if (authError || !user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    // Parse request body
    const body = await request.json();
    const { child_profile_id, attempts } = body;

    // Validate required fields
    if (!child_profile_id) {
      return NextResponse.json(
        { error: 'Missing required field: child_profile_id' },
        { status: 400 }
      );
    }

    // Validate attempts array
    if (!Array.isArray(attempts) || attempts.length === 0) {
      return NextResponse.json(
        { error: 'Invalid attempts array' },
        { status: 400 }
      );
    }

    // Verify that the child profile belongs to the authenticated parent
    const { data: childProfile, error: childError } = await supabase
      .from('child_profiles')
      .select('id, parent_id')
      .eq('id', child_profile_id)
      .single();

    if (childError || !childProfile || childProfile.parent_id !== user.id) {
      return NextResponse.json(
        { error: 'Unauthorized - child profile does not belong to current user' },
        { status: 403 }
      );
    }

    // Prepare records for insertion
    const records = attempts.map((attempt) => ({
      child_profile_id: child_profile_id,
      exercise_id: attempt.exerciseId,
      answer_given: attempt.answerGiven,
      is_correct: attempt.isCorrect,
      time_taken: attempt.timeTaken,
      hints_used: attempt.hintsUsed,
      points_earned: attempt.pointsEarned,
    }));

    // Bulk insert
    const { data, error } = await supabase
      .from('exercise_attempts')
      .insert(records)
      .select();

    if (error) throw error;

    return NextResponse.json({ success: true, data });
  } catch (error) {
    console.error('Error saving exercise attempts:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

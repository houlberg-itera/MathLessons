/**
 * API Route: Save User Progress
 * 
 * POST /api/user-progress
 * Saves or updates user progress for a completed lesson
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
    const { child_profile_id, lesson_id, score, stars, status } = body;

    // Validate required fields
    if (!child_profile_id || !lesson_id || score === undefined || stars === undefined || !status) {
      return NextResponse.json(
        { error: 'Missing required fields: child_profile_id, lesson_id, score, stars, status' },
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

    // Check if progress already exists
    const { data: existingProgress } = await supabase
      .from('user_progress')
      .select('*')
      .eq('child_profile_id', child_profile_id)
      .eq('lesson_id', lesson_id)
      .single();

    let result;

    if (existingProgress) {
      // Update existing progress
      const { data, error } = await supabase
        .from('user_progress')
        .update({
          status,
          score: Math.max(existingProgress.score, score), // Keep best score
          stars: Math.max(existingProgress.stars, stars), // Keep best stars
          attempts: existingProgress.attempts + 1,
          completed_at: status === 'completed' ? new Date().toISOString() : existingProgress.completed_at,
          updated_at: new Date().toISOString(),
        })
        .eq('id', existingProgress.id)
        .select()
        .single();

      if (error) throw error;
      result = data;
    } else {
      // Create new progress record
      const { data, error } = await supabase
        .from('user_progress')
        .insert({
          child_profile_id: child_profile_id,
          lesson_id,
          status,
          score,
          stars,
          attempts: 1,
          started_at: new Date().toISOString(),
          completed_at: status === 'completed' ? new Date().toISOString() : null,
        })
        .select()
        .single();

      if (error) throw error;
      result = data;
    }

    // Update child profile points and stats if completed
    if (status === 'completed') {
      const pointsToAdd = score; // Score is 0-100, use it as points

      // Get current child profile
      const { data: profile } = await supabase
        .from('child_profiles')
        .select('points, lessons_completed')
        .eq('id', child_profile_id)
        .single();

      if (profile) {
        const newPoints = (profile.points || 0) + pointsToAdd;
        const newLessonsCompleted = (profile.lessons_completed || 0) + 1;

        const { error: profileError } = await supabase
          .from('child_profiles')
          .update({
            points: newPoints,
            lessons_completed: newLessonsCompleted,
            last_active_at: new Date().toISOString(),
          })
          .eq('id', child_profile_id);

        if (profileError) {
          console.error('Error updating user points:', profileError);
          // Don't fail the request, just log the error
        }
      }
    }

    return NextResponse.json({ success: true, data: result });
  } catch (error) {
    console.error('Error saving user progress:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

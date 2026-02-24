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
    console.log('[API] POST /api/user-progress - Start');
    const supabase = await createAuthenticatedClient();

    // Get current user (parent)
    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser();

    console.log('[API] Auth check:', { userId: user?.id, hasError: !!authError });

    if (authError || !user) {
      console.error('[API] Auth failed:', authError);
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    // Parse request body
    const body = await request.json();
    const { child_profile_id, lesson_id, score, stars, status } = body;

    console.log('[API] Request body:', { child_profile_id, lesson_id, score, stars, status });

    // Validate required fields
    if (!child_profile_id || !lesson_id || score === undefined || stars === undefined || !status) {
      console.error('[API] Missing required fields');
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

    console.log('[API] Child profile check:', { 
      found: !!childProfile, 
      parentMatch: childProfile?.parent_id === user.id,
      error: childError 
    });

    if (childError || !childProfile || childProfile.parent_id !== user.id) {
      console.error('[API] Child profile verification failed:', { childError, childProfile, userId: user.id });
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

    console.log('[API] Existing progress check:', { exists: !!existingProgress, id: existingProgress?.id });

    let result;

    if (existingProgress) {
      // Update existing progress
      console.log('[API] Updating existing progress...');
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

      if (error) {
        console.error('[API] Update error:', error);
        throw error;
      }
      console.log('[API] Update success:', { id: data.id });
      result = data;
    } else {
      // Create new progress record
      console.log('[API] Creating new progress record...');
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

      if (error) {
        console.error('[API] Insert error:', error);
        throw error;
      }
      console.log('[API] Insert success:', { id: data.id });
      result = data;
    }

    // Update child profile points and stats if completed
    if (status === 'completed') {
      console.log('[API] Updating child profile points...');
      const pointsToAdd = score; // Score is 0-100, use it as points

      // Get current child profile
      const { data: profile } = await supabase
        .from('child_profiles')
        .select('points, lessons_completed')
        .eq('id', child_profile_id)
        .single();

      if (profile) {
        const newPoints = (profile.points || 0) + pointsToAdd;
        
        // Only increment lessons_completed if this is the first completion
        const isFirstCompletion = !existingProgress || existingProgress.status !== 'completed';
        const newLessonsCompleted = isFirstCompletion 
          ? (profile.lessons_completed || 0) + 1 
          : (profile.lessons_completed || 0);

        console.log('[API] Updating profile:', { 
          oldPoints: profile.points, 
          newPoints, 
          oldLessons: profile.lessons_completed,
          newLessons: newLessonsCompleted,
          isFirstCompletion
        });

        const { error: profileError } = await supabase
          .from('child_profiles')
          .update({
            points: newPoints,
            lessons_completed: newLessonsCompleted,
            last_active_at: new Date().toISOString(),
          })
          .eq('id', child_profile_id);

        if (profileError) {
          console.error('[API] Error updating user points:', profileError);
          // Don't fail the request, just log the error
        } else {
          console.log('[API] Profile update success');
        }
      }
    }

    console.log('[API] POST /api/user-progress - Success');
    return NextResponse.json({ success: true, data: result });
  } catch (error) {
    console.error('[API] Error saving user progress:', error);
    
    // Log detailed error for debugging
    if (error instanceof Error) {
      console.error('[API] Error details:', {
        message: error.message,
        stack: error.stack,
        name: error.name,
      });
    } else {
      console.error('[API] Unknown error type:', typeof error, error);
    }
    
    // Extract error message from Supabase error or use generic message
    let errorMessage = 'Internal server error';
    if (error && typeof error === 'object') {
      const err = error as any;
      if (err.message) errorMessage = err.message;
      else if (err.error) errorMessage = err.error;
      else if (err.hint) errorMessage = err.hint;
    }
    
    return NextResponse.json(
      { error: errorMessage },
      { status: 500 }
    );
  }
}

/**
 * GET /api/user-progress
 * Fetch progress for a child profile
 */
export async function GET(request: NextRequest) {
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

    // Get child_profile_id from query params
    const { searchParams } = new URL(request.url);
    const child_profile_id = searchParams.get('child_profile_id');
    const lesson_id = searchParams.get('lesson_id');

    if (!child_profile_id) {
      return NextResponse.json(
        { error: 'Missing required parameter: child_profile_id' },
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

    // Build query
    let query = supabase
      .from('user_progress')
      .select('*')
      .eq('child_profile_id', child_profile_id);

    // Filter by lesson if specified
    if (lesson_id) {
      query = query.eq('lesson_id', parseInt(lesson_id));
    }

    const { data, error } = await query;

    if (error) throw error;

    // If lesson_id was specified, return single record
    if (lesson_id) {
      return NextResponse.json({ success: true, data: data?.[0] || null });
    }

    return NextResponse.json({ success: true, data });
  } catch (error) {
    console.error('Error fetching user progress:', error);
    
    if (error instanceof Error) {
      console.error('Error details:', {
        message: error.message,
        stack: error.stack,
      });
    }
    
    const errorMessage = error instanceof Error ? error.message : 'Internal server error';
    return NextResponse.json(
      { error: errorMessage },
      { status: 500 }
    );
  }
}

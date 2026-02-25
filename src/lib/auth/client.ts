/**
 * Client-side authentication utilities
 * Uses Supabase Auth for user authentication
 */

import { supabase } from '@/lib/supabase';
import type { Profile, CreateProfileInput } from '@/types';

/**
 * Sign up a new user with email and password
 */
export async function signUp(email: string, password: string, profileData: CreateProfileInput) {
  try {
    // 1. Create auth user
    const { data: authData, error: authError } = await supabase.auth.signUp({
      email,
      password,
    });

    if (authError) throw authError;
    if (!authData.user) throw new Error('No user returned from signup');

    // 2. Create profile in database
    const { error: profileError } = await supabase
      .from('profiles')
      .insert({
        id: authData.user.id,
        username: profileData.username,
        display_name: profileData.display_name,
        grade_level: profileData.grade_level,
        avatar_url: profileData.avatar_url || null,
        points: 0,
        streak_days: 0,
      });

    if (profileError) throw profileError;

    return { user: authData.user, error: null };
  } catch (error) {
    console.error('Signup error:', error);
    return { user: null, error: error as Error };
  }
}

/**
 * Sign in existing user
 */
export async function signIn(email: string, password: string) {
  try {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) throw error;

    return { user: data.user, session: data.session, error: null };
  } catch (error) {
    console.error('Sign in error:', error);
    return { user: null, session: null, error: error as Error };
  }
}

/**
 * Sign out current user
 */
export async function signOut() {
  try {
    const { error } = await supabase.auth.signOut();
    if (error) throw error;
    return { error: null };
  } catch (error) {
    console.error('Sign out error:', error);
    return { error: error as Error };
  }
}

/**
 * Get current authenticated user
 */
export async function getCurrentUser() {
  try {
    const { data: { user }, error } = await supabase.auth.getUser();
    if (error) throw error;
    return { user, error: null };
  } catch (error) {
    console.error('Get user error:', error);
    return { user: null, error: error as Error };
  }
}

/**
 * Get current user's profile
 */
export async function getCurrentProfile(): Promise<{ profile: Profile | null; error: Error | null }> {
  try {
    const { user, error: userError } = await getCurrentUser();
    if (userError || !user) {
      return { profile: null, error: userError };
    }

    const { data, error } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', user.id)
      .single();

    if (error) throw error;

    return { profile: data as Profile, error: null };
  } catch (error) {
    // Suppress error logging in development when profile doesn't exist
    if (process.env.NODE_ENV !== 'development') {
      console.error('Get profile error:', error);
    }
    return { profile: null, error: error as Error };
  }
}

/**
 * Update current user's profile
 */
export async function updateProfile(updates: Partial<Profile>) {
  try {
    const { user, error: userError } = await getCurrentUser();
    if (userError || !user) throw userError;

    const { error } = await supabase
      .from('profiles')
      .update(updates)
      .eq('id', user.id);

    if (error) throw error;

    return { error: null };
  } catch (error) {
    console.error('Update profile error:', error);
    return { error: error as Error };
  }
}

/**
 * Listen to auth state changes
 */
export function onAuthStateChange(callback: (event: string, session: any) => void) {
  return supabase.auth.onAuthStateChange(callback);
}

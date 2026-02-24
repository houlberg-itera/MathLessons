/**
 * Parent Authentication Utilities
 * Handles parent signup, login, logout using Supabase Auth
 */

import { supabase } from '@/lib/supabase';

/**
 * Sign up a new parent account
 * @param email - Parent email address
 * @param password - Password (minimum 6 characters)
 * @returns User data or error
 */
export async function signUpParent(email: string, password: string) {
  try {
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        emailRedirectTo: `${window.location.origin}/auth/create-profile`,
      },
    });

    if (error) throw error;
    return { data, error: null };
  } catch (error) {
    console.error('Parent signup error:', error);
    return { data: null, error: error as Error };
  }
}

/**
 * Sign in existing parent
 * @param email - Parent email address
 * @param password - Password
 * @returns Session data or error
 */
export async function signInParent(email: string, password: string) {
  try {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) throw error;
    return { data, error: null };
  } catch (error) {
    console.error('Parent sign in error:', error);
    return { data: null, error: error as Error };
  }
}

/**
 * Sign out current parent
 */
export async function signOutParent() {
  try {
    const { error } = await supabase.auth.signOut();
    if (error) throw error;
    
    // Clear selected child from session storage
    if (typeof window !== 'undefined') {
      sessionStorage.removeItem('selectedChildId');
    }
    
    return { error: null };
  } catch (error) {
    console.error('Parent sign out error:', error);
    return { error: error as Error };
  }
}

/**
 * Get currently authenticated parent
 * @returns Current user or null
 */
export async function getCurrentParent() {
  try {
    const { data: { user }, error } = await supabase.auth.getUser();
    if (error) throw error;
    return { user, error: null };
  } catch (error) {
    console.error('Get current parent error:', error);
    return { user: null, error: error as Error };
  }
}

/**
 * Send password reset email
 * @param email - Parent email address
 */
export async function resetPassword(email: string) {
  try {
    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/auth/reset-password`,
    });

    if (error) throw error;
    return { error: null };
  } catch (error) {
    console.error('Password reset error:', error);
    return { error: error as Error };
  }
}

/**
 * Update password (for authenticated user)
 * @param newPassword - New password
 */
export async function updatePassword(newPassword: string) {
  try {
    const { error } = await supabase.auth.updateUser({
      password: newPassword,
    });

    if (error) throw error;
    return { error: null };
  } catch (error) {
    console.error('Update password error:', error);
    return { error: error as Error };
  }
}

/**
 * Child Profile Management
 * CRUD operations for child profiles linked to parent accounts
 */

import { supabase } from '@/lib/supabase';
import { getCurrentParent } from './parent-auth';
import type { ChildProfile, CreateChildProfileInput, UpdateChildProfileInput } from '@/types/auth.types';

/**
 * Create a new child profile
 * @param data - Child profile data (name, avatar, grade)
 * @returns Created child profile or error
 */
export async function createChildProfile(data: CreateChildProfileInput) {
  try {
    const { user } = await getCurrentParent();
    if (!user) throw new Error('Parent not authenticated');

    const { data: profile, error } = await supabase
      .from('child_profiles')
      .insert({
        parent_id: user.id,
        display_name: data.displayName,
        avatar_id: data.avatarId,
        grade_level: data.gradeLevel,
      })
      .select()
      .single();

    if (error) throw error;
    return { profile: profile as ChildProfile, error: null };
  } catch (error) {
    console.error('Create child profile error:', error);
    return { profile: null, error: error as Error };
  }
}

/**
 * Get all child profiles for the current parent
 * @param parentId - Optional parent ID (uses current parent if not provided)
 * @returns Array of child profiles
 */
export async function getChildProfiles(parentId?: string) {
  try {
    let userId = parentId;
    
    if (!userId) {
      const { user } = await getCurrentParent();
      if (!user) throw new Error('Parent not authenticated');
      userId = user.id;
    }

    const { data, error } = await supabase
      .from('child_profiles')
      .select('*')
      .eq('parent_id', userId)
      .order('created_at', { ascending: true });

    if (error) throw error;
    return { profiles: (data || []) as ChildProfile[], error: null };
  } catch (error) {
    console.error('Get child profiles error:', error);
    return { profiles: [], error: error as Error };
  }
}

/**
 * Get a single child profile by ID
 * @param childId - Child profile ID
 * @returns Child profile or error
 */
export async function getChildProfile(childId: string) {
  try {
    const { data, error } = await supabase
      .from('child_profiles')
      .select('*')
      .eq('id', childId)
      .single();

    if (error) throw error;
    return { profile: data as ChildProfile, error: null };
  } catch (error) {
    console.error('Get child profile error:', error);
    return { profile: null, error: error as Error };
  }
}

/**
 * Update a child profile
 * @param childId - Child profile ID
 * @param updates - Partial updates to apply
 * @returns Updated child profile or error
 */
export async function updateChildProfile(
  childId: string,
  updates: UpdateChildProfileInput
) {
  try {
    const updateData: any = {};

    if (updates.displayName !== undefined) {
      updateData.display_name = updates.displayName;
    }
    if (updates.avatarId !== undefined) {
      updateData.avatar_id = updates.avatarId;
    }
    if (updates.gradeLevel !== undefined) {
      updateData.grade_level = updates.gradeLevel;
    }

    const { data, error } = await supabase
      .from('child_profiles')
      .update(updateData)
      .eq('id', childId)
      .select()
      .single();

    if (error) throw error;
    return { profile: data as ChildProfile, error: null };
  } catch (error) {
    console.error('Update child profile error:', error);
    return { profile: null, error: error as Error };
  }
}

/**
 * Delete a child profile
 * @param childId - Child profile ID
 */
export async function deleteChildProfile(childId: string) {
  try {
    const { error } = await supabase
      .from('child_profiles')
      .delete()
      .eq('id', childId);

    if (error) throw error;

    // Clear from session if it was selected
    if (typeof window !== 'undefined') {
      const selectedId = sessionStorage.getItem('selectedChildId');
      if (selectedId === childId) {
        sessionStorage.removeItem('selectedChildId');
      }
    }

    return { error: null };
  } catch (error) {
    console.error('Delete child profile error:', error);
    return { error: error as Error };
  }
}

/**
 * Select a child profile (store in session)
 * @param childId - Child profile ID to select
 */
export async function selectChildProfile(childId: string) {
  try {
    // Verify child exists and belongs to current parent
    const { profile, error } = await getChildProfile(childId);
    if (error || !profile) {
      throw new Error('Child profile not found or access denied');
    }

    // Store in session storage
    if (typeof window !== 'undefined') {
      sessionStorage.setItem('selectedChildId', childId);
    }

    // Update last_active_at
    await supabase
      .from('child_profiles')
      .update({ last_active_at: new Date().toISOString() })
      .eq('id', childId);

    return { error: null };
  } catch (error) {
    console.error('Select child profile error:', error);
    return { error: error as Error };
  }
}

/**
 * Get currently selected child profile ID from session
 * @returns Selected child ID or null
 */
export function getSelectedChildId(): string | null {
  if (typeof window === 'undefined') return null;
  return sessionStorage.getItem('selectedChildId');
}

/**
 * Get currently selected child profile (full data)
 * @returns Selected child profile or null
 */
export async function getSelectedChildProfile() {
  const childId = getSelectedChildId();
  if (!childId) return { profile: null, error: null };

  return await getChildProfile(childId);
}

/**
 * Clear selected child from session
 */
export function clearSelectedChild() {
  if (typeof window !== 'undefined') {
    sessionStorage.removeItem('selectedChildId');
  }
}

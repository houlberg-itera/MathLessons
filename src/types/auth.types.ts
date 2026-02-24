/**
 * Authentication Types
 * Type definitions for parent accounts and child profiles
 */

/**
 * Parent account (uses Supabase auth.users)
 */
export interface ParentAccount {
  id: string;
  email: string;
  created_at: string;
}

/**
 * Child profile linked to parent account
 */
export interface ChildProfile {
  id: string;
  parent_id: string;
  display_name: string;
  avatar_id: string;
  grade_level: 1 | 2 | 3 | 4 | 5;
  points: number;
  streak_days: number;
  lessons_completed: number;
  last_active_at: string;
  created_at: string;
  updated_at: string;
}

/**
 * Avatar option
 */
export interface Avatar {
  id: string;
  emoji: string;
  name: string;
}

/**
 * Input for creating a child profile
 */
export interface CreateChildProfileInput {
  displayName: string;
  avatarId: string;
  gradeLevel: number;
}

/**
 * Input for updating a child profile
 */
export interface UpdateChildProfileInput {
  displayName?: string;
  avatarId?: string;
  gradeLevel?: number;
}

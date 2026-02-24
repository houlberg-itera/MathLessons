/**
 * User and Profile Types for MathLessons
 * 
 * Type definitions for user profiles, authentication, and user-related data
 * 
 * @module types/user
 */

import { DbProfile } from './database.types';
import { Grade } from './database.types';

// ============================================================================
// USER PROFILE TYPES (camelCase for app usage)
// ============================================================================

/**
 * User profile for application use (camelCase properties)
 * Converted from database snake_case format
 * 
 * @example
 * const profile: UserProfile = {
 *   id: '123e4567-e89b-12d3-a456-426614174000',
 *   username: 'emma2019',
 *   displayName: 'Emma',
 *   avatarUrl: 'https://...',
 *   gradeLevel: 3,
 *   points: 250,
 *   streakDays: 7,
 *   lastActiveAt: new Date('2026-02-20T10:30:00Z'),
 *   createdAt: new Date('2026-01-15T08:00:00Z'),
 *   updatedAt: new Date('2026-02-20T10:30:00Z')
 * }
 */
export interface UserProfile {
  /** UUID from auth.users */
  id: string;
  /** Unique username */
  username: string;
  /** Display name shown in UI */
  displayName: string;
  /** Avatar image URL */
  avatarUrl: string | null;
  /** Student grade level (1-5) */
  gradeLevel: Grade;
  /** Total accumulated points */
  points: number;
  /** Consecutive days of practice */
  streakDays: number;
  /** Last activity timestamp */
  lastActiveAt: Date;
  /** Account creation timestamp */
  createdAt: Date;
  /** Last update timestamp */
  updatedAt: Date;
}

/**
 * Extended profile with computed statistics
 */
export interface UserProfileWithStats extends UserProfile {
  /** Number of completed lessons */
  completedLessons: number;
  /** Total exercise attempts */
  totalAttempts: number;
  /** Average score across all lessons (0-100) */
  averageScore: number;
  /** Number of achievements unlocked */
  achievementsUnlocked: number;
  /** Current rank/level */
  rank: UserRank;
}

/**
 * User rank based on points
 */
export interface UserRank {
  /** Rank name */
  name: string;
  /** Minimum points for this rank */
  minPoints: number;
  /** Maximum points for this rank */
  maxPoints: number;
  /** Icon for this rank */
  icon: string;
  /** Color for this rank */
  color: string;
}

// ============================================================================
// USER SETTINGS
// ============================================================================

/**
 * User preferences and settings
 */
export interface UserSettings {
  /** User ID */
  userId: string;
  /** Sound effects enabled */
  soundEnabled: boolean;
  /** Background music enabled */
  musicEnabled: boolean;
  /** Animation effects enabled */
  animationsEnabled: boolean;
  /** Preferred language (for future multi-language support) */
  language: 'da';
  /** Notification preferences */
  notifications: NotificationSettings;
  /** Accessibility settings */
  accessibility: AccessibilitySettings;
}

/**
 * Notification preferences
 */
export interface NotificationSettings {
  /** Daily practice reminders */
  dailyReminders: boolean;
  /** Achievement unlocked notifications */
  achievementAlerts: boolean;
  /** Streak reminder notifications */
  streakReminders: boolean;
}

/**
 * Accessibility preferences
 */
export interface AccessibilitySettings {
  /** Larger text size */
  largeText: boolean;
  /** High contrast mode */
  highContrast: boolean;
  /** Reduced motion */
  reducedMotion: boolean;
  /** Screen reader optimizations */
  screenReaderMode: boolean;
}

// ============================================================================
// AUTHENTICATION TYPES
// ============================================================================

/**
 * User role types
 */
export type UserRole = 'student' | 'parent' | 'admin';

/**
 * Authentication session
 */
export interface AuthSession {
  /** User ID */
  userId: string;
  /** User email */
  email: string;
  /** User role */
  role: UserRole;
  /** Session expiration */
  expiresAt: Date;
}

/**
 * Sign up form data
 */
export interface SignUpData {
  /** Email address */
  email: string;
  /** Password (min 8 characters) */
  password: string;
  /** Username (3-50 characters) */
  username: string;
  /** Display name */
  displayName: string;
  /** Grade level */
  gradeLevel: Grade;
}

/**
 * Login form data
 */
export interface LoginData {
  /** Email address */
  email: string;
  /** Password */
  password: string;
}

/**
 * Password reset request
 */
export interface PasswordResetRequest {
  /** Email address */
  email: string;
}

/**
 * Password reset confirmation
 */
export interface PasswordResetConfirmation {
  /** Reset token */
  token: string;
  /** New password */
  newPassword: string;
}

// ============================================================================
// USER ACTIVITY TYPES
// ============================================================================

/**
 * User activity summary for a given period
 */
export interface UserActivitySummary {
  /** User ID */
  userId: string;
  /** Period start date */
  periodStart: Date;
  /** Period end date */
  periodEnd: Date;
  /** Total lessons started */
  lessonsStarted: number;
  /** Total lessons completed */
  lessonsCompleted: number;
  /** Total exercises attempted */
  exercisesAttempted: number;
  /** Total exercises correct */
  exercisesCorrect: number;
  /** Total points earned */
  pointsEarned: number;
  /** Total time spent (seconds) */
  totalTimeSpent: number;
  /** Average session duration (seconds) */
  averageSessionDuration: number;
  /** Active days in period */
  activeDays: number;
}

/**
 * Daily activity log entry
 */
export interface DailyActivity {
  /** User ID */
  userId: string;
  /** Date (YYYY-MM-DD) */
  date: string;
  /** Lessons completed that day */
  lessonsCompleted: number;
  /** Exercises attempted that day */
  exercisesAttempted: number;
  /** Points earned that day */
  pointsEarned: number;
  /** Time spent that day (seconds) */
  timeSpent: number;
  /** Whether this day continues the streak */
  isStreakDay: boolean;
}

// ============================================================================
// PROFILE UPDATE TYPES
// ============================================================================

/**
 * Data for creating a new user profile
 */
export interface CreateUserProfile {
  /** User ID from auth */
  id: string;
  /** Username */
  username: string;
  /** Display name */
  displayName: string;
  /** Grade level */
  gradeLevel: Grade;
  /** Optional avatar URL */
  avatarUrl?: string;
}

/**
 * @deprecated Use CreateUserProfile instead
 * Legacy type for backward compatibility
 */
export interface CreateProfileInput {
  username: string;
  display_name: string;
  grade_level: Grade;
  avatar_url?: string;
}

/**
 * Data for updating user profile
 */
export interface UpdateUserProfile {
  /** Updated display name */
  displayName?: string;
  /** Updated username */
  username?: string;
  /** Updated avatar URL */
  avatarUrl?: string;
  /** Updated grade level */
  gradeLevel?: Grade;
}

/**
 * Data for updating user points and streak
 */
export interface UpdateUserProgress {
  /** Points to add (can be negative) */
  pointsDelta?: number;
  /** New streak days value */
  streakDays?: number;
  /** Update last active timestamp */
  updateLastActive?: boolean;
}

// ============================================================================
// UTILITY FUNCTIONS
// ============================================================================

/**
 * Convert database profile to app profile (snake_case → camelCase)
 */
export function dbProfileToUserProfile(dbProfile: DbProfile): UserProfile {
  return {
    id: dbProfile.id,
    username: dbProfile.username,
    displayName: dbProfile.display_name,
    avatarUrl: dbProfile.avatar_url,
    gradeLevel: dbProfile.grade_level,
    points: dbProfile.points,
    streakDays: dbProfile.streak_days,
    lastActiveAt: new Date(dbProfile.last_active_at),
    createdAt: new Date(dbProfile.created_at),
    updatedAt: new Date(dbProfile.updated_at),
  };
}

/**
 * Convert app profile to database profile (camelCase → snake_case)
 */
export function userProfileToDbProfile(profile: UserProfile): DbProfile {
  return {
    id: profile.id,
    username: profile.username,
    display_name: profile.displayName,
    avatar_url: profile.avatarUrl,
    grade_level: profile.gradeLevel,
    points: profile.points,
    streak_days: profile.streakDays,
    last_active_at: profile.lastActiveAt.toISOString(),
    created_at: profile.createdAt.toISOString(),
    updated_at: profile.updatedAt.toISOString(),
  };
}

/**
 * Get user rank based on points
 */
export function getUserRank(points: number): UserRank {
  const ranks: UserRank[] = [
    { name: 'Begynder', minPoints: 0, maxPoints: 99, icon: '🌱', color: '#86efac' },
    { name: 'Øvet', minPoints: 100, maxPoints: 299, icon: '🌿', color: '#4ade80' },
    { name: 'Dygtig', minPoints: 300, maxPoints: 599, icon: '⭐', color: '#fbbf24' },
    { name: 'Ekspert', minPoints: 600, maxPoints: 999, icon: '🏆', color: '#f97316' },
    { name: 'Mester', minPoints: 1000, maxPoints: Infinity, icon: '👑', color: '#a855f7' },
  ];

  return ranks.find(rank => points >= rank.minPoints && points <= rank.maxPoints) || ranks[0];
}

/**
 * Calculate if streak should continue based on last active date
 */
export function shouldContinueStreak(lastActiveAt: Date): boolean {
  const now = new Date();
  const oneDayAgo = new Date(now.getTime() - 24 * 60 * 60 * 1000);
  return lastActiveAt >= oneDayAgo;
}

/**
 * Calculate if streak should be reset
 */
export function shouldResetStreak(lastActiveAt: Date): boolean {
  const now = new Date();
  const twoDaysAgo = new Date(now.getTime() - 48 * 60 * 60 * 1000);
  return lastActiveAt < twoDaysAgo;
}

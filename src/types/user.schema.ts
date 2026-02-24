/**
 * Zod Schemas for User Types
 * 
 * Runtime validation schemas for user profiles and authentication
 * 
 * @module types/user.schema
 */

import { z } from 'zod';
import { GradeSchema } from './database.schema';

// ============================================================================
// USER PROFILE SCHEMAS
// ============================================================================

/**
 * User profile validation schema (camelCase)
 */
export const UserProfileSchema = z.object({
  id: z.string().uuid(),
  username: z.string().min(3).max(50).regex(/^[a-zA-Z0-9_]+$/, 'Username can only contain letters, numbers, and underscores'),
  displayName: z.string().min(1).max(100),
  avatarUrl: z.string().url().nullable(),
  gradeLevel: GradeSchema,
  points: z.number().int().min(0),
  streakDays: z.number().int().min(0),
  lastActiveAt: z.date(),
  createdAt: z.date(),
  updatedAt: z.date(),
});

// ============================================================================
// USER SETTINGS SCHEMAS
// ============================================================================

/**
 * Notification settings schema
 */
export const NotificationSettingsSchema = z.object({
  dailyReminders: z.boolean().default(true),
  achievementAlerts: z.boolean().default(true),
  streakReminders: z.boolean().default(true),
});

/**
 * Accessibility settings schema
 */
export const AccessibilitySettingsSchema = z.object({
  largeText: z.boolean().default(false),
  highContrast: z.boolean().default(false),
  reducedMotion: z.boolean().default(false),
  screenReaderMode: z.boolean().default(false),
});

/**
 * User settings schema
 */
export const UserSettingsSchema = z.object({
  userId: z.string().uuid(),
  soundEnabled: z.boolean().default(true),
  musicEnabled: z.boolean().default(false),
  animationsEnabled: z.boolean().default(true),
  language: z.literal('da'),
  notifications: NotificationSettingsSchema,
  accessibility: AccessibilitySettingsSchema,
});

// ============================================================================
// AUTHENTICATION SCHEMAS
// ============================================================================

/**
 * User role schema
 */
export const UserRoleSchema = z.enum(['student', 'parent', 'admin']);

/**
 * Sign up data schema
 */
export const SignUpDataSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(8, 'Password must be at least 8 characters').max(100),
  username: z.string().min(3).max(50).regex(/^[a-zA-Z0-9_]+$/, 'Username can only contain letters, numbers, and underscores'),
  displayName: z.string().min(1).max(100),
  gradeLevel: GradeSchema,
}).refine(
  (data) => {
    // Password must contain at least one letter and one number
    return /[a-zA-Z]/.test(data.password) && /[0-9]/.test(data.password);
  },
  {
    message: 'Password must contain at least one letter and one number',
    path: ['password'],
  }
);

/**
 * Login data schema
 */
export const LoginDataSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(1, 'Password is required'),
});

/**
 * Password reset request schema
 */
export const PasswordResetRequestSchema = z.object({
  email: z.string().email('Invalid email address'),
});

/**
 * Password reset confirmation schema
 */
export const PasswordResetConfirmationSchema = z.object({
  token: z.string().min(1),
  newPassword: z.string().min(8, 'Password must be at least 8 characters').max(100),
}).refine(
  (data) => {
    // Password must contain at least one letter and one number
    return /[a-zA-Z]/.test(data.newPassword) && /[0-9]/.test(data.newPassword);
  },
  {
    message: 'Password must contain at least one letter and one number',
    path: ['newPassword'],
  }
);

// ============================================================================
// PROFILE UPDATE SCHEMAS
// ============================================================================

/**
 * Create user profile schema
 */
export const CreateUserProfileSchema = z.object({
  id: z.string().uuid(),
  username: z.string().min(3).max(50).regex(/^[a-zA-Z0-9_]+$/),
  displayName: z.string().min(1).max(100),
  gradeLevel: GradeSchema,
  avatarUrl: z.string().url().optional(),
});

/**
 * Update user profile schema
 */
export const UpdateUserProfileSchema = z.object({
  displayName: z.string().min(1).max(100).optional(),
  username: z.string().min(3).max(50).regex(/^[a-zA-Z0-9_]+$/).optional(),
  avatarUrl: z.string().url().nullable().optional(),
  gradeLevel: GradeSchema.optional(),
}).refine(
  (data) => Object.keys(data).length > 0,
  { message: 'At least one field must be provided for update' }
);

/**
 * Update user progress schema
 */
export const UpdateUserProgressSchema = z.object({
  pointsDelta: z.number().int().optional(),
  streakDays: z.number().int().min(0).optional(),
  updateLastActive: z.boolean().optional(),
});

// ============================================================================
// ACTIVITY SCHEMAS
// ============================================================================

/**
 * User activity summary schema
 */
export const UserActivitySummarySchema = z.object({
  userId: z.string().uuid(),
  periodStart: z.date(),
  periodEnd: z.date(),
  lessonsStarted: z.number().int().min(0),
  lessonsCompleted: z.number().int().min(0),
  exercisesAttempted: z.number().int().min(0),
  exercisesCorrect: z.number().int().min(0),
  pointsEarned: z.number().int().min(0),
  totalTimeSpent: z.number().int().min(0),
  averageSessionDuration: z.number().min(0),
  activeDays: z.number().int().min(0),
});

/**
 * Daily activity schema
 */
export const DailyActivitySchema = z.object({
  userId: z.string().uuid(),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Date must be in YYYY-MM-DD format'),
  lessonsCompleted: z.number().int().min(0),
  exercisesAttempted: z.number().int().min(0),
  pointsEarned: z.number().int().min(0),
  timeSpent: z.number().int().min(0),
  isStreakDay: z.boolean(),
});

// ============================================================================
// VALIDATION HELPERS
// ============================================================================

/**
 * Validate username availability (check against reserved words)
 */
export const RESERVED_USERNAMES = ['admin', 'moderator', 'system', 'mathlektioner', 'test'];

export function isUsernameReserved(username: string): boolean {
  return RESERVED_USERNAMES.includes(username.toLowerCase());
}

/**
 * Validate display name (no profanity, appropriate for children)
 */
export function validateDisplayName(displayName: string): boolean {
  // Add profanity filter or inappropriate word check here
  // For now, just check basic requirements
  return displayName.length >= 1 && displayName.length <= 100;
}

/**
 * Zod Schemas for Database Types
 * 
 * Runtime validation schemas for database operations
 * Use these for API input validation and form parsing
 * 
 * @module types/database.schema
 */

import { z } from 'zod';

// ============================================================================
// ENUM SCHEMAS
// ============================================================================

export const GradeSchema = z.union([
  z.literal(1),
  z.literal(2),
  z.literal(3),
  z.literal(4),
  z.literal(5),
]);

export const LessonDifficultySchema = z.enum(['easy', 'medium', 'hard']);

export const ProgressStatusSchema = z.enum(['not_started', 'in_progress', 'completed']);

export const ExerciseTypeSchema = z.enum(['multiple_choice', 'fill_blank', 'drag_drop', 'number_input', 'visual']);

// ============================================================================
// TABLE SCHEMAS
// ============================================================================

/**
 * Validation schema for profiles table
 */
export const DbProfileSchema = z.object({
  id: z.string().uuid(),
  username: z.string().min(3).max(50),
  display_name: z.string().min(1).max(100),
  avatar_url: z.string().url().nullable(),
  grade_level: GradeSchema,
  points: z.number().int().min(0).default(0),
  streak_days: z.number().int().min(0).default(0),
  last_active_at: z.string().datetime(),
  created_at: z.string().datetime(),
  updated_at: z.string().datetime(),
});

/**
 * Validation schema for lessons table
 */
export const DbLessonSchema = z.object({
  id: z.number().int().positive(),
  grade_level: GradeSchema,
  topic: z.string().min(1).max(100),
  title: z.string().min(1).max(200),
  description: z.string().max(1000).nullable(),
  difficulty: LessonDifficultySchema,
  order_num: z.number().int().positive(),
  is_active: z.boolean().default(true),
  thumbnail_url: z.string().url().nullable(),
  estimated_minutes: z.number().int().positive().default(10),
  created_at: z.string().datetime(),
  updated_at: z.string().datetime(),
});

/**
 * Validation schema for exercises table
 */
export const DbExerciseSchema = z.object({
  id: z.number().int().positive(),
  lesson_id: z.number().int().positive(),
  type: ExerciseTypeSchema,
  question_data: z.unknown(), // Validated by type-specific schemas
  correct_answer: z.unknown(),
  points: z.number().int().positive().default(10),
  time_limit: z.number().int().positive().nullable(),
  hints: z.array(z.string()).default([]),
  order_num: z.number().int().positive(),
  created_at: z.string().datetime(),
  updated_at: z.string().datetime(),
});

/**
 * Validation schema for user_progress table
 */
export const DbUserProgressSchema = z.object({
  id: z.number().int().positive(),
  user_id: z.string().uuid(),
  lesson_id: z.number().int().positive(),
  status: ProgressStatusSchema,
  score: z.number().int().min(0).max(100).default(0),
  stars: z.number().int().min(0).max(3).default(0),
  attempts: z.number().int().min(0).default(0),
  started_at: z.string().datetime().nullable(),
  completed_at: z.string().datetime().nullable(),
  created_at: z.string().datetime(),
  updated_at: z.string().datetime(),
});

/**
 * Validation schema for exercise_attempts table
 */
export const DbExerciseAttemptSchema = z.object({
  id: z.number().int().positive(),
  user_id: z.string().uuid(),
  exercise_id: z.number().int().positive(),
  answer_given: z.unknown(),
  is_correct: z.boolean(),
  time_taken: z.number().int().min(0),
  hints_used: z.number().int().min(0).default(0),
  points_earned: z.number().int().min(0).default(0),
  created_at: z.string().datetime(),
});

/**
 * Validation schema for achievements table
 */
export const DbAchievementSchema = z.object({
  id: z.number().int().positive(),
  name: z.string().min(1).max(100),
  description: z.string().min(1).max(500),
  icon: z.string().min(1),
  criteria: z.unknown(), // Validated by AchievementCriteriaSchema
  points: z.number().int().min(0).default(0),
  is_active: z.boolean().default(true),
  created_at: z.string().datetime(),
  updated_at: z.string().datetime(),
});

/**
 * Validation schema for user_achievements table
 */
export const DbUserAchievementSchema = z.object({
  id: z.number().int().positive(),
  user_id: z.string().uuid(),
  achievement_id: z.number().int().positive(),
  unlocked_at: z.string().datetime(),
});

// ============================================================================
// INSERT/UPDATE SCHEMAS
// ============================================================================

/**
 * Schema for creating a new profile
 */
export const DbCreateProfileSchema = DbProfileSchema.omit({
  id: true,
  points: true,
  streak_days: true,
  last_active_at: true,
  created_at: true,
  updated_at: true,
}).extend({
  id: z.string().uuid(), // Required for profile creation (from auth.users)
});

/**
 * Schema for updating a profile
 */
export const DbUpdateProfileSchema = DbCreateProfileSchema.partial().omit({ id: true });

/**
 * Schema for creating a new lesson
 */
export const DbCreateLessonSchema = DbLessonSchema.omit({
  id: true,
  created_at: true,
  updated_at: true,
});

/**
 * Schema for updating a lesson
 */
export const DbUpdateLessonSchema = DbCreateLessonSchema.partial();

/**
 * Schema for creating a new exercise
 */
export const DbCreateExerciseSchema = DbExerciseSchema.omit({
  id: true,
  created_at: true,
  updated_at: true,
});

/**
 * Schema for updating an exercise
 */
export const DbUpdateExerciseSchema = DbCreateExerciseSchema.partial();

/**
 * Schema for creating/updating user progress
 */
export const DbUpsertUserProgressSchema = DbUserProgressSchema.omit({
  id: true,
  created_at: true,
  updated_at: true,
});

/**
 * Schema for creating an exercise attempt
 */
export const DbCreateExerciseAttemptSchema = DbExerciseAttemptSchema.omit({
  id: true,
  created_at: true,
});

/**
 * Schema for creating an achievement
 */
export const DbCreateAchievementSchema = DbAchievementSchema.omit({
  id: true,
  created_at: true,
  updated_at: true,
});

/**
 * Schema for updating an achievement
 */
export const DbUpdateAchievementSchema = DbCreateAchievementSchema.partial();

/**
 * Schema for unlocking an achievement
 */
export const DbUnlockAchievementSchema = DbUserAchievementSchema.omit({
  id: true,
  unlocked_at: true,
});

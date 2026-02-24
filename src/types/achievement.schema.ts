/**
 * Zod Schemas for Achievement Types
 * 
 * Runtime validation schemas for achievements and achievement criteria
 * 
 * @module types/achievement.schema
 */

import { z } from 'zod';

// ============================================================================
// CRITERIA SCHEMAS
// ============================================================================

/**
 * Achievement criteria type schema
 */
export const AchievementCriteriaTypeSchema = z.enum([
  'lessons_completed',
  'perfect_lesson',
  'total_points',
  'streak_days',
  'grade_complete',
  'topic_mastery',
  'speed_demon',
  'persistent',
  'helper',
  'early_bird',
]);

/**
 * Base achievement criteria schema
 */
export const AchievementCriteriaSchema = z.object({
  type: AchievementCriteriaTypeSchema,
  value: z.number().int().positive(),
  params: z.record(z.unknown()).optional(),
});

/**
 * Lessons completed criteria schema
 */
export const LessonsCompletedCriteriaSchema = z.object({
  type: z.literal('lessons_completed'),
  value: z.number().int().positive(),
});

/**
 * Perfect lesson criteria schema
 */
export const PerfectLessonCriteriaSchema = z.object({
  type: z.literal('perfect_lesson'),
  value: z.number().int().positive(),
});

/**
 * Total points criteria schema
 */
export const TotalPointsCriteriaSchema = z.object({
  type: z.literal('total_points'),
  value: z.number().int().positive(),
});

/**
 * Streak days criteria schema
 */
export const StreakDaysCriteriaSchema = z.object({
  type: z.literal('streak_days'),
  value: z.number().int().positive(),
});

/**
 * Grade complete criteria schema
 */
export const GradeCompleteCriteriaSchema = z.object({
  type: z.literal('grade_complete'),
  value: z.literal(1),
  params: z.object({
    grade: z.number().int().min(1).max(5),
  }),
});

/**
 * Topic mastery criteria schema
 */
export const TopicMasteryCriteriaSchema = z.object({
  type: z.literal('topic_mastery'),
  value: z.literal(1),
  params: z.object({
    topic: z.string().min(1),
  }),
});

/**
 * Speed demon criteria schema
 */
export const SpeedDemonCriteriaSchema = z.object({
  type: z.literal('speed_demon'),
  value: z.number().int().positive(),
});

/**
 * Persistent criteria schema
 */
export const PersistentCriteriaSchema = z.object({
  type: z.literal('persistent'),
  value: z.number().int().positive(),
});

/**
 * Helper criteria schema
 */
export const HelperCriteriaSchema = z.object({
  type: z.literal('helper'),
  value: z.number().int().positive(),
  params: z.object({
    lessonsCount: z.number().int().positive(),
  }),
});

/**
 * Early bird criteria schema
 */
export const EarlyBirdCriteriaSchema = z.object({
  type: z.literal('early_bird'),
  value: z.number().int().positive(),
});

/**
 * Discriminated union of all criteria schemas
 */
export const TypedAchievementCriteriaSchema = z.discriminatedUnion('type', [
  LessonsCompletedCriteriaSchema,
  PerfectLessonCriteriaSchema,
  TotalPointsCriteriaSchema,
  StreakDaysCriteriaSchema,
  GradeCompleteCriteriaSchema,
  TopicMasteryCriteriaSchema,
  SpeedDemonCriteriaSchema,
  PersistentCriteriaSchema,
  HelperCriteriaSchema,
  EarlyBirdCriteriaSchema,
]);

// ============================================================================
// ACHIEVEMENT SCHEMAS
// ============================================================================

/**
 * Achievement validation schema (camelCase)
 */
export const AchievementSchema = z.object({
  id: z.number().int().positive(),
  name: z.string().min(1).max(100),
  description: z.string().min(1).max(500),
  icon: z.string().min(1),
  criteria: TypedAchievementCriteriaSchema,
  points: z.number().int().min(0),
  isActive: z.boolean(),
  createdAt: z.date(),
  updatedAt: z.date(),
});

/**
 * User achievement validation schema
 */
export const UserAchievementSchema = z.object({
  id: z.number().int().positive(),
  userId: z.string().uuid(),
  achievementId: z.number().int().positive(),
  unlockedAt: z.date(),
});

/**
 * Achievement with status schema
 */
export const AchievementWithStatusSchema = AchievementSchema.extend({
  isUnlocked: z.boolean(),
  unlockedAt: z.date().optional(),
  progress: z.number().int().min(0).max(100),
});

// ============================================================================
// ACHIEVEMENT PROGRESS SCHEMAS
// ============================================================================

/**
 * Achievement progress validation schema
 */
export const AchievementProgressSchema = z.object({
  achievementId: z.number().int().positive(),
  currentValue: z.number().int().min(0),
  requiredValue: z.number().int().positive(),
  progressPercentage: z.number().int().min(0).max(100),
  isUnlocked: z.boolean(),
});

/**
 * Achievement unlocked notification schema
 */
export const AchievementUnlockedSchema = z.object({
  achievement: AchievementSchema,
  unlockedAt: z.date(),
  pointsEarned: z.number().int().min(0),
});

// ============================================================================
// ACHIEVEMENT CATEGORIES
// ============================================================================

/**
 * Achievement category schema
 */
export const AchievementCategorySchema = z.enum([
  'getting_started',
  'mastery',
  'dedication',
  'speed',
  'perseverance',
  'special',
]);

/**
 * Achievements by category schema
 */
export const AchievementsByCategorySchema = z.object({
  category: AchievementCategorySchema,
  displayName: z.string(),
  icon: z.string(),
  achievements: z.array(AchievementWithStatusSchema),
  totalAchievements: z.number().int().min(0),
  unlockedAchievements: z.number().int().min(0),
});

// ============================================================================
// CREATE/UPDATE SCHEMAS
// ============================================================================

/**
 * Create achievement schema
 */
export const CreateAchievementSchema = z.object({
  name: z.string().min(1).max(100),
  description: z.string().min(1).max(500),
  icon: z.string().min(1),
  criteria: TypedAchievementCriteriaSchema,
  points: z.number().int().min(0).default(0),
  isActive: z.boolean().default(true),
});

/**
 * Update achievement schema
 */
export const UpdateAchievementSchema = CreateAchievementSchema.partial();

/**
 * Unlock achievement schema (API request)
 */
export const UnlockAchievementSchema = z.object({
  userId: z.string().uuid(),
  achievementId: z.number().int().positive(),
});

/**
 * Check achievement unlock schema (API request)
 */
export const CheckAchievementUnlockSchema = z.object({
  userId: z.string().uuid(),
  achievementId: z.number().int().positive(),
});

// ============================================================================
// QUERY SCHEMAS
// ============================================================================

/**
 * Get achievements query schema
 */
export const GetAchievementsQuerySchema = z.object({
  isActive: z.boolean().optional(),
  category: AchievementCategorySchema.optional(),
  includeProgress: z.boolean().default(false),
  userId: z.string().uuid().optional(),
});

/**
 * Get user achievements query schema
 */
export const GetUserAchievementsQuerySchema = z.object({
  userId: z.string().uuid(),
  unlockedOnly: z.boolean().default(false),
});

// ============================================================================
// VALIDATION HELPERS
// ============================================================================

/**
 * Validate achievement criteria based on type
 */
export function validateAchievementCriteria(criteria: unknown) {
  return TypedAchievementCriteriaSchema.parse(criteria);
}

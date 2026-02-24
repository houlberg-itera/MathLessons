/**
 * Zod Schemas for API Types
 * 
 * Runtime validation schemas for API requests and responses
 * Use these in API route handlers for input validation
 * 
 * @module types/api.schema
 */

import { z } from 'zod';
import { GradeSchema } from './database.schema';
import { ExerciseResultSchema } from './lesson.schema';

// ============================================================================
// PAGINATION SCHEMAS
// ============================================================================

/**
 * Pagination parameters schema
 */
export const PaginationParamsSchema = z.object({
  page: z.number().int().positive().default(1),
  pageSize: z.number().int().min(1).max(100).default(20),
  sortBy: z.string().optional(),
  sortOrder: z.enum(['asc', 'desc']).default('asc'),
});

/**
 * Pagination metadata schema
 */
export const PaginationMetadataSchema = z.object({
  page: z.number().int().positive(),
  pageSize: z.number().int().positive(),
  totalPages: z.number().int().min(0),
  totalCount: z.number().int().min(0),
  hasNext: z.boolean(),
  hasPrevious: z.boolean(),
});

// ============================================================================
// AUTHENTICATION SCHEMAS
// ============================================================================

/**
 * Sign up request schema
 */
export const SignUpRequestSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(8, 'Password must be at least 8 characters').max(100),
  username: z.string().min(3).max(50).regex(/^[a-zA-Z0-9_]+$/),
  displayName: z.string().min(1).max(100),
  gradeLevel: GradeSchema,
}).refine(
  (data) => /[a-zA-Z]/.test(data.password) && /[0-9]/.test(data.password),
  {
    message: 'Password must contain at least one letter and one number',
    path: ['password'],
  }
);

/**
 * Login request schema
 */
export const LoginRequestSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(1, 'Password is required'),
});

/**
 * Refresh token request schema
 */
export const RefreshTokenRequestSchema = z.object({
  refreshToken: z.string().min(1),
});

// ============================================================================
// USER/PROFILE SCHEMAS
// ============================================================================

/**
 * Get profile request schema
 */
export const GetProfileRequestSchema = z.object({
  includeStats: z.boolean().default(false).optional(),
});

/**
 * Update profile request schema
 */
export const UpdateProfileRequestSchema = z.object({
  displayName: z.string().min(1).max(100).optional(),
  username: z.string().min(3).max(50).regex(/^[a-zA-Z0-9_]+$/).optional(),
  avatarUrl: z.string().url().nullable().optional(),
  gradeLevel: GradeSchema.optional(),
}).refine(
  (data) => Object.keys(data).length > 0,
  { message: 'At least one field must be provided for update' }
);

/**
 * Get user statistics request schema
 */
export const GetUserStatsRequestSchema = z.object({
  userId: z.string().uuid(),
  periodStart: z.string().datetime().optional(),
  periodEnd: z.string().datetime().optional(),
});

// ============================================================================
// LESSON SCHEMAS
// ============================================================================

/**
 * Get lessons request schema
 */
export const GetLessonsRequestSchema = PaginationParamsSchema.extend({
  gradeLevel: GradeSchema.optional(),
  topic: z.string().optional(),
  difficulty: z.enum(['easy', 'medium', 'hard']).optional(),
  isActive: z.boolean().optional(),
  includeProgress: z.boolean().default(false).optional(),
});

/**
 * Get lesson request schema
 */
export const GetLessonRequestSchema = z.object({
  lessonId: z.number().int().positive(),
  includeExercises: z.boolean().default(false).optional(),
  includeProgress: z.boolean().default(false).optional(),
});

/**
 * Start lesson request schema
 */
export const StartLessonRequestSchema = z.object({
  lessonId: z.number().int().positive(),
});

/**
 * Complete lesson request schema
 */
export const CompleteLessonRequestSchema = z.object({
  lessonId: z.number().int().positive(),
  sessionId: z.string().uuid(),
  score: z.number().int().min(0).max(100),
  stars: z.number().int().min(0).max(3),
  pointsEarned: z.number().int().min(0),
  timeTaken: z.number().int().min(0),
  exerciseResults: z.array(ExerciseResultSchema),
});

/**
 * Get lesson progress request schema
 */
export const GetLessonProgressRequestSchema = z.object({
  lessonId: z.number().int().positive(),
});

// ============================================================================
// EXERCISE SCHEMAS
// ============================================================================

/**
 * Submit exercise request schema
 */
export const SubmitExerciseRequestSchema = z.object({
  exerciseId: z.number().int().positive(),
  answerGiven: z.unknown(),
  timeTaken: z.number().int().min(0),
  hintsUsed: z.number().int().min(0),
  sessionId: z.string().uuid(),
});

/**
 * Get exercise hint request schema
 */
export const GetExerciseHintRequestSchema = z.object({
  exerciseId: z.number().int().positive(),
  hintIndex: z.number().int().min(0),
});

// ============================================================================
// ACHIEVEMENT SCHEMAS
// ============================================================================

/**
 * Get achievements request schema
 */
export const GetAchievementsRequestSchema = z.object({
  isActive: z.boolean().optional(),
  category: z.enum(['getting_started', 'mastery', 'dedication', 'speed', 'perseverance', 'special']).optional(),
  includeProgress: z.boolean().default(false).optional(),
});

/**
 * Get user achievements request schema
 */
export const GetUserAchievementsRequestSchema = z.object({
  unlockedOnly: z.boolean().default(false).optional(),
});

/**
 * Check achievement unlock request schema
 */
export const CheckAchievementUnlockRequestSchema = z.object({
  userId: z.string().uuid(),
  achievementId: z.number().int().positive(),
});

// ============================================================================
// ANALYTICS SCHEMAS
// ============================================================================

/**
 * Get dashboard request schema
 */
export const GetDashboardRequestSchema = z.object({
  gradeLevel: GradeSchema,
});

/**
 * Get leaderboard request schema
 */
export const GetLeaderboardRequestSchema = PaginationParamsSchema.extend({
  gradeLevel: GradeSchema.optional(),
  period: z.enum(['all_time', 'monthly', 'weekly']).default('all_time').optional(),
});

// ============================================================================
// RESPONSE SCHEMAS
// ============================================================================

/**
 * Generic API response schema
 */
export function createApiResponseSchema<T extends z.ZodType>(dataSchema: T) {
  return z.object({
    success: z.boolean(),
    data: dataSchema.optional(),
    message: z.string().optional(),
    error: z.object({
      code: z.string(),
      message: z.string(),
      details: z.record(z.unknown()).optional(),
      fieldErrors: z.record(z.array(z.string())).optional(),
    }).optional(),
  });
}

/**
 * Generic paginated response schema
 */
export function createPaginatedResponseSchema<T extends z.ZodType>(itemSchema: T) {
  return z.object({
    data: z.array(itemSchema),
    pagination: PaginationMetadataSchema,
  });
}

// ============================================================================
// VALIDATION HELPERS
// ============================================================================

/**
 * Validate API request body
 */
export async function validateRequest<T>(
  schema: z.ZodSchema<T>,
  data: unknown
): Promise<{ success: true; data: T } | { success: false; errors: z.ZodError }> {
  try {
    const validated = await schema.parseAsync(data);
    return { success: true, data: validated };
  } catch (error) {
    if (error instanceof z.ZodError) {
      return { success: false, errors: error };
    }
    throw error;
  }
}

/**
 * Convert Zod errors to field errors format
 */
export function zodErrorsToFieldErrors(zodError: z.ZodError): Record<string, string[]> {
  const fieldErrors: Record<string, string[]> = {};
  
  zodError.errors.forEach((error) => {
    const path = error.path.join('.');
    if (!fieldErrors[path]) {
      fieldErrors[path] = [];
    }
    fieldErrors[path].push(error.message);
  });
  
  return fieldErrors;
}

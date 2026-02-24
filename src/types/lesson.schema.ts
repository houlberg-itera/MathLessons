/**
 * Zod Schemas for Lesson Types
 * 
 * Runtime validation schemas for lessons and lesson progress
 * 
 * @module types/lesson.schema
 */

import { z } from 'zod';
import { GradeSchema, LessonDifficultySchema, ProgressStatusSchema } from './database.schema';

// ============================================================================
// LESSON SCHEMAS
// ============================================================================

/**
 * Lesson validation schema (camelCase)
 */
export const LessonSchema = z.object({
  id: z.number().int().positive(),
  gradeLevel: GradeSchema,
  topic: z.string().min(1).max(100),
  title: z.string().min(1).max(200),
  description: z.string().max(1000).nullable(),
  difficulty: LessonDifficultySchema,
  orderNum: z.number().int().positive(),
  isActive: z.boolean(),
  thumbnailUrl: z.string().url().nullable(),
  estimatedMinutes: z.number().int().positive(),
  createdAt: z.date(),
  updatedAt: z.date(),
});

/**
 * Lesson progress validation schema (camelCase)
 */
export const LessonProgressSchema = z.object({
  id: z.number().int().positive(),
  userId: z.string().uuid(),
  lessonId: z.number().int().positive(),
  status: ProgressStatusSchema,
  score: z.number().int().min(0).max(100),
  stars: z.number().int().min(0).max(3),
  attempts: z.number().int().min(0),
  startedAt: z.date().nullable(),
  completedAt: z.date().nullable(),
  createdAt: z.date(),
  updatedAt: z.date(),
});

// ============================================================================
// LESSON SUMMARY SCHEMAS
// ============================================================================

/**
 * Lesson summary validation schema
 */
export const LessonSummarySchema = z.object({
  id: z.number().int().positive(),
  title: z.string(),
  topic: z.string(),
  difficulty: LessonDifficultySchema,
  thumbnailUrl: z.string().url().nullable(),
  estimatedMinutes: z.number().int().positive(),
  exerciseCount: z.number().int().min(0),
  totalPoints: z.number().int().min(0),
  bestScore: z.number().int().min(0).max(100).optional(),
  stars: z.number().int().min(0).max(3).optional(),
  status: ProgressStatusSchema.optional(),
});

/**
 * Lesson statistics schema
 */
export const LessonStatsSchema = z.object({
  lessonId: z.number().int().positive(),
  studentsStarted: z.number().int().min(0),
  studentsCompleted: z.number().int().min(0),
  completionRate: z.number().min(0).max(100),
  averageScore: z.number().min(0).max(100),
  averageTimeTaken: z.number().min(0),
  averageAttempts: z.number().min(0),
});

// ============================================================================
// LESSON SESSION SCHEMAS
// ============================================================================

/**
 * Exercise result validation schema
 */
export const ExerciseResultSchema = z.object({
  exerciseId: z.number().int().positive(),
  isCorrect: z.boolean(),
  pointsEarned: z.number().int().min(0),
  timeTaken: z.number().int().min(0),
  hintsUsed: z.number().int().min(0),
  answerGiven: z.unknown(),
});

/**
 * Lesson session validation schema
 */
export const LessonSessionSchema = z.object({
  sessionId: z.string().uuid(),
  userId: z.string().uuid(),
  lesson: z.any(), // FullLesson type
  currentExerciseIndex: z.number().int().min(0),
  exerciseResults: z.array(ExerciseResultSchema),
  startedAt: z.date(),
  timeElapsed: z.number().int().min(0),
  status: z.enum(['active', 'paused', 'completed', 'abandoned']),
});

/**
 * Lesson session result validation schema
 */
export const LessonSessionResultSchema = z.object({
  lessonId: z.number().int().positive(),
  userId: z.string().uuid(),
  score: z.number().int().min(0).max(100),
  stars: z.number().int().min(0).max(3),
  pointsEarned: z.number().int().min(0),
  timeTaken: z.number().int().min(0),
  exerciseResults: z.array(ExerciseResultSchema),
  completedAt: z.date(),
  isNewBest: z.boolean(),
});

// ============================================================================
// CREATE/UPDATE SCHEMAS
// ============================================================================

/**
 * Create lesson schema
 */
export const CreateLessonSchema = z.object({
  gradeLevel: GradeSchema,
  topic: z.string().min(1).max(100),
  title: z.string().min(1).max(200),
  description: z.string().max(1000).nullable().optional(),
  difficulty: LessonDifficultySchema,
  orderNum: z.number().int().positive(),
  isActive: z.boolean().default(true),
  thumbnailUrl: z.string().url().nullable().optional(),
  estimatedMinutes: z.number().int().positive().default(10),
});

/**
 * Update lesson schema
 */
export const UpdateLessonSchema = CreateLessonSchema.partial();

/**
 * Start lesson schema (API request)
 */
export const StartLessonSchema = z.object({
  lessonId: z.number().int().positive(),
  userId: z.string().uuid(),
});

/**
 * Complete lesson schema (API request)
 */
export const CompleteLessonSchema = z.object({
  lessonId: z.number().int().positive(),
  userId: z.string().uuid(),
  score: z.number().int().min(0).max(100),
  stars: z.number().int().min(0).max(3),
  pointsEarned: z.number().int().min(0),
  timeTaken: z.number().int().min(0),
  exerciseResults: z.array(ExerciseResultSchema),
});

/**
 * Update progress schema (API request)
 */
export const UpdateProgressSchema = z.object({
  lessonId: z.number().int().positive(),
  userId: z.string().uuid(),
  status: ProgressStatusSchema.optional(),
  score: z.number().int().min(0).max(100).optional(),
  stars: z.number().int().min(0).max(3).optional(),
}).refine(
  (data) => Object.keys(data).length > 2, // More than just lessonId and userId
  { message: 'At least one field to update must be provided' }
);

// ============================================================================
// QUERY SCHEMAS
// ============================================================================

/**
 * Get lessons query schema
 */
export const GetLessonsQuerySchema = z.object({
  gradeLevel: GradeSchema.optional(),
  topic: z.string().optional(),
  difficulty: LessonDifficultySchema.optional(),
  isActive: z.boolean().optional(),
  includeProgress: z.boolean().default(false),
  userId: z.string().uuid().optional(),
});

/**
 * Get lesson by id schema
 */
export const GetLessonByIdSchema = z.object({
  lessonId: z.number().int().positive(),
  includeExercises: z.boolean().default(false),
  includeProgress: z.boolean().default(false),
  userId: z.string().uuid().optional(),
});

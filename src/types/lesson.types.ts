/**
 * Lesson Types for MathLessons
 * 
 * Type definitions for lessons, lesson progress, and lesson-related data
 * 
 * @module types/lesson
 */

import { DbLesson, DbUserProgress, DbExercise, Grade, LessonDifficulty, ProgressStatus } from './database.types';
import { ExerciseWithQuestion } from './exercise.types';

// ============================================================================
// LESSON TYPES (camelCase for app usage)
// ============================================================================

/**
 * Lesson for application use (camelCase properties)
 * Converted from database snake_case format
 * 
 * @example
 * const lesson: Lesson = {
 *   id: 1,
 *   gradeLevel: 1,
 *   topic: 'Addition',
 *   title: 'Læg tal sammen til 10',
 *   description: 'Lær at lægge små tal sammen',
 *   difficulty: 'easy',
 *   orderNum: 1,
 *   isActive: true,
 *   thumbnailUrl: '/images/lessons/addition-1.png',
 *   estimatedMinutes: 15,
 *   createdAt: new Date('2026-01-01'),
 *   updatedAt: new Date('2026-01-01')
 * }
 */
export interface Lesson {
  /** Lesson ID */
  id: number;
  /** Grade level */
  gradeLevel: Grade;
  /** Math topic */
  topic: string;
  /** Lesson title in Danish */
  title: string;
  /** Optional description */
  description: string | null;
  /** Difficulty level */
  difficulty: LessonDifficulty;
  /** Order within grade */
  orderNum: number;
  /** Whether lesson is available */
  isActive: boolean;
  /** Thumbnail image URL */
  thumbnailUrl: string | null;
  /** Estimated completion time */
  estimatedMinutes: number;
  /** Creation timestamp */
  createdAt: Date;
  /** Last update timestamp */
  updatedAt: Date;
}

/**
 * User progress for a lesson (camelCase)
 */
export interface LessonProgress {
  /** Progress ID */
  id: number;
  /** User ID */
  userId: string;
  /** Lesson ID */
  lessonId: number;
  /** Progress status */
  status: ProgressStatus;
  /** Score percentage (0-100) */
  score: number;
  /** Stars earned (0-3) */
  stars: number;
  /** Number of attempts */
  attempts: number;
  /** When started */
  startedAt: Date | null;
  /** When completed */
  completedAt: Date | null;
  /** Creation timestamp */
  createdAt: Date;
  /** Last update timestamp */
  updatedAt: Date;
}

// ============================================================================
// EXTENDED LESSON TYPES
// ============================================================================

/**
 * Lesson with user progress information
 * Used in dashboard and lesson lists
 */
export interface LessonWithProgress extends Lesson {
  /** User's progress on this lesson */
  progress?: LessonProgress;
  /** Number of exercises in lesson */
  exerciseCount?: number;
  /** Whether lesson is locked (requires previous lessons) */
  isLocked?: boolean;
}

/**
 * Lesson with full exercise details
 * Used when displaying lesson content
 */
export interface LessonWithExercises extends Lesson {
  /** Array of exercises in order */
  exercises: ExerciseWithQuestion[];
  /** Total points available in lesson */
  totalPoints: number;
}

/**
 * Lesson with progress and exercises
 * Complete lesson data for lesson player
 */
export interface FullLesson extends LessonWithProgress {
  /** Array of exercises */
  exercises: ExerciseWithQuestion[];
  /** Total points available */
  totalPoints: number;
}

// ============================================================================
// LESSON SUMMARY TYPES
// ============================================================================

/**
 * Summary of a lesson (for cards/lists)
 */
export interface LessonSummary {
  /** Lesson ID */
  id: number;
  /** Lesson title */
  title: string;
  /** Topic name */
  topic: string;
  /** Difficulty level */
  difficulty: LessonDifficulty;
  /** Thumbnail URL */
  thumbnailUrl: string | null;
  /** Estimated time */
  estimatedMinutes: number;
  /** Number of exercises */
  exerciseCount: number;
  /** Total points available */
  totalPoints: number;
  /** User's best score */
  bestScore?: number;
  /** User's stars */
  stars?: number;
  /** Completion status */
  status?: ProgressStatus;
}

/**
 * Lesson statistics
 */
export interface LessonStats {
  /** Lesson ID */
  lessonId: number;
  /** Total students who started */
  studentsStarted: number;
  /** Total students who completed */
  studentsCompleted: number;
  /** Completion rate percentage */
  completionRate: number;
  /** Average score */
  averageScore: number;
  /** Average time taken (seconds) */
  averageTimeTaken: number;
  /** Average attempts needed */
  averageAttempts: number;
}

// ============================================================================
// LESSON ORGANIZATION TYPES
// ============================================================================

/**
 * Lessons grouped by topic
 */
export interface LessonsByTopic {
  /** Topic name */
  topic: string;
  /** Topic description */
  description?: string;
  /** Lessons in this topic */
  lessons: LessonWithProgress[];
  /** Total lessons in topic */
  totalLessons: number;
  /** Completed lessons in topic */
  completedLessons: number;
}

/**
 * Lessons grouped by difficulty
 */
export interface LessonsByDifficulty {
  /** Difficulty level */
  difficulty: LessonDifficulty;
  /** Lessons at this difficulty */
  lessons: LessonWithProgress[];
  /** Total lessons */
  totalLessons: number;
  /** Completed lessons */
  completedLessons: number;
}

/**
 * Complete grade curriculum
 */
export interface GradeCurriculum {
  /** Grade level */
  grade: Grade;
  /** Lessons grouped by topic */
  topics: LessonsByTopic[];
  /** Total lessons in grade */
  totalLessons: number;
  /** Completed lessons */
  completedLessons: number;
  /** Completion percentage */
  completionPercentage: number;
}

// ============================================================================
// LESSON SESSION TYPES
// ============================================================================

/**
 * Active lesson session
 * Tracks student's current session through a lesson
 */
export interface LessonSession {
  /** Session ID */
  sessionId: string;
  /** User ID */
  userId: string;
  /** Lesson being attempted */
  lesson: FullLesson;
  /** Current exercise index */
  currentExerciseIndex: number;
  /** Exercise results so far */
  exerciseResults: ExerciseResult[];
  /** Session start time */
  startedAt: Date;
  /** Total time elapsed (seconds) */
  timeElapsed: number;
  /** Session status */
  status: 'active' | 'paused' | 'completed' | 'abandoned';
}

/**
 * Result of a single exercise within a lesson session
 */
export interface ExerciseResult {
  /** Exercise ID */
  exerciseId: number;
  /** Whether answer was correct */
  isCorrect: boolean;
  /** Points earned */
  pointsEarned: number;
  /** Time taken (seconds) */
  timeTaken: number;
  /** Hints used */
  hintsUsed: number;
  /** Answer given */
  answerGiven: unknown;
}

/**
 * Completed lesson session result
 */
export interface LessonSessionResult {
  /** Lesson ID */
  lessonId: number;
  /** User ID */
  userId: string;
  /** Total score percentage (0-100) */
  score: number;
  /** Stars earned (0-3) */
  stars: number;
  /** Total points earned */
  pointsEarned: number;
  /** Total time taken (seconds) */
  timeTaken: number;
  /** Exercise results */
  exerciseResults: ExerciseResult[];
  /** Completion timestamp */
  completedAt: Date;
  /** Whether this is a new personal best */
  isNewBest: boolean;
}

// ============================================================================
// UTILITY FUNCTIONS
// ============================================================================

/**
 * Convert database lesson to app lesson (snake_case → camelCase)
 */
export function dbLessonToLesson(dbLesson: DbLesson): Lesson {
  return {
    id: dbLesson.id,
    gradeLevel: dbLesson.grade_level,
    topic: dbLesson.topic,
    title: dbLesson.title,
    description: dbLesson.description,
    difficulty: dbLesson.difficulty,
    orderNum: dbLesson.order_num,
    isActive: dbLesson.is_active,
    thumbnailUrl: dbLesson.thumbnail_url,
    estimatedMinutes: dbLesson.estimated_minutes,
    createdAt: new Date(dbLesson.created_at),
    updatedAt: new Date(dbLesson.updated_at),
  };
}

/**
 * Convert database progress to app progress (snake_case → camelCase)
 */
export function dbProgressToLessonProgress(dbProgress: DbUserProgress): LessonProgress {
  return {
    id: dbProgress.id,
    userId: dbProgress.user_id,
    lessonId: dbProgress.lesson_id,
    status: dbProgress.status,
    score: dbProgress.score,
    stars: dbProgress.stars,
    attempts: dbProgress.attempts,
    startedAt: dbProgress.started_at ? new Date(dbProgress.started_at) : null,
    completedAt: dbProgress.completed_at ? new Date(dbProgress.completed_at) : null,
    createdAt: new Date(dbProgress.created_at),
    updatedAt: new Date(dbProgress.updated_at),
  };
}

/**
 * Calculate stars based on score
 * 0-59: 0 stars
 * 60-79: 1 star
 * 80-94: 2 stars
 * 95-100: 3 stars
 */
export function calculateStars(score: number): number {
  if (score < 60) return 0;
  if (score < 80) return 1;
  if (score < 95) return 2;
  return 3;
}

/**
 * Calculate lesson score from exercise results
 */
export function calculateLessonScore(results: ExerciseResult[], totalPoints: number): number {
  if (totalPoints === 0) return 0;
  const earnedPoints = results.reduce((sum, result) => sum + result.pointsEarned, 0);
  return Math.round((earnedPoints / totalPoints) * 100);
}

/**
 * Determine if a lesson is locked based on progress
 */
export function isLessonLocked(
  lesson: Lesson,
  allProgress: LessonProgress[],
  allLessons: Lesson[]
): boolean {
  // First lesson in grade is never locked
  if (lesson.orderNum === 1) return false;

  // Find previous lesson in same grade
  const previousLesson = allLessons.find(
    l => l.gradeLevel === lesson.gradeLevel && l.orderNum === lesson.orderNum - 1
  );

  if (!previousLesson) return false;

  // Check if previous lesson is completed
  const previousProgress = allProgress.find(p => p.lessonId === previousLesson.id);
  return !previousProgress || previousProgress.status !== 'completed';
}

/**
 * Group lessons by topic
 */
export function groupLessonsByTopic(lessons: LessonWithProgress[]): LessonsByTopic[] {
  const topicMap = new Map<string, LessonWithProgress[]>();

  lessons.forEach(lesson => {
    const existing = topicMap.get(lesson.topic) || [];
    topicMap.set(lesson.topic, [...existing, lesson]);
  });

  return Array.from(topicMap.entries()).map(([topic, topicLessons]) => ({
    topic,
    lessons: topicLessons.sort((a, b) => a.orderNum - b.orderNum),
    totalLessons: topicLessons.length,
    completedLessons: topicLessons.filter(l => l.progress?.status === 'completed').length,
  }));
}

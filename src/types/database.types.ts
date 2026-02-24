/**
 * Database Types for MathLessons
 * 
 * Core database table types matching supabase_schema.sql
 * Uses snake_case to match PostgreSQL conventions
 * 
 * @module types/database
 */

// ============================================================================
// ENUMS AND CONSTANTS
// ============================================================================

/**
 * Grade levels supported in the application (1-5)
 */
export type Grade = 1 | 2 | 3 | 4 | 5;

/**
 * Lesson difficulty levels
 */
export type LessonDifficulty = 'easy' | 'medium' | 'hard';

/**
 * Student progress status for lessons
 */
export type ProgressStatus = 'not_started' | 'in_progress' | 'completed';

/**
 * Exercise type identifiers
 */
export type ExerciseType = 'multiple_choice' | 'fill_blank' | 'drag_drop' | 'number_input' | 'visual';

// ============================================================================
// DATABASE TABLE TYPES
// ============================================================================

/**
 * Database table: profiles
 * Extended user profiles linked to Supabase auth.users
 * 
 * @example
 * const profile: DbProfile = {
 *   id: '123e4567-e89b-12d3-a456-426614174000',
 *   username: 'emma2019',
 *   display_name: 'Emma',
 *   avatar_url: 'https://...',
 *   grade_level: 3,
 *   points: 250,
 *   streak_days: 7,
 *   last_active_at: '2026-02-20T10:30:00Z',
 *   created_at: '2026-01-15T08:00:00Z',
 *   updated_at: '2026-02-20T10:30:00Z'
 * }
 */
export interface DbProfile {
  /** UUID from auth.users - Primary Key */
  id: string;
  /** Unique username (3-50 characters) */
  username: string;
  /** Display name shown in UI */
  display_name: string;
  /** Optional avatar image URL */
  avatar_url: string | null;
  /** Student grade level (1-5) */
  grade_level: Grade;
  /** Total accumulated points */
  points: number;
  /** Consecutive days of practice */
  streak_days: number;
  /** Last activity timestamp */
  last_active_at: string;
  /** Record creation timestamp */
  created_at: string;
  /** Last update timestamp */
  updated_at: string;
}

/**
 * Database table: lessons
 * Mathematics lessons organized by grade, topic, and difficulty
 * 
 * @example
 * const lesson: DbLesson = {
 *   id: 1,
 *   grade_level: 1,
 *   topic: 'Addition',
 *   title: 'Læg tal sammen til 10',
 *   description: 'Lær at lægge små tal sammen',
 *   difficulty: 'easy',
 *   order_num: 1,
 *   is_active: true,
 *   thumbnail_url: '/images/lessons/addition-1.png',
 *   estimated_minutes: 15,
 *   created_at: '2026-01-01T00:00:00Z',
 *   updated_at: '2026-01-01T00:00:00Z'
 * }
 */
export interface DbLesson {
  /** Auto-incrementing primary key */
  id: number;
  /** Grade level (1-5) */
  grade_level: Grade;
  /** Math topic (e.g., 'Addition', 'Fractions') */
  topic: string;
  /** Lesson title in Danish */
  title: string;
  /** Optional lesson description */
  description: string | null;
  /** Difficulty level */
  difficulty: LessonDifficulty;
  /** Sequential order within grade level */
  order_num: number;
  /** Whether lesson is available to students */
  is_active: boolean;
  /** Optional thumbnail image URL */
  thumbnail_url: string | null;
  /** Estimated completion time in minutes */
  estimated_minutes: number;
  /** Record creation timestamp */
  created_at: string;
  /** Last update timestamp */
  updated_at: string;
}

/**
 * Database table: exercises
 * Individual exercises within lessons with JSONB question data
 * 
 * The question_data and correct_answer fields contain type-specific JSON
 * that varies based on the exercise type.
 * 
 * @example
 * const exercise: DbExercise = {
 *   id: 1,
 *   lesson_id: 1,
 *   type: 'multiple_choice',
 *   question_data: {
 *     question: 'Hvad er 2 + 3?',
 *     options: ['3', '4', '5', '6'],
 *     correctIndex: 2
 *   },
 *   correct_answer: { index: 2, value: '5' },
 *   points: 10,
 *   time_limit: 60,
 *   hints: ['Tæl på fingrene', 'Start med 2 og tilføj 3'],
 *   order_num: 1,
 *   created_at: '2026-01-01T00:00:00Z',
 *   updated_at: '2026-01-01T00:00:00Z'
 * }
 */
export interface DbExercise {
  /** Auto-incrementing primary key */
  id: number;
  /** Foreign key to lessons table */
  lesson_id: number;
  /** Exercise type identifier */
  type: ExerciseType;
  /** JSONB containing question text, options, images, etc. */
  question_data: unknown;
  /** JSONB containing correct answer(s) for validation */
  correct_answer: unknown;
  /** Points awarded for correct answer */
  points: number;
  /** Optional time limit in seconds */
  time_limit: number | null;
  /** Array of hint strings to help students */
  hints: string[];
  /** Sequential order within lesson */
  order_num: number;
  /** Record creation timestamp */
  created_at: string;
  /** Last update timestamp */
  updated_at: string;
}

/**
 * Database table: user_progress
 * Track student progress through lessons
 * 
 * @example
 * const progress: DbUserProgress = {
 *   id: 1,
 *   user_id: '123e4567-e89b-12d3-a456-426614174000',
 *   lesson_id: 1,
 *   status: 'completed',
 *   score: 85,
 *   stars: 2,
 *   attempts: 2,
 *   started_at: '2026-02-15T14:00:00Z',
 *   completed_at: '2026-02-15T14:20:00Z',
 *   created_at: '2026-02-15T14:00:00Z',
 *   updated_at: '2026-02-15T14:20:00Z'
 * }
 */
export interface DbUserProgress {
  /** Auto-incrementing primary key */
  id: number;
  /** Foreign key to profiles table */
  user_id: string;
  /** Foreign key to lessons table */
  lesson_id: number;
  /** Current status of lesson */
  status: ProgressStatus;
  /** Percentage score (0-100) */
  score: number;
  /** Star rating (0-3) based on performance */
  stars: number;
  /** Number of times lesson was attempted */
  attempts: number;
  /** When student started the lesson */
  started_at: string | null;
  /** When student completed the lesson */
  completed_at: string | null;
  /** Record creation timestamp */
  created_at: string;
  /** Last update timestamp */
  updated_at: string;
}

/**
 * Database table: exercise_attempts
 * Detailed tracking of individual exercise attempts
 * 
 * @example
 * const attempt: DbExerciseAttempt = {
 *   id: 1,
 *   user_id: '123e4567-e89b-12d3-a456-426614174000',
 *   exercise_id: 1,
 *   answer_given: { value: '5' },
 *   is_correct: true,
 *   time_taken: 12,
 *   hints_used: 0,
 *   points_earned: 10,
 *   created_at: '2026-02-15T14:05:00Z'
 * }
 */
export interface DbExerciseAttempt {
  /** Auto-incrementing primary key */
  id: number;
  /** Foreign key to profiles table */
  user_id: string;
  /** Foreign key to exercises table */
  exercise_id: number;
  /** JSONB containing student's answer */
  answer_given: unknown;
  /** Whether the answer was correct */
  is_correct: boolean;
  /** Time taken in seconds */
  time_taken: number;
  /** Number of hints viewed */
  hints_used: number;
  /** Points earned for this attempt */
  points_earned: number;
  /** When attempt was made */
  created_at: string;
}

/**
 * Database table: achievements
 * Achievement definitions and unlock criteria
 * 
 * @example
 * const achievement: DbAchievement = {
 *   id: 1,
 *   name: 'First Steps',
 *   description: 'Complete your first lesson',
 *   icon: '🎯',
 *   criteria: { type: 'lessons_completed', value: 1 },
 *   points: 10,
 *   is_active: true,
 *   created_at: '2026-01-01T00:00:00Z',
 *   updated_at: '2026-01-01T00:00:00Z'
 * }
 */
export interface DbAchievement {
  /** Auto-incrementing primary key */
  id: number;
  /** Unique achievement name */
  name: string;
  /** Description shown to users */
  description: string;
  /** Icon emoji or URL */
  icon: string;
  /** JSONB containing unlock logic */
  criteria: unknown;
  /** Points awarded when unlocked */
  points: number;
  /** Whether achievement is available */
  is_active: boolean;
  /** Record creation timestamp */
  created_at: string;
  /** Last update timestamp */
  updated_at: string;
}

/**
 * Database table: user_achievements
 * Track which achievements users have unlocked
 * 
 * @example
 * const userAchievement: DbUserAchievement = {
 *   id: 1,
 *   user_id: '123e4567-e89b-12d3-a456-426614174000',
 *   achievement_id: 1,
 *   unlocked_at: '2026-02-15T14:25:00Z'
 * }
 */
export interface DbUserAchievement {
  /** Auto-incrementing primary key */
  id: number;
  /** Foreign key to profiles table */
  user_id: string;
  /** Foreign key to achievements table */
  achievement_id: number;
  /** When achievement was unlocked */
  unlocked_at: string;
}

// ============================================================================
// UTILITY TYPES FOR DATABASE OPERATIONS
// ============================================================================

/**
 * Helper type for creating new records (omits auto-generated fields)
 */
export type DbInsert<T> = Omit<T, 'id' | 'created_at' | 'updated_at'>;

/**
 * Helper type for updating records (makes all fields except id optional)
 */
export type DbUpdate<T> = Partial<Omit<T, 'id' | 'created_at' | 'updated_at'>>;

/**
 * Helper type for records with timestamps
 */
export type WithTimestamps = {
  created_at: string;
  updated_at: string;
};

/**
 * Type guard to check if a value is a valid Grade
 */
export function isGrade(value: unknown): value is Grade {
  return typeof value === 'number' && value >= 1 && value <= 5 && Number.isInteger(value);
}

/**
 * Type guard to check if a value is a valid LessonDifficulty
 */
export function isLessonDifficulty(value: unknown): value is LessonDifficulty {
  return value === 'easy' || value === 'medium' || value === 'hard';
}

/**
 * Type guard to check if a value is a valid ProgressStatus
 */
export function isProgressStatus(value: unknown): value is ProgressStatus {
  return value === 'not_started' || value === 'in_progress' || value === 'completed';
}

/**
 * Type guard to check if a value is a valid ExerciseType
 */
export function isExerciseType(value: unknown): value is ExerciseType {
  return (
    value === 'multiple_choice' ||
    value === 'fill_blank' ||
    value === 'drag_drop' ||
    value === 'number_input' ||
    value === 'visual'
  );
}

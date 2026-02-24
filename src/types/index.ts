/**
 * Central Type Export Module
 * 
 * This file exports all types from the MathLessons application
 * Import from this file to access any type in the application
 * 
 * @module types
 * 
 * @example
 * // Import specific types
 * import { UserProfile, Lesson, Exercise } from '@/types';
 * 
 * // Import types from specific modules
 * import type { Grade, LessonDifficulty } from '@/types/database.types';
 * import type { Achievement } from '@/types/achievement.types';
 */

// ============================================================================
// DATABASE TYPES
// ============================================================================

export * from './database.types';
export * from './database.schema';

// ============================================================================
// USER TYPES
// ============================================================================

export * from './user.types';
export * from './user.schema';

// ============================================================================
// LESSON TYPES
// ============================================================================

export * from './lesson.types';
export * from './lesson.schema';

// ============================================================================
// EXERCISE TYPES
// ============================================================================

export * from './exercise.types';
export * from './exercise.schema';

// ============================================================================
// ACHIEVEMENT TYPES
// ============================================================================

export * from './achievement.types';

// ============================================================================
// AUTHENTICATION TYPES
// ============================================================================

export * from './auth.types';
export * from './achievement.schema';

// ============================================================================
// API TYPES
// ============================================================================

export * from './api.types';
export * from './api.schema';

// ============================================================================
// COMPONENT PROP TYPES
// ============================================================================

import type { LessonWithProgress } from './lesson.types';
import type { ExerciseWithQuestion } from './exercise.types';
import type { Grade } from './database.types';

/**
 * Grade configuration for UI theming
 */
export interface GradeConfig {
  /** Grade number (1-5) */
  grade: Grade;
  /** Age range display string (e.g., "6-7 år") */
  age: string;
  /** Grade title in Danish */
  title: string;
  /** Grade subtitle/description */
  subtitle: string;
  /** Primary color for this grade */
  color: string;
  /** Primary color (same as color) */
  primaryColor: string;
  /** Secondary color for this grade */
  secondaryColor: string;
  /** Accent color for highlights */
  accentColor: string;
  /** Background color */
  bgColor: string;
}

/**
 * Props for LessonCard component
 */
export interface LessonCardProps {
  /** Lesson data with progress */
  lesson: LessonWithProgress;
  /** Optional click handler */
  onClick?: () => void;
  /** Optional className for styling */
  className?: string;
}

/**
 * Props for Exercise component
 */
export interface ExerciseProps {
  /** Exercise data */
  exercise: ExerciseWithQuestion;
  /** Submit answer callback */
  onSubmit: (answer: unknown) => void;
  /** Complete exercise callback */
  onComplete: (isCorrect: boolean, pointsEarned: number) => void;
  /** Show hints callback */
  onHintRequest?: () => void;
}

/**
 * Props for StatsCard component
 */
export interface StatsCardProps {
  /** Card title */
  title: string;
  /** Stat value to display */
  value: string | number;
  /** Icon emoji or identifier */
  icon: string;
  /** Optional custom color */
  color?: string;
  /** Optional subtitle */
  subtitle?: string;
}

/**
 * Props for ProgressBar component
 */
export interface ProgressBarProps {
  /** Current progress value */
  value: number;
  /** Maximum value (default: 100) */
  max?: number;
  /** Color variant */
  variant?: 'default' | 'success' | 'warning' | 'error';
  /** Show percentage label */
  showLabel?: boolean;
  /** Custom className */
  className?: string;
}

// ============================================================================
// LEGACY TYPE ALIASES (for backward compatibility)
// ============================================================================

import type { LessonDifficulty, ProgressStatus, DbProfile, DbLesson, DbExercise, DbUserProgress, DbExerciseAttempt, DbAchievement, DbUserAchievement } from './database.types';

/**
 * @deprecated Use LessonDifficulty from database.types instead
 */
export type DifficultyLevel = LessonDifficulty;

/**
 * @deprecated Use ProgressStatus from database.types instead
 */
export type LessonStatus = ProgressStatus;

/**
 * @deprecated Use DbProfile from database.types instead
 */
export type Profile = DbProfile;

/**
 * @deprecated Use DbLesson from database.types (or Lesson from lesson.types for camelCase)
 */
export type Lesson = DbLesson;

/**
 * @deprecated Use DbExercise from database.types instead
 */
export type Exercise = DbExercise;

/**
 * @deprecated Use DbUserProgress from database.types (or LessonProgress from lesson.types for camelCase)
 */
export type UserProgress = DbUserProgress;

/**
 * @deprecated Use DbExerciseAttempt from database.types instead
 */
export type ExerciseAttempt = DbExerciseAttempt;

/**
 * @deprecated Use DbAchievement from database.types (or Achievement from achievement.types for camelCase)
 */
export type Achievement = DbAchievement;

/**
 * @deprecated Use DbUserAchievement from database.types (or UserAchievement from achievement.types for camelCase)
 */
export type UserAchievement = DbUserAchievement;



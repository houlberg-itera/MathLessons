/**
 * Achievement Types for MathLessons
 * 
 * Type definitions for achievements, badges, and rewards
 * 
 * @module types/achievement
 */

import { DbAchievement, DbUserAchievement } from './database.types';

// ============================================================================
// ACHIEVEMENT CRITERIA TYPES
// ============================================================================

/**
 * Achievement unlock criteria types
 */
export type AchievementCriteriaType =
  | 'lessons_completed'
  | 'perfect_lesson'
  | 'total_points'
  | 'streak_days'
  | 'grade_complete'
  | 'topic_mastery'
  | 'speed_demon'
  | 'persistent'
  | 'helper'
  | 'early_bird';

/**
 * Base achievement criteria structure
 */
export interface AchievementCriteria {
  /** Type of criteria */
  type: AchievementCriteriaType;
  /** Required value to unlock */
  value: number;
  /** Optional additional parameters */
  params?: Record<string, unknown>;
}

/**
 * Lessons completed criteria
 * Unlock after completing N lessons
 * 
 * @example
 * { type: 'lessons_completed', value: 10 }
 */
export interface LessonsCompletedCriteria extends AchievementCriteria {
  type: 'lessons_completed';
  value: number;
}

/**
 * Perfect lesson criteria
 * Unlock after getting 100% on N lessons
 * 
 * @example
 * { type: 'perfect_lesson', value: 5 }
 */
export interface PerfectLessonCriteria extends AchievementCriteria {
  type: 'perfect_lesson';
  value: number;
}

/**
 * Total points criteria
 * Unlock after earning N total points
 * 
 * @example
 * { type: 'total_points', value: 1000 }
 */
export interface TotalPointsCriteria extends AchievementCriteria {
  type: 'total_points';
  value: number;
}

/**
 * Streak days criteria
 * Unlock after maintaining N day streak
 * 
 * @example
 * { type: 'streak_days', value: 7 }
 */
export interface StreakDaysCriteria extends AchievementCriteria {
  type: 'streak_days';
  value: number;
}

/**
 * Grade complete criteria
 * Unlock after completing all lessons in a grade
 * 
 * @example
 * { type: 'grade_complete', value: 1, params: { grade: 3 } }
 */
export interface GradeCompleteCriteria extends AchievementCriteria {
  type: 'grade_complete';
  value: 1;
  params: {
    grade: number;
  };
}

/**
 * Topic mastery criteria
 * Unlock after completing all lessons in a topic with 3 stars
 * 
 * @example
 * { type: 'topic_mastery', value: 1, params: { topic: 'Addition' } }
 */
export interface TopicMasteryCriteria extends AchievementCriteria {
  type: 'topic_mastery';
  value: 1;
  params: {
    topic: string;
  };
}

/**
 * Speed demon criteria
 * Unlock after completing N lessons in under estimated time
 * 
 * @example
 * { type: 'speed_demon', value: 10 }
 */
export interface SpeedDemonCriteria extends AchievementCriteria {
  type: 'speed_demon';
  value: number;
}

/**
 * Persistent criteria
 * Unlock after attempting same lesson N times
 * 
 * @example
 * { type: 'persistent', value: 5 }
 */
export interface PersistentCriteria extends AchievementCriteria {
  type: 'persistent';
  value: number;
}

/**
 * Helper criteria
 * Unlock after using fewer than N hints across lessons
 * 
 * @example
 * { type: 'helper', value: 3, params: { lessonsCount: 10 } }
 */
export interface HelperCriteria extends AchievementCriteria {
  type: 'helper';
  value: number;
  params: {
    lessonsCount: number;
  };
}

/**
 * Early bird criteria
 * Unlock after practicing before 9 AM N times
 * 
 * @example
 * { type: 'early_bird', value: 5 }
 */
export interface EarlyBirdCriteria extends AchievementCriteria {
  type: 'early_bird';
  value: number;
}

/**
 * Discriminated union of all criteria types
 */
export type TypedAchievementCriteria =
  | LessonsCompletedCriteria
  | PerfectLessonCriteria
  | TotalPointsCriteria
  | StreakDaysCriteria
  | GradeCompleteCriteria
  | TopicMasteryCriteria
  | SpeedDemonCriteria
  | PersistentCriteria
  | HelperCriteria
  | EarlyBirdCriteria;

// ============================================================================
// ACHIEVEMENT TYPES (camelCase for app usage)
// ============================================================================

/**
 * Achievement for application use (camelCase properties)
 * 
 * @example
 * const achievement: Achievement = {
 *   id: 1,
 *   name: 'First Steps',
 *   description: 'Complete your first lesson',
 *   icon: '🎯',
 *   criteria: { type: 'lessons_completed', value: 1 },
 *   points: 10,
 *   isActive: true,
 *   createdAt: new Date('2026-01-01'),
 *   updatedAt: new Date('2026-01-01')
 * }
 */
export interface Achievement {
  /** Achievement ID */
  id: number;
  /** Achievement name */
  name: string;
  /** Description shown to users */
  description: string;
  /** Icon emoji or URL */
  icon: string;
  /** Unlock criteria */
  criteria: TypedAchievementCriteria;
  /** Points awarded */
  points: number;
  /** Whether achievement is active */
  isActive: boolean;
  /** Creation timestamp */
  createdAt: Date;
  /** Last update timestamp */
  updatedAt: Date;
}

/**
 * User's unlocked achievement
 */
export interface UserAchievement {
  /** Record ID */
  id: number;
  /** User ID */
  userId: string;
  /** Achievement ID */
  achievementId: number;
  /** When unlocked */
  unlockedAt: Date;
}

/**
 * Achievement with unlock status
 */
export interface AchievementWithStatus extends Achievement {
  /** Whether user has unlocked this */
  isUnlocked: boolean;
  /** When user unlocked (if unlocked) */
  unlockedAt?: Date;
  /** Progress toward unlock (0-100) */
  progress: number;
}

// ============================================================================
// ACHIEVEMENT PROGRESS TYPES
// ============================================================================

/**
 * User's progress toward an achievement
 */
export interface AchievementProgress {
  /** Achievement ID */
  achievementId: number;
  /** Current value */
  currentValue: number;
  /** Required value */
  requiredValue: number;
  /** Progress percentage (0-100) */
  progressPercentage: number;
  /** Whether unlocked */
  isUnlocked: boolean;
}

/**
 * Achievement unlock notification
 */
export interface AchievementUnlocked {
  /** Achievement that was unlocked */
  achievement: Achievement;
  /** When it was unlocked */
  unlockedAt: Date;
  /** Points earned */
  pointsEarned: number;
}

// ============================================================================
// ACHIEVEMENT CATEGORIES
// ============================================================================

/**
 * Achievement category for organization
 */
export type AchievementCategory =
  | 'getting_started'
  | 'mastery'
  | 'dedication'
  | 'speed'
  | 'perseverance'
  | 'special';

/**
 * Achievement grouped by category
 */
export interface AchievementsByCategory {
  /** Category name */
  category: AchievementCategory;
  /** Category display name in Danish */
  displayName: string;
  /** Category icon */
  icon: string;
  /** Achievements in category */
  achievements: AchievementWithStatus[];
  /** Total achievements in category */
  totalAchievements: number;
  /** Unlocked achievements in category */
  unlockedAchievements: number;
}

// ============================================================================
// UTILITY FUNCTIONS
// ============================================================================

/**
 * Convert database achievement to app achievement (snake_case → camelCase)
 */
export function dbAchievementToAchievement(dbAchievement: DbAchievement): Achievement {
  return {
    id: dbAchievement.id,
    name: dbAchievement.name,
    description: dbAchievement.description,
    icon: dbAchievement.icon,
    criteria: dbAchievement.criteria as TypedAchievementCriteria,
    points: dbAchievement.points,
    isActive: dbAchievement.is_active,
    createdAt: new Date(dbAchievement.created_at),
    updatedAt: new Date(dbAchievement.updated_at),
  };
}

/**
 * Convert database user achievement to app user achievement
 */
export function dbUserAchievementToUserAchievement(dbUserAchievement: DbUserAchievement): UserAchievement {
  return {
    id: dbUserAchievement.id,
    userId: dbUserAchievement.user_id,
    achievementId: dbUserAchievement.achievement_id,
    unlockedAt: new Date(dbUserAchievement.unlocked_at),
  };
}

/**
 * Calculate progress toward achievement
 */
export function calculateAchievementProgress(
  criteria: TypedAchievementCriteria,
  currentValue: number
): number {
  return Math.min(100, Math.round((currentValue / criteria.value) * 100));
}

/**
 * Get achievement category based on criteria type
 */
export function getAchievementCategory(criteriaType: AchievementCriteriaType): AchievementCategory {
  switch (criteriaType) {
    case 'lessons_completed':
    case 'perfect_lesson':
      return 'getting_started';
    case 'topic_mastery':
    case 'grade_complete':
      return 'mastery';
    case 'streak_days':
    case 'total_points':
      return 'dedication';
    case 'speed_demon':
      return 'speed';
    case 'persistent':
    case 'helper':
      return 'perseverance';
    case 'early_bird':
      return 'special';
    default:
      return 'special';
  }
}

/**
 * Get category display name in Danish
 */
export function getCategoryDisplayName(category: AchievementCategory): string {
  const displayNames: Record<AchievementCategory, string> = {
    getting_started: 'Kom i gang',
    mastery: 'Mestring',
    dedication: 'Dedikation',
    speed: 'Hastighed',
    perseverance: 'Udholdenhed',
    special: 'Speciel',
  };
  return displayNames[category];
}

/**
 * Get category icon
 */
export function getCategoryIcon(category: AchievementCategory): string {
  const icons: Record<AchievementCategory, string> = {
    getting_started: '🌟',
    mastery: '🏆',
    dedication: '🔥',
    speed: '⚡',
    perseverance: '💪',
    special: '✨',
  };
  return icons[category];
}

/**
 * Group achievements by category
 */
export function groupAchievementsByCategory(
  achievements: AchievementWithStatus[]
): AchievementsByCategory[] {
  const categoryMap = new Map<AchievementCategory, AchievementWithStatus[]>();

  achievements.forEach(achievement => {
    const category = getAchievementCategory(achievement.criteria.type);
    const existing = categoryMap.get(category) || [];
    categoryMap.set(category, [...existing, achievement]);
  });

  return Array.from(categoryMap.entries()).map(([category, categoryAchievements]) => ({
    category,
    displayName: getCategoryDisplayName(category),
    icon: getCategoryIcon(category),
    achievements: categoryAchievements,
    totalAchievements: categoryAchievements.length,
    unlockedAchievements: categoryAchievements.filter(a => a.isUnlocked).length,
  }));
}

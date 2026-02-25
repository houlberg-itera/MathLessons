/**
 * Skills Mastery System - Type Definitions
 * 
 * TypeScript types for the skills mastery tracking system
 * Aligned with database schema from migration 007_skills_mastery.sql
 */

/**
 * Mastery level progression:
 * - learning: 1-4 correct attempts (🌱)
 * - practicing: 5-9 correct attempts (🔄)
 * - mastered: 10+ correct attempts (⭐)
 */
export type MasteryLevel = 'learning' | 'practicing' | 'mastered';

/**
 * Skill categories aligned with Danish mathematics curriculum
 */
export type SkillCategory = 
  | 'counting' 
  | 'addition' 
  | 'subtraction' 
  | 'multiplication' 
  | 'division' 
  | 'fractions' 
  | 'geometry' 
  | 'word_problems';

/**
 * Core skill definition from database
 */
export interface Skill {
  id: number;
  skillKey: string;
  nameDa: string;
  nameEn: string;
  category: SkillCategory;
  gradeLevel: number;
  iconEmoji: string | null;
  descriptionDa: string | null;
  descriptionEn: string | null;
  orderIndex: number;
  isActive: boolean;
  createdAt: string;
}

/**
 * User's progress on a specific skill
 */
export interface UserSkill {
  skillId: number;
  skillKey: string;
  name: string;
  category: SkillCategory;
  masteryLevel: MasteryLevel;
  correctAttempts: number;
  totalAttempts: number;
  iconEmoji: string;
  gradeLevel: number;
  firstPracticedAt: string | null;
  lastPracticedAt: string | null;
  masteredAt: string | null;
}

/**
 * Summary of user's skills by mastery level
 */
export interface SkillsSummary {
  mastered: number;
  practicing: number;
  learning: number;
  total: number;
}

/**
 * Skills grouped by category for display
 */
export interface SkillsByCategory {
  category: SkillCategory;
  categoryName: string;
  categoryIcon: string;
  skills: UserSkill[];
}

/**
 * Skill mastery event from database
 */
export interface SkillMasteryEvent {
  id: string;
  userId: string;
  skillId: number;
  eventType: 'level_up' | 'mastered' | 'attempted';
  fromLevel: MasteryLevel | null;
  toLevel: MasteryLevel | null;
  correctAttemptsAtEvent: number | null;
  createdAt: string;
}

/**
 * Result from recording a skill attempt
 */
export interface SkillAttemptResult {
  masteryLevel: MasteryLevel;
  leveledUp: boolean;
  mastered: boolean;
}

/**
 * Category metadata for UI display
 */
export interface CategoryMetadata {
  key: SkillCategory;
  nameDa: string;
  nameEn: string;
  icon: string;
  color: string;
}

/**
 * Filter options for skills overview
 */
export type SkillFilter = 'all' | MasteryLevel;

/**
 * Props for skill celebration
 */
export interface SkillCelebrationData {
  skillName: string;
  skillIcon: string;
  category: SkillCategory;
}

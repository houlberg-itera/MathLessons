/**
 * Skills Mastery Service
 * 
 * Service layer for skills mastery operations with Supabase
 * Provides type-safe functions for skill tracking and progress
 */

import { SupabaseClient } from '@supabase/supabase-js';
import type {
  SkillsSummary,
  UserSkill,
  Skill,
  MasteryLevel,
  SkillAttemptResult,
} from '@/types/skills.types';

/**
 * Get summary of user's skills by mastery level
 * Uses the get_user_skills_summary RPC function
 */
export async function getUserSkillsSummary(
  supabase: SupabaseClient,
  userId: string
): Promise<SkillsSummary> {
  try {
    const { data, error } = await supabase.rpc('get_user_skills_summary', {
      p_user_id: userId,
    });

    if (error) {
      console.error('Error fetching skills summary:', error);
      return { mastered: 0, practicing: 0, learning: 0, total: 0 };
    }

    // Convert array result to summary object
    const summary: SkillsSummary = {
      mastered: 0,
      practicing: 0,
      learning: 0,
      total: 0,
    };

    if (data && Array.isArray(data)) {
      data.forEach((row: { mastery_level: MasteryLevel; skill_count: number }) => {
        summary[row.mastery_level] = Number(row.skill_count);
        summary.total += Number(row.skill_count);
      });
    }

    return summary;
  } catch (error) {
    console.error('Exception in getUserSkillsSummary:', error);
    return { mastered: 0, practicing: 0, learning: 0, total: 0 };
  }
}

/**
 * Get detailed list of user's skills with progress
 * Optionally filter by mastery level
 */
export async function getUserSkills(
  supabase: SupabaseClient,
  userId: string,
  filter?: MasteryLevel
): Promise<UserSkill[]> {
  try {
    let query = supabase
      .from('user_skills')
      .select(`
        skill_id,
        mastery_level,
        correct_attempts,
        total_attempts,
        first_practiced_at,
        last_practiced_at,
        mastered_at,
        skills:skill_id (
          skill_key,
          name_da,
          name_en,
          category,
          grade_level,
          icon_emoji,
          order_index
        )
      `)
      .eq('user_id', userId);

    if (filter) {
      query = query.eq('mastery_level', filter);
    }

    const { data, error } = await query.order('last_practiced_at', { ascending: false });

    if (error) {
      console.error('Error fetching user skills:', error);
      return [];
    }

    if (!data) return [];

    // Transform to UserSkill type
    return data.map((row: any) => {
      const skill = Array.isArray(row.skills) ? row.skills[0] : row.skills;
      return {
        skillId: row.skill_id,
        skillKey: skill?.skill_key || '',
        name: skill?.name_da || '',
        category: skill?.category || 'counting',
        masteryLevel: row.mastery_level,
        correctAttempts: row.correct_attempts,
        totalAttempts: row.total_attempts,
        iconEmoji: skill?.icon_emoji || '📚',
        gradeLevel: skill?.grade_level || 1,
        firstPracticedAt: row.first_practiced_at,
        lastPracticedAt: row.last_practiced_at,
        masteredAt: row.mastered_at,
      };
    });
  } catch (error) {
    console.error('Exception in getUserSkills:', error);
    return [];
  }
}

/**
 * Record a skill attempt and update mastery level
 * Uses the record_skill_attempt RPC function
 * Returns the new mastery level and whether it changed
 */
export async function recordSkillAttempt(
  supabase: SupabaseClient,
  userId: string,
  skillId: number,
  isCorrect: boolean
): Promise<SkillAttemptResult> {
  try {
    // Get current mastery level before recording
    const { data: currentSkill } = await supabase
      .from('user_skills')
      .select('mastery_level')
      .eq('user_id', userId)
      .eq('skill_id', skillId)
      .single();

    const oldLevel = currentSkill?.mastery_level || null;

    // Record the attempt
    const { data: newLevel, error } = await supabase.rpc('record_skill_attempt', {
      p_user_id: userId,
      p_skill_id: skillId,
      p_is_correct: isCorrect,
    });

    if (error) {
      console.error('Error recording skill attempt:', error);
      return {
        masteryLevel: oldLevel || 'learning',
        leveledUp: false,
        mastered: false,
      };
    }

    const leveledUp = oldLevel !== null && oldLevel !== newLevel;
    const mastered = newLevel === 'mastered' && oldLevel !== 'mastered';

    return {
      masteryLevel: newLevel as MasteryLevel,
      leveledUp,
      mastered,
    };
  } catch (error) {
    console.error('Exception in recordSkillAttempt:', error);
    return {
      masteryLevel: 'learning',
      leveledUp: false,
      mastered: false,
    };
  }
}

/**
 * Get all skills associated with an exercise
 * Uses the get_skills_for_exercise RPC function
 */
export async function getSkillsForExercise(
  supabase: SupabaseClient,
  exerciseId: number
): Promise<Skill[]> {
  try {
    const { data, error } = await supabase.rpc('get_skills_for_exercise', {
      p_exercise_id: exerciseId,
    });

    if (error) {
      console.error('Error fetching skills for exercise:', error);
      return [];
    }

    if (!data) return [];

    return data.map((row: any) => ({
      id: row.skill_id,
      skillKey: row.skill_key,
      nameDa: row.name_da,
      nameEn: row.name_en,
      category: row.category || 'counting',
      gradeLevel: 1,
      iconEmoji: null,
      descriptionDa: null,
      descriptionEn: null,
      orderIndex: 0,
      isActive: true,
      createdAt: new Date().toISOString(),
    }));
  } catch (error) {
    console.error('Exception in getSkillsForExercise:', error);
    return [];
  }
}

/**
 * Check for newly mastered skills since a given time
 * Useful for triggering celebrations
 */
export async function checkNewMasteries(
  supabase: SupabaseClient,
  userId: string,
  since: Date
): Promise<Skill[]> {
  try {
    const { data, error } = await supabase
      .from('user_skills')
      .select(`
        skill_id,
        mastered_at,
        skills:skill_id (
          skill_key,
          name_da,
          name_en,
          category,
          grade_level,
          icon_emoji
        )
      `)
      .eq('user_id', userId)
      .eq('mastery_level', 'mastered')
      .gte('mastered_at', since.toISOString());

    if (error) {
      console.error('Error checking new masteries:', error);
      return [];
    }

    if (!data) return [];

    return data.map((row: any) => {
      const skill = Array.isArray(row.skills) ? row.skills[0] : row.skills;
      return {
        id: row.skill_id,
        skillKey: skill?.skill_key || '',
        nameDa: skill?.name_da || '',
        nameEn: skill?.name_en || '',
        category: skill?.category || 'counting',
        gradeLevel: skill?.grade_level || 1,
        iconEmoji: skill?.icon_emoji || '⭐',
        descriptionDa: null,
        descriptionEn: null,
        orderIndex: 0,
        isActive: true,
        createdAt: new Date().toISOString(),
      };
    });
  } catch (error) {
    console.error('Exception in checkNewMasteries:', error);
    return [];
  }
}

/**
 * Get category metadata for UI display
 */
export function getCategoryMetadata(category: string) {
  const metadata: Record<string, { icon: string; color: string }> = {
    counting: { icon: '🔢', color: 'grade1Nordic-blue' },
    addition: { icon: '➕', color: 'grade1Nordic-green' },
    subtraction: { icon: '➖', color: 'grade1Nordic-coral' },
    multiplication: { icon: '✖️', color: 'grade1Nordic-sand' },
    division: { icon: '➗', color: 'grade1Nordic-ice' },
    fractions: { icon: '🍰', color: 'grade1Nordic-green' },
    geometry: { icon: '🔺', color: 'grade1Nordic-blue' },
    word_problems: { icon: '📖', color: 'grade1Nordic-coral' },
  };

  return metadata[category] || { icon: '📚', color: 'grade1Nordic-blue' };
}

/**
 * Get mastery level icon
 */
export function getMasteryIcon(level: MasteryLevel): string {
  const icons = {
    learning: '🌱',
    practicing: '🔄',
    mastered: '⭐',
  };
  return icons[level] || '🌱';
}

/**
 * Get mastery level color
 */
export function getMasteryColor(level: MasteryLevel): string {
  const colors = {
    learning: 'grade1Nordic-stone',
    practicing: 'grade1Nordic-blue',
    mastered: 'grade1Nordic-sand',
  };
  return colors[level] || 'grade1Nordic-stone';
}

/**
 * Calculate progress percentage for a skill
 */
export function calculateSkillProgress(correctAttempts: number): number {
  const threshold = 10; // Mastered at 10 correct attempts
  return Math.min(100, (correctAttempts / threshold) * 100);
}

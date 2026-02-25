/**
 * Tests for Explanation Utility Functions
 * 
 * Tests for Issue #34 - "Hvorfor?" explanation panel utilities:
 * - getExplanationForGrade - Age-adaptive text selection
 * - hasExplanation - Check if exercise has explanation
 * - recordExplanationView - Analytics tracking (mocked)
 */

import { describe, it, expect, vi, beforeEach } from 'vitest';
import {
  getExplanationForGrade,
  hasExplanation,
  recordExplanationView,
} from '../exercise-utils';
import type { DbExercise } from '@/types/database.types';

// Mock Supabase
vi.mock('../supabase', () => ({
  supabase: {
    from: vi.fn(() => ({
      insert: vi.fn(() => ({
        error: null,
      })),
    })),
  },
}));

describe('Explanation Utilities', () => {
  describe('getExplanationForGrade', () => {
    it('returns null when exercise has no explanation', () => {
      const exercise: DbExercise = {
        id: 1,
        lesson_id: 1,
        type: 'multiple_choice',
        question_data: {},
        correct_answer: {},
        points: 10,
        time_limit: null,
        hints: [],
        order_num: 1,
        explanation_text: null,
        explanation_visual_url: null,
        explanation_grade_adaptive: null,
        created_at: '2026-01-01T00:00:00Z',
        updated_at: '2026-01-01T00:00:00Z',
      };

      expect(getExplanationForGrade(exercise, 1)).toBeNull();
      expect(getExplanationForGrade(exercise, 3)).toBeNull();
      expect(getExplanationForGrade(exercise, 5)).toBeNull();
    });

    it('returns default explanation_text when no adaptive version', () => {
      const exercise: DbExercise = {
        id: 1,
        lesson_id: 1,
        type: 'multiple_choice',
        question_data: {},
        correct_answer: {},
        points: 10,
        time_limit: null,
        hints: [],
        order_num: 1,
        explanation_text: 'Fordi 2 + 3 = 5',
        explanation_visual_url: null,
        explanation_grade_adaptive: null,
        created_at: '2026-01-01T00:00:00Z',
        updated_at: '2026-01-01T00:00:00Z',
      };

      // Should return default text for all grades
      expect(getExplanationForGrade(exercise, 1)).toBe('Fordi 2 + 3 = 5');
      expect(getExplanationForGrade(exercise, 3)).toBe('Fordi 2 + 3 = 5');
      expect(getExplanationForGrade(exercise, 5)).toBe('Fordi 2 + 3 = 5');
    });

    it('returns grade 1-2 adaptive text for grade 1', () => {
      const exercise: DbExercise = {
        id: 1,
        lesson_id: 1,
        type: 'multiple_choice',
        question_data: {},
        correct_answer: {},
        points: 10,
        time_limit: null,
        hints: [],
        order_num: 1,
        explanation_text: 'Default explanation',
        explanation_visual_url: null,
        explanation_grade_adaptive: {
          grades_1_2: 'Let forklaring: 2 + 3 = 5 🍎🍎 + 🍎🍎🍎',
          grades_3_4: 'Medium forklaring om addition',
          grades_5_6: 'Avanceret forklaring om addition',
        },
        created_at: '2026-01-01T00:00:00Z',
        updated_at: '2026-01-01T00:00:00Z',
      };

      expect(getExplanationForGrade(exercise, 1)).toBe('Let forklaring: 2 + 3 = 5 🍎🍎 + 🍎🍎🍎');
    });

    it('returns grade 1-2 adaptive text for grade 2', () => {
      const exercise: DbExercise = {
        id: 1,
        lesson_id: 1,
        type: 'multiple_choice',
        question_data: {},
        correct_answer: {},
        points: 10,
        time_limit: null,
        hints: [],
        order_num: 1,
        explanation_text: 'Default explanation',
        explanation_visual_url: null,
        explanation_grade_adaptive: {
          grades_1_2: 'Let forklaring: 2 + 3 = 5 🍎🍎 + 🍎🍎🍎',
          grades_3_4: 'Medium forklaring om addition',
          grades_5_6: 'Avanceret forklaring om addition',
        },
        created_at: '2026-01-01T00:00:00Z',
        updated_at: '2026-01-01T00:00:00Z',
      };

      expect(getExplanationForGrade(exercise, 2)).toBe('Let forklaring: 2 + 3 = 5 🍎🍎 + 🍎🍎🍎');
    });

    it('returns grade 3-4 adaptive text for grade 3', () => {
      const exercise: DbExercise = {
        id: 1,
        lesson_id: 1,
        type: 'multiple_choice',
        question_data: {},
        correct_answer: {},
        points: 10,
        time_limit: null,
        hints: [],
        order_num: 1,
        explanation_text: 'Default explanation',
        explanation_visual_url: null,
        explanation_grade_adaptive: {
          grades_1_2: 'Let forklaring: 2 + 3 = 5 🍎🍎 + 🍎🍎🍎',
          grades_3_4: 'Medium forklaring om addition',
          grades_5_6: 'Avanceret forklaring om addition',
        },
        created_at: '2026-01-01T00:00:00Z',
        updated_at: '2026-01-01T00:00:00Z',
      };

      expect(getExplanationForGrade(exercise, 3)).toBe('Medium forklaring om addition');
    });

    it('returns grade 3-4 adaptive text for grade 4', () => {
      const exercise: DbExercise = {
        id: 1,
        lesson_id: 1,
        type: 'multiple_choice',
        question_data: {},
        correct_answer: {},
        points: 10,
        time_limit: null,
        hints: [],
        order_num: 1,
        explanation_text: 'Default explanation',
        explanation_visual_url: null,
        explanation_grade_adaptive: {
          grades_1_2: 'Let forklaring: 2 + 3 = 5 🍎🍎 + 🍎🍎🍎',
          grades_3_4: 'Medium forklaring om addition',
          grades_5_6: 'Avanceret forklaring om addition',
        },
        created_at: '2026-01-01T00:00:00Z',
        updated_at: '2026-01-01T00:00:00Z',
      };

      expect(getExplanationForGrade(exercise, 4)).toBe('Medium forklaring om addition');
    });

    it('returns grade 5-6 adaptive text for grade 5', () => {
      const exercise: DbExercise = {
        id: 1,
        lesson_id: 1,
        type: 'multiple_choice',
        question_data: {},
        correct_answer: {},
        points: 10,
        time_limit: null,
        hints: [],
        order_num: 1,
        explanation_text: 'Default explanation',
        explanation_visual_url: null,
        explanation_grade_adaptive: {
          grades_1_2: 'Let forklaring: 2 + 3 = 5 🍎🍎 + 🍎🍎🍎',
          grades_3_4: 'Medium forklaring om addition',
          grades_5_6: 'Avanceret forklaring om addition',
        },
        created_at: '2026-01-01T00:00:00Z',
        updated_at: '2026-01-01T00:00:00Z',
      };

      expect(getExplanationForGrade(exercise, 5)).toBe('Avanceret forklaring om addition');
    });

    it('returns grade 5-6 adaptive text for grade 6', () => {
      const exercise: DbExercise = {
        id: 1,
        lesson_id: 1,
        type: 'multiple_choice',
        question_data: {},
        correct_answer: {},
        points: 10,
        time_limit: null,
        hints: [],
        order_num: 1,
        explanation_text: 'Default explanation',
        explanation_visual_url: null,
        explanation_grade_adaptive: {
          grades_1_2: 'Let forklaring: 2 + 3 = 5 🍎🍎 + 🍎🍎🍎',
          grades_3_4: 'Medium forklaring om addition',
          grades_5_6: 'Avanceret forklaring om addition',
        },
        created_at: '2026-01-01T00:00:00Z',
        updated_at: '2026-01-01T00:00:00Z',
      };

      expect(getExplanationForGrade(exercise, 6)).toBe('Avanceret forklaring om addition');
    });

    it('falls back to explanation_text when adaptive text missing for grade', () => {
      const exercise: DbExercise = {
        id: 1,
        lesson_id: 1,
        type: 'multiple_choice',
        question_data: {},
        correct_answer: {},
        points: 10,
        time_limit: null,
        hints: [],
        order_num: 1,
        explanation_text: 'Default explanation',
        explanation_visual_url: null,
        explanation_grade_adaptive: {
          grades_1_2: 'Let forklaring',
          // grades_3_4 missing
          grades_5_6: 'Avanceret forklaring',
        },
        created_at: '2026-01-01T00:00:00Z',
        updated_at: '2026-01-01T00:00:00Z',
      };

      // Grade 3-4 should fall back to default
      expect(getExplanationForGrade(exercise, 3)).toBe('Default explanation');
      expect(getExplanationForGrade(exercise, 4)).toBe('Default explanation');
    });

    it('returns null when no default and no adaptive for grade', () => {
      const exercise: DbExercise = {
        id: 1,
        lesson_id: 1,
        type: 'multiple_choice',
        question_data: {},
        correct_answer: {},
        points: 10,
        time_limit: null,
        hints: [],
        order_num: 1,
        explanation_text: null,
        explanation_visual_url: null,
        explanation_grade_adaptive: {
          grades_1_2: 'Let forklaring',
          // Only grades 1-2 has text
        },
        created_at: '2026-01-01T00:00:00Z',
        updated_at: '2026-01-01T00:00:00Z',
      };

      // Grade 3-6 should return null (no default, no adaptive)
      expect(getExplanationForGrade(exercise, 3)).toBeNull();
      expect(getExplanationForGrade(exercise, 5)).toBeNull();
    });
  });

  describe('hasExplanation', () => {
    it('returns false when no explanation exists', () => {
      const exercise: DbExercise = {
        id: 1,
        lesson_id: 1,
        type: 'multiple_choice',
        question_data: {},
        correct_answer: {},
        points: 10,
        time_limit: null,
        hints: [],
        order_num: 1,
        explanation_text: null,
        explanation_visual_url: null,
        explanation_grade_adaptive: null,
        created_at: '2026-01-01T00:00:00Z',
        updated_at: '2026-01-01T00:00:00Z',
      };

      expect(hasExplanation(exercise)).toBe(false);
    });

    it('returns true when explanation_text exists', () => {
      const exercise: DbExercise = {
        id: 1,
        lesson_id: 1,
        type: 'multiple_choice',
        question_data: {},
        correct_answer: {},
        points: 10,
        time_limit: null,
        hints: [],
        order_num: 1,
        explanation_text: 'Fordi 2 + 3 = 5',
        explanation_visual_url: null,
        explanation_grade_adaptive: null,
        created_at: '2026-01-01T00:00:00Z',
        updated_at: '2026-01-01T00:00:00Z',
      };

      expect(hasExplanation(exercise)).toBe(true);
    });

    it('returns true when explanation_grade_adaptive exists', () => {
      const exercise: DbExercise = {
        id: 1,
        lesson_id: 1,
        type: 'multiple_choice',
        question_data: {},
        correct_answer: {},
        points: 10,
        time_limit: null,
        hints: [],
        order_num: 1,
        explanation_text: null,
        explanation_visual_url: null,
        explanation_grade_adaptive: {
          grades_1_2: 'Let forklaring',
        },
        created_at: '2026-01-01T00:00:00Z',
        updated_at: '2026-01-01T00:00:00Z',
      };

      expect(hasExplanation(exercise)).toBe(true);
    });

    it('returns true when both explanation types exist', () => {
      const exercise: DbExercise = {
        id: 1,
        lesson_id: 1,
        type: 'multiple_choice',
        question_data: {},
        correct_answer: {},
        points: 10,
        time_limit: null,
        hints: [],
        order_num: 1,
        explanation_text: 'Default',
        explanation_visual_url: null,
        explanation_grade_adaptive: {
          grades_1_2: 'Let forklaring',
        },
        created_at: '2026-01-01T00:00:00Z',
        updated_at: '2026-01-01T00:00:00Z',
      };

      expect(hasExplanation(exercise)).toBe(true);
    });

    it('returns false for empty string explanation_text', () => {
      const exercise: DbExercise = {
        id: 1,
        lesson_id: 1,
        type: 'multiple_choice',
        question_data: {},
        correct_answer: {},
        points: 10,
        time_limit: null,
        hints: [],
        order_num: 1,
        explanation_text: '',
        explanation_visual_url: null,
        explanation_grade_adaptive: null,
        created_at: '2026-01-01T00:00:00Z',
        updated_at: '2026-01-01T00:00:00Z',
      };

      expect(hasExplanation(exercise)).toBe(false);
    });
  });

  describe('recordExplanationView', () => {
    beforeEach(() => {
      vi.clearAllMocks();
    });

    it('calls supabase insert with correct parameters', async () => {
      const { supabase } = await import('../supabase');
      const mockInsert = vi.fn(() => ({ error: null }));
      const mockFrom = vi.fn(() => ({ insert: mockInsert }));
      (supabase.from as any) = mockFrom;

      await recordExplanationView('user-123', 42, 'session-456', 30);

      expect(mockFrom).toHaveBeenCalledWith('explanation_views');
      expect(mockInsert).toHaveBeenCalledWith(
        expect.objectContaining({
          user_id: 'user-123',
          exercise_id: 42,
          session_id: 'session-456',
          time_spent_seconds: 30,
          viewed_at: expect.any(String),
        })
      );
    });

    it('handles optional time_spent_seconds parameter', async () => {
      const { supabase } = await import('../supabase');
      const mockInsert = vi.fn(() => ({ error: null }));
      const mockFrom = vi.fn(() => ({ insert: mockInsert }));
      (supabase.from as any) = mockFrom;

      await recordExplanationView('user-123', 42, 'session-456');

      expect(mockInsert).toHaveBeenCalledWith(
        expect.objectContaining({
          user_id: 'user-123',
          exercise_id: 42,
          session_id: 'session-456',
          time_spent_seconds: null,
        })
      );
    });

    it('does not throw when supabase returns error', async () => {
      const { supabase } = await import('../supabase');
      const mockInsert = vi.fn(() => ({ error: { message: 'Database error' } }));
      const mockFrom = vi.fn(() => ({ insert: mockInsert }));
      (supabase.from as any) = mockFrom;

      // Should not throw - analytics failures shouldn't block UI
      await expect(
        recordExplanationView('user-123', 42, 'session-456')
      ).resolves.not.toThrow();
    });

    it('does not throw on unexpected errors', async () => {
      const { supabase } = await import('../supabase');
      const mockFrom = vi.fn(() => {
        throw new Error('Unexpected error');
      });
      (supabase.from as any) = mockFrom;

      // Should not throw - analytics failures shouldn't block UI
      await expect(
        recordExplanationView('user-123', 42, 'session-456')
      ).resolves.not.toThrow();
    });
  });
});

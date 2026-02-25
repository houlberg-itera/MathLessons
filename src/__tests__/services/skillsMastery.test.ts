/**
 * Skills Mastery Service Tests
 * Tests for Supabase skill tracking operations
 */

import { describe, it, expect, vi, beforeEach } from 'vitest';
import {
  getUserSkillsSummary,
  getUserSkills,
  recordSkillAttempt,
  getSkillsForExercise,
  checkNewMasteries,
  getCategoryMetadata,
  getMasteryIcon,
  getMasteryColor,
  calculateSkillProgress,
} from '@/services/skillsMastery';

// Mock Supabase client
const mockRpc = vi.fn();
const mockFrom = vi.fn();
const mockSelect = vi.fn();
const mockEq = vi.fn();
const mockGte = vi.fn();
const mockOrder = vi.fn();
const mockSingle = vi.fn();

const mockSupabase = {
  rpc: mockRpc,
  from: mockFrom,
} as any;

beforeEach(() => {
  vi.clearAllMocks();
  
  // Setup default mock chain
  mockFrom.mockReturnValue({
    select: mockSelect,
  });
  mockSelect.mockReturnValue({
    eq: mockEq,
    gte: mockGte,
    order: mockOrder,
    single: mockSingle,
  });
  mockEq.mockReturnValue({
    eq: mockEq,
    gte: mockGte,
    order: mockOrder,
    single: mockSingle,
  });
  mockGte.mockReturnValue({
    order: mockOrder,
  });
  mockOrder.mockReturnValue({
    data: null,
    error: null,
  });
  mockSingle.mockReturnValue({
    data: null,
    error: null,
  });
});

describe('getUserSkillsSummary', () => {
  it('returns summary of skills by mastery level', async () => {
    mockRpc.mockResolvedValue({
      data: [
        { mastery_level: 'mastered', skill_count: 5 },
        { mastery_level: 'practicing', skill_count: 3 },
        { mastery_level: 'learning', skill_count: 2 },
      ],
      error: null,
    });

    const result = await getUserSkillsSummary(mockSupabase, 'user-123');

    expect(result).toEqual({
      mastered: 5,
      practicing: 3,
      learning: 2,
      total: 10,
    });

    expect(mockRpc).toHaveBeenCalledWith('get_user_skills_summary', {
      p_user_id: 'user-123',
    });
  });

  it('returns zero summary on error', async () => {
    mockRpc.mockResolvedValue({
      data: null,
      error: new Error('Database error'),
    });

    const result = await getUserSkillsSummary(mockSupabase, 'user-123');

    expect(result).toEqual({
      mastered: 0,
      practicing: 0,
      learning: 0,
      total: 0,
    });
  });

  it('handles empty data', async () => {
    mockRpc.mockResolvedValue({
      data: [],
      error: null,
    });

    const result = await getUserSkillsSummary(mockSupabase, 'user-123');

    expect(result).toEqual({
      mastered: 0,
      practicing: 0,
      learning: 0,
      total: 0,
    });
  });
});

describe('getUserSkills', () => {
  it('fetches user skills with progress', async () => {
    const mockData = [
      {
        skill_id: 1,
        mastery_level: 'learning',
        correct_attempts: 3,
        total_attempts: 5,
        first_practiced_at: '2024-01-01',
        last_practiced_at: '2024-01-02',
        mastered_at: null,
        skills: {
          skill_key: 'addition-0-10',
          name_da: 'Addition 0-10',
          name_en: 'Addition 0-10',
          category: 'addition',
          grade_level: 1,
          icon_emoji: '➕',
        },
      },
    ];

    mockOrder.mockResolvedValue({
      data: mockData,
      error: null,
    });

    const result = await getUserSkills(mockSupabase, 'user-123');

    expect(result).toHaveLength(1);
    expect(result[0]).toMatchObject({
      skillId: 1,
      skillKey: 'addition-0-10',
      name: 'Addition 0-10',
      category: 'addition',
      masteryLevel: 'learning',
      correctAttempts: 3,
      totalAttempts: 5,
    });
  });

  it('filters by mastery level', async () => {
    mockOrder.mockResolvedValue({
      data: [],
      error: null,
    });

    await getUserSkills(mockSupabase, 'user-123', 'mastered');

    expect(mockEq).toHaveBeenCalledWith('mastery_level', 'mastered');
  });

  it('returns empty array on error', async () => {
    mockOrder.mockResolvedValue({
      data: null,
      error: new Error('Database error'),
    });

    const result = await getUserSkills(mockSupabase, 'user-123');

    expect(result).toEqual([]);
  });
});

describe('recordSkillAttempt', () => {
  it('records skill attempt and returns mastery level', async () => {
    mockSingle.mockResolvedValue({
      data: { mastery_level: 'learning' },
      error: null,
    });

    mockRpc.mockResolvedValue({
      data: 'practicing',
      error: null,
    });

    const result = await recordSkillAttempt(mockSupabase, 'user-123', 1, true);

    expect(result).toEqual({
      masteryLevel: 'practicing',
      leveledUp: true,
      mastered: false,
    });

    expect(mockRpc).toHaveBeenCalledWith('record_skill_attempt', {
      p_user_id: 'user-123',
      p_skill_id: 1,
      p_is_correct: true,
    });
  });

  it('detects skill mastery', async () => {
    mockSingle.mockResolvedValue({
      data: { mastery_level: 'practicing' },
      error: null,
    });

    mockRpc.mockResolvedValue({
      data: 'mastered',
      error: null,
    });

    const result = await recordSkillAttempt(mockSupabase, 'user-123', 1, true);

    expect(result).toEqual({
      masteryLevel: 'mastered',
      leveledUp: true,
      mastered: true,
    });
  });

  it('handles incorrect attempts', async () => {
    mockSingle.mockResolvedValue({
      data: { mastery_level: 'learning' },
      error: null,
    });

    mockRpc.mockResolvedValue({
      data: 'learning',
      error: null,
    });

    const result = await recordSkillAttempt(mockSupabase, 'user-123', 1, false);

    expect(result.leveledUp).toBe(false);
    expect(mockRpc).toHaveBeenCalledWith('record_skill_attempt', {
      p_user_id: 'user-123',
      p_skill_id: 1,
      p_is_correct: false,
    });
  });
});

describe('getSkillsForExercise', () => {
  it('fetches skills associated with exercise', async () => {
    mockRpc.mockResolvedValue({
      data: [
        {
          skill_id: 1,
          skill_key: 'addition-0-10',
          name_da: 'Addition 0-10',
          name_en: 'Addition 0-10',
          category: 'addition',
          is_primary: true,
        },
      ],
      error: null,
    });

    const result = await getSkillsForExercise(mockSupabase, 42);

    expect(result).toHaveLength(1);
    expect(result[0].skillKey).toBe('addition-0-10');
    expect(mockRpc).toHaveBeenCalledWith('get_skills_for_exercise', {
      p_exercise_id: 42,
    });
  });

  it('returns empty array on error', async () => {
    mockRpc.mockResolvedValue({
      data: null,
      error: new Error('Not found'),
    });

    const result = await getSkillsForExercise(mockSupabase, 42);

    expect(result).toEqual([]);
  });
});

describe('checkNewMasteries', () => {
  it('fetches newly mastered skills since date', async () => {
    const sinceDate = new Date('2024-01-01');
    
    mockGte.mockReturnValue({
      data: [
        {
          skill_id: 1,
          mastered_at: '2024-01-02',
          skills: {
            skill_key: 'addition-0-10',
            name_da: 'Addition 0-10',
            name_en: 'Addition 0-10',
            category: 'addition',
            grade_level: 1,
            icon_emoji: '➕',
          },
        },
      ],
      error: null,
    });

    const result = await checkNewMasteries(mockSupabase, 'user-123', sinceDate);

    expect(result).toHaveLength(1);
    expect(result[0].skillKey).toBe('addition-0-10');
    expect(mockGte).toHaveBeenCalledWith('mastered_at', sinceDate.toISOString());
  });
});

describe('Helper functions', () => {
  it('getCategoryMetadata returns correct icon and color', () => {
    expect(getCategoryMetadata('addition')).toEqual({
      icon: '➕',
      color: 'grade1Nordic-green',
    });

    expect(getCategoryMetadata('geometry')).toEqual({
      icon: '🔺',
      color: 'grade1Nordic-blue',
    });
  });

  it('getMasteryIcon returns correct emoji', () => {
    expect(getMasteryIcon('learning')).toBe('🌱');
    expect(getMasteryIcon('practicing')).toBe('🔄');
    expect(getMasteryIcon('mastered')).toBe('⭐');
  });

  it('getMasteryColor returns correct color class', () => {
    expect(getMasteryColor('learning')).toBe('grade1Nordic-stone');
    expect(getMasteryColor('practicing')).toBe('grade1Nordic-blue');
    expect(getMasteryColor('mastered')).toBe('grade1Nordic-sand');
  });

  it('calculateSkillProgress returns percentage', () => {
    expect(calculateSkillProgress(0)).toBe(0);
    expect(calculateSkillProgress(5)).toBe(50);
    expect(calculateSkillProgress(10)).toBe(100);
    expect(calculateSkillProgress(15)).toBe(100); // Capped at 100%
  });
});

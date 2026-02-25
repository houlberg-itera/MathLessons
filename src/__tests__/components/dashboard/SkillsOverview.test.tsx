/**
 * SkillsOverview Component Tests
 * Tests for skills overview, filtering, grouping, and empty states
 */

import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import SkillsOverview from '@/components/dashboard/SkillsOverview';

// Mock dependencies
vi.mock('@/hooks/useAuth', () => ({
  useAuth: vi.fn(() => ({ user: { id: 'test-user-id' } })),
}));

vi.mock('@/i18n/hooks', () => ({
  useTranslation: () => (key: string) => {
    const translations: Record<string, string> = {
      skillsOverviewTitle: 'Your Skills',
      skillsOverviewSubtitle: 'See what you\'ve learned',
      skillsEmptyState: 'Start practicing to unlock skills!',
      skillsEmptyStateDescription: 'Skills will appear here',
      noSkillsForFilter: 'No skills here yet',
      tryDifferentFilter: 'Try a different filter',
      filterAll: 'All',
      skillsMasteredLevel: 'Mastered',
      skillsPracticing: 'Practicing',
      skillsLearning: 'Learning',
      'skillCategories.addition': 'Addition',
      'skillCategories.subtraction': 'Subtraction',
      skill: 'skill',
      skills: 'skills',
    };
    return translations[key] || key;
  },
}));

// Mock Supabase
const mockGetUserSkills = vi.fn();
vi.mock('@/services/skillsMastery', () => ({
  getUserSkills: (...args: any[]) => mockGetUserSkills(...args),
  getCategoryMetadata: (category: string) => ({
    icon: category === 'addition' ? '➕' : '➖',
    color: 'grade1Nordic-blue',
  }),
}));

vi.mock('@supabase/ssr', () => ({
  createBrowserClient: vi.fn(() => ({})),
}));

// Mock SkillBadge
vi.mock('@/components/dashboard/SkillBadge', () => ({
  default: ({ skill }: any) => <div data-testid="skill-badge">{skill.name}</div>,
  SkillBadgeSkeleton: () => <div data-testid="skill-skeleton">Loading...</div>,
}));

describe('SkillsOverview', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('shows loading skeletons initially', () => {
    mockGetUserSkills.mockResolvedValue([]);
    render(<SkillsOverview />);

    expect(screen.getAllByTestId('skill-skeleton')).toHaveLength(6);
  });

  it('shows empty state when no skills exist', async () => {
    mockGetUserSkills.mockResolvedValue([]);
    render(<SkillsOverview />);

    await waitFor(() => {
      expect(screen.getByText('Start practicing to unlock skills!')).toBeInTheDocument();
    });
  });

  it('displays skills grouped by category', async () => {
    const mockSkills = [
      {
        skillId: 1,
        skillKey: 'addition-0-10',
        name: 'Addition 0-10',
        category: 'addition',
        masteryLevel: 'learning',
        correctAttempts: 3,
        totalAttempts: 5,
        iconEmoji: '➕',
        gradeLevel: 1,
      },
      {
        skillId: 2,
        skillKey: 'addition-11-20',
        name: 'Addition 11-20',
        category: 'addition',
        masteryLevel: 'practicing',
        correctAttempts: 6,
        totalAttempts: 8,
        iconEmoji: '➕',
        gradeLevel: 1,
      },
      {
        skillId: 3,
        skillKey: 'subtraction-0-10',
        name: 'Subtraction 0-10',
        category: 'subtraction',
        masteryLevel: 'mastered',
        correctAttempts: 10,
        totalAttempts: 12,
        iconEmoji: '➖',
        gradeLevel: 1,
      },
    ];

    mockGetUserSkills.mockResolvedValue(mockSkills);
    render(<SkillsOverview />);

    await waitFor(() => {
      expect(screen.getByText('Addition 0-10')).toBeInTheDocument();
      expect(screen.getByText('Addition 11-20')).toBeInTheDocument();
      expect(screen.getByText('Subtraction 0-10')).toBeInTheDocument();
    });

    // Check category headers
    expect(screen.getByText('Addition')).toBeInTheDocument();
    expect(screen.getByText('Subtraction')).toBeInTheDocument();
  });

  it('filters skills by mastery level', async () => {
    const mockSkills = [
      {
        skillId: 1,
        name: 'Skill Learning',
        category: 'addition',
        masteryLevel: 'learning',
        correctAttempts: 3,
        totalAttempts: 5,
        iconEmoji: '➕',
        gradeLevel: 1,
      },
      {
        skillId: 2,
        name: 'Skill Mastered',
        category: 'addition',
        masteryLevel: 'mastered',
        correctAttempts: 10,
        totalAttempts: 12,
        iconEmoji: '➕',
        gradeLevel: 1,
      },
    ];

    mockGetUserSkills.mockResolvedValue(mockSkills);
    const user = userEvent.setup();
    render(<SkillsOverview />);

    // Wait for skills to load
    await waitFor(() => {
      expect(screen.getByText('Skill Learning')).toBeInTheDocument();
      expect(screen.getByText('Skill Mastered')).toBeInTheDocument();
    });

    // Click "Mastered" filter
    const masteredButton = screen.getByRole('button', { name: 'Mastered' });
    await user.click(masteredButton);

    // Only mastered skill should be visible
    await waitFor(() => {
      expect(screen.queryByText('Skill Learning')).not.toBeInTheDocument();
      expect(screen.getByText('Skill Mastered')).toBeInTheDocument();
    });
  });

  it('shows "no skills for filter" message when filter has no results', async () => {
    const mockSkills = [
      {
        skillId: 1,
        name: 'Skill Learning',
        category: 'addition',
        masteryLevel: 'learning',
        correctAttempts: 3,
        totalAttempts: 5,
        iconEmoji: '➕',
        gradeLevel: 1,
      },
    ];

    mockGetUserSkills.mockResolvedValue(mockSkills);
    const user = userEvent.setup();
    render(<SkillsOverview />);

    // Wait for skills to load
    await waitFor(() => {
      expect(screen.getByText('Skill Learning')).toBeInTheDocument();
    });

    // Click "Mastered" filter (no mastered skills exist)
    const masteredButton = screen.getByRole('button', { name: 'Mastered' });
    await user.click(masteredButton);

    // Should show no results message
    await waitFor(() => {
      expect(screen.getByText('No skills here yet')).toBeInTheDocument();
      expect(screen.getByText('Try a different filter')).toBeInTheDocument();
    });
  });

  it('renders filter buttons', async () => {
    mockGetUserSkills.mockResolvedValue([
      {
        skillId: 1,
        name: 'Test Skill',
        category: 'addition',
        masteryLevel: 'learning',
        correctAttempts: 3,
        totalAttempts: 5,
        iconEmoji: '➕',
        gradeLevel: 1,
      },
    ]);

    render(<SkillsOverview />);

    await waitFor(() => {
      expect(screen.getByRole('button', { name: 'All' })).toBeInTheDocument();
      expect(screen.getByRole('button', { name: 'Mastered' })).toBeInTheDocument();
      expect(screen.getByRole('button', { name: 'Practicing' })).toBeInTheDocument();
      expect(screen.getByRole('button', { name: 'Learning' })).toBeInTheDocument();
    });
  });

  it('shows skill count per category', async () => {
    const mockSkills = [
      {
        skillId: 1,
        name: 'Skill 1',
        category: 'addition',
        masteryLevel: 'learning',
        correctAttempts: 3,
        totalAttempts: 5,
        iconEmoji: '➕',
        gradeLevel: 1,
      },
      {
        skillId: 2,
        name: 'Skill 2',
        category: 'addition',
        masteryLevel: 'practicing',
        correctAttempts: 6,
        totalAttempts: 8,
        iconEmoji: '➕',
        gradeLevel: 1,
      },
    ];

    mockGetUserSkills.mockResolvedValue(mockSkills);
    render(<SkillsOverview />);

    await waitFor(() => {
      expect(screen.getByText('2 skills')).toBeInTheDocument();
    });
  });

  it('handles fetch errors gracefully', async () => {
    mockGetUserSkills.mockRejectedValue(new Error('Network error'));
    render(<SkillsOverview />);

    await waitFor(() => {
      // Should show empty state after error
      expect(screen.getByText('Start practicing to unlock skills!')).toBeInTheDocument();
    }, { timeout: 3000 });
  });
});

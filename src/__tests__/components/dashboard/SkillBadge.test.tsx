/**
 * SkillBadge Component Tests
 * Tests for individual skill progress display
 */

import { render, screen } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import SkillBadge, { SkillBadgeSkeleton } from '@/components/dashboard/SkillBadge';
import type { UserSkill } from '@/types/skills.types';

// Mock i18n hooks
vi.mock('@/i18n/hooks', () => ({
  useTranslation: () => (key: string) => key,
}));

// Mock framer-motion to avoid animation issues in tests
vi.mock('framer-motion', () => ({
  motion: {
    div: ({ children, className, ...props }: any) => 
      <div className={className} {...props}>{children}</div>,
  },
}));

describe('SkillBadge', () => {
  const createMockSkill = (overrides: Partial<UserSkill> = {}): UserSkill => ({
    skillId: 1,
    skillKey: 'addition-0-10',
    name: 'Addition 0-10',
    category: 'addition',
    masteryLevel: 'learning',
    correctAttempts: 3,
    totalAttempts: 5,
    iconEmoji: '➕',
    gradeLevel: 1,
    firstPracticedAt: '2024-01-01T00:00:00Z',
    lastPracticedAt: '2024-01-02T00:00:00Z',
    masteredAt: null,
    ...overrides,
  });

  it('renders skill name and icon', () => {
    const skill = createMockSkill();
    render(<SkillBadge skill={skill} />);

    expect(screen.getByText('Addition 0-10')).toBeInTheDocument();
    expect(screen.getByText('➕')).toBeInTheDocument();
  });

  it('shows learning status for 1-4 correct attempts', () => {
    const skill = createMockSkill({
      masteryLevel: 'learning',
      correctAttempts: 3,
    });
    render(<SkillBadge skill={skill} />);

    expect(screen.getByText('🌱')).toBeInTheDocument();
    expect(screen.getByText('3/10')).toBeInTheDocument();
  });

  it('shows practicing status for 5-9 correct attempts', () => {
    const skill = createMockSkill({
      masteryLevel: 'practicing',
      correctAttempts: 7,
    });
    render(<SkillBadge skill={skill} />);

    expect(screen.getByText('🔄')).toBeInTheDocument();
    expect(screen.getByText('7/10')).toBeInTheDocument();
  });

  it('shows mastered status for 10+ correct attempts', () => {
    const skill = createMockSkill({
      masteryLevel: 'mastered',
      correctAttempts: 12,
      masteredAt: '2024-01-03T00:00:00Z',
    });
    render(<SkillBadge skill={skill} />);

    expect(screen.getByText('⭐')).toBeInTheDocument();
    expect(screen.getByText('12/10')).toBeInTheDocument();
  });

  it('displays progress bar', () => {
    const skill = createMockSkill({
      correctAttempts: 5,
    });
    render(<SkillBadge skill={skill} />);

    expect(screen.getByText('progress')).toBeInTheDocument();
  });

  it('hides progress bar when showProgress is false', () => {
    const skill = createMockSkill();
    render(<SkillBadge skill={skill} showProgress={false} />);

    expect(screen.queryByText('progress')).not.toBeInTheDocument();
  });

  it('uses fallback emoji when none provided', () => {
    const skill = createMockSkill({
      iconEmoji: '',
    });
    render(<SkillBadge skill={skill} />);

    expect(screen.getByText('📚')).toBeInTheDocument();
  });

  it('applies correct background color for learning level', () => {
    const skill = createMockSkill({
      masteryLevel: 'learning',
    });
    const { container } = render(<SkillBadge skill={skill} />);
    const badge = container.firstChild;

    expect(badge).toHaveClass('border-grade1Nordic-stone/20');
  });

  it('applies correct background color for practicing level', () => {
    const skill = createMockSkill({
      masteryLevel: 'practicing',
      correctAttempts: 7,
    });
    const { container } = render(<SkillBadge skill={skill} />);
    const badge = container.firstChild;

    expect(badge).toHaveClass('border-grade1Nordic-blue/30');
  });

  it('applies correct background color for mastered level', () => {
    const skill = createMockSkill({
      masteryLevel: 'mastered',
      correctAttempts: 10,
    });
    const { container } = render(<SkillBadge skill={skill} />);
    const badge = container.firstChild;

    expect(badge).toHaveClass('border-grade1Nordic-sand/50');
  });
});

describe('SkillBadgeSkeleton', () => {
  it('renders loading skeleton', () => {
    const { container } = render(<SkillBadgeSkeleton />);
    
    expect(container.firstChild).toHaveClass('animate-pulse');
  });

  it('has correct structure for loading state', () => {
    const { container } = render(<SkillBadgeSkeleton />);
    const skeleton = container.firstChild;

    expect(skeleton).toHaveClass('rounded-2xl');
    expect(skeleton).toHaveClass('border-2');
  });
});

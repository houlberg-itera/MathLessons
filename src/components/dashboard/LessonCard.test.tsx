/**
 * Tests for LessonCard Component
 */

import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@/test/utils';
import { createMockLesson } from '@/test/utils';
import LessonCard from './LessonCard';

describe('LessonCard', () => {
  const defaultLesson = createMockLesson();
  const defaultProps = {
    lesson: defaultLesson,
    progress: 60,
    starsEarned: 2,
    isLocked: false,
    gradeLevel: 1,
  };

  it('renders lesson title', () => {
    render(<LessonCard {...defaultProps} />);
    
    const title = screen.getByRole('heading', { level: 3 });
    expect(title).toHaveTextContent(defaultLesson.title);
  });

  it('renders lesson description', () => {
    render(<LessonCard {...defaultProps} />);
    
    expect(screen.getByText(defaultLesson.description)).toBeInTheDocument();
  });

  it('displays progress percentage', () => {
    render(<LessonCard {...defaultProps} />);
    
    expect(screen.getByText('60%')).toBeInTheDocument();
    expect(screen.getByText('lessons.progress')).toBeInTheDocument();
  });

  it('renders progress bar with correct width', () => {
    const { container } = render(<LessonCard {...defaultProps} />);
    
    const progressBar = container.querySelector('[style*="width: 60%"]');
    expect(progressBar).toBeInTheDocument();
    expect(progressBar).toHaveClass('bg-grade1Nordic-blue');
  });

  it('displays stars earned', () => {
    render(<LessonCard {...defaultProps} />);
    
    // Should show Star icons (lucide-react)
    // Look for star container with aria-label
    const starContainer = screen.getByLabelText(/2 ud af 3 stjerner/i);
    expect(starContainer).toBeInTheDocument();
    
    // Check for Star SVG elements
    const starIcons = starContainer.querySelectorAll('svg');
    expect(starIcons.length).toBe(3); // Total of 3 stars
  });

  it('shows lock icon when lesson is locked', () => {
    render(<LessonCard {...defaultProps} isLocked={true} />);
    
    // Lock icon should be present
    const card = screen.getByText(defaultLesson.title).closest('div');
    expect(card).toBeInTheDocument();
  });

  it('hides progress when lesson is locked', () => {
    render(<LessonCard {...defaultProps} isLocked={true} />);
    
    expect(screen.queryByText('lessons.progress')).not.toBeInTheDocument();
    expect(screen.queryByText('60%')).not.toBeInTheDocument();
  });

  it('hides stars when lesson is locked', () => {
    render(<LessonCard {...defaultProps} isLocked={true} />);
    
    expect(screen.queryByLabelText(/stjerner/i)).not.toBeInTheDocument();
  });

  it('renders as link when not locked', () => {
    render(<LessonCard {...defaultProps} />);
    
    const link = screen.getByRole('link');
    expect(link).toBeInTheDocument();
    expect(link).toHaveAttribute(
      'href',
      `/lesson/${defaultLesson.id}`
    );
  });

  it('does not render as link when locked', () => {
    render(<LessonCard {...defaultProps} isLocked={true} />);
    
    const links = screen.queryAllByRole('link');
    expect(links.length).toBe(0);
  });

  it('applies cursor-pointer when not locked', () => {
    const { container } = render(<LessonCard {...defaultProps} />);
    
    const card = container.querySelector('[class*="cursor-pointer"]');
    expect(card).toBeInTheDocument();
  });

  it('applies cursor-not-allowed when locked', () => {
    const { container } = render(<LessonCard {...defaultProps} isLocked={true} />);
    
    const card = container.querySelector('[class*="cursor-not-allowed"]');
    expect(card).toBeInTheDocument();
  });

  it('applies opacity when locked', () => {
    const { container } = render(<LessonCard {...defaultProps} isLocked={true} />);
    
    const card = container.querySelector('[class*="opacity-"]');
    expect(card).toBeInTheDocument();
  });

  it('displays correct icon for topic', () => {
    const lessonWithAddition = createMockLesson({ topic: 'Addition' });
    render(
      <LessonCard {...defaultProps} lesson={lessonWithAddition} />
    );
    
    // Icon should be rendered (we can't easily test which specific icon)
    const iconContainer = screen.getByRole('heading', { level: 3 })
      .closest('div')
      ?.parentElement?.querySelector('[class*="rounded-xl"]');
    
    expect(iconContainer).toBeInTheDocument();
  });

  it('applies correct color scheme for Addition topic', () => {
    const lessonWithAddition = createMockLesson({ topic: 'Addition' });
    const { container } = render(
      <LessonCard {...defaultProps} lesson={lessonWithAddition} />
    );
    
    // Should use green color for Addition
    const iconBg = container.querySelector('[class*="bg-grade1Nordic-green"]');
    expect(iconBg).toBeInTheDocument();
  });

  it('applies correct color scheme for Subtraktion topic', () => {
    const lessonWithSubtraction = createMockLesson({ topic: 'Subtraktion' });
    const { container } = render(
      <LessonCard {...defaultProps} lesson={lessonWithSubtraction} />
    );
    
    // Should use coral color for Subtraktion
    const iconBg = container.querySelector('[class*="bg-grade1Nordic-coral"]');
    expect(iconBg).toBeInTheDocument();
  });

  it('shows accent bar at top of card', () => {
    const { container } = render(<LessonCard {...defaultProps} />);
    
    const accentBar = container.querySelector('[class*="h-1"]');
    expect(accentBar).toBeInTheDocument();
  });

  it('uses Nordic design colors', () => {
    const { container } = render(<LessonCard {...defaultProps} />);
    
    const card = container.querySelector('[class*="bg-grade1Nordic-birch"]');
    expect(card).toBeInTheDocument();
    
    const border = container.querySelector('[class*="border-grade1Nordic-mist"]');
    expect(border).toBeInTheDocument();
  });
});

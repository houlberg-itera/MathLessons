/**
 * Tests for WelcomeHeader Component
 * Updated for Issue #35: Learning Days instead of Streak
 * Updated for Issue #36: Skills Mastered instead of Points
 */

import { describe, it, expect } from 'vitest';
import { render, screen } from '@/test/utils';
import WelcomeHeader from './WelcomeHeader';

describe('WelcomeHeader', () => {
  const defaultProps = {
    name: 'Anna',
    skillsMastered: 15,
    learningDays: 7,
    gradeLevel: 1,
  };

  it('renders the welcome message with user name', () => {
    render(<WelcomeHeader {...defaultProps} />);
    
    const heading = screen.getByRole('heading', { level: 1 });
    expect(heading).toBeInTheDocument();
    expect(heading).toHaveTextContent('Anna');
    expect(heading).toHaveTextContent('common.welcome');
  });

  it('displays the ready to learn message', () => {
    render(<WelcomeHeader {...defaultProps} />);
    
    const message = screen.getByText('common.readyToLearn');
    expect(message).toBeInTheDocument();
    expect(message).toHaveClass('text-grade1Nordic-stone');
  });

  it('displays skills mastered count with Danish formatting', () => {
    render(<WelcomeHeader {...defaultProps} />);
    
    // Check for skills mastered label
    expect(screen.getByText('skills.skillsMastered')).toBeInTheDocument();
    
    // Check for number
    expect(screen.getByText('15')).toBeInTheDocument();
  });

  it('displays large skills mastered count with correct Danish formatting', () => {
    render(<WelcomeHeader {...defaultProps} skillsMastered={1234} />);
    
    expect(screen.getByText('1.234')).toBeInTheDocument();
  });

  it('displays zero skills mastered', () => {
    render(<WelcomeHeader {...defaultProps} skillsMastered={0} />);
    
    expect(screen.getByText('0')).toBeInTheDocument();
  });

  it('displays learning days count', () => {
    render(<WelcomeHeader {...defaultProps} />);
    
    expect(screen.getByText('dashboard.learningDays')).toBeInTheDocument();
    expect(screen.getByText('7')).toBeInTheDocument();
  });

  it('displays learning days of 0', () => {
    render(<WelcomeHeader {...defaultProps} learningDays={0} />);
    
    expect(screen.getByText('0')).toBeInTheDocument();
  });

  it('renders sparkles icon for skills mastered badge', () => {
    const { container } = render(<WelcomeHeader {...defaultProps} />);
    
    // Check for Sparkles icon SVG elements (from lucide-react)
    const icons = container.querySelectorAll('svg');
    expect(icons.length).toBeGreaterThan(0);
  });

  it('renders sprout icon for learning days badge', () => {
    render(<WelcomeHeader {...defaultProps} />);
    
    const learningDaysBadge = screen.getByText('dashboard.learningDays').closest('div');
    expect(learningDaysBadge).toBeInTheDocument();
  });

  it('applies Nordic coral color to skills mastered badge', () => {
    const { container } = render(<WelcomeHeader {...defaultProps} />);
    
    const skillsText = screen.getByText('skills.skillsMastered');
    const iconContainer = skillsText.closest('div')?.previousElementSibling;
    
    expect(iconContainer).toHaveClass('bg-grade1Nordic-coral/20');
  });

  it('applies Nordic green color to learning days badge', () => {
    const { container } = render(<WelcomeHeader {...defaultProps} />);
    
    const learningDaysText = screen.getByText('dashboard.learningDays');
    const iconContainer = learningDaysText.closest('div')?.previousElementSibling;
    
    expect(iconContainer).toHaveClass('bg-grade1Nordic-green/20');
  });

  it('displays large learning days count with Danish formatting', () => {
    render(<WelcomeHeader {...defaultProps} learningDays={1234} />);
    
    expect(screen.getByText('1.234')).toBeInTheDocument();
  });

  it('applies Nordic design colors to skills mastered badge', () => {
    const { container } = render(<WelcomeHeader {...defaultProps} />);
    
    const skillsText = screen.getByText('skills.skillsMastered');
    const badge = skillsText.closest('div')?.parentElement;
    
    expect(badge).toHaveClass('bg-grade1Nordic-birch');
    expect(badge).toHaveClass('border-grade1Nordic-mist');
  });

  it('uses correct typography for headings', () => {
    render(<WelcomeHeader {...defaultProps} />);
    
    const heading = screen.getByRole('heading', { level: 1 });
    expect(heading).toHaveClass('text-grade1Nordic-charcoal');
    expect(heading).toHaveClass('font-medium');
  });

  it('is responsive with different text sizes', () => {
    render(<WelcomeHeader {...defaultProps} />);
    
    const heading = screen.getByRole('heading', { level: 1 });
    expect(heading.className).toMatch(/md:text-4xl/);
  });
});

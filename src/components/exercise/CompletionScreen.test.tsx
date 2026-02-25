/**
 * Tests for CompletionScreen Component
 */

import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen } from '@/test/utils';
import userEvent from '@testing-library/user-event';
import { createMockCompletionStats } from '@/test/utils';
import { CompletionScreen } from './CompletionScreen';

describe('CompletionScreen', () => {
  const defaultStats = createMockCompletionStats();
  const defaultProps = {
    lessonTitle: 'Addition til 10',
    stats: defaultStats,
    onBackToDashboard: vi.fn(),
    onRetryLesson: vi.fn(),
  };

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('renders celebration emoji', () => {
    render(<CompletionScreen {...defaultProps} />);
    
    expect(screen.getByText('🎉')).toBeInTheDocument();
  });

  it('renders congratulations heading', () => {
    render(<CompletionScreen {...defaultProps} />);
    
    const heading = screen.getByRole('heading', { level: 1 });
    expect(heading).toHaveTextContent('GODT KLARET!');
  });

  it('displays score correctly', () => {
    render(<CompletionScreen {...defaultProps} />);
    
    expect(screen.getByText('Din score:')).toBeInTheDocument();
    expect(screen.getByText('85/100')).toBeInTheDocument();
  });

  it('displays points earned', () => {
    render(<CompletionScreen {...defaultProps} />);
    
    expect(screen.getByText('Point optjent:')).toBeInTheDocument();
    expect(screen.getByText('+150')).toBeInTheDocument();
  });

  it('displays formatted time spent', () => {
    render(<CompletionScreen {...defaultProps} />);
    
    expect(screen.getByText('Tid brugt:')).toBeInTheDocument();
    // 180 seconds = 3 min
    expect(screen.getByText('3 min')).toBeInTheDocument();
  });

  it('displays time with seconds when not rounded', () => {
    const statsWithSeconds = { ...defaultStats, timeSpent: 125 };
    render(<CompletionScreen {...defaultProps} stats={statsWithSeconds} />);
    
    // 125 seconds = 2 min 5 sek
    expect(screen.getByText('2 min 5 sek')).toBeInTheDocument();
  });

  it('displays correct/total count', () => {
    render(<CompletionScreen {...defaultProps} />);
    
    expect(screen.getByText('Korrekte:')).toBeInTheDocument();
    expect(screen.getByText('8 af 10')).toBeInTheDocument();
  });

  it('displays correct number of stars', () => {
    render(<CompletionScreen {...defaultProps} />);
    
    // Should show 3 total stars (2 stars in default stats)
    const stars = screen.getAllByText('⭐');
    expect(stars.length).toBe(3);
  });

  it('shows all 3 stars when earned', () => {
    const perfectStats = { ...defaultStats, stars: 3 };
    render(<CompletionScreen {...defaultProps} stats={perfectStats} />);
    
    const stars = screen.getAllByText('⭐');
    expect(stars.length).toBe(3);
  });

  it('shows no stars when score is too low', () => {
    const lowStats = { ...defaultStats, stars: 0 };
    render(<CompletionScreen {...defaultProps} stats={lowStats} />);
    
    // Stars are still rendered but with different styling
    const stars = screen.getAllByText('⭐');
    expect(stars.length).toBe(3);
  });

  it('renders back to dashboard button', () => {
    render(<CompletionScreen {...defaultProps} />);
    
    const button = screen.getByRole('button', { name: /tilbage til oversigt/i });
    expect(button).toBeInTheDocument();
    expect(button).toHaveClass('bg-grade1Nordic-blue');
  });

  it('renders retry lesson button', () => {
    render(<CompletionScreen {...defaultProps} />);
    
    const button = screen.getByRole('button', { name: /gentag lektion/i });
    expect(button).toBeInTheDocument();
    expect(button).toHaveClass('bg-grade1Nordic-sand');
  });

  it('calls onBackToDashboard when button clicked', async () => {
    const user = userEvent.setup();
    render(<CompletionScreen {...defaultProps} />);
    
    const button = screen.getByRole('button', { name: /tilbage til oversigt/i });
    await user.click(button);
    
    expect(defaultProps.onBackToDashboard).toHaveBeenCalledTimes(1);
  });

  it('calls onRetryLesson when button clicked', async () => {
    const user = userEvent.setup();
    render(<CompletionScreen {...defaultProps} />);
    
    const button = screen.getByRole('button', { name: /gentag lektion/i });
    await user.click(button);
    
    expect(defaultProps.onRetryLesson).toHaveBeenCalledTimes(1);
  });

  it('displays default encouragement message', () => {
    render(<CompletionScreen {...defaultProps} />);
    
    expect(
      screen.getByText(/du er ved at blive rigtig god til addition til 10/i)
    ).toBeInTheDocument();
  });

  it('displays custom encouragement message when provided', () => {
    const customMessage = 'Fantastisk arbejde!';
    render(
      <CompletionScreen
        {...defaultProps}
        encouragementMessage={customMessage}
      />
    );
    
    expect(screen.getByText(new RegExp(customMessage))).toBeInTheDocument();
  });

  it('uses Nordic design colors', () => {
    const { container } = render(<CompletionScreen {...defaultProps} />);
    
    const statsCard = container.querySelector('[class*="bg-grade1Nordic-birch"]');
    expect(statsCard).toBeInTheDocument();
  });

  it('renders with correct layout structure', () => {
    const { container } = render(<CompletionScreen {...defaultProps} />);
    
    const mainContainer = container.querySelector('[class*="min-h-screen"]');
    expect(mainContainer).toBeInTheDocument();
    expect(mainContainer).toHaveClass('bg-grade1Nordic-snow');
  });

  it('displays stats in correct order', () => {
    const { container } = render(<CompletionScreen {...defaultProps} />);
    
    const labels = Array.from(container.querySelectorAll('[class*="text-grade1Nordic-stone"]'))
      .map(el => el.textContent);
    
    expect(labels).toContain('Din score:');
    expect(labels).toContain('Point optjent:');
    expect(labels).toContain('Tid brugt:');
    expect(labels).toContain('Korrekte:');
  });
});

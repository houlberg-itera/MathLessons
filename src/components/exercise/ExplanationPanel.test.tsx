/**
 * Tests for ExplanationPanel Component
 * 
 * Verifies "Hvorfor?" (Why?) explanation panel functionality:
 * - Rendering with/without visual
 * - Age-adaptive text display
 * - Keyboard interactions (Escape to close)
 * - Analytics tracking via callbacks
 * - Accessibility features
 */

import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ExplanationPanel } from './ExplanationPanel';
import type { ExplanationPanelProps } from './ExplanationPanel';

describe('ExplanationPanel', () => {
  const defaultProps: ExplanationPanelProps = {
    explanationText: 'Fordi du starter med 2 og tæller videre: 3, 4, 5!',
    exerciseId: 1,
    exerciseType: 'multiple_choice',
    grade: 1,
  };

  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe('Rendering', () => {
    it('renders trigger button when panel is closed', () => {
      render(<ExplanationPanel {...defaultProps} />);
      
      const button = screen.getByRole('button', { name: /vis forklaring/i });
      expect(button).toBeInTheDocument();
      expect(button).toHaveTextContent('Hvorfor?');
    });

    it('renders lightbulb icon on trigger button', () => {
      render(<ExplanationPanel {...defaultProps} />);
      
      const button = screen.getByRole('button', { name: /vis forklaring/i });
      // Check for Lucide React SVG
      expect(button.querySelector('svg')).toBeInTheDocument();
    });

    it('does not render if explanationText is empty', () => {
      render(<ExplanationPanel {...defaultProps} explanationText="" />);
      
      expect(screen.queryByRole('button', { name: /vis forklaring/i })).not.toBeInTheDocument();
    });

    it('renders panel when isOpen is true', () => {
      render(<ExplanationPanel {...defaultProps} isOpen={true} />);
      
      expect(screen.getByText('Sådan er det fordi...')).toBeInTheDocument();
      expect(screen.getByText(defaultProps.explanationText)).toBeInTheDocument();
    });

    it('renders close button in open panel', () => {
      render(<ExplanationPanel {...defaultProps} isOpen={true} />);
      
      const closeButton = screen.getByRole('button', { name: /luk forklaring/i });
      expect(closeButton).toBeInTheDocument();
    });

    it('renders "Forstået!" button in open panel', () => {
      render(<ExplanationPanel {...defaultProps} isOpen={true} />);
      
      const understoodButton = screen.getByRole('button', { name: /forstået/i });
      expect(understoodButton).toBeInTheDocument();
    });
  });

  describe('Visual Asset Rendering', () => {
    it('renders image when visualUrl is provided', () => {
      render(
        <ExplanationPanel
          {...defaultProps}
          visualUrl="/images/explanations/addition-2-3.svg"
          isOpen={true}
        />
      );
      
      const image = screen.getByAltText('Forklaringsillustration');
      expect(image).toBeInTheDocument();
      expect(image).toHaveAttribute('src', expect.stringContaining('addition-2-3.svg'));
    });

    it('does not render image container when visualUrl is null', () => {
      render(<ExplanationPanel {...defaultProps} visualUrl={null} isOpen={true} />);
      
      expect(screen.queryByAltText('Forklaringsillustration')).not.toBeInTheDocument();
    });

    it('does not render image container when visualUrl is undefined', () => {
      render(<ExplanationPanel {...defaultProps} isOpen={true} />);
      
      expect(screen.queryByAltText('Forklaringsillustration')).not.toBeInTheDocument();
    });
  });

  describe('Age-Adaptive Text Display', () => {
    it('applies larger text for grade 1-2 students', () => {
      render(<ExplanationPanel {...defaultProps} grade={1} isOpen={true} />);
      
      const textElement = screen.getByText(defaultProps.explanationText);
      expect(textElement).toHaveClass('text-xl', 'md:text-2xl');
    });

    it('applies larger text for grade 2', () => {
      render(<ExplanationPanel {...defaultProps} grade={2} isOpen={true} />);
      
      const textElement = screen.getByText(defaultProps.explanationText);
      expect(textElement).toHaveClass('text-xl', 'md:text-2xl');
    });

    it('applies smaller text for grade 3-6 students', () => {
      render(<ExplanationPanel {...defaultProps} grade={3} isOpen={true} />);
      
      const textElement = screen.getByText(defaultProps.explanationText);
      expect(textElement).toHaveClass('text-lg', 'md:text-xl');
    });

    it('applies smaller text for grade 5', () => {
      render(<ExplanationPanel {...defaultProps} grade={5} isOpen={true} />);
      
      const textElement = screen.getByText(defaultProps.explanationText);
      expect(textElement).toHaveClass('text-lg', 'md:text-xl');
    });
  });

  describe('Interactions', () => {
    it('opens panel when trigger button is clicked', async () => {
      const user = userEvent.setup();
      render(<ExplanationPanel {...defaultProps} />);
      
      const button = screen.getByRole('button', { name: /vis forklaring/i });
      await user.click(button);
      
      await waitFor(() => {
        expect(screen.getByText('Sådan er det fordi...')).toBeInTheDocument();
      });
    });

    it('calls onExplanationView when panel is opened', async () => {
      const user = userEvent.setup();
      const onExplanationView = vi.fn();
      render(<ExplanationPanel {...defaultProps} onExplanationView={onExplanationView} />);
      
      const button = screen.getByRole('button', { name: /vis forklaring/i });
      await user.click(button);
      
      expect(onExplanationView).toHaveBeenCalledTimes(1);
    });

    it('closes panel when X button is clicked', async () => {
      const user = userEvent.setup();
      render(<ExplanationPanel {...defaultProps} isOpen={true} />);
      
      const closeButton = screen.getByRole('button', { name: /luk forklaring/i });
      await user.click(closeButton);
      
      await waitFor(() => {
        expect(screen.queryByText('Sådan er det fordi...')).not.toBeInTheDocument();
      });
    });

    it('closes panel when "Forstået!" button is clicked', async () => {
      const user = userEvent.setup();
      render(<ExplanationPanel {...defaultProps} isOpen={true} />);
      
      const understoodButton = screen.getByRole('button', { name: /forstået/i });
      await user.click(understoodButton);
      
      await waitFor(() => {
        expect(screen.queryByText('Sådan er det fordi...')).not.toBeInTheDocument();
      });
    });

    it('calls onDismiss when panel is closed', async () => {
      const user = userEvent.setup();
      const onDismiss = vi.fn();
      render(<ExplanationPanel {...defaultProps} isOpen={true} onDismiss={onDismiss} />);
      
      const closeButton = screen.getByRole('button', { name: /luk forklaring/i });
      await user.click(closeButton);
      
      expect(onDismiss).toHaveBeenCalledTimes(1);
    });

    it('shows trigger button again after panel is closed', async () => {
      const user = userEvent.setup();
      render(<ExplanationPanel {...defaultProps} isOpen={true} />);
      
      const closeButton = screen.getByRole('button', { name: /luk forklaring/i });
      await user.click(closeButton);
      
      await waitFor(() => {
        expect(screen.getByRole('button', { name: /vis forklaring/i })).toBeInTheDocument();
      });
    });
  });

  describe('Keyboard Accessibility', () => {
    it('closes panel when Escape key is pressed', async () => {
      const user = userEvent.setup();
      render(<ExplanationPanel {...defaultProps} isOpen={true} />);
      
      // Panel should be visible
      expect(screen.getByText('Sådan er det fordi...')).toBeInTheDocument();
      
      // Press Escape
      await user.keyboard('{Escape}');
      
      // Panel should be closed
      await waitFor(() => {
        expect(screen.queryByText('Sådan er det fordi...')).not.toBeInTheDocument();
      });
    });

    it('calls onDismiss when Escape is pressed', async () => {
      const user = userEvent.setup();
      const onDismiss = vi.fn();
      render(<ExplanationPanel {...defaultProps} isOpen={true} onDismiss={onDismiss} />);
      
      await user.keyboard('{Escape}');
      
      expect(onDismiss).toHaveBeenCalledTimes(1);
    });

    it('does not close panel when Escape is pressed while closed', async () => {
      const user = userEvent.setup();
      const onDismiss = vi.fn();
      render(<ExplanationPanel {...defaultProps} isOpen={false} onDismiss={onDismiss} />);
      
      await user.keyboard('{Escape}');
      
      // onDismiss should not be called
      expect(onDismiss).not.toHaveBeenCalled();
    });
  });

  describe('Accessibility Attributes', () => {
    it('has proper aria-label on trigger button', () => {
      render(<ExplanationPanel {...defaultProps} />);
      
      const button = screen.getByRole('button', { name: /vis forklaring/i });
      expect(button).toHaveAttribute('aria-label', 'Vis forklaring');
    });

    it('has proper aria-label on close button', () => {
      render(<ExplanationPanel {...defaultProps} isOpen={true} />);
      
      const closeButton = screen.getByRole('button', { name: /luk forklaring/i });
      expect(closeButton).toHaveAttribute('aria-label', 'Luk forklaring');
    });

    it('hides decorative lightbulb icon from screen readers', () => {
      render(<ExplanationPanel {...defaultProps} isOpen={true} />);
      
      // Find lightbulb icon in heading area
      const heading = screen.getByText('Sådan er det fordi...');
      const iconContainer = heading.parentElement;
      const svg = iconContainer?.querySelector('svg');
      
      expect(svg).toHaveAttribute('aria-hidden', 'true');
    });

    it('has minimum touch target size on trigger button', () => {
      render(<ExplanationPanel {...defaultProps} />);
      
      const button = screen.getByRole('button', { name: /vis forklaring/i });
      expect(button).toHaveClass('min-h-[44px]');
    });
  });

  describe('Controlled vs Uncontrolled Mode', () => {
    it('works in uncontrolled mode (no isOpen prop)', async () => {
      const user = userEvent.setup();
      render(<ExplanationPanel {...defaultProps} />);
      
      // Initially closed
      expect(screen.queryByText('Sådan er det fordi...')).not.toBeInTheDocument();
      
      // Click to open
      await user.click(screen.getByRole('button', { name: /vis forklaring/i }));
      
      // Should open
      await waitFor(() => {
        expect(screen.getByText('Sådan er det fordi...')).toBeInTheDocument();
      });
    });

    it('syncs with external isOpen prop', () => {
      const { rerender } = render(<ExplanationPanel {...defaultProps} isOpen={false} />);
      
      // Should be closed
      expect(screen.queryByText('Sådan er det fordi...')).not.toBeInTheDocument();
      
      // Update prop to open
      rerender(<ExplanationPanel {...defaultProps} isOpen={true} />);
      
      // Should be open
      expect(screen.getByText('Sådan er det fordi...')).toBeInTheDocument();
    });
  });

  describe('Different Exercise Types', () => {
    const exerciseTypes: Array<'multiple_choice' | 'fill_blank' | 'number_input' | 'drag_drop' | 'visual'> = [
      'multiple_choice',
      'fill_blank',
      'number_input',
      'drag_drop',
      'visual',
    ];

    exerciseTypes.forEach((type) => {
      it(`renders correctly for ${type} exercise`, () => {
        render(<ExplanationPanel {...defaultProps} exerciseType={type} isOpen={true} />);
        
        expect(screen.getByText('Sådan er det fordi...')).toBeInTheDocument();
        expect(screen.getByText(defaultProps.explanationText)).toBeInTheDocument();
      });
    });
  });

  describe('Edge Cases', () => {
    it('handles very long explanation text', () => {
      const longText = 'Dette er en meget lang forklaring. '.repeat(50);
      render(<ExplanationPanel {...defaultProps} explanationText={longText} isOpen={true} />);
      
      // Use getAllByText to find the paragraph element specifically
      const elements = screen.getAllByText((content, element) => {
        return element?.textContent === longText;
      });
      
      // Should find at least one element (the <p> tag)
      expect(elements.length).toBeGreaterThan(0);
      expect(elements[0]).toBeInTheDocument();
    });

    it('handles special characters in explanation', () => {
      const specialText = 'Tal med specialtegn: ½ × ÷ ± ≠ ≈ ≤ ≥ ∞';
      render(<ExplanationPanel {...defaultProps} explanationText={specialText} isOpen={true} />);
      
      expect(screen.getByText(specialText)).toBeInTheDocument();
    });

    it('handles missing callbacks gracefully', async () => {
      const user = userEvent.setup();
      render(<ExplanationPanel {...defaultProps} />);
      
      // Should not throw when clicking without callbacks
      const button = screen.getByRole('button', { name: /vis forklaring/i });
      await expect(user.click(button)).resolves.not.toThrow();
    });
  });
});

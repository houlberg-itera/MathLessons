/**
 * Test Utilities
 * 
 * Custom render functions and test helpers
 */

import { ReactElement, ReactNode } from 'react';
import { render, RenderOptions } from '@testing-library/react';
import type { Lesson } from '@/types';
import type { 
  MultipleChoiceQuestion, 
  FillBlankQuestion, 
  DragDropQuestion,
  NumberInputQuestion 
} from '@/types/exercise.types';

// ============================================================================
// CUSTOM RENDER
// ============================================================================

interface CustomRenderOptions extends Omit<RenderOptions, 'wrapper'> {
  locale?: string;
}

/**
 * Custom render function with providers
 */
export function renderWithProviders(
  ui: ReactElement,
  options?: CustomRenderOptions
) {
  const { locale = 'da', ...renderOptions } = options || {};

  function Wrapper({ children }: { children: ReactNode }) {
    // In a real app, you would wrap with NextIntlClientProvider, etc.
    // For tests, we're mocking these so we can keep it simple
    return <>{children}</>;
  }

  return render(ui, { wrapper: Wrapper, ...renderOptions });
}

// Re-export everything from testing library
export * from '@testing-library/react';
export { renderWithProviders as render };

// ============================================================================
// MOCK DATA FACTORIES
// ============================================================================

/**
 * Create a mock lesson
 */
export function createMockLesson(overrides?: Partial<Lesson>): Lesson {
  return {
    id: 1,
    title: 'Tælling til 10',
    description: 'Lær at tælle fra 1 til 10',
    topic: 'Tælling',
    difficulty: 'beginner',
    grade_level: 1,
    order_index: 1,
    estimated_time: 300,
    created_at: '2024-01-01T00:00:00Z',
    updated_at: '2024-01-01T00:00:00Z',
    ...overrides,
  };
}

/**
 * Create a mock user
 */
export function createMockUser(overrides?: any) {
  return {
    id: 'user-123',
    name: 'Test Bruger',
    email: 'test@example.com',
    gradeLevel: 1,
    points: 150,
    streak: 5,
    ...overrides,
  };
}

/**
 * Create a mock multiple choice question
 */
export function createMockMultipleChoiceQuestion(
  overrides?: Partial<MultipleChoiceQuestion>
): MultipleChoiceQuestion {
  return {
    question: 'Hvor mange æbler er der?',
    options: ['2', '3', '4', '5'],
    imageUrl: '/images/apples.png',
    ...overrides,
  };
}

/**
 * Create a mock fill-in-the-blank question
 */
export function createMockFillBlankQuestion(
  overrides?: Partial<FillBlankQuestion>
): FillBlankQuestion {
  return {
    template: '2 + 2 = ___',
    placeholder: 'Indtast svar',
    ...overrides,
  };
}

/**
 * Create a mock drag-drop question
 */
export function createMockDragDropQuestion(
  overrides?: Partial<DragDropQuestion>
): DragDropQuestion {
  return {
    instruction: 'Træk tallene til de rigtige pladser',
    items: [
      { id: 'item1', label: '1', content: '1' },
      { id: 'item2', label: '2', content: '2' },
    ],
    zones: [
      { id: 'zone1', label: 'Første plads' },
      { id: 'zone2', label: 'Anden plads' },
    ],
    ...overrides,
  };
}

/**
 * Create a mock number input question
 */
export function createMockNumberInputQuestion(
  overrides?: Partial<NumberInputQuestion>
): NumberInputQuestion {
  return {
    question: 'Hvad er 5 + 3?',
    placeholder: 'Indtast tal',
    min: 0,
    max: 100,
    acceptableRange: 0,
    ...overrides,
  };
}

/**
 * Create mock completion stats
 */
export function createMockCompletionStats(overrides?: any) {
  return {
    score: 85,
    stars: 2,
    pointsEarned: 150,
    timeSpent: 180,
    correctCount: 8,
    totalCount: 10,
    ...overrides,
  };
}

// ============================================================================
// TEST HELPERS
// ============================================================================

/**
 * Wait for an element to be removed from the DOM
 */
export async function waitForRemoval(callback: () => void) {
  await new Promise((resolve) => setTimeout(resolve, 0));
  callback();
}

/**
 * Simulate user typing with delay
 */
export function typeWithDelay(input: HTMLElement, text: string) {
  return new Promise<void>((resolve) => {
    let i = 0;
    const interval = setInterval(() => {
      if (i < text.length) {
        input.dispatchEvent(
          new Event('input', { bubbles: true })
        );
        i++;
      } else {
        clearInterval(interval);
        resolve();
      }
    }, 10);
  });
}

/**
 * Check if element has specific Tailwind class
 */
export function hasClass(element: HTMLElement, className: string): boolean {
  return element.classList.contains(className);
}

/**
 * Get computed color of element
 */
export function getComputedColor(element: HTMLElement): string {
  return window.getComputedStyle(element).color;
}

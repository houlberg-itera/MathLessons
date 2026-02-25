/**
 * Unit tests for exercise-utils.ts
 */

import { describe, it, expect } from 'vitest';
import {
  validateMultipleChoice,
  validateFillBlank,
  validateDragDrop,
  validateNumberInput,
  validateVisual,
  validateAnswer,
  calculatePointsEarned,
  calculateScore,
  calculateStars,
  formatTimeSpent,
  parseMultipleChoiceAnswer,
  parseFillBlankAnswer,
  parseDragDropAnswer,
  parseNumberInputAnswer,
  calculateProgress,
  isSpeedBonus,
  isPerfectScore,
} from '@/lib/exercise-utils';

import {
  mockMultipleChoiceQuestion,
  mockMultipleChoiceCorrectAnswer,
  mockFillBlankQuestion,
  mockFillBlankCorrectAnswer,
  mockFillBlankCorrectAnswerMultiple,
  mockDragDropQuestion,
  mockDragDropCorrectAnswer,
  mockNumberInputQuestion,
  mockNumberInputQuestionWithRange,
  mockNumberInputCorrectAnswer,
  mockVisualQuestion,
  mockVisualCorrectAnswer,
  mockVisualCorrectAnswerData,
} from '@/__tests__/mockData';

// ============================================================================
// ANSWER VALIDATION TESTS
// ============================================================================

describe('validateMultipleChoice', () => {
  it('should return true for correct answer', () => {
    const answer = { index: 1, value: '4' };
    expect(validateMultipleChoice(mockMultipleChoiceQuestion, answer, mockMultipleChoiceCorrectAnswer)).toBe(true);
  });

  it('should return false for incorrect answer', () => {
    const answer = { index: 0, value: '3' };
    expect(validateMultipleChoice(mockMultipleChoiceQuestion, answer, mockMultipleChoiceCorrectAnswer)).toBe(false);
  });

  it('should return false for correct value but wrong index', () => {
    const answer = { index: 2, value: '4' };
    expect(validateMultipleChoice(mockMultipleChoiceQuestion, answer, mockMultipleChoiceCorrectAnswer)).toBe(false);
  });
});

describe('validateFillBlank', () => {
  it('should return true for exact match', () => {
    const answer = { value: 'København' };
    expect(validateFillBlank(mockFillBlankQuestion, answer, mockFillBlankCorrectAnswer)).toBe(true);
  });

  it('should return true for case-insensitive match', () => {
    const answer = { value: 'københavn' };
    expect(validateFillBlank(mockFillBlankQuestion, answer, mockFillBlankCorrectAnswer)).toBe(true);
  });

  it('should return true after trimming whitespace', () => {
    const answer = { value: '  København  ' };
    expect(validateFillBlank(mockFillBlankQuestion, answer, mockFillBlankCorrectAnswer)).toBe(true);
  });

  it('should return false for incorrect answer', () => {
    const answer = { value: 'Oslo' };
    expect(validateFillBlank(mockFillBlankQuestion, answer, mockFillBlankCorrectAnswer)).toBe(false);
  });

  it('should handle multiple correct answers', () => {
    const answer1 = { value: 'København' };
    const answer2 = { value: 'copenhagen' };
    const answer3 = { value: 'kobenhavn' };
    
    expect(validateFillBlank(mockFillBlankQuestion, answer1, mockFillBlankCorrectAnswerMultiple)).toBe(true);
    expect(validateFillBlank(mockFillBlankQuestion, answer2, mockFillBlankCorrectAnswerMultiple)).toBe(true);
    expect(validateFillBlank(mockFillBlankQuestion, answer3, mockFillBlankCorrectAnswerMultiple)).toBe(true);
  });
});

describe('validateDragDrop', () => {
  it('should return true for all correct pairs', () => {
    const answer = {
      pairs: [
        { itemId: 'item-1', zoneId: 'zone-1' },
        { itemId: 'item-2', zoneId: 'zone-2' },
      ],
    };
    expect(validateDragDrop(mockDragDropQuestion, answer, mockDragDropCorrectAnswer)).toBe(true);
  });

  it('should return true even if pairs are in different order', () => {
    const answer = {
      pairs: [
        { itemId: 'item-2', zoneId: 'zone-2' },
        { itemId: 'item-1', zoneId: 'zone-1' },
      ],
    };
    expect(validateDragDrop(mockDragDropQuestion, answer, mockDragDropCorrectAnswer)).toBe(true);
  });

  it('should return false if pairs are swapped', () => {
    const answer = {
      pairs: [
        { itemId: 'item-1', zoneId: 'zone-2' },
        { itemId: 'item-2', zoneId: 'zone-1' },
      ],
    };
    expect(validateDragDrop(mockDragDropQuestion, answer, mockDragDropCorrectAnswer)).toBe(false);
  });

  it('should return false if missing pairs', () => {
    const answer = {
      pairs: [{ itemId: 'item-1', zoneId: 'zone-1' }],
    };
    expect(validateDragDrop(mockDragDropQuestion, answer, mockDragDropCorrectAnswer)).toBe(false);
  });
});

describe('validateNumberInput', () => {
  it('should return true for exact match', () => {
    const answer = { value: 15 };
    expect(validateNumberInput(mockNumberInputQuestion, answer, mockNumberInputCorrectAnswer)).toBe(true);
  });

  it('should return false for incorrect answer', () => {
    const answer = { value: 20 };
    expect(validateNumberInput(mockNumberInputQuestion, answer, mockNumberInputCorrectAnswer)).toBe(false);
  });

  it('should accept answers within acceptable range', () => {
    const correctAnswer = { value: 100 };
    const answer1 = { value: 98 }; // Within 5
    const answer2 = { value: 102 }; // Within 5
    const answer3 = { value: 94 }; // Outside 5
    
    expect(validateNumberInput(mockNumberInputQuestionWithRange, answer1, correctAnswer)).toBe(true);
    expect(validateNumberInput(mockNumberInputQuestionWithRange, answer2, correctAnswer)).toBe(true);
    expect(validateNumberInput(mockNumberInputQuestionWithRange, answer3, correctAnswer)).toBe(false);
  });
});

describe('validateVisual', () => {
  it('should return true for correct numeric value', () => {
    const answer = { data: 3 };
    expect(validateVisual(mockVisualQuestion, answer, mockVisualCorrectAnswer)).toBe(true);
  });

  it('should handle both value and data formats', () => {
    const answer = { data: 3 };
    expect(validateVisual(mockVisualQuestion, answer, mockVisualCorrectAnswer)).toBe(true);
    expect(validateVisual(mockVisualQuestion, answer, mockVisualCorrectAnswerData)).toBe(true);
  });

  it('should return false for incorrect value', () => {
    const answer = { data: 5 };
    expect(validateVisual(mockVisualQuestion, answer, mockVisualCorrectAnswer)).toBe(false);
  });

  it('should handle complex object comparison', () => {
    const question = { ...mockVisualQuestion };
    const answer = { data: { x: 1, y: 2 } };
    const correctAnswer = { value: { x: 1, y: 2 } };
    const incorrectAnswer = { value: { x: 2, y: 1 } };
    
    expect(validateVisual(question, answer, correctAnswer)).toBe(true);
    expect(validateVisual(question, answer, incorrectAnswer)).toBe(false);
  });
});

describe('validateAnswer', () => {
  it('should validate multiple choice correctly', () => {
    const answer = { index: 1, value: '4' };
    expect(validateAnswer('multiple_choice', mockMultipleChoiceQuestion, answer, mockMultipleChoiceCorrectAnswer)).toBe(true);
  });

  it('should validate fill blank correctly', () => {
    const answer = { value: 'københavn' };
    expect(validateAnswer('fill_blank', mockFillBlankQuestion, answer, mockFillBlankCorrectAnswer)).toBe(true);
  });

  it('should return false for unknown type', () => {
    const answer = { value: 'test' };
    expect(validateAnswer('unknown_type' as any, mockFillBlankQuestion, answer, mockFillBlankCorrectAnswer)).toBe(false);
  });
});

// ============================================================================
// SCORING TESTS
// ============================================================================

describe('calculatePointsEarned', () => {
  it('should return 0 for incorrect answer', () => {
    expect(calculatePointsEarned(10, false, 1, 0)).toBe(0);
  });

  it('should return full points for correct answer on first attempt with no hints', () => {
    expect(calculatePointsEarned(10, true, 1, 0)).toBe(10);
  });

  it('should reduce points by 20% for second attempt', () => {
    expect(calculatePointsEarned(10, true, 2, 0)).toBe(8);
  });

  it('should reduce points by 40% for third attempt', () => {
    expect(calculatePointsEarned(10, true, 3, 0)).toBe(6);
  });

  it('should reduce points by 10% per hint', () => {
    expect(calculatePointsEarned(10, true, 1, 1)).toBe(9);
    expect(calculatePointsEarned(10, true, 1, 2)).toBe(8);
  });

  it('should cap hint penalty at 30%', () => {
    expect(calculatePointsEarned(10, true, 1, 5)).toBe(7); // Max 30% penalty
  });

  it('should combine attempt and hint penalties', () => {
    expect(calculatePointsEarned(10, true, 2, 1)).toBe(7); // 80% * 90% = 72%
  });

  it('should never return less than 1 point for correct answer', () => {
    expect(calculatePointsEarned(2, true, 3, 5)).toBeGreaterThanOrEqual(1);
  });
});

describe('calculateScore', () => {
  it('should calculate percentage correctly', () => {
    expect(calculateScore(50, 100)).toBe(50);
    expect(calculateScore(75, 100)).toBe(75);
  });

  it('should return 0 if max points is 0', () => {
    expect(calculateScore(10, 0)).toBe(0);
  });

  it('should round to nearest integer', () => {
    expect(calculateScore(7, 10)).toBe(70);
    expect(calculateScore(8, 10)).toBe(80);
  });

  it('should handle perfect score', () => {
    expect(calculateScore(100, 100)).toBe(100);
  });
});

describe('calculateStars', () => {
  it('should return 3 stars for 90-100% with 0-1 hints', () => {
    expect(calculateStars(90, 0)).toBe(3);
    expect(calculateStars(95, 1)).toBe(3);
    expect(calculateStars(100, 1)).toBe(3);
  });

  it('should return 2 stars for 90-100% with 2+ hints', () => {
    expect(calculateStars(90, 2)).toBe(2);
    expect(calculateStars(100, 3)).toBe(2);
  });

  it('should return 2 stars for 70-89% regardless of hints', () => {
    expect(calculateStars(70, 0)).toBe(2);
    expect(calculateStars(85, 5)).toBe(2);
  });

  it('should return 1 star for 50-69%', () => {
    expect(calculateStars(50, 0)).toBe(1);
    expect(calculateStars(69, 0)).toBe(1);
  });

  it('should return 0 stars for <50%', () => {
    expect(calculateStars(49, 0)).toBe(0);
    expect(calculateStars(0, 0)).toBe(0);
  });
});

// ============================================================================
// TIME FORMATTING TESTS
// ============================================================================

describe('formatTimeSpent', () => {
  it('should format seconds only for < 60 seconds', () => {
    expect(formatTimeSpent(45)).toBe('45 sek');
    expect(formatTimeSpent(10)).toBe('10 sek');
  });

  it('should format minutes only when seconds is 0', () => {
    expect(formatTimeSpent(60)).toBe('1 min');
    expect(formatTimeSpent(180)).toBe('3 min');
  });

  it('should format minutes and seconds', () => {
    expect(formatTimeSpent(90)).toBe('1 min 30 sek');
    expect(formatTimeSpent(125)).toBe('2 min 5 sek');
  });
});

// ============================================================================
// ANSWER PARSING TESTS
// ============================================================================

describe('parseMultipleChoiceAnswer', () => {
  const options = ['A', 'B', 'C', 'D'];

  it('should handle numeric index', () => {
    const result = parseMultipleChoiceAnswer(2, options);
    expect(result).toEqual({ index: 2, value: 'C' });
  });

  it('should handle string value', () => {
    const result = parseMultipleChoiceAnswer('B', options);
    expect(result).toEqual({ index: 1, value: 'B' });
  });
});

describe('parseFillBlankAnswer', () => {
  it('should trim whitespace', () => {
    const result = parseFillBlankAnswer('  test  ');
    expect(result).toEqual({ value: 'test' });
  });
});

describe('parseDragDropAnswer', () => {
  it('should convert mappings to pairs', () => {
    const mappings = { 'item-1': 'zone-1', 'item-2': 'zone-2' };
    const result = parseDragDropAnswer(mappings);
    expect(result.pairs).toHaveLength(2);
    expect(result.pairs).toContainEqual({ itemId: 'item-1', zoneId: 'zone-1' });
    expect(result.pairs).toContainEqual({ itemId: 'item-2', zoneId: 'zone-2' });
  });
});

describe('parseNumberInputAnswer', () => {
  it('should wrap value in object', () => {
    const result = parseNumberInputAnswer(42);
    expect(result).toEqual({ value: 42 });
  });
});

// ============================================================================
// PROGRESS CALCULATION TESTS
// ============================================================================

describe('calculateProgress', () => {
  it('should calculate percentage correctly', () => {
    expect(calculateProgress(5, 10)).toBe(50);
    expect(calculateProgress(3, 4)).toBe(75);
  });

  it('should return 0 if total is 0', () => {
    expect(calculateProgress(5, 0)).toBe(0);
  });

  it('should round to nearest integer', () => {
    expect(calculateProgress(2, 3)).toBe(67);
  });
});

describe('isSpeedBonus', () => {
  it('should return true if completed within 75% of estimated time', () => {
    expect(isSpeedBonus(60, 100)).toBe(true); // 60 <= 75
    expect(isSpeedBonus(75, 100)).toBe(true);
  });

  it('should return false if took longer than 75% of estimated time', () => {
    expect(isSpeedBonus(76, 100)).toBe(false);
    expect(isSpeedBonus(100, 100)).toBe(false);
  });
});

describe('isPerfectScore', () => {
  it('should return true for perfect performance', () => {
    expect(isPerfectScore(5, 5, 5, 0)).toBe(true);
  });

  it('should return false if not all correct', () => {
    expect(isPerfectScore(4, 5, 4, 0)).toBe(false);
  });

  it('should return false if multiple attempts used', () => {
    expect(isPerfectScore(5, 5, 7, 0)).toBe(false);
  });

  it('should return false if hints were used', () => {
    expect(isPerfectScore(5, 5, 5, 1)).toBe(false);
  });
});

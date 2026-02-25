/**
 * Tests for Exercise Utility Functions
 */

import { describe, it, expect } from 'vitest';
import {
  validateMultipleChoice,
  validateFillBlank,
  validateDragDrop,
  validateNumberInput,
  validateVisual,
  calculatePointsEarned,
  calculateScore,
  calculateStars,
  formatTimeSpent,
} from './exercise-utils';
import type {
  MultipleChoiceQuestion,
  MultipleChoiceAnswer,
  FillBlankQuestion,
  FillBlankAnswer,
  DragDropQuestion,
  DragDropAnswer,
  NumberInputQuestion,
  NumberInputAnswer,
  VisualQuestion,
  VisualAnswer,
} from '@/types/exercise.types';

describe('Exercise Utils - Answer Validation', () => {
  describe('validateMultipleChoice', () => {
    const question: MultipleChoiceQuestion = {
      question: 'Hvad er 2 + 2?',
      options: ['3', '4', '5', '6'],
    };

    it('validates correct answer', () => {
      const answer: MultipleChoiceAnswer = { index: 1 };
      const correctAnswer = { index: 1, value: '4' };
      
      expect(validateMultipleChoice(question, answer, correctAnswer)).toBe(true);
    });

    it('rejects incorrect answer', () => {
      const answer: MultipleChoiceAnswer = { index: 0 };
      const correctAnswer = { index: 1, value: '4' };
      
      expect(validateMultipleChoice(question, answer, correctAnswer)).toBe(false);
    });
  });

  describe('validateFillBlank', () => {
    const question: FillBlankQuestion = {
      template: '2 + 2 = ___',
      placeholder: 'Svar',
    };

    it('validates correct answer (case insensitive)', () => {
      const answer: FillBlankAnswer = { value: 'fire' };
      const correctAnswer = { value: 'Fire' };
      
      expect(validateFillBlank(question, answer, correctAnswer)).toBe(true);
    });

    it('validates correct answer with trimming', () => {
      const answer: FillBlankAnswer = { value: '  fire  ' };
      const correctAnswer = { value: 'fire' };
      
      expect(validateFillBlank(question, answer, correctAnswer)).toBe(true);
    });

    it('validates against multiple correct answers', () => {
      const answer: FillBlankAnswer = { value: '4' };
      const correctAnswer = { values: ['fire', '4'] };
      
      expect(validateFillBlank(question, answer, correctAnswer)).toBe(true);
    });

    it('rejects incorrect answer', () => {
      const answer: FillBlankAnswer = { value: 'tre' };
      const correctAnswer = { value: 'fire' };
      
      expect(validateFillBlank(question, answer, correctAnswer)).toBe(false);
    });
  });

  describe('validateDragDrop', () => {
    const question: DragDropQuestion = {
      instruction: 'Match tallene',
      items: [
        { id: 'item1', label: '1', content: '1' },
        { id: 'item2', label: '2', content: '2' },
      ],
      zones: [
        { id: 'zone1', label: 'Første' },
        { id: 'zone2', label: 'Anden' },
      ],
    };

    it('validates correct pairing', () => {
      const answer: DragDropAnswer = {
        pairs: [
          { itemId: 'item1', zoneId: 'zone1' },
          { itemId: 'item2', zoneId: 'zone2' },
        ],
      };
      const correctAnswer = {
        pairs: [
          { itemId: 'item1', zoneId: 'zone1' },
          { itemId: 'item2', zoneId: 'zone2' },
        ],
      };
      
      expect(validateDragDrop(question, answer, correctAnswer)).toBe(true);
    });

    it('rejects incorrect pairing', () => {
      const answer: DragDropAnswer = {
        pairs: [
          { itemId: 'item1', zoneId: 'zone2' },
          { itemId: 'item2', zoneId: 'zone1' },
        ],
      };
      const correctAnswer = {
        pairs: [
          { itemId: 'item1', zoneId: 'zone1' },
          { itemId: 'item2', zoneId: 'zone2' },
        ],
      };
      
      expect(validateDragDrop(question, answer, correctAnswer)).toBe(false);
    });

    it('rejects incomplete pairing', () => {
      const answer: DragDropAnswer = {
        pairs: [{ itemId: 'item1', zoneId: 'zone1' }],
      };
      const correctAnswer = {
        pairs: [
          { itemId: 'item1', zoneId: 'zone1' },
          { itemId: 'item2', zoneId: 'zone2' },
        ],
      };
      
      expect(validateDragDrop(question, answer, correctAnswer)).toBe(false);
    });
  });

  describe('validateNumberInput', () => {
    const question: NumberInputQuestion = {
      question: 'Hvad er 5 + 3?',
      placeholder: 'Indtast tal',
      acceptableRange: 0,
    };

    it('validates exact answer', () => {
      const answer: NumberInputAnswer = { value: 8 };
      const correctAnswer = { value: 8 };
      
      expect(validateNumberInput(question, answer, correctAnswer)).toBe(true);
    });

    it('validates answer within acceptable range', () => {
      const questionWithRange: NumberInputQuestion = {
        ...question,
        acceptableRange: 1,
      };
      const answer: NumberInputAnswer = { value: 9 };
      const correctAnswer = { value: 8 };
      
      expect(validateNumberInput(questionWithRange, answer, correctAnswer)).toBe(true);
    });

    it('rejects answer outside acceptable range', () => {
      const answer: NumberInputAnswer = { value: 10 };
      const correctAnswer = { value: 8 };
      
      expect(validateNumberInput(question, answer, correctAnswer)).toBe(false);
    });
  });

  describe('validateVisual', () => {
    const question: VisualQuestion = {
      instruction: 'Peg på formen',
      visualType: 'shape-select',
    };

    it('validates simple value match', () => {
      const answer: VisualAnswer = { data: 'circle' };
      const correctAnswer = { value: 'circle' };
      
      expect(validateVisual(question, answer, correctAnswer)).toBe(true);
    });

    it('validates numeric value match', () => {
      const answer: VisualAnswer = { data: 5 };
      const correctAnswer = { value: 5 };
      
      expect(validateVisual(question, answer, correctAnswer)).toBe(true);
    });

    it('validates complex object match', () => {
      const answer: VisualAnswer = { data: { count: 3, color: 'red' } };
      const correctAnswer = { value: { count: 3, color: 'red' } };
      
      expect(validateVisual(question, answer, correctAnswer)).toBe(true);
    });

    it('handles data format from database', () => {
      const answer: VisualAnswer = { data: 'square' };
      const correctAnswer = { data: 'square' };
      
      expect(validateVisual(question, answer, correctAnswer)).toBe(true);
    });

    it('rejects incorrect value', () => {
      const answer: VisualAnswer = { data: 'circle' };
      const correctAnswer = { value: 'square' };
      
      expect(validateVisual(question, answer, correctAnswer)).toBe(false);
    });
  });
});

describe('Exercise Utils - Scoring', () => {
  describe('calculatePointsEarned', () => {
    it('returns 0 for incorrect answer', () => {
      expect(calculatePointsEarned(100, false, 1, 0)).toBe(0);
    });

    it('returns full points for first attempt with no hints', () => {
      expect(calculatePointsEarned(100, true, 1, 0)).toBe(100);
    });

    it('reduces points by 20% for second attempt', () => {
      expect(calculatePointsEarned(100, true, 2, 0)).toBe(80);
    });

    it('reduces points by 40% for third attempt', () => {
      expect(calculatePointsEarned(100, true, 3, 0)).toBe(60);
    });

    it('reduces points by 10% per hint', () => {
      expect(calculatePointsEarned(100, true, 1, 1)).toBe(90);
      expect(calculatePointsEarned(100, true, 1, 2)).toBe(80);
    });

    it('caps hint penalty at 30%', () => {
      expect(calculatePointsEarned(100, true, 1, 5)).toBe(70);
    });

    it('combines attempt and hint penalties', () => {
      expect(calculatePointsEarned(100, true, 2, 1)).toBe(72); // 80% * 90% = 72%
    });

    it('returns minimum of 1 point', () => {
      expect(calculatePointsEarned(5, true, 3, 3)).toBeGreaterThanOrEqual(1);
    });
  });

  describe('calculateScore', () => {
    it('calculates correct percentage', () => {
      expect(calculateScore(80, 100)).toBe(80);
    });

    it('rounds to nearest integer', () => {
      expect(calculateScore(85, 100)).toBe(85);
      expect(calculateScore(87, 100)).toBe(87);
    });

    it('handles partial completion', () => {
      expect(calculateScore(50, 100)).toBe(50);
    });

    it('returns 0 when max is 0', () => {
      expect(calculateScore(0, 0)).toBe(0);
    });

    it('handles perfect score', () => {
      expect(calculateScore(100, 100)).toBe(100);
    });

    it('handles scores over 100%', () => {
      expect(calculateScore(150, 100)).toBe(150);
    });
  });

  describe('calculateStars', () => {
    it('awards 3 stars for 90%+ score with 0-1 hints', () => {
      expect(calculateStars(90, 0)).toBe(3);
      expect(calculateStars(95, 1)).toBe(3);
      expect(calculateStars(100, 0)).toBe(3);
    });

    it('awards 2 stars for 90%+ score with 2+ hints', () => {
      expect(calculateStars(90, 2)).toBe(2);
      expect(calculateStars(95, 3)).toBe(2);
    });

    it('awards 2 stars for 70-89% score', () => {
      expect(calculateStars(70, 0)).toBe(2);
      expect(calculateStars(85, 2)).toBe(2);
    });

    it('awards 1 star for 50-69% score', () => {
      expect(calculateStars(50, 0)).toBe(1);
      expect(calculateStars(65, 5)).toBe(1);
    });

    it('awards 0 stars for <50% score', () => {
      expect(calculateStars(49, 0)).toBe(0);
      expect(calculateStars(25, 0)).toBe(0);
      expect(calculateStars(0, 0)).toBe(0);
    });
  });
});

describe('Exercise Utils - Time Formatting', () => {
  describe('formatTimeSpent', () => {
    it('formats seconds only for times under 1 minute', () => {
      expect(formatTimeSpent(30)).toBe('30 sek');
      expect(formatTimeSpent(45)).toBe('45 sek');
      expect(formatTimeSpent(59)).toBe('59 sek');
    });

    it('formats minutes only when seconds are 0', () => {
      expect(formatTimeSpent(60)).toBe('1 min');
      expect(formatTimeSpent(120)).toBe('2 min');
      expect(formatTimeSpent(300)).toBe('5 min');
    });

    it('formats minutes and seconds', () => {
      expect(formatTimeSpent(65)).toBe('1 min 5 sek');
      expect(formatTimeSpent(125)).toBe('2 min 5 sek');
      expect(formatTimeSpent(185)).toBe('3 min 5 sek');
    });

    it('handles zero seconds', () => {
      expect(formatTimeSpent(0)).toBe('0 sek');
    });

    it('formats large durations correctly', () => {
      expect(formatTimeSpent(600)).toBe('10 min');
      expect(formatTimeSpent(665)).toBe('11 min 5 sek');
    });
  });
});

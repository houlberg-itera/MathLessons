/**
 * Unit tests for lib/utils.ts
 */

import { describe, it, expect, vi, beforeEach } from 'vitest';
import {
  cn,
  formatNumber,
  calculatePercentage,
  formatTime,
  shuffleArray,
  randomInt,
  getGradeColor,
  calculateStreak,
  getAchievementBadge,
  isValidEmail,
  sleep,
} from '@/lib/utils';

describe('cn', () => {
  it('should merge class names', () => {
    expect(cn('class1', 'class2')).toBe('class1 class2');
  });

  it('should handle conditional classes', () => {
    expect(cn('base', false && 'conditional', 'other')).toBe('base other');
  });

  it('should merge tailwind classes with conflict resolution', () => {
    expect(cn('p-4', 'p-8')).toBe('p-8');
  });

  it('should handle array of classes', () => {
    expect(cn(['class1', 'class2'])).toBe('class1 class2');
  });
});

describe('formatNumber', () => {
  it('should format numbers with Danish locale', () => {
    const result = formatNumber(1234);
    expect(result).toBe('1.234'); // Danish format uses period for thousands
  });

  it('should handle zero', () => {
    expect(formatNumber(0)).toBe('0');
  });

  it('should handle negative numbers', () => {
    const result = formatNumber(-1234);
    expect(result).toContain('1.234');
  });
});

describe('calculatePercentage', () => {
  it('should calculate percentage correctly', () => {
    expect(calculatePercentage(50, 100)).toBe(50);
    expect(calculatePercentage(1, 4)).toBe(25);
  });

  it('should return 0 when total is 0', () => {
    expect(calculatePercentage(10, 0)).toBe(0);
  });

  it('should round to nearest integer', () => {
    expect(calculatePercentage(2, 3)).toBe(67);
    expect(calculatePercentage(1, 3)).toBe(33);
  });

  it('should handle zero value', () => {
    expect(calculatePercentage(0, 100)).toBe(0);
  });
});

describe('formatTime', () => {
  it('should format seconds only', () => {
    expect(formatTime(45)).toBe('0:45');
    expect(formatTime(9)).toBe('0:09');
  });

  it('should format minutes and seconds', () => {
    expect(formatTime(90)).toBe('1:30');
    expect(formatTime(125)).toBe('2:05');
  });

  it('should handle exactly 60 seconds', () => {
    expect(formatTime(60)).toBe('1:00');
  });

  it('should handle large values', () => {
    expect(formatTime(3661)).toBe('61:01');
  });
});

describe('shuffleArray', () => {
  beforeEach(() => {
    // Seed random for consistent testing
    vi.spyOn(Math, 'random').mockReturnValue(0.5);
  });

  it('should not modify original array', () => {
    const original = [1, 2, 3, 4, 5];
    const shuffled = shuffleArray(original);
    expect(original).toEqual([1, 2, 3, 4, 5]);
  });

  it('should return array with same length', () => {
    const arr = [1, 2, 3, 4, 5];
    expect(shuffleArray(arr)).toHaveLength(5);
  });

  it('should contain all original elements', () => {
    const arr = [1, 2, 3, 4, 5];
    const shuffled = shuffleArray(arr);
    expect(shuffled.sort()).toEqual([1, 2, 3, 4, 5]);
  });

  it('should handle empty array', () => {
    expect(shuffleArray([])).toEqual([]);
  });

  it('should handle single element', () => {
    expect(shuffleArray([1])).toEqual([1]);
  });
});

describe('randomInt', () => {
  it('should return integer within range', () => {
    for (let i = 0; i < 100; i++) {
      const result = randomInt(1, 10);
      expect(result).toBeGreaterThanOrEqual(1);
      expect(result).toBeLessThanOrEqual(10);
      expect(Number.isInteger(result)).toBe(true);
    }
  });

  it('should handle min equal to max', () => {
    expect(randomInt(5, 5)).toBe(5);
  });

  it('should handle negative numbers', () => {
    const result = randomInt(-10, -5);
    expect(result).toBeGreaterThanOrEqual(-10);
    expect(result).toBeLessThanOrEqual(-5);
  });
});

describe('getGradeColor', () => {
  it('should return colors for grade 1', () => {
    const colors = getGradeColor(1);
    expect(colors).toHaveProperty('primary');
    expect(colors).toHaveProperty('secondary');
    expect(colors).toHaveProperty('accent');
    expect(colors).toHaveProperty('bg');
  });

  it('should return colors for all grades 1-5', () => {
    for (let grade = 1; grade <= 5; grade++) {
      const colors = getGradeColor(grade);
      expect(colors).toBeDefined();
      expect(colors.primary).toBeTruthy();
    }
  });

  it('should return grade 1 colors as default for invalid grade', () => {
    const invalidGradeColors = getGradeColor(99);
    const grade1Colors = getGradeColor(1);
    expect(invalidGradeColors).toEqual(grade1Colors);
  });
});

describe('calculateStreak', () => {
  it('should return 0 for same day (today)', () => {
    const today = new Date();
    expect(calculateStreak(today)).toBe(0);
  });

  it('should return 1 for yesterday', () => {
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    expect(calculateStreak(yesterday)).toBe(1);
  });

  it('should return 0 for dates more than 1 day ago', () => {
    const twoDaysAgo = new Date();
    twoDaysAgo.setDate(twoDaysAgo.getDate() - 2);
    expect(calculateStreak(twoDaysAgo)).toBe(0);
  });
});

describe('getAchievementBadge', () => {
  it('should return gold badge for 1000+ points', () => {
    expect(getAchievementBadge(1000)).toContain('Guldmester');
    expect(getAchievementBadge(5000)).toContain('Guldmester');
  });

  it('should return silver badge for 500-999 points', () => {
    expect(getAchievementBadge(500)).toContain('Sølvstjerne');
    expect(getAchievementBadge(999)).toContain('Sølvstjerne');
  });

  it('should return bronze badge for 100-499 points', () => {
    expect(getAchievementBadge(100)).toContain('Bronzenybegynder');
    expect(getAchievementBadge(499)).toContain('Bronzenybegynder');
  });

  it('should return starter badge for <100 points', () => {
    expect(getAchievementBadge(0)).toContain('Lige startet');
    expect(getAchievementBadge(99)).toContain('Lige startet');
  });
});

describe('isValidEmail', () => {
  it('should return true for valid emails', () => {
    expect(isValidEmail('test@example.com')).toBe(true);
    expect(isValidEmail('user.name@domain.co.uk')).toBe(true);
    expect(isValidEmail('email+tag@test.org')).toBe(true);
  });

  it('should return false for invalid emails', () => {
    expect(isValidEmail('invalid')).toBe(false);
    expect(isValidEmail('no@domain')).toBe(false);
    expect(isValidEmail('@nodomain.com')).toBe(false);
    expect(isValidEmail('spaces in@email.com')).toBe(false);
  });

  it('should return false for empty string', () => {
    expect(isValidEmail('')).toBe(false);
  });
});

describe('sleep', () => {
  it('should resolve after specified milliseconds', async () => {
    const start = Date.now();
    await sleep(100);
    const elapsed = Date.now() - start;
    expect(elapsed).toBeGreaterThanOrEqual(90); // Allow some margin
  });

  it('should return a promise', () => {
    const result = sleep(10);
    expect(result).toBeInstanceOf(Promise);
  });
});

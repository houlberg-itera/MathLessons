/**
 * Tests for i18n Utility Functions
 */

import { describe, it, expect } from 'vitest';
import {
  formatNumber,
  formatDate,
  formatDuration,
  formatPercentage,
  formatList,
  capitalize,
  getDanishPluralForm,
} from './utils';

describe('i18n Utils - Number Formatting', () => {
  describe('formatNumber', () => {
    it('formats integers with Danish thousand separator', () => {
      expect(formatNumber(1000)).toBe('1.000');
      expect(formatNumber(10000)).toBe('10.000');
      expect(formatNumber(100000)).toBe('100.000');
    });

    it('formats decimals with Danish decimal separator', () => {
      // Note: The actual output depends on Intl implementation
      const result = formatNumber(1234.56);
      expect(result).toMatch(/1\.234/); // Should have dot for thousands
    });

    it('formats currency with DKK', () => {
      const result = formatNumber(100, { style: 'currency' });
      expect(result).toContain('kr'); // Danish currency symbol
    });

    it('respects minimum fraction digits', () => {
      const result = formatNumber(100, { 
        minimumFractionDigits: 2 
      });
      expect(result).toMatch(/100,00/);
    });

    it('respects maximum fraction digits', () => {
      const result = formatNumber(100.12345, { 
        maximumFractionDigits: 2 
      });
      expect(result).toMatch(/100,12/);
    });

    it('can disable grouping', () => {
      const result = formatNumber(1000, { useGrouping: false });
      expect(result).toBe('1000');
    });

    it('handles zero', () => {
      expect(formatNumber(0)).toBe('0');
    });

    it('handles negative numbers', () => {
      const result = formatNumber(-1500);
      expect(result).toContain('1.500');
    });
  });

  describe('formatPercentage', () => {
    it('formats decimal as percentage', () => {
      const result = formatPercentage(0.5);
      expect(result).toMatch(/50/);
      expect(result).toContain('%');
    });

    it('formats with decimal places', () => {
      const result = formatPercentage(0.755);
      expect(result).toMatch(/75[,.]5/);
    });

    it('handles 0%', () => {
      const result = formatPercentage(0);
      expect(result).toContain('0');
    });

    it('handles 100%', () => {
      const result = formatPercentage(1);
      expect(result).toContain('100');
    });
  });
});

describe('i18n Utils - Date Formatting', () => {
  describe('formatDate', () => {
    it('formats date in Danish locale', () => {
      const date = new Date('2024-03-15');
      const result = formatDate(date);
      
      // Danish format typically: DD.MM.YYYY or DD/MM/YYYY
      expect(result).toMatch(/15/);
      expect(result).toMatch(/3|03/);
      expect(result).toMatch(/2024/);
    });

    it('accepts string date', () => {
      const result = formatDate('2024-03-15');
      expect(result).toBeTruthy();
      expect(result).toMatch(/2024/);
    });

    it('accepts timestamp', () => {
      const timestamp = new Date('2024-03-15').getTime();
      const result = formatDate(timestamp);
      expect(result).toBeTruthy();
    });

    it('respects format options', () => {
      const date = new Date('2024-03-15');
      const result = formatDate(date, { 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
      });
      
      expect(result).toBeTruthy();
      expect(result.length).toBeGreaterThan(10); // Long format should be longer
    });
  });
});

describe('i18n Utils - Duration Formatting', () => {
  describe('formatDuration', () => {
    it('formats seconds only', () => {
      expect(formatDuration(30)).toBe('30s');
      expect(formatDuration(45)).toBe('45s');
    });

    it('formats minutes and seconds', () => {
      expect(formatDuration(90)).toBe('1m 30s');
      expect(formatDuration(125)).toBe('2m 5s');
    });

    it('formats hours, minutes, and seconds', () => {
      expect(formatDuration(3665)).toBe('1t 1m 5s');
      expect(formatDuration(7200)).toBe('2t');
    });

    it('omits zero components', () => {
      expect(formatDuration(60)).toBe('1m');
      expect(formatDuration(3600)).toBe('1t');
    });

    it('handles zero', () => {
      expect(formatDuration(0)).toBe('0s');
    });

    it('uses English format when specified', () => {
      expect(formatDuration(3665, 'en')).toBe('1h 1m 5s');
    });
  });
});

describe('i18n Utils - List Formatting', () => {
  describe('formatList', () => {
    it('formats list with conjunction (and)', () => {
      const result = formatList(['æbler', 'pærer', 'bananer']);
      expect(result).toContain('æbler');
      expect(result).toContain('pærer');
      expect(result).toContain('bananer');
      expect(result).toMatch(/og/); // Danish for 'and'
    });

    it('formats list with disjunction (or)', () => {
      const result = formatList(['rød', 'blå', 'grøn'], 'da-DK', 'disjunction');
      expect(result).toContain('rød');
      expect(result).toMatch(/eller/); // Danish for 'or'
    });

    it('handles two items', () => {
      const result = formatList(['æbler', 'pærer']);
      expect(result).toContain('æbler');
      expect(result).toContain('pærer');
    });

    it('handles single item', () => {
      const result = formatList(['æbler']);
      expect(result).toBe('æbler');
    });

    it('handles empty array', () => {
      const result = formatList([]);
      expect(result).toBe('');
    });
  });
});

describe('i18n Utils - Text Utilities', () => {
  describe('capitalize', () => {
    it('capitalizes first letter', () => {
      expect(capitalize('hello')).toBe('Hello');
      expect(capitalize('world')).toBe('World');
    });

    it('handles already capitalized text', () => {
      expect(capitalize('Hello')).toBe('Hello');
    });

    it('handles Danish characters', () => {
      expect(capitalize('ærlig')).toBe('Ærlig');
      expect(capitalize('øl')).toBe('Øl');
      expect(capitalize('åben')).toBe('Åben');
    });

    it('handles empty string', () => {
      expect(capitalize('')).toBe('');
    });

    it('only capitalizes first letter', () => {
      expect(capitalize('hello world')).toBe('Hello world');
    });
  });

  describe('getDanishPluralForm', () => {
    it('returns "one" for count of 1', () => {
      expect(getDanishPluralForm(1)).toBe('one');
    });

    it('returns "other" for count of 0', () => {
      expect(getDanishPluralForm(0)).toBe('other');
    });

    it('returns "other" for count > 1', () => {
      expect(getDanishPluralForm(2)).toBe('other');
      expect(getDanishPluralForm(5)).toBe('other');
      expect(getDanishPluralForm(100)).toBe('other');
    });

    it('handles negative numbers as "other"', () => {
      expect(getDanishPluralForm(-1)).toBe('other');
      expect(getDanishPluralForm(-5)).toBe('other');
    });
  });
});

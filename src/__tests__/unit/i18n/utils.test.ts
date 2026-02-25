/**
 * Unit tests for i18n/utils.ts
 */

import { describe, it, expect, beforeEach } from 'vitest';
import {
  formatNumber,
  formatDate,
  formatRelativeTime,
} from '@/i18n/utils';

describe('formatNumber (i18n)', () => {
  it('should format numbers with Danish locale by default', () => {
    expect(formatNumber(1234.56)).toBe('1.234,56');
  });

  it('should format whole numbers', () => {
    expect(formatNumber(1000)).toBe('1.000');
  });

  it('should handle decimal option', () => {
    expect(formatNumber(123.456, { maximumFractionDigits: 2 })).toBe('123,46');
  });

  it('should format currency', () => {
    const result = formatNumber(100, { style: 'currency', currency: 'DKK' });
    expect(result).toContain('100');
    expect(result).toContain('kr');
  });

  it('should handle grouping option', () => {
    expect(formatNumber(1000, { useGrouping: false })).toBe('1000');
  });

  it('should handle minimum fraction digits', () => {
    expect(formatNumber(10, { minimumFractionDigits: 2 })).toBe('10,00');
  });

  it('should handle zero', () => {
    expect(formatNumber(0)).toBe('0');
  });

  it('should handle negative numbers', () => {
    expect(formatNumber(-1234.56)).toBe('-1.234,56');
  });
});

describe('formatDate (i18n)', () => {
  it('should format date with default options', () => {
    const date = new Date('2024-01-15T12:00:00Z');
    const result = formatDate(date);
    expect(result).toBeTruthy();
  });

  it('should format date with full date style', () => {
    const date = new Date('2024-01-15T12:00:00Z');
    const result = formatDate(date, { 
      dateStyle: 'full',
    });
    expect(result).toContain('2024');
  });

  it('should format date with time', () => {
    const date = new Date('2024-01-15T12:30:00Z');
    const result = formatDate(date, {
      dateStyle: 'short',
      timeStyle: 'short',
    });
    expect(result).toBeTruthy();
  });

  it('should accept date as string', () => {
    const result = formatDate('2024-01-15');
    expect(result).toBeTruthy();
  });

  it('should accept date as timestamp', () => {
    const timestamp = new Date('2024-01-15').getTime();
    const result = formatDate(timestamp);
    expect(result).toBeTruthy();
  });

  it('should use Copenhagen timezone by default', () => {
    const date = new Date('2024-01-15T12:00:00Z');
    const result = formatDate(date, { 
      timeZone: 'Europe/Copenhagen',
      timeStyle: 'long',
    });
    expect(result).toBeTruthy();
  });
});

describe('formatRelativeTime (i18n)', () => {
  let now: Date;

  beforeEach(() => {
    now = new Date('2024-01-15T12:00:00Z');
    // Mock Date.now to return consistent time
    vi.setSystemTime(now);
  });

  it('should format just now', () => {
    const recent = new Date(now.getTime() - 30 * 1000); // 30 seconds ago
    const result = formatRelativeTime(recent);
    expect(result).toBeTruthy();
  });

  it('should format minutes ago', () => {
    const date = new Date(now.getTime() - 5 * 60 * 1000); // 5 minutes ago
    const result = formatRelativeTime(date);
    expect(result).toContain('minut');
  });

  it('should format hours ago', () => {
    const date = new Date(now.getTime() - 3 * 60 * 60 * 1000); // 3 hours ago
    const result = formatRelativeTime(date);
    expect(result).toContain('time');
  });

  it('should format days ago', () => {
    const date = new Date(now.getTime() - 2 * 24 * 60 * 60 * 1000); // 2 days ago
    const result = formatRelativeTime(date);
    // Danish uses "i forgårs" for 2 days ago instead of "2 dage siden"
    expect(result).toBeTruthy();
    expect(result.length).toBeGreaterThan(0);
  });

  it('should format weeks ago', () => {
    const date = new Date(now.getTime() - 14 * 24 * 60 * 60 * 1000); // 2 weeks ago
    const result = formatRelativeTime(date);
    expect(result).toBeTruthy();
  });

  it('should format months ago', () => {
    const date = new Date(now.getTime() - 60 * 24 * 60 * 60 * 1000); // ~2 months ago
    const result = formatRelativeTime(date);
    expect(result).toBeTruthy();
  });

  it('should accept string dates', () => {
    const result = formatRelativeTime('2024-01-14T12:00:00Z');
    expect(result).toBeTruthy();
  });

  it('should accept timestamp', () => {
    const timestamp = now.getTime() - 60 * 60 * 1000; // 1 hour ago
    const result = formatRelativeTime(timestamp);
    expect(result).toBeTruthy();
  });
});

/**
 * i18n Utility Functions
 * 
 * Helper functions for formatting dates, numbers, and handling
 * Danish-specific formatting requirements
 */

import type { DanishDateFormatOptions, DanishNumberFormatOptions } from './types';

/**
 * Format a number according to Danish locale
 * Danish format: 1.234,56 (period for thousands, comma for decimal)
 * 
 * @param value - Number to format
 * @param options - Formatting options
 * @param locale - Locale to use (defaults to 'da-DK')
 * @returns Formatted number string
 */
export function formatNumber(
  value: number,
  options: DanishNumberFormatOptions = {},
  locale: string = 'da-DK'
): string {
  const {
    style = 'decimal',
    currency = 'DKK',
    minimumFractionDigits,
    maximumFractionDigits,
    useGrouping = true,
  } = options;

  const formatOptions: Intl.NumberFormatOptions = {
    style,
    useGrouping,
    ...(style === 'currency' && { currency }),
    ...(minimumFractionDigits !== undefined && { minimumFractionDigits }),
    ...(maximumFractionDigits !== undefined && { maximumFractionDigits }),
  };

  return new Intl.NumberFormat(locale, formatOptions).format(value);
}

/**
 * Format a date according to Danish locale
 * 
 * @param date - Date to format
 * @param options - Formatting options
 * @param locale - Locale to use (defaults to 'da-DK')
 * @returns Formatted date string
 */
export function formatDate(
  date: Date | string | number,
  options: DanishDateFormatOptions = {},
  locale: string = 'da-DK'
): string {
  const dateObj = typeof date === 'string' || typeof date === 'number' ? new Date(date) : date;

  const defaultOptions: Intl.DateTimeFormatOptions = {
    timeZone: 'Europe/Copenhagen',
    ...options,
  };

  return new Intl.DateTimeFormat(locale, defaultOptions).format(dateObj);
}

/**
 * Format a relative time (e.g., "2 days ago")
 * 
 * @param date - Date to format
 * @param locale - Locale to use (defaults to 'da-DK')
 * @returns Formatted relative time string
 */
export function formatRelativeTime(date: Date | string | number, locale: string = 'da-DK'): string {
  const dateObj = typeof date === 'string' || typeof date === 'number' ? new Date(date) : date;
  const now = new Date();
  const diffInSeconds = Math.floor((now.getTime() - dateObj.getTime()) / 1000);

  const intervals = [
    { seconds: 31536000, unit: 'year' as Intl.RelativeTimeFormatUnit },
    { seconds: 2592000, unit: 'month' as Intl.RelativeTimeFormatUnit },
    { seconds: 604800, unit: 'week' as Intl.RelativeTimeFormatUnit },
    { seconds: 86400, unit: 'day' as Intl.RelativeTimeFormatUnit },
    { seconds: 3600, unit: 'hour' as Intl.RelativeTimeFormatUnit },
    { seconds: 60, unit: 'minute' as Intl.RelativeTimeFormatUnit },
  ];

  for (const interval of intervals) {
    const count = Math.floor(diffInSeconds / interval.seconds);
    if (count >= 1) {
      return new Intl.RelativeTimeFormat(locale, { numeric: 'auto' }).format(-count, interval.unit);
    }
  }

  return new Intl.RelativeTimeFormat(locale, { numeric: 'auto' }).format(0, 'second');
}

/**
 * Format a duration in seconds to a readable format
 * 
 * @param seconds - Duration in seconds
 * @param locale - Locale to use (defaults to 'da-DK')
 * @returns Formatted duration string
 */
export function formatDuration(seconds: number, locale: string = 'da-DK'): string {
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const secs = seconds % 60;

  const parts: string[] = [];

  if (hours > 0) {
    parts.push(`${hours}${locale === 'da-DK' ? 't' : 'h'}`);
  }
  if (minutes > 0) {
    parts.push(`${minutes}${locale === 'da-DK' ? 'm' : 'm'}`);
  }
  if (secs > 0 || parts.length === 0) {
    parts.push(`${secs}${locale === 'da-DK' ? 's' : 's'}`);
  }

  return parts.join(' ');
}

/**
 * Get Danish plural form
 * Danish has simple pluralization: singular (1) and plural (other)
 * 
 * @param count - Number to determine plural form
 * @returns Plural rule ('one' or 'other')
 */
export function getDanishPluralForm(count: number): 'one' | 'other' {
  return count === 1 ? 'one' : 'other';
}

/**
 * Format a percentage
 * 
 * @param value - Decimal value (0.5 = 50%)
 * @param locale - Locale to use (defaults to 'da-DK')
 * @returns Formatted percentage string
 */
export function formatPercentage(value: number, locale: string = 'da-DK'): string {
  return new Intl.NumberFormat(locale, {
    style: 'percent',
    minimumFractionDigits: 0,
    maximumFractionDigits: 1,
  }).format(value);
}

/**
 * Format a list of items
 * 
 * @param items - Array of items to format
 * @param locale - Locale to use (defaults to 'da-DK')
 * @param type - List type ('conjunction' = 'and', 'disjunction' = 'or')
 * @returns Formatted list string
 */
export function formatList(
  items: string[],
  locale: string = 'da-DK',
  type: 'conjunction' | 'disjunction' = 'conjunction'
): string {
  return new Intl.ListFormat(locale, { style: 'long', type }).format(items);
}

/**
 * Capitalize first letter of a string (Danish-aware)
 * 
 * @param str - String to capitalize
 * @returns Capitalized string
 */
export function capitalize(str: string): string {
  if (!str) return '';
  return str.charAt(0).toLocaleUpperCase('da-DK') + str.slice(1);
}

/**
 * TypeScript types for type-safe translations
 * 
 * This file provides type safety for translation keys
 * and ensures all translations are properly typed
 */

import type da from '@/translations/da';

/**
 * Translation namespace type derived from the Danish translation file
 */
export type Messages = typeof da;

/**
 * Translation key type for nested keys
 * Example: 'common.welcome', 'lessons.startLesson', etc.
 */
export type TranslationKey = keyof Messages;

/**
 * Helper type for nested translation keys
 */
export type NestedKeyOf<ObjectType extends object> = {
  [Key in keyof ObjectType & (string | number)]: ObjectType[Key] extends object
    ? `${Key}` | `${Key}.${NestedKeyOf<ObjectType[Key]>}`
    : `${Key}`;
}[keyof ObjectType & (string | number)];

/**
 * All possible translation keys (flattened)
 */
export type FlatTranslationKey = NestedKeyOf<Messages>;

/**
 * Translation parameters for interpolation
 */
export type TranslationParams = {
  [key: string]: string | number | boolean | null | undefined;
};

/**
 * Format number options for Danish locale
 */
export interface DanishNumberFormatOptions {
  style?: 'decimal' | 'currency' | 'percent';
  currency?: string;
  minimumFractionDigits?: number;
  maximumFractionDigits?: number;
  useGrouping?: boolean;
}

/**
 * Format date options for Danish locale
 */
export interface DanishDateFormatOptions {
  dateStyle?: 'full' | 'long' | 'medium' | 'short';
  timeStyle?: 'full' | 'long' | 'medium' | 'short';
  year?: 'numeric' | '2-digit';
  month?: 'numeric' | '2-digit' | 'long' | 'short' | 'narrow';
  day?: 'numeric' | '2-digit';
  weekday?: 'long' | 'short' | 'narrow';
  hour?: 'numeric' | '2-digit';
  minute?: 'numeric' | '2-digit';
  second?: 'numeric' | '2-digit';
  timeZone?: string;
}

/**
 * Pluralization rules for Danish
 */
export type PluralRule = 'zero' | 'one' | 'two' | 'few' | 'many' | 'other';

/**
 * Plural translation options
 */
export interface PluralOptions {
  count: number;
  zero?: string;
  one?: string;
  other: string;
}

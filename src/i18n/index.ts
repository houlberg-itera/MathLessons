/**
 * i18n Module Index
 * 
 * Central export point for all i18n functionality
 */

// Configuration
export { locales, defaultLocale, localeNames, localeConfig, type Locale } from './config';

// Types
export type {
  Messages,
  TranslationKey,
  FlatTranslationKey,
  TranslationParams,
  DanishNumberFormatOptions,
  DanishDateFormatOptions,
  PluralRule,
  PluralOptions,
} from './types';

// Utilities
export {
  formatNumber,
  formatDate,
  formatRelativeTime,
  formatDuration,
  formatPercentage,
  formatList,
  getDanishPluralForm,
  capitalize,
} from './utils';

// Hooks (client-side only)
export {
  useTranslation,
  useCurrentLocale,
  useNumberFormatter,
  useDateFormatter,
  usePlural,
  useIsDanish,
  useGreeting,
} from './hooks';

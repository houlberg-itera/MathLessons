/**
 * Custom i18n Hooks
 * 
 * Provides convenient hooks for using translations in components
 */

'use client';

import { useTranslations, useLocale, useFormatter } from 'next-intl';
import type { TranslationParams } from './types';

/**
 * Hook to use translations with type safety
 * 
 * @param namespace - Translation namespace (e.g., 'common', 'lessons')
 * @returns Translation function
 * 
 * @example
 * const t = useTranslation('common');
 * return <h1>{t('welcome')}</h1>;
 */
export function useTranslation(namespace: string) {
  return useTranslations(namespace);
}

/**
 * Hook to get the current locale
 * 
 * @returns Current locale ('da' or 'en')
 * 
 * @example
 * const locale = useCurrentLocale();
 * console.log(locale); // 'da'
 */
export function useCurrentLocale() {
  return useLocale();
}

/**
 * Hook to format numbers according to Danish locale
 * 
 * @returns Number formatter
 * 
 * @example
 * const { formatNumber } = useNumberFormatter();
 * const formatted = formatNumber(1234.56); // '1.234,56'
 */
export function useNumberFormatter() {
  const format = useFormatter();
  
  return {
    formatNumber: (value: number, options?: any) => {
      return format.number(value, options);
    },
    formatCurrency: (value: number, currency: string = 'DKK') => {
      return format.number(value, { style: 'currency', currency });
    },
    formatPercentage: (value: number) => {
      return format.number(value, { style: 'percent' });
    },
  };
}

/**
 * Hook to format dates according to Danish locale
 * 
 * @returns Date formatter
 * 
 * @example
 * const { formatDate } = useDateFormatter();
 * const formatted = formatDate(new Date()); // '20/02/2026'
 */
export function useDateFormatter() {
  const format = useFormatter();
  
  return {
    formatDate: (date: Date | string | number, options?: any) => {
      const dateObj = typeof date === 'string' || typeof date === 'number' ? new Date(date) : date;
      return format.dateTime(dateObj, options);
    },
    formatRelativeTime: (date: Date | string | number) => {
      const dateObj = typeof date === 'string' || typeof date === 'number' ? new Date(date) : date;
      return format.relativeTime(dateObj);
    },
  };
}

/**
 * Hook to handle pluralization
 * 
 * @param namespace - Translation namespace
 * @returns Plural function
 * 
 * @example
 * const plural = usePlural('common');
 * const text = plural('points', { count: 5 }); // '5 Point'
 */
export function usePlural(namespace: string) {
  const t = useTranslations(namespace);
  
  return (key: string, params: { count: number } & Record<string, any>) => {
    const { count } = params;
    const pluralKey = count === 1 ? key : `${key}s`;
    return t(pluralKey as any, params as any);
  };
}

/**
 * Hook to check if the current locale is Danish
 * 
 * @returns True if locale is Danish
 * 
 * @example
 * const isDanish = useIsDanish();
 * if (isDanish) { ... }
 */
export function useIsDanish() {
  const locale = useLocale();
  return locale === 'da';
}

/**
 * Hook to get time-based greeting
 * 
 * @returns Greeting based on time of day
 * 
 * @example
 * const greeting = useGreeting();
 * console.log(greeting); // 'God morgen' (if morning)
 */
export function useGreeting() {
  const t = useTranslations('common');
  const hour = new Date().getHours();
  
  if (hour < 12) {
    return t('goodMorning');
  } else if (hour < 18) {
    return t('goodAfternoon');
  } else {
    return t('goodEvening');
  }
}

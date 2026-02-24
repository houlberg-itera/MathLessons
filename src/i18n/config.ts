/**
 * i18n Configuration for MathLessons
 * 
 * Supports Danish (da) as primary language with future support for
 * Swedish (sv) and Norwegian (no/nb)
 */

export const locales = ['da', 'en'] as const;
export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = 'da';

export const localeNames: Record<Locale, string> = {
  da: 'Dansk',
  en: 'English',
};

export const localeConfig = {
  // Danish number formatting: 1.234,56
  da: {
    currency: 'DKK',
    numberFormat: {
      decimal: ',',
      thousands: '.',
    },
    dateFormat: 'dd/MM/yyyy',
    timeZone: 'Europe/Copenhagen',
  },
  // English fallback
  en: {
    currency: 'USD',
    numberFormat: {
      decimal: '.',
      thousands: ',',
    },
    dateFormat: 'MM/dd/yyyy',
    timeZone: 'America/New_York',
  },
};

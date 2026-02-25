import { expect, afterEach, vi } from 'vitest';
import { cleanup } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';
import React from 'react';

// Cleanup after each test
afterEach(() => {
  cleanup();
});

// Mock next/navigation
vi.mock('next/navigation', () => ({
  useRouter: () => ({
    push: vi.fn(),
    replace: vi.fn(),
    refresh: vi.fn(),
    back: vi.fn(),
    forward: vi.fn(),
    prefetch: vi.fn(),
  }),
  usePathname: () => '/da',
  useSearchParams: () => new URLSearchParams(),
  useParams: () => ({ locale: 'da' }),
}));

// Mock next-intl
vi.mock('next-intl', () => ({
  useTranslations: (namespace: string) => {
    return (key: string) => `${namespace}.${key}`;
  },
  useLocale: () => 'da',
  useFormatter: () => ({
    number: (value: number) => value.toLocaleString('da-DK'),
    dateTime: (date: Date) => date.toLocaleDateString('da-DK'),
  }),
}));

// Mock @/i18n/hooks
vi.mock('@/i18n/hooks', () => ({
  useTranslation: (namespace: string) => {
    return (key: string, params?: Record<string, any>) => {
      // Simple mock implementation
      if (params) {
        let result = `${namespace}.${key}`;
        Object.entries(params).forEach(([k, v]) => {
          result = result.replace(`{${k}}`, String(v));
        });
        return result;
      }
      return `${namespace}.${key}`;
    };
  },
  useCurrentLocale: () => 'da',
  useNumberFormatter: () => ({
    formatNumber: (value: number) => value.toLocaleString('da-DK'),
  }),
  useDateFormatter: () => ({
    formatDate: (date: Date) => date.toLocaleDateString('da-DK'),
  }),
}));

// Mock framer-motion
vi.mock('framer-motion', () => ({
  motion: {
    div: (props: any) => React.createElement('div', props),
    button: (props: any) => React.createElement('button', props),
    span: (props: any) => React.createElement('span', props),
    h1: (props: any) => React.createElement('h1', props),
    p: (props: any) => React.createElement('p', props),
  },
  AnimatePresence: ({ children }: any) => children,
}));

// Mock Supabase client
vi.mock('@/lib/supabase/client', () => ({
  createClient: () => ({
    auth: {
      getUser: vi.fn(),
      signIn: vi.fn(),
      signOut: vi.fn(),
    },
    from: vi.fn(() => ({
      select: vi.fn().mockReturnThis(),
      insert: vi.fn().mockReturnThis(),
      update: vi.fn().mockReturnThis(),
      delete: vi.fn().mockReturnThis(),
      eq: vi.fn().mockReturnThis(),
      single: vi.fn(),
    })),
  }),
}));

// Extend expect with custom matchers
expect.extend({
  toBeWithinRange(received: number, floor: number, ceiling: number) {
    const pass = received >= floor && received <= ceiling;
    return {
      pass,
      message: () =>
        pass
          ? `expected ${received} not to be within range ${floor} - ${ceiling}`
          : `expected ${received} to be within range ${floor} - ${ceiling}`,
    };
  },
});

// Add types for custom matchers
declare module 'vitest' {
  interface Assertion<T = any> {
    toBeWithinRange(floor: number, ceiling: number): T;
  }
  interface AsymmetricMatchersContaining {
    toBeWithinRange(floor: number, ceiling: number): any;
  }
}

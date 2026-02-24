# i18n Implementation Guide - MathLessons

**Danish Language Support with next-intl**

This document provides comprehensive guidance for developers on using the i18n (internationalization) system in the MathLessons project.

---

## Table of Contents

1. [Overview](#overview)
2. [Architecture](#architecture)
3. [File Structure](#file-structure)
4. [Usage Examples](#usage-examples)
5. [Adding New Translations](#adding-new-translations)
6. [Danish Formatting](#danish-formatting)
7. [Best Practices](#best-practices)
8. [Troubleshooting](#troubleshooting)

---

## Overview

The MathLessons project uses [next-intl](https://next-intl-docs.vercel.app/) for internationalization, supporting Next.js 15 App Router.

**Current Languages:**
- **Danish (da)** - Primary language (default)
- **English (en)** - Fallback for development

**Future Support:**
- Swedish (sv)
- Norwegian (no/nb)

---

## Architecture

### Core Components

1. **Configuration** (`src/i18n/config.ts`)
   - Defines available locales
   - Sets default locale
   - Configures locale-specific formats

2. **Request Handler** (`src/i18n/request.ts`)
   - Loads translation messages
   - Sets up timezone and date handling

3. **Middleware** (`src/middleware.ts`)
   - Handles locale detection and routing
   - Integrates with auth middleware

4. **Root Layout** (`src/app/layout.tsx`)
   - Wraps app with `NextIntlClientProvider`
   - Provides messages to all components

5. **Translation Files** (`src/translations/`)
   - Organized by locale (da.ts, en.ts)
   - Type-safe translation dictionaries

---

## File Structure

```
src/
├── i18n/
│   ├── config.ts           # Locale configuration
│   ├── request.ts          # Request-level i18n setup
│   ├── types.ts            # TypeScript type definitions
│   ├── utils.ts            # Formatting utilities
│   └── hooks.ts            # Custom React hooks
├── translations/
│   ├── da.ts               # Danish translations
│   └── en.ts               # English translations (fallback)
└── middleware.ts           # i18n + auth middleware
```

---

## Usage Examples

### 1. Basic Translation in Components

**Client Component:**
```tsx
'use client';

import { useTranslation } from '@/i18n/hooks';

export default function Welcome() {
  const t = useTranslation('common');
  
  return (
    <div>
      <h1>{t('welcome')}</h1>
      <p>{t('readyToLearn')}</p>
    </div>
  );
}
```

**Server Component:**
```tsx
import { getTranslations } from 'next-intl/server';

export default async function WelcomeServer() {
  const t = await getTranslations('common');
  
  return (
    <div>
      <h1>{t('welcome')}</h1>
      <p>{t('readyToLearn')}</p>
    </div>
  );
}
```

### 2. Translation with Parameters

```tsx
'use client';

import { useTranslation } from '@/i18n/hooks';

export default function Greeting({ name }: { name: string }) {
  const t = useTranslation('dashboard');
  
  return (
    <h1>{t('welcomeName', { name })}</h1>
  );
  // Output: "Velkommen, Emma!"
}
```

### 3. Using Time-Based Greetings

```tsx
'use client';

import { useGreeting } from '@/i18n/hooks';

export default function TimeGreeting() {
  const greeting = useGreeting();
  
  return <h1>{greeting}</h1>;
  // Morning: "God morgen"
  // Afternoon: "God eftermiddag"
  // Evening: "God aften"
}
```

### 4. Number Formatting (Danish Style)

```tsx
'use client';

import { useNumberFormatter } from '@/i18n/hooks';

export default function ScoreDisplay({ points }: { points: number }) {
  const { formatNumber } = useNumberFormatter();
  
  return (
    <div>
      <p>Point: {formatNumber(1234.56)}</p>
      {/* Output: "1.234,56" (Danish format) */}
    </div>
  );
}
```

### 5. Date Formatting (Danish Style)

```tsx
'use client';

import { useDateFormatter } from '@/i18n/hooks';

export default function ActivityLog({ date }: { date: Date }) {
  const { formatDate, formatRelativeTime } = useDateFormatter();
  
  return (
    <div>
      <p>Dato: {formatDate(date, { dateStyle: 'medium' })}</p>
      {/* Output: "20. feb. 2026" */}
      
      <p>Tid siden: {formatRelativeTime(date)}</p>
      {/* Output: "2 dage siden" */}
    </div>
  );
}
```

### 6. Pluralization

```tsx
'use client';

import { useTranslation } from '@/i18n/hooks';

export default function PointsDisplay({ count }: { count: number }) {
  const t = useTranslation('common');
  
  // Danish pluralization is simple: 1 = "Point", 2+ = "Point"
  // (Same word for singular and plural)
  
  return (
    <p>{count} {t('points')}</p>
  );
}
```

### 7. Currency Formatting

```tsx
'use client';

import { useNumberFormatter } from '@/i18n/hooks';

export default function PriceDisplay({ amount }: { amount: number }) {
  const { formatCurrency } = useNumberFormatter();
  
  return (
    <p>{formatCurrency(99.99, 'DKK')}</p>
    // Output: "99,99 kr."
  );
}
```

---

## Adding New Translations

### Step 1: Add to Translation Files

**In `src/translations/da.ts`:**
```typescript
const da = {
  // ... existing translations
  
  myNewSection: {
    title: 'Min Titel',
    description: 'Min beskrivelse',
    buttonLabel: 'Klik her',
  },
};
```

**In `src/translations/en.ts`:**
```typescript
const en = {
  // ... existing translations
  
  myNewSection: {
    title: 'My Title',
    description: 'My description',
    buttonLabel: 'Click here',
  },
};
```

### Step 2: Use in Components

```tsx
'use client';

import { useTranslation } from '@/i18n/hooks';

export default function MyNewComponent() {
  const t = useTranslation('myNewSection');
  
  return (
    <div>
      <h2>{t('title')}</h2>
      <p>{t('description')}</p>
      <button>{t('buttonLabel')}</button>
    </div>
  );
}
```

---

## Danish Formatting

### Numbers

- **Decimal separator:** Comma (`,`)
- **Thousands separator:** Period (`.`)
- **Examples:**
  - 1234.56 → `1.234,56`
  - 1000000 → `1.000.000`

```tsx
import { formatNumber } from '@/i18n/utils';

formatNumber(1234.56); // "1.234,56"
```

### Dates

- **Format:** dd/MM/yyyy
- **Timezone:** Europe/Copenhagen (CET/CEST)
- **Examples:**
  - February 20, 2026 → `20/02/2026`
  - `20. februar 2026`

```tsx
import { formatDate } from '@/i18n/utils';

formatDate(new Date(), { dateStyle: 'short' }); // "20/02/2026"
formatDate(new Date(), { dateStyle: 'long' });  // "20. februar 2026"
```

### Danish Quotation Marks

- **Primary:** »guillemets«
- **Secondary:** ›single guillemets‹
- **NOT:** "English quotes"

```tsx
// In translation files:
welcomeMessage: 'Han sagde: »Velkommen!«',
```

### Danish Linguistic Conventions

1. **Informal "du" (not formal "De")**
   - Target audience: Children ages 6-11
   - Always use informal second person

2. **Compound words**
   - Danish uses compound words extensively
   - Examples: `matematiklektion`, `talforståelse`

3. **Positive encouragement**
   - Avoid harsh "wrong" messages
   - Use: `Prøv igen` (Try again), `Næsten!` (Almost!)
   - NOT: `Forkert!` (Wrong!)

---

## Best Practices

### 1. Always Use Translation Keys

❌ **Don't:**
```tsx
<h1>Velkommen</h1>
```

✅ **Do:**
```tsx
const t = useTranslation('common');
<h1>{t('welcome')}</h1>
```

### 2. Use Namespaces for Organization

```tsx
// Common UI elements
const tCommon = useTranslation('common');

// Lesson-specific content
const tLesson = useTranslation('lessons');

// Feedback messages
const tFeedback = useTranslation('feedback');
```

### 3. Keep Keys Descriptive

❌ **Don't:**
```typescript
btn1: 'Start',
text1: 'Velkommen',
```

✅ **Do:**
```typescript
startLessonButton: 'Start lektion',
welcomeHeader: 'Velkommen',
```

### 4. Use Consistent Naming Conventions

- **camelCase** for keys
- Group related keys together
- Use verbs for actions: `startLesson`, `continueLesson`
- Use nouns for labels: `totalPoints`, `lessonsCompleted`

### 5. Type Safety

```typescript
// Import the Messages type for type checking
import type { Messages } from '@/i18n/types';

// This ensures translation structure matches
const myTranslations: Messages = {
  // ... your translations
};
```

### 6. Server vs Client Components

**Use `useTranslation` hook for client components:**
```tsx
'use client';
import { useTranslation } from '@/i18n/hooks';
```

**Use `getTranslations` for server components:**
```tsx
import { getTranslations } from 'next-intl/server';
```

---

## Troubleshooting

### Issue: "Messages are not defined"

**Cause:** Missing translation in the locale file

**Solution:**
1. Check `src/translations/da.ts` for the key
2. Ensure the key exists in the correct namespace
3. Restart dev server after adding translations

### Issue: Numbers showing English format (1,234.56)

**Cause:** Using JavaScript's default `toString()` or `toFixed()`

**Solution:**
```tsx
// ❌ Don't
const formatted = num.toFixed(2); // "1234.56"

// ✅ Do
const { formatNumber } = useNumberFormatter();
const formatted = formatNumber(num); // "1.234,56"
```

### Issue: Locale not detected correctly

**Cause:** Middleware configuration issue

**Solution:**
1. Check `src/middleware.ts` is exporting config
2. Verify locale cookie is set
3. Clear browser cookies and restart

### Issue: TypeScript errors with translation keys

**Cause:** Type mismatch between da.ts and en.ts

**Solution:**
Ensure both translation files have the same structure:
```typescript
// Both da.ts and en.ts should have identical keys
{
  common: {
    welcome: string,
    // ... same keys
  }
}
```

---

## Advanced Usage

### Custom Formatting Functions

Create custom formatters in `src/i18n/utils.ts`:

```typescript
export function formatLessonDuration(seconds: number): string {
  const minutes = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${minutes}m ${secs}s`;
}
```

### Dynamic Imports for Performance

For large translation files, use dynamic imports:

```tsx
import dynamic from 'next/dynamic';

const DynamicComponent = dynamic(() => import('./MyComponent'), {
  loading: () => <p>Indlæser...</p>,
});
```

### Checking Current Locale

```tsx
'use client';

import { useCurrentLocale, useIsDanish } from '@/i18n/hooks';

export default function LocaleInfo() {
  const locale = useCurrentLocale(); // 'da' or 'en'
  const isDanish = useIsDanish();    // boolean
  
  return isDanish ? <DanishContent /> : <EnglishContent />;
}
```

---

## Testing

### Test Translation Keys Exist

```typescript
import da from '@/translations/da';
import en from '@/translations/en';

// Ensure both files have the same keys
const daKeys = Object.keys(da);
const enKeys = Object.keys(en);

expect(daKeys).toEqual(enKeys);
```

### Test Danish Formatting

```typescript
import { formatNumber } from '@/i18n/utils';

test('formats numbers in Danish style', () => {
  expect(formatNumber(1234.56)).toBe('1.234,56');
});
```

---

## Resources

- [next-intl Documentation](https://next-intl-docs.vercel.app/)
- [Danish Language Guide](https://sproget.dk/)
- [CLDR Danish Locale Data](https://github.com/unicode-org/cldr)
- [Next.js 15 App Router](https://nextjs.org/docs)

---

## Support

For questions or issues:
1. Check this documentation
2. Review existing translation usage in components
3. Refer to GRADE1_NORDIC_DESIGN.md for Danish UI text
4. Check the [next-intl troubleshooting guide](https://next-intl-docs.vercel.app/docs/troubleshooting)

---

**Last Updated:** February 20, 2026  
**Version:** 1.0.0

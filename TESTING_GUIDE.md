# Testing Guide - MathLessons

## Overview

Comprehensive testing infrastructure for the MathLessons project using Vitest, React Testing Library, and modern testing best practices.

## Test Statistics

- **Total Tests:** 254
- **Test Files:** 9
- **Pass Rate:** 100%
- **Framework:** Vitest + React Testing Library

## Test Coverage by Category

### Unit Tests (✅ 156 tests)
- **exercise-utils.ts:** 97 tests
  - Answer validation (multiple choice, fill blank, drag-drop, number input, visual)
  - Scoring and points calculation
  - Star calculation based on performance
  - Time formatting (Danish)
  - Answer parsing
  - Progress calculations
  - Perfect score and speed bonus detection

- **utils.ts:** 38 tests
  - CSS class merging (`cn` function)
  - Number and time formatting
  - Array shuffling and random integer generation
  - Grade color configuration
  - Streak calculation
  - Achievement badge assignment
  - Email validation
  - Async utilities (sleep/debounce)

- **i18n/utils.ts:** 22 tests
  - Danish number formatting (1.234,56 format)
  - Date formatting with Copenhagen timezone
  - Relative time formatting
  - Currency formatting

### Component Tests (✅ 98 tests)
- **CompletionScreen.tsx:** 19 tests
- **LessonCard.tsx:** 18 tests
- **WelcomeHeader.tsx:** 11 tests
- **QuickStats.tsx:** 13 tests
- **exercise-utils (additional):** 41 tests

## Quick Start

### Running Tests

```bash
# Run all tests (watch mode)
npm test

# Run tests once
npm test -- --run

# Run with UI
npm run test:ui

# Generate coverage report
npm run test:coverage
```

### Running Specific Tests

```bash
# Run tests in a specific file
npm test -- exercise-utils.test.ts

# Run tests matching a pattern
npm test -- --grep "validation"

# Run tests in watch mode for specific file
npm test -- utils.test.ts
```

## Project Structure

```
MathLessons/
├── vitest.config.ts              # Vitest configuration
├── vitest.setup.ts               # Global test setup & mocks
├── src/
│   ├── __tests__/
│   │   ├── setup.ts              # Test environment setup
│   │   ├── mockData/
│   │   │   └── index.ts          # Reusable mock data
│   │   └── unit/
│   │       ├── lib/
│   │       │   ├── exercise-utils.test.ts
│   │       │   └── utils.test.ts
│   │       └── i18n/
│   │           └── utils.test.ts
│   ├── components/
│   │   ├── exercise/
│   │   │   └── CompletionScreen.test.tsx
│   │   └── dashboard/
│   │       ├── LessonCard.test.tsx
│   │       ├── WelcomeHeader.test.tsx
│   │       └── QuickStats.test.tsx
│   └── lib/
│       └── exercise-utils.test.ts
```

## Test Configuration

### vitest.config.ts
- **Environment:** jsdom (for DOM testing)
- **Globals:** Enabled (no need to import `describe`, `it`, `expect`)
- **Setup Files:** Automatic mocks and utilities
- **Coverage:** V8 provider with HTML/JSON/text reports

### Global Mocks (vitest.setup.ts)
The following are automatically mocked in all tests:
- `next/navigation` (useRouter, usePathname, etc.)
- `next-intl` (useTranslations, useLocale)
- `framer-motion` (motion components, AnimatePresence)
- `@/i18n/hooks` (useTranslation, useCurrentLocale)
- `@/lib/supabase/client` (Supabase client operations)

## Writing Tests

### Unit Test Example

```typescript
import { describe, it, expect } from 'vitest';
import { calculateStars } from '@/lib/exercise-utils';

describe('calculateStars', () => {
  it('should return 3 stars for 90-100% with 0-1 hints', () => {
    expect(calculateStars(90, 0)).toBe(3);
    expect(calculateStars(95, 1)).toBe(3);
  });

  it('should return 2 stars for 70-89%', () => {
    expect(calculateStars(70, 0)).toBe(2);
    expect(calculateStars(85, 5)).toBe(2);
  });
});
```

### Component Test Example

```typescript
import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { QuickStats } from './QuickStats';

describe('QuickStats', () => {
  it('renders all three stat cards', () => {
    render(
      <QuickStats 
        lessonsCompleted={5} 
        totalPoints={150} 
        badgesEarned={3} 
      />
    );
    
    expect(screen.getByText('5')).toBeInTheDocument();
    expect(screen.getByText('150')).toBeInTheDocument();
  });
});
```

### Using Mock Data

```typescript
import {
  mockMultipleChoiceQuestion,
  mockMultipleChoiceCorrectAnswer,
  mockLesson,
  mockUser,
} from '@/__tests__/mockData';

it('validates multiple choice answer', () => {
  const answer = { index: 1, value: '4' };
  expect(
    validateMultipleChoice(
      mockMultipleChoiceQuestion, 
      answer, 
      mockMultipleChoiceCorrectAnswer
    )
  ).toBe(true);
});
```

## Test Categories Explained

### 1. Answer Validation Tests
Test that different exercise types are validated correctly:
- Multiple choice (by index)
- Fill in the blank (case-insensitive, trimmed)
- Drag and drop (pair matching)
- Number input (with acceptable range)
- Visual exercises (object comparison)

### 2. Scoring Tests
Test the point calculation system:
- Base points awarded for correct answers
- Penalty for multiple attempts (2nd: -20%, 3rd: -40%)
- Penalty for hints used (10% per hint, max 30%)
- Never less than 1 point for correct answer

### 3. Star Calculation Tests
Test the 3-star rating system:
- 3 stars: 90-100% score, ≤1 hints
- 2 stars: 70-89% score OR 90-100% with ≥2 hints
- 1 star: 50-69% score
- 0 stars: <50% score

### 4. Formatting Tests
Test Danish-specific formatting:
- Numbers: `1.234,56` (period for thousands, comma for decimals)
- Time: `2 min 30 sek`
- Dates: Copenhagen timezone
- Currency: DKK

### 5. Component Tests
Test React components render correctly and handle interactions:
- Proper rendering of data
- CSS classes applied correctly
- User interactions (buttons, links)
- Conditional rendering (locked/unlocked states)

## Best Practices

### ✅ DO
- Write descriptive test names that explain what is being tested
- Test edge cases (zero, negative, empty, large values)
- Use mock data from `@/__tests__/mockData`
- Group related tests with `describe` blocks
- Test both positive and negative cases
- Keep tests focused on one thing

### ❌ DON'T
- Test implementation details
- Write tests that depend on other tests
- Use real API calls (always mock)
- Test third-party library code
- Make tests depend on execution order

## Debugging Tests

### Run Tests in Debug Mode

```bash
# Run with verbose output
npm test -- --reporter=verbose

# Run single test file
npm test -- exercise-utils.test.ts --run
```

### Using VS Code Debugger
1. Set breakpoints in test file
2. Run "Debug: JavaScript Debug Terminal" in VS Code
3. Run `npm test` in the debug terminal

### Common Issues

**Problem:** Tests timeout
- **Solution:** Increase timeout in test or check for infinite loops

**Problem:** "Cannot find module"
- **Solution:** Check path aliases in vitest.config.ts

**Problem:** Mock not working
- **Solution:** Ensure mock is defined in vitest.setup.ts

## Coverage Reports

Coverage reports are generated in `coverage/` directory:

- **coverage/index.html** - Visual HTML report
- **coverage/coverage-final.json** - JSON data
- **coverage/lcov.info** - LCOV format for CI/CD

### Coverage Thresholds

Currently set in vitest.config.ts:
- Statements: 70%
- Branches: 70%
- Functions: 70%
- Lines: 70%

## CI/CD Integration

Tests are ready for GitHub Actions or other CI/CD pipelines:

```yaml
# Example GitHub Actions workflow
- name: Run tests
  run: npm test -- --run

- name: Generate coverage
  run: npm run test:coverage

- name: Upload coverage
  uses: codecov/codecov-action@v3
```

## Adding New Tests

### For New Utility Functions

1. Create test file in `src/__tests__/unit/lib/` or `src/__tests__/unit/i18n/`
2. Import the function to test
3. Write test cases covering:
   - Normal cases
   - Edge cases (empty, zero, negative)
   - Error cases
4. Run tests to verify

### For New Components

1. Create `ComponentName.test.tsx` next to component
2. Import component and testing utilities
3. Write tests for:
   - Rendering with different props
   - User interactions
   - Conditional rendering
   - Accessibility
4. Run tests to verify

## Resources

- [Vitest Documentation](https://vitest.dev/)
- [React Testing Library](https://testing-library.com/react)
- [Testing Best Practices](https://kentcdodds.com/blog/common-mistakes-with-react-testing-library)

## Summary

The MathLessons project now has a robust testing infrastructure with:
- ✅ 254 passing tests
- ✅ 100% coverage for critical utilities
- ✅ Component tests for key UI elements
- ✅ Mock data and test helpers
- ✅ Coverage reporting
- ✅ CI/CD ready

All critical functionality is tested, including answer validation, scoring, star calculation, formatting, and key components. The test suite provides confidence for refactoring and adding new features.

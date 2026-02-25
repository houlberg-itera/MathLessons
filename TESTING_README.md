# Testing Infrastructure

This document explains how to run tests and interpret coverage reports for the MathLessons project.

## Overview

The project uses **Vitest** for unit and integration testing with the following setup:
- **Test Framework**: Vitest 4.x
- **Testing Library**: @testing-library/react
- **Environment**: jsdom (simulated browser)
- **Coverage Provider**: v8

## Running Tests

### Basic Commands

```bash
# Run all tests (watch mode)
npm test

# Run tests once and exit
npm test -- --run

# Run tests with UI
npm run test:ui

# Generate coverage report
npm run test:coverage
```

### Advanced Options

```bash
# Run specific test file
npm test -- WelcomeHeader.test.tsx

# Run tests matching pattern
npm test -- --grep="renders"

# Run in watch mode with coverage
npm test -- --coverage

# Update snapshots (if using)
npm test -- -u
```

## Test Structure

### Component Tests

Located in `src/components/**/*.test.tsx`, these test:
- **WelcomeHeader**: Greeting, points display, streak counter
- **QuickStats**: Three stat cards with icons and values
- **LessonCard**: Lesson display, progress, stars, locked state
- **CompletionScreen**: Stats display, star awards, action buttons

### Utility Tests

Located in `src/lib/**/*.test.ts` and `src/i18n/**/*.test.ts`, these test:
- **exercise-utils.ts**: Answer validation, scoring, star calculation, time formatting
- **i18n/utils.ts**: Danish number/date formatting, pluralization

## Test Utilities

Custom test utilities are in `src/test/utils.tsx`:

### Custom Render

```typescript
import { render, screen } from '@/test/utils';

// Renders with all necessary providers
render(<YourComponent />);
```

### Mock Data Factories

```typescript
import { 
  createMockLesson, 
  createMockUser,
  createMockCompletionStats 
} from '@/test/utils';

const lesson = createMockLesson({ title: 'Custom Title' });
const user = createMockUser({ points: 500 });
```

## Coverage Reports

### Coverage Thresholds

Current thresholds (70% for all metrics):
- **Statements**: 70%
- **Branches**: 70%
- **Functions**: 70%
- **Lines**: 70%

### Viewing Coverage

After running `npm run test:coverage`, reports are available in:
- **Terminal**: Text summary
- **HTML**: `coverage/index.html` (open in browser)
- **JSON**: `coverage/coverage-final.json`
- **LCOV**: `coverage/lcov.info` (for CI/CD integration)

### Interpreting Coverage

```
File                          | % Stmts | % Branch | % Funcs | % Lines |
------------------------------|---------|----------|---------|---------|
WelcomeHeader.tsx             |   95.00 |    85.00 |  100.00 |   95.00 |
QuickStats.tsx                |  100.00 |   100.00 |  100.00 |  100.00 |
LessonCard.tsx                |   88.00 |    75.00 |   90.00 |   88.00 |
```

- **% Stmts**: Percentage of statements executed
- **% Branch**: Percentage of conditional branches tested (if/else)
- **% Funcs**: Percentage of functions called
- **% Lines**: Percentage of lines executed

## Best Practices

### Writing Tests

1. **Test User Behavior, Not Implementation**
   ```typescript
   // ✅ Good - tests what user sees
   expect(screen.getByRole('button', { name: /submit/i })).toBeInTheDocument();
   
   // ❌ Bad - tests implementation
   expect(component.state.isSubmitted).toBe(true);
   ```

2. **Use Semantic Queries**
   ```typescript
   // Priority order:
   screen.getByRole('button')       // Best
   screen.getByLabelText('Name')    // Good
   screen.getByPlaceholderText()    // OK
   screen.getByTestId()             // Last resort
   ```

3. **Mock External Dependencies**
   ```typescript
   // Mocks are set up in vitest.setup.ts
   // - next/navigation
   // - next-intl
   // - framer-motion
   // - Supabase client
   ```

4. **Test Accessibility**
   ```typescript
   // Check for proper ARIA labels
   expect(screen.getByRole('button')).toHaveAccessibleName('Close dialog');
   
   // Check for keyboard navigation
   await user.tab();
   expect(screen.getByRole('button')).toHaveFocus();
   ```

5. **Keep Tests Fast**
   - No actual API calls
   - No setTimeout/setInterval (use fake timers)
   - Mock heavy computations

### Test Organization

```typescript
describe('ComponentName', () => {
  // Group related tests
  describe('rendering', () => {
    it('displays title correctly', () => { ... });
    it('shows description', () => { ... });
  });
  
  describe('user interactions', () => {
    it('calls onSubmit when clicked', () => { ... });
  });
  
  describe('edge cases', () => {
    it('handles empty data', () => { ... });
  });
});
```

## Mocked Dependencies

The following are automatically mocked in `vitest.setup.ts`:

### next/navigation
```typescript
useRouter() // Returns mock with push, replace, etc.
usePathname() // Returns '/da'
useParams() // Returns { locale: 'da' }
```

### next-intl
```typescript
useTranslations('namespace') // Returns mock translation function
useLocale() // Returns 'da'
```

### @/i18n/hooks
```typescript
useTranslation('namespace') // Returns mock translation function
useCurrentLocale() // Returns 'da'
```

### framer-motion
```typescript
// All motion components render as regular HTML elements
<motion.div> // Renders as <div>
```

## Continuous Integration

For CI/CD pipelines:

```yaml
# Example GitHub Actions
- name: Run tests
  run: npm test -- --run --coverage

- name: Upload coverage
  uses: codecov/codecov-action@v3
  with:
    files: ./coverage/lcov.info
```

## Troubleshooting

### Tests Failing to Run

1. **Clear cache**: `npx vitest --clearCache`
2. **Check Node version**: Requires Node 18+
3. **Reinstall deps**: `npm install`

### Import Errors

If you see `Cannot find module '@/...'`:
- Check `vitest.config.ts` has correct alias
- Ensure `tsconfig.json` has matching paths

### Coverage Not Generated

- Install coverage package: `npm i -D @vitest/coverage-v8`
- Check `vitest.config.ts` has coverage config

### Async Tests Timing Out

```typescript
// Increase timeout for slow tests
it('slow test', async () => {
  // ...
}, 10000); // 10 second timeout
```

## Next Steps

### Priority Areas for Testing

1. **User Authentication Flow**: Login, signup, password reset
2. **Exercise Interaction**: Answer submission, validation feedback
3. **Progress Tracking**: Points calculation, streak updates
4. **Accessibility**: Keyboard navigation, screen reader support

### E2E Testing

For end-to-end testing, consider:
- **Playwright** (recommended for Next.js)
- **Cypress** (alternative option)

```bash
# Install Playwright
npm install -D @playwright/test

# Run E2E tests
npx playwright test
```

## Resources

- [Vitest Documentation](https://vitest.dev/)
- [Testing Library](https://testing-library.com/docs/react-testing-library/intro/)
- [Testing Best Practices](https://kentcdodds.com/blog/common-mistakes-with-react-testing-library)
- [Accessibility Testing](https://www.w3.org/WAI/test-evaluate/)

# Testing Quick Reference

## 🚀 Quick Start

```bash
# Run all tests
npm test

# Run tests once (no watch)
npm test -- --run

# Run with coverage
npm run test:coverage

# Run with UI
npm run test:ui

# Run specific file
npm test -- WelcomeHeader.test.tsx

# Run tests matching pattern
npm test -- --grep="renders"
```

## 📊 Current Status

- ✅ **254 tests** passing
- ✅ **9 test files** created
- ✅ **7.88%** overall coverage (initial baseline)
- ✅ **80-100%** coverage on tested files

## 📁 Test Files

### Components (61 tests)
- `src/components/dashboard/WelcomeHeader.test.tsx` (11)
- `src/components/dashboard/QuickStats.test.tsx` (13)
- `src/components/dashboard/LessonCard.test.tsx` (18)
- `src/components/exercise/CompletionScreen.test.tsx` (19)

### Utilities (77 tests)
- `src/lib/exercise-utils.test.ts` (41)
- `src/i18n/utils.test.ts` (36)

## 🛠️ Test Utilities

### Import
```typescript
import { render, screen } from '@/test/utils';
import userEvent from '@testing-library/user-event';
```

### Mock Factories
```typescript
import {
  createMockLesson,
  createMockUser,
  createMockCompletionStats,
} from '@/test/utils';

const lesson = createMockLesson({ title: 'Custom' });
const user = createMockUser({ points: 500 });
const stats = createMockCompletionStats({ score: 95 });
```

### Custom Render
```typescript
render(<YourComponent />); // Automatically includes providers
```

## 🧪 Writing Tests

### Basic Template
```typescript
import { describe, it, expect } from 'vitest';
import { render, screen } from '@/test/utils';
import YourComponent from './YourComponent';

describe('YourComponent', () => {
  it('renders correctly', () => {
    render(<YourComponent />);
    expect(screen.getByText('Hello')).toBeInTheDocument();
  });
});
```

### User Interactions
```typescript
import userEvent from '@testing-library/user-event';

it('handles click', async () => {
  const user = userEvent.setup();
  const onClick = vi.fn();
  render(<Button onClick={onClick} />);
  
  await user.click(screen.getByRole('button'));
  expect(onClick).toHaveBeenCalled();
});
```

### Testing Async
```typescript
it('loads data', async () => {
  render(<AsyncComponent />);
  expect(await screen.findByText('Loaded')).toBeInTheDocument();
});
```

## 📦 Mocked Dependencies

All automatically mocked in `vitest.setup.ts`:

- `next/navigation` → Mock router
- `next-intl` → Mock translations
- `@/i18n/hooks` → Mock i18n hooks
- `framer-motion` → Renders as HTML
- Supabase client → Mock API

## 📈 Coverage Reports

### View in Browser
```bash
npm run test:coverage
open coverage/index.html
```

### Coverage by File
- **exercise-utils.ts**: 81.7% ✅
- **i18n/utils.ts**: 100% ✅
- **utils.ts**: 81.39% ✅

## 🎯 Next Priority

1. Exercise components (MultipleChoice, FillBlank)
2. Authentication components (LoginForm, SignupForm)
3. Integration tests
4. E2E tests (Playwright)

## 📚 Docs

- Full guide: [TESTING_README.md](./TESTING_README.md)
- Implementation details: [TESTING_IMPLEMENTATION_SUMMARY.md](./TESTING_IMPLEMENTATION_SUMMARY.md)
- Vitest docs: https://vitest.dev/
- Testing Library: https://testing-library.com/

## ✅ Best Practices

1. Test user behavior, not implementation
2. Use semantic queries (getByRole, getByLabelText)
3. Keep tests fast (no actual API calls)
4. Write descriptive test names
5. Test accessibility (ARIA labels, keyboard nav)

---

**Last Updated**: Test infrastructure setup complete with 254 passing tests

# MathLessons - Project Plan & Architecture

## Executive Summary

**MathLessons** er en interaktiv webapplikation designet til at hjælpe danske børn i 1.-5. klasse (6-11 år) med at lære matematik gennem engagerende, legende øvelser og visuelle læringsværktøjer.

**Language:** Danish (Dansk)
**Design Philosophy:** Nordic design tradition - simplicity, functionality, minimalism, and child-centered pedagogy
**Technology Stack:** Next.js 15+ (App Router), React 19, TypeScript, PostgreSQL/Supabase

### Nordic Design Principles
- **Simplicity:** Clean, uncluttered interfaces with clear purpose
- **Functionality:** Every element serves the learning goal
- **Nature-inspired:** Colors and themes from the Nordic landscape
- **Equality:** Accessible and inclusive for all learners
- **Play-based learning:** Rooted in Nordic educational philosophy

---

## 1. PROJECT ARCHITECTURE

### 1.1 Next.js Structure Decision

**Recommended: App Router (Next.js 15+)**

**Rationale:**
- Server Components for better performance
- Improved data fetching with async/await
- Better SEO capabilities
- Streaming and Suspense support
- More intuitive routing with file-system conventions
- Enhanced loading states for better UX

### 1.2 Key Directories & Their Purposes

```
/app                    # App Router directory
  /api                  # API routes
  /(auth)              # Authentication routes (grouped)
  /(dashboard)         # Protected dashboard routes (grouped)
  /(public)            # Public marketing pages
  /fonts               # Custom fonts
  /globals.css         # Global styles
  
/components            # Reusable React components
  /ui                  # Base UI components (buttons, cards, etc.)
  /exercises           # Exercise-specific components
  /games               # Game components
  /dashboard           # Dashboard-specific components
  /layout              # Layout components
  
/lib                   # Utility functions and configurations
  /db                  # Database client and queries
  /auth                # Authentication utilities
  /constants           # Constants and configurations
  /utils               # Helper functions
  /hooks               # Custom React hooks
  
/types                 # TypeScript type definitions
  
/public                # Static assets
  /images              # Image assets
  /sounds              # Sound effects and music
  /animations          # Animation files (Lottie, etc.)
  
/data                  # Static data files
  /exercises           # Exercise definitions
  /questions           # Question banks
  
/config                # Configuration files
  
/tests                 # Test files
  /e2e                 # End-to-end tests
  /unit                # Unit tests
  /integration         # Integration tests
```

### 1.3 State Management Approach

**Hybrid Approach:**

1. **Server State:** React Server Components + Next.js caching
   - Grade content
   - User progress (read)
   - Exercise data

2. **Client State:** Zustand (lightweight, simple)
   - Current exercise state
   - UI state (modals, sound settings)
   - Temporary form data

3. **Form State:** React Hook Form
   - Exercise submissions
   - User settings
   - Profile management

4. **Auth State:** NextAuth.js (Auth.js v5)
   - Session management
   - User authentication

**Why This Approach:**
- Minimizes client-side state complexity
- Leverages Next.js caching capabilities
- Zustand is simple enough for children-focused app
- No unnecessary re-renders

### 1.4 Data Persistence Strategy

**Primary Database: PostgreSQL (via Supabase)**

**Architecture:**
```
Supabase Stack:
├── PostgreSQL (Main database)
├── Auth (User authentication)
├── Storage (Images, avatars)
└── Edge Functions (Complex calculations)
```

**Data Models:**

```sql
-- Users (managed by Supabase Auth)
-- Extended with custom profile table

-- profiles
id (uuid, FK to auth.users)
username (text)
display_name (text)
avatar_url (text)
grade_level (int)
points (int)
streak_days (int)
created_at (timestamp)
updated_at (timestamp)

-- lessons
id (serial)
grade_level (int)
topic (text)
title (text)
description (text)
order (int)
difficulty (enum: easy, medium, hard)
is_active (boolean)

-- exercises
id (serial)
lesson_id (FK)
type (enum: multiple_choice, fill_blank, drag_drop, etc.)
question_data (jsonb)
correct_answer (jsonb)
points (int)
time_limit (int, nullable)
hints (jsonb)

-- user_progress
id (serial)
user_id (FK)
lesson_id (FK)
status (enum: not_started, in_progress, completed)
score (int)
attempts (int)
completed_at (timestamp, nullable)

-- exercise_attempts
id (serial)
user_id (FK)
exercise_id (FK)
answer_given (jsonb)
is_correct (boolean)
time_taken (int)
hints_used (int)
created_at (timestamp)

-- achievements
id (serial)
name (text)
description (text)
icon (text)
points_required (int)

-- user_achievements
id (serial)
user_id (FK)
achievement_id (FK)
unlocked_at (timestamp)
```

**Caching Strategy:**
- Next.js built-in caching for static content
- Revalidate on-demand for user progress
- Edge caching for lesson content (CDN)

---

## 2. CORE FEATURES (Prioritized)

### Phase 1: MVP (Minimum Viable Product) - 8-10 weeks

**Must-Have Features:**

1. **User Authentication & Profiles**
   - Parent/Guardian signup
   - Child profile creation (multiple children per account)
   - Grade level selection
   - Avatar customization (simple)

2. **Lesson Structure**
   - Browse lessons by grade
   - Sequential lesson unlocking
   - Clear learning objectives
   - Progress indicators

3. **Exercise Types (MVP Set):**
   - Multiple choice questions
   - Fill in the blank
   - True/False
   - Number drag-and-drop

4. **Progress Tracking**
   - Lesson completion status
   - Score tracking
   - Basic daily streak counter
   - Simple progress dashboard

5. **Core Math Content**
   - Grade 1: Addition & Subtraction (0-20)
   - Grade 2: Addition & Subtraction (0-100)
   - Grade 3: Multiplication tables (1-10)
   - Grade 4: Division basics
   - Grade 5: Fractions introduction

6. **Reward System (Basic)**
   - Points per correct answer
   - Stars per lesson completion
   - Simple badges (Bronze, Silver, Gold)

7. **Parent Dashboard**
   - View child progress
   - Time spent learning
   - Strengths and weaknesses report

### Phase 2: Enhanced Features - 4-6 weeks

1. **Advanced Exercise Types:**
   - Visual fraction exercises
   - Geometry shape matching
   - Word problems
   - Interactive number lines
   - Pattern recognition games

2. **Gamification:**
   - Character progression system
   - Unlockable themes
   - Achievement system
   - Leaderboards (class-based, optional)

3. **Expanded Content:**
   - All grade 1-5 topics (see section 4)
   - Practice mode
   - Challenge mode (timed)
   - Review wrong answers

4. **Adaptive Learning:**
   - Difficulty adjustment based on performance
   - Recommended next lessons
   - Weakness-focused practice

5. **Social Features:**
   - Class codes for teachers
   - Friend challenges (parent-approved)
   - Share achievements

### Phase 3: Advanced Features - 6-8 weeks

1. **AI-Powered Features:**
   - Personalized learning paths
   - Natural language hints
   - Step-by-step problem solving
   - Voice explanations (text-to-speech)

2. **Teacher Portal:**
   - Classroom management
   - Assign specific lessons
   - Track multiple students
   - Generate reports
   - Custom quizzes

3. **Offline Mode:**
   - Progressive Web App (PWA)
   - Download lessons for offline use
   - Sync when online

4. **Accessibility:**
   - Screen reader support
   - High contrast mode
   - Dyslexia-friendly fonts
   - Adjustable text size
   - Keyboard navigation

5. **Premium Features:**
   - Advanced analytics
   - Printable worksheets
   - Video tutorials
   - 1-on-1 tutoring integration

---

## 3. TECHNICAL SPECIFICATIONS

### 3.1 Core Dependencies

```json
{
  "dependencies": {
    "next": "^15.0.0",
    "react": "^19.0.0",
    "react-dom": "^19.0.0",
    "typescript": "^5.3.0",
    
    "@supabase/supabase-js": "^2.39.0",
    "@supabase/auth-helpers-nextjs": "^0.8.0",
    
    "next-auth": "^5.0.0",
    
    "zustand": "^4.5.0",
    "react-hook-form": "^7.49.0",
    "@hookform/resolvers": "^3.3.0",
    "zod": "^3.22.0",
    
    "tailwindcss": "^3.4.0",
    "autoprefixer": "^10.4.16",
    "postcss": "^8.4.32",
    
    "@radix-ui/react-dialog": "^1.0.5",
    "@radix-ui/react-dropdown-menu": "^2.0.6",
    "@radix-ui/react-progress": "^1.0.3",
    "@radix-ui/react-select": "^2.0.0",
    "@radix-ui/react-toast": "^1.1.5",
    
    "framer-motion": "^11.0.0",
    "react-confetti": "^6.1.0",
    "@lottiefiles/react-lottie-player": "^3.5.3",
    
    "react-dnd": "^16.0.1",
    "react-dnd-html5-backend": "^16.0.1",
    
    "recharts": "^2.10.0",
    "clsx": "^2.1.0",
    "tailwind-merge": "^2.2.0",
    
    "howler": "^2.2.4",
    "@types/howler": "^2.2.11"
  },
  "devDependencies": {
    "@types/node": "^20.10.0",
    "@types/react": "^18.2.45",
    "@types/react-dom": "^18.2.18",
    
    "eslint": "^8.56.0",
    "eslint-config-next": "^15.0.0",
    
    "prettier": "^3.1.0",
    "prettier-plugin-tailwindcss": "^0.5.9",
    
    "@playwright/test": "^1.40.0",
    "@testing-library/react": "^14.1.2",
    "@testing-library/jest-dom": "^6.1.5",
    "vitest": "^1.0.0"
  }
}
```

### 3.2 UI Framework & Design System

**Primary: Tailwind CSS**

**Rationale:**
- Rapid development
- Excellent customization
- Small bundle size
- Great documentation

**Component Library: Radix UI + shadcn/ui**

**Benefits:**
- Accessible by default
- Unstyled primitives (full control)
- Keyboard navigation
- ARIA compliant

**Design System Configuration:**

```javascript
// tailwind.config.js (excerpt)
{
  theme: {
    extend: {
      colors: {
        // Grade-specific colors (WCAG AA compliant)
        grade1: {
          primary: '#FF6B9D',    // Pink
          secondary: '#FFE66D',  // Yellow
          accent: '#95E1D3',     // Mint
        },
        grade2: {
          primary: '#A8E6CF',    // Light Green
          secondary: '#FFD93D',  // Golden Yellow
          accent: '#6BCF7F',     // Green
        },
        grade3: {
          primary: '#6C5CE7',    // Purple
          secondary: '#FFA502',  // Orange
          accent: '#FF6348',     // Coral
        },
        grade4: {
          primary: '#4ECDC4',    // Teal
          secondary: '#45B7D1',  // Blue
          accent: '#F7B731',     // Amber
        },
        grade5: {
          primary: '#5F27CD',    // Deep Purple
          secondary: '#00D2D3',  // Cyan
          accent: '#1DD1A1',     // Emerald
        },
      },
      fontFamily: {
        kids: ['Comic Neue', 'Quicksand', 'sans-serif'],
        display: ['Fredoka', 'Poppins', 'sans-serif'],
      },
      animation: {
        'bounce-soft': 'bounce 1s ease-in-out infinite',
        'wiggle': 'wiggle 1s ease-in-out infinite',
        'pop': 'pop 0.3s ease-out',
      },
    },
  },
}
```

### 3.3 Animation Libraries

1. **Framer Motion** (Primary)
   - Page transitions
   - Micro-interactions
   - Gesture-based interactions
   - Layout animations

2. **Lottie** (Illustrations)
   - Success animations
   - Loading states
   - Character animations
   - Decorative elements

3. **React Confetti**
   - Celebration moments
   - Achievement unlocks

4. **Custom CSS Animations**
   - Subtle UI feedback
   - Performance-critical animations

### 3.4 Sound System

**Library: Howler.js**

**Sound Categories:**
```
/public/sounds/
  /feedback/
    - correct.mp3
    - incorrect.mp3
    - click.mp3
    - success.mp3
  /music/
    - background-calm.mp3
    - victory-theme.mp3
  /characters/
    - character-cheer.mp3
    - encouragement.mp3
```

**Implementation:**
- Global sound manager (Zustand store)
- Parental controls for volume/mute
- Preload critical sounds
- Lazy load background music

### 3.5 Database Considerations

**Selected: Supabase (PostgreSQL)**

**Advantages:**
- PostgreSQL (robust, scalable)
- Built-in authentication
- Real-time subscriptions (live progress updates)
- Row-level security (RLS)
- File storage included
- Generous free tier
- Edge functions for serverless logic

**Alternative Considerations:**
- **Firebase:** Good alternative, but vendor lock-in
- **PlanetScale:** Excellent for MySQL lovers, but less features
- **MongoDB:** Overkill for structured educational data

**Migration Path:**
- Use Prisma ORM for database abstraction
- Easy migration if needed later

### 3.6 Additional Tools

**Analytics:**
- Vercel Analytics (performance)
- PostHog (product analytics, privacy-focused)
- Custom dashboard for educational metrics

**Error Tracking:**
- Sentry (error monitoring)
- LogRocket (session replay for debugging)

**Testing:**
- Playwright (E2E tests)
- Vitest (unit tests)
- React Testing Library (component tests)

**CI/CD:**
- GitHub Actions
- Automated testing pipeline
- Preview deployments on Vercel

---

## 4. MATH TOPICS BY GRADE LEVEL

### Grade 1 (Ages 6-7)

**Number Sense:**
- Counting (0-100)
- Number recognition
- Number sequencing
- Greater than / Less than
- Odd and Even numbers

**Addition:**
- Addition within 10
- Addition within 20
- Adding 10s
- Simple word problems

**Subtraction:**
- Subtraction within 10
- Subtraction within 20
- Subtracting 10s
- Simple word problems

**Measurement:**
- Comparing lengths (longer/shorter)
- Comparing weights (heavier/lighter)
- Measuring with non-standard units

**Geometry:**
- Basic 2D shapes (circle, square, triangle, rectangle)
- Shape recognition
- Shape patterns

**Time:**
- Days of the week
- Months of the year
- Telling time to the hour

**Money:**
- Coin recognition (penny, nickel, dime, quarter)
- Counting pennies

**Data:**
- Simple picture graphs
- Sorting objects by attributes

---

### Grade 2 (Ages 7-8)

**Number Sense:**
- Place value (ones, tens, hundreds)
- Comparing numbers to 1000
- Skip counting (2s, 5s, 10s)
- Number patterns

**Addition:**
- Addition within 100 (with/without regrouping)
- Three-number addition
- Word problems

**Subtraction:**
- Subtraction within 100 (with/without regrouping)
- Word problems
- Checking subtraction with addition

**Multiplication:**
- Introduction to multiplication (repeated addition)
- Multiplication by 2, 5, 10
- Arrays and groups

**Measurement:**
- Measuring length (inches, feet, centimeters, meters)
- Measuring capacity
- Measuring weight

**Geometry:**
- 3D shapes (cube, sphere, cone, cylinder)
- Lines and angles (basic)
- Symmetry

**Time:**
- Telling time to 5 minutes
- AM and PM
- Elapsed time (simple)

**Money:**
- Counting mixed coins
- Dollar bills
- Making change

**Fractions:**
- Equal parts
- Halves, thirds, fourths

**Data:**
- Bar graphs
- Pictographs with scales
- Tally charts

---

### Grade 3 (Ages 8-9)

**Number Sense:**
- Place value to 10,000
- Rounding to nearest 10, 100
- Comparing and ordering multi-digit numbers

**Addition & Subtraction:**
- Multi-digit addition and subtraction
- Estimation strategies
- Complex word problems

**Multiplication:**
- Multiplication facts (0-12)
- Properties of multiplication (commutative, associative, distributive)
- Multiplying by multiples of 10
- 2-digit by 1-digit multiplication

**Division:**
- Division as inverse of multiplication
- Division facts (0-12)
- Division with remainders
- 2-digit by 1-digit division

**Fractions:**
- Equivalent fractions
- Comparing fractions
- Adding fractions (same denominator)
- Subtracting fractions (same denominator)
- Fractions on number line

**Decimals:**
- Introduction to decimals
- Decimal place value (tenths, hundredths)
- Comparing decimals

**Measurement:**
- Perimeter
- Area of rectangles
- Volume and capacity
- Mass and weight

**Geometry:**
- Types of angles (right, acute, obtuse)
- Parallel and perpendicular lines
- Quadrilaterals
- Triangles

**Time:**
- Elapsed time (hours and minutes)
- Time intervals
- Calendar problems

**Money:**
- Adding and subtracting money
- Making change from $10, $20
- Simple budgeting

**Data:**
- Scaled bar graphs
- Line plots
- Interpreting data

---

### Grade 4 (Ages 9-10)

**Number Sense:**
- Place value to 1,000,000
- Rounding multi-digit numbers
- Prime and composite numbers
- Factors and multiples

**Multi-Digit Operations:**
- Multi-digit multiplication
- Long division
- Order of operations (introduction)

**Fractions:**
- Equivalent fractions (advanced)
- Simplifying fractions
- Adding/subtracting fractions (different denominators)
- Multiplying fractions by whole numbers
- Mixed numbers and improper fractions

**Decimals:**
- Decimal operations (addition, subtraction)
- Decimal multiplication (by whole numbers)
- Comparing and ordering decimals
- Rounding decimals

**Measurement:**
- Converting units (customary and metric)
- Perimeter of irregular shapes
- Area of complex shapes
- Angle measurement

**Geometry:**
- Lines, line segments, rays
- Types of triangles (equilateral, isosceles, scalene)
- Symmetry and transformations (reflection, rotation, translation)

**Time:**
- Complex elapsed time problems
- Time zones (introduction)

**Algebraic Thinking:**
- Patterns and sequences
- Input-output tables
- Simple expressions
- Variables (introduction)

**Data:**
- Line graphs
- Stem-and-leaf plots
- Mode, median, range

---

### Grade 5 (Ages 10-11)

**Number Sense:**
- Place value to billions
- Powers of 10
- Exponents (introduction)
- Negative numbers (introduction)

**Operations:**
- Multi-digit multiplication and division (mastery)
- Order of operations (PEMDAS/BODMAS)
- Mental math strategies

**Fractions:**
- Adding/subtracting fractions (any denominator)
- Multiplying fractions
- Dividing fractions (introduction)
- Fractions in word problems

**Decimals:**
- All decimal operations
- Dividing decimals
- Decimal word problems

**Percentages:**
- Understanding percentages
- Percentage of a number
- Converting between fractions, decimals, percentages

**Ratios and Proportions:**
- Introduction to ratios
- Equivalent ratios
- Simple proportions

**Measurement:**
- Volume of rectangular prisms
- Converting between units (advanced)
- Area of triangles and parallelograms

**Geometry:**
- Coordinate planes (all four quadrants)
- Plotting points
- Properties of 2D shapes
- Volume and surface area (introduction)

**Algebraic Thinking:**
- Solving simple equations
- Graphing simple equations
- Function tables
- Writing expressions

**Data & Probability:**
- Mean (average)
- Probability (basic)
- Combinations and permutations (introduction)
- Multiple data representations

---

## 5. COMPLETE FILE STRUCTURE

```
MathLessons/
│
├── .github/
│   ├── workflows/
│   │   ├── ci.yml
│   │   ├── deploy.yml
│   │   └── test.yml
│   └── ISSUE_TEMPLATE/
│
├── .vscode/
│   ├── settings.json
│   └── extensions.json
│
├── app/
│   ├── (auth)/
│   │   ├── login/
│   │   │   └── page.tsx
│   │   ├── signup/
│   │   │   └── page.tsx
│   │   ├── forgot-password/
│   │   │   └── page.tsx
│   │   └── layout.tsx
│   │
│   ├── (dashboard)/
│   │   ├── dashboard/
│   │   │   ├── page.tsx
│   │   │   └── loading.tsx
│   │   ├── lessons/
│   │   │   ├── page.tsx
│   │   │   ├── [gradeId]/
│   │   │   │   ├── page.tsx
│   │   │   │   └── [topicId]/
│   │   │   │       ├── page.tsx
│   │   │   │       └── [lessonId]/
│   │   │   │           └── page.tsx
│   │   │   └── loading.tsx
│   │   ├── practice/
│   │   │   ├── page.tsx
│   │   │   └── [exerciseId]/
│   │   │       └── page.tsx
│   │   ├── achievements/
│   │   │   └── page.tsx
│   │   ├── profile/
│   │   │   ├── page.tsx
│   │   │   └── settings/
│   │   │       └── page.tsx
│   │   ├── parent/
│   │   │   ├── page.tsx
│   │   │   ├── progress/
│   │   │   │   └── page.tsx
│   │   │   └── settings/
│   │   │       └── page.tsx
│   │   └── layout.tsx
│   │
│   ├── (public)/
│   │   ├── page.tsx
│   │   ├── about/
│   │   │   └── page.tsx
│   │   ├── pricing/
│   │   │   └── page.tsx
│   │   ├── faq/
│   │   │   └── page.tsx
│   │   └── layout.tsx
│   │
│   ├── api/
│   │   ├── auth/
│   │   │   └── [...nextauth]/
│   │   │       └── route.ts
│   │   ├── exercises/
│   │   │   ├── route.ts
│   │   │   ├── [id]/
│   │   │   │   └── route.ts
│   │   │   └── submit/
│   │   │       └── route.ts
│   │   ├── progress/
│   │   │   ├── route.ts
│   │   │   └── [userId]/
│   │   │       └── route.ts
│   │   ├── achievements/
│   │   │   └── route.ts
│   │   ├── leaderboard/
│   │   │   └── route.ts
│   │   └── webhooks/
│   │       └── stripe/
│   │           └── route.ts
│   │
│   ├── fonts/
│   │   ├── comic-neue/
│   │   ├── fredoka/
│   │   └── quicksand/
│   │
│   ├── globals.css
│   ├── layout.tsx
│   ├── error.tsx
│   ├── not-found.tsx
│   └── loading.tsx
│
├── components/
│   ├── ui/
│   │   ├── button.tsx
│   │   ├── card.tsx
│   │   ├── dialog.tsx
│   │   ├── dropdown-menu.tsx
│   │   ├── input.tsx
│   │   ├── label.tsx
│   │   ├── progress.tsx
│   │   ├── select.tsx
│   │   ├── toast.tsx
│   │   ├── toaster.tsx
│   │   ├── avatar.tsx
│   │   ├── badge.tsx
│   │   ├── separator.tsx
│   │   └── skeleton.tsx
│   │
│   ├── exercises/
│   │   ├── ExerciseContainer.tsx
│   │   ├── MultipleChoice.tsx
│   │   ├── FillInBlank.tsx
│   │   ├── DragAndDrop.tsx
│   │   ├── TrueFalse.tsx
│   │   ├── NumberLine.tsx
│   │   ├── FractionPie.tsx
│   │   ├── GeometryMatch.tsx
│   │   ├── WordProblem.tsx
│   │   ├── EquationBuilder.tsx
│   │   └── PatternRecognition.tsx
│   │
│   ├── games/
│   │   ├── MathRace.tsx
│   │   ├── NumberBubbles.tsx
│   │   ├── MathBingo.tsx
│   │   └── FlashCards.tsx
│   │
│   ├── dashboard/
│   │   ├── ProgressChart.tsx
│   │   ├── StreakCounter.tsx
│   │   ├── RecentActivity.tsx
│   │   ├── LessonCard.tsx
│   │   ├── AchievementCard.tsx
│   │   ├── PointsDisplay.tsx
│   │   └── DailyGoal.tsx
│   │
│   ├── layout/
│   │   ├── Header.tsx
│   │   ├── Sidebar.tsx
│   │   ├── Footer.tsx
│   │   ├── Navigation.tsx
│   │   └── MobileNav.tsx
│   │
│   ├── animations/
│   │   ├── SuccessAnimation.tsx
│   │   ├── LevelUpAnimation.tsx
│   │   ├── ConfettiEffect.tsx
│   │   └── CharacterAnimation.tsx
│   │
│   ├── feedback/
│   │   ├── CorrectFeedback.tsx
│   │   ├── IncorrectFeedback.tsx
│   │   ├── HintCard.tsx
│   │   └── EncouragementMessage.tsx
│   │
│   └── providers/
│       ├── AuthProvider.tsx
│       ├── ThemeProvider.tsx
│       ├── SoundProvider.tsx
│       └── QueryProvider.tsx
│
├── lib/
│   ├── db/
│   │   ├── client.ts
│   │   ├── queries/
│   │   │   ├── users.ts
│   │   │   ├── lessons.ts
│   │   │   ├── exercises.ts
│   │   │   ├── progress.ts
│   │   │   └── achievements.ts
│   │   └── migrations/
│   │       ├── 001_initial_schema.sql
│   │       ├── 002_add_achievements.sql
│   │       └── 003_add_teacher_portal.sql
│   │
│   ├── auth/
│   │   ├── auth-config.ts
│   │   ├── auth-utils.ts
│   │   └── middleware.ts
│   │
│   ├── constants/
│   │   ├── grades.ts
│   │   ├── topics.ts
│   │   ├── exercise-types.ts
│   │   ├── achievements.ts
│   │   └── colors.ts
│   │
│   ├── utils/
│   │   ├── cn.ts
│   │   ├── format-time.ts
│   │   ├── calculate-score.ts
│   │   ├── difficulty-adjuster.ts
│   │   ├── random-question.ts
│   │   └── validators.ts
│   │
│   ├── hooks/
│   │   ├── use-user.ts
│   │   ├── use-progress.ts
│   │   ├── use-sound.ts
│   │   ├── use-timer.ts
│   │   ├── use-exercise.ts
│   │   └── use-achievements.ts
│   │
│   └── stores/
│       ├── exercise-store.ts
│       ├── ui-store.ts
│       └── sound-store.ts
│
├── types/
│   ├── index.ts
│   ├── database.ts
│   ├── exercises.ts
│   ├── user.ts
│   ├── lessons.ts
│   └── achievements.ts
│
├── data/
│   ├── exercises/
│   │   ├── grade-1/
│   │   │   ├── addition.json
│   │   │   ├── subtraction.json
│   │   │   └── shapes.json
│   │   ├── grade-2/
│   │   │   ├── addition.json
│   │   │   ├── subtraction.json
│   │   │   ├── multiplication-intro.json
│   │   │   └── fractions-intro.json
│   │   ├── grade-3/
│   │   │   ├── multiplication.json
│   │   │   ├── division.json
│   │   │   ├── fractions.json
│   │   │   └── geometry.json
│   │   ├── grade-4/
│   │   │   ├── multi-digit-ops.json
│   │   │   ├── fractions-advanced.json
│   │   │   ├── decimals.json
│   │   │   └── algebra-intro.json
│   │   └── grade-5/
│   │       ├── fractions-mastery.json
│   │       ├── decimals-mastery.json
│   │       ├── percentages.json
│   │       ├── ratios.json
│   │       └── algebra.json
│   │
│   └── questions/
│       ├── word-problems/
│       ├── quick-math/
│       └── challenge-mode/
│
├── public/
│   ├── images/
│   │   ├── avatars/
│   │   ├── characters/
│   │   ├── backgrounds/
│   │   ├── icons/
│   │   └── illustrations/
│   │
│   ├── sounds/
│   │   ├── feedback/
│   │   │   ├── correct.mp3
│   │   │   ├── incorrect.mp3
│   │   │   ├── success.mp3
│   │   │   └── click.mp3
│   │   ├── music/
│   │   │   ├── background-calm.mp3
│   │   │   └── victory-theme.mp3
│   │   └── characters/
│   │       ├── cheer.mp3
│   │       └── encouragement.mp3
│   │
│   ├── animations/
│   │   ├── success.json
│   │   ├── level-up.json
│   │   ├── character-happy.json
│   │   └── loading.json
│   │
│   ├── favicon.ico
│   ├── logo.svg
│   └── manifest.json
│
├── config/
│   ├── site.ts
│   ├── navigation.ts
│   └── grade-progressions.ts
│
├── tests/
│   ├── e2e/
│   │   ├── auth.spec.ts
│   │   ├── lessons.spec.ts
│   │   ├── exercises.spec.ts
│   │   └── progress.spec.ts
│   │
│   ├── unit/
│   │   ├── utils.test.ts
│   │   ├── score-calculator.test.ts
│   │   └── validators.test.ts
│   │
│   └── integration/
│       ├── api-exercises.test.ts
│       └── api-progress.test.ts
│
├── scripts/
│   ├── seed-database.ts
│   ├── generate-exercises.ts
│   └── migrate.ts
│
├── docs/
│   ├── ARCHITECTURE.md
│   ├── API.md
│   ├── DEPLOYMENT.md
│   ├── CONTRIBUTING.md
│   └── EXERCISES_GUIDE.md
│
├── .env.local.example
├── .env.local
├── .eslintrc.json
├── .gitignore
├── .prettierrc
├── next.config.js
├── tailwind.config.ts
├── tsconfig.json
├── package.json
├── README.md
├── LICENSE
└── PROJECT_PLAN.md (this file)
```

---

## 6. IMPLEMENTATION ROADMAP

### Week 1-2: Project Setup & Foundation
- [ ] Initialize Next.js project
- [ ] Setup Supabase database
- [ ] Configure authentication
- [ ] Design system implementation (Tailwind)
- [ ] Base component library (shadcn/ui)
- [ ] Type definitions

### Week 3-4: Core Authentication & User Management
- [ ] User signup/login
- [ ] Parent dashboard
- [ ] Child profile creation
- [ ] Grade level selection
- [ ] Avatar system

### Week 5-6: Lesson Structure & Content
- [ ] Lesson browsing interface
- [ ] Grade-level navigation
- [ ] Topic organization
- [ ] Lesson detail pages
- [ ] Progress indicators

### Week 7-8: Exercise System (MVP)
- [ ] Multiple choice component
- [ ] Fill in blank component
- [ ] True/False component
- [ ] Exercise submission logic
- [ ] Score calculation
- [ ] Feedback system

### Week 9-10: Progress & Rewards
- [ ] Progress tracking
- [ ] Points system
- [ ] Basic achievements
- [ ] Streak counter
- [ ] Dashboard analytics

### Week 11-12: Content Population & Testing
- [ ] Grade 1 content
- [ ] Grade 2 content
- [ ] Grade 3 content (basic)
- [ ] End-to-end testing
- [ ] User acceptance testing
- [ ] Performance optimization

### Week 13-14: Polish & Launch Prep
- [ ] UI/UX refinements
- [ ] Accessibility audit
- [ ] Security review
- [ ] Documentation
- [ ] Beta testing
- [ ] Production deployment

---

## 7. TECHNICAL BEST PRACTICES

### 7.1 Code Organization
- Feature-based folder structure
- Colocation of related files
- Shared utilities in `/lib`
- Consistent naming conventions

### 7.2 Performance Optimizations
- Image optimization (next/image)
- Font optimization (next/font)
- Code splitting (dynamic imports)
- Server Components for static content
- Client Components only when needed
- Memoization (useMemo, useCallback)
- Virtual scrolling for long lists

### 7.3 Security Considerations
- Row-level security (Supabase RLS)
- Input validation (zod schemas)
- SQL injection protection
- XSS prevention
- CSRF protection
- Secure session management
- Environment variables for secrets

### 7.4 Accessibility (WCAG 2.1 AA)
- Semantic HTML
- ARIA labels
- Keyboard navigation
- Focus management
- Color contrast ratios
- Screen reader testing
- Alternative text for images

### 7.5 SEO Optimization
- Metadata API (Next.js 15)
- Structured data (JSON-LD)
- Sitemap generation
- Robots.txt
- Open Graph tags
- Twitter Cards

---

## 8. DEPLOYMENT STRATEGY

### Hosting Platform: Vercel

**Benefits:**
- Zero-config deployment
- Automatic HTTPS
- Edge network (global CDN)
- Preview deployments
- Serverless functions
- Analytics included
- Excellent Next.js integration

### Environment Setup

**Production:**
- Vercel Pro (for analytics)
- Supabase Pro (for performance)
- Custom domain
- CDN for assets

**Staging:**
- Preview deployments
- Test database
- Automated testing

**Development:**
- Local Supabase instance
- Local development server
- Hot module replacement

### Monitoring & Analytics

- Vercel Analytics (Web Vitals)
- Sentry (Error tracking)
- PostHog (User analytics)
- Custom logging (Winston)
- Database monitoring (Supabase dashboard)

---

## 9. BUDGET ESTIMATION

### Initial Development (MVP)
- Development time: 12-14 weeks
- Team size: 2-3 developers
- Designer: 1 (part-time)
- Estimated cost: $80,000 - $120,000

### Monthly Operating Costs (Small Scale)

**Infrastructure:**
- Vercel Pro: $20/month
- Supabase Pro: $25/month
- Domain & SSL: $15/month
- Total: ~$60/month

**Tools & Services:**
- Sentry (Errors): $26/month
- PostHog (Analytics): $0 (free tier, then $450/month)
- Email service: $15/month
- Total: ~$40-500/month

**Initial Total: $100-600/month**

### Scaling Costs (10,000 users)
- Vercel: $150/month
- Supabase: $100/month
- PostHog: $450/month
- Email: $50/month
- CDN: $50/month
- Total: ~$800/month

---

## 10. SUCCESS METRICS (KPIs)

### User Engagement
- Daily active users (DAU)
- Session duration
- Exercises completed per session
- Return rate (7-day, 30-day)
- Streak maintenance rate

### Learning Effectiveness
- Accuracy rate improvement over time
- Topic mastery rate
- Time to complete lessons
- Hint usage frequency
- Retry rate per exercise

### Business Metrics
- User acquisition cost
- Conversion rate (free to paid)
- Churn rate
- Monthly recurring revenue (if premium)
- Net Promoter Score (NPS)

### Technical Metrics
- Page load time (< 2s)
- Time to Interactive (< 3s)
- Error rate (< 0.1%)
- API response time (< 200ms)
- Uptime (> 99.9%)

---

## 11. RISKS & MITIGATION

### Technical Risks

**Risk:** Performance issues with many users
**Mitigation:** Caching, CDN, database optimization, load testing

**Risk:** Database costs scaling unexpectedly
**Mitigation:** Query optimization, connection pooling, monitoring

**Risk:** Browser compatibility issues
**Mitigation:** Progressive enhancement, polyfills, extensive testing

### Product Risks

**Risk:** Low user engagement
**Mitigation:** A/B testing, user feedback loops, gamification

**Risk:** Content not age-appropriate
**Mitigation:** Educational consultant review, parent testing

**Risk:** Competition from established platforms
**Mitigation:** Unique value proposition, superior UX, niche focus

### Business Risks

**Risk:** Lack of adoption
**Mitigation:** Marketing strategy, teacher partnerships, free tier

**Risk:** Regulatory compliance (COPPA, GDPR)
**Mitigation:** Legal review, privacy-first design, parental controls

---

## 12. FUTURE ENHANCEMENTS

### Phase 4+ (Beyond 6 months)

1. **Mobile Apps**
   - React Native apps (iOS/Android)
   - Offline functionality
   - Push notifications

2. **AI Tutor**
   - Personalized explanations
   - Natural language processing
   - Adaptive difficulty (ML-based)

3. **Multiplayer Features**
   - Real-time competitions
   - Collaborative problem-solving
   - Virtual classrooms

4. **Content Expansion**
   - Pre-K content
   - Middle school content
   - Science & Reading integration

5. **Hardware Integration**
   - Tablet stylus support
   - Interactive whiteboards
   - VR/AR experiences

6. **Parent/Teacher Tools**
   - Curriculum alignment tools
   - Custom assessment creation
   - Advanced reporting

---

## CONCLUSION

MathLessons is positioned to be a comprehensive, engaging mathematics learning platform for elementary students. The architecture is designed to be scalable, maintainable, and performant from day one.

**Key Success Factors:**
1. Child-friendly, engaging UX
2. Solid educational foundation
3. Progressive enhancement
4. Data-driven improvements
5. Community feedback integration

**Next Steps:**
1. Review and approve this plan
2. Assemble development team
3. Setup project infrastructure
4. Begin Sprint 1 (Week 1-2)
5. Establish stakeholder review cadence

---

**Document Version:** 1.0
**Last Updated:** February 20, 2026
**Author:** Senior Software Architect
**Status:** Ready for Review

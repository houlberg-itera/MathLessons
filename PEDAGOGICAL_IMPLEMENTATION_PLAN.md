# Pedagogical Improvements - Detailed Implementation Plan

**Date:** February 25, 2026  
**Based On:** [PEDAGOGICAL_REVIEW_REPORT.md](PEDAGOGICAL_REVIEW_REPORT.md)  
**Prepared By:** Planning Subagent  
**For:** Development Team & GitHub Issue Creation

---

## Executive Summary

This document provides the complete technical implementation plan for 10 pedagogical improvements identified in the expert review. The improvements will enhance learning outcomes by shifting from extrinsic to intrinsic motivation, adding metacognitive support, and implementing adaptive learning.

**Total Estimated Effort:** ~94.5 hours implementation + ~25 hours testing = **119.5 hours total**  
*(Updated Feb 25, 2026: Issue #33/Improvement 2.4 cancelled - removed 0.5h)*

**Critical Path:** Quick wins → Motivation redesign → Adaptive learning → Accessibility

**Expected Outcomes:**
- ✅ 30-40% shift from extrinsic to intrinsic motivation
- ✅ 15-20% increase in time on task
- ✅ 85%+ lesson completion rates
- ✅ +25% accessibility for diverse learners

**Client Decision Notice:** Issue #33 (Remove Retry Button) cancelled per client decision - retry button will remain as user choice feature despite pedagogical recommendation.

---

## Table of Contents

1. [Implementation Overview](#1-implementation-overview)
2. [Technical Architecture](#2-technical-architecture)
3. [Detailed Implementation Plans](#3-detailed-implementation-plans)
4. [Dependency Analysis](#4-dependency-analysis)
5. [Implementation Timeline](#5-implementation-timeline)
6. [Risk Assessment](#6-risk-assessment)
7. [Testing Strategy](#7-testing-strategy)
8. [Release Strategy](#8-release-strategy)
9. [Success Metrics](#9-success-metrics)
10. [GitHub Issues Template](#10-github-issues-template)

---

## 1. Implementation Overview

### 1.1 Priority Matrix

| ID | Improvement | Impact | Effort | ROI | Priority | Sprint |
|----|-------------|--------|--------|-----|----------|--------|
| **2.4** | ~~Remove "Retry" button~~ | ⭐⭐⭐⭐⭐ | ~~0.5h~~ | ★★★★★ | **CANCELLED** | ~~1~~ |
| **2.3** | Add "Hvorfor?" explanations | ⭐⭐⭐⭐⭐ | 10h | ★★★★★ | **HIGH** | 1 |
| **2.2** | Replace streak with learning days | ⭐⭐⭐⭐⭐ | 8h | ★★★★★ | **HIGH** | 2 |
| **2.1** | Replace points with skills | ⭐⭐⭐⭐⭐ | 12h | ★★★★☆ | **HIGH** | 2-3 |
| **2.5** | Adaptive difficulty | ⭐⭐⭐⭐⭐ | 18h | ★★★★☆ | **HIGH** | 4-5 |
| **2.6** | Context-aware feedback | ⭐⭐⭐⭐ | 8h | ★★★★☆ | **MEDIUM** | 3 |
| **2.7** | Age-adaptive lesson length | ⭐⭐⭐⭐ | 10h | ★★★★☆ | **MEDIUM** | 5 |
| **2.8** | Spaced repetition | ⭐⭐⭐⭐ | 16h | ★★★☆☆ | **MEDIUM** | 7+ |
| **3.1** | Audio narration | ⭐⭐⭐⭐ | 8h | ★★★★☆ | **MEDIUM** | 6 |
| **4.4** | Cognitive accessibility | ⭐⭐⭐⭐ | 16h | ★★★☆☆ | **MEDIUM** | 6 |

### 1.2 Sprint Allocation

**Sprint 1 (Week 1):** Quick Wins - Add "Hvorfor?" Framework *(12h, was 12.5h)*  
**Sprint 2-3 (Weeks 2-3):** Motivation Redesign - Skills, Learning Days, Context Feedback  
**Sprint 4-5 (Weeks 4-5):** Adaptive Learning - Prerequisites, Difficulty Adjustment  
**Sprint 6 (Week 6):** Accessibility - Audio, Cognitive Settings  
**Sprint 7+ (Future):** Advanced Features - Spaced Repetition, Growth Viz

**Note:** ~~Remove Retry~~ cancelled per client decision (Issue #33/Improvement 2.4)

---

## 2. Technical Architecture

### 2.1 Database Schema Changes

#### New Tables Required

```sql
-- Skills tracking table
CREATE TABLE skills (
  id SERIAL PRIMARY KEY,
  skill_key TEXT UNIQUE NOT NULL, -- e.g., 'counting_to_10'
  display_name_da TEXT NOT NULL,   -- 'Tælle til 10'
  display_name_en TEXT NOT NULL,   -- 'Count to 10'
  grade_level INTEGER NOT NULL CHECK (grade_level >= 1 AND grade_level <= 5),
  category TEXT NOT NULL,          -- 'Counting', 'Addition', etc.
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- User mastered skills
CREATE TABLE user_skills (
  id SERIAL PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  skill_id INTEGER NOT NULL REFERENCES skills(id) ON DELETE CASCADE,
  mastered_at TIMESTAMPTZ DEFAULT NOW(),
  mastery_level INTEGER DEFAULT 100 CHECK (mastery_level >= 0 AND mastery_level <= 100),
  UNIQUE(user_id, skill_id)
);

-- Review items for spaced repetition (Sprint 7+)
CREATE TABLE review_items (
  id SERIAL PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  exercise_id INTEGER NOT NULL REFERENCES exercises(id) ON DELETE CASCADE,
  last_reviewed TIMESTAMPTZ DEFAULT NOW(),
  interval_days INTEGER DEFAULT 1 NOT NULL,
  consecutive_correct INTEGER DEFAULT 0 NOT NULL,
  next_review_date TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(user_id, exercise_id)
);

-- Lesson prerequisites (for adaptive difficulty)
CREATE TABLE lesson_prerequisites (
  lesson_id INTEGER NOT NULL REFERENCES lessons(id) ON DELETE CASCADE,
  prerequisite_lesson_id INTEGER NOT NULL REFERENCES lessons(id) ON DELETE CASCADE,
  minimum_score INTEGER DEFAULT 70 CHECK (minimum_score >= 0 AND minimum_score <= 100),
  PRIMARY KEY (lesson_id, prerequisite_lesson_id),
  CHECK (lesson_id != prerequisite_lesson_id) -- Can't be prerequisite of itself
);
```

#### Modified Tables

```sql
-- profiles table modifications
ALTER TABLE profiles 
  ADD COLUMN total_learning_days INTEGER DEFAULT 0 NOT NULL,
  ADD COLUMN learning_days_this_week INTEGER DEFAULT 0 NOT NULL,
  ADD COLUMN week_start_date DATE DEFAULT CURRENT_DATE;

-- Keep streak_days temporarily for migration, deprecated
ALTER TABLE profiles 
  ALTER COLUMN streak_days SET DEFAULT 0,
  ADD COLUMN use_streak_mode BOOLEAN DEFAULT false; -- For optional setting

-- exercises table modifications
ALTER TABLE exercises
  ADD COLUMN explanation_text TEXT, -- "Hvorfor?" explanation
  ADD COLUMN difficulty_level INTEGER DEFAULT 2 CHECK (difficulty_level >= 1 AND difficulty_level <= 5);

-- lessons table modifications
ALTER TABLE lessons
  ADD COLUMN max_exercises_grade_1 INTEGER DEFAULT 5,
  ADD COLUMN max_exercises_grade_2 INTEGER DEFAULT 7,
  ADD COLUMN max_exercises_grade_3 INTEGER DEFAULT 10,
  ADD COLUMN max_exercises_grade_4 INTEGER DEFAULT 12,
  ADD COLUMN max_exercises_grade_5 INTEGER DEFAULT 15,
  ADD COLUMN break_after_exercises INTEGER;
```

### 2.2 TypeScript Type Changes

```typescript
// src/types/database.types.ts - Additions

export interface DbProfile {
  // ... existing fields
  total_learning_days: number;
  learning_days_this_week: number;
  week_start_date: string;
  use_streak_mode: boolean;
}

export interface DbSkill {
  id: number;
  skill_key: string;
  display_name_da: string;
  display_name_en: string;
  grade_level: Grade;
  category: string;
  created_at: string;
}

export interface DbUserSkill {
  id: number;
  user_id: string;
  skill_id: number;
  mastered_at: string;
  mastery_level: number;
}

export interface DbLessonPrerequisite {
  lesson_id: number;
  prerequisite_lesson_id: number;
  minimum_score: number;
}

export interface DbReviewItem {
  id: number;
  user_id: string;
  exercise_id: number;
  last_reviewed: string;
  interval_days: number;
  consecutive_correct: number;
  next_review_date: string;
  created_at: string;
}

export interface DbExercise {
  // ... existing fields
  explanation_text: string | null;
  difficulty_level: number;
}

export interface DbLesson {
  // ... existing fields
  max_exercises_grade_1: number;
  max_exercises_grade_2: number;
  max_exercises_grade_3: number;
  max_exercises_grade_4: number;
  max_exercises_grade_5: number;
  break_after_exercises: number | null;
}
```

```typescript
// src/types/user.types.ts - Additions

export interface UserProfile {
  // ... existing fields
  totalLearningDays: number;
  learningDaysThisWeek: number;
  weekStartDate: Date;
  useStreakMode: boolean; // Optional setting
}

export interface Skill {
  id: number;
  skillKey: string;
  displayNameDa: string;
  displayNameEn: string;
  gradeLevel: Grade;
  category: string;
  createdAt: Date;
}

export interface UserSkill {
  id: number;
  userId: string;
  skillId: number;
  masteredAt: Date;
  masteryLevel: number;
}

export interface UserProfileWithSkills extends UserProfile {
  masteredSkills: Skill[];
  skillsInProgress: Skill[];
}
```

### 2.3 New Component Architecture

```
src/components/
├── dashboard/
│   ├── WelcomeHeader.tsx              # Modified: Skills instead of points
│   ├── QuickStats.tsx                 # Modified: Learning days instead of streak
│   ├── SkillsProgress.tsx             # NEW: Visual skills tracker
│   └── LessonCard.tsx                 # Modified: Show prerequisites
├── exercise/
│   ├── CompletionScreen.tsx           # Modified: Remove retry button
│   ├── FeedbackOverlay.tsx            # Modified: Add "Hvorfor?" button
│   ├── ExplanationModal.tsx           # NEW: Show explanation text
│   ├── BreakSuggestion.tsx            # NEW: Suggest breaks
│   └── ExerciseSessionContainer.tsx   # Modified: Break logic
├── feedback/
│   ├── ContextualFeedback.tsx         # NEW: Topic-aware feedback
│   └── FeedbackGenerator.ts           # NEW: Feedback logic
├── accessibility/
│   ├── AudioNarration.tsx             # NEW: Text-to-speech
│   ├── AccessibilitySettings.tsx      # NEW: Settings panel
│   └── useTextToSpeech.ts             # NEW: Custom hook
└── pedagogy/
    ├── AdaptiveDifficultyEngine.tsx   # NEW: Difficulty adjustment
    ├── PrerequisiteChecker.tsx        # NEW: Prerequisite validation
    └── SkillMasteryTracker.tsx        # NEW: Track mastery
```

---

## 3. Detailed Implementation Plans

### ~~IMPROVEMENT 2.4: Remove "Retry Lesson" Button~~ - CANCELLED

**Priority:** ~~CRITICAL~~ → **CANCELLED (CLIENT DECISION)**  
**Effort:** ~~0.5 hours~~ → 0 hours  
**Sprint:** ~~1~~ → N/A  
**Date Cancelled:** February 25, 2026

#### 3.4.1 Cancellation Notice

**CLIENT DECISION:** The client has decided to KEEP the retry button as a user choice feature, overriding the pedagogical expert's recommendation to remove it.

**Pedagogical Trade-off Acknowledged:**  
- **Expert Recommendation:** Remove retry button to reduce perfectionism pressure and align with Nordic "good enough" pedagogy
- **Client Decision:** Keep retry button to provide user autonomy and choice
- **Impact:** The retry button may subtly reinforce perfectionism and fixed mindset ("I must be perfect"), but the business decision prioritizes user choice

**No Implementation Required** - Retry button remains in CompletionScreen.tsx as-is.

---

~~#### 3.4.1 Technical Approach~~

~~Simple UI removal to eliminate perfectionism pressure.~~

#### 3.4.2 Implementation Steps

**Step 1: Remove Button from CompletionScreen (15 min)**

```typescript
// src/components/exercise/CompletionScreen.tsx
// BEFORE:
interface CompletionScreenProps {
  score: number;
  stars: number;
  onContinue: () => void;
  onRetryLesson: () => void; // ❌ REMOVE THIS
}

// AFTER:
interface CompletionScreenProps {
  score: number;
  stars: number;
  onContinue: () => void;
}

// Remove button JSX:
// ❌ DELETE:
// <Button onClick={onRetryLesson} variant="secondary">
//   {t('lesson.retryLesson')}
// </Button>
```

**Step 2: Update Parent Component Calls (10 min)**

```typescript
// src/app/grade/[grade]/lesson/[lessonId]/page.tsx
// Remove onRetryLesson handler and prop passing
```

**Step 3: Remove Translation Keys (5 min)**

```typescript
// src/translations/da.ts
// ❌ DELETE: retryLesson: 'Gentag lektion'
```

#### 3.4.3 Testing

- [ ] Verify CompletionScreen renders without error
- [ ] Check no broken prop references
- [ ] Test completion flow end-to-end

#### 3.4.4 Files Modified

- [src/components/exercise/CompletionScreen.tsx](src/components/exercise/CompletionScreen.tsx)
- [src/app/grade/[grade]/lesson/[lessonId]/page.tsx](src/app/grade/[grade]/lesson/[lessonId]/page.tsx)
- [src/translations/da.ts](src/translations/da.ts)

---

### IMPROVEMENT 2.3: Add "Hvorfor?" (Why?) Explanations

**Priority:** HIGH | **Effort:** 10 hours | **Sprint:** 1

#### 3.3.1 Technical Approach

Add optional metacognitive support by showing conceptual explanations after correct answers.

#### 3.3.2 Database Changes (1 hour)

**Migration:**

```sql
-- Migration: 20260225_add_exercise_explanations.sql
ALTER TABLE exercises
  ADD COLUMN explanation_text TEXT;

COMMENT ON COLUMN exercises.explanation_text IS 'Optional explanation of why answer is correct (metacognitive support)';

-- Sample data for testing (5 exercises)
UPDATE exercises SET explanation_text = 
  '3 + 2 = 5 fordi hvis du har 3 æbler og får 2 til, tæller du videre: 4, 5! 🍎🍎🍎 + 🍎🍎 = 🍎🍎🍎🍎🍎'
WHERE id = 1; -- Update with actual exercise IDs
```

#### 3.3.3 Type Updates (30 min)

```typescript
// src/types/database.types.ts
export interface DbExercise {
  // ... existing
  explanation_text: string | null;
}

// src/types/exercise.types.ts
export interface Exercise {
  // ... existing
  explanationText: string | null;
}

export interface ExerciseWithExplanation extends Exercise {
  showExplanation: boolean;
}
```

#### 3.3.4 Component Implementation (4 hours)

**FeedbackOverlay Enhancement:**

```typescript
// src/components/exercise/FeedbackOverlay.tsx
interface FeedbackOverlayProps {
  isCorrect: boolean;
  message: string;
  explanationText?: string | null; // NEW
  onClose: () => void;
  onShowExplanation?: () => void; // Analytics tracking
}

export function FeedbackOverlay({ 
  isCorrect, 
  message, 
  explanationText,
  onClose,
  onShowExplanation 
}: FeedbackOverlayProps) {
  const [showExplanation, setShowExplanation] = useState(false);
  const { t } = useTranslation();

  const handleShowExplanation = () => {
    setShowExplanation(true);
    onShowExplanation?.();
    
    // Track analytics
    trackEvent('explanation_viewed', {
      exercise_id: /* pass through props */,
      explanation_length: explanationText?.length
    });
  };

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className={cn(
        "feedback-overlay",
        isCorrect ? "bg-success-light" : "bg-warning-light"
      )}
    >
      {/* Existing feedback message */}
      <p className="text-xl font-bold">{message}</p>
      
      {/* NEW: Explanation button (only for correct answers) */}
      {isCorrect && explanationText && !showExplanation && (
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleShowExplanation}
          className="mt-4 px-6 py-3 bg-primary text-white rounded-lg flex items-center gap-2"
        >
          <span>🤔</span>
          <span>{t('exercise.whyButton')}</span>
        </motion.button>
      )}
      
      {/* Explanation display */}
      {showExplanation && explanationText && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-4 p-4 bg-white rounded-lg border-2 border-primary"
        >
          <div className="flex items-start gap-3">
            <span className="text-2xl">💡</span>
            <p className="text-base text-gray-700 leading-relaxed">
              {explanationText}
            </p>
          </div>
        </motion.div>
      )}
      
      <button onClick={onClose} className="mt-6 btn-primary">
        {t('common.continue')}
      </button>
    </motion.div>
  );
}
```

**ExplanationModal Component (NEW):**

```typescript
// src/components/exercise/ExplanationModal.tsx
interface ExplanationModalProps {
  isOpen: boolean;
  explanation: string;
  onClose: () => void;
}

export function ExplanationModal({ isOpen, explanation, onClose }: ExplanationModalProps) {
  if (!isOpen) return null;

  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      <div className="p-6">
        <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
          <span>💡</span>
          <span>Hvorfor?</span>
        </h3>
        <p className="text-lg leading-relaxed text-gray-700">
          {explanation}
        </p>
        <button onClick={onClose} className="mt-6 w-full btn-primary">
          Forstået!
        </button>
      </div>
    </Modal>
  );
}
```

#### 3.3.5 Translation Updates (15 min)

```typescript
// src/translations/da.ts
export default {
  exercise: {
    // ... existing
    whyButton: 'Hvorfor?',
    whyExplanation: 'Hvorfor er det rigtigt?',
    understood: 'Forstået!',
  }
}
```

#### 3.3.6 Sample Exercise Data (2.5 hours)

Create explanations for 10-15 sample exercises across different topics:

```typescript
// Sample explanations by topic
const sampleExplanations = {
  addition: [
    '3 + 2 = 5 fordi hvis du har 3 æbler og får 2 til, tæller du videre: 4, 5!',
    'Når vi lægger sammen, samler vi to grupper til én stor gruppe!',
    'Du kan altid tælle på fingrene: Start med 3, tilføj 2 mere!'
  ],
  subtraction: [
    '5 - 2 = 3 fordi hvis du har 5 kager og spiser 2, har du 3 tilbage!',
    'Minus betyder "tag væk". Vi starter med 5 og tager 2 væk.',
    'Du kan tælle baglæns: 5, 4, 3. Stop efter 2 trin!'
  ],
  counting: [
    'Efter 9 kommer altid 10! Det er det næste tal på tallinjen.',
    'Vi tæller i rækkefølge: hver gang går vi ét tal højere!',
    'Hvis du har 7 ting og tilføjer 1 mere, får du 8 ting!'
  ],
  shapes: [
    'En trekant har præcis 3 hjørner og 3 sider!',
    'En cirkel er rund hele vejen rundt - ingen hjørner!',
    'En firkant har 4 lige lange sider og 4 hjørner!'
  ],
  comparison: [
    '5 er større end 3 fordi det kommer senere på tallinjen!',
    'Jo højere tal, jo flere ting har vi!',
    'Hvis jeg har 7 kroner og du har 4, har jeg flere!'
  ]
};
```

#### 3.3.7 Analytics Tracking (1 hour)

```typescript
// src/lib/analytics.ts
export function trackExplanationViewed(exerciseId: number, explanation: string) {
  track('explanation_viewed', {
    exercise_id: exerciseId,
    explanation_length: explanation.length,
    timestamp: new Date().toISOString()
  });
}

export function trackExplanationSkipped(exerciseId: number) {
  track('explanation_skipped', {
    exercise_id: exerciseId,
    timestamp: new Date().toISOString()
  });
}
```

#### 3.3.8 Testing (1 hour)

- [ ] Unit test: FeedbackOverlay with/without explanation
- [ ] Integration test: Exercise flow with explanation viewing
- [ ] Visual test: Nordic design adherence
- [ ] Analytics test: Event tracking works
- [ ] Content test: All sample explanations display correctly
- [ ] i18n test: Danish translations correct

#### 3.3.9 Files Modified/Created

**Modified:**
- [src/components/exercise/FeedbackOverlay.tsx](src/components/exercise/FeedbackOverlay.tsx)
- [src/types/database.types.ts](src/types/database.types.ts)
- [src/types/exercise.types.ts](src/types/exercise.types.ts)
- [src/translations/da.ts](src/translations/da.ts)
- [supabase_schema.sql](supabase_schema.sql)

**Created:**
- `src/components/exercise/ExplanationModal.tsx`
- `supabase/migrations/20260225_add_exercise_explanations.sql`
- `scripts/seed-explanations.ts` (for sample data)

---

### IMPROVEMENT 2.2: Replace Streak with Learning Days

**Priority:** HIGH | **Effort:** 8 hours | **Sprint:** 2

#### 3.2.1 Technical Approach

Replace anxiety-inducing consecutive-day streak with cumulative learning days that never reset.

#### 3.2.2 Database Changes (1.5 hours)

```sql
-- Migration: 20260226_learning_days.sql
ALTER TABLE profiles
  ADD COLUMN total_learning_days INTEGER DEFAULT 0 NOT NULL,
  ADD COLUMN learning_days_this_week INTEGER DEFAULT 0 NOT NULL,
  ADD COLUMN week_start_date DATE DEFAULT CURRENT_DATE,
  ADD COLUMN use_streak_mode BOOLEAN DEFAULT false;

-- Migrate existing streak data to total_learning_days
-- Assume current streak represents minimum learning days
UPDATE profiles
SET total_learning_days = GREATEST(streak_days, 1)
WHERE streak_days > 0;

-- Set week_start_date to last Monday
UPDATE profiles
SET week_start_date = CURRENT_DATE - EXTRACT(DOW FROM CURRENT_DATE)::INTEGER + 1;

-- Add index for week-based queries
CREATE INDEX idx_profiles_week_start ON profiles(week_start_date);

COMMENT ON COLUMN profiles.total_learning_days IS 'Cumulative days practiced (never resets)';
COMMENT ON COLUMN profiles.learning_days_this_week IS 'Days practiced this week (resets Monday)';
COMMENT ON COLUMN profiles.use_streak_mode IS 'Optional: Use pressure-based streak instead of learning days';
```

#### 3.2.3 Type Updates (30 min)

```typescript
// src/types/database.types.ts
export interface DbProfile {
  // ... existing
  streak_days: number;              // @deprecated Keep for migration
  total_learning_days: number;      // NEW
  learning_days_this_week: number;  // NEW
  week_start_date: string;          // NEW
  use_streak_mode: boolean;         // NEW (optional setting)
}

// src/types/user.types.ts
export interface UserProfile {
  // ... existing
  streakDays: number;              // @deprecated
  totalLearningDays: number;
  learningDaysThisWeek: number;
  weekStartDate: Date;
  useStreakMode: boolean;
}

export interface LearningDaysStats {
  totalDays: number;
  thisWeekDays: number;
  weekGoal: number;        // Default: 4 days/week (flexible)
  isOnTrack: boolean;
}
```

#### 3.2.4 Utility Functions (2 hours)

```typescript
// src/lib/learning-days.ts

/**
 * Check if user practiced today
 */
export function hasPracticedToday(lastActiveAt: Date): boolean {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  
  const lastActive = new Date(lastActiveAt);
  lastActive.setHours(0, 0, 0, 0);
  
  return lastActive.getTime() === today.getTime();
}

/**
 * Check if week has rolled over
 */
export function isNewWeek(weekStartDate: Date): boolean {
  const today = new Date();
  const lastMonday = getStartOfWeek(today);
  const storedMonday = new Date(weekStartDate);
  
  return lastMonday.getTime() > storedMonday.getTime();
}

/**
 * Get start of week (Monday)
 */
export function getStartOfWeek(date: Date): Date {
  const day = date.getDay();
  const diff = (day === 0 ? -6 : 1) - day; // Adjust to Monday
  const monday = new Date(date);
  monday.setDate(date.getDate() + diff);
  monday.setHours(0, 0, 0, 0);
  return monday;
}

/**
 * Update learning days when user completes activity
 */
export async function incrementLearningDays(
  userId: string,
  currentProfile: UserProfile
): Promise<Partial<DbProfile>> {
  const practicedToday = hasPracticedToday(currentProfile.lastActiveAt);
  const newWeek = isNewWeek(currentProfile.weekStartDate);
  
  // Don't increment if already practiced today
  if (practicedToday && !newWeek) {
    return { last_active_at: new Date().toISOString() };
  }
  
  const updates: Partial<DbProfile> = {
    last_active_at: new Date().toISOString()
  };
  
  // Reset week counter if new week
  if (newWeek) {
    updates.week_start_date = getStartOfWeek(new Date()).toISOString();
    updates.learning_days_this_week = 1;
    updates.total_learning_days = currentProfile.totalLearningDays + 1;
  } else {
    // Increment both counters
    updates.learning_days_this_week = currentProfile.learningDaysThisWeek + 1;
    updates.total_learning_days = currentProfile.totalLearningDays + 1;
  }
  
  return updates;
}

/**
 * Calculate learning days statistics
 */
export function getLearningDaysStats(profile: UserProfile): LearningDaysStats {
  const weekGoal = 4; // Flexible: 4 out of 7 days
  
  return {
    totalDays: profile.totalLearningDays,
    thisWeekDays: profile.learningDaysThisWeek,
    weekGoal,
    isOnTrack: profile.learningDaysThisWeek >= 2 // On track if 2+ days by mid-week
  };
}
```

#### 3.2.5 WelcomeHeader Updates (2 hours)

```typescript
// src/components/dashboard/WelcomeHeader.tsx
import { getLearningDaysStats } from '@/lib/learning-days';

export function WelcomeHeader({ profile }: { profile: UserProfile }) {
  const { t } = useTranslation();
  const stats = getLearningDaysStats(profile);
  
  // BEFORE (streak mode):
  // 🔥 7 dages stribe!
  
  // AFTER (learning days mode):
  return (
    <div className="welcome-header">
      <h1>{t('dashboard.welcomeBack', { name: profile.displayName })}</h1>
      
      {profile.useStreakMode ? (
        // Optional: Keep streak for users who want it
        <div className="stat-badge">
          <span className="icon">🔥</span>
          <span className="value">{profile.streakDays}</span>
          <span className="label">{t('dashboard.streakDays')}</span>
        </div>
      ) : (
        // Default: Learning days (no pressure)
        <div className="learning-days-container">
          {/* Total learning days */}
          <div className="stat-badge primary">
            <span className="icon">📚</span>
            <span className="value">{stats.totalDays}</span>
            <span className="label">{t('dashboard.learningDays')}</span>
          </div>
          
          {/* This week progress */}
          <div className="stat-badge secondary">
            <span className="icon">📅</span>
            <span className="value">{stats.thisWeekDays}/{stats.weekGoal}</span>
            <span className="label">{t('dashboard.thisWeek')}</span>
          </div>
          
          {/* Encouragement message */}
          {stats.isOnTrack && (
            <p className="encouragement text-success">
              {t('dashboard.onTrackMessage')}
            </p>
          )}
        </div>
      )}
    </div>
  );
}
```

#### 3.2.6 QuickStats Updates (1 hour)

```typescript
// src/components/dashboard/QuickStats.tsx
export function QuickStats({ profile }: { profile: UserProfile }) {
  const stats = getLearningDaysStats(profile);
  
  return (
    <div className="quick-stats">
      {/* Learning days (not streak) */}
      <StatCard
        icon="📚"
        value={stats.totalDays}
        label={t('dashboard.totalLearningDays')}
        description={t('dashboard.learningDaysDescription')}
      />
      
      {/* Weekly goal progress */}
      <StatCard
        icon="📅"
        value={`${stats.thisWeekDays}/${stats.weekGoal}`}
        label={t('dashboard.weeklyGoal')}
        progress={(stats.thisWeekDays / stats.weekGoal) * 100}
      />
      
      {/* ... other stats */}
    </div>
  );
}
```

#### 3.2.7 Translation Updates (30 min)

```typescript
// src/translations/da.ts
export default {
  dashboard: {
    // ... existing
    learningDays: 'Læringsdage',
    totalLearningDays: 'Dage med læring',
    thisWeek: 'Denne uge',
    weeklyGoal: 'Ugens mål',
    learningDaysDescription: 'Antal dage du har lært matematik',
    onTrackMessage: 'Godt gået! Du er på vej med dit ugemål! 🎉',
    
    // @deprecated Keep for optional streak mode
    streakDays: 'Dages stribe',
  }
}
```

#### 3.2.8 Settings Panel (Optional - 30 min)

```typescript
// src/components/settings/LearningModeSettings.tsx
export function LearningModeSettings({ profile, onUpdate }: {
  profile: UserProfile;
  onUpdate: (updates: Partial<UserProfile>) => Promise<void>;
}) {
  return (
    <div className="settings-section">
      <h3>Motivationsindstillinger</h3>
      
      <RadioGroup
        value={profile.useStreakMode ? 'streak' : 'learning-days'}
        onValueChange={(value) => {
          onUpdate({ useStreakMode: value === 'streak' });
        }}
      >
        <RadioOption value="learning-days" recommended>
          <div>
            <strong>Læringsdage (Anbefalet)</strong>
            <p className="text-sm text-gray-600">
              Ingen pres - tæl dage du lærer, ikke stribet
            </p>
          </div>
        </RadioOption>
        
        <RadioOption value="streak">
          <div>
            <strong>Stribe-tilstand</strong>
            <p className="text-sm text-gray-600">
              Tæl på hinanden følgende dage (kan skabe pres)
            </p>
          </div>
        </RadioOption>
      </RadioGroup>
    </div>
  );
}
```

#### 3.2.9 Testing (1.5 hours)

- [ ] Unit test: `incrementLearningDays()` logic
- [ ] Unit test: `isNewWeek()` edge cases (Sunday → Monday)
- [ ] Unit test: `getLearningDaysStats()` calculations
- [ ] Integration test: Update learning days on lesson completion
- [ ] Integration test: Week rollover resets weekly counter
- [ ] Visual test: WelcomeHeader displays correctly
- [ ] Migration test: Streak data migrates to learning days

#### 3.2.10 Files Modified/Created

**Modified:**
- [src/components/dashboard/WelcomeHeader.tsx](src/components/dashboard/WelcomeHeader.tsx)
- [src/components/dashboard/QuickStats.tsx](src/components/dashboard/QuickStats.tsx)
- [src/types/database.types.ts](src/types/database.types.ts)
- [src/types/user.types.ts](src/types/user.types.ts)
- [src/translations/da.ts](src/translations/da.ts)

**Created:**
- `src/lib/learning-days.ts`
- `src/components/settings/LearningModeSettings.tsx` (optional)
- `supabase/migrations/20260226_learning_days.sql`

---

### IMPROVEMENT 2.1: Replace Points with Skills Mastered

**Priority:** HIGH | **Effort:** 12 hours | **Sprint:** 2-3

#### 3.1.1 Technical Approach

Shift from extrinsic (points) to intrinsic (skills) motivation by tracking and displaying mastered skills.

#### 3.1.2 Database Changes (2 hours)

```sql
-- Migration: 20260227_skills_system.sql

-- Skills catalog
CREATE TABLE skills (
  id SERIAL PRIMARY KEY,
  skill_key TEXT UNIQUE NOT NULL,
  display_name_da TEXT NOT NULL,
  display_name_en TEXT NOT NULL,
  grade_level INTEGER NOT NULL CHECK (grade_level >= 1 AND grade_level <= 5),
  category TEXT NOT NULL,
  description_da TEXT,
  icon TEXT DEFAULT '⭐',
  order_num INTEGER NOT NULL,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- User mastered skills
CREATE TABLE user_skills (
  id SERIAL PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  skill_id INTEGER NOT NULL REFERENCES skills(id) ON DELETE CASCADE,
  mastered_at TIMESTAMPTZ DEFAULT NOW(),
  mastery_level INTEGER DEFAULT 100 CHECK (mastery_level >= 0 AND mastery_level <= 100),
  first_demonstrated_lesson_id INTEGER REFERENCES lessons(id),
  UNIQUE(user_id, skill_id)
);

-- Link lessons to skills they teach
CREATE TABLE lesson_skills (
  lesson_id INTEGER NOT NULL REFERENCES lessons(id) ON DELETE CASCADE,
  skill_id INTEGER NOT NULL REFERENCES skills(id) ON DELETE CASCADE,
  is_primary_skill BOOLEAN DEFAULT true, -- Primary vs. supporting skill
  PRIMARY KEY (lesson_id, skill_id)
);

-- Indexes
CREATE INDEX idx_user_skills_user_id ON user_skills(user_id);
CREATE INDEX idx_user_skills_skill_id ON user_skills(skill_id);
CREATE INDEX idx_lesson_skills_lesson ON lesson_skills(lesson_id);
CREATE INDEX idx_skills_grade ON skills(grade_level, order_num);

-- Sample skills for Grade 1
INSERT INTO skills (skill_key, display_name_da, display_name_en, grade_level, category, description_da, icon, order_num) VALUES
  ('counting_to_10', 'Tælle til 10', 'Count to 10', 1, 'Counting', 'Kan tælle fra 1 til 10', '🔢', 1),
  ('counting_to_20', 'Tælle til 20', 'Count to 20', 1, 'Counting', 'Kan tælle fra 1 til 20', '🔢', 2),
  ('counting_backwards', 'Tælle baglæns', 'Count Backwards', 1, 'Counting', 'Kan tælle baglæns fra 10', '🔄', 3),
  ('addition_to_5', 'Plusopgaver til 5', 'Addition to 5', 1, 'Addition', 'Kan lægge tal sammen til 5', '➕', 4),
  ('addition_to_10', 'Plusopgaver til 10', 'Addition to 10', 1, 'Addition', 'Kan lægge tal sammen til 10', '➕', 5),
  ('subtraction_to_5', 'Minusopgaver til 5', 'Subtraction to 5', 1, 'Subtraction', 'Kan trække fra til 5', '➖', 6),
  ('subtraction_to_10', 'Minusopgaver til 10', 'Subtraction to 10', 1, 'Subtraction', 'Kan trække fra til 10', '➖', 7),
  ('recognize_numbers_to_20', 'Genkende tal til 20', 'Recognize Numbers to 20', 1, 'Number Recognition', 'Kan genkende tal fra 1-20', '👁️', 8),
  ('basic_shapes', 'Grundformer', 'Basic Shapes', 1, 'Geometry', 'Kan genkende cirkel, firkant, trekant', '🔺', 9),
  ('compare_numbers', 'Sammenligne tal', 'Compare Numbers', 1, 'Comparison', 'Kan finde større/mindre tal', '⚖️', 10);

-- Grade 2 skills (just a few examples)
INSERT INTO skills (skill_key, display_name_da, display_name_en, grade_level, category, description_da, icon, order_num) VALUES
  ('addition_to_20', 'Plusopgaver til 20', 'Addition to 20', 2, 'Addition', 'Kan lægge tal sammen til 20', '➕', 1),
  ('subtraction_to_20', 'Minusopgaver til 20', 'Subtraction to 20', 2, 'Subtraction', 'Kan trække fra til 20', '➖', 2),
  ('skip_counting_2s', 'Tælle i toere', 'Skip Count by 2s', 2, 'Counting', 'Kan tælle 2, 4, 6, 8...', '🔢', 3),
  ('skip_counting_5s', 'Tælle i femmere', 'Skip Count by 5s', 2, 'Counting', 'Kan tælle 5, 10, 15, 20...', '🔢', 4),
  ('simple_fractions', 'Enkle brøker', 'Simple Fractions', 2, 'Fractions', 'Forstår halve og fjerdedele', '½', 5);

-- Continue for grades 3-5...

COMMENT ON TABLE skills IS 'Catalog of mathematical skills students can master';
COMMENT ON TABLE user_skills IS 'Track which skills each student has mastered';
COMMENT ON COLUMN user_skills.mastery_level IS '0-100 indicates confidence in skill (100 = fully mastered)';
```

#### 3.1.3 Type Updates (1 hour)

```typescript
// src/types/database.types.ts
export interface DbSkill {
  id: number;
  skill_key: string;
  display_name_da: string;
  display_name_en: string;
  grade_level: Grade;
  category: string;
  description_da: string | null;
  icon: string;
  order_num: number;
  is_active: boolean;
  created_at: string;
}

export interface DbUserSkill {
  id: number;
  user_id: string;
  skill_id: number;
  mastered_at: string;
  mastery_level: number;
  first_demonstrated_lesson_id: number | null;
}

export interface DbLessonSkill {
  lesson_id: number;
  skill_id: number;
  is_primary_skill: boolean;
}

// src/types/skill.types.ts (NEW FILE)
export interface Skill {
  id: number;
  skillKey: string;
  displayNameDa: string;
  displayNameEn: string;
  gradeLevel: Grade;
  category: string;
  descriptionDa: string | null;
  icon: string;
  orderNum: number;
  isActive: boolean;
  createdAt: Date;
}

export interface UserSkill {
  id: number;
  userId: string;
  skillId: number;
  masteredAt: Date;
  masteryLevel: number;
  firstDemonstratedLessonId: number | null;
}

export interface SkillWithMetadata extends Skill {
  isMastered: boolean;
  masteredAt?: Date;
  masteryLevel?: number;
  relatedLessons: number[]; // Lesson IDs that teach this skill
}

export interface SkillsByCategory {
  [category: string]: SkillWithMetadata[];
}

export interface SkillProgress {
  totalSkills: number;
  masteredSkills: number;
  inProgress: number;
  notStarted: number;
  percentComplete: number;
}

// Conversion functions
export function dbSkillToSkill(dbSkill: DbSkill): Skill {
  return {
    id: dbSkill.id,
    skillKey: dbSkill.skill_key,
    displayNameDa: dbSkill.display_name_da,
    displayNameEn: dbSkill.display_name_en,
    gradeLevel: dbSkill.grade_level,
    category: dbSkill.category,
    descriptionDa: dbSkill.description_da,
    icon: dbSkill.icon,
    orderNum: dbSkill.order_num,
    isActive: dbSkill.is_active,
    createdAt: new Date(dbSkill.created_at)
  };
}
```

#### 3.1.4 Skills Logic & Utilities (2.5 hours)

```typescript
// src/lib/skills.ts

/**
 * Award skill to user when mastery demonstrated
 */
export async function awardSkill(
  userId: string,
  skillId: number,
  lessonId: number,
  score: number
): Promise<boolean> {
  const masteryThreshold = 80; // 80% to demonstrate mastery
  
  if (score < masteryThreshold) {
    return false;
  }
  
  // Check if already mastered
  const { data: existing } = await supabase
    .from('user_skills')
    .select('id')
    .eq('user_id', userId)
    .eq('skill_id', skillId)
    .single();
  
  if (existing) {
    // Already mastered, optionally update mastery_level
    await supabase
      .from('user_skills')
      .update({ 
        mastery_level: Math.max(existing.mastery_level, score) 
      })
      .eq('id', existing.id);
    return false;
  }
  
  // Award new skill
  await supabase
    .from('user_skills')
    .insert({
      user_id: userId,
      skill_id: skillId,
      mastery_level: score,
      first_demonstrated_lesson_id: lessonId,
      mastered_at: new Date().toISOString()
    });
  
  return true; // Newly mastered!
}

/**
 * Get all skills for a grade level
 */
export async function getSkillsForGrade(
  gradeLevel: Grade,
  userId?: string
): Promise<SkillWithMetadata[]> {
  // Get all skills for grade
  const { data: skills, error } = await supabase
    .from('skills')
    .select(`
      *,
      lesson_skills(lesson_id),
      user_skills(mastered_at, mastery_level)
    `)
    .eq('grade_level', gradeLevel)
    .eq('is_active', true)
    .order('order_num');
  
  if (error) throw error;
  
  return skills.map(skill => ({
    ...dbSkillToSkill(skill),
    isMastered: skill.user_skills.length > 0,
    masteredAt: skill.user_skills[0]?.mastered_at 
      ? new Date(skill.user_skills[0].mastered_at) 
      : undefined,
    masteryLevel: skill.user_skills[0]?.mastery_level,
    relatedLessons: skill.lesson_skills.map(ls => ls.lesson_id)
  }));
}

/**
 * Get skills grouped by category
 */
export function groupSkillsByCategory(skills: SkillWithMetadata[]): SkillsByCategory {
  return skills.reduce((acc, skill) => {
    if (!acc[skill.category]) {
      acc[skill.category] = [];
    }
    acc[skill.category].push(skill);
    return acc;
  }, {} as SkillsByCategory);
}

/**
 * Calculate skill progress statistics
 */
export function calculateSkillProgress(skills: SkillWithMetadata[]): SkillProgress {
  const mastered = skills.filter(s => s.isMastered && s.masteryLevel === 100).length;
  const inProgress = skills.filter(s => s.isMastered && s.masteryLevel < 100).length;
  const total = skills.length;
  
  return {
    totalSkills: total,
    masteredSkills: mastered,
    inProgress,
    notStarted: total - mastered - inProgress,
    percentComplete: Math.round((mastered / total) * 100)
  };
}

/**
 * Get recently mastered skills
 */
export async function getRecentlyMasteredSkills(
  userId: string,
  limit: number = 5
): Promise<Skill[]> {
  const { data, error } = await supabase
    .from('user_skills')
    .select(`
      skill_id,
      mastered_at,
      skills(*)
    `)
    .eq('user_id', userId)
    .order('mastered_at', { ascending: false })
    .limit(limit);
  
  if (error) throw error;
  
  return data.map(us => dbSkillToSkill(us.skills));
}
```

#### 3.1.5 UI Components (4 hours)

**SkillsProgress Component:**

```typescript
// src/components/dashboard/SkillsProgress.tsx
import { calculateSkillProgress, getSkillsForGrade } from '@/lib/skills';

export function SkillsProgress({ profile }: { profile: UserProfile }) {
  const [skills, setSkills] = useState<SkillWithMetadata[]>([]);
  const [progress, setProgress] = useState<SkillProgress | null>(null);
  
  useEffect(() => {
    async function loadSkills() {
      const gradeSkills = await getSkillsForGrade(profile.gradeLevel, profile.id);
      setSkills(gradeSkills);
      setProgress(calculateSkillProgress(gradeSkills));
    }
    loadSkills();
  }, [profile.gradeLevel, profile.id]);
  
  if (!progress) return <LoadingSpinner />;
  
  return (
    <div className="skills-progress-container">
      <h2 className="text-2xl font-bold mb-4">
        Dine Færdigheder
      </h2>
      
      {/* Progress overview */}
      <div className="progress-stats mb-6">
        <div className="stat-card">
          <span className="value text-3xl">{progress.masteredSkills}</span>
          <span className="label">Mestrede færdigheder</span>
        </div>
        <div className="stat-card">
          <span className="value text-3xl">{progress.totalSkills}</span>
          <span className="label">I alt</span>
        </div>
        <div className="progress-bar-container">
          <div 
            className="progress-bar bg-success"
            style={{ width: `${progress.percentComplete}%` }}
          />
          <span className="progress-label">{progress.percentComplete}%</span>
        </div>
      </div>
      
      {/* Skills by category */}
      <div className="skills-by-category">
        {Object.entries(groupSkillsByCategory(skills)).map(([category, categorySkills]) => (
          <div key={category} className="category-section mb-6">
            <h3 className="text-xl font-semibold mb-3">{category}</h3>
            <div className="skills-grid">
              {categorySkills.map(skill => (
                <SkillCard key={skill.id} skill={skill} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// Individual skill card
function SkillCard({ skill }: { skill: SkillWithMetadata }) {
  return (
    <div className={cn(
      "skill-card p-4 rounded-lg border-2",
      skill.isMastered 
        ? "border-success bg-success-light" 
        : "border-gray-300 bg-white"
    )}>
      <div className="flex items-start gap-3">
        <span className="text-3xl">{skill.icon}</span>
        <div className="flex-1">
          <h4 className="font-semibold">{skill.displayNameDa}</h4>
          {skill.descriptionDa && (
            <p className="text-sm text-gray-600">{skill.descriptionDa}</p>
          )}
          
          {skill.isMastered ? (
            <div className="mt-2 flex items-center gap-2 text-success">
              <CheckIcon className="w-4 h-4" />
              <span className="text-sm font-medium">Mestret!</span>
              {skill.masteredAt && (
                <span className="text-xs text-gray-500">
                  {formatDate(skill.masteredAt)}
                </span>
              )}
            </div>
          ) : (
            <div className="mt-2 text-sm text-gray-500">
              Ikke mestret endnu
            </div>
          )}
          
          {/* Mastery level bar */}
          {skill.masteryLevel && (
            <div className="mt-2">
              <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-success"
                  style={{ width: `${skill.masteryLevel}%` }}
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
```

**WelcomeHeader Update (Replace Points):**

```typescript
// src/components/dashboard/WelcomeHeader.tsx
export function WelcomeHeader({ profile }: { profile: UserProfile }) {
  const [skillProgress, setSkillProgress] = useState<SkillProgress | null>(null);
  
  useEffect(() => {
    async function loadProgress() {
      const skills = await getSkillsForGrade(profile.gradeLevel, profile.id);
      setSkillProgress(calculateSkillProgress(skills));
    }
    loadProgress();
  }, [profile.gradeLevel, profile.id]);
  
  return (
    <div className="welcome-header">
      <h1>Velkommen tilbage, {profile.displayName}!</h1>
      
      <div className="stats-row">
        {/* BEFORE: Points display */}
        {/* <div className="stat">
          <span className="icon">⭐</span>
          <span className="value">{profile.points}</span>
          <span className="label">Point</span>
        </div> */}
        
        {/* AFTER: Skills mastered */}
        <div className="stat primary">
          <span className="icon">🎯</span>
          <span className="value">
            {skillProgress?.masteredSkills || 0}/{skillProgress?.totalSkills || 0}
          </span>
          <span className="label">Færdigheder mestret</span>
        </div>
        
        {/* Learning days */}
        <div className="stat secondary">
          <span className="icon">📚</span>
          <span className="value">{profile.totalLearningDays}</span>
          <span className="label">Læringsdage</span>
        </div>
      </div>
      
      {/* Recent skills celebration */}
      {skillProgress && skillProgress.masteredSkills > 0 && (
        <RecentSkillsCelebration userId={profile.id} />
      )}
    </div>
  );
}

// Show recently mastered skills
function RecentSkillsCelebration({ userId }: { userId: string }) {
  const [recentSkills, setRecentSkills] = useState<Skill[]>([]);
  
  useEffect(() => {
    async function loadRecent() {
      const skills = await getRecentlyMasteredSkills(userId, 3);
      setRecentSkills(skills);
    }
    loadRecent();
  }, [userId]);
  
  if (recentSkills.length === 0) return null;
  
  return (
    <div className="recent-skills mt-4">
      <p className="text-sm font-medium text-gray-600 mb-2">
        Seneste mestrede færdigheder:
      </p>
      <div className="flex gap-2">
        {recentSkills.map(skill => (
          <div key={skill.id} className="skill-badge">
            <span>{skill.icon}</span>
            <span className="text-xs">{skill.displayNameDa}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
```

**Skill Mastery Celebration Modal:**

```typescript
// src/components/pedagogy/SkillMasteryModal.tsx
interface SkillMasteryModalProps {
  skill: Skill;
  isOpen: boolean;
  onClose: () => void;
}

export function SkillMasteryModal({ skill, isOpen, onClose }: SkillMasteryModalProps) {
  if (!isOpen) return null;
  
  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      <div className="text-center p-8">
        {/* Celebration animation */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", damping: 10 }}
        >
          <span className="text-8xl">{skill.icon}</span>
        </motion.div>
        
        <Confetti />
        
        <h2 className="text-3xl font-bold mt-6 mb-3">
          Fantastisk!
        </h2>
        
        <p className="text-xl text-gray-700 mb-2">
          Du har mestret:
        </p>
        
        <p className="text-2xl font-bold text-primary mb-4">
          {skill.displayNameDa}
        </p>
        
        {skill.descriptionDa && (
          <p className="text-gray-600 mb-6">
            {skill.descriptionDa}
          </p>
        )}
        
        <button onClick={onClose} className="btn-primary btn-lg">
          Videre! 🚀
        </button>
      </div>
    </Modal>
  );
}
```

#### 3.1.6 Lesson Completion Integration (1.5 hours)

```typescript
// src/app/grade/[grade]/lesson/[lessonId]/page.tsx
async function handleLessonCompletion(
  userId: string,
  lessonId: number,
  score: number
) {
  // ... existing completion logic
  
  // NEW: Check for skill mastery
  const { data: lessonSkills } = await supabase
    .from('lesson_skills')
    .select('skill_id, skills(*)')
    .eq('lesson_id', lessonId);
  
  const newlyMasteredSkills: Skill[] = [];
  
  for (const ls of lessonSkills) {
    const wasNewlyMastered = await awardSkill(
      userId,
      ls.skill_id,
      lessonId,
      score
    );
    
    if (wasNewlyMastered) {
      newlyMasteredSkills.push(dbSkillToSkill(ls.skills));
    }
  }
  
  // Show celebration if new skills mastered
  if (newlyMasteredSkills.length > 0) {
    for (const skill of newlyMasteredSkills) {
      // Show modal one at a time
      await showSkillMasteryModal(skill);
    }
  }
}
```

#### 3.1.7 Translation Updates (30 min)

```typescript
// src/translations/da.ts
export default {
  skills: {
    masteredSkills: 'Færdigheder mestret',
    totalSkills: 'Færdigheder i alt',
    skillProgress: 'Færdighedsudvikling',
    recentlyMastered: 'Senest mestret',
    notMasteredYet: 'Ikke mestret endnu',
    masteryLevel: 'Mestringsniveau',
    category: 'Kategori',
    newSkillUnlocked: 'Ny færdighed låst op!',
    youCanNow: 'Du kan nu',
  },
  dashboard: {
    // Replace points with skills
    skillsOverview: 'Færdighedsoversigt',
    viewAllSkills: 'Se alle færdigheder',
  }
}
```

#### 3.1.8 Testing (2 hours)

- [ ] Unit test: `awardSkill()` logic
- [ ] Unit test: `calculateSkillProgress()` calculations
- [ ] Unit test: Skill mastery threshold (80%)
- [ ] Integration test: Skill awarded on lesson completion
- [ ] Integration test: No duplicate skills awarded
- [ ] Visual test: SkillsProgress component renders
- [ ] Visual test: SkillMasteryModal celebration
- [ ] Migration test: Skills seed data populated
- [ ] E2E test: Complete lesson → skill mastered → modal shown

#### 3.1.9 Files Modified/Created

**Modified:**
- [src/components/dashboard/WelcomeHeader.tsx](src/components/dashboard/WelcomeHeader.tsx)
- [src/components/dashboard/QuickStats.tsx](src/components/dashboard/QuickStats.tsx)
- [src/app/grade/[grade]/lesson/[lessonId]/page.tsx](src/app/grade/[grade]/lesson/[lessonId]/page.tsx)
- [src/translations/da.ts](src/translations/da.ts)
- [src/types/database.types.ts](src/types/database.types.ts)

**Created:**
- `src/types/skill.types.ts`
- `src/lib/skills.ts`
- `src/components/dashboard/SkillsProgress.tsx`
- `src/components/pedagogy/SkillMasteryModal.tsx`
- `src/components/dashboard/SkillCard.tsx`
- `src/components/dashboard/RecentSkillsCelebration.tsx`
- `supabase/migrations/20260227_skills_system.sql`
- `scripts/seed-skills-data.ts`

---

### IMPROVEMENT 2.5: Adaptive Difficulty & Prerequisites

**Priority:** HIGH | **Effort:** 18 hours | **Sprint:** 4-5

#### 3.5.1 Technical Approach

Implement prerequisite checking before lesson access and adaptive exercise selection based on performance.

#### 3.5.2 Phase 1: Prerequisite System (6 hours)

**Database Schema:**

```sql
-- Migration: 20260301_lesson_prerequisites.sql
CREATE TABLE lesson_prerequisites (
  lesson_id INTEGER NOT NULL REFERENCES lessons(id) ON DELETE CASCADE,
  prerequisite_lesson_id INTEGER NOT NULL REFERENCES lessons(id) ON DELETE CASCADE,
  minimum_score INTEGER DEFAULT 70 CHECK (minimum_score >= 0 AND minimum_score <= 100),
  is_required BOOLEAN DEFAULT true,
  PRIMARY KEY (lesson_id, prerequisite_lesson_id),
  CHECK (lesson_id != prerequisite_lesson_id)
);

CREATE INDEX idx_lesson_prereq_lesson ON lesson_prerequisites(lesson_id);
CREATE INDEX idx_lesson_prereq_prereq ON lesson_prerequisites(prerequisite_lesson_id);

-- Sample prerequisites for Grade 1
-- Lesson 2 (Counting to 20) requires Lesson 1 (Counting to 10)
INSERT INTO lesson_prerequisites (lesson_id, prerequisite_lesson_id, minimum_score, is_required) VALUES
  (2, 1, 70, true),
  (4, 2, 70, true),  -- Addition to 10 requires counting to 20
  (5, 4, 70, true);  -- Addition to 20 requires addition to 10

COMMENT ON TABLE lesson_prerequisites IS 'Prerequisites that must be completed before accessing a lesson';
```

**Types:**

```typescript
// src/types/lesson.types.ts additions
export interface LessonPrerequisite {
  lessonId: number;
  prerequisiteLessonId: number;
  minimumScore: number;
  isRequired: boolean;
}

export interface PrerequisiteCheck {
  canAccess: boolean;
  missingPrerequisites: {
    lessonId: number;
    lessonTitle: string;
    currentScore: number | null;
    requiredScore: number;
  }[];
  message: string | null;
}

export interface LessonWithPrerequisites extends Lesson {
  prerequisites: LessonPrerequisite[];
  prerequisitesMet: boolean;
}
```

**Prerequisites Logic:**

```typescript
// src/lib/lesson-prerequisites.ts

/**
 * Check if user can access a lesson
 */
export async function checkLessonPrerequisites(
  userId: string,
  lessonId: number
): Promise<PrerequisiteCheck> {
  // Get prerequisites for this lesson
  const { data: prerequisites, error } = await supabase
    .from('lesson_prerequisites')
    .select(`
      prerequisite_lesson_id,
      minimum_score,
      is_required,
      lessons!lesson_prerequisites_prerequisite_lesson_id_fkey(title)
    `)
    .eq('lesson_id', lessonId)
    .eq('is_required', true);
  
  if (error) throw error;
  
  if (!prerequisites || prerequisites.length === 0) {
    return {
      canAccess: true,
      missingPrerequisites: [],
      message: null
    };
  }
  
  // Check user's progress on each prerequisite
  const missingPrerequisites = [];
  
  for (const prereq of prerequisites) {
    const { data: progress } = await supabase
      .from('user_progress')
      .select('score, status')
      .eq('user_id', userId)
      .eq('lesson_id', prereq.prerequisite_lesson_id)
      .single();
    
    const currentScore = progress?.score || null;
    const meetsRequirement = 
      progress?.status === 'completed' && 
      currentScore >= prereq.minimum_score;
    
    if (!meetsRequirement) {
      missingPrerequisites.push({
        lessonId: prereq.prerequisite_lesson_id,
        lessonTitle: prereq.lessons.title,
        currentScore,
        requiredScore: prereq.minimum_score
      });
    }
  }
  
  if (missingPrerequisites.length > 0) {
    const message = `Du skal først gennemføre: ${missingPrerequisites.map(m => m.lessonTitle).join(', ')}`;
    return {
      canAccess: false,
      missingPrerequisites,
      message
    };
  }
  
  return {
    canAccess: true,
    missingPrerequisites: [],
    message: null
  };
}

/**
 * Get all lessons with prerequisite status for user
 */
export async function getLessonsWithPrerequisiteStatus(
  gradeLevel: Grade,
  userId: string
): Promise<LessonWithPrerequisites[]> {
  const { data: lessons } = await supabase
    .from('lessons')
    .select(`
      *,
      lesson_prerequisites(
        prerequisite_lesson_id,
        minimum_score,
        is_required
      )
    `)
    .eq('grade_level', gradeLevel)
    .order('order_num');
  
  const lessonsWithStatus = await Promise.all(
    lessons.map(async (lesson) => {
      const prereqCheck = await checkLessonPrerequisites(userId, lesson.id);
      
      return {
        ...dbLessonToLesson(lesson),
        prerequisites: lesson.lesson_prerequisites,
        prerequisitesMet: prereqCheck.canAccess
      };
    })
  );
  
  return lessonsWithStatus;
}
```

**UI Components:**

```typescript
// src/components/dashboard/LessonCard.tsx - Update
export function LessonCard({ lesson }: { lesson: LessonWithPrerequisites }) {
  const isLocked = !lesson.prerequisitesMet;
  
  return (
    <div className={cn(
      "lesson-card",
      isLocked && "opacity-60 cursor-not-allowed"
    )}>
      {isLocked && (
        <div className="absolute top-2 right-2">
          <LockIcon className="w-6 h-6 text-gray-500" />
        </div>
      )}
      
      <h3>{lesson.title}</h3>
      <p>{lesson.description}</p>
      
      {isLocked ? (
        <button 
          disabled 
          className="btn-secondary"
          onClick={() => {
            // Show prerequisites modal
            showPrerequisitesModal(lesson.prerequisites);
          }}
        >
          Låst 🔒
        </button>
      ) : (
        <Link href={`/grade/${lesson.gradeLevel}/lesson/${lesson.id}`}>
          <button className="btn-primary">
            Start lektion
          </button>
        </Link>
      )}
    </div>
  );
}

// src/components/pedagogy/PrerequisitesModal.tsx
export function PrerequisitesModal({ 
  isOpen, 
  prerequisites, 
  onClose 
}: {
  isOpen: boolean;
  prerequisites: PrerequisiteCheck['missingPrerequisites'];
  onClose: () => void;
}) {
  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      <div className="p-6">
        <h3 className="text-xl font-bold mb-4">
          🔒 Denne lektion er låst
        </h3>
        
        <p className="mb-4">
          Fuldfør først disse lektioner:
        </p>
        
        <ul className="space-y-3 mb-6">
          {prerequisites.map(prereq => (
            <li key={prereq.lessonId} className="flex items-center gap-3 p-3 bg-gray-50 rounded">
              <div className="flex-1">
                <p className="font-semibold">{prereq.lessonTitle}</p>
                <p className="text-sm text-gray-600">
                  Krævet score: {prereq.requiredScore}%
                  {prereq.currentScore !== null && (
                    <span> (Dit score: {prereq.currentScore}%)</span>
                  )}
                </p>
              </div>
              <Link href={`/grade/1/lesson/${prereq.lessonId}`}>
                <button className="btn-sm btn-primary">
                  Gå til lektion
                </button>
              </Link>
            </li>
          ))}
        </ul>
        
        <button onClick={onClose} className="w-full btn-secondary">
          Tilbage
        </button>
      </div>
    </Modal>
  );
}
```

**Lesson Page Integration:**

```typescript
// src/app/grade/[grade]/lesson/[lessonId]/page.tsx
export default async function LessonPage({ params }: { params: { lessonId: string } }) {
  const session = await getSession();
  const lessonId = parseInt(params.lessonId);
  
  // Check prerequisites
  const prereqCheck = await checkLessonPrerequisites(session.user.id, lessonId);
  
  if (!prereqCheck.canAccess) {
    return (
      <div className="lesson-locked-page">
        <h1>Denne lektion er låst</h1>
        <p>{prereqCheck.message}</p>
        
        <div className="missing-prerequisites">
          {prereqCheck.missingPrerequisites.map(prereq => (
            <PrerequisiteCard key={prereq.lessonId} prerequisite={prereq} />
          ))}
        </div>
        
        <Link href={`/grade/${grade}`}>
          <button className="btn-secondary">
            Tilbage til oversigt
          </button>
        </Link>
      </div>
    );
  }
  
  // ... rest of lesson page
}
```

#### 3.5.3 Phase 2: Adaptive Exercise Selection (12 hours)

**Database Changes:**

```sql
-- Add difficulty level to exercises
ALTER TABLE exercises
  ADD COLUMN difficulty_level INTEGER DEFAULT 2 CHECK (difficulty_level >= 1 AND difficulty_level <= 5);

-- Update existing exercises with difficulty levels
UPDATE exercises SET difficulty_level = 1 WHERE /* criteria for easy */;
UPDATE exercises SET difficulty_level = 2 WHERE /* criteria for medium-easy */;
UPDATE exercises SET difficulty_level = 3 WHERE /* criteria for medium */;
UPDATE exercises SET difficulty_level = 4 WHERE /* criteria for medium-hard */;
UPDATE exercises SET difficulty_level = 5 WHERE /* criteria for hard */;
```

**Types:**

```typescript
// src/types/exercise.types.ts additions
export interface AdaptiveExerciseSelection {
  exercises: Exercise[];
  difficultyLevel: number;
  reason: 'struggling' | 'proficient' | 'advanced' | 'balanced';
  totalExercises: number;
}

export interface PerformanceAnalysis {
  userId: string;
  recentAverageScore: number;
  recentCompletionRate: number;
  recommendedDifficulty: number;
  trend: 'improving' | 'stable' | 'declining';
}
```

**Adaptive Logic:**

```typescript
// src/lib/adaptive-difficulty.ts

/**
 * Analyze user's recent performance
 */
export async function analyzeUserPerformance(
  userId: string,
  gradeLevel: Grade,
  lookbackDays: number = 7
): Promise<PerformanceAnalysis> {
  const cutoffDate = new Date();
  cutoffDate.setDate(cutoffDate.getDate() - lookbackDays);
  
  const { data: recentProgress } = await supabase
    .from('user_progress')
    .select(`
      score,
      status,
      completed_at,
      lessons!inner(grade_level)
    `)
    .eq('user_id', userId)
    .eq('lessons.grade_level', gradeLevel)
    .gte('completed_at', cutoffDate.toISOString())
    .order('completed_at', { ascending: false });
  
  if (!recentProgress || recentProgress.length === 0) {
    // No recent activity - start balanced
    return {
      userId,
      recentAverageScore: 70,
      recentCompletionRate: 100,
      recommendedDifficulty: 2,
      trend: 'stable'
    };
  }
  
  const scores = recentProgress.map(p => p.score);
  const avgScore = scores.reduce((a, b) => a + b, 0) / scores.length;
  const completionRate = (recentProgress.filter(p => p.status === 'completed').length / recentProgress.length) * 100;
  
  // Determine trend (compare first half vs second half)
  const midpoint = Math.floor(scores.length / 2);
  const recentScores = scores.slice(0, midpoint);
  const olderScores = scores.slice(midpoint);
  const recentAvg = recentScores.reduce((a, b) => a + b, 0) / recentScores.length;
  const olderAvg = olderScores.reduce((a, b) => a + b, 0) / olderScores.length;
  
  let trend: 'improving' | 'stable' | 'declining';
  if (recentAvg > olderAvg + 5) trend = 'improving';
  else if (recentAvg < olderAvg - 5) trend = 'declining';
  else trend = 'stable';
  
  // Determine recommended difficulty
  let recommendedDifficulty: number;
  if (avgScore < 60) {
    recommendedDifficulty = 1; // Struggling: easier exercises
  } else if (avgScore < 75) {
    recommendedDifficulty = 2; // Below proficient: slight challenge
  } else if (avgScore < 90) {
    recommendedDifficulty = 3; // Proficient: balanced
  } else {
    recommendedDifficulty = 4; // Advanced: more challenge
  }
  
  return {
    userId,
    recentAverageScore: Math.round(avgScore),
    recentCompletionRate: Math.round(completionRate),
    recommendedDifficulty,
    trend
  };
}

/**
 * Select exercises adaptively based on performance
 */
export async function selectAdaptiveExercises(
  lessonId: number,
  userId: string,
  gradeLevel: Grade
): Promise<AdaptiveExerciseSelection> {
  // Analyze performance
  const performance = await analyzeUserPerformance(userId, gradeLevel);
  
  // Get all exercises for lesson
  const { data: allExercises } = await supabase
    .from('exercises')
    .select('*')
    .eq('lesson_id', lessonId)
    .order('order_num');
  
  if (!allExercises) {
    throw new Error('No exercises found for lesson');
  }
  
  const exercises = allExercises.map(dbExerciseToExercise);
  
  // Select based on difficulty
  let selectedExercises: Exercise[];
  let reason: AdaptiveExerciseSelection['reason'];
  
  if (performance.recommendedDifficulty === 1) {
    // Struggling: Easier exercises + more scaffolding
    selectedExercises = exercises
      .filter(e => e.difficultyLevel <= 2)
      .sort((a, b) => a.difficultyLevel - b.difficultyLevel);
    reason = 'struggling';
    
  } else if (performance.recommendedDifficulty === 4) {
    // Advanced: More challenging exercises
    selectedExercises = exercises
      .filter(e => e.difficultyLevel >= 3)
      .sort((a, b) => b.difficultyLevel - a.difficultyLevel);
    reason = 'advanced';
    
  } else if (performance.recommendedDifficulty === 3) {
    // Proficient: Balanced mix
    selectedExercises = exercises;
    reason = 'proficient';
    
  } else {
    // Slightly below proficient: mostly medium with some easy
    selectedExercises = exercises
      .filter(e => e.difficultyLevel <= 3);
    reason = 'balanced';
  }
  
  // Ensure minimum variety
  selectedExercises = ensureExerciseVariety(selectedExercises, exercises);
  
  return {
    exercises: selectedExercises,
    difficultyLevel: performance.recommendedDifficulty,
    reason,
    totalExercises: selectedExercises.length
  };
}

/**
 * Ensure variety in exercise types
 */
function ensureExerciseVariety(
  selected: Exercise[],
  all: Exercise[]
): Exercise[] {
  const types = new Set(selected.map(e => e.type));
  
  // If we have variety, return as is
  if (types.size >= 3 || selected.length <= 5) {
    return selected;
  }
  
  // Add some variety from other exercises
  const missing = all.filter(e => !selected.includes(e));
  const varietyAdditions = missing
    .filter(e => !types.has(e.type))
    .slice(0, 2);
  
  return [...selected, ...varietyAdditions];
}

/**
 * Track adaptive difficulty changes for analytics
 */
export function trackAdaptiveDifficulty(
  userId: string,
  lessonId: number,
  performance: PerformanceAnalysis,
  selection: AdaptiveExerciseSelection
) {
  track('adaptive_difficulty_applied', {
    user_id: userId,
    lesson_id: lessonId,
    avg_score: performance.recentAverageScore,
    recommended_difficulty: performance.recommendedDifficulty,
    reason: selection.reason,
    exercises_selected: selection.totalExercises,
    trend: performance.trend
  });
}
```

**Integration with Exercise Session:**

```typescript
// src/app/grade/[grade]/lesson/[lessonId]/page.tsx
async function loadExercises(lessonId: number, userId: string, gradeLevel: Grade) {
  // Use adaptive selection
  const adaptiveSelection = await selectAdaptiveExercises(
    lessonId,
    userId,
    gradeLevel
  );
  
  // Track for analytics
  const performance = await analyzeUserPerformance(userId, gradeLevel);
  trackAdaptiveDifficulty(userId, lessonId, performance, adaptiveSelection);
  
  // Show adaptive message to user
  const adaptiveMessage = getAdaptiveMessage(adaptiveSelection.reason);
  
  return {
    exercises: adaptiveSelection.exercises,
    adaptiveMessage
  };
}

function getAdaptiveMessage(reason: AdaptiveExerciseSelection['reason']): string {
  const messages = {
    struggling: 'Vi starter med nogle lette opgaver for at opbygge selvtillid! 💪',
    balanced: 'Opgaverne er tilpasset dit niveau! 📚',
    proficient: 'Du klarer det godt! Her er en blandet udfordring! 🎯',
    advanced: 'Du er klar til ekstra udfordring! 🚀'
  };
  
  return messages[reason];
}
```

**Testing:**

- [ ] Unit test: `analyzeUserPerformance()` calculations
- [ ] Unit test: `selectAdaptiveExercises()` filtering logic
- [ ] Unit test: Trend detection (improving/stable/declining)
- [ ] Integration test: Adaptive selection based on performance
- [ ] Integration test: Prerequisite blocking works
- [ ] E2E test: Complete prerequisites → unlock next lesson
- [ ] Analytics test: Track adaptive difficulty applications

---

## 4. Dependency Analysis

### 4.1 Implementation Dependencies

```
Sprint 1: Quick Wins
├─ 2.4 Remove Retry Button (INDEPENDENT)
└─ 2.3 Add "Hvorfor?" (INDEPENDENT)

Sprint 2-3: Motivation Redesign
├─ 2.2 Learning Days (INDEPENDENT)
├─ 2.1 Skills System (INDEPENDENT)
│   └─ Recommended AFTER 2.2 (uses similar patterns)
└─ 2.6 Context Feedback (Uses 2.3 patterns)

Sprint 4-5: Adaptive Learning
├─ 2.5 Adaptive Difficulty (Uses user_progress data)
│   ├─ Phase 1: Prerequisites (INDEPENDENT)
│   └─ Phase 2: Adaptive Selection (Uses Phase 1)
└─ 2.7 Age-Adaptive Length (INDEPENDENT)

Sprint 6: Accessibility
├─ 3.1 Audio Narration (INDEPENDENT)
└─ 4.4 Cognitive Accessibility (INDEPENDENT)

Sprint 7+: Advanced
└─ 2.8 Spaced Repetition (Uses 2.1 Skills System)
```

### 4.2 Technical Dependencies

**Database:**
- Supabase PostgreSQL 15+
- Row Level Security policies
- JSONB support for exercise data

**Frontend:**
- Next.js 15+
- React 18+
- Framer Motion (animations)
- Recharts (progress visualization)
- Zod (validation)

**APIs:**
- Web Speech API (for audio narration)
- Supabase Client
- Analytics (Plausible/PostHog)

### 4.3 External Library Requirements

```json
{
  "dependencies": {
    "@supabase/supabase-js": "^2.38.0",
    "framer-motion": "^10.16.0",
    "recharts": "^2.10.0",
    "zod": "^3.22.0",
    "date-fns": "^2.30.0"
  },
  "devDependencies": {
    "@types/react": "^18.2.0",
    "vitest": "^1.0.0",
    "@testing-library/react": "^14.0.0"
  }
}
```

---

## 5. Implementation Timeline

### 5.1 Sprint Schedule (Gantt Chart)

```
Week 1 (Sprint 1): Quick Wins
Mon-Tue  | ▓▓▓▓▓▓▓▓▓▓ | 2.4 Remove Retry (0.5h)
Mon-Fri  | ▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓ | 2.3 Add "Hvorfor?" (10h)
Fri      | ▓▓▓▓ | Testing (2h)

Week 2-3 (Sprint 2-3): Motivation Redesign
Week 2   | ▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓ | 2.2 Learning Days (8h)
Week 2-3 | ▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓ | 2.1 Skills System (12h)
Week 3   | ▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓ | 2.6 Context Feedback (8h)
Week 3   | ▓▓▓▓▓▓▓▓ | Testing (8h)

Week 4-5 (Sprint 4-5): Adaptive Learning
Week 4   | ▓▓▓▓▓▓▓▓▓▓▓▓ | 2.5.1 Prerequisites (6h)
Week 4-5 | ▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓ | 2.5.2 Adaptive Selection (12h)
Week 5   | ▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓ | 2.7 Age-Adaptive Length (10h)
Week 5   | ▓▓▓▓▓▓▓▓ | Testing (4h)

Week 6 (Sprint 6): Accessibility
Week 6   | ▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓ | 3.1 Audio Narration (8h)
Week 6   | ▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓ | 4.4 Cognitive Accessibility (16h)
Week 6   | ▓▓ | Documentation (2h)

TOTAL: 6 weeks (~120 hours)
```

### 5.2 Critical Path

**Critical Path (Longest dependency chain):**
1. Sprint 1: "Hvorfor?" framework (10h)
2. Sprint 2-3: Skills System (12h)
3. Sprint 4-5: Adaptive Selection (12h)
4. Sprint 6: Accessibility (16h)

**Total Critical Path:** 50 hours

**Parallel Work Opportunities:**
- Learning Days can run parallel to Skills System
- Prerequisites can run parallel to Age-Adaptive Length
- Audio Narration can run parallel to Cognitive Accessibility

---

## 6. Risk Assessment

### 6.1 Technical Risks

| Risk | Probability | Impact | Mitigation |
|------|-------------|--------|------------|
| **Migration data loss** (Learning days migration) | Medium | High | - Test migration on staging<br>- Keep streak_days column temporarily<br>- Rollback plan |
| **Performance degradation** (Adaptive queries) | Medium | Medium | - Index optimization<br>- Cache frequently accessed data<br>- Performance testing |
| **Skills data quality** (Incorrect skill mappings) | High | Medium | - Peer review skills catalog<br>- Start with Grade 1 only<br>- Iterative refinement |
| **Web Speech API compatibility** | Medium | Low | - Feature detection<br>- Graceful degradation<br>- Browser testing |
| **Prerequisite deadlocks** (Circular dependencies) | Low | High | - Database constraint prevents circles<br>- Validation script in CI |

### 6.2 User Experience Risks

| Risk | Probability | Impact | Mitigation |
|------|-------------|--------|------------|
| **User confusion** (Skills vs Points) | Medium | Medium | - Clear onboarding<br>- In-app explanations<br>- Optional settings |
| **Frustration** (Locked lessons) | Medium | High | - Clear prerequisite messages<br>- Direct links to unlock<br>- Progress indicators |
| **Overwhelm** (Too many skills displayed) | Low | Low | - Group by category<br>- Show only grade-relevant<br>- Progressive disclosure |
| **Reduced engagement** (No external rewards) | Low | Medium | - A/B test with control group<br>- Monitor engagement metrics<br>- Iterate based on data |

### 6.3 Pedagogical Risks

| Risk | Probability | Impact | Mitigation |
|------|-------------|--------|------------|
| **Over-scaffolding** (Adaptive too easy) | Medium | Medium | - Monitor adaptive selections<br>- Adjust thresholds<br>- User feedback |
| **Under-scaffolding** (Prerequisites too strict) | Medium | High | - Start with lenient thresholds (70%)<br>- Allow retries<br>- Adjust based on completion rates |
| **Explanation quality** (Confusing "Hvorfor?" text) | High | Medium | - Peer review all explanations<br>- User testing with children<br>- Iterative refinement |

### 6.4 Risk Response Plan

**Pre-Implementation:**
- ✅ Schema review with database expert
- ✅ Pedagogical content review with educator
- ✅ Performance testing plan

**During Implementation:**
- ✅ Daily standup to identify blockers
- ✅ Feature flags for risky changes
- ✅ Staged rollout (Grade 1 → Grade 5)

**Post-Implementation:**
- ✅ Monitor analytics dashboard
- ✅ Weekly review of user feedback
- ✅ Quick iteration cycles (1-2 week sprints)

---

## 7. Testing Strategy

### 7.1 Testing Levels

**Unit Testing (70% coverage target):**
- [ ] All utility functions (`learning-days.ts`, `skills.ts`, `adaptive-difficulty.ts`)
- [ ] Type conversions (`dbSkillToSkill`, etc.)
- [ ] Calculation logic (streak, mastery threshold, adaptive selection)
- [ ] Edge cases (week rollover, circular prerequisites)

**Integration Testing:**
- [ ] Database operations (CRUD for skills, prerequisites)
- [ ] Supabase RLS policies
- [ ] Skill awarding on lesson completion
- [ ] Prerequisite checking flow
- [ ] Adaptive exercise selection

**Component Testing (React Testing Library):**
- [ ] SkillsProgress renders correctly
- [ ] SkillMasteryModal displays celebrations
- [ ] FeedbackOverlay shows "Hvorfor?" button
- [ ] LessonCard shows lock icon for prereqs
- [ ] AccessibilitySettings panel interactions

**End-to-End Testing (Playwright/Cypress):**
- [ ] Complete lesson → skill mastered → celebration shown
- [ ] Unlock lesson after completing prerequisite
- [ ] Learning days increment on daily practice
- [ ] Adaptive difficulty adjusts based on performance
- [ ] Audio narration plays on button click

### 7.2 Testing Checklist by Improvement

**2.4 Remove Retry Button:**
- [ ] CompletionScreen renders without retry button
- [ ] No console errors or broken prop references
- [ ] Completion flow works end-to-end

**2.3 "Hvorfor?" Explanations:**
- [ ] FeedbackOverlay shows button for correct answers
- [ ] Explanation modal displays correctly
- [ ] Analytics event tracked on view
- [ ] Works without explanation (null case)
- [ ] Danish translations correct

**2.2 Learning Days:**
- [ ] `incrementLearningDays()` only increments once per day
- [ ] Week rollover resets weekly counter
- [ ] Migration preserves existing streak data
- [ ] WelcomeHeader displays learning days
- [ ] Optional streak mode toggle works

**2.1 Skills System:**
- [ ] Skills seeded correctly
- [ ] Skill awarded at 80% threshold
- [ ] No duplicate skills awarded
- [ ] SkillsProgress shows correct counts
- [ ] Celebration modal appears for new skills
- [ ] Skills grouped by category correctly

**2.5 Adaptive Difficulty:**
- [ ] Prerequisites block access correctly
- [ ] Performance analysis calculates trends
- [ ] Adaptive selection filters exercises
- [ ] Locked lesson page shows clear message
- [ ] Analytics tracked for adaptive decisions

**3.1 Audio Narration:**
- [ ] Text-to-speech works in supported browsers
- [ ] Graceful degradation in unsupported browsers
- [ ] Audio settings persist
- [ ] Playback stops on navigation

**4.4 Cognitive Accessibility:**
- [ ] Font switching works
- [ ] Color overlays apply correctly
- [ ] Settings persist across sessions
- [ ] Accessibility settings don't break layout

### 7.3 Performance Testing

**Metrics to Monitor:**
- [ ] Page load time < 2s
- [ ] Adaptive query execution < 500ms
- [ ] Skills query execution < 300ms
- [ ] Database connection pooling adequate
- [ ] No N+1 query problems

**Load Testing:**
- [ ] 100 concurrent users
- [ ] Skills calculation under load
- [ ] Prerequisites check under load

---

## 8. Release Strategy

### 8.1 Feature Flags

```typescript
// src/lib/feature-flags.ts
export const FEATURE_FLAGS = {
  SHOW_SKILLS_INSTEAD_OF_POINTS: 'skills_system',
  USE_LEARNING_DAYS: 'learning_days',
  ENABLE_PREREQUISITES: 'prerequisites',
  ENABLE_ADAPTIVE_DIFFICULTY: 'adaptive_difficulty',
  ENABLE_AUDIO_NARRATION: 'audio_narration',
  ENABLE_ACCESSIBILITY_SETTINGS: 'accessibility',
  SHOW_EXPLANATIONS: 'why_explanations'
} as const;

export async function isFeatureEnabled(
  flagKey: keyof typeof FEATURE_FLAGS,
  userId?: string
): Promise<boolean> {
  // Check environment variable for global flags
  if (process.env[`NEXT_PUBLIC_${flagKey.toUpperCase()}`] === 'true') {
    return true;
  }
  
  // Check user-specific flags (for beta testers)
  if (userId) {
    const { data } = await supabase
      .from('user_feature_flags')
      .select('enabled')
      .eq('user_id', userId)
      .eq('flag_key', flagKey)
      .single();
    
    return data?.enabled || false;
  }
  
  return false;
}
```

### 8.2 Rollout Phases

**Phase 1: Internal Testing (Week 1-2)**
- Deploy to staging environment
- QA team testing
- Bug fixes and refinements
- Feature flags: ALL OFF by default

**Phase 2: Beta Testing (Week 3-4)**
- Enable for 5-10 beta users
- Feature flags: ON for beta cohort
- Collect feedback daily
- Monitor analytics closely
- Iterate on UX issues

**Phase 3: Gradual Rollout (Week 5-6)**
- 10% of users (Grade 1 only)
- Monitor engagement metrics
- Compare to control group
- Adjust thresholds if needed

**Phase 4: Full Release (Week 7+)**
- 100% of users (Grade 1)
- Expand to Grade 2-5 incrementally
- Feature flags: ON for all

### 8.3 Rollback Plan

**Immediate Rollback Triggers:**
- Critical bug affecting >10% users
- Data loss or corruption
- Performance degradation >50%
- Security vulnerability

**Rollback Procedure:**
1. Disable feature flag immediately
2. Deploy previous version if needed
3. Restore database from backup (if necessary)
4. Communicate to affected users
5. Post-mortem within 24 hours

**Safe Rollback Components:**
- Skills system → Points system (data preserved)
- Learning days → Streak (data preserved)
- Prerequisites → Open access (no data loss)

### 8.4 A/B Testing Strategy

**Experiment 1: Skills vs Points**
- Control: Points system (current)
- Treatment: Skills system (new)
- Metrics: Engagement, time on task, return rate
- Duration: 4 weeks
- Success criteria: +10% engagement OR +15% time on task

**Experiment 2: Streak vs Learning Days**
- Control: Streak system (current)
- Treatment: Learning days (new)
- Metrics: Daily return rate, stress indicators (survey)
- Duration: 4 weeks
- Success criteria: Maintained return rate + reduced stress

**Experiment 3: "Hvorfor?" Button**
- Control: No explanation
- Treatment: Optional explanation
- Metrics: Explanation view rate, comprehension (quiz)
- Duration: 2 weeks
- Success criteria: >40% view rate + improved comprehension

---

## 9. Success Metrics

### 9.1 Quantitative Metrics

**Engagement Metrics:**
- Daily Active Users (DAU)
- Session duration
- Lessons completed per session
- Return rate (7-day, 30-day)

**Learning Metrics:**
- Lesson completion rate (target: 85%+)
- Average score per lesson (target: maintain or improve)
- Skills mastery rate
- Time to master skills

**Motivation Metrics:**
- "Hvorfor?" button click rate (target: 40-50%)
- Voluntary lesson retries (not forced)
- Learning days consistency (target: 60% practice 4+ days/week)

**Adaptive Learning Metrics:**
- Prerequisite block rate
- Adaptive difficulty distribution (struggling/balanced/advanced)
- Performance improvement after adaptive adjustment

### 9.2 Qualitative Metrics

**Student Feedback (Ages 6-11):**
- "Do you like learning math with this app?" (Emoji scale)
- "Do you feel pressured or stressed?" (Yes/Some/No)
- "Do you understand why answers are correct?" (Yes/Some/No)

**Parent Feedback:**
- "Does your child talk about WHAT they learned?" (Yes/No)
- "Do you see reduced math anxiety?" (Yes/Some/No)
- "Do you understand your child's progress?" (Yes/Some/No)

**Teacher Observations (if applicable):**
- Classroom math confidence
- Ability to explain reasoning
- Transfer to new problems

### 9.3 Success Criteria by Improvement

| Improvement | Success Metric | Target | Timeline |
|-------------|---------------|--------|----------|
| 2.4 Retry Removal | % decrease in compulsive retrying | -50% | 2 weeks |
| 2.3 "Hvorfor?" | Explanation view rate | 40-50% | 4 weeks |
| 2.2 Learning Days | Maintained return rate + stress reduction | 60% at 4+ days/week | 6 weeks |
| 2.1 Skills System | Engagement increase | +10-15% | 8 weeks |
| 2.5 Adaptive | Improved completion for struggling students | +20% | 8 weeks |
| 3.1 Audio | Usage by Grade 1 | 30-40% | 4 weeks |
| 4.4 Accessibility | Settings usage | 10-15% | 6 weeks |

### 9.4 Monitoring Dashboard

**Real-Time Metrics (Daily):**
- Total active users
- Skills mastered today
- "Hvorfor?" views today
- Errors / bugs reported

**Weekly Review Metrics:**
- Engagement trends
- A/B test results
- Feature flag rollout status
- User feedback summary

**Monthly Strategic Metrics:**
- Pedagogical impact assessment
- Skills mastery progression
- Parent satisfaction
- Long-term retention

---

## 10. GitHub Issues Template

### 10.1 Issue Template Structure

```markdown
## 🎯 Pedagogical Improvement: [Title]

**Priority:** [Critical/High/Medium/Low]  
**Effort:** [X hours]  
**Sprint:** [Sprint number]  
**Impact:** ⭐⭐⭐⭐⭐ [Pedagogical rating]

### 📋 Description

[Brief description of the improvement and why it matters pedagogically]

### 🎓 Pedagogical Rationale

[Explain the educational theory/research supporting this change]

### ✅ Acceptance Criteria

- [ ] [Specific, testable criterion 1]
- [ ] [Specific, testable criterion 2]
...

### 🔧 Technical Approach

**Database Changes:**
- [ ] [Migration files needed]
- [ ] [Schema modifications]

**Files to Modify:**
- [ ] `[file path]` - [what to change]
...

**Files to Create:**
- [ ] `[file path]` - [purpose]
...

### 🧪 Testing Checklist

- [ ] Unit tests written
- [ ] Integration tests written
- [ ] Visual/component tests
- [ ] E2E test coverage
- [ ] Manual QA completed

### 📊 Success Metrics

**Quantitative:**
- [Metric 1]: Target [X]
- [Metric 2]: Target [Y]

**Qualitative:**
- [Feedback indicator]

### 🚀 Deployment Notes

- Feature flag: `[flag_name]`
- Rollback plan: [description]
- Monitoring: [what to watch]

### 📚 Related Issues

- Depends on: #[issue number]
- Blocks: #[issue number]
- Related: #[issue number]

### 🔗 Resources

- Pedagogical Review: Section X.X
- Design Spec: [link]
- Research: [citations]
```

### 10.2 Sample Issues

**ISSUE #101: ~~Remove "Retry Lesson" Button~~ - CANCELLED**

```markdown
## ❌ CANCELLED - CLIENT DECISION

**Date Cancelled:** February 25, 2026  
**Reason:** Client has decided to keep the retry button as a user choice feature.

### 📋 Original Description

Remove the "Retry Lesson" (Gentag lektion) button from the CompletionScreen component to reduce perfectionism pressure and align with Nordic "good enough" pedagogy.

### 🎓 Pedagogical Rationale (Original)

The retry button subtly suggests that the student's performance wasn't good enough, which:
- Reinforces fixed mindset ("I must be perfect")
- Creates anxiety ("Did I do well enough?")
- Violates Nordic acceptance of "good enough" performance
- Reduces self-efficacy by undermining achievement celebration

**Research:** Implicit perfectionism messages reduce motivation in children (Flett et al., 2016)

### 🏢 Client Decision Rationale

- **User Autonomy:** Students should have the choice to retry if they want to improve
- **User Feedback:** Some students may genuinely want another attempt
- **Business Consideration:** Feature provides perceived value to users
- **Trade-off:** Acknowledges pedagogical concern but prioritizes user choice

### ✅ Status

**NO IMPLEMENTATION REQUIRED** - Retry button remains in place.

### 📊 Monitoring

Continue monitoring analytics for:
- Retry button usage patterns
- Impact on student anxiety/perfectionism (qualitative feedback)
- Completion rates with retry option available

### 🔗 Resources

- [PEDAGOGICAL_REVIEW_REPORT.md](PEDAGOGICAL_REVIEW_REPORT.md) Section 2.4
- [PEDAGOGICAL_IMPLEMENTATION_PLAN.md](PEDAGOGICAL_IMPLEMENTATION_PLAN.md) Section 3.4
```

---

**ISSUE #102: Add "Hvorfor?" (Why?) Explanations**

```markdown
## 🎯 Pedagogical Improvement: Add "Hvorfor?" (Why?) Explanations

**Priority:** High  
**Effort:** 10 hours  
**Sprint:** 1  
**Impact:** ⭐⭐⭐⭐⭐

**Labels:** `pedagogy` `feedback` `metacognition` `sprint-1`

### 📋 Description

Add optional metacognitive support by showing conceptual explanations after correct answers. Students can click "Hvorfor?" (Why?) to see why their answer is correct, building deeper understanding.

### 🎓 Pedagogical Rationale

Current feedback only indicates correctness without explanation:
- Students may guess correctly without understanding
- Misses opportunity to deepen conceptual knowledge
- Doesn't develop problem-solving strategies
- Limits transfer to novel situations

**Research:** Explanatory feedback improves conceptual understanding vs. correctness feedback alone (Shute, 2008). Self-explanation is one of the most effective learning strategies (Chi et al., 1994).

### ✅ Acceptance Criteria

- [ ] Database column `explanation_text` added to `exercises` table
- [ ] FeedbackOverlay shows "Hvorfor?" button for correct answers (when explanation exists)
- [ ] Clicking button reveals explanation in animated modal/section
- [ ] Explanation text displays with Nordic design (calm, readable)
- [ ] Analytics event tracked when explanation viewed
- [ ] 10-15 sample exercises have explanations written (Grade 1)
- [ ] Translations added to da.ts
- [ ] Works correctly when explanation is null (button hidden)
- [ ] Mobile-responsive design
- [ ] Explanation can be closed/hidden

### 🔧 Technical Approach

**Database Changes:**
- [ ] Migration: `20260225_add_exercise_explanations.sql`
  - `ALTER TABLE exercises ADD COLUMN explanation_text TEXT;`
  - Seed 10-15 sample explanations for Grade 1

**Files to Modify:**
- [ ] `src/components/exercise/FeedbackOverlay.tsx`
  - Add `explanationText` prop
  - Add "Hvorfor?" button (conditional)
  - Add explanation display with animation
  - Call `onShowExplanation` for analytics
- [ ] `src/types/database.types.ts`
  - Add `explanation_text: string | null` to `DbExercise`
- [ ] `src/types/exercise.types.ts`
  - Add `explanationText: string | null` to `Exercise`
- [ ] `src/translations/da.ts`
  - Add `whyButton: 'Hvorfor?'`
  - Add `understood: 'Forstået!'`

**Files to Create:**
- [ ] `src/components/exercise/ExplanationModal.tsx` (optional separate modal)
- [ ] `supabase/migrations/20260225_add_exercise_explanations.sql`
- [ ] `scripts/seed-explanations.ts` (sample data)

### 🧪 Testing Checklist

- [ ] Unit test: FeedbackOverlay with/without explanation
- [ ] Integration test: Exercise flow with explanation viewing
- [ ] Visual test: Nordic design adherence
- [ ] Analytics test: Event tracking works
- [ ] Content test: All sample explanations display correctly
- [ ] i18n test: Danish translations correct
- [ ] Mobile test: Responsive on small screens
- [ ] Accessibility test: Keyboard navigation, screen reader

### 📊 Success Metrics

**Quantitative:**
- Explanation view rate: 40-50% of correct answers
- Time spent viewing explanations: 10-15 seconds average

**Qualitative:**
- Student feedback: "I understand better now"
- Comprehension quiz: Higher scores after viewing explanations

### 🚀 Deployment Notes

- Feature flag: `SHOW_EXPLANATIONS` (gradual rollout)
- Rollback plan: Disable feature flag, hide button
- Monitoring: 
  - View rate by exercise type
  - Correlation between views and subsequent performance

### 📚 Related Issues

- Part of: #100 (Sprint 1: Quick Wins)
- Enables: #103 (Context-Aware Feedback - uses similar patterns)
- Follows: Pedagogical Review Section 2.3

### 🔗 Resources

- [PEDAGOGICAL_REVIEW_REPORT.md](PEDAGOGICAL_REVIEW_REPORT.md) Section 2.3
- [PEDAGOGICAL_IMPLEMENTATION_PLAN.md](PEDAGOGICAL_IMPLEMENTATION_PLAN.md) Section 3.3
- Research: Chi et al. (1994) on self-explanation
```

---

**ISSUE #103: Replace Points with Skills Mastered**

```markdown
## 🎯 Pedagogical Improvement: Replace Points with Skills Mastered

**Priority:** High  
**Effort:** 12 hours  
**Sprint:** 2-3  
**Impact:** ⭐⭐⭐⭐⭐

**Labels:** `pedagogy` `motivation` `intrinsic-learning` `sprint-2` `sprint-3`

### 📋 Description

Shift dashboard focus from extrinsic rewards (points) to intrinsic motivation (skills mastered). Display "Skills Mastered: 8/15" instead of "Points: 450", track skill acquisition, and celebrate mastery milestones.

### 🎓 Pedagogical Rationale

Points system creates extrinsic motivation overload:
- Shifts focus from learning joy to point accumulation
- Encourages performance goals vs. mastery goals
- When points stop coming, motivation crashes
- Doesn't build mathematical identity

**Research:** Extrinsic rewards can decrease intrinsic interest (Lepper et al., 1973). Mastery-oriented feedback produces better long-term learning (Haimovitz & Dweck, 2017).

### ✅ Acceptance Criteria

- [ ] `skills` table created with Grade 1-5 skills catalog
- [ ] `user_skills` table tracks mastered skills per user
- [ ] `lesson_skills` table links lessons to skills they teach
- [ ] Skills awarded automatically when lesson completed with 80%+ score
- [ ] WelcomeHeader shows "X/Y skills mastered" instead of points
- [ ] SkillsProgress component displays all skills by category
- [ ] Skill mastery celebration modal appears for new skills
- [ ] Skills grouped by category (Counting, Addition, Subtraction, etc.)
- [ ] Individual skill cards show mastery status
- [ ] Recently mastered skills highlighted
- [ ] Analytics tracking skill mastery events
- [ ] Points still stored in DB (for legacy/migration) but not displayed

### 🔧 Technical Approach

**Database Changes:**
- [ ] Migration: `20260227_skills_system.sql`
  - Create `skills` table (see schema in implementation plan)
  - Create `user_skills` table
  - Create `lesson_skills` table
  - Seed Grade 1 skills (10 skills minimum)
  - Create indexes

**Files to Modify:**
- [ ] `src/components/dashboard/WelcomeHeader.tsx`
  - Replace points display with skills progress
  - Add recently mastered skills section
- [ ] `src/components/dashboard/QuickStats.tsx`
  - Update to show skills stats
- [ ] `src/app/grade/[grade]/lesson/[lessonId]/page.tsx`
  - Integrate skill awarding on completion
- [ ] `src/types/database.types.ts`
  - Add `DbSkill`, `DbUserSkill`, `DbLessonSkill`
- [ ] `src/translations/da.ts`
  - Add skills translations

**Files to Create:**
- [ ] `src/types/skill.types.ts` (Skill interfaces)
- [ ] `src/lib/skills.ts` (Core skill logic)
- [ ] `src/components/dashboard/SkillsProgress.tsx`
- [ ] `src/components/pedagogy/SkillMasteryModal.tsx`
- [ ] `src/components/dashboard/SkillCard.tsx`
- [ ] `src/components/dashboard/RecentSkillsCelebration.tsx`
- [ ] `supabase/migrations/20260227_skills_system.sql`
- [ ] `scripts/seed-skills-data.ts`

### 🧪 Testing Checklist

- [ ] Unit test: `awardSkill()` logic
- [ ] Unit test: `calculateSkillProgress()` calculations
- [ ] Unit test: Skill mastery threshold (80%)
- [ ] Integration test: Skill awarded on lesson completion
- [ ] Integration test: No duplicate skills awarded
- [ ] Visual test: SkillsProgress component renders
- [ ] Visual test: SkillMasteryModal celebration
- [ ] Migration test: Skills seed data populated
- [ ] E2E test: Complete lesson → skill mastered → modal shown

### 📊 Success Metrics

**Quantitative:**
- Engagement increase: +10-15%
- Time on task: +15-20%
- Skills mastery rate: Track progression

**Qualitative:**
- Student feedback: "I like seeing what I can do!"
- Parent feedback: "My child talks about skills, not points"

### 🚀 Deployment Notes

- Feature flag: `SKILLS_SYSTEM` (A/B test vs points)
- Rollback plan: Revert to points display (skills data preserved)
- Monitoring: 
  - Skills mastered per day
  - Engagement comparison (skills vs points cohort)
  - Modal view/skip rate

### 📚 Related Issues

- Part of: #104 (Sprint 2-3: Motivation Redesign)
- Depends on: None
- Enables: #108 (Spaced Repetition - uses skills data)
- Related: #105 (Learning Days - similar motivation shift)
- Follows: Pedagogical Review Section 2.1

### 🔗 Resources

- [PEDAGOGICAL_REVIEW_REPORT.md](PEDAGOGICAL_REVIEW_REPORT.md) Section 2.1
- [PEDAGOGICAL_IMPLEMENTATION_PLAN.md](PEDAGOGICAL_IMPLEMENTATION_PLAN.md) Section 3.1
- Research: Deci & Ryan (Self-Determination Theory)
```

---

## 11. Documentation Requirements

### 11.1 Developer Documentation

- [ ] Update README.md with new features
- [ ] Document skills system architecture
- [ ] Document adaptive difficulty algorithm
- [ ] Update database schema documentation
- [ ] Add API documentation for new endpoints
- [ ] Update type documentation (TSDoc)
- [ ] Add migration guides for each sprint

### 11.2 User Documentation

- [ ] Parent guide: Understanding skills vs points
- [ ] Parent guide: Learning days explained
- [ ] Student onboarding: "Hvorfor?" button tutorial
- [ ] FAQ: Why are some lessons locked?
- [ ] Accessibility settings guide
- [ ] Audio narration usage guide

### 11.3 Pedagogical Documentation

- [ ] Skills catalog reference (all grades)
- [ ] Prerequisite map visualization
- [ ] Adaptive difficulty thresholds documentation
- [ ] Explanation writing guidelines
- [ ] Success metrics tracking guide

---

## 12. Post-Implementation Review

### 12.1 Review Schedule

**Week 2 (After Sprint 1):**
- Quick wins effectiveness
- "Hvorfor?" usage rate
- Bug count & severity

**Week 4 (After Sprint 2-3):**
- Skills system engagement
- Learning days adoption
- A/B test preliminary results

**Week 6 (After Sprint 4-5):**
- Adaptive learning impact
- Prerequisite effectiveness
- User feedback analysis

**Week 8 (After Sprint 6):**
- Accessibility usage
- Audio narration adoption
- Overall pedagogical impact

**Month 3:**
- Long-term retention analysis
- Skills mastery progression
- Parent satisfaction survey

### 12.2 Iteration Plan

Based on review findings:
1. Identify top 3 issues/opportunities
2. Create refinement issues
3. Prioritize in backlog
4. Implement in 1-2 week cycles

---

## 13. Appendix

### 13.1 Glossary

**Adaptive Difficulty:** Adjusting exercise difficulty based on student performance
**Extrinsic Motivation:** External rewards (points, badges)
**Intrinsic Motivation:** Internal satisfaction from learning
**Mastery Learning:** Deep understanding vs. surface completion
**Metacognition:** Thinking about one's own thinking
**Prerequisite:** Required prior knowledge for a lesson
**Scaffolding:** Support structures to help learning
**ZPD:** Zone of Proximal Development (Vygotsky)

### 13.2 Research Citations

1. Chi, M., et al. (1994). "Eliciting self-explanations improves understanding." *Cognitive Science.*
2. Dweck, C. (2006). *Mindset: The New Psychology of Success.*
3. Lepper, M., et al. (1973). "Undermining children's intrinsic interest with extrinsic reward." *Journal of Personality and Social Psychology.*
4. Shute, V. (2008). "Focus on formative feedback." *Review of Educational Research.*
5. Vygotsky, L. (1978). *Mind in Society: Development of Higher Psychological Processes.*

### 13.3 Contact & Support

**Technical Questions:** Development team lead  
**Pedagogical Questions:** Educational design team  
**User Feedback:** feedback@mathlessons.dk  
**Bug Reports:** GitHub Issues

---

**END OF IMPLEMENTATION PLAN**

Last Updated: February 25, 2026  
Version: 1.0  
Next Review: March 4, 2026 (After Sprint 1)

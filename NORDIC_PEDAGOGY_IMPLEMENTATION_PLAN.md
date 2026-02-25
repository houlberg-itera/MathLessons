# Nordic Pedagogy – Implementation Plan
**MathLessons Alignment Project**

---

## Executive Summary

### Current State vs. Desired State

**Current Nordic Alignment Score: 6.5/10**

**Current Strengths:**
- Excellent visual learning foundation with 13+ exercise types
- Mistake-friendly language ("Prøv igen" messaging)
- Progressive 3-tier hint system
- Low-stakes celebration animations
- Nordic design aesthetic with generous whitespace
- WCAG AA accessibility compliance

**Critical Gaps:**
- **Extrinsic motivation overload**: Points system dominates, undermining intrinsic learning motivation
- **Streak anxiety**: Daily streak counter creates obligation rather than encouraging self-paced exploration
- **Generic feedback**: Repetitive messages don't reinforce learning strategies or metacognition
- **Limited scaffolding**: Minimal visual hints for emergent readers, no prerequisite checking
- **Perfectionism pressure**: "Retry Lesson" button suggests completion isn't good enough

**Target Nordic Alignment Score: 9.0/10**

### Effort Estimate

| Category | Development | Testing | Design Review | Total |
|----------|------------|---------|---------------|-------|
| **Quick Wins** | 5.5h | 2h | 1h | 8.5h |
| **Motivation Redesign** | 17h | 6h | 3h | 26h |
| **Scaffolding & Accessibility** | 23h | 8h | 3h | 34h |
| **TOTAL** | 45.5h | 16h | 7h | **68.5h** |

### Recommended Timeline

**Total Duration: 5-6 weeks** (at ~20 hours/week capacity)

- **Week 1**: Quick Wins (all 5 items)
- **Weeks 2-3**: Motivation Redesign (Points → Mastery, Streak → Learning Days, Badges)
- **Weeks 4-5**: Scaffolding (Visual hints, Prerequisites, Read-aloud, Colorblind support)
- **Week 6**: Testing, refinement, and A/B test setup

### Expected Impact

**Upon completion, we expect:**

1. **Intrinsic motivation increase**: Children focus on "what I can do now" vs. point accumulation
2. **Reduced anxiety**: Removal of streak pressure, process-focused feedback
3. **Better learning outcomes**: Context-specific feedback reinforces strategies
4. **Improved accessibility**: 30%+ more children can engage independently (visual hints, read-aloud)
5. **Nordic alignment**: **9.0/10** score through authentic Nordic pedagogical values

---

## Phase 1: Quick Wins (Week 1)

**Total Effort: 5.5 hours development + 2 hours testing = 7.5 hours**

These are high-impact, low-effort changes that immediately improve pedagogical quality.

---

### QW1: Add "Hvorfor?" (Why?) Button to Feedback

**Pedagogical Impact:** ⭐⭐⭐⭐⭐ (Metacognition)  
**Development Effort:** 1.5 hours  
**Priority:** HIGH

#### Problem
Current feedback is binary (correct/incorrect) without encouraging reflection on *why* answers work.

#### Solution
Add optional "Hvorfor?" button to `FeedbackOverlay` that reveals reasoning.

#### Acceptance Criteria
- [ ] "Hvorfor?" button appears on correct feedback overlays
- [ ] Click reveals explanation overlay with context-specific reasoning
- [ ] Explanation uses age-appropriate language (Grade 1-friendly)
- [ ] Button is optional (doesn't delay progression)
- [ ] Analytics track how often children explore explanations

#### Files to Modify
1. **`src/components/exercise/FeedbackOverlay.tsx`**
   - Add `explanationText?: string` prop
   - Add "Hvorfor?" button (conditional render when explanation exists)
   - Add explanation modal/expansion with animation

2. **`src/types/exercise.ts`**
   - Add `explanation?: string` to feedback interface

3. **`src/i18n/translations/da.ts`**
   - Add `whyButton: "Hvorfor?"`
   - Add `whyExplanation: "Her er hvorfor..."`

4. **Exercise data files** (example):
   - `src/data/exercises/grade1/addition.ts` – Add explanations to sample exercises

#### Implementation Steps
```typescript
// 1. FeedbackOverlay.tsx enhancement
interface FeedbackOverlayProps {
  // ... existing props
  explanationText?: string;
  onExplanationView?: () => void; // Analytics
}

// 2. Render "Hvorfor?" button
{isCorrect && explanationText && (
  <motion.button
    className="mt-4 px-6 py-3 bg-grade1Nordic-sand rounded-xl"
    onClick={() => setShowExplanation(true)}
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    transition={{ delay: 0.5 }}
  >
    🤔 Hvorfor?
  </motion.button>
)}

// 3. Explanation modal
{showExplanation && (
  <motion.div className="mt-6 p-6 bg-grade1Nordic-birch rounded-2xl">
    <p className="text-lg text-grade1Nordic-charcoal leading-relaxed">
      {explanationText}
    </p>
  </motion.div>
)}
```

#### Testing Requirements
- [ ] Unit test: Button renders only when `explanationText` provided
- [ ] Unit test: Explanation displays on click
- [ ] Visual test: Accessibility (keyboard navigation, screen reader)
- [ ] User test: Do 6-year-olds understand explanations? (A/B test)

#### Risks & Mitigations
| Risk | Mitigation |
|------|-----------|
| Explanations too complex for Grade 1 | Provide templates, test with target age group |
| Slows down pacing | Make optional, auto-dismiss after 8 seconds if ignored |
| Content creation burden | Start with 5 sample exercises, expand gradually |

#### Dependencies
None – can implement immediately

---

### QW2: Remove "Retry Lesson" Button from CompletionScreen

**Pedagogical Impact:** ⭐⭐⭐⭐ (Anti-perfectionism)  
**Development Effort:** 30 minutes  
**Priority:** HIGH

#### Problem
"Retry Lesson" button on completion screen subtly suggests child's performance wasn't good enough, encouraging perfectionism over learning.

#### Solution
Remove the button entirely. Children who want to retry can navigate back from dashboard.

#### Acceptance Criteria
- [ ] "Gentag lektion" button removed from `CompletionScreen.tsx`
- [ ] Single "Tilbage til oversigt" button remains
- [ ] Spacing/layout adjusted to center single button
- [ ] Analytics confirm completion flow not broken

#### Files to Modify
1. **`src/components/exercise/CompletionScreen.tsx`**
   - Remove `onRetryLesson` prop
   - Remove retry button JSX
   - Center "Back to Dashboard" button

#### Implementation Steps
```typescript
// Remove from interface
interface CompletionScreenProps {
  lessonTitle: string;
  stats: CompletionStats;
  onBackToDashboard: () => void;
  // REMOVED: onRetryLesson: () => void;
  encouragementMessage?: string;
}

// Update JSX - single centered button
<motion.div className="flex justify-center" variants={itemVariants}>
  <button
    onClick={onBackToDashboard}
    className="px-12 py-4 rounded-2xl bg-grade1Nordic-blue text-white font-medium text-lg"
  >
    Tilbage til oversigt
  </button>
</motion.div>
```

#### Testing Requirements
- [ ] Unit test: Component renders with single button
- [ ] Integration test: Completion flow navigates to dashboard
- [ ] Visual regression test: Layout looks balanced

#### Risks & Mitigations
| Risk | Mitigation |
|------|-----------|
| Children can't easily retry | They can select same lesson from dashboard – this is intentional friction |
| Analytics show retry usage | Track for 2 weeks – if heavily used, consider "soft" alternative later |

#### Dependencies
None

---

### QW3: Slower Star Animation on CompletionScreen

**Pedagogical Impact:** ⭐⭐⭐ (Savoring success)  
**Development Effort:** 30 minutes  
**Priority:** MEDIUM

#### Problem
Current star animation is quick (spring stiffness 500), doesn't allow children to savor achievement.

#### Solution
Reduce animation speed, add gentle glow, stagger reveals more.

#### Acceptance Criteria
- [ ] Star animations take 1200-1500ms to complete (vs. current ~400ms)
- [ ] Each star reveals 0.4s after previous (vs. current 0.15s)
- [ ] Stars have subtle glow/pulse on reveal
- [ ] Overall feeling is "calm celebration" not "frantic excitement"

#### Files to Modify
1. **`src/components/exercise/CompletionScreen.tsx`**
   - Adjust `starVariants` timing
   - Increase `staggerChildren` delay in container

#### Implementation Steps
```typescript
// Before
const starVariants = {
  hidden: { scale: 0, rotate: -45 },
  visible: {
    scale: 1,
    rotate: 0,
    transition: { type: 'spring', stiffness: 500, damping: 15 },
  },
};

// After
const starVariants = {
  hidden: { scale: 0, rotate: -45, opacity: 0 },
  visible: {
    scale: 1,
    rotate: 0,
    opacity: 1,
    transition: { 
      type: 'spring', 
      stiffness: 200,    // Slower spring
      damping: 18,       // Smoother settle
      duration: 1.2      // Explicit duration
    },
  },
};

// Container stagger
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.4 }, // Up from 0.15
  },
};
```

#### Testing Requirements
- [ ] Visual test: Animation feels calm and celebratory
- [ ] Timing test: Verify 1200-1500ms duration
- [ ] User feedback: Do children watch the stars or skip past?

#### Risks & Mitigations
| Risk | Mitigation |
|------|-----------|
| Too slow, frustrating | A/B test, measure skip rate |
| Children tap through | Add gentle animation-skip option if data shows need |

#### Dependencies
None

---

### QW4: "Lærte i dag" (Learned Today) Summary on Completion

**Pedagogical Impact:** ⭐⭐⭐⭐⭐ (Learning focus)  
**Development Effort:** 2 hours  
**Priority:** HIGH

#### Problem
Completion screen emphasizes points/score, not what child learned.

#### Solution
Add "What You Learned Today" section showing 2-3 key concepts covered in lesson.

#### Acceptance Criteria
- [ ] New section displays below stats, above actions
- [ ] Shows 2-3 bullet points of concepts covered (e.g., "Du kan nu tælle til 10!", "Du kan lægge tal sammen!")
- [ ] Uses growth mindset language ("Du kan nu..." not "Du har lært...")
- [ ] Optional badge/sticker for new skills unlocked
- [ ] Concepts sourced from lesson metadata

#### Files to Modify
1. **`src/types/lesson.ts`**
   - Add `learningObjectives: string[]` to lesson metadata

2. **`src/components/exercise/CompletionScreen.tsx`**
   - Add `learningObjectives: string[]` prop
   - Add new "Lærte i dag" section with motion animation

3. **`src/i18n/translations/da.ts`**
   - Add `learnedToday: "Hvad du lærte i dag"`
   - Add `youCanNow: "Du kan nu..."`

4. **Sample lesson data** (e.g., `addition.ts`):
   - Add learning objectives to lesson definitions

#### Implementation Steps
```typescript
// 1. Update lesson metadata
interface Lesson {
  // ... existing fields
  learningObjectives: string[]; // e.g., ["Tælle fra 1 til 10", "Genkende tallene 1-10"]
}

// 2. CompletionScreen enhancement
interface CompletionScreenProps {
  // ... existing props
  learningObjectives: string[];
}

// 3. New section in JSX
<motion.div
  className="bg-grade1Nordic-sand/20 border-2 border-grade1Nordic-sand rounded-3xl p-8 mb-8"
  variants={itemVariants}
>
  <h2 className="text-2xl font-medium text-grade1Nordic-charcoal mb-4 text-center">
    🌟 Hvad du lærte i dag
  </h2>
  <ul className="space-y-3">
    {learningObjectives.map((objective, idx) => (
      <motion.li
        key={idx}
        className="flex items-start gap-3"
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.3 + idx * 0.1 }}
      >
        <span className="text-2xl">✓</span>
        <span className="text-lg text-grade1Nordic-charcoal">
          Du kan nu {objective}!
        </span>
      </motion.li>
    ))}
  </ul>
</motion.div>
```

#### Testing Requirements
- [ ] Unit test: Section renders with objectives
- [ ] Content test: Learning objectives are accurate
- [ ] Accessibility test: Screen reader announces objectives
- [ ] User test: Do children/parents notice this section? (A/B test retention)

#### Risks & Mitigations
| Risk | Mitigation |
|------|-----------|
| Content creation effort | Start with 10 lessons, use templates |
| Objectives too generic | Review with pedagogy expert, make specific and measurable |
| Screen becomes too long | Limit to 3 objectives max, prioritize most impactful |

#### Dependencies
Requires lesson metadata updates (can start with subset)

---

### QW5: Friendly "Pause" Option During Exercises

**Pedagogical Impact:** ⭐⭐⭐⭐ (Self-regulation)  
**Development Effort:** 1 hour  
**Priority:** MEDIUM

#### Problem
No way to pause during exercise without abandoning progress. Children need breaks for self-regulation.

#### Solution
Add gentle "Pause" button that saves progress and offers encouraging message.

#### Acceptance Criteria
- [ ] "Pause" button always visible (e.g., top-right corner)
- [ ] Click opens friendly modal: "Tag en pause! Din fremskridt er gemt." 💚
- [ ] Resume button returns to exact spot
- [ ] Progress saved to localStorage (or database for logged-in users)
- [ ] No penalty, no countdown timer

#### Files to Modify
1. **`src/components/exercise/ExerciseContainer.tsx`** (or main exercise wrapper)
   - Add pause button to header
   - Add pause modal component
   - Implement progress save/restore

2. **`src/i18n/translations/da.ts`**
   - Add `pause: "Pause"`
   - Add `pauseMessage: "Tag en pause! Din fremskridt er gemt."`
   - Add `resume: "Fortsæt"`

3. **`src/hooks/useExerciseProgress.ts`** (if exists, else create)
   - Add pause state management
   - Save/restore logic

#### Implementation Steps
```typescript
// 1. Pause button
<button
  onClick={() => setPaused(true)}
  className="absolute top-4 right-4 p-3 bg-grade1Nordic-birch rounded-xl border border-grade1Nordic-mist hover:bg-grade1Nordic-sand transition-colors"
  aria-label="Pause"
>
  ⏸️
</button>

// 2. Pause modal
{paused && (
  <div className="fixed inset-0 z-50 flex items-center justify-center bg-grade1Nordic-charcoal/50">
    <motion.div
      className="bg-white rounded-3xl p-10 max-w-md"
      initial={{ scale: 0.9, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
    >
      <div className="text-center">
        <p className="text-6xl mb-4">💚</p>
        <h2 className="text-3xl font-medium text-grade1Nordic-charcoal mb-3">
          Tag en pause!
        </h2>
        <p className="text-lg text-grade1Nordic-stone mb-8">
          Din fremskridt er gemt. Du kan fortsætte når du er klar.
        </p>
        <button
          onClick={() => setPaused(false)}
          className="px-8 py-4 bg-grade1Nordic-blue text-white rounded-2xl font-medium"
        >
          Fortsæt
        </button>
      </div>
    </motion.div>
  </div>
)}

// 3. Save progress
const saveProgress = () => {
  localStorage.setItem('exercise-progress', JSON.stringify({
    exerciseId,
    currentQuestionIndex,
    answers,
    timestamp: Date.now()
  }));
};
```

#### Testing Requirements
- [ ] Unit test: Pause/resume maintains state
- [ ] Integration test: Progress saves to localStorage
- [ ] Accessibility test: Pause button keyboard accessible
- [ ] User test: Do children use pause feature?

#### Risks & Mitigations
| Risk | Mitigation |
|------|-----------|
| Progress save fails | Graceful fallback, show warning if storage unavailable |
| Children abuse to skip questions | Not a concern – encourage self-regulation over completion |
| Adds cognitive load | Hide behind subtle icon if needed |

#### Dependencies
None

---

## Phase 2: Motivation Redesign (Weeks 2-3)

**Total Effort: 17 hours development + 6 hours testing = 23 hours**

This phase fundamentally shifts from extrinsic to intrinsic motivation.

---

### B1: Replace Points System with "Mastery Stars" Skill Tree

**Pedagogical Impact:** ⭐⭐⭐⭐⭐ (Intrinsic motivation)  
**Development Effort:** 8 hours  
**Priority:** CRITICAL

#### Problem
Points system emphasizes accumulation over mastery. Children chase numbers, not understanding.

#### Solution
Replace global points with skill-based mastery tree showing **"what I can do now"** visual map.

#### Acceptance Criteria
- [ ] New "Min Færdigheder" (My Skills) page replacing points leaderboard
- [ ] Visual tree shows skills as nodes (unlocked/locked/in-progress)
- [ ] Each skill node displays: icon, name, mastery level (0-3 stars)
- [ ] Skills unlock based on lesson completion + understanding (not speed)
- [ ] Gamification shifted to exploration ("What can I unlock next?")
- [ ] Migration path for existing users (points → initial skill unlocks)

#### Design Specification

**Skill Tree Structure:**
```
Grade 1 Example:
├─ 🔢 Tælle (Counting)
│  ├─ Tælle til 10 (⭐⭐⭐)
│  ├─ Tælle til 20 (⭐⭐)
│  └─ Tælle baglæns (🔒)
├─ ➕ Addition
│  ├─ Lægge sammen til 5 (⭐⭐⭐)
│  └─ Lægge sammen til 10 (⭐)
└─ 🎨 Mønstre (Patterns)
   └─ Genkende mønstre (🔒)
```

**Visual Design:**
- Unlocked skills: Full color, glow effect
- In-progress: Colored but dimmed, partial stars
- Locked: Grayscale, outline only
- Lines connecting prerequisites

#### Files to Modify
1. **Database Schema** (`supabase/migrations/`):
   - Create `user_skills` table
   - Create `skills` master table
   - Migration script to convert points → initial skills

2. **`src/types/skill.ts`** (new):
   - Skill type definitions
   - Mastery level enum

3. **`src/components/skills/SkillTree.tsx`** (new):
   - Main skill tree visualization
   - D3.js or custom SVG tree layout

4. **`src/components/skills/SkillNode.tsx`** (new):
   - Individual skill display with stars

5. **`src/components/dashboard/QuickStats.tsx`**:
   - Replace "Samlede point" with "Færdigheder mestret" (# of 3-star skills)

6. **`src/app/actions/skills.ts`** (new):
   - CRUD operations for skills
   - Unlock logic based on lesson completion

7. **`src/app/skills/page.tsx`** (new):
   - Skill tree page

8. **`src/i18n/translations/da.ts`**:
   - Add skills-related translations

#### Implementation Steps

**Step 1: Database Schema (1 hour)**
```sql
-- skills table (master data)
CREATE TABLE skills (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  description TEXT,
  icon TEXT,
  category TEXT, -- 'counting', 'addition', 'patterns', etc.
  grade_level INTEGER NOT NULL,
  prerequisites UUID[], -- Array of skill IDs
  lesson_id UUID REFERENCES lessons(id), -- Optional link to unlocking lesson
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- user_skills table (progress tracking)
CREATE TABLE user_skills (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  skill_id UUID REFERENCES skills(id) ON DELETE CASCADE,
  mastery_level INTEGER DEFAULT 0 CHECK (mastery_level BETWEEN 0 AND 3),
  unlocked_at TIMESTAMPTZ,
  last_practiced_at TIMESTAMPTZ,
  UNIQUE(user_id, skill_id)
);

-- Migration: Convert points to skills
-- Users with 100+ points unlock "First Steps" bundle
-- Users with 500+ points unlock "Counting Master" bundle
```

**Step 2: Skill Type Definitions (30 min)**
```typescript
// src/types/skill.ts
export type MasteryLevel = 0 | 1 | 2 | 3;

export interface Skill {
  id: string;
  name: string;
  description: string;
  icon: string;
  category: string;
  gradeLevel: number;
  prerequisites: string[]; // Skill IDs
  lessonId?: string;
}

export interface UserSkill {
  id: string;
  userId: string;
  skillId: string;
  masteryLevel: MasteryLevel;
  unlockedAt: Date;
  lastPracticedAt: Date;
  skill: Skill; // Joined data
}
```

**Step 3: Skill Tree Component (4 hours)**
```typescript
// src/components/skills/SkillTree.tsx
'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import SkillNode from './SkillNode';
import { getUserSkills } from '@/app/actions/skills';

export default function SkillTree({ gradeLevel }: { gradeLevel: number }) {
  const [skills, setSkills] = useState<UserSkill[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadSkills() {
      const data = await getUserSkills(gradeLevel);
      setSkills(data || []);
      setLoading(false);
    }
    loadSkills();
  }, [gradeLevel]);

  if (loading) return <LoadingTree />;

  // Group by category
  const categories = groupByCategory(skills);

  return (
    <div className="py-12 px-6">
      <h1 className="text-4xl font-medium text-grade1Nordic-charcoal mb-12 text-center">
        🌟 Mine Færdigheder
      </h1>
      
      <div className="space-y-16">
        {Object.entries(categories).map(([category, categorySkills]) => (
          <div key={category}>
            <h2 className="text-2xl font-medium text-grade1Nordic-charcoal mb-8">
              {getCategoryEmoji(category)} {category}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {categorySkills.map(userSkill => (
                <SkillNode key={userSkill.id} userSkill={userSkill} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
```

**Step 4: Skill Node Component (1.5 hours)**
```typescript
// src/components/skills/SkillNode.tsx
'use client';

import { motion } from 'framer-motion';
import { Lock } from 'lucide-react';
import { UserSkill } from '@/types/skill';

export default function SkillNode({ userSkill }: { userSkill: UserSkill }) {
  const isLocked = userSkill.masteryLevel === 0;
  const stars = Array.from({ length: 3 }, (_, i) => i < userSkill.masteryLevel);

  return (
    <motion.div
      className={cn(
        'relative p-6 rounded-2xl border-2 transition-all',
        isLocked
          ? 'bg-gray-100 border-gray-300 opacity-50 grayscale'
          : 'bg-grade1Nordic-birch border-grade1Nordic-mist hover:shadow-card'
      )}
      whileHover={isLocked ? {} : { scale: 1.02 }}
    >
      {isLocked && (
        <div className="absolute top-4 right-4">
          <Lock className="w-5 h-5 text-gray-400" />
        </div>
      )}

      <div className="text-4xl mb-3">{userSkill.skill.icon}</div>
      <h3 className="text-lg font-medium text-grade1Nordic-charcoal mb-2">
        {userSkill.skill.name}
      </h3>
      <p className="text-sm text-grade1Nordic-stone mb-4">
        {userSkill.skill.description}
      </p>

      {/* Mastery Stars */}
      {!isLocked && (
        <div className="flex gap-1">
          {stars.map((filled, idx) => (
            <span key={idx} className="text-2xl">
              {filled ? '⭐' : '☆'}
            </span>
          ))}
        </div>
      )}
    </motion.div>
  );
}
```

**Step 5: Server Actions (1 hour)**
```typescript
// src/app/actions/skills.ts
'use server';

import { createAuthenticatedClient } from '@/lib/supabase/server';

export async function getUserSkills(gradeLevel: number) {
  const supabase = await createAuthenticatedClient();
  const { data: { user } } = await supabase.auth.getUser();
  
  if (!user) return null;

  const { data, error } = await supabase
    .from('user_skills')
    .select(`
      *,
      skill:skills(*)
    `)
    .eq('user_id', user.id)
    .eq('skill.grade_level', gradeLevel)
    .order('skill.category', { ascending: true });

  if (error) {
    console.error('Get user skills error:', error);
    return null;
  }

  return data;
}

export async function unlockSkill(skillId: string, initialMastery: number = 1) {
  const supabase = await createAuthenticatedClient();
  const { data: { user } } = await supabase.auth.getUser();
  
  if (!user) return { success: false };

  const { error } = await supabase
    .from('user_skills')
    .upsert({
      user_id: user.id,
      skill_id: skillId,
      mastery_level: initialMastery,
      unlocked_at: new Date().toISOString(),
      last_practiced_at: new Date().toISOString()
    });

  return { success: !error };
}
```

#### Testing Requirements
- [ ] Unit test: Skill tree renders correctly
- [ ] Unit test: Locked/unlocked states display properly
- [ ] Integration test: Skills unlock after lesson completion
- [ ] Database test: Migration preserves user progress
- [ ] A/B test: Engagement metrics (skill tree vs. points)
- [ ] User test: Do children understand skill tree metaphor?

#### Risks & Mitigations
| Risk | Mitigation |
|------|-----------|
| Complex migration | Phase rollout, keep points visible for 4 weeks |
| Children miss points | A/B test, provide "Points → Skills" explainer |
| Content creation effort | Start with 20 core skills, expand iteratively |
| Performance (large trees) | Virtualization, lazy loading by category |

#### Dependencies
- Database migration (requires downtime)
- Design review for skill tree layout

---

### B2: Convert Streak to "Læringsdage" (Learning Days)

**Pedagogical Impact:** ⭐⭐⭐⭐⭐ (Reduces anxiety)  
**Development Effort:** 3 hours  
**Priority:** CRITICAL

#### Problem
Daily streak counter creates anxiety and obligation. Missing a day feels like failure.

#### Solution
Replace consecutive-day streak with **monthly learning days count** (e.g., "12 dage i marts"). No penalty for gaps.

#### Acceptance Criteria
- [ ] Remove `streak_days` tracking
- [ ] Add `learning_days_this_month` counter
- [ ] Dashboard shows: "12 læringsdage i marts 🌟" (not "7-day streak 🔥")
- [ ] Resets monthly, but previous months' counts are preserved
- [ ] No anxiety-inducing colors (remove fire emoji →  calm leaf 🍃)
- [ ] Analytics track monthly learning days vs. old streaks

#### Files to Modify
1. **Database Schema** (`supabase/migrations/`):
   - Remove/deprecate `streak_days` column from `profiles`
   - Add `learning_days` table

2. **`src/components/dashboard/WelcomeHeader.tsx`**:
   - Replace streak badge with learning days badge
   - Change wording: "Læringsdage denne måned"

3. **`src/app/actions/progress.ts`**:
   - Update progress tracking to log daily activity
   - Count unique days per month

4. **`src/i18n/translations/da.ts`**:
   - Add `learningDaysThisMonth: "Læringsdage denne måned"`
   - Add `learningDaysLabel: "{{count}} dage i {{month}}"`

#### Implementation Steps

**Step 1: Database Schema (30 min)**
```sql
-- learning_days table (replaces streak tracking)
CREATE TABLE learning_days (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  activity_date DATE NOT NULL,
  lessons_completed INTEGER DEFAULT 0,
  exercises_completed INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(user_id, activity_date)
);

-- Index for monthly queries
CREATE INDEX idx_learning_days_month ON learning_days(user_id, activity_date);

-- Deprecate streak_days (keep for migration period)
ALTER TABLE profiles ADD COLUMN streak_days_deprecated INTEGER;
UPDATE profiles SET streak_days_deprecated = streak_days;
ALTER TABLE profiles DROP COLUMN streak_days;
```

**Step 2: Update WelcomeHeader (1 hour)**
```typescript
// src/components/dashboard/WelcomeHeader.tsx
export default function WelcomeHeader({ 
  name, 
  points, 
  learningDaysThisMonth, // Replace streak prop
  gradeLevel 
}: WelcomeHeaderProps) {
  const currentMonth = new Date().toLocaleDateString('da-DK', { month: 'long' });

  return (
    // ... existing code
    
    {/* Replace Streak Badge */}
    <div className="flex items-center gap-4 bg-grade1Nordic-birch px-6 md:px-8 py-5 md:py-6 rounded-2xl border border-grade1Nordic-mist">
      <div className="w-14 h-14 rounded-full bg-grade1Nordic-green/20 flex items-center justify-center">
        🍃 {/* Calm leaf instead of fire */}
      </div>
      <div>
        <p className="text-sm text-grade1Nordic-stone mb-1">
          Læringsdage denne måned
        </p>
        <p className="text-2xl md:text-3xl font-medium text-grade1Nordic-charcoal">
          {learningDaysThisMonth} dage i {currentMonth}
        </p>
      </div>
    </div>
  );
}
```

**Step 3: Server Action Updates (1 hour)**
```typescript
// src/app/actions/progress.ts
export async function recordLearningDay() {
  const supabase = await createAuthenticatedClient();
  const { data: { user } } = await supabase.auth.getUser();
  
  if (!user) return { success: false };

  const today = new Date().toISOString().split('T')[0]; // YYYY-MM-DD

  const { error } = await supabase
    .from('learning_days')
    .upsert({
      user_id: user.id,
      activity_date: today,
      lessons_completed: 1 // Increment if already exists
    }, {
      onConflict: 'user_id,activity_date',
      ignoreDuplicates: false
    });

  return { success: !error };
}

export async function getLearningDaysThisMonth(userId: string) {
  const supabase = await createAuthenticatedClient();
  
  const firstDayOfMonth = new Date();
  firstDayOfMonth.setDate(1);
  const firstDayString = firstDayOfMonth.toISOString().split('T')[0];

  const { count, error } = await supabase
    .from('learning_days')
    .select('*', { count: 'exact', head: true })
    .eq('user_id', userId)
    .gte('activity_date', firstDayString);

  if (error) {
    console.error('Get learning days error:', error);
    return 0;
  }

  return count || 0;
}
```

**Step 4: Update Achievements (30 min)**
```typescript
// src/data/achievements.ts
// Replace streak-based achievements

// BEFORE
{
  id: 6,
  name: 'Week Warrior',
  description: 'Maintain a 7-day streak',
  icon: '🔥',
  criteria: { type: 'streak_days', value: 7 },
  points: 75,
}

// AFTER
{
  id: 6,
  name: 'Consistent Learner',
  description: 'Learn on 10 days this month',
  icon: '🍃',
  criteria: { type: 'learning_days_month', value: 10 },
  points: 0, // Points removed in B1
}
```

#### Testing Requirements
- [ ] Unit test: Learning days count accurately
- [ ] Integration test: Daily activity recorded correctly
- [ ] Migration test: Old streak data preserved
- [ ] A/B test: Anxiety reduction (survey parents/children)
- [ ] Analytics: Monthly engagement vs. daily streak retention

#### Risks & Mitigations
| Risk | Mitigation |
|------|-----------|
| Reduced daily engagement | Monitor for 4 weeks, acceptable trade-off for mental health |
| Children miss streaks | Provide opt-in "Daily Challenge" feature (different framing) |
| Monthly reset feels arbitrary | Show historical months: "15 dage i februar, 12 i marts" |

#### Dependencies
- Database migration
- B1 (Points → Mastery) if converting achievements

---

### B3: Badges for Curiosity (Not Speed/Perfection)

**Pedagogical Impact:** ⭐⭐⭐⭐ (Values-aligned rewards)  
**Development Effort:** 6 hours  
**Priority:** HIGH

#### Problem
Current badges reward speed ("Speed Demon") and perfection ("Perfect Score"), encouraging rushing over understanding.

#### Solution
Redesign badges to reward **curiosity**, **exploration**, **persistence**, and **helping**.

#### Acceptance Criteria
- [ ] Remove speed-based and perfection-based badges
- [ ] Add curiosity badges: "Hvorfor? Spørger" (clicked 10 explanations), "Emne-udforsker" (tried all exercise types)
- [ ] Add persistence badges: "Prøver igen" (used all 3 hints + completed), "Lang rejse" (spent 20+ min on single lesson)
- [ ] Add exploration badges: "Sti-finder" (completed lessons in non-linear order)
- [ ] Badges appear as collectible cards, not leaderboard

#### Files to Modify
1. **`src/data/achievements.ts`**:
   - Remove: Speed Demon, Perfect Score, Early Bird
   - Add: Curiosity-based criteria

2. **`src/types/achievement.types.ts`**:
   - Add new criteria types: `explanations_viewed`, `hints_used`, `time_spent`

3. **`src/components/badges/BadgeGallery.tsx`** (new):
   - Display badges as collectible cards

4. **`src/app/actions/achievements.ts`**:
   - Track new criteria

#### Implementation Steps

**Step 1: New Criteria Types (1 hour)**
```typescript
// src/types/achievement.types.ts

export interface ExplanationsViewedCriteria extends AchievementCriteria {
  type: 'explanations_viewed';
  value: number; // e.g., 10 explanations clicked
}

export interface HintsUsedCriteria extends AchievementCriteria {
  type: 'hints_used';
  value: number; // e.g., used all 3 hints on 5 exercises
}

export interface TimeSpentCriteria extends AchievementCriteria {
  type: 'time_spent_single_lesson';
  value: number; // minutes
}

export interface ExplorationCriteria extends AchievementCriteria {
  type: 'non_linear_completion';
  value: number; // completed N lessons out of order
}
```

**Step 2: Redesign Achievements (2 hours)**
```typescript
// src/data/achievements.ts

// REMOVE THESE
{
  id: 8,
  name: 'Perfect Score',
  description: 'Get 100% on 5 lessons',
  icon: '💯',
  criteria: { type: 'perfect_lesson', value: 5 },
  points: 100,
}

{
  id: 9,
  name: 'Speed Demon',
  description: 'Complete 3 lessons in under 5 minutes each',
  icon: '⚡',
  criteria: { type: 'speed_demon', value: 3, params: { maxTime: 300 } },
  points: 150,
}

// ADD THESE
{
  id: 101,
  name: 'Hvorfor? Spørger',
  description: 'Klik på "Hvorfor?" 10 gange',
  icon: '🤔',
  criteria: { type: 'explanations_viewed', value: 10 },
  category: 'curiosity',
  isActive: true,
}

{
  id: 102,
  name: 'Hint Mester',
  description: 'Brug alle 3 hints i 5 øvelser',
  icon: '💡',
  criteria: { type: 'hints_used', value: 5 },
  category: 'persistence',
  isActive: true,
}

{
  id: 103,
  name: 'Tænkeren',
  description: 'Brug mere end 20 minutter på én lektion',
  icon: '🧠',
  criteria: { type: 'time_spent_single_lesson', value: 20 },
  category: 'persistence',
  isActive: true,
}

{
  id: 104,
  name: 'Emne-Udforsker',
  description: 'Prøv alle 5 forskellige øvelsestyper',
  icon: '🌈',
  criteria: { type: 'exercise_types_tried', value: 5 },
  category: 'exploration',
  isActive: true,
}

{
  id: 105,
  name: 'Sti-Finder',
  description: 'Fuldfør lektioner i ikke-linear rækkefølge',
  icon: '🗺️',
  criteria: { type: 'non_linear_completion', value: 3 },
  category: 'exploration',
  isActive: true,
}
```

**Step 3: Badge Gallery Component (2 hours)**
```typescript
// src/components/badges/BadgeGallery.tsx
'use client';

import { motion } from 'framer-motion';
import { AchievementWithProgress } from '@/types/achievement.types';

export default function BadgeGallery({ 
  achievements 
}: { 
  achievements: AchievementWithProgress[] 
}) {
  const categories = {
    curiosity: achievements.filter(a => a.category === 'curiosity'),
    persistence: achievements.filter(a => a.category === 'persistence'),
    exploration: achievements.filter(a => a.category === 'exploration'),
  };

  return (
    <div className="py-12 px-6">
      <h1 className="text-4xl font-medium text-grade1Nordic-charcoal mb-12 text-center">
        🏆 Mine Præmier
      </h1>

      {Object.entries(categories).map(([category, badges]) => (
        <div key={category} className="mb-16">
          <h2 className="text-2xl font-medium text-grade1Nordic-charcoal mb-8">
            {getCategoryName(category)}
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {badges.map(badge => (
              <BadgeCard key={badge.id} badge={badge} />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

function BadgeCard({ badge }: { badge: AchievementWithProgress }) {
  const isUnlocked = badge.isUnlocked || false;

  return (
    <motion.div
      className={cn(
        'relative p-6 rounded-2xl border-2 text-center',
        isUnlocked
          ? 'bg-grade1Nordic-sand border-grade1Nordic-green'
          : 'bg-gray-100 border-gray-300 opacity-40 grayscale'
      )}
      whileHover={isUnlocked ? { scale: 1.05 } : {}}
    >
      <div className="text-5xl mb-3">{badge.icon}</div>
      <h3 className="text-lg font-medium text-grade1Nordic-charcoal mb-2">
        {badge.name}
      </h3>
      <p className="text-sm text-grade1Nordic-stone">
        {badge.description}
      </p>
      
      {isUnlocked && badge.unlockedAt && (
        <p className="text-xs text-grade1Nordic-stone mt-3">
          {new Date(badge.unlockedAt).toLocaleDateString('da-DK')}
        </p>
      )}
    </motion.div>
  );
}
```

**Step 4: Tracking Logic (1 hour)**
```typescript
// src/app/actions/achievements.ts

export async function trackExplanationView(userId: string) {
  const supabase = await createAuthenticatedClient();
  
  // Increment counter
  await supabase.rpc('increment_explanation_count', { user_id: userId });
  
  // Check if achievement unlocked
  await checkAchievement(userId, 'explanations_viewed', 10);
}

export async function trackHintUsage(userId: string, exerciseId: string, hintLevel: number) {
  // Track hint usage...
  if (hintLevel === 3) {
    // User used all hints
    await incrementCounter(userId, 'full_hints_used');
    await checkAchievement(userId, 'hints_used', 5);
  }
}
```

#### Testing Requirements
- [ ] Unit test: New criteria evaluate correctly
- [ ] Integration test: Badges unlock when criteria met
- [ ] User test: Do badges feel meaningful? (survey)
- [ ] A/B test: Curiosity badges vs. speed badges (engagement metrics)

#### Risks & Mitigations
| Risk | Mitigation |
|------|-----------|
| Badges feel arbitrary | User research, iterate on criteria |
| Tracking overhead | Aggregate daily, not real-time |
| Content quality | Start with 10 high-quality badges |

#### Dependencies
- QW1 (Explanation tracking)
- B1 (If removing points from badges)

---

## Phase 3: Scaffolding & Accessibility (Weeks 4-5)

**Total Effort: 23 hours development + 8 hours testing = 31 hours**

This phase ensures all children can access and succeed.

---

### C1: Visual Hints for Non-Readers (Grade 1)

**Pedagogical Impact:** ⭐⭐⭐⭐⭐ (Accessibility)  
**Development Effort:** 10 hours  
**Priority:** HIGH

#### Problem
Current hints are text-only. Grade 1 emergent readers can't use them independently.

#### Solution
Add visual/diagram hints as first hint tier: 🎨 Visual → 📝 Simple text → 💬 Detailed text

#### Acceptance Criteria
- [ ] 3-tier hint system enhanced: Tier 1 = Visual (diagram/emoji), Tier 2 = Simple text, Tier 3 = Detailed explanation
- [ ] Visual hints use: arrows, circles, animated diagrams, emojis
- [ ] Minimum 20 exercises have visual hints implemented
- [ ] Hints are culturally appropriate (Nordic context)
- [ ] Screen reader provides alt-text for visual hints

#### Files to Modify
1. **`src/types/exercise.ts`**:
   - Add `visualHintImage?: string` or `visualHintComponent?: ReactNode`

2. **`src/components/exercise/HintCard.tsx`**:
   - Support rendering visual component
   - Three distinct visual styles for tiers

3. **`src/components/exercise/hints/VisualHint.tsx`** (new):
   - Reusable visual hint components (arrows, highlights, animations)

4. **Exercise data** (e.g., `addition.ts`, `counting.ts`):
   - Add visual hints to 20+ exercises

#### Implementation Steps

**Step 1: Type Updates (30 min)**
```typescript
// src/types/exercise.ts
export interface Hint {
  level: 1 | 2 | 3;
  type: 'visual' | 'text' | 'detailed';
  text?: string;
  visualComponent?: ReactNode;
  ariaLabel: string; // For screen readers
}
```

**Step 2: Visual Hint Components (4 hours)**
```typescript
// src/components/exercise/hints/VisualHint.tsx
import { motion } from 'framer-motion';

export function CountingVisualHint({ targetNumber }: { targetNumber: number }) {
  return (
    <div className="flex flex-col items-center gap-6 p-6">
      <p className="text-lg text-grade1Nordic-charcoal">Tæl med fingrene:</p>
      <div className="flex gap-3">
        {Array.from({ length: targetNumber }, (_, i) => (
          <motion.div
            key={i}
            className="text-6xl"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: i * 0.2 }}
          >
            ✋
          </motion.div>
        ))}
      </div>
    </div>
  );
}

export function AdditionVisualHint({ a, b }: { a: number; b: number }) {
  return (
    <div className="flex items-center gap-4 p-6 justify-center">
      {/* Show a apples */}
      <div className="flex gap-2">
        {Array.from({ length: a }, (_, i) => (
          <span key={i} className="text-5xl">🍎</span>
        ))}
      </div>

      {/* Plus sign */}
      <span className="text-6xl text-grade1Nordic-blue">+</span>

      {/* Show b apples */}
      <div className="flex gap-2">
        {Array.from({ length: b }, (_, i) => (
          <span key={i} className="text-5xl">🍎</span>
        ))}
      </div>

      {/* Equals */}
      <span className="text-6xl text-grade1Nordic-blue">=</span>

      {/* Question mark */}
      <span className="text-6xl">❓</span>
    </div>
  );
}

export function PatternVisualHint({ pattern }: { pattern: string[] }) {
  return (
    <div className="p-6">
      <p className="text-lg text-grade1Nordic-charcoal mb-4 text-center">
        Se mønsteret:
      </p>
      <div className="flex gap-3 justify-center">
        {pattern.map((item, i) => (
          <motion.div
            key={i}
            className="text-6xl"
            animate={{ 
              scale: [1, 1.2, 1],
            }}
            transition={{
              duration: 0.6,
              delay: i * 0.3,
              repeat: Infinity,
              repeatDelay: 2
            }}
          >
            {item}
          </motion.div>
        ))}
      </div>
    </div>
  );
}
```

**Step 3: Update HintCard (2 hours)**
```typescript
// src/components/exercise/HintCard.tsx
export function HintCard({ hint, hintNumber, onDismiss }: HintCardProps) {
  const getHintIcon = () => {
    if (hint.type === 'visual') return '🎨';
    if (hint.type === 'text') return '💡';
    return '🧠';
  };

  const getHintLabel = () => {
    if (hint.type === 'visual') return 'VISUELT HINT';
    if (hint.type === 'text') return `HINT ${hintNumber}`;
    return 'DETALJERET HINT';
  };

  return (
    <motion.div
      className={cn(
        'rounded-2xl p-6 mb-6',
        hint.type === 'visual' ? 'bg-grade1Nordic-blue/10 border-2 border-grade1Nordic-blue' :
        hint.type === 'text' ? 'bg-grade1Nordic-sand/10 border-2 border-grade1Nordic-sand' :
        'bg-grade1Nordic-green/10 border-2 border-grade1Nordic-green'
      )}
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      role="region"
      aria-label={hint.ariaLabel}
    >
      <div className="flex items-start gap-3">
        <div className="text-3xl flex-shrink-0">{getHintIcon()}</div>

        <div className="flex-grow">
          <p className="text-sm font-medium text-grade1Nordic-stone mb-3">
            {getHintLabel()}
          </p>
          
          {hint.visualComponent && (
            <div className="mb-4">
              {hint.visualComponent}
            </div>
          )}
          
          {hint.text && (
            <p className="text-grade1Nordic-charcoal leading-relaxed text-lg">
              {hint.text}
            </p>
          )}
        </div>

        {onDismiss && (
          <button onClick={onDismiss} className="flex-shrink-0">
            <X className="w-5 h-5" />
          </button>
        )}
      </div>
    </motion.div>
  );
}
```

**Step 4: Exercise Data Updates (3 hours)**
```typescript
// src/data/exercises/grade1/addition.ts
export const additionExercises: Exercise[] = [
  {
    id: 'add-1-1',
    type: 'multiple-choice',
    question: 'Hvad er 2 + 3?',
    hints: [
      {
        level: 1,
        type: 'visual',
        visualComponent: <AdditionVisualHint a={2} b={3} />,
        ariaLabel: 'Visual hint showing 2 apples plus 3 apples',
      },
      {
        level: 2,
        type: 'text',
        text: 'Tæl de to grupper og læg dem sammen.',
        ariaLabel: 'Hint: Count both groups and add them together',
      },
      {
        level: 3,
        type: 'detailed',
        text: 'Start med 2. Tæl videre: 3, 4, 5. Svaret er 5!',
        ariaLabel: 'Detailed hint: Start at 2, count up 3 more: 3, 4, 5',
      }
    ],
    options: ['4', '5', '6', '7'],
    correctAnswer: '5',
    learningObjective: 'Lægge små tal sammen',
  }
];
```

#### Testing Requirements
- [ ] Unit test: Visual hints render correctly
- [ ] Accessibility test: Screen reader announces hints properly
- [ ] User test: Can Grade 1 children use visual hints without help?
- [ ] Content review: Diagrams are culturally appropriate

#### Risks & Mitigations
| Risk | Mitigation |
|------|-----------|
| High content creation effort | Create 5 templates, train content creators |
| Visual complexity overwhelms | User test, simplify based on feedback |
| Accessibility regression | Automated a11y tests, screen reader testing |

#### Dependencies
None

---

### D1: Prerequisite Checking System

**Pedagogical Impact:** ⭐⭐⭐⭐ (Foundation building)  
**Development Effort:** 6 hours  
**Priority:** MEDIUM

#### Problem
Children can attempt lessons without mastering prerequisites, creating frustration and "Swiss cheese" knowledge.

#### Solution
Implement gentle prerequisite checks: recommend but don't block.

#### Acceptance Criteria
- [ ] Lessons have defined prerequisites in metadata
- [ ] Attempting lesson without 2-star prerequisite → gentle warning modal
- [ ] Warning: "Det kan hjælpe at øve [prerequisite] først 💚" with link
- [ ] Children can still proceed (soft gate, not hard lock)
- [ ] Analytics track prerequisite bypass rate

#### Files to Modify
1. **`src/types/lesson.ts`**:
   - Add `prerequisites: string[]` (lesson IDs)

2. **`src/components/lesson/PrerequisiteCheck.tsx`** (new):
   - Modal component for gentle recommendation

3. **`src/app/actions/progress.ts`**:
   - Check prerequisite mastery

4. **Lesson data files**:
   - Define prerequisites for 30+ lessons

#### Implementation Steps

**Step 1: Update Lesson Type (30 min)**
```typescript
// src/types/lesson.ts
export interface Lesson {
  id: string;
  title: string;
  description: string;
  gradeLevel: number;
  topic: string;
  order: number;
  prerequisites: string[]; // Lesson IDs that should be mastered first
  learningObjectives: string[];
  exercises: Exercise[];
  estimatedMinutes: number;
}
```

**Step 2: Prerequisite Check Component (2 hours)**
```typescript
// src/components/lesson/PrerequisiteCheck.tsx
'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';

interface PrerequisiteCheckProps {
  missingPrerequisites: Array<{
    id: string;
    title: string;
    masteryLevel: number; // 0-3 stars
  }>;
  onProceedAnyway: () => void;
  onCancel: () => void;
}

export function PrerequisiteCheck({ 
  missingPrerequisites, 
  onProceedAnyway, 
  onCancel 
}: PrerequisiteCheckProps) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-grade1Nordic-charcoal/50">
      <motion.div
        className="bg-white rounded-3xl p-10 max-w-lg"
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
      >
        <div className="text-center mb-6">
          <div className="text-6xl mb-4">💚</div>
          <h2 className="text-3xl font-medium text-grade1Nordic-charcoal mb-3">
            Et venligt tip!
          </h2>
          <p className="text-lg text-grade1Nordic-stone">
            Det kan hjælpe at øve disse lektioner først:
          </p>
        </div>

        <ul className="space-y-3 mb-8">
          {missingPrerequisites.map(prereq => (
            <li key={prereq.id} className="flex items-center gap-3 p-4 bg-grade1Nordic-sand/20 rounded-xl">
              <span className="text-2xl">📖</span>
              <div className="flex-grow">
                <p className="text-lg font-medium text-grade1Nordic-charcoal">
                  {prereq.title}
                </p>
                <div className="flex gap-1 mt-1">
                  {[1, 2, 3].map(i => (
                    <span key={i} className="text-sm">
                      {i <= prereq.masteryLevel ? '⭐' : '☆'}
                    </span>
                  ))}
                </div>
              </div>
              <Link 
                href={`/lesson/${prereq.id}`}
                className="px-4 py-2 bg-grade1Nordic-blue text-white rounded-xl text-sm font-medium"
              >
                Øv nu
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex gap-3">
          <button
            onClick={onCancel}
            className="flex-1 py-3 px-6 bg-grade1Nordic-sand text-grade1Nordic-charcoal rounded-2xl font-medium"
          >
            Tilbage
          </button>
          <button
            onClick={onProceedAnyway}
            className="flex-1 py-3 px-6 bg-grade1Nordic-birch border-2 border-grade1Nordic-mist text-grade1Nordic-charcoal rounded-2xl font-medium"
          >
            Fortsæt alligevel
          </button>
        </div>
      </motion.div>
    </div>
  );
}
```

**Step 3: Server Action (2 hours)**
```typescript
// src/app/actions/progress.ts
export async function checkPrerequisites(lessonId: string) {
  const supabase = await createAuthenticatedClient();
  const { data: { user } } = await supabase.auth.getUser();
  
  if (!user) return { canProceed: true, missing: [] };

  // Get lesson prerequisites
  const { data: lesson } = await supabase
    .from('lessons')
    .select('prerequisites')
    .eq('id', lessonId)
    .single();

  if (!lesson || !lesson.prerequisites || lesson.prerequisites.length === 0) {
    return { canProceed: true, missing: [] };
  }

  // Check user progress on each prerequisite
  const { data: progress } = await supabase
    .from('user_progress')
    .select('lesson_id, stars')
    .eq('user_id', user.id)
    .in('lesson_id', lesson.prerequisites);

  const progressMap = new Map(progress?.map(p => [p.lesson_id, p.stars]) || []);

  // Find prerequisites with < 2 stars
  const missing = [];
  for (const prereqId of lesson.prerequisites) {
    const stars = progressMap.get(prereqId) || 0;
    if (stars < 2) {
      const { data: prereqLesson } = await supabase
        .from('lessons')
        .select('id, title')
        .eq('id', prereqId)
        .single();
      
      if (prereqLesson) {
        missing.push({
          id: prereqLesson.id,
          title: prereqLesson.title,
          masteryLevel: stars,
        });
      }
    }
  }

  return {
    canProceed: missing.length === 0,
    missing,
  };
}
```

**Step 4: Integration (1.5 hours)**
```typescript
// In lesson page component
const [showPrereqCheck, setShowPrereqCheck] = useState(false);
const [prereqData, setPrereqData] = useState(null);

async function handleStartLesson() {
  const result = await checkPrerequisites(lessonId);
  
  if (!result.canProceed && result.missing.length > 0) {
    setPrereqData(result.missing);
    setShowPrereqCheck(true);
  } else {
    startLesson();
  }
}

{showPrereqCheck && prereqData && (
  <PrerequisiteCheck
    missingPrerequisites={prereqData}
    onProceedAnyway={() => {
      setShowPrereqCheck(false);
      startLesson();
    }}
    onCancel={() => setShowPrereqCheck(false)}
  />
)}
```

#### Testing Requirements
- [ ] Unit test: Prerequisite check logic
- [ ] Integration test: Modal displays for missing prerequisites
- [ ] User test: Do children follow recommendations?
- [ ] Analytics: Track bypass rate, correlation with lesson success

#### Risks & Mitigations
| Risk | Mitigation |
|------|-----------|
| Too restrictive | Soft gate only, always allow proceed |
| Incorrect prerequisites | Review with pedagogy expert |
| Adds friction | A/B test, measure impact on completion rates |

#### Dependencies
- Lesson metadata updates (prerequisites)

---

### E1: Read-Aloud Questions (Web Speech API)

**Pedagogical Impact:** ⭐⭐⭐⭐⭐ (Independence for emergent readers)  
**Development Effort:** 4 hours  
**Priority:** HIGH

#### Problem
Emergent readers depend on adults to read questions, limiting independent learning.

#### Solution
Add "🔊 Læs højt" button using Web Speech API (Danish voice).

#### Acceptance Criteria
- [ ] "🔊 Læs højt" button on all questions
- [ ] Uses Web Speech API with Danish voice (da-DK)
- [ ] Reads question text at moderate pace (rate: 0.9)
- [ ] Visual feedback during speech (pulsing speaker icon)
- [ ] Pause/stop functionality
- [ ] Works offline once loaded

#### Files to Modify
1. **`src/hooks/useSpeech.ts`** (new):
   - Custom hook wrapping Web Speech API

2. **`src/components/exercise/ReadAloudButton.tsx`** (new):
   - Reusable button component

3. **All exercise components**:
   - Add ReadAloudButton to question area

4. **`src/i18n/translations/da.ts`**:
   - Add `readAloud: "Læs højt"`
   - Add `reading: "Læser..."`

#### Implementation Steps

**Step 1: Speech Hook (1.5 hours)**
```typescript
// src/hooks/useSpeech.ts
'use client';

import { useState, useEffect, useCallback } from 'react';

export function useSpeech() {
  const [isSupported, setIsSupported] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);

  useEffect(() => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      setIsSupported(true);
      
      // Load voices
      const loadVoices = () => {
        const availableVoices = window.speechSynthesis.getVoices();
        setVoices(availableVoices);
      };

      loadVoices();
      window.speechSynthesis.onvoiceschanged = loadVoices;
    }
  }, []);

  const speak = useCallback((text: string, lang: string = 'da-DK') => {
    if (!isSupported) {
      console.warn('Speech synthesis not supported');
      return;
    }

    // Cancel any ongoing speech
    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = lang;
    utterance.rate = 0.9; // Slightly slower for comprehension
    utterance.pitch = 1.0;
    utterance.volume = 1.0;

    // Find Danish voice
    const danishVoice = voices.find(v => v.lang.startsWith('da'));
    if (danishVoice) {
      utterance.voice = danishVoice;
    }

    utterance.onstart = () => setIsSpeaking(true);
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);

    window.speechSynthesis.speak(utterance);
  }, [isSupported, voices]);

  const stop = useCallback(() => {
    if (isSupported) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
    }
  }, [isSupported]);

  return { speak, stop, isSpeaking, isSupported };
}
```

**Step 2: Read-Aloud Button (1.5 hours)**
```typescript
// src/components/exercise/ReadAloudButton.tsx
'use client';

import { motion } from 'framer-motion';
import { Volume2, VolumeX } from 'lucide-react';
import { useSpeech } from '@/hooks/useSpeech';

interface ReadAloudButtonProps {
  text: string;
  label?: string;
}

export function ReadAloudButton({ text, label = '🔊 Læs højt' }: ReadAloudButtonProps) {
  const { speak, stop, isSpeaking, isSupported } = useSpeech();

  if (!isSupported) {
    return null; // Don't show if not supported
  }

  const handleClick = () => {
    if (isSpeaking) {
      stop();
    } else {
      speak(text);
    }
  };

  return (
    <motion.button
      onClick={handleClick}
      className="flex items-center gap-2 px-4 py-3 bg-grade1Nordic-blue/10 hover:bg-grade1Nordic-blue/20 rounded-xl border border-grade1Nordic-blue/30 transition-colors"
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      aria-label={isSpeaking ? 'Stop oplæsning' : 'Læs højt'}
    >
      <motion.div
        animate={isSpeaking ? { scale: [1, 1.2, 1] } : { scale: 1 }}
        transition={isSpeaking ? { repeat: Infinity, duration: 0.8 } : {}}
      >
        {isSpeaking ? (
          <VolumeX className="w-5 h-5 text-grade1Nordic-blue" />
        ) : (
          <Volume2 className="w-5 h-5 text-grade1Nordic-blue" />
        )}
      </motion.div>
      <span className="text-sm font-medium text-grade1Nordic-blue">
        {isSpeaking ? 'Stop' : label}
      </span>
    </motion.button>
  );
}
```

**Step 3: Integration into Exercises (1 hour)**
```typescript
// Example: MultipleChoiceExercise.tsx
import { ReadAloudButton } from '@/components/exercise/ReadAloudButton';

export function MultipleChoiceExercise({ question, options }: Props) {
  return (
    <div className="exercise-container">
      {/* Question */}
      <div className="mb-8">
        <div className="flex items-start justify-between gap-4 mb-4">
          <h2 className="text-2xl font-medium text-grade1Nordic-charcoal">
            {question}
          </h2>
          <ReadAloudButton text={question} />
        </div>
      </div>

      {/* Options */}
      <div className="grid grid-cols-2 gap-4">
        {options.map(option => (
          <button key={option} className="option-button">
            {option}
          </button>
        ))}
      </div>
    </div>
  );
}
```

#### Testing Requirements
- [ ] Cross-browser test: Chrome, Safari, Firefox, Edge
- [ ] Language test: Verify Danish voice quality
- [ ] Accessibility test: Keyboard navigation, screen reader compatibility
- [ ] User test: Do children use read-aloud feature?

#### Risks & Mitigations
| Risk | Mitigation |
|------|-----------|
| Browser compatibility | Feature detection, graceful degradation |
| Voice quality varies | Provide fallback voices, test on target devices |
| Distracting in classrooms | Add global mute toggle for teachers |

#### Dependencies
None

---

### E2: Colorblind-Friendly Indicators

**Pedagogical Impact:** ⭐⭐⭐ (Accessibility)  
**Development Effort:** 3 hours  
**Priority:** MEDIUM

#### Problem
Current correct/incorrect feedback relies heavily on green/red colors. ~8% of boys are colorblind.

#### Solution
Add shape + symbol indicators alongside colors.

#### Acceptance Criteria
- [ ] Correct feedback: Green + ✓ checkmark + "Rigtigt!"
- [ ] Incorrect feedback: Coral + ↻ circular arrow + "Prøv igen!"
- [ ] Color contrast meets WCAG AAA where possible
- [ ] Patterns/textures as supplementary cues
- [ ] Test with colorblind simulators (Deuteranopia, Protanopia, Tritanopia)

#### Files to Modify
1. **`src/components/exercise/FeedbackOverlay.tsx`**:
   - Ensure symbols always accompany colors

2. **`src/components/exercise/AnswerOption.tsx`** (if exists):
   - Add border patterns for correct/incorrect states

3. **Design tokens** (`tailwind.config.ts`):
   - Review color palette for contrast

#### Implementation Steps

**Step 1: Enhanced Feedback Overlay (1 hour)**
```typescript
// src/components/exercise/FeedbackOverlay.tsx
// Current implementation already uses symbols (✓ and ↻)
// Ensure these are always visible and large

<div className="text-center">
  <div className={cn(
    'text-8xl mb-4', // Larger symbol
    isCorrect ? 'text-grade1Nordic-green' : 'text-grade1Nordic-coral'
  )}>
    {isCorrect ? '✓' : '↻'}
  </div>
  
  {/* Border pattern for extra distinction */}
  <div className={cn(
    'p-6 rounded-2xl',
    isCorrect 
      ? 'border-4 border-grade1Nordic-green border-dashed' 
      : 'border-4 border-grade1Nordic-coral border-dotted'
  )}>
    <p className="text-3xl font-medium text-grade1Nordic-charcoal">
      {message}
    </p>
  </div>
</div>
```

**Step 2: Answer Option States (1 hour)**
```typescript
// src/components/exercise/AnswerOption.tsx
function AnswerOption({ 
  text, 
  isSelected, 
  isCorrect, 
  isIncorrect, 
  onClick 
}: Props) {
  return (
    <button
      onClick={onClick}
      className={cn(
        'relative p-6 rounded-2xl font-medium text-lg transition-all',
        {
          // Default state
          'bg-grade1Nordic-birch border-2 border-grade1Nordic-mist': 
            !isSelected && !isCorrect && !isIncorrect,
          
          // Correct (green + checkmark + dashed border)
          'bg-grade1Nordic-green/20 border-4 border-grade1Nordic-green border-dashed': 
            isCorrect,
          
          // Incorrect (coral + X + dotted border)
          'bg-grade1Nordic-coral/20 border-4 border-grade1Nordic-coral border-dotted': 
            isIncorrect,
          
          // Selected but not yet validated
          'bg-grade1Nordic-blue/10 border-2 border-grade1Nordic-blue': 
            isSelected && !isCorrect && !isIncorrect,
        }
      )}
    >
      {/* Icon overlay */}
      {isCorrect && (
        <div className="absolute top-2 right-2 text-2xl">✓</div>
      )}
      {isIncorrect && (
        <div className="absolute top-2 right-2 text-2xl">✗</div>
      )}
      
      <span>{text}</span>
    </button>
  );
}
```

**Step 3: Colorblind Testing (1 hour)**
```bash
# Use browser extensions or online tools
# - Colorblindly (Chrome extension)
# - Coblis (Color Blindness Simulator)
# - Stark (Figma/browser plugin)

# Test color combinations:
# - Green (success): #4A7C59 + checkmark
# - Coral (error): #D37572 + X
# - Blue (selected): #6B9BC3 + highlight

# Ensure 4.5:1 contrast ratio minimum
```

#### Testing Requirements
- [ ] Automated contrast check (Pa11y, axe)
- [ ] Visual test with colorblind simulators (all 3 types)
- [ ] User test with colorblind children (if possible)
- [ ] Screen reader test: Symbols announced

#### Risks & Mitigations
| Risk | Mitigation |
|------|-----------|
| Overdesigned, cluttered | User test, simplify if needed |
| Accessibility regression | Automated tests in CI/CD |

#### Dependencies
None

---

## Phase 4: Future Enhancements (Beyond 2 months)

**Deferred to backlog – Not in initial scope**

These are valuable long-term improvements but lower priority than Phases 1-3.

### F1: Parent Dashboard (4 weeks)
- Parent view showing child's learning journey (not performance scores)
- Insights: "Your child is curious about patterns!" vs. points accumulated
- Gentle tips for support at home

### F2: Collaborative Challenges (3 weeks)
- Pair/small group exercises encouraging discussion
- "Explain your thinking to a friend" prompts
- Not competitive, focus on shared understanding

### F3: Real-World Math Contexts (4 weeks)
- Exercises framed in Nordic daily life (baking, nature walks, building)
- Photo/video integration showing math in the world
- Cultural relevance review

### F4: Teacher Dashboard (6 weeks)
- Classroom view for teachers
- Identify children needing scaffolding (not ranking)
- Lesson pacing recommendations

### F5: Adaptive Difficulty (6 weeks)
- Gentle adjustment based on understanding (not speed)
- Zone of proximal development targeting
- Never punitive (no "moving backwards")

---

## Implementation Roadmap

**Gantt-Style Timeline (6 weeks)**

```
Week 1: Quick Wins (All can run in parallel)
├─ Day 1-2: QW1 (Hvorfor button) + QW4 (Learning summary)
├─ Day 2:   QW2 (Remove retry button)
├─ Day 2:   QW3 (Slower star animation)
└─ Day 3:   QW5 (Pause feature)

Week 2-3: Motivation Redesign (Sequential due to dependencies)
├─ Day 4-6:   B1 (Mastery Stars - database + frontend)
├─ Day 7-8:   B2 (Learning Days - database + component updates)
└─ Day 9-11:  B3 (Curiosity Badges - achievement redesign)

Week 4-5: Scaffolding & Accessibility (Mostly parallel)
├─ Day 12-14: C1 (Visual hints - content creation bottleneck)
├─ Day 13-14: E1 (Read-aloud - can parallel with C1)
├─ Day 15:    E2 (Colorblind support - quick)
└─ Day 16-17: D1 (Prerequisites - database + logic)

Week 6: Testing & Refinement
├─ A/B test setup
├─ User testing sessions (5-10 children + parents)
├─ Analytics integration
├─ Bug fixes
└─ Documentation updates
```

**Parallel Work Opportunities:**

- **Week 1**: All 5 Quick Wins can be done simultaneously by different developers
- **Week 2-3**: B2 (Learning Days) and B3 (Badges) can overlap after B1 database migration
- **Week 4-5**: C1 (Visual hints), E1 (Read-aloud), and E2 (Colorblind) are independent

**Sequential Requirements:**

- B1 (Mastery Stars) must complete before B3 (Badges) if removing points from badges
- D1 (Prerequisites) needs lesson metadata updates to complete
- All Phase 1-3 items should complete before major Phase 4 work

---

## Risk Assessment

### Technical Risks

| Risk | Probability | Impact | Mitigation |
|------|------------|--------|-----------|
| **Database migration failure** (B1, B2) | Medium | High | - Test migration on staging<br>- Backup/rollback plan<br>- Phased rollout with feature flags |
| **Web Speech API compatibility** (E1) | Medium | Medium | - Feature detection<br>- Graceful degradation<br>- Test on target devices (iPads, Chromebooks) |
| **Performance degradation** (C1 visual hints, B1 skill tree) | Low | Medium | - Lazy loading<br>- Image optimization<br>- Lighthouse monitoring |
| **Content creation bottleneck** (C1, QW4) | High | Medium | - Create templates<br>- Prioritize 20 core exercises<br>- Train content creators early |
| **Backward compatibility break** | Low | High | - Feature flags for gradual rollout<br>- Maintain old UI for 4 weeks<br>- User notifications |

### Pedagogical Risks

| Risk | Probability | Impact | Mitigation |
|------|------------|--------|-----------|
| **Reduced engagement** (removing points/streaks) | Medium | High | - A/B test<br>- Monitor retention metrics<br>- Provide opt-in "challenge mode"<br>- User research before full rollout |
| **Misunderstood skill tree** (B1) | Medium | Medium | - User testing with 6-7 year olds<br>- Onboarding tutorial<br>- Parent guide |
| **Prerequisite gate frustration** (D1) | Low | Medium | - Soft gate only (no hard blocks)<br>- Track bypass rate<br>- Adjust recommendations based on data |
| **Visual hints too complex** (C1) | Medium | Low | - Iterate with target age group<br>- Simplify based on comprehension tests |
| **Read-aloud becomes crutch** (E1) | Low | Low | - Encourage independent reading<br>- Fade support in later grades<br>- Not a primary concern for Grade 1 |

### User Impact Risks

| Risk | Probability | Impact | Mitigation |
|------|------------|--------|-----------|
| **Existing users confused** | High | Medium | - Changelog notifications<br>- "What's new?" tour<br>- Gradual rollout with opt-in |
| **Parent complaints about changes** | Medium | Medium | - Parent communication<br>- Explain pedagogical rationale<br>- Feedback channels |
| **Teacher adoption resistance** | Medium | High | - Pilot with 3-5 teachers<br>- Gather testimonials<br>- Provide training resources |
| **Data loss during migration** | Low | High | - Comprehensive backups<br>- Test migrations on staging<br>- Rollback procedures |

---

## Success Metrics

**How to measure if improvements are working**

Deployment strategy: Suggest you use some form of A/B testing to compare some metrics.

### Quantitative Metrics

**Engagement (Track for 8 weeks post-launch)**

| Metric | Baseline | Target | How to Measure |
|--------|----------|--------|----------------|
| **Weekly Active Users** | Current | +0% (maintain) | Amplitude/Mixpanel |
| **Avg. Session Duration** | Current | +10-15% | Analytics |
| **Lessons Started** | Current | +5% | Database query |
| **Lessons Completed** | Current | +0-5% | Database query |
| **Explanation Clicks** (QW1) | 0 | 30%+ of completions | Custom event tracking |
| **Hint Usage** | Current | +20% | Event tracking |
| **Monthly Active Days** (B2) | N/A (new) | 10-15 days/month avg | `learning_days` table |
| **Skill Tree Views** (B1) | 0 | 50%+ of users | Page analytics |

**Learning Outcomes (Longer-term, 12+ weeks)**

| Metric | Baseline | Target | How to Measure |
|--------|----------|--------|----------------|
| **Median Mastery Time** | Current | -10% (learn more efficiently) | Time to 3 stars |
| **Prerequisites Followed** | 0 | 40%+ heed recommendation | D1 tracking |
| **Prerequisite Bypass Success** | N/A | <70% complete when bypassing | Correlation analysis |
| **Visual Hint Effectiveness** | N/A | 60%+ complete after visual hint | C1 tracking |

**Accessibility & Inclusion**

| Metric | Baseline | Target | How to Measure |
|--------|----------|--------|----------------|
| **Read-Aloud Usage** (E1) | 0 | 40%+ of Grade 1 users | Event tracking |
| **Independent Learning** | Manual | Survey parents: +30% report children learn alone | Post-launch survey |

### Qualitative Metrics

**Surveys (4 weeks post-launch)**

**Child Survey (Visual/emoji-based, 5 questions):**
1. "Do you like learning math?" 😃😐☹️
2. "Do the pictures help you?" 👍👎
3. "Is it easy to understand?" 👍👎
4. "Do you feel stressed?" (reverse) 😰😐😌
5. "Do you want to learn more?" 👍👎

**Parent Survey (10 questions):**
1. "My child seems less anxious about math" (1-5 Likert)
2. "My child learns more independently" (1-5)
3. "My child talks about 'what they can do' vs. points" (Yes/No/Unsure)
4. "The visual hints are helpful" (1-5)
5. "The skill tree makes sense to my child" (1-5)
6. "I appreciate the removal of daily streaks" (1-5)
7. "My child uses the 'Why?' button" (Often/Sometimes/Never)
8. "The feedback feels encouraging" (1-5)
9. "Would you recommend to other parents?" (NPS 0-10)
10. Open feedback

**Teacher Survey (8 questions, if applicable):**
1. "Students seem more engaged" (1-5)
2. "Students ask better questions" (1-5)
3. "Students help each other more" (1-5)
4. "The prerequisite system is helpful" (1-5)
5. "Visual hints reduce support requests" (1-5)
6. "I would recommend this update" (Yes/No)
7. "Biggest improvement:"
8. "Biggest concern:"

### Red Flags (Abort/Rollback Triggers)

**Week 1: Immediate Issues**
- [ ] Crash rate >2% (technical failure)
- [ ] Completion rate drops >20% (critical UX problem)
- [ ] Parent complaints >50 in first week (major backlash)

**Week 4: Engagement Issues**
- [ ] Weekly active users drop >15% (losing users)
- [ ] Avg. session duration drops >10% (less engaging)
- [ ] NPS drops below 6 (parents hate it)

**Week 8: Learning Outcomes**
- [ ] Mastery time increases >20% (worse learning)
- [ ] Completion rate remains <baseline (no improvement)

---

## Communication Plan

### Internal Team
- **Kickoff meeting**: Review full plan, assign ownership
- **Weekly standups**: Progress check, blockers
- **Week 3 review**: After Quick Wins + B1, assess momentum
- **Week 5 review**: Before Week 6 testing, final adjustments

### Stakeholders (Parents, Teachers, Children)
- **Week 0** (Before launch): "We're improving MathLessons!" teaser
- **Week 1**: "What's new?" in-app tour
- **Week 2**: Parent email: pedagogical rationale
- **Week 4**: Feedback survey sent
- **Week 8**: Results sharing: "Here's what we learned"

---

## Acceptance Checklist (Definition of Done)

### For Each Feature:
- [ ] Code reviewed by 2+ developers
- [ ] Unit tests written and passing (>80% coverage for new code)
- [ ] Integration tests passing
- [ ] Accessibility audit (keyboard nav, screen reader, color contrast)
- [ ] Danish translations complete and reviewed
- [ ] Documentation updated (README, inline comments)
- [ ] Analytics tracking implemented
- [ ] Deployed to staging and manually tested
- [ ] Product owner/designer approval
- [ ] Performance benchmarked (no regressions)

### For Each Phase:
- [ ] All features in phase meet acceptance criteria
- [ ] User testing completed with target age group
- [ ] Pedagogy expert review
- [ ] Stakeholder demo
- [ ] Staging deployment successful
- [ ] Production deployment plan approved
- [ ] Rollback procedure documented

---

## Conclusion

This implementation plan transforms MathLessons from a **points-driven gamification app** to a **Nordic learning environment** that truly supports children's intrinsic motivation, metacognition, and joy of discovery.

**Key Transformations:**

1. **From external rewards → Internal mastery**: Skill trees replace points
2. **From obligation → Autonomy**: Learning days replace streaks
3. **From generic praise → Strategic feedback**: Context-specific, process-focused
4. **From gatekeeping → Scaffolding**: Prerequisites guide without blocking
5. **From text-only → Multimodal**: Visual hints and read-aloud for all learners

**Expected Outcome:**

By the end of 6 weeks, MathLessons will score **9.0/10** on Nordic pedagogical alignment, with demonstrable improvements in:
- **Child agency**: "I can pause when I need to"
- **Metacognition**: "Hvorfor?" button usage
- **Inclusive design**: 30%+ more children learning independently
- **Sustainable engagement**: Monthly learning days without anxiety

**Total Investment**: 68.5 hours (~7 weeks at 20h/week capacity)

**Next Steps**: 
1. Review this plan with team and stakeholders
2. Create GitHub issues (see separate section below)
3. Assign ownership for Week 1 Quick Wins
4. Schedule user testing sessions for Week 6
5. Begin! 🚀

---

## Appendix: GitHub Issue Templates

### Quick Win Issue Template
```markdown
## [QW#] [Title]

**Phase:** Quick Wins (Week 1)
**Priority:** HIGH
**Effort:** [X] hours
**Pedagogical Impact:** ⭐⭐⭐⭐⭐

### Problem
[Brief description]

### Solution
[What we're building]

### Acceptance Criteria
- [ ] Criterion 1
- [ ] Criterion 2
- [ ] ...

### Files to Modify
- `path/to/file1.tsx`
- `path/to/file2.ts`

### Testing Requirements
- [ ] Unit tests
- [ ] Integration tests
- [ ] Accessibility tests

### Dependencies
- None / Depends on #[issue number]

### Reference
See NORDIC_PEDAGOGY_IMPLEMENTATION_PLAN.md for full specification
```

---

**Document Version:** 1.0  
**Created:** February 25, 2026  
**Author:** Planning Subagent  
**Status:** Ready for Review & Implementation

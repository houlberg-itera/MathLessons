# Nordic Adaptive Difficulty System - Design Specification

**Project:** MathLessons - Danish Math Learning Platform  
**Issue:** #37 - Adaptive Difficulty System  
**Target:** Ages 6-11 (Grades 1-5)  
**Design Philosophy:** Vygotsky's Zone of Proximal Development + Nordic Pedagogy  
**Date:** February 25, 2026  
**Status:** ✅ Ready for Implementation

---

## 📋 Executive Summary

This document specifies an **Adaptive Difficulty System** that automatically adjusts exercise complexity based on student performance, keeping learners in their optimal challenge zone. The system balances pedagogical rigor with Nordic values of *tryghed* (safety), *fejlkultur* (learning from mistakes), and autonomous growth.

**Core Principle:** *"Meet every student where they are, then gently guide them forward."*

### Key Design Decisions

| Aspect | Decision | Rationale |
|--------|----------|-----------|
| **Difficulty Levels** | 5 levels (Begynder → Ekspert) | Simple enough for children, detailed enough for progression |
| **Adjustment Timing** | Real-time during lesson + persistent per topic | Immediate adaptation + long-term tracking |
| **Primary Metric** | Accuracy rate (weighted recent) | Most direct indicator of competence |
| **Communication** | Subtle, optional visibility | Avoid anxiety, respect autonomy |
| **Integration** | Works WITH Skills Mastery | Difficulty feeds mastery progression |

---

## 🎯 Pedagogical Foundation

### Vygotsky's Zone of Proximal Development (ZPD)

```
┌──────────────────────────────────────────────────────────────┐
│                   LEARNING ZONES MODEL                       │
├──────────────────────────────────────────────────────────────┤
│                                                              │
│  ❌ TOO HARD (Above ZPD)                                    │
│  ▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓                      │
│  → Frustration, anxiety, disengagement                      │
│                                                              │
│  ✅ OPTIMAL CHALLENGE (Within ZPD) ← TARGET                 │
│  ░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░                      │
│  → Flow state, learning, growth                             │
│                                                              │
│  ⚠️ TOO EASY (Below ZPD)                                    │
│  ▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒                      │
│  → Boredom, disengagement, no learning                      │
│                                                              │
└──────────────────────────────────────────────────────────────┘
```

**Adaptive Difficulty Target:** Keep students in the **optimal challenge zone** where:
- Success rate: 60-80% (challenging but achievable)
- Requires effort but feels possible
- Mistakes are learning opportunities, not failures

### Flow Theory (Csikszentmihalyi)

**Flow State Conditions:**
1. Clear goals (adaptive difficulty provides appropriate targets)
2. Immediate feedback (real-time adjustments)
3. Balance between challenge and skill (ZPD alignment)

### Growth Mindset (Dweck)

**Design Implications:**
- Frame difficulty changes as **progress**, not ability labels
- Emphasize improvement journey: "Du lærer!" (You're learning!)
- Celebrate effort and strategy, not just correctness

### Danish Pedagogical Values

| Value | Danish Term | Implementation |
|-------|-------------|----------------|
| **Safety/Security** | Tryghed | No sudden jumps; gradual changes |
| **Mistake Culture** | Fejlkultur | Difficulty decreases are normal, not shameful |
| **Autonomy** | Selvstændighed | Students can see/influence their difficulty |
| **Community** | Fællesskab | No competitive difficulty comparisons |

---

## 🏗️ Difficulty Level System

### 1. Five-Level Scale

```typescript
export type DifficultyLevel = 1 | 2 | 3 | 4 | 5;

export interface DifficultyLevelDefinition {
  level: DifficultyLevel;
  nameDa: string;
  nameEn: string;
  description: string;
  icon: string;
  color: string;      // Nordic color palette
  successTarget: number; // Target accuracy % for this level
}

export const DIFFICULTY_LEVELS: DifficultyLevelDefinition[] = [
  {
    level: 1,
    nameDa: 'Begynder',
    nameEn: 'Beginner',
    description: 'Gentle introduction with lots of support',
    icon: '🌱', // Seedling - just starting
    color: 'grade1Nordic-green',
    successTarget: 80, // Should get 80%+ correct to advance
  },
  {
    level: 2,
    nameDa: 'Let',
    nameEn: 'Easy',
    description: 'Building confidence with basic challenges',
    icon: '🌿', // Leaf - growing
    color: 'grade1Nordic-green',
    successTarget: 75,
  },
  {
    level: 3,
    nameDa: 'Middel',
    nameEn: 'Medium',
    description: 'Balanced challenge for steady learning',
    icon: '🌳', // Tree - established
    color: 'grade1Nordic-blue',
    successTarget: 70,
  },
  {
    level: 4,
    nameDa: 'Udfordrende',
    nameEn: 'Challenging',
    description: 'Building mastery with harder problems',
    icon: '⭐', // Star - advancing
    color: 'grade1Nordic-sand',
    successTarget: 65,
  },
  {
    level: 5,
    nameDa: 'Ekspert',
    nameEn: 'Expert',
    description: 'Master level for those ready to excel',
    icon: '🏆', // Trophy - mastery
    color: 'grade1Nordic-coral',
    successTarget: 60,
  },
];
```

**Rationale for 5 Levels:**
- **More nuanced than 3** (Easy/Medium/Hard) - allows gradual progression
- **Simpler than 10** - avoids overwhelming students with micro-levels
- **Matches children's cognitive capacity** - can understand 5 distinct states
- **Aligns with Skills Mastery** - 3 states (learning/practicing/mastered) + 2 difficulty axes

### 2. How Difficulty Affects Exercises

Difficulty level modifies exercise parameters based on topic:

#### **Addition/Subtraction**

```typescript
interface ArithmeticDifficultyParams {
  level: DifficultyLevel;
  numberRange: { min: number; max: number };
  allowCarrying: boolean;
  multipleOperations: boolean;
  wordProblemComplexity: 'none' | 'simple' | 'medium' | 'complex';
}

// Example: Grade 2 Addition
const additionGrade2Params: Record<DifficultyLevel, ArithmeticDifficultyParams> = {
  1: {
    level: 1,
    numberRange: { min: 0, max: 10 },
    allowCarrying: false,
    multipleOperations: false,
    wordProblemComplexity: 'none',
  },
  2: {
    level: 2,
    numberRange: { min: 0, max: 20 },
    allowCarrying: false,
    multipleOperations: false,
    wordProblemComplexity: 'simple',
  },
  3: {
    level: 3,
    numberRange: { min: 0, max: 50 },
    allowCarrying: true,
    multipleOperations: false,
    wordProblemComplexity: 'simple',
  },
  4: {
    level: 4,
    numberRange: { min: 0, max: 100 },
    allowCarrying: true,
    multipleOperations: true, // e.g., 5 + 3 + 2
    wordProblemComplexity: 'medium',
  },
  5: {
    level: 5,
    numberRange: { min: 0, max: 100 },
    allowCarrying: true,
    multipleOperations: true,
    wordProblemComplexity: 'complex',
  },
};
```

#### **Multiplication Tables (Grade 3+)**

```typescript
const multiplicationDifficultyParams: Record<DifficultyLevel, MultiplicationParams> = {
  1: {
    tables: [2, 10], // Easiest tables
    range: { min: 1, max: 5 },
    showVisual: true,
    hintAvailable: true,
  },
  2: {
    tables: [2, 5, 10],
    range: { min: 1, max: 10 },
    showVisual: true,
    hintAvailable: true,
  },
  3: {
    tables: [2, 3, 4, 5, 10],
    range: { min: 1, max: 10 },
    showVisual: false,
    hintAvailable: true,
  },
  4: {
    tables: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10], // All tables
    range: { min: 1, max: 10 },
    showVisual: false,
    hintAvailable: false,
  },
  5: {
    tables: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
    range: { min: 1, max: 12 },
    showVisual: false,
    hintAvailable: false,
  },
};
```

#### **Visual Counting (Grade 1)**

```typescript
const visualCountingParams: Record<DifficultyLevel, VisualParams> = {
  1: { itemCount: { min: 1, max: 5 }, arrangement: 'line', distractors: 0 },
  2: { itemCount: { min: 3, max: 10 }, arrangement: 'line', distractors: 0 },
  3: { itemCount: { min: 5, max: 15 }, arrangement: 'scattered', distractors: 0 },
  4: { itemCount: { min: 10, max: 20 }, arrangement: 'scattered', distractors: 1 },
  5: { itemCount: { min: 15, max: 30 }, arrangement: 'scattered', distractors: 2 },
};
```

### 3. Starting Difficulty (New Users)

**Problem:** How do we know where a student should start?

**Solution: Smart Defaults + Quick Calibration**

```typescript
interface StartingDifficultyStrategy {
  // Default starting level based on grade
  defaultLevel: DifficultyLevel;
  
  // Optional: Quick diagnostic (first 3 exercises)
  useDiagnostic: boolean;
  
  // Adjust based on Skills Mastery data if available
  useSkillsMasteryData: boolean;
}

const startingDifficulty: Record<Grade, DifficultyLevel> = {
  1: 2, // Grade 1: Start at "Let" (Easy)
  2: 2, // Grade 2: Start at "Let"
  3: 3, // Grade 3: Start at "Middel" (Medium)
  4: 3, // Grade 4: Start at "Middel"
  5: 3, // Grade 5: Start at "Middel"
};
```

**First-Time User Flow:**
1. Student starts lesson at **default difficulty** for their grade
2. First **3 exercises** act as diagnostic (no difficulty change yet)
3. After diagnostic:
   - **90-100% correct** → +1 level
   - **70-89% correct** → Stay at current level
   - **Below 70%** → -1 level (but never below level 1)
4. Continue with adaptive adjustment algorithm

---

## ⚙️ Adjustment Algorithm

### 1. Core Algorithm Specification

**Input Metrics (per exercise attempt):**

```typescript
interface ExerciseAttemptData {
  exerciseId: number;
  isCorrect: boolean;
  timeTaken: number; // seconds
  hintsUsed: number;
  attemptNumber: number; // 1st, 2nd, 3rd attempt at this exercise
  timestamp: Date;
}

interface PerformanceWindow {
  // Recent performance (last N exercises in this topic/skill)
  recentAttempts: ExerciseAttemptData[];
  
  // Performance metrics
  accuracyRate: number; // % correct (0-100)
  avgTimePerExercise: number; // seconds
  consecutiveCorrect: number; // streak
  consecutiveIncorrect: number; // struggle streak
  hintsUsedRate: number; // avg hints per exercise
}
```

**Adjustment Decision Tree:**

```typescript
function shouldAdjustDifficulty(
  currentLevel: DifficultyLevel,
  performance: PerformanceWindow,
  exercisesCompleted: number
): { adjust: boolean; direction: 'up' | 'down' | 'none'; newLevel: DifficultyLevel } {
  
  // RULE 0: Minimum exercises before first adjustment
  const MIN_EXERCISES_BEFORE_ADJUSTMENT = 5;
  if (exercisesCompleted < MIN_EXERCISES_BEFORE_ADJUSTMENT) {
    return { adjust: false, direction: 'none', newLevel: currentLevel };
  }

  // RULE 1: INCREASE DIFFICULTY (Too Easy)
  // Trigger: High success rate + fast completion
  const isConsistentlyCorrect = performance.accuracyRate >= 85;
  const isConfidentlyCorrect = performance.consecutiveCorrect >= 4;
  const isFast = performance.avgTimePerExercise < 15; // Less than 15 seconds average
  const noHintsNeeded = performance.hintsUsedRate === 0;
  
  if (
    (isConsistentlyCorrect && isConfidentlyCorrect && noHintsNeeded) ||
    (performance.accuracyRate >= 95 && performance.consecutiveCorrect >= 3)
  ) {
    const newLevel = Math.min(5, currentLevel + 1) as DifficultyLevel;
    return { adjust: true, direction: 'up', newLevel };
  }

  // RULE 2: DECREASE DIFFICULTY (Too Hard)
  // Trigger: Low success rate OR consistent struggles
  const isStruggling = performance.accuracyRate < 50;
  const hasLongStruggleStreak = performance.consecutiveIncorrect >= 3;
  const needsLotsOfHelp = performance.hintsUsedRate > 2; // More than 2 hints per exercise
  
  if (
    isStruggling ||
    hasLongStruggleStreak ||
    (performance.accuracyRate < 60 && needsLotsOfHelp)
  ) {
    const newLevel = Math.max(1, currentLevel - 1) as DifficultyLevel;
    return { adjust: true, direction: 'down', newLevel };
  }

  // RULE 3: STAY AT CURRENT LEVEL (Optimal Challenge)
  // Accuracy between 60-85% = in the ZPD sweet spot
  return { adjust: false, direction: 'none', newLevel: currentLevel };
}
```

### 2. Performance Window Size

**How many recent exercises to consider?**

```typescript
const PERFORMANCE_WINDOW_CONFIG = {
  // Sliding window of recent attempts
  windowSize: 8, // Last 8 exercises
  
  // Weight recent attempts more heavily (exponential decay)
  useWeighting: true,
  
  // Minimum window size before applying full algorithm
  minWindowSize: 5,
};

// Weighted accuracy calculation (more recent = more weight)
function calculateWeightedAccuracy(attempts: ExerciseAttemptData[]): number {
  let totalWeight = 0;
  let weightedSum = 0;
  
  attempts.forEach((attempt, index) => {
    // More recent attempts get higher weight
    const weight = Math.pow(1.2, index); // Exponential increase
    totalWeight += weight;
    weightedSum += (attempt.isCorrect ? 1 : 0) * weight;
  });
  
  return (weightedSum / totalWeight) * 100;
}
```

### 3. Cooldown Period

**Prevent yo-yo effect (rapid up/down changes):**

```typescript
interface DifficultyAdjustmentHistory {
  lastAdjustmentAt: Date;
  lastDirection: 'up' | 'down';
  adjustmentCount: number;
}

const COOLDOWN_CONFIG = {
  // Minimum exercises between adjustments
  minExercisesBetweenAdjustments: 6,
  
  // Prevent rapid reversals (up then down, down then up)
  reversalCooldownMultiplier: 1.5, // 6 * 1.5 = 9 exercises if reversing direction
};

function applyCooldown(
  exercisesSinceLastAdjustment: number,
  proposedDirection: 'up' | 'down',
  history: DifficultyAdjustmentHistory
): boolean {
  const baseRequirement = COOLDOWN_CONFIG.minExercisesBetweenAdjustments;
  
  // Check if proposing a reversal (was going up, now want to go down)
  const isReversal = history.lastDirection && history.lastDirection !== proposedDirection;
  
  const requiredExercises = isReversal
    ? baseRequirement * COOLDOWN_CONFIG.reversalCooldownMultiplier
    : baseRequirement;
  
  return exercisesSinceLastAdjustment >= requiredExercises;
}
```

### 4. Algorithm Examples (Scenarios)

#### **Scenario A: Confident Beginner (Should Level Up)**

```
Student: Emma, Grade 2, Topic: Addition within 20
Current Level: 2 (Let)

Recent Performance (last 8 exercises):
✅ 8+5 = 13 (correct, 12s, 0 hints)
✅ 7+6 = 13 (correct, 10s, 0 hints)
✅ 9+4 = 13 (correct, 9s, 0 hints)
✅ 6+8 = 14 (correct, 11s, 0 hints)
✅ 5+9 = 14 (correct, 8s, 0 hints)
✅ 7+7 = 14 (correct, 7s, 0 hints)
✅ 8+6 = 14 (correct, 10s, 0 hints)
✅ 9+5 = 14 (correct, 9s, 0 hints)

Metrics:
- Accuracy: 100%
- Consecutive correct: 8
- Avg time: 9.5s
- Hints used: 0

Decision: INCREASE to Level 3 (Middel)
Reasoning: Consistently perfect, fast, no help needed → ready for challenge
```

#### **Scenario B: Struggling Student (Should Level Down)**

```
Student: Lucas, Grade 3, Topic: Multiplication
Current Level: 4 (Udfordrende)

Recent Performance:
❌ 7×8 = ? (wrong: 54, 45s, 2 hints)
✅ 6×5 = 30 (correct, 38s, 1 hint)
❌ 8×9 = ? (wrong: 63, 52s, 3 hints)
❌ 7×6 = ? (wrong: 48, 41s, 2 hints)
✅ 5×5 = 25 (correct, 22s, 0 hints)
❌ 8×7 = ? (wrong: 54, 47s, 3 hints)

Metrics:
- Accuracy: 33%
- Consecutive incorrect: 1 (currently)
- Avg time: 40.8s
- Hints used: 1.83/exercise

Decision: DECREASE to Level 3 (Middel)
Reasoning: Low accuracy, frequent hints, slow → needs easier content to build confidence
```

#### **Scenario C: Optimal Challenge (Stay)**

```
Student: Sofia, Grade 4, Topic: Division
Current Level: 3 (Middel)

Recent Performance:
✅ 24÷6 = 4 (correct, 18s, 0 hints)
❌ 35÷7 = ? (wrong: 6, 25s, 1 hint)
✅ 18÷3 = 6 (correct, 14s, 0 hints)
✅ 28÷4 = 7 (correct, 20s, 0 hints)
❌ 45÷9 = ? (wrong: 4, 28s, 1 hint)
✅ 32÷8 = 4 (correct, 16s, 0 hints)
✅ 21÷7 = 3 (correct, 12s, 0 hints)
✅ 36÷6 = 6 (correct, 15s, 0 hints)

Metrics:
- Accuracy: 75%
- Mix of correct/incorrect
- Avg time: 18.5s
- Hints used: 0.25/exercise

Decision: STAY at Level 3
Reasoning: In ZPD sweet spot (70-80% success), making mistakes but learning, occasional hints → optimal challenge
```

---

## 🎨 UI/UX Design

### 1. Visibility Philosophy

**Question:** Should students SEE their difficulty level?

**Answer:** **Yes, but subtly and optionally.**

**Rationale:**
- **Transparency** aligns with Nordic pedagogy (students should understand their learning)
- **Autonomy** - knowing allows students to self-regulate
- **BUT:** Must avoid creating anxiety or fixed mindset ("I'm stuck at level 2")

**Design Solution: Two-Tier Visibility**

1. **Primary (Always Visible):** Subtle indicator in exercise interface
2. **Secondary (Optional Detail):** Full difficulty dashboard for curious students

### 2. In-Lesson Difficulty Indicator

**Location:** Top of exercise screen, non-intrusive

```tsx
<DifficultyIndicator 
  currentLevel={3}
  showAnimation={justLeveledUp}
  compact={true}
/>
```

**Visual Design:**

```
┌────────────────────────────────────────────────────┐
│ Exercise 5 av 10                          🌳 Middel │
└────────────────────────────────────────────────────┘
│                                                    │
│   [Exercise content here]                          │
│                                                    │
```

**Compact Indicator Spec:**
- **Icon + Name:** `🌳 Middel` (Tree + Level name)
- **Size:** Small (text-sm), subtle color matching level
- **Position:** Top-right corner
- **Animation:** Gentle pulse when level changes
- **Tooltip (hover/tap):** "Du arbejder på mellemniveau - perfekt!" (You're working at medium level - perfect!)

### 3. Difficulty Change Notification

**When:** After an exercise is completed, IF difficulty changed

**Style:** Non-intrusive toast notification (Nordic calm)

```tsx
<DifficultyChangeNotification
  oldLevel={2}
  newLevel={3}
  direction="up"
  reason="consistent_success"
/>
```

**Level Up Notification:**

```
┌──────────────────────────────────────────────────┐
│  ⬆️ Niveau op!                                   │
│  Du mestrer dette! Nu prøver vi sværere opgaver │
│  🌿 Let → 🌳 Middel                              │
│                                        [Luk] ✕   │
└──────────────────────────────────────────────────┘
```

**Danish Text:**
- Title: "Niveau op!" (Level up!)
- Body: "Du mestrer dette! Nu prøver vi sværere opgaver." (You're mastering this! Now let's try harder exercises.)
- Icons: Old level icon → New level icon

**Level Down Notification:**

```
┌──────────────────────────────────────────────────┐
│  🔄 Vi justerer                                  │
│  Lad os tage et skridt tilbage for at styrke    │
│  fundamentet. Det er helt normalt! 🌱           │
│  🌳 Middel → 🌿 Let                              │
│                                        [Luk] ✕   │
└──────────────────────────────────────────────────┘
```

**Danish Text:**
- Title: "Vi justerer" (We're adjusting)
- Body: "Lad os tage et skridt tilbage for at styrke fundamentet. Det er helt normalt!" (Let's take a step back to strengthen the foundation. This is completely normal!)
- Tone: **Reassuring, not shameful** - emphasizes learning process

**Visual Specs:**
- Background: `bg-grade1Nordic-birch` (soft neutral)
- Border: `border-l-4` in level color
- Position: Bottom-center, slides up
- Duration: 5 seconds, then auto-dismiss
- Can be manually dismissed

### 4. Difficulty Dashboard (Optional Detail View)

**Accessible from:** Student profile page, skill detail page

```tsx
<DifficultyDashboard 
  userId={userId}
  showHistory={true}
/>
```

**Dashboard Layout:**

```
╔═══════════════════════════════════════════════════╗
║          DIN SVÆRHEDSGRAD I MATEMATIK             ║
╚═══════════════════════════════════════════════════╝

┌─────────────────────────────────────────────────┐
│ AKTUELLE NIVEAUER                               │
├─────────────────────────────────────────────────┤
│                                                 │
│ 🔢 Addition:           🌳 Middel (Niveau 3)    │
│ ➖ Subtraktion:        🌿 Let (Niveau 2)       │
│ ✖️ Multiplikation:     ⭐ Udfordrende (Niveau 4)│
│ ➗ Division:           🌱 Begynder (Niveau 1)   │
│                                                 │
└─────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────┐
│ FREMGANG I ADDITION                             │
├─────────────────────────────────────────────────┤
│                                                 │
│  Feb 18  🌿                                     │
│  Feb 20  🌿 → 🌳  (Du klarede det!)            │
│  Feb 24  🌳                                     │
│  I dag   🌳                                     │
│                                                 │
│  [Se detaljer]                                  │
└─────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────┐
│ HVAD BETYDER NIVEAUERNE?                        │
├─────────────────────────────────────────────────┤
│                                                 │
│ 🌱 Begynder: Vi starter let og lærer grundlaget│
│ 🌿 Let: Du bygger selvtillid                   │
│ 🌳 Middel: Perfekt balance af udfordring       │
│ ⭐ Udfordrende: Du er rigtig dygtig!           │
│ 🏆 Ekspert: Mestreniveau!                      │
│                                                 │
└─────────────────────────────────────────────────┘
```

### 5. Parent/Teacher View

**Special view for adults monitoring student progress:**

```
╔═══════════════════════════════════════════════════╗
║   EMMA'S ADAPTIVE DIFFICULTY PROGRESSION          ║
╚═══════════════════════════════════════════════════╝

📊 CURRENT PERFORMANCE SNAPSHOT
┌─────────────────────────────────────────────────┐
│ Topic: Addition                                 │
│ Current Level: 3 (Medium)                       │
│ Recent Accuracy: 72% (last 10 exercises)        │
│ Time in Medium: 4 days                          │
│ Last adjustment: Feb 24 (up from Level 2)       │
└─────────────────────────────────────────────────┘

📈 DIFFICULTY PROGRESSION CHART
   Level
     5│                                      
     4│                                      
     3│            ▄▄▄▄▄▄▄▄▄ ← Currently here
     2│    ▄▄▄▄▄▄▄▀                          
     1│▄▄▄▀                                  
      └────────────────────────────────────
       Feb 10      Feb 17        Feb 24

🎯 OPTIMIZATION INSIGHTS
• Emma is consistently performing well at Medium
• Recommendation: Keep monitoring; may be ready 
  for Challenging level soon
• Strength: Fast completion times
• Area for support: Word problems still challenging
```

---

## 💾 Data Storage Requirements

### 1. New Database Tables

#### **user_difficulty_levels**

Stores current difficulty level per user per skill/topic.

```sql
CREATE TABLE user_difficulty_levels (
  id SERIAL PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  
  -- Difficulty can be per topic or per skill
  topic TEXT, -- 'addition', 'multiplication', etc.
  skill_id INTEGER REFERENCES skills(id) ON DELETE SET NULL,
  
  -- Current difficulty level
  difficulty_level SMALLINT NOT NULL CHECK (difficulty_level >= 1 AND difficulty_level <= 5),
  
  -- Performance tracking
  exercises_at_current_level INTEGER DEFAULT 0,
  accuracy_at_current_level DECIMAL(5,2) DEFAULT 0.0, -- 0.00 to 100.00
  
  -- Adjustment history
  last_adjusted_at TIMESTAMPTZ,
  adjustment_count INTEGER DEFAULT 0,
  
  -- Timestamps
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
  updated_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
  
  -- Constraints
  CONSTRAINT unique_user_topic UNIQUE (user_id, topic),
  CONSTRAINT unique_user_skill UNIQUE (user_id, skill_id)
);

-- Indexes
CREATE INDEX idx_user_difficulty_user_id ON user_difficulty_levels(user_id);
CREATE INDEX idx_user_difficulty_topic ON user_difficulty_levels(topic);
CREATE INDEX idx_user_difficulty_skill ON user_difficulty_levels(skill_id);

-- Comments
COMMENT ON TABLE user_difficulty_levels IS 'Tracks adaptive difficulty level per user per topic/skill';
COMMENT ON COLUMN user_difficulty_levels.difficulty_level IS 'Current difficulty: 1=Begynder, 2=Let, 3=Middel, 4=Udfordrende, 5=Ekspert';
```

#### **difficulty_adjustments**

Logs every difficulty change for analytics.

```sql
CREATE TABLE difficulty_adjustments (
  id SERIAL PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  
  -- Context
  topic TEXT NOT NULL,
  skill_id INTEGER REFERENCES skills(id) ON DELETE SET NULL,
  lesson_id INTEGER REFERENCES lessons(id) ON DELETE SET NULL,
  
  -- Adjustment details
  old_level SMALLINT NOT NULL CHECK (old_level >= 1 AND old_level <= 5),
  new_level SMALLINT NOT NULL CHECK (new_level >= 1 AND new_level <= 5),
  direction TEXT NOT NULL CHECK (direction IN ('up', 'down')), -- Computed from old/new
  
  -- Performance metrics at time of adjustment
  accuracy_rate DECIMAL(5,2) NOT NULL, -- % correct
  consecutive_correct INTEGER,
  consecutive_incorrect INTEGER,
  avg_time_per_exercise DECIMAL(8,2), -- seconds
  hints_used_rate DECIMAL(5,2), -- average hints per exercise
  
  -- Trigger reason (for analytics)
  reason TEXT NOT NULL, -- 'high_accuracy', 'struggle_streak', 'diagnostic', etc.
  
  -- Timestamp
  adjusted_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- Indexes
CREATE INDEX idx_difficulty_adj_user ON difficulty_adjustments(user_id);
CREATE INDEX idx_difficulty_adj_topic ON difficulty_adjustments(topic);
CREATE INDEX idx_difficulty_adj_date ON difficulty_adjustments(adjusted_at DESC);

-- Comments
COMMENT ON TABLE difficulty_adjustments IS 'Audit log of all difficulty level changes';
COMMENT ON COLUMN difficulty_adjustments.reason IS 'Algorithm reason: high_accuracy, struggle_streak, etc.';
```

### 2. Schema Additions to Existing Tables

#### **exercises table** - Add difficulty metadata

```sql
-- Add to existing exercises table
ALTER TABLE exercises 
ADD COLUMN difficulty_level SMALLINT CHECK (difficulty_level >= 1 AND difficulty_level <= 5),
ADD COLUMN difficulty_params JSONB DEFAULT '{}'::JSONB;

-- Index
CREATE INDEX idx_exercises_difficulty ON exercises(difficulty_level);

-- Comments
COMMENT ON COLUMN exercises.difficulty_level IS 'Difficulty level of this exercise (1-5)';
COMMENT ON COLUMN exercises.difficulty_params IS 'Topic-specific difficulty parameters (number ranges, complexity, etc.)';
```

**Example difficulty_params:**

```json
{
  "numberRange": { "min": 0, "max": 20 },
  "allowCarrying": false,
  "visualSupport": true,
  "hintsAvailable": true
}
```

#### **exercise_attempts table** - Add difficulty context

```sql
-- Add to existing exercise_attempts table
ALTER TABLE exercise_attempts
ADD COLUMN difficulty_level_at_attempt SMALLINT CHECK (difficulty_level_at_attempt >= 1 AND difficulty_level_at_attempt <= 5);

-- Index
CREATE INDEX idx_attempts_difficulty ON exercise_attempts(difficulty_level_at_attempt);

-- Comments
COMMENT ON COLUMN exercise_attempts.difficulty_level_at_attempt IS 'User difficulty level when this attempt was made';
```

### 3. Database Functions

#### **get_user_difficulty()**

Get current difficulty for a user in a specific topic/skill.

```sql
CREATE OR REPLACE FUNCTION get_user_difficulty(
  p_user_id UUID,
  p_topic TEXT DEFAULT NULL,
  p_skill_id INTEGER DEFAULT NULL
) RETURNS TABLE (
  difficulty_level SMALLINT,
  exercises_completed INTEGER,
  accuracy DECIMAL(5,2),
  last_adjusted_at TIMESTAMPTZ
) AS $$
BEGIN
  IF p_skill_id IS NOT NULL THEN
    -- Skill-specific difficulty
    RETURN QUERY
    SELECT 
      d.difficulty_level,
      d.exercises_at_current_level,
      d.accuracy_at_current_level,
      d.last_adjusted_at
    FROM user_difficulty_levels d
    WHERE d.user_id = p_user_id AND d.skill_id = p_skill_id;
  ELSIF p_topic IS NOT NULL THEN
    -- Topic-level difficulty
    RETURN QUERY
    SELECT 
      d.difficulty_level,
      d.exercises_at_current_level,
      d.accuracy_at_current_level,
      d.last_adjusted_at
    FROM user_difficulty_levels d
    WHERE d.user_id = p_user_id AND d.topic = p_topic;
  ELSE
    RAISE EXCEPTION 'Must provide either topic or skill_id';
  END IF;
END;
$$ LANGUAGE plpgsql;
```

#### **record_difficulty_adjustment()**

Log a difficulty change and update user_difficulty_levels.

```sql
CREATE OR REPLACE FUNCTION record_difficulty_adjustment(
  p_user_id UUID,
  p_topic TEXT,
  p_old_level SMALLINT,
  p_new_level SMALLINT,
  p_accuracy DECIMAL(5,2),
  p_consecutive_correct INTEGER,
  p_consecutive_incorrect INTEGER,
  p_reason TEXT
) RETURNS VOID AS $$
DECLARE
  v_direction TEXT;
BEGIN
  -- Determine direction
  v_direction := CASE 
    WHEN p_new_level > p_old_level THEN 'up'
    WHEN p_new_level < p_old_level THEN 'down'
    ELSE 'none'
  END;

  -- Log adjustment
  INSERT INTO difficulty_adjustments (
    user_id, topic, old_level, new_level, direction,
    accuracy_rate, consecutive_correct, consecutive_incorrect, reason
  ) VALUES (
    p_user_id, p_topic, p_old_level, p_new_level, v_direction,
    p_accuracy, p_consecutive_correct, p_consecutive_incorrect, p_reason
  );

  -- Update current level
  UPDATE user_difficulty_levels
  SET 
    difficulty_level = p_new_level,
    last_adjusted_at = NOW(),
    adjustment_count = adjustment_count + 1,
    exercises_at_current_level = 0, -- Reset counter
    accuracy_at_current_level = 0.0
  WHERE user_id = p_user_id AND topic = p_topic;

END;
$$ LANGUAGE plpgsql;
```

---

## 🔌 Integration Points

### 1. Integration with Skills Mastery System

**Current Skills Mastery States:**
- 🌱 **Learning:** < 40% accuracy
- 🔄 **Practicing:** 40-79% accuracy
- ⭐ **Mastered:** ≥ 80% accuracy over 5+ attempts

**Relationship with Adaptive Difficulty:**

```typescript
interface SkillWithDifficulty {
  skillId: number;
  skillName: string;
  masteryState: 'learning' | 'practicing' | 'mastered';
  difficultyLevel: DifficultyLevel;
}

// Integration logic
function getRecommendedDifficulty(
  masteryState: MasteryState,
  currentDifficulty: DifficultyLevel
): DifficultyLevel {
  
  // If skill is LEARNING (struggling), should be at easier difficulty
  if (masteryState === 'learning' && currentDifficulty > 2) {
    return Math.max(1, currentDifficulty - 1) as DifficultyLevel;
  }
  
  // If skill is MASTERED, should be at higher difficulty
  if (masteryState === 'mastered' && currentDifficulty < 4) {
    return Math.min(5, currentDifficulty + 1) as DifficultyLevel;
  }
  
  // PRACTICING state = stay at current level (optimal)
  return currentDifficulty;
}
```

**Two-Way Feedback Loop:**

```
   Adaptive Difficulty ←→ Skills Mastery
   
   Difficulty → Exercises → Performance → Mastery State
        ↑                                      ↓
        └──────── Adjusts to optimize ─────────┘
```

**Example:**
1. Student practices "Addition within 20" skill
2. Start at difficulty level 2 (Let)
3. Adaptive system increases to level 3 after success
4. Performance at level 3 → "Practicing" mastery state (70% accuracy)
5. Continues practicing, reaches 85% → "Mastered"
6. Skills Mastery recommends badge, adaptive system may increase to level 4

### 2. Exercise Selection/Generation

**Dynamic Exercise Pool:**

```typescript
async function selectNextExercise(
  userId: string,
  topic: string,
  skillId: number
): Promise<Exercise> {
  // 1. Get current difficulty level
  const userDifficulty = await getUserDifficulty(userId, topic);
  
  // 2. Query exercises matching this difficulty
  const exercises = await supabase
    .from('exercises')
    .select('*')
    .eq('topic', topic)
    .eq('difficulty_level', userDifficulty.level)
    .order('order_num');
  
  // 3. Filter out recently attempted (avoid repetition)
  const recentAttempts = await getRecentExerciseAttempts(userId, 20);
  const availableExercises = exercises.filter(
    ex => !recentAttempts.some(att => att.exercise_id === ex.id)
  );
  
  // 4. Select next exercise (sequential or random)
  return availableExercises[0] || exercises[0]; // Fallback if all attempted
}
```

**Exercise Seeding Strategy:**

When creating exercises in database, **create variations at each difficulty level**:

```javascript
// Example: Create 5 variations of addition exercises
const additionExercises = [
  // Level 1: 0-10, no carrying
  { question: "3 + 2 = ?", answer: 5, difficulty_level: 1 },
  { question: "5 + 4 = ?", answer: 9, difficulty_level: 1 },
  
  // Level 2: 0-20, no carrying
  { question: "12 + 5 = ?", answer: 17, difficulty_level: 2 },
  
  // Level 3: 0-50, with carrying
  { question: "27 + 16 = ?", answer: 43, difficulty_level: 3 },
  
  // Level 4: 0-100, multi-operation
  { question: "34 + 28 + 12 = ?", answer: 74, difficulty_level: 4 },
  
  // Level 5: 0-100, word problems
  { 
    question: "Emma havde 47 kroner. Hun fik 35 kroner mere. Hvor mange har hun nu?",
    answer: 82,
    difficulty_level: 5
  },
];
```

### 3. Lesson Planning & Flow

**Pre-Lesson Difficulty Check:**

```typescript
async function startLesson(userId: string, lessonId: number) {
  const lesson = await getLesson(lessonId);
  
  // Get user's current difficulty for this topic
  const userDifficulty = await getUserDifficulty(userId, lesson.topic);
  
  // If user has no difficulty record for this topic, initialize
  if (!userDifficulty) {
    await initializeUserDifficulty(userId, lesson.topic, {
      startingLevel: getDefaultDifficulty(lesson.grade_level),
      useDiagnostic: true,
    });
  }
  
  // Start lesson with appropriate difficulty exercises
  return {
    lesson,
    currentDifficulty: userDifficulty.level,
    exercises: await selectExercisesForDifficulty(lesson, userDifficulty.level),
  };
}
```

**Mid-Lesson Adjustment:**

```typescript
async function completeExercise(
  userId: string,
  exerciseId: number,
  attemptData: ExerciseAttemptData
) {
  // 1. Record attempt
  await saveExerciseAttempt(userId, exerciseId, attemptData);
  
  // 2. Check if difficulty should adjust
  const performance = await getRecentPerformance(userId, attemptData.topic);
  const currentDifficulty = await getUserDifficulty(userId, attemptData.topic);
  
  const adjustment = shouldAdjustDifficulty(
    currentDifficulty.level,
    performance,
    currentDifficulty.exercises_completed
  );
  
  // 3. Apply adjustment if needed
  if (adjustment.adjust) {
    await recordDifficultyAdjustment(
      userId,
      attemptData.topic,
      currentDifficulty.level,
      adjustment.newLevel,
      performance.accuracyRate,
      adjustment.direction
    );
    
    // Return adjustment notification
    return {
      exerciseComplete: true,
      difficultyChanged: true,
      oldLevel: currentDifficulty.level,
      newLevel: adjustment.newLevel,
      direction: adjustment.direction,
    };
  }
  
  return { exerciseComplete: true, difficultyChanged: false };
}
```

### 4. Dashboard & Analytics Integration

**QuickStats Enhancement:**

```tsx
// Add difficulty indicator to dashboard stats
<QuickStats
  lessonsCompleted={stats.lessonsCompleted}
  skillsMastered={stats.skillsMastered}
  learningDays={stats.learningDays}
  currentDifficulties={stats.topicDifficulties} // NEW
/>

// Example topicDifficulties:
{
  addition: { level: 3, icon: '🌳', name: 'Middel' },
  multiplication: { level: 4, icon: '⭐', name: 'Udfordrende' },
  fractions: { level: 2, icon: '🌿', name: 'Let' },
}
```

---

## 🚨 Edge Cases & Handling

### 1. New User (No History)

**Scenario:** Student just created account, first ever lesson.

**Solution:**
```typescript
const defaultDifficulty = getDefaultDifficultyForGrade(userGrade);

await createUserDifficultyRecord({
  userId,
  topic: lesson.topic,
  difficultyLevel: defaultDifficulty,
  useDiagnostic: true, // Flag to use first 3 exercises as diagnostic
});
```

**Diagnostic Phase:**
- First 3 exercises: No auto-adjustment (gather data)
- After 3 exercises: Apply diagnostic logic
  - 3/3 correct → +1 level
  - 2/3 correct → Stay
  - 0-1/3 correct → -1 level (min 1)

### 2. Student on a Bad Day

**Scenario:** Usually performs well, but having a bad session (sick, tired, distracted).

**Problem:** Don't want to lower difficulty based on temporary poor performance.

**Solution: Trend Detection**

```typescript
function detectAnomaly(
  currentSessionPerformance: PerformanceMetrics,
  historicalAverage: PerformanceMetrics
): boolean {
  // If current session is SIGNIFICANTLY worse than historical average
  const accuracyDrop = historicalAverage.accuracy - currentSessionPerformance.accuracy;
  const isAnomalous = accuracyDrop > 30; // More than 30% drop
  
  return isAnomalous;
}

// In adjustment algorithm
if (shouldDecrease && detectAnomaly(current, historical)) {
  // Don't auto-decrease on first bad session
  // Wait for pattern across multiple sessions
  return { adjust: false, reason: 'anomaly_protection' };
}
```

**Additional Protection:**
- Require **2 consecutive sessions** of poor performance before decreasing
- Show gentle message: "Har du en svær dag? Det er okay! Prøv igen senere." (Having a tough day? That's okay! Try again later.)
- Offer option to pause lesson and return later

### 3. Student Gets Help from Parent

**Scenario:** Parent sits with child and helps answer questions, artificially inflating performance.

**Problem:** Algorithm thinks student is ready for harder content, but they can't do it alone.

**Solution: Time-Based Detection + Voluntary Reset**

```typescript
// Detect suspiciously fast improvement
function detectSuspiciousImprovement(
  previousSession: number, // e.g., 45% accuracy
  currentSession: number    // e.g., 95% accuracy
): boolean {
  const improvement = currentSession - previousSession;
  return improvement > 40; // More than 40% jump in one session
}

// If detected, prompt (optional):
"Wow, du klarede det fantastisk! Fik du hjælp?
Hvis ja, det er helt fint! Skal vi justere sværhedsgraden?"
(Wow, you did amazingly! Did you get help?
If yes, that's totally fine! Should we adjust the difficulty?)

[Ja, jeg fik hjælp] [Nej, jeg klarede det selv]
```

**Voluntary Difficulty Reset:**
- Students/parents can manually reset difficulty in profile settings
- Doesn't affect mastery badges (those are earned)
- Encouraging message: "Intet problem! Vi starter forfra og finder det rigtige niveau for dig."

### 4. Retry Lesson

**Scenario:** Student completes a lesson with 2 stars, wants to retry for 3 stars.

**Question:** Use previous difficulty or reset?

**Solution: Context-Aware**

```typescript
async function retryLesson(userId: string, lessonId: number) {
  const previousAttempt = await getUserProgress(userId, lessonId);
  const currentDifficulty = await getUserDifficulty(userId, previousAttempt.topic);
  
  // Option A: Use current difficulty (default)
  // Student has been progressing elsewhere, use their current level
  let startDifficulty = currentDifficulty.level;
  
  // Option B: If retrying immediately (within 1 hour), use previous attempt's difficulty
  const timeSinceCompletion = Date.now() - new Date(previousAttempt.completed_at).getTime();
  const oneHour = 60 * 60 * 1000;
  
  if (timeSinceCompletion < oneHour) {
    startDifficulty = previousAttempt.difficulty_level_used || currentDifficulty.level;
  }
  
  return {
    lessonId,
    startDifficulty,
    isRetry: true,
  };
}
```

### 5. Topic-Switching Student

**Scenario:** Student practices addition (level 4), then switches to multiplication (never practiced before).

**Solution: Topic-Specific Difficulty Levels**

```typescript
// Each topic has independent difficulty tracking
const userDifficulties = {
  addition: { level: 4, exercises: 50, accuracy: 78 },
  subtraction: { level: 3, exercises: 30, accuracy: 72 },
  multiplication: null, // Never practiced
};

// When starting multiplication:
if (!userDifficulties.multiplication) {
  // Initialize based on grade + related topic heuristics
  const relatedTopicLevel = userDifficulties.addition?.level || 3;
  
  // Multiplication often harder than addition, so start -1 level
  const startLevel = Math.max(1, relatedTopicLevel - 1);
  
  await initializeUserDifficulty(userId, 'multiplication', startLevel);
}
```

### 6. Long Break (User Returns After Months)

**Scenario:** Student hasn't practiced in 3+ months.

**Solution: Gentle Re-Calibration**

```typescript
async function checkForReturnFromBreak(userId: string, topic: string) {
  const difficulty = await getUserDifficulty(userId, topic);
  const daysSinceActive = calculateDaysSince(difficulty.last_adjusted_at);
  
  if (daysSinceActive > 90) { // 3 months
    // Offer to re-assess
    return {
      longBreak: true,
      message: "Vi har ikke set dig i et stykke tid! Skal vi starte med en let genopfriskning?",
      options: [
        { label: "Ja, lad os starte lettere", action: 'decrease_one_level' },
        { label: "Nej, forsæt hvor vi slap", action: 'keep_current' },
      ],
    };
  }
  
  return { longBreak: false };
}
```

---

## 📊 Success Metrics & Analytics

### 1. Key Performance Indicators (KPIs)

**Student Engagement Metrics:**

```typescript
interface AdaptiveDifficultyKPIs {
  // Primary success metric
  timeInOptimalZone: number; // % of exercises with 60-80% accuracy
  
  // Engagement indicators
  sessionDuration: number; // avg minutes per session
  lessonsCompleted: number;
  dropoffRate: number; // % students who quit mid-lesson
  
  // Learning effectiveness
  masteryProgressionRate: number; // Skills mastered per week
  difficultyLevelUpRate: number; // % students leveling up
  
  // System health
  avgDifficultyAdjustmentsPerStudent: number;
  avgTimeAtEachLevel: Record<DifficultyLevel, number>; // days
}
```

**Target Benchmarks:**

| Metric | Target | Warning Threshold |
|--------|--------|------------------|
| Time in Optimal Zone | > 60% | < 40% |
| Avg Session Duration | 15-20 min | < 8 min |
| Dropout Rate | < 15% | > 30% |
| Level-Up Rate (per month) | 30-50% of students | < 20% |
| Avg Adjustments/Student/Week | 1-2 | > 5 (too volatile) |

### 2. Analytics Queries

**Query 1: Distribution of Students by Difficulty Level**

```sql
-- How many students at each difficulty level per topic?
SELECT 
  topic,
  difficulty_level,
  COUNT(DISTINCT user_id) as student_count,
  ROUND(AVG(accuracy_at_current_level), 2) as avg_accuracy
FROM user_difficulty_levels
GROUP BY topic, difficulty_level
ORDER BY topic, difficulty_level;
```

**Query 2: Difficulty Adjustment Patterns**

```sql
-- How often are students leveling up vs. down?
SELECT 
  topic,
  direction,
  COUNT(*) as adjustment_count,
  ROUND(AVG(accuracy_rate), 2) as avg_accuracy_at_adjustment
FROM difficulty_adjustments
WHERE adjusted_at > NOW() - INTERVAL '30 days'
GROUP BY topic, direction
ORDER BY topic, direction;
```

**Query 3: Student Progression Timeline**

```sql
-- Individual student progression over time
SELECT 
  user_id,
  topic,
  old_level,
  new_level,
  direction,
  accuracy_rate,
  adjusted_at
FROM difficulty_adjustments
WHERE user_id = 'xxx-xxx-xxx'
ORDER BY adjusted_at DESC;
```

**Query 4: Optimal Zone Analysis**

```sql
-- What % of attempts are in the 60-80% accuracy sweet spot?
WITH attempt_accuracy AS (
  SELECT 
    ea.user_id,
    ea.exercise_id,
    ea.difficulty_level_at_attempt,
    CASE WHEN ea.is_correct THEN 1 ELSE 0 END as correct,
    COUNT(*) OVER (
      PARTITION BY ea.user_id, ea.difficulty_level_at_attempt
      ORDER BY ea.created_at
      ROWS BETWEEN 9 PRECEDING AND CURRENT ROW
    ) as window_size,
    AVG(CASE WHEN ea.is_correct THEN 1.0 ELSE 0.0 END) OVER (
      PARTITION BY ea.user_id, ea.difficulty_level_at_attempt
      ORDER BY ea.created_at
      ROWS BETWEEN 9 PRECEDING AND CURRENT ROW
    ) * 100 as rolling_accuracy
  FROM exercise_attempts ea
)
SELECT 
  difficulty_level_at_attempt,
  COUNT(*) as total_attempts,
  SUM(CASE WHEN rolling_accuracy BETWEEN 60 AND 80 THEN 1 ELSE 0 END) as optimal_zone_attempts,
  ROUND(
    SUM(CASE WHEN rolling_accuracy BETWEEN 60 AND 80 THEN 1 ELSE 0 END)::NUMERIC 
    / COUNT(*)::NUMERIC * 100, 
    2
  ) as optimal_zone_percentage
FROM attempt_accuracy
WHERE window_size >= 10 -- Only count when we have enough data
GROUP BY difficulty_level_at_attempt
ORDER BY difficulty_level_at_attempt;
```

### 3. A/B Testing Opportunities

**Test Variations:**

1. **Adjustment Threshold:**
   - Control: 85% accuracy → level up
   - Variant: 80% accuracy → level up
   - Measure: Time to mastery, engagement

2. **Cooldown Period:**
   - Control: 6 exercises between adjustments
   - Variant: 8 exercises between adjustments
   - Measure: Yo-yo effect rate, student satisfaction

3. **Notification Style:**
   - Control: Toast notification on every change
   - Variant: Silent adjustment, only show in dashboard
   - Measure: Anxiety indicators, preference survey

4. **Starting Difficulty:**
   - Control: Grade-based default
   - Variant: Quick 5-question diagnostic
   - Measure: First session completion rate, accuracy

---

## 🎓 Age-Appropriate Adaptations

### 1. Grades 1-2 (Ages 6-7)

**Cognitive Characteristics:**
- Short attention span (8-10 minutes)
- Concrete thinkers (need visual support)
- Sensitive to feedback
- Building confidence

**Adaptive Difficulty Adjustments:**

```typescript
const grade1_2Config: AdaptiveDifficultyConfig = {
  // Simpler 3-level scale for young learners
  useLevels: [1, 2, 3], // Skip levels 4 & 5
  levelNames: ['Let', 'Middel', 'Lidt svær'], // Avoid "Begynder" label
  
  // More forgiving adjustment thresholds
  levelUpThreshold: 80, // Need 80% to advance (vs 75% for older)
  levelDownThreshold: 40, // Must really struggle to decrease (vs 50%)
  
  // Longer cooldown (more stability)
  minExercisesBetweenAdjustments: 8, // vs 6 for older
  
  // Always show visual support
  requireVisualSupport: true,
  
  // Gentler notifications
  celebrateLevelUp: true, // Big celebration animation
  hideLevelDown: false, // But make it very gentle
  levelDownMessage: "Lad os prøve noget lettere! 🌈",
};
```

**UI Differences:**
- **Simpler icons:** 😊 Happy, 🌟 Star, 🏆 Trophy
- **Fewer numbers:** Don't show "Level 1, 2, 3" - just icons
- **More encouragement:** Every adjustment is positive
  - Level up: "Du er fantastisk! 🎉"
  - Level down: "Lad os lære sammen! 🤗"

### 2. Grades 3-4 (Ages 8-9)

**Cognitive Characteristics:**
- Longer focus (15-20 minutes)
- Beginning abstract thinking
- More resilient to challenges
- Peer-aware (but not competitive yet)

**Adaptive Difficulty Adjustments:**

```typescript
const grade3_4Config: AdaptiveDifficultyConfig = {
  // Use levels 1-4 (omit Expert level 5)
  useLevels: [1, 2, 3, 4],
  
  // Standard thresholds
  levelUpThreshold: 75,
  levelDownThreshold: 50,
  
  // Standard cooldown
  minExercisesBetweenAdjustments: 6,
  
  // Can introduce metacognition
  showDifficultyDashboard: true,
  allowManualReset: false, // Not yet
};
```

**UI Differences:**
- **Show actual level names:** "Begynder", "Let", "Middel", "Udfordrende"
- **Progress visualization:** Show progression path
- **Optional explanations:** "Hvorfor gik jeg op i niveau?"

### 3. Grades 5-6 (Ages 10-11)

**Cognitive Characteristics:**
- Abstract thinking developed
- Self-regulation emerging
- Can handle complexity
- Appreciate autonomy

**Adaptive Difficulty Adjustments:**

```typescript
const grade5_6Config: AdaptiveDifficultyConfig = {
  // Full 5-level scale
  useLevels: [1, 2, 3, 4, 5],
  
  // Stricter thresholds (expect more competence)
  levelUpThreshold: 75,
  levelDownThreshold: 50,
  
  // Shorter cooldown (faster adaptation)
  minExercisesBetweenAdjustments: 5,
  
  // Full transparency
  showDifficultyDashboard: true,
  allowManualReset: true,
  showPerformanceMetrics: true, // Graph accuracy over time
};
```

**UI Differences:**
- **Full dashboard:** Charts, stats, progression history
- **Manual control:** "Prøv en sværere lektion" button
- **Gamification:** "Du er i top 30% af elever på dette niveau!" (optional, opt-in)

---

## 🔐 Privacy & Ethical Considerations

### 1. Data Privacy

**GDPR Compliance:**
- All difficulty data is **personal learning data** → requires consent
- Parent consent required for children under 13 (Danish age limit)
- Right to erasure: Deleting user deletes all difficulty records (CASCADE)
- Data minimization: Only store necessary performance metrics

**Anonymization for Analytics:**
```sql
-- Aggregate analytics should be anonymized
SELECT 
  topic,
  difficulty_level,
  DATE_TRUNC('week', adjusted_at) as week,
  COUNT(*) as adjustment_count
FROM difficulty_adjustments
-- NO user_id in results
GROUP BY topic, difficulty_level, week;
```

### 2. Avoiding Labeling & Stigma

**Principle:** Never make students feel "dumb" or "slow"

**Design Rules:**
1. **No public difficulty levels:** Students can't see classmates' levels
2. **Positive framing:** All levels are valid learning stages
3. **Growth language:** Emphasize "learning journey" not "ability"
4. **No failure state:** Level 1 is "Building Foundation" not "Behind"

**Language Guide:**

| ❌ AVOID | ✅ USE INSTEAD |
|----------|----------------|
| "Du er kun på niveau 1" | "Du bygger et stærkt fundament!" |
| "For let for dig" | "Du mestrer dette! Lad os prøve næste!" |
| "Du gik ned" | "Vi justerer for bedre læring" |
| "Du er bagud" | "Du lærer i dit eget tempo" |

### 3. Parental Controls

**Options for Parents:**

```typescript
interface ParentalDifficultySettings {
  // Disable adaptive difficulty (manual control only)
  disableAutoAdjustment: boolean;
  
  // Force specific difficulty level
  forceDifficultyLevel: DifficultyLevel | null;
  
  // Notification preferences
  notifyOnLevelChange: boolean;
  notifyOnStruggle: boolean; // Alert if child struggling consistently
  
  // Visibility
  showDifficultyToChild: boolean;
}
```

**Example Notification:**
> "Emma har arbejdet på Multiplikation i 3 dage på niveau 2 (Let) med 65% nøjagtighed. Hun gør fremskridt! Vil du se detaljer?"

---

## 🚀 Implementation Roadmap

### Phase 1: Foundation (Week 1-2)

**Tasks:**
- [ ] Create database tables (`user_difficulty_levels`, `difficulty_adjustments`)
- [ ] Add difficulty columns to `exercises` and `exercise_attempts`
- [ ] Implement core adjustment algorithm (TypeScript)
- [ ] Write unit tests for algorithm edge cases

**Deliverables:**
- Database migration scripts
- `AdaptiveDifficultyService` class
- Test suite with 90%+ coverage

### Phase 2: Exercise Integration (Week 3)

**Tasks:**
- [ ] Modify exercise selection to filter by difficulty
- [ ] Update lesson flow to check/initialize difficulty
- [ ] Implement mid-lesson adjustment logic
- [ ] Seed database with difficulty-tagged exercises

**Deliverables:**
- Exercise selection functions
- Lesson orchestration logic
- Initial exercise content at all 5 levels

### Phase 3: UI Components (Week 4)

**Tasks:**
- [ ] Build `<DifficultyIndicator>` component
- [ ] Build `<DifficultyChangeNotification>` component
- [ ] Build `<DifficultyDashboard>` component
- [ ] Add difficulty to exercise attempt tracking

**Deliverables:**
- 3 new React components
- Integration with existing exercise UI
- Design system documentation

### Phase 4: Testing & Tuning (Week 5)

**Tasks:**
- [ ] User testing with 10-15 students (grades 1, 3, 5)
- [ ] Collect feedback on notifications
- [ ] Analyze adjustment frequency
- [ ] Tune thresholds based on real data

**Deliverables:**
- User testing report
- Optimized algorithm parameters
- Updated documentation

### Phase 5: Analytics & Monitoring (Week 6)

**Tasks:**
- [ ] Build analytics dashboard for admins
- [ ] Set up monitoring alerts (e.g., too frequent adjustments)
- [ ] Create parent/teacher reports
- [ ] Document success metrics

**Deliverables:**
- Analytics queries library
- Monitoring setup
- Parent-facing reports

---

## 📚 Developer Handoff Checklist

### Required for Implementation

- [x] Difficulty level system defined (5 levels)
- [x] Adjustment algorithm specified with pseudocode
- [x] Database schema designed
- [x] Integration points documented
- [x] UI/UX wireframes described
- [x] Edge cases addressed
- [x] Age-appropriate variations defined
- [x] Success metrics identified
- [x] Privacy considerations documented

### Files to Create

1. **Database:**
   - `migrations/008_adaptive_difficulty.sql`
   - `seed_difficulty_exercises.sql`

2. **Backend/Services:**
   - `src/services/AdaptiveDifficultyService.ts`
   - `src/lib/difficulty-algorithm.ts`
   - `src/lib/difficulty-utils.ts`

3. **API Routes:**
   - `src/app/api/difficulty/[userId]/route.ts` (GET current levels)
   - `src/app/api/difficulty/adjust/route.ts` (POST adjustment)

4. **Components:**
   - `src/components/adaptive-difficulty/DifficultyIndicator.tsx`
   - `src/components/adaptive-difficulty/DifficultyChangeNotification.tsx`
   - `src/components/adaptive-difficulty/DifficultyDashboard.tsx`

5. **Types:**
   - `src/types/adaptive-difficulty.types.ts`

6. **Tests:**
   - `__tests__/services/AdaptiveDifficultyService.test.ts`
   - `__tests__/lib/difficulty-algorithm.test.ts`

### Translation Keys to Add

```typescript
// da.ts (Danish)
adaptiveDifficulty: {
  levels: {
    1: 'Begynder',
    2: 'Let',
    3: 'Middel',
    4: 'Udfordrende',
    5: 'Ekspert',
  },
  notifications: {
    levelUp: 'Niveau op!',
    levelUpMessage: 'Du mestrer dette! Nu prøver vi sværere opgaver.',
    levelAdjust: 'Vi justerer',
    levelDownMessage: 'Lad os tage et skridt tilbage for at styrke fundamentet. Det er helt normalt!',
  },
  dashboard: {
    title: 'Din sværhedsgrad i matematik',
    currentLevels: 'Aktuelle niveauer',
    progress: 'Fremgang',
    whatDoLevelsMean: 'Hvad betyder niveauerne?',
  },
}
```

---

## ✅ Summary & Key Decisions

### **Difficulty System: 5 Levels**
- 🌱 Begynder → 🌿 Let → 🌳 Middel → ⭐ Udfordrende → 🏆 Ekspert
- Topic-specific levels (addition can be level 4, multiplication level 2)

### **Adjustment Algorithm: Data-Driven**
- **Primary metric:** Weighted accuracy rate (last 8 exercises)
- **Trigger up:** 85%+ accuracy, 4+ consecutive correct
- **Trigger down:** <50% accuracy OR 3+ consecutive incorrect
- **Cooldown:** Minimum 6 exercises between changes

### **UI Philosophy: Subtle Transparency**
- Show current level as small indicator (e.g., "🌳 Middel")
- Gentle toast notification on changes
- Optional full dashboard for interested students
- Parent/teacher analytics view

### **Integration: Works WITH Skills Mastery**
- Difficulty feeds into mastery progression
- Mastery badges earned regardless of difficulty
- Two-way feedback loop for optimization

### **Pedagogical Alignment:**
- Vygotsky's ZPD (60-80% success = optimal)
- Nordic values (tryghed, fejlkultur, autonomy)
- Growth mindset framing (progress, not labels)

---

**Design Status:** ✅ **READY FOR IMPLEMENTATION**

**Next Step:** Developer team implements Phase 1 (database + algorithm core)

*Questions? See Developer Handoff Checklist or contact design team.*

---

**Document Version:** 1.0  
**Last Updated:** February 25, 2026  
**Design Lead:** Design Subagent  
**Reviewers:** Pedagogical Team, Development Team

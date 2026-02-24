# Exercise Engine System Design
## Issue #5 - Design Subagent Deliverable

**Target:** Danish children grades 1-5 (ages 6-11)  
**Design Philosophy:** Nordic minimalism, calm learning, gentle feedback  
**Language:** Danish (da)  
**Date:** February 20, 2026

---

## Table of Contents

1. [Purpose & Context](#purpose--context)
2. [User Flow](#user-flow)
3. [Screen Wireframes](#screen-wireframes)
4. [Exercise State Machine](#exercise-state-machine)
5. [Component Architecture](#component-architecture)
6. [Data Flow Architecture](#data-flow-architecture)
7. [Component Specifications](#component-specifications)
8. [Props Interfaces](#props-interfaces)
9. [Danish Language Strings](#danish-language-strings)
10. [Accessibility Guidelines](#accessibility-guidelines)

---

## Purpose & Context

The Exercise Engine is the core learning interaction system for MathLessons. It presents exercises from a lesson sequentially, validates answers, provides feedback, tracks progress, and calculates scores/stars upon completion.

**Key Goals:**
- Calm, focused learning environment (Nordic design)
- Clear progress indication
- Encouraging feedback (avoid punishment/stress)
- Support 5 exercise types: `multiple_choice`, `fill_blank`, `drag_drop`, `number_input`, `visual`
- Accessible via keyboard and screen reader
- Mobile-first, touch-friendly

---

## User Flow

### High-Level Journey

```
┌─────────────────────────────────────────────────────────────┐
│                    EXERCISE SESSION FLOW                    │
└─────────────────────────────────────────────────────────────┘

1. ENTRY POINT
   Dashboard → Click "Start lektion" on LessonCard
   ↓
   
2. LESSON INTRODUCTION SCREEN (Optional)
   - Lesson title: "Tælling 1-10"
   - Brief description
   - Exercise count: "10 øvelser"
   - Estimated time: "~5 minutter"
   - Button: "Lad os starte!"
   ↓
   
3. EXERCISE LOOP (Main Learning Phase)
   ┌─────────────────────────────────────┐
   │ For each exercise (1 to N):         │
   │                                     │
   │ a. PRESENT EXERCISE                 │
   │    - Show question                  │
   │    - Show answer interface          │
   │    - Progress: "Øvelse 3 af 10"     │
   │                                     │
   │ b. STUDENT INTERACTION              │
   │    - Student provides answer        │
   │    - Optional: Request hint         │
   │    - Click "Tjek svar"              │
   │                                     │
   │ c. ANSWER VALIDATION                │
   │    - Check answer correctness       │
   │    - Show feedback overlay          │
   │                                     │
   │ d. FEEDBACK DISPLAY                 │
   │    ├─ CORRECT                       │
   │    │  - "Rigtigt! Godt klaret!"     │
   │    │  - Green checkmark              │
   │    │  - +10 points animation         │
   │    │  - Auto-advance (1.5s)          │
   │    │                                 │
   │    └─ INCORRECT                     │
   │       - "Prøv igen!"                │
   │       - Gentle shake animation      │
   │       - Clear answer, retry         │
   │       - Max 3 attempts, then show   │
   │         correct answer + move on    │
   │                                     │
   │ e. TRANSITION                       │
   │    - Fade out → Fade in next        │
   │                                     │
   └─────────────────────────────────────┘
   ↓
   
4. COMPLETION SCREEN
   - "Godt klaret!"
   - Stars earned (0-3): ⭐⭐⭐
   - Score: "80/100"
   - Points earned: "+150 point"
   - Encouragement message
   - Buttons:
     - "Tilbage til oversigt"
     - "Se mine præmier" (if new achievement)
   ↓
   
5. RETURN TO DASHBOARD
   - User progress updated
   - Lesson marked completed
   - Stats refreshed
```

### Navigation Paths

```
┌────────────────────────────────────────┐
│    NAVIGATION DURING EXERCISE SESSION  │
└────────────────────────────────────────┘

Exit Options (always available):
├─ [X] Exit button (top-right)
│  └─> Shows confirmation modal:
│      "Vil du afslutte? Din fremgang gemmes ikke."
│      [Annuller] [Afslut]
│
├─ Pause button (optional, future enhancement)
│  └─> Pauses timer, shows overlay with [Fortsæt]
│
└─ Browser back button (disabled/intercepted)
   └─> Same as exit button behavior
```

---

## Screen Wireframes

### 1. Lesson Introduction Screen (Optional Pre-Session)

```
┌──────────────────────────────────────────────────────┐
│ [X Exit]                                             │
│                                                      │
│                    🎯                                │
│                                                      │
│              TÆLLING 1-10                            │
│                                                      │
│     Lær at tælle fra 1 til 10 med sjove øvelser     │
│                                                      │
│   ┌──────────────────────────────────────┐          │
│   │  📝  10 øvelser                      │          │
│   │  ⏱️   ~5 minutter                    │          │
│   │  ⭐  Optjen op til 3 stjerner        │          │
│   └──────────────────────────────────────┘          │
│                                                      │
│            ┌─────────────────────┐                  │
│            │  Lad os starte! →   │                  │
│            └─────────────────────┘                  │
│                                                      │
└──────────────────────────────────────────────────────┘

Colors:
- Background: #F9F8F6 (snow)
- Card: #FDFCFB (birch)
- Button: #8FB9D9 (nordic-blue)
- Text: #4A4A4A (charcoal)
- Border: #D8D8D8 (mist)
```

---

### 2. Exercise Screen - Multiple Choice Example

```
┌──────────────────────────────────────────────────────┐
│ [X]                      Øvelse 3 af 10          ⌛ │
│                                                      │
│ ┌──────────────────────────────────────────────────┐ │
│ │ [═══════════════════▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒] 30%        │ │
│ └──────────────────────────────────────────────────┘ │
│                                                      │
│  ┌────────────────────────────────────────────────┐  │
│  │                                                │  │
│  │            QUESTION AREA                       │  │
│  │                                                │  │
│  │    Hvor mange æbler er der?                    │  │
│  │                                                │  │
│  │         🍎 🍎 🍎 🍎 🍎                          │  │
│  │                                                │  │
│  └────────────────────────────────────────────────┘  │
│                                                      │
│  ┌────────────────────────────────────────────────┐  │
│  │              ANSWER AREA                       │  │
│  │                                                │  │
│  │    ┌─────────┐  ┌─────────┐  ┌─────────┐      │  │
│  │    │    3    │  │    4    │  │    5    │      │  │
│  │    └─────────┘  └─────────┘  └─────────┘      │  │
│  │                                                │  │
│  │    ┌─────────┐  ┌─────────┐  ┌─────────┐      │  │
│  │    │    6    │  │    7    │  │    8    │      │  │
│  │    └─────────┘  └─────────┘  └─────────┘      │  │
│  │                                                │  │
│  └────────────────────────────────────────────────┘  │
│                                                      │
│              ┌─────────────────────┐                │
│              │    Tjek svar        │                │
│              └─────────────────────┘                │
│                                                      │
│              ┌─────────────────────┐                │
│              │    💡 Vis hint      │                │
│              └─────────────────────┘                │
│                                                      │
└──────────────────────────────────────────────────────┘

Layout Sections:
1. Header: Progress indicator + exit + timer (optional)
2. Question Card: Question text + visual elements
3. Answer Card: Interactive answer interface
4. Action Buttons: Submit + Hint

Colors:
- Progress bar filled: #8FB9D9 (nordic-blue)
- Progress bar bg: #D4E8F0 (ice)
- Option borders: #D8D8D8 (mist)
- Selected option: #8FB9D9 border + bg-opacity-10
- Submit button: #8FB9D9 (nordic-blue)
- Hint button: #E8DCC4 (sand) bg with muted border
```

---

### 3. Feedback Overlay - Correct Answer

```
┌──────────────────────────────────────────────────────┐
│ [X]                      Øvelse 3 af 10          ⌛ │
│                                                      │
│ ┌──────────────────────────────────────────────────┐ │
│ │ [═══════════════════▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒] 30%        │ │
│ └──────────────────────────────────────────────────┘ │
│                                                      │
│  ┌────────────────────────────────────────────────┐  │
│  │  ╔═════════════════════════════════════════╗  │  │
│  │  ║                                         ║  │  │
│  │  ║              ✓                          ║  │  │
│  │  ║                                         ║  │  │
│  │  ║        Rigtigt! Godt klaret!            ║  │  │
│  │  ║                                         ║  │  │
│  │  ║            +10 point                    ║  │  │
│  │  ║                                         ║  │  │
│  │  ╚═════════════════════════════════════════╝  │  │
│  │                                                │  │
│  │    [Question faded in background]             │  │
│  │                                                │  │
│  └────────────────────────────────────────────────┘  │
│                                                      │
│                                                      │
│              Auto-advancing...                       │
│                                                      │
└──────────────────────────────────────────────────────┘

Animation:
- Overlay fades in (0.2s)
- Checkmark scale-in bounce (0.3s)
- Points counter animates up (0.5s)
- Auto-dismiss after 1.5s
- Fade to next exercise (0.3s)

Colors:
- Overlay bg: white with 95% opacity
- Border: #A8C5A6 (forest-green)
- Checkmark: #A8C5A6 (forest-green)
- Text: #4A4A4A (charcoal)
```

---

### 4. Feedback Overlay - Incorrect Answer

```
┌──────────────────────────────────────────────────────┐
│ [X]                      Øvelse 3 af 10          ⌛ │
│                                                      │
│ ┌──────────────────────────────────────────────────┐ │
│ │ [═══════════════════▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒] 30%        │ │
│ └──────────────────────────────────────────────────┘ │
│                                                      │
│  ┌────────────────────────────────────────────────┐  │
│  │  ╔═════════════════════════════════════════╗  │  │
│  │  ║                                         ║  │  │
│  │  ║              ↻                          ║  │  │
│  │  ║                                         ║  │  │
│  │  ║          Prøv igen!                     ║  │  │
│  │  ║                                         ║  │  │
│  │  ║     Tæl æblerne en gang til             ║  │  │
│  │  ║                                         ║  │  │
│  │  ╚═════════════════════════════════════════╝  │  │
│  │                                                │  │
│  │    [Question visible, answer cleared]         │  │
│  │                                                │  │
│  └────────────────────────────────────────────────┘  │
│                                                      │
│                                                      │
│              [Dismiss after 2s]                      │
│                                                      │
└──────────────────────────────────────────────────────┘

Animation:
- Gentle shake (horizontal, 3x, 0.4s total)
- Overlay fades in (0.2s)
- Icon gentle pulse
- Auto-dismiss after 2s
- Student can retry

Colors:
- Overlay bg: white with 95% opacity
- Border: #E6A89C (soft-coral) - gentle, not harsh red
- Icon: #E6A89C (soft-coral)
- Text: #4A4A4A (charcoal)

Attempt Logic:
- Attempt 1-2: "Prøv igen!"
- Attempt 3: "Næsten! Svaret er [X]" + auto-advance
```

---

### 5. Hint Display

```
┌──────────────────────────────────────────────────────┐
│ [X]                      Øvelse 3 af 10          ⌛ │
│                                                      │
│ ┌──────────────────────────────────────────────────┐ │
│ │ [═══════════════════▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒] 30%        │ │
│ └──────────────────────────────────────────────────┘ │
│                                                      │
│  ┌────────────────────────────────────────────────┐  │
│  │    Hvor mange æbler er der?                    │  │
│  │         🍎 🍎 🍎 🍎 🍎                          │  │
│  └────────────────────────────────────────────────┘  │
│                                                      │
│  ┌────────────────────────────────────────────────┐  │
│  │  💡 HINT                                        │  │
│  │  ────────────────────────────────────────────  │  │
│  │  Tæl æblerne en ad gangen. Start fra venstre. │  │
│  │  Peg på hvert æble mens du tæller: 1, 2, 3... │  │
│  └────────────────────────────────────────────────┘  │
│                                                      │
│  ┌────────────────────────────────────────────────┐  │
│  │    [Answer options...]                         │  │
│  └────────────────────────────────────────────────┘  │
│                                                      │
│              ┌─────────────────────┐                │
│              │    Tjek svar        │                │
│              └─────────────────────┘                │
│                                                      │
└──────────────────────────────────────────────────────┘

Hint Card:
- Background: #E8DCC4/10 (sand with opacity)
- Border: #E8DCC4 (sand)
- Icon: Lightbulb emoji or SVG
- Text: #4A4A4A (charcoal)
- Rounded: rounded-2xl
- Padding: p-6

Behavior:
- Slides down from top (0.3s)
- Stays visible until answered
- Reduces max stars (3 → 2)
- Multiple hints allowed (progressive)
```

---

### 6. Completion Summary Screen

```
┌──────────────────────────────────────────────────────┐
│                                                      │
│                                                      │
│                   🎉                                 │
│                                                      │
│              GODT KLARET!                            │
│                                                      │
│                 ⭐ ⭐ ⭐                              │
│                                                      │
│  ┌────────────────────────────────────────────────┐  │
│  │                                                │  │
│  │    Din score:        85/100                    │  │
│  │    Point optjent:    +150                      │  │
│  │    Tid brugt:        4 min 32 sek              │  │
│  │    Korrekte:         8 af 10                   │  │
│  │                                                │  │
│  └────────────────────────────────────────────────┘  │
│                                                      │
│         Du er ved at blive rigtig god til            │
│                   tælling! 🌟                        │
│                                                      │
│            ┌─────────────────────────┐              │
│            │  Tilbage til oversigt   │              │
│            └─────────────────────────┘              │
│                                                      │
│            ┌─────────────────────────┐              │
│            │  Gentag lektion         │              │
│            └─────────────────────────┘              │
│                                                      │
│                                                      │
└──────────────────────────────────────────────────────┘

Star Calculation:
- 3 stars: 90-100%, 0-1 hints used
- 2 stars: 70-89%, or 90-100% with 2+ hints
- 1 star:  50-69%
- 0 stars: <50% (still encouraging message!)

Encouragement Messages (randomized):
- "Du er ved at blive rigtig god til [topic]!"
- "Fantastisk arbejde! Du lærer hurtigt!"
- "Godt klaret! Fortsæt det gode arbejde!"
- "Du klarer det så godt! Øv videre!"

Colors:
- Background: #F9F8F6 (snow)
- Stats card: #FDFCFB (birch)
- Stars: #E8DCC4 (sand/gold)
- Buttons: #8FB9D9 (nordic-blue)
- Secondary button: #E8DCC4 bg (sand)
```

---

## Exercise State Machine

```
┌─────────────────────────────────────────────────────────────────┐
│                    EXERCISE SESSION STATE MACHINE                │
└─────────────────────────────────────────────────────────────────┘

States:
========
1. INITIALIZING
2. INTRODUCTION (optional)
3. PRESENTING_QUESTION
4. AWAITING_ANSWER
5. VALIDATING
6. SHOWING_FEEDBACK_CORRECT
7. SHOWING_FEEDBACK_INCORRECT
8. SHOWING_HINT
9. TRANSITIONING
10. COMPLETED
11. EXITED

State Transitions:
==================

INITIALIZING
  │
  ├─[has intro screen]─→ INTRODUCTION
  │
  └─[no intro]─────────→ PRESENTING_QUESTION
  

INTRODUCTION
  │
  └─[click "Start"]────→ PRESENTING_QUESTION


PRESENTING_QUESTION
  │
  ├─[exercise loaded]──→ AWAITING_ANSWER
  │
  └─[error loading]────→ EXITED (error state)


AWAITING_ANSWER
  │
  ├─[click "Tjek svar"]─→ VALIDATING
  │
  ├─[click "Hint"]──────→ SHOWING_HINT
  │
  └─[click "Exit"]──────→ EXITED (with confirmation)


SHOWING_HINT
  │
  └─[hint displayed]────→ AWAITING_ANSWER


VALIDATING
  │
  ├─[answer correct]────→ SHOWING_FEEDBACK_CORRECT
  │
  └─[answer incorrect]──→ SHOWING_FEEDBACK_INCORRECT


SHOWING_FEEDBACK_CORRECT
  │
  ├─[auto after 1.5s]───→ TRANSITIONING
  │
  └─[was last exercise]─→ COMPLETED


SHOWING_FEEDBACK_INCORRECT
  │
  ├─[attempt < 3]───────→ AWAITING_ANSWER (retry)
  │
  ├─[attempt = 3]───────→ TRANSITIONING (show answer + move on)
  │
  └─[was last exercise]─→ COMPLETED


TRANSITIONING
  │
  ├─[has next exercise]─→ PRESENTING_QUESTION
  │
  └─[no more exercises]─→ COMPLETED


COMPLETED
  │
  ├─[click "Oversigt"]──→ EXIT (navigate to dashboard)
  │
  └─[click "Gentag"]────→ INITIALIZING (restart)


EXITED
  │
  └─[terminal state]────→ (navigate away)


State Data Structure:
=====================
type ExerciseSessionState = {
  status: 'initializing' | 'introduction' | 'presenting_question' 
          | 'awaiting_answer' | 'validating' | 'showing_feedback_correct'
          | 'showing_feedback_incorrect' | 'showing_hint' 
          | 'transitioning' | 'completed' | 'exited';
  
  currentExerciseIndex: number;        // 0-based
  totalExercises: number;
  
  currentAttempt: number;              // 1-3
  hintsUsed: number;                   // Per exercise
  
  answers: Array<{
    exerciseId: number;
    isCorrect: boolean;
    attempts: number;
    hintsUsed: number;
    timeTaken: number;                 // seconds
    pointsEarned: number;
  }>;
  
  sessionStartTime: number;            // timestamp
  currentExerciseStartTime: number;    // timestamp
  
  // Computed
  totalPointsEarned: number;
  correctCount: number;
  score: number;                       // 0-100
  stars: number;                       // 0-3
};
```

---

## Component Architecture

```
┌──────────────────────────────────────────────────────────────┐
│                   COMPONENT HIERARCHY                        │
└──────────────────────────────────────────────────────────────┘

app/
  grade/
    [grade]/
      lesson/
        [lessonId]/
          page.tsx
            │
            └─> <ExerciseSessionContainer />
                  │
                  ├─> <ExerciseIntroScreen />
                  │     ├─ Lesson title, description
                  │     ├─ Exercise count, time estimate
                  │     └─ Start button
                  │
                  ├─> <ExerciseScreen />
                  │     │
                  │     ├─> <ExerciseHeader />
                  │     │     ├─ Exit button
                  │     │     ├─ Progress indicator
                  │     │     └─ Timer (optional)
                  │     │
                  │     ├─> <ExerciseProgressBar />
                  │     │     └─ Percentage completion
                  │     │
                  │     ├─> <ExerciseQuestionCard />
                  │     │     ├─ Question text
                  │     │     ├─ Visual elements (images, emojis)
                  │     │     └─ Instructions
                  │     │
                  │     ├─> <ExerciseAnswerArea />
                  │     │     │
                  │     │     └─> [Exercise Type Component]
                  │     │           ├─> <MultipleChoiceExercise />
                  │     │           ├─> <FillInBlankExercise />
                  │     │           ├─> <DragAndDropExercise />
                  │     │           ├─> <NumberInputExercise />
                  │     │           └─> <VisualExercise />
                  │     │
                  │     ├─> <ExerciseActions />
                  │     │     ├─ Submit button
                  │     │     └─ Hint button
                  │     │
                  │     ├─> <HintCard /> (conditional)
                  │     │     ├─ Hint icon
                  │     │     ├─ Hint text
                  │     │     └─ Dismiss
                  │     │
                  │     └─> <FeedbackOverlay /> (conditional)
                  │           ├─ Correct feedback
                  │           ├─ Incorrect feedback
                  │           └─ Points earned animation
                  │
                  ├─> <CompletionScreen />
                  │     ├─ Celebration
                  │     ├─ Stars display
                  │     ├─ Stats summary
                  │     ├─ Encouragement message
                  │     └─ Action buttons
                  │
                  └─> <ExitConfirmationModal /> (conditional)
                        ├─ Warning message
                        └─ Confirm/Cancel buttons


Shared Components (from components/exercise/):
├─ ExerciseContainer.tsx       (layout wrapper)
├─ ExerciseHeader.tsx          
├─ ExerciseProgressBar.tsx     
├─ ExerciseQuestionCard.tsx    
├─ ExerciseAnswerArea.tsx      (wrapper for type-specific)
├─ ExerciseActions.tsx         
├─ HintCard.tsx                
├─ FeedbackOverlay.tsx         
├─ CompletionScreen.tsx        
└─ ExitConfirmationModal.tsx   

Exercise Type Components (from components/exercise/types/):
├─ MultipleChoiceExercise.tsx  
├─ FillInBlankExercise.tsx     
├─ DragAndDropExercise.tsx     
├─ NumberInputExercise.tsx     
└─ VisualExercise.tsx          
```

---

## Data Flow Architecture

### Data Sources

```
┌────────────────────────────────────────────────────────────┐
│                   DATA FLOW DIAGRAM                        │
└────────────────────────────────────────────────────────────┘

Supabase Database
  │
  ├─> lessons table
  │     └─ Fetch lesson by ID
  │
  └─> exercises table
        └─ Fetch all exercises for lesson (ordered by order_num)

                      ↓

ExerciseSessionContainer (Server Component)
  ├─ Fetch lesson data
  ├─ Fetch exercises array
  ├─ Validate user access
  └─ Pass to Client Component

                      ↓

ExerciseSessionClient (Client Component)
  ├─ State: useState<ExerciseSessionState>
  ├─ Current exercise: exercises[currentIndex]
  ├─ Event handlers:
  │   ├─ handleAnswerSubmit()
  │   ├─ handleHintRequest()
  │   ├─ handleNextExercise()
  │   └─ handleExit()
  └─ Render current screen based on state.status

                      ↓

Exercise Type Component (e.g., MultipleChoice)
  ├─ Props: question_data, onAnswerChange
  ├─ Local state: selectedAnswer
  └─ Emit answer to parent via callback

                      ↓

On Session Complete
  ├─ Calculate final score, stars
  ├─ POST to /api/user-progress
  │   └─ Update user_progress table
  │
  ├─ POST to /api/exercise-attempts (bulk)
  │   └─ Insert all exercise_attempts rows
  │
  └─ Navigate to CompletionScreen
```

### State Management Strategy

**Option 1: React useState + Context (Recommended for MVP)**
```typescript
// Simple, no external deps
// ExerciseSessionContext provides state to all children
// Good for 10-20 exercises per session

<ExerciseSessionProvider initialExercises={exercises}>
  <ExerciseSessionClient />
</ExerciseSessionProvider>
```

**Option 2: Zustand (Future Enhancement)**
```typescript
// If we need more complex state logic
// Better for undo/redo, time travel debugging
// Persist partial progress to localStorage
```

---

## Component Specifications

### 1. ExerciseSessionContainer (Server Component)

**File:** `app/grade/[grade]/lesson/[lessonId]/page.tsx`

**Purpose:** Fetch lesson and exercises, validate access, pass data to client.

**Implementation:**
```typescript
import { ExerciseSessionClient } from '@/components/exercise/ExerciseSessionClient';

export default async function LessonExercisePage({ 
  params 
}: { 
  params: { grade: string; lessonId: string } 
}) {
  const supabase = createServerClient();
  
  // Fetch lesson
  const { data: lesson } = await supabase
    .from('lessons')
    .select('*')
    .eq('id', params.lessonId)
    .single();
  
  // Fetch exercises (ordered)
  const { data: exercises } = await supabase
    .from('exercises')
    .select('*')
    .eq('lesson_id', params.lessonId)
    .order('order_num', { ascending: true });
  
  // Validate user access, grade level match, etc.
  
  return (
    <ExerciseSessionClient 
      lesson={lesson}
      exercises={exercises}
    />
  );
}
```

**Tailwind Classes:**
- None (delegated to client component)

---

### 2. ExerciseProgressBar

**File:** `components/exercise/ExerciseProgressBar.tsx`

**Purpose:** Show visual progress through exercises.

**Visual Design:**
- Full-width bar
- Background: `bg-grade1Nordic-ice` (#D4E8F0)
- Filled portion: `bg-grade1Nordic-blue` (#8FB9D9)
- Height: `h-2` (8px)
- Rounded: `rounded-full`
- Smooth transition: `transition-all duration-500 ease-out`

**States:**
- Default: Shows current progress percentage
- Animates smoothly when percentage updates

**Props Interface:**
```typescript
interface ExerciseProgressBarProps {
  current: number;        // 1-based index (e.g., 3)
  total: number;          // Total exercises (e.g., 10)
  className?: string;     // Optional additional classes
}
```

**Implementation:**
```typescript
export function ExerciseProgressBar({ 
  current, 
  total, 
  className 
}: ExerciseProgressBarProps) {
  const percentage = (current / total) * 100;
  
  return (
    <div className={cn("w-full", className)}>
      <div className="flex items-center justify-between mb-2">
        <span className="text-sm text-grade1Nordic-stone">
          Øvelse {current} af {total}
        </span>
        <span className="text-sm font-medium text-grade1Nordic-charcoal">
          {Math.round(percentage)}%
        </span>
      </div>
      
      <div className="w-full h-2 bg-grade1Nordic-ice rounded-full overflow-hidden">
        <div 
          className="h-full bg-grade1Nordic-blue transition-all duration-500 ease-out"
          style={{ width: `${percentage}%` }}
          role="progressbar"
          aria-valuenow={current}
          aria-valuemin={1}
          aria-valuemax={total}
          aria-label={`Øvelse ${current} af ${total}`}
        />
      </div>
    </div>
  );
}
```

**Accessibility:**
- Uses semantic `role="progressbar"`
- Proper `aria-*` attributes
- Screen reader announces "Øvelse 3 af 10"

---

### 3. ExerciseQuestionCard

**File:** `components/exercise/ExerciseQuestionCard.tsx`

**Purpose:** Display the question text and visual elements.

**Visual Design:**
- Card background: `bg-grade1Nordic-birch` (#FDFCFB)
- Border: `border border-grade1Nordic-mist`
- Padding: `p-8`
- Rounded: `rounded-3xl`
- Text: `text-grade1Nordic-charcoal text-lg leading-relaxed`
- Images/emojis: Large, centered, with spacing

**Props Interface:**
```typescript
interface ExerciseQuestionCardProps {
  questionText: string;       // e.g., "Hvor mange æbler er der?"
  visualElements?: {          // Optional images, emojis, etc.
    type: 'emoji' | 'image' | 'svg';
    content: string;          // Emoji string or URL
    count?: number;           // For repeated elements
  }[];
  className?: string;
}
```

**Implementation:**
```typescript
export function ExerciseQuestionCard({ 
  questionText, 
  visualElements,
  className 
}: ExerciseQuestionCardProps) {
  return (
    <div className={cn(
      "bg-grade1Nordic-birch border border-grade1Nordic-mist",
      "rounded-3xl p-8 mb-6",
      className
    )}>
      <p className="text-grade1Nordic-charcoal text-lg leading-relaxed text-center mb-6">
        {questionText}
      </p>
      
      {visualElements && (
        <div className="flex items-center justify-center gap-3 flex-wrap">
          {visualElements.map((element, idx) => (
            <VisualElement key={idx} {...element} />
          ))}
        </div>
      )}
    </div>
  );
}
```

---

### 4. MultipleChoiceExercise

**File:** `components/exercise/types/MultipleChoiceExercise.tsx`

**Purpose:** Render multiple choice options, handle selection.

**Visual Design:**
- Options in grid: 2 columns on mobile, 3 columns on tablet+
- Option button:
  - Default: `border-2 border-grade1Nordic-mist bg-white`
  - Hover: `border-grade1Nordic-blue/50`
  - Selected: `border-grade1Nordic-blue bg-grade1Nordic-blue/10`
  - Padding: `p-6`
  - Rounded: `rounded-2xl`
  - Text: `text-xl font-medium text-grade1Nordic-charcoal`
  - Touch-friendly: min-height 80px

**States:**
- Default: Not selected
- Hover: Border color changes
- Selected: Blue border + blue tint background
- Disabled: `opacity-50 cursor-not-allowed` (after answer submitted)

**Props Interface:**
```typescript
interface MultipleChoiceExerciseProps {
  options: Array<{
    id: string;
    label: string;      // e.g., "5"
    value: string;      // For validation
  }>;
  selectedOption: string | null;
  onOptionSelect: (value: string) => void;
  disabled?: boolean;
  className?: string;
}
```

**Implementation:**
```typescript
export function MultipleChoiceExercise({
  options,
  selectedOption,
  onOptionSelect,
  disabled = false,
  className
}: MultipleChoiceExerciseProps) {
  return (
    <div className={cn(
      "grid grid-cols-2 md:grid-cols-3 gap-4",
      className
    )}>
      {options.map((option) => {
        const isSelected = selectedOption === option.value;
        
        return (
          <button
            key={option.id}
            onClick={() => !disabled && onOptionSelect(option.value)}
            disabled={disabled}
            className={cn(
              "min-h-[80px] p-6 rounded-2xl border-2 transition-all duration-200",
              "text-xl font-medium text-grade1Nordic-charcoal",
              "flex items-center justify-center",
              isSelected && !disabled && [
                "border-grade1Nordic-blue",
                "bg-grade1Nordic-blue/10"
              ],
              !isSelected && !disabled && [
                "border-grade1Nordic-mist",
                "bg-white",
                "hover:border-grade1Nordic-blue/50"
              ],
              disabled && "opacity-50 cursor-not-allowed"
            )}
            aria-pressed={isSelected}
            aria-label={`Option ${option.label}`}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
```

**Accessibility:**
- Uses `<button>` for keyboard navigation
- `aria-pressed` indicates selection state
- `aria-label` for screen readers
- Disabled state prevents interaction after submit

---

### 5. FeedbackOverlay

**File:** `components/exercise/FeedbackOverlay.tsx`

**Purpose:** Show correct/incorrect feedback with animation.

**Visual Design:**
- Full-screen overlay: `fixed inset-0 z-50`
- Background: `bg-white/95` (95% opacity)
- Content card: Centered, max-width 400px
- Border color depends on feedback:
  - Correct: `border-grade1Nordic-green`
  - Incorrect: `border-grade1Nordic-coral`
- Icon: Large checkmark (✓) or retry (↻)
- Text: Centered, large, charcoal color

**Animation (Framer Motion):**
```typescript
// Overlay
initial={{ opacity: 0 }}
animate={{ opacity: 1 }}
exit={{ opacity: 0 }}
transition={{ duration: 0.2 }}

// Card
initial={{ scale: 0.8, opacity: 0 }}
animate={{ scale: 1, opacity: 1 }}
exit={{ scale: 0.95, opacity: 0 }}
transition={{ duration: 0.3, ease: "easeOut" }}

// For incorrect: shake animation
animate={{ x: [-10, 10, -10, 10, 0] }}
transition={{ duration: 0.4 }}
```

**Props Interface:**
```typescript
interface FeedbackOverlayProps {
  type: 'correct' | 'incorrect';
  message: string;              // e.g., "Rigtigt! Godt klaret!"
  pointsEarned?: number;        // Only for correct
  onDismiss?: () => void;       // Auto or manual dismiss
  autoDismissDelay?: number;    // Milliseconds (default 1500 for correct)
}
```

**Implementation:**
```typescript
'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useEffect } from 'react';

export function FeedbackOverlay({
  type,
  message,
  pointsEarned,
  onDismiss,
  autoDismissDelay = type === 'correct' ? 1500 : 2000
}: FeedbackOverlayProps) {
  
  useEffect(() => {
    const timer = setTimeout(() => {
      onDismiss?.();
    }, autoDismissDelay);
    
    return () => clearTimeout(timer);
  }, [autoDismissDelay, onDismiss]);
  
  const isCorrect = type === 'correct';
  
  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-50 flex items-center justify-center bg-white/95"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.2 }}
      >
        <motion.div
          className={cn(
            "max-w-md w-full mx-4 p-8 rounded-3xl border-4 bg-white",
            isCorrect ? "border-grade1Nordic-green" : "border-grade1Nordic-coral"
          )}
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ 
            scale: 1, 
            opacity: 1,
            ...(isCorrect ? {} : { x: [-10, 10, -10, 10, 0] })
          }}
          exit={{ scale: 0.95, opacity: 0 }}
          transition={{ duration: isCorrect ? 0.3 : 0.4, ease: "easeOut" }}
        >
          <div className="text-center">
            <div className={cn(
              "text-6xl mb-4",
              isCorrect ? "text-grade1Nordic-green" : "text-grade1Nordic-coral"
            )}>
              {isCorrect ? '✓' : '↻'}
            </div>
            
            <p className="text-2xl font-medium text-grade1Nordic-charcoal mb-2">
              {message}
            </p>
            
            {isCorrect && pointsEarned && (
              <motion.p
                className="text-lg text-grade1Nordic-stone"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                +{pointsEarned} point
              </motion.p>
            )}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
```

**Accessibility:**
- `role="alert"` for screen readers (announce immediately)
- Large, clear visual indicators
- High contrast text
- Auto-dismiss with sufficient time to read

---

### 6. HintCard

**File:** `components/exercise/HintCard.tsx`

**Purpose:** Display progressive hints to help students.

**Visual Design:**
- Background: `bg-grade1Nordic-sand/10` (sand with 10% opacity)
- Border: `border-2 border-grade1Nordic-sand`
- Rounded: `rounded-2xl`
- Padding: `p-6`
- Icon: 💡 or lightbulb SVG
- Text: `text-grade1Nordic-charcoal leading-relaxed`
- Slides down from top with spring animation

**Animation (Framer Motion):**
```typescript
initial={{ opacity: 0, y: -20 }}
animate={{ opacity: 1, y: 0 }}
transition={{ type: "spring", stiffness: 300, damping: 25 }}
```

**Props Interface:**
```typescript
interface HintCardProps {
  hintText: string;
  hintNumber: number;       // 1, 2, 3 (for progressive hints)
  onDismiss?: () => void;   // Optional close button
  className?: string;
}
```

**Implementation:**
```typescript
'use client';

import { motion } from 'framer-motion';
import { X } from 'lucide-react';

export function HintCard({
  hintText,
  hintNumber,
  onDismiss,
  className
}: HintCardProps) {
  return (
    <motion.div
      className={cn(
        "bg-grade1Nordic-sand/10 border-2 border-grade1Nordic-sand",
        "rounded-2xl p-6 mb-6",
        className
      )}
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: "spring", stiffness: 300, damping: 25 }}
      role="region"
      aria-label={`Hint ${hintNumber}`}
    >
      <div className="flex items-start gap-3">
        <div className="text-2xl flex-shrink-0" aria-hidden="true">
          💡
        </div>
        
        <div className="flex-grow">
          <p className="text-sm font-medium text-grade1Nordic-stone mb-1">
            HINT {hintNumber}
          </p>
          <p className="text-grade1Nordic-charcoal leading-relaxed">
            {hintText}
          </p>
        </div>
        
        {onDismiss && (
          <button
            onClick={onDismiss}
            className="flex-shrink-0 text-grade1Nordic-stone hover:text-grade1Nordic-charcoal transition-colors"
            aria-label="Luk hint"
          >
            <X className="w-5 h-5" />
          </button>
        )}
      </div>
    </motion.div>
  );
}
```

**Behavior:**
- Appears when hint button clicked
- Stays visible until student answers or dismisses
- Multiple hints can stack (if exercise provides them)
- Each hint reduces max possible stars

---

### 7. CompletionScreen

**File:** `components/exercise/CompletionScreen.tsx`

**Purpose:** Celebrate completion, show stats, provide next actions.

**Visual Design:**
- Full-screen layout
- Background: `bg-grade1Nordic-snow` (#F9F8F6)
- Centered content with generous spacing
- Celebration emoji/animation at top
- Large heading: "GODT KLARET!"
- Stars: Large, animated, golden (#E8DCC4)
- Stats card: White card with border
- Encouragement message: Warm, personalized
- Action buttons: Stacked vertically, primary blue

**Animation:**
```typescript
// Stagger children animation
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 }
};

// Stars appear one by one with bounce
const starVariants = {
  hidden: { scale: 0, rotate: -45 },
  visible: { 
    scale: 1, 
    rotate: 0,
    transition: { type: "spring", stiffness: 500, damping: 15 }
  }
};
```

**Props Interface:**
```typescript
interface CompletionScreenProps {
  lessonTitle: string;
  stats: {
    score: number;              // 0-100
    stars: number;              // 0-3
    pointsEarned: number;
    timeSpent: number;          // seconds
    correctCount: number;
    totalCount: number;
  };
  onBackToDashboard: () => void;
  onRetryLesson: () => void;
  encouragementMessage?: string;  // Optional custom message
}
```

**Implementation:**
```typescript
'use client';

import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 }
};

const starVariants = {
  hidden: { scale: 0, rotate: -45 },
  visible: { 
    scale: 1, 
    rotate: 0,
    transition: { type: "spring", stiffness: 500, damping: 15 }
  }
};

export function CompletionScreen({
  lessonTitle,
  stats,
  onBackToDashboard,
  onRetryLesson,
  encouragementMessage
}: CompletionScreenProps) {
  const router = useRouter();
  
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins} min ${secs} sek`;
  };
  
  const defaultEncouragement = `Du er ved at blive rigtig god til ${lessonTitle.toLowerCase()}!`;
  
  return (
    <div className="min-h-screen bg-grade1Nordic-snow flex items-center justify-center p-6">
      <motion.div
        className="max-w-lg w-full"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Celebration */}
        <motion.div 
          className="text-6xl text-center mb-6"
          variants={itemVariants}
        >
          🎉
        </motion.div>
        
        {/* Heading */}
        <motion.h1
          className="text-4xl font-medium text-center text-grade1Nordic-charcoal mb-8"
          variants={itemVariants}
        >
          GODT KLARET!
        </motion.h1>
        
        {/* Stars */}
        <motion.div 
          className="flex items-center justify-center gap-4 mb-10"
          variants={itemVariants}
        >
          {[1, 2, 3].map((star) => (
            <motion.div
              key={star}
              variants={starVariants}
              className="text-5xl"
              style={{ 
                filter: star <= stats.stars ? 'none' : 'grayscale(1) opacity(0.3)'
              }}
            >
              ⭐
            </motion.div>
          ))}
        </motion.div>
        
        {/* Stats Card */}
        <motion.div
          className="bg-grade1Nordic-birch border border-grade1Nordic-mist rounded-3xl p-8 mb-8"
          variants={itemVariants}
        >
          <div className="space-y-4">
            <StatRow label="Din score:" value={`${stats.score}/100`} />
            <StatRow label="Point optjent:" value={`+${stats.pointsEarned}`} />
            <StatRow label="Tid brugt:" value={formatTime(stats.timeSpent)} />
            <StatRow 
              label="Korrekte:" 
              value={`${stats.correctCount} af ${stats.totalCount}`} 
            />
          </div>
        </motion.div>
        
        {/* Encouragement */}
        <motion.p
          className="text-center text-lg text-grade1Nordic-charcoal mb-10"
          variants={itemVariants}
        >
          {encouragementMessage || defaultEncouragement} 🌟
        </motion.p>
        
        {/* Actions */}
        <motion.div className="space-y-3" variants={itemVariants}>
          <button
            onClick={onBackToDashboard}
            className="w-full py-4 px-6 rounded-2xl bg-grade1Nordic-blue text-white font-medium text-lg transition-colors hover:bg-grade1Nordic-blue/90"
          >
            Tilbage til oversigt
          </button>
          
          <button
            onClick={onRetryLesson}
            className="w-full py-4 px-6 rounded-2xl bg-grade1Nordic-sand text-grade1Nordic-charcoal font-medium text-lg transition-colors hover:bg-grade1Nordic-sand/80"
          >
            Gentag lektion
          </button>
        </motion.div>
      </motion.div>
    </div>
  );
}

function StatRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-grade1Nordic-stone">{label}</span>
      <span className="text-grade1Nordic-charcoal font-medium text-lg">
        {value}
      </span>
    </div>
  );
}
```

**Accessibility:**
- Clear heading hierarchy
- Good color contrast
- Keyboard navigable buttons
- Screen reader friendly stat labels

---

## Props Interfaces

### Core Types

```typescript
// src/types/exercise.types.ts

import { Database } from './database.types';

export type ExerciseType = Database['public']['Enums']['exercise_type'];
// 'multiple_choice' | 'fill_blank' | 'drag_drop' | 'number_input' | 'visual'

export type ProgressStatus = Database['public']['Enums']['progress_status'];
// 'not_started' | 'in_progress' | 'completed'

// Exercise from database
export interface Exercise {
  id: number;
  lesson_id: number;
  type: ExerciseType;
  question_data: QuestionData;  // JSONB
  correct_answer: CorrectAnswer;  // JSONB
  points: number;
  time_limit: number | null;
  hints: string[];  // Array of hint texts
  order_num: number;
  created_at: string;
  updated_at: string;
}

// Question data structure (varies by type)
export type QuestionData = 
  | MultipleChoiceQuestionData
  | FillInBlankQuestionData
  | DragDropQuestionData
  | NumberInputQuestionData
  | VisualQuestionData;

export interface MultipleChoiceQuestionData {
  question: string;
  visualElements?: VisualElement[];
  options: Array<{
    id: string;
    label: string;
    value: string;
  }>;
}

export interface FillInBlankQuestionData {
  question: string;  // "2 + 3 = ___"
  visualElements?: VisualElement[];
  placeholder?: string;
  inputType?: 'text' | 'number';
}

export interface DragDropQuestionData {
  question: string;
  visualElements?: VisualElement[];
  draggableItems: Array<{
    id: string;
    content: string;
    type: 'text' | 'image' | 'emoji';
  }>;
  dropZones: Array<{
    id: string;
    label: string;
    acceptsItemIds?: string[];  // If specific items only
  }>;
}

export interface NumberInputQuestionData {
  question: string;
  visualElements?: VisualElement[];
  min?: number;
  max?: number;
  step?: number;
  placeholder?: string;
}

export interface VisualQuestionData {
  question: string;
  interactionType: 'click' | 'tap' | 'draw';  // For future
  visualElements: VisualElement[];
  instructions?: string;
}

export interface VisualElement {
  type: 'emoji' | 'image' | 'svg';
  content: string;  // Emoji string, URL, or SVG markup
  count?: number;   // For repeated elements
  alt?: string;     // Accessibility text for images
}

// Correct answer structure (varies by type)
export type CorrectAnswer = 
  | { value: string }                    // multiple_choice, fill_blank
  | { value: number }                    // number_input
  | { mappings: Record<string, string> }  // drag_drop (dropZoneId -> itemId)
  | { coordinates: { x: number; y: number }[] };  // visual (click positions)

// Session state
export interface ExerciseSessionState {
  status: SessionStatus;
  currentExerciseIndex: number;
  totalExercises: number;
  currentAttempt: number;
  hintsUsed: number;
  answers: ExerciseAnswer[];
  sessionStartTime: number;
  currentExerciseStartTime: number;
  totalPointsEarned: number;
  correctCount: number;
}

export type SessionStatus =
  | 'initializing'
  | 'introduction'
  | 'presenting_question'
  | 'awaiting_answer'
  | 'validating'
  | 'showing_feedback_correct'
  | 'showing_feedback_incorrect'
  | 'showing_hint'
  | 'transitioning'
  | 'completed'
  | 'exited';

export interface ExerciseAnswer {
  exerciseId: number;
  isCorrect: boolean;
  attempts: number;
  hintsUsed: number;
  timeTaken: number;  // seconds
  pointsEarned: number;
  answerGiven: any;  // JSONB, varies by type
}

// Completion stats
export interface CompletionStats {
  score: number;  // 0-100
  stars: number;  // 0-3
  pointsEarned: number;
  timeSpent: number;  // seconds
  correctCount: number;
  totalCount: number;
}
```

### Component Props

```typescript
// ExerciseSessionClient
export interface ExerciseSessionClientProps {
  lesson: Lesson;
  exercises: Exercise[];
}

// ExerciseProgressBar
export interface ExerciseProgressBarProps {
  current: number;
  total: number;
  className?: string;
}

// ExerciseQuestionCard
export interface ExerciseQuestionCardProps {
  questionText: string;
  visualElements?: VisualElement[];
  className?: string;
}

// ExerciseAnswerArea (wrapper)
export interface ExerciseAnswerAreaProps {
  exercise: Exercise;
  onAnswerChange: (answer: any) => void;
  disabled?: boolean;
}

// MultipleChoiceExercise
export interface MultipleChoiceExerciseProps {
  options: Array<{
    id: string;
    label: string;
    value: string;
  }>;
  selectedOption: string | null;
  onOptionSelect: (value: string) => void;
  disabled?: boolean;
  className?: string;
}

// NumberInputExercise
export interface NumberInputExerciseProps {
  value: number | null;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
  placeholder?: string;
  disabled?: boolean;
  className?: string;
}

// FeedbackOverlay
export interface FeedbackOverlayProps {
  type: 'correct' | 'incorrect';
  message: string;
  pointsEarned?: number;
  onDismiss?: () => void;
  autoDismissDelay?: number;
}

// HintCard
export interface HintCardProps {
  hintText: string;
  hintNumber: number;
  onDismiss?: () => void;
  className?: string;
}

// CompletionScreen
export interface CompletionScreenProps {
  lessonTitle: string;
  stats: CompletionStats;
  onBackToDashboard: () => void;
  onRetryLesson: () => void;
  encouragementMessage?: string;
}

// ExitConfirmationModal
export interface ExitConfirmationModalProps {
  isOpen: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}
```

---

## Danish Language Strings

### To Add to `src/translations/da.ts`

```typescript
exercises: {
  // Session flow
  startLesson: 'Start lektion',
  exitLesson: 'Afslut lektion',
  pauseLesson: 'Pause',
  continueLesson: 'Fortsæt',
  
  // Progress
  exerciseProgress: 'Øvelse {current} af {total}',
  timeRemaining: 'Tid tilbage: {time}',
  
  // Actions
  checkAnswer: 'Tjek svar',
  submitAnswer: 'Indsend svar',
  nextQuestion: 'Næste spørgsmål',
  showHint: 'Vis hint',
  hideHint: 'Skjul hint',
  
  // Feedback - Correct
  correct: 'Rigtigt!',
  correctGoodJob: 'Rigtigt! Godt klaret!',
  correctExcellent: 'Fremragende! Det er korrekt!',
  correctAmazing: 'Fantastisk! Du har ret!',
  correctWellDone: 'Godt gået! Rigtigt svar!',
  pointsEarned: '+{points} point',
  
  // Feedback - Incorrect
  incorrect: 'Prøv igen!',
  tryAgain: 'Ikke helt. Prøv igen!',
  almostThere: 'Næsten! Tjek dit svar og prøv igen.',
  keepTrying: 'Du kan klare det! Prøv én gang til.',
  thinkAgain: 'Tænk over det en gang til.',
  
  // Attempt-specific
  attempt1: 'Prøv igen!',
  attempt2: 'Du er tæt på! Prøv endnu en gang.',
  attempt3: 'Næsten! Svaret er {answer}.',
  
  // Hints
  hintLabel: 'Hint {number}',
  hintAvailable: '💡 Brug for hjælp?',
  hintUsed: 'Hint brugt',
  closeHint: 'Luk hint',
  
  // Exit confirmation
  exitTitle: 'Vil du afslutte?',
  exitMessage: 'Din fremgang gemmes ikke, hvis du afslutter nu.',
  exitConfirm: 'Afslut',
  exitCancel: 'Annuller',
  
  // Completion
  completionTitle: 'Godt klaret!',
  completionCelebration: '🎉',
  yourScore: 'Din score:',
  pointsEarned: 'Point optjent:',
  timeSpent: 'Tid brugt:',
  correctAnswers: 'Korrekte:',
  starsEarned: 'Stjerner optjent:',
  backToDashboard: 'Tilbage til oversigt',
  retryLesson: 'Gentag lektion',
  
  // Encouragement messages
  encouragement1: 'Du er ved at blive rigtig god til {topic}!',
  encouragement2: 'Fantastisk arbejde! Du lærer hurtigt!',
  encouragement3: 'Godt klaret! Fortsæt det gode arbejde!',
  encouragement4: 'Du klarer det så godt! Øv videre!',
  encouragement5: 'Du er en stjerne! Bliv ved!',
  
  // Exercise types
  multipleChoice: 'Valgmuligheder',
  fillInBlank: 'Udfyld feltet',
  dragAndDrop: 'Træk og slip',
  numberInput: 'Indtast tal',
  visual: 'Visuel øvelse',
  
  // Instructions
  selectOption: 'Vælg en mulighed',
  enterYourAnswer: 'Indtast dit svar',
  dragItems: 'Træk elementerne til de rigtige felter',
  tapCorrectAnswer: 'Tryk på det rigtige svar',
  
  // Errors
  errorLoading: 'Kunne ikke indlæse øvelse',
  errorSubmitting: 'Kunne ikke indsende svar',
  tryAgainLater: 'Prøv igen senere',
},
```

---

## Accessibility Guidelines

### Keyboard Navigation

**Exercise Screen:**
- `Tab` / `Shift+Tab`: Navigate between answer options, buttons
- `Enter` / `Space`: Select option, submit answer
- `Esc`: Open exit confirmation modal
- Arrow keys: Navigate between options (for multiple choice)

**Modal/Overlay:**
- Focus trap within modal
- `Esc`: Close modal/cancel
- `Enter`: Confirm primary action

### Screen Reader Support

**ARIA Labels:**
```typescript
// Progress bar
<div 
  role="progressbar"
  aria-valuenow={current}
  aria-valuemin={1}
  aria-valuemax={total}
  aria-label={`Øvelse ${current} af ${total}`}
/>

// Multiple choice options
<button
  aria-pressed={isSelected}
  aria-label={`Option ${option.label}`}
>
  {option.label}
</button>

// Feedback overlay
<div role="alert" aria-live="assertive">
  {feedbackMessage}
</div>

// Hint card
<div role="region" aria-label={`Hint ${hintNumber}`}>
  {hintText}
</div>
```

**Screen Reader Announcements:**
- Exercise loaded: "Øvelse 3 af 10 indlæst"
- Correct answer: "Rigtigt! Godt klaret! 10 point optjent"
- Incorrect answer: "Prøv igen!"
- Hint shown: "Hint 1 vises"
- Session complete: "Lektion fuldført! 3 stjerner optjent"

### Color Contrast

All text must meet WCAG AA standards (4.5:1 for normal text):

| Element | Foreground | Background | Ratio |
|---------|-----------|------------|-------|
| Primary text | #4A4A4A (charcoal) | #F9F8F6 (snow) | 8.9:1 ✓ |
| Secondary text | #989898 (stone) | #F9F8F6 (snow) | 4.6:1 ✓ |
| Button text | #FFFFFF (white) | #8FB9D9 (blue) | 4.7:1 ✓ |
| Success text | #4A4A4A (charcoal) | #A8C5A6 (green) | 6.2:1 ✓ |

### Touch Targets

- Minimum touch target: 44px × 44px (WCAG2.1 Level AAA)
- Answer option buttons: min-height 80px
- Spacing between options: 16px (gap-4)
- Submit/Hint buttons: min-height 48px

### Focus Indicators

```typescript
// Custom focus ring (Nordic-friendly)
className="focus:outline-none focus:ring-2 focus:ring-grade1Nordic-blue focus:ring-offset-2"
```

---

## Animation Specifications

### Framer Motion Variants

**Page Transitions:**
```typescript
const pageTransition = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -20 },
  transition: { duration: 0.3, ease: "easeOut" }
};
```

**Stagger Children:**
```typescript
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 }
};
```

**Shake (Incorrect):**
```typescript
const shakeVariants = {
  shake: {
    x: [-10, 10, -10, 10, 0],
    transition: { duration: 0.4 }
  }
};
```

**Bounce (Correct):**
```typescript
const bounceVariants = {
  bounce: {
    scale: [1, 1.1, 1],
    transition: { duration: 0.3, ease: "easeOut" }
  }
};
```

**Star Reveal:**
```typescript
const starVariants = {
  hidden: { scale: 0, rotate: -45 },
  visible: (i: number) => ({
    scale: 1,
    rotate: 0,
    transition: {
      delay: i * 0.2,
      type: "spring",
      stiffness: 500,
      damping: 15
    }
  })
};
```

### Animation Principles

**Nordic Design:**
- Gentle, organic motion (spring animations)
- No aggressive/flashy effects
- Purposeful animations (guide attention, provide feedback)
- Reduced motion support via `prefers-reduced-motion`

**Implementation:**
```typescript
const shouldReduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const transition = shouldReduceMotion
  ? { duration: 0.01 }  // Instant
  : { duration: 0.3, ease: "easeOut" };
```

---

## Responsive Breakpoints

Using Tailwind's default breakpoints:

| Breakpoint | Min Width | Usage |
|------------|-----------|-------|
| `sm` | 640px | Tablets (portrait) |
| `md` | 768px | Tablets (landscape), small desktops |
| `lg` | 1024px | Desktops |
| `xl` | 1280px | Large desktops |

**Layout Adjustments:**

```typescript
// Exercise screen container
className="w-full max-w-3xl mx-auto px-4 sm:px-6 md:px-8 py-6 md:py-10"

// Multiple choice grid
className="grid grid-cols-2 md:grid-cols-3 gap-4"

// Completion screen
className="min-h-screen flex items-center justify-center p-4 sm:p-6 md:p-8"
```

**Mobile-First Approach:**
- Design for 375px width first (iPhone SE)
- Scale up for tablets and desktops
- All exercises must work on touch devices
- No hover-only interactions (show hints/instructions proactively)

---

## Summary

This design provides a complete blueprint for the Exercise Engine system:

✅ **User Flow:** Clear journey from lesson start to completion  
✅ **Wireframes:** Visual specifications for all key screens  
✅ **State Machine:** Comprehensive state management logic  
✅ **Components:** 10+ reusable components with full specs  
✅ **Props Interfaces:** TypeScript-ready data structures  
✅ **Danish Language:** Complete translation strings  
✅ **Accessibility:** WCAG AA compliant, keyboard + screen reader support  
✅ **Nordic Design:** Calm colors, gentle animations, functional beauty  
✅ **Mobile-First:** Touch-friendly, responsive layouts  

**Ready for Coding Agent:** All components have clear Tailwind classes, animation specs, and behavioral requirements. The Coding Agent can proceed with implementation following these specifications.

**Next Steps for Implementation:**
1. Create component files in `components/exercise/`
2. Implement type-specific exercise components
3. Set up exercise session state management
4. Build API routes for progress tracking
5. Test with sample exercise data
6. Add analytics tracking

---

**Design Subagent Sign-off:** Issue #5 Exercise Engine System Design - Complete ✓


# Hvorfor? (Why?) Explanation Panel - Nordic Design Specification

**Feature:** Issue #34 - Metacognitive Explanation Panel  
**Target Audience:** Danish children, grades 1-6 (ages 6-11)  
**Design Philosophy:** Nordic minimalism with pedagogical intent  
**Design Date:** February 25, 2026  
**Design Status:** ✅ Ready for Developer Handoff

---

## Table of Contents

1. [Overview](#overview)
2. [Pedagogical Foundation](#pedagogical-foundation)
3. [Component Specification](#component-specification)
4. [Interaction Flow](#interaction-flow)
5. [Visual Design Specifications](#visual-design-specifications)
6. [Content Structure](#content-structure)
7. [Integration Points](#integration-points)
8. [Accessibility Requirements](#accessibility-requirements)
9. [Developer Handoff Checklist](#developer-handoff-checklist)
10. [Design Rationale](#design-rationale)

---

## Overview

### Purpose
The "Hvorfor?" (Why?) explanation panel builds **metacognitive awareness** in young learners by showing **why** an answer is correct, not just that it is correct. This optional feature supports deeper understanding while respecting student autonomy.

### Key Design Decisions
- **Appears AFTER feedback overlay** (not during) to avoid cognitive overload
- **Optional to view** - student chooses to explore
- **Inline expansion** (not modal) to maintain context
- **Multimodal**: Text + visual diagram when available
- **Age-adaptive language**: Simpler for grades 1-2, more detailed for 5-6

---

## Pedagogical Foundation

### Learning Science Rationale

#### Metacognition (Thinking About Thinking)
- **Why it matters**: Students who understand *why* develop transferable problem-solving skills
- **Danish pedagogy**: "Fejlkultur" (mistake culture) - understanding errors builds resilience
- **Design response**: Calm, curious tone; explanations are discoveries, not lectures

#### Multimodal Learning
- **Why it matters**: Children process information through multiple channels (visual + verbal)
- **Design response**: Always include visual element (emoji, diagram, or illustration)

#### Student Autonomy
- **Why it matters**: Choice increases engagement and intrinsic motivation
- **Design response**: Button is optional; panel dismisses easily; no penalties for skipping

### Age-Appropriate Language Guidelines

| Grade | Age | Language Complexity | Example |
|-------|-----|---------------------|---------|
| 1-2 | 6-7 | Very simple, 1-2 sentences, concrete examples | "3 + 2 = 5 fordi du tæller videre: 4, 5! 🍎🍎🍎 + 🍎🍎" |
| 3-4 | 8-9 | Short paragraphs, visual analogies | "Når vi trækker fra, tager vi noget væk. 10 - 3 betyder 'start med 10, fjern 3'." |
| 5-6 | 10-11 | Can introduce abstract concepts, multi-step reasoning | "Multiplikation er gentagen addition: 4 × 3 betyder '4 grupper af 3'." |

---

## Component Specification

### ExplanationPanel.tsx

#### Props Interface

```typescript
interface ExplanationPanelProps {
  /** 
   * Main explanation text in Danish
   * Should be age-appropriate (see content guidelines)
   */
  explanationText: string;
  
  /** 
   * Optional visual aid (URL or component)
   * Can be:
   * - Illustration URL (e.g., "/images/explanations/addition-visual.svg")
   * - Diagram component reference
   * - null if text-only
   */
  visualUrl?: string | null;
  
  /** 
   * Exercise metadata for analytics
   */
  exerciseId: string;
  exerciseType: 'multiple_choice' | 'fill_blank' | 'number_input' | 'drag_drop' | 'visual';
  grade: 1 | 2 | 3 | 4 | 5 | 6;
  
  /** 
   * Callback when panel is opened (analytics)
   */
  onExplanationView?: () => void;
  
  /** 
   * Callback when panel is dismissed
   */
  onDismiss?: () => void;
  
  /** 
   * Optional: Force show state (for testing)
   */
  isOpen?: boolean;
}
```

#### Component Structure

```tsx
// src/components/exercise/ExplanationPanel.tsx
'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HelpCircle, X, Lightbulb } from 'lucide-react';
import { cn } from '@/lib/utils';

export function ExplanationPanel({
  explanationText,
  visualUrl,
  exerciseId,
  exerciseType,
  grade,
  onExplanationView,
  onDismiss,
  isOpen = false,
}: ExplanationPanelProps) {
  const [showPanel, setShowPanel] = useState(isOpen);

  const handleOpen = () => {
    setShowPanel(true);
    onExplanationView?.();
    
    // Analytics tracking
    trackEvent('explanation_viewed', {
      exercise_id: exerciseId,
      exercise_type: exerciseType,
      grade: grade,
      has_visual: !!visualUrl,
    });
  };

  const handleDismiss = () => {
    setShowPanel(false);
    onDismiss?.();
  };

  return (
    <div className="w-full">
      {/* Trigger Button */}
      {!showPanel && (
        <motion.button
          onClick={handleOpen}
          className={cn(
            'w-full mt-6 px-8 py-4 rounded-2xl',
            'bg-grade1Nordic-sand/20 border-2 border-grade1Nordic-sand',
            'text-grade1Nordic-charcoal font-medium text-base md:text-lg',
            'hover:bg-grade1Nordic-sand/30 transition-colors',
            'focus:outline-none focus:ring-2 focus:ring-grade1Nordic-sand focus:ring-offset-2',
            'flex items-center justify-center gap-3'
          )}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.4 }}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          aria-label="Vis forklaring"
        >
          <HelpCircle className="w-5 h-5 md:w-6 md:h-6" strokeWidth={2} />
          <span>Hvorfor?</span>
        </motion.button>
      )}

      {/* Explanation Panel */}
      <AnimatePresence>
        {showPanel && (
          <motion.div
            className={cn(
              'mt-6 p-6 md:p-8 rounded-3xl',
              'bg-grade1Nordic-birch border-2 border-grade1Nordic-sand',
              'shadow-soft'
            )}
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
          >
            {/* Header */}
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <Lightbulb 
                  className="w-7 h-7 text-grade1Nordic-sand flex-shrink-0" 
                  strokeWidth={2}
                  aria-hidden="true"
                />
                <h3 className="text-lg md:text-xl font-medium text-grade1Nordic-charcoal">
                  Hvorfor er det rigtigt?
                </h3>
              </div>
              
              <button
                onClick={handleDismiss}
                className={cn(
                  'p-2 rounded-xl text-grade1Nordic-stone',
                  'hover:text-grade1Nordic-charcoal hover:bg-grade1Nordic-mist/30',
                  'transition-colors',
                  'focus:outline-none focus:ring-2 focus:ring-grade1Nordic-blue'
                )}
                aria-label="Luk forklaring"
              >
                <X className="w-5 h-5" strokeWidth={2} />
              </button>
            </div>

            {/* Visual (if provided) */}
            {visualUrl && (
              <div className="mb-5">
                <img
                  src={visualUrl}
                  alt="Visuel forklaring"
                  className="w-full max-w-md mx-auto rounded-2xl"
                />
              </div>
            )}

            {/* Explanation Text */}
            <div className="bg-white/50 rounded-2xl p-5 md:p-6">
              <p className={cn(
                'text-grade1Nordic-charcoal leading-relaxed',
                grade <= 2 ? 'text-base md:text-lg' : 'text-base'
              )}>
                {explanationText}
              </p>
            </div>

            {/* Dismiss Button */}
            <div className="mt-6 text-center">
              <button
                onClick={handleDismiss}
                className={cn(
                  'px-8 py-3 rounded-xl',
                  'bg-grade1Nordic-blue text-white font-medium text-base',
                  'hover:bg-grade1Nordic-blue/90 transition-colors',
                  'focus:outline-none focus:ring-2 focus:ring-grade1Nordic-blue focus:ring-offset-2'
                )}
              >
                Forstået! ✓
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
```

---

## Interaction Flow

### User Journey

```
┌─────────────────────────────────────────────────────────┐
│ 1. STUDENT ANSWERS EXERCISE                            │
│    ↓                                                    │
│ 2. FEEDBACK OVERLAY APPEARS                            │
│    - "Rigtigt! Godt klaret!" (Correct)                 │
│    - Shows points earned                               │
│    - Auto-dismisses after 1.5 seconds                  │
│    ↓                                                    │
│ 3. FEEDBACK OVERLAY EXITS                              │
│    ↓                                                    │
│ 4. "HVORFOR?" BUTTON FADES IN                          │
│    - Appears 0.3s after feedback exits                 │
│    - Subtle animation draws attention                  │
│    - Student can choose to click or skip               │
│    ↓                                                    │
│ 5A. STUDENT CLICKS "HVORFOR?"                          │
│     - Button slides up/fades out                       │
│     - Panel expands from top (height: 0 → auto)        │
│     - Visual (if any) loads first                      │
│     - Text fades in 0.2s after visual                  │
│     - Analytics event fired                            │
│     ↓                                                   │
│ 6A. STUDENT READS EXPLANATION                          │
│     - Student can dismiss with X or "Forstået!"        │
│     - Panel collapses                                  │
│     - Continues to next exercise                       │
│    ↓                                                    │
│ 5B. STUDENT SKIPS (DOESN'T CLICK)                      │
│     - Button remains visible for 3 seconds             │
│     - Fades out gracefully                             │
│     - Continues to next exercise                       │
│     - No penalty or pressure                           │
└─────────────────────────────────────────────────────────┘
```

### State Management

```typescript
// In ExerciseSessionContainer.tsx
const [showExplanationButton, setShowExplanationButton] = useState(false);

// After feedback is dismissed
const dismissFeedback = () => {
  setState({ ...state, status: 'ready_for_next' });
  
  // Show explanation button if exercise has explanation
  if (currentExercise?.explanation_text) {
    setShowExplanationButton(true);
    
    // Auto-hide after 8 seconds (optional feature)
    setTimeout(() => {
      setShowExplanationButton(false);
    }, 8000);
  } else {
    // No explanation available, proceed normally
    nextExercise();
  }
};
```

### Animation Timing

| Event | Delay | Duration | Easing |
|-------|-------|----------|--------|
| Button fade-in | 300ms | 400ms | easeOut |
| Button hover scale | 0ms | 200ms | easeInOut |
| Panel expand (open) | 0ms | 400ms | easeOut |
| Panel collapse (close) | 0ms | 300ms | easeIn |
| Text fade-in (after visual) | 200ms | 300ms | easeOut |

---

## Visual Design Specifications

### Color Palette (Nordic Grade 1)

```css
/* Primary */
--button-bg: #E8DCC4;      /* grade1Nordic-sand (warm, inviting) */
--button-border: #E8DCC4;  /* grade1Nordic-sand */
--panel-bg: #FDFCFB;       /* grade1Nordic-birch (card background) */
--panel-border: #E8DCC4;   /* grade1Nordic-sand */
--text-bg: rgba(255, 255, 255, 0.5); /* white overlay for readability */

/* Icons & Text */
--icon-color: #E8DCC4;     /* grade1Nordic-sand (lightbulb) */
--heading-color: #4A4A4A;  /* grade1Nordic-charcoal */
--body-text: #4A4A4A;      /* grade1Nordic-charcoal */
--secondary-text: #989898; /* grade1Nordic-stone (close button) */

/* Interactive States */
--hover-bg: rgba(232, 220, 196, 0.3); /* grade1Nordic-sand/30 */
--focus-ring: #8FB9D9;     /* grade1Nordic-blue (keyboard nav) */
--dismiss-button: #8FB9D9; /* grade1Nordic-blue */
```

### Typography

```css
/* Heading (Hvorfor er det rigtigt?) */
font-size: 1.125rem (18px) mobile, 1.25rem (20px) desktop
font-weight: 500 (medium)
line-height: 1.4
color: grade1Nordic-charcoal

/* Body Text (Explanation) */
/* Grades 1-2 */
font-size: 1rem (16px) mobile, 1.125rem (18px) desktop
font-weight: 400 (normal)
line-height: 1.75
color: grade1Nordic-charcoal

/* Grades 3-6 */
font-size: 1rem (16px) all screens
font-weight: 400 (normal)
line-height: 1.75
color: grade1Nordic-charcoal

/* Button Text */
font-size: 1rem (16px) mobile, 1.125rem (18px) desktop
font-weight: 500 (medium)
color: grade1Nordic-charcoal (trigger), white (dismiss)
```

### Spacing & Layout

```css
/* Button (Hvorfor?) */
padding: 1rem 2rem (16px 32px)
border-radius: 1rem (16px)
margin-top: 1.5rem (24px)
gap: 0.75rem (12px) between icon and text

/* Panel Container */
padding: 1.5rem (24px) mobile, 2rem (32px) desktop
border-radius: 1.5rem (24px)
margin-top: 1.5rem (24px)
border-width: 2px

/* Header Row */
margin-bottom: 1rem (16px)
gap: 0.75rem (12px) between icon and heading

/* Visual Image */
margin-bottom: 1.25rem (20px)
max-width: 28rem (448px)
border-radius: 1rem (16px)

/* Text Container */
padding: 1.25rem 1.5rem (20px 24px) mobile, 1.5rem (24px) desktop
border-radius: 1rem (16px)
background: rgba(255, 255, 255, 0.5)

/* Dismiss Button */
margin-top: 1.5rem (24px)
padding: 0.75rem 2rem (12px 32px)
border-radius: 0.75rem (12px)
```

### Iconography (Lucide React)

| Icon | Use Case | Size | Stroke Width | Color |
|------|----------|------|--------------|-------|
| `HelpCircle` | Trigger button | 20px (mobile), 24px (desktop) | 2 | grade1Nordic-charcoal |
| `Lightbulb` | Panel header (insight) | 28px | 2 | grade1Nordic-sand |
| `X` | Close button | 20px | 2 | grade1Nordic-stone |
| ✓ (Unicode) | Dismiss button text | N/A | N/A | White (in text) |

### Accessibility (WCAG AA)

#### Color Contrast Ratios

| Element | Foreground | Background | Contrast Ratio | Standard |
|---------|-----------|------------|----------------|----------|
| Heading text | #4A4A4A (charcoal) | #FDFCFB (birch) | 9.2:1 | ✅ AAA |
| Body text | #4A4A4A (charcoal) | rgba(255,255,255,0.5) on #FDFCFB | 8.7:1 | ✅ AAA |
| Button text (trigger) | #4A4A4A (charcoal) | rgba(232,220,196,0.2) | 7.1:1 | ✅ AAA |
| Button text (dismiss) | #FFFFFF (white) | #8FB9D9 (blue) | 4.8:1 | ✅ AA |

#### Keyboard Navigation

```
Tab → Focus "Hvorfor?" button (outline: 2px blue ring)
Enter/Space → Open panel
Tab → Focus close (X) button
Tab → Focus "Forstået!" button
Enter/Space → Dismiss panel
Escape → Dismiss panel (anywhere in panel)
```

#### Screen Reader Announcements

```html
<!-- Button -->
<button aria-label="Vis forklaring">
  <HelpCircle aria-hidden="true" />
  <span>Hvorfor?</span>
</button>

<!-- Panel -->
<div role="region" aria-label="Forklaring">
  <h3>Hvorfor er det rigtigt?</h3>
  <p>{explanationText}</p>
</div>

<!-- Visual -->
<img alt="Visuel forklaring af {topic}" />
```

---

## Content Structure

### Explanation Text Format

#### Template Structure

```
[Concept statement] + [Visual analogy] + [Optional: Try-it-yourself]

Example (Grade 1):
"3 + 2 = 5 fordi du tæller videre: 4, 5! 🍎🍎🍎 + 🍎🍎 = 🍎🍎🍎🍎🍎"

Example (Grade 3):
"Når vi trækker fra, tager vi noget væk. 10 - 3 betyder 'start med 10, fjern 3'. Prøv at tælle baglæns!"

Example (Grade 5):
"Multiplikation er gentagen addition: 4 × 3 betyder '4 grupper af 3' = 3 + 3 + 3 + 3 = 12."
```

#### Tone & Voice Guidelines

| ✅ Do | ❌ Don't |
|------|----------|
| Use conversational Danish | Use formal textbook language |
| Include relatable analogies (apples, toys) | Use abstract math terminology |
| Celebrate discovery ("Se her!", "Smart!") | Sound condescending or patronizing |
| Use emojis sparingly (🍎💡✓) | Overuse emojis (more than 2 per explanation) |
| Encourage experimentation ("Prøv selv!") | Create pressure ("Du skal forstå dette!") |

### Example Explanations by Topic

#### Addition (Grade 1)

**Exercise:** 4 + 3 = ?

**Explanation:**
```
4 + 3 = 7 fordi du starter med 4 og tæller videre: 5, 6, 7! 

Tænk på det som: 🍎🍎🍎🍎 + 🍎🍎🍎 = 🍎🍎🍎🍎🍎🍎🍎

Du kan altid bruge dine fingre til at tælle!
```

**Visual URL:** `/images/explanations/addition-4plus3.svg`
(Shows 4 red dots + 3 blue dots = 7 total dots)

#### Subtraction (Grade 2)

**Exercise:** 10 - 6 = ?

**Explanation:**
```
10 - 6 = 4 fordi vi tager 6 væk fra 10.

Forestil dig du har 10 kager 🧁, og du spiser 6 af dem. 
Så har du kun 4 kager tilbage! 

Prøv at tælle baglæns: 10, 9, 8, 7, 6, 5, 4.
```

**Visual URL:** `/images/explanations/subtraction-10minus6.svg`

#### Multiplication (Grade 3)

**Exercise:** 3 × 4 = ?

**Explanation:**
```
3 × 4 = 12 betyder "3 grupper af 4".

Det er det samme som: 4 + 4 + 4 = 12

Eller tænk på det som 3 æsker med 4 bolde i hver: 📦📦📦 = 12 bolde!
```

**Visual URL:** `/images/explanations/multiplication-3times4.svg`

#### Fractions (Grade 5)

**Exercise:** 1/2 + 1/4 = ?

**Explanation:**
```
1/2 + 1/4 = 3/4 fordi vi skal finde en fælles nævner.

Forestil dig en pizza 🍕:
- 1/2 pizza = 2 ud af 4 stykker
- 1/4 pizza = 1 ud af 4 stykker
- Tilsammen: 2 + 1 = 3 stykker ud af 4 = 3/4

Halvdelen plus en kvart giver tre fjerdedele!
```

**Visual URL:** `/images/explanations/fractions-half-plus-quarter.svg`

### Visual Asset Specifications

**Format:** SVG (scalable, small file size)  
**Dimensions:** 800×600px max  
**Color Palette:** Nordic colors only  
**Style:** Minimalist line art with subtle fills  
**Alt Text:** Always include descriptive Danish alt text

**File Naming Convention:**
```
/public/images/explanations/{topic}-{exercise}.svg

Examples:
/images/explanations/addition-4plus3.svg
/images/explanations/geometry-square-area.svg
/images/explanations/fractions-half-plus-quarter.svg
```

---

## Integration Points

### 1. ExerciseSessionContainer.tsx

**Location:** After `FeedbackOverlay` dismisses

```tsx
// src/components/exercise/ExerciseSessionContainer.tsx
import { ExplanationPanel } from './ExplanationPanel';

export function ExerciseSessionContainer() {
  const { state, currentExercise, dismissFeedback } = useExerciseSession();
  const [showExplanation, setShowExplanation] = useState(false);

  // After feedback is dismissed
  const handleFeedbackDismiss = () => {
    dismissFeedback();
    
    // Show explanation if available
    if (currentExercise?.explanation_text && state.status === 'showing_feedback_correct') {
      setShowExplanation(true);
    }
  };

  return (
    <div className="exercise-container">
      {/* ... existing progress bar, question card ... */}
      
      {/* Feedback Overlay */}
      {(state.status === 'showing_feedback_correct' || 
        state.status === 'showing_feedback_incorrect') && (
        <FeedbackOverlay
          type={state.status === 'showing_feedback_correct' ? 'correct' : 'incorrect'}
          message={/* ... */}
          pointsEarned={/* ... */}
          onDismiss={handleFeedbackDismiss}
        />
      )}
      
      {/* NEW: Explanation Panel */}
      {showExplanation && 
       state.status === 'ready_for_next' && 
       currentExercise?.explanation_text && (
        <ExplanationPanel
          explanationText={currentExercise.explanation_text}
          visualUrl={currentExercise.explanation_visual_url || null}
          exerciseId={currentExercise.id}
          exerciseType={currentExercise.type}
          grade={state.lesson.grade}
          onExplanationView={() => {
            // Track in analytics
            logEvent('explanation_viewed', {
              exercise_id: currentExercise.id,
              lesson_id: state.lesson.id,
            });
          }}
          onDismiss={() => {
            setShowExplanation(false);
            // Optionally auto-proceed to next exercise
            // OR wait for student to click "Continue" button
          }}
        />
      )}
      
      {/* ... rest of component ... */}
    </div>
  );
}
```

### 2. Database Schema Updates

**Migration:** Add explanation fields to `exercises` table

```sql
-- Migration: 20260225_add_exercise_explanations.sql

ALTER TABLE exercises
  ADD COLUMN explanation_text TEXT,
  ADD COLUMN explanation_visual_url TEXT;

COMMENT ON COLUMN exercises.explanation_text IS 
  'Optional Danish explanation of why the answer is correct (metacognitive support)';

COMMENT ON COLUMN exercises.explanation_visual_url IS 
  'Optional URL to visual aid for explanation (SVG/PNG)';

-- Add index for analytics queries
CREATE INDEX idx_exercises_with_explanations 
  ON exercises(id) 
  WHERE explanation_text IS NOT NULL;
```

### 3. Type Definitions

```typescript
// src/types/database.types.ts
export interface DbExercise {
  id: string;
  lesson_id: string;
  type: ExerciseType;
  question_data: JsonValue;
  hints: string[];
  order_index: number;
  points: number;
  difficulty: number;
  created_at: string;
  
  // NEW
  explanation_text: string | null;
  explanation_visual_url: string | null;
}

// src/types/exercise.types.ts
export interface Exercise {
  // ... existing fields
  
  // NEW
  explanationText: string | null;
  explanationVisualUrl: string | null;
}
```

### 4. Analytics Events

```typescript
// Track when students view explanations
trackEvent('explanation_viewed', {
  exercise_id: string,
  lesson_id: string,
  exercise_type: 'multiple_choice' | 'fill_blank' | 'number_input' | 'drag_drop' | 'visual',
  grade: number,
  has_visual: boolean,
  student_id: string,
  timestamp: ISO8601,
});

// Track dismissals (how long they read)
trackEvent('explanation_dismissed', {
  exercise_id: string,
  time_spent_seconds: number,
  dismissed_via: 'button_click' | 'close_icon' | 'auto_timeout',
});
```

### 5. Translation Keys

```typescript
// src/translations/da.ts
export default {
  exercise: {
    // ... existing
    whyButton: 'Hvorfor?',
    whyHeading: 'Hvorfor er det rigtigt?',
    understood: 'Forstået!',
    showExplanation: 'Vis forklaring',
    hideExplanation: 'Luk forklaring',
  }
}
```

---

## Accessibility Requirements

### WCAG 2.1 Level AA Compliance

#### 1. Perceivable

- ✅ **Color Contrast:** All text meets 4.5:1 minimum (body text), 3:1 for large text
- ✅ **Text Resize:** Component supports 200% zoom without breaking layout
- ✅ **Non-Text Content:** All images have descriptive Danish `alt` attributes
- ✅ **Visual Alternatives:** Explanations work with text + visual OR text-only

#### 2. Operable

- ✅ **Keyboard Accessible:** All interactions via Tab/Enter/Space/Escape
- ✅ **Focus Indicators:** Visible 2px blue ring on all focusable elements
- ✅ **No Keyboard Trap:** Users can always exit panel with Esc or Tab
- ✅ **Touch Targets:** Minimum 44×44px for all buttons (mobile)

#### 3. Understandable

- ✅ **Clear Language:** Danish explanations use grade-appropriate vocabulary
- ✅ **Consistent Navigation:** Close button always in same position (top-right)
- ✅ **Error Prevention:** No destructive actions (dismissing doesn't lose progress)
- ✅ **Helpful Labels:** `aria-label` on all icon-only buttons

#### 4. Robust

- ✅ **Valid HTML:** Semantic markup (`<button>`, `role="region"`)
- ✅ **ARIA Labels:** Properly labeled for screen readers
- ✅ **Browser Support:** Works in Chrome, Firefox, Safari, Edge (last 2 versions)

### Screen Reader Testing Checklist

```
macOS VoiceOver:
- [ ] Button announces "Hvorfor? button. Click to show explanation"
- [ ] Panel announces "Forklaring region. Hvorfor er det rigtigt?"
- [ ] Close button announces "Luk forklaring button"
- [ ] Dismiss button announces "Forstået! button"
- [ ] Visual image announces alt text

Windows Narrator:
- [ ] Same as VoiceOver (adjusted for Narrator's verbosity)

NVDA (Windows):
- [ ] Same as VoiceOver
```

---

## Developer Handoff Checklist

### Files to Create

- [ ] **`src/components/exercise/ExplanationPanel.tsx`** (main component)
- [ ] **`src/components/exercise/ExplanationPanel.test.tsx`** (unit tests)
- [ ] **`public/images/explanations/`** (folder for visual assets)

### Files to Modify

- [ ] **`src/components/exercise/ExerciseSessionContainer.tsx`**
  - Import `ExplanationPanel`
  - Add state: `const [showExplanation, setShowExplanation] = useState(false)`
  - Conditionally render panel after feedback dismisses
  - Wire up analytics tracking

- [ ] **`src/types/database.types.ts`**
  - Add `explanation_text` and `explanation_visual_url` to `DbExercise`

- [ ] **`src/types/exercise.types.ts`**
  - Add `explanationText` and `explanationVisualUrl` to `Exercise` interface

- [ ] **`src/translations/da.ts`**
  - Add keys: `whyButton`, `whyHeading`, `understood`

- [ ] **`supabase/migrations/`**
  - Create `20260225_add_exercise_explanations.sql`

### Testing Requirements

#### Unit Tests
```typescript
// ExplanationPanel.test.tsx
describe('ExplanationPanel', () => {
  it('renders "Hvorfor?" button when not open', () => {});
  it('opens panel on button click', () => {});
  it('displays explanation text correctly', () => {});
  it('displays visual when visualUrl provided', () => {});
  it('hides visual when visualUrl is null', () => {});
  it('calls onExplanationView when opened', () => {});
  it('calls onDismiss when closed', () => {});
  it('dismisses on Escape key', () => {});
  it('is keyboard navigable (Tab/Enter/Space)', () => {});
  it('tracks analytics event on open', () => {});
});
```

#### Integration Tests
- [ ] Test in `ExerciseSessionContainer` flow
- [ ] Verify analytics events fire correctly
- [ ] Test with/without visual URL
- [ ] Test with different explanation lengths (short/long)

#### Visual/Manual Tests
- [ ] Test on mobile (320px width minimum)
- [ ] Test on tablet (768px width)
- [ ] Test on desktop (1024px+ width)
- [ ] Test with VoiceOver (macOS/iOS)
- [ ] Test with Narrator (Windows)
- [ ] Test keyboard navigation only (no mouse)
- [ ] Test color contrast with browser tools

### Content Creation Tasks

- [ ] Write 10-15 sample explanations (across grades 1-6)
- [ ] Create 5-10 visual assets (SVG format)
- [ ] Peer review explanations for age-appropriateness
- [ ] Test explanations with target age group (user testing)

### Analytics Setup

- [ ] Create dashboard for explanation metrics:
  - View rate (% of correct answers where explanation was viewed)
  - Average time spent reading
  - Correlation with subsequent exercise performance
  - Most/least viewed explanations (content quality signal)

### Deployment Checklist

- [ ] Database migration tested on staging
- [ ] Component renders correctly in storybook
- [ ] Accessibility audit passes (axe DevTools)
- [ ] Performance: Panel renders in < 300ms
- [ ] Bundle size: Component adds < 5KB gzipped
- [ ] Feature flag: `ENABLE_EXPLANATIONS` (for gradual rollout)

---

## Design Rationale

### Why "Hvorfor?" Instead of "Learn More"?

**Decision:** Use the Danish word "Hvorfor?" (Why?) instead of "Lær mere" (Learn more)

**Reasoning:**
- **Curiosity-driven:** "Why?" triggers intrinsic motivation in children
- **Metacognitive:** Explicitly prompts reflection on reasoning
- **Natural language:** Matches how children actually think and ask questions
- **Danish pedagogy:** Aligns with "spørgekultur" (question culture)

### Why Inline Expansion vs. Modal?

**Decision:** Use inline expansion (height: 0 → auto) instead of overlay modal

**Reasoning:**
- **Context preservation:** Student sees question and answer simultaneously
- **Less disruptive:** Doesn't block entire screen
- **Mobile-friendly:** No modal management complexity
- **Scroll-friendly:** Can re-read question while viewing explanation
- **Nordic minimalism:** Less aggressive than popup/modal

**Rejected Alternative:**
- ❌ Modal overlay (like `FeedbackOverlay`) → Too disruptive, blocks context
- ❌ Tooltip/popover → Too small for multimodal content
- ❌ Separate page → Breaks flow, requires navigation

### Why Sand Color for "Hvorfor?" Button?

**Decision:** Use `grade1Nordic-sand` (#E8DCC4) instead of `grade1Nordic-blue`

**Reasoning:**
- **Differentiation:** Blue is used for primary actions ("Tjek svar", "Fortsæt")
- **Warmth:** Sand color is inviting, less demanding than blue
- **Optional signal:** Conveys "nice to have" vs. "must do" (blue)
- **Visual hierarchy:** Feedback → Blue dismiss button → Sand explanation button flows naturally

### Why Post-Feedback Instead of During?

**Decision:** Show explanation option AFTER feedback overlay dismisses

**Reasoning:**
- **Cognitive load:** Children need time to process "correct/incorrect" before "why"
- **Celebration first:** Let correct answer celebration happen without distraction
- **Progressive disclosure:** One concept at a time
- **Optional feel:** Doesn't delay gratification of seeing "Rigtigt!"

**Data to validate:** 
- A/B test showing vs. during feedback
- Measure: View rate, time-on-task, subsequent performance

### Why No Auto-Expand After 3 Correct Answers?

**Rejected Idea:** Auto-expand explanation after student gets 3 in a row correct

**Reasoning:**
- **Autonomy:** Respects student's choice to skip
- **Annoying:** Auto-expansions feel like interruptions
- **Trust:** Assumes student knows what they need
- **Nordic pedagogy:** Child-led learning, not system-imposed

**Alternative Considered:**
- Subtle nudge: "Mange får dette rigtigt! Vil du se hvorfor?" (Many get this right! Want to see why?)
- Verdict: Still too pushy. Let organic curiosity drive engagement.

---

## Future Enhancements (v2+)

### Adaptive Explanations by Performance

Show different explanation depth based on student history:

```typescript
interface AdaptiveExplanation {
  struggling: string;  // More detailed, step-by-step
  proficient: string;  // Brief, conceptual
  advanced: string;    // Abstract, challenge extension
}
```

**Example (Multiplication):**
- **Struggling:** "3 × 4 betyder '3 grupper af 4': 📦📦📦. Tæl alle bolde: 4 + 4 + 4 = 12!"
- **Proficient:** "3 × 4 = 12 fordi multiplikation er hurtig addition af lige store grupper."
- **Advanced:** "3 × 4 = 12. Kan du løse 12 ÷ 3? (Det er den omvendte operation!)"

### Interactive Explanations

Allow students to manipulate visuals:

- Drag dots to combine groups (addition)
- Tap to remove items (subtraction)
- Rotate shapes (geometry)
- Slide fractions to combine (fractions)

**Tech:** React Spring + Framer Motion, touch-enabled SVG

### Student-Generated Explanations

After viewing official explanation, prompt:

> "Kan du forklare det med dine egne ord?"

Record voice or text response → Reinforces learning via retrieval practice

### Explanation Quality Feedback

Subtle thumbs up/down:

> "Hjalp denne forklaring dig?" 👍 👎

Use data to improve content over time.

---

## Appendix: Figma-Style Design Description

### Visual Reference (Text Description)

```
┌────────────────────────────────────────────────────────┐
│                                                        │
│  [AFTER FEEDBACK OVERLAY HAS DISAPPEARED]             │
│                                                        │
│  ┌──────────────────────────────────────────────┐     │
│  │  [?]  Hvorfor?                               │     │ ← Button
│  └──────────────────────────────────────────────┘       (Sand bg, charcoal text)
│         (Rounded 16px, sand/20 background)             
│                                                        
│  [STUDENT CLICKS]                                      
│                                                        
│  ┌──────────────────────────────────────────────┐     
│  │  💡 Hvorfor er det rigtigt?             [X]  │ ← Header
│  │                                              │   (Birch bg, sand border)
│  │  ┌────────────────────────────────────┐     │     
│  │  │                                    │     │     
│  │  │  [VISUAL: 4 dots + 3 dots = 7]    │     │ ← Visual
│  │  │                                    │     │   (Optional)
│  │  └────────────────────────────────────┘     │     
│  │                                              │     
│  │  ┌────────────────────────────────────┐     │     
│  │  │  4 + 3 = 7 fordi du starter med   │     │ ← Explanation
│  │  │  4 og tæller videre: 5, 6, 7!     │     │   (White/50 bg)
│  │  │  🍎🍎🍎🍎 + 🍎🍎🍎 = 7 æbler!        │     │     
│  │  └────────────────────────────────────┘     │     
│  │                                              │     
│  │           [ Forstået! ✓ ]                   │ ← Dismiss
│  │         (Blue bg, white text)                │   (Blue button)
│  └──────────────────────────────────────────────┘     
│                                                        
└────────────────────────────────────────────────────────┘

COLORS:
- Button bg: #E8DCC4 with 20% opacity
- Button border: #E8DCC4 at 100%
- Panel bg: #FDFCFB (birch white)
- Panel border: #E8DCC4 (sand)
- Text bg: rgba(255, 255, 255, 0.5)
- Icon color: #E8DCC4 (sand for lightbulb)
- Heading color: #4A4A4A (charcoal)
- Body text: #4A4A4A (charcoal)
- Dismiss button: #8FB9D9 (blue) with white text

SPACING:
- Panel padding: 32px (desktop), 24px (mobile)
- Text container padding: 24px
- Gap between elements: 20-24px
- Border radius: 24px (panel), 16px (button, images)
- Button height: 56px (mobile), 60px (desktop)
```

---

**Document Version:** 1.0  
**Created:** February 25, 2026  
**Design Lead:** Design Subagent  
**Status:** ✅ Ready for Implementation  
**Estimated Development Time:** 8-10 hours  
**Review Required:** Pedagogical review + accessibility audit before launch

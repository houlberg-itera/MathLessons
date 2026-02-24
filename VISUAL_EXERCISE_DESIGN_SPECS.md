# Visual Exercise Component Design Specifications
## MathLessons - Early Reader Edition (Ages 6-10)

**Created:** February 24, 2026  
**Designer:** UI/UX Design Team  
**Target Users:** Children ages 6-10 with limited reading ability  
**Goal:** Replace text-heavy exercises with visual, intuitive math components

---

## Table of Contents

1. [Problem Statement](#1-problem-statement)
2. [Design Principles](#2-design-principles)
3. [Component Architecture](#3-component-architecture)
4. [Visual Question Types](#4-visual-question-types)
5. [JSONB Schemas](#5-jsonb-schemas)
6. [Visual Design Specifications](#6-visual-design-specifications)
7. [Example Conversions](#7-example-conversions)
8. [Accessibility Considerations](#8-accessibility-considerations)
9. [Implementation Priority](#9-implementation-priority)

---

## 1. Problem Statement

### Current Issues
- **Text-heavy questions:** "Hvad er halvdelen af 10?" requires reading comprehension
- **Abstract notation:** Children learning to read struggle with word problems
- **Limited visual support:** Only basic emoji strings in some exercises
- **Inconsistent visual language:** No standardized visual math notation

### Target Demographics
- **Age:** 6-10 years old (Grades 1-3)
- **Reading Level:** Early readers, limited vocabulary
- **Math Skills:** Concrete operational stage (Piaget)
- **Visual Learners:** High preference for pictures over text

### Goals
- Reduce reading load by 70-80%
- Use universal visual symbols (emojis, math symbols, arrays)
- Make questions instantly understandable
- Maintain pedagogical value while improving accessibility

---

## 2. Design Principles

### Visual-First Communication
- **Show, don't tell:** Use pictures and symbols instead of words
- **Universal symbols:** Math notation (÷, ×, =) is clearer than text
- **Emoji as objects:** Use familiar emoji for counting and grouping
- **Minimal text:** Only use Danish for essential instructions

### Cognitive Load Reduction
- **One concept per screen:** Don't combine multiple operations
- **Large, clear elements:** Minimum 40×40px touch targets
- **High contrast:** WCAG AAA compliance where possible
- **Predictable layouts:** Consistent positioning of elements

### Playful & Engaging
- **Bright, friendly colors:** Nordic palette with pops of color
- **Animated feedback:** Subtle animations for correct answers
- **Interactive elements:** Touch-friendly, responsive
- **Gamification:** Stars, progress bars, visual rewards

### Cultural Sensitivity
- **Nordic aesthetic:** Muted, nature-inspired colors
- **Diverse representation:** Varied emoji skin tones where applicable
- **Inclusive visuals:** Universal symbols that transcend language

---

## 3. Component Architecture

### File Structure
```
src/components/exercise/types/
├── VisualExercise.tsx (existing - to be enhanced)
├── visual/
│   ├── VisualMathQuestion.tsx          ⭐ NEW
│   ├── EmojiMathQuestion.tsx           ⭐ NEW
│   ├── VisualArrayQuestion.tsx         ⭐ NEW
│   ├── FractionVisualQuestion.tsx      ⭐ NEW
│   ├── ClockQuestion.tsx               ⭐ NEW
│   ├── NumberLineQuestion.tsx          (enhance existing)
│   └── shared/
│       ├── MathSymbol.tsx              ⭐ NEW
│       ├── EmojiGroup.tsx              ⭐ NEW
│       ├── TouchableNumber.tsx         ⭐ NEW
│       └── VisualFeedback.tsx          ⭐ NEW
```

### Integration Points
- **ExerciseSessionContainer:** Already supports `visual` type via switch case
- **exercise.types.ts:** Extend `VisualQuestion` interface with new interaction types
- **exercise.schema.ts:** Add Zod schemas for new visual question types
- **Database:** Use existing `question_data` JSONB column (no migration needed)

### Component Hierarchy
```
ExerciseSessionContainer
  └── ExerciseQuestionCard (shows question text)
      └── VisualExercise (router component)
          ├── VisualMathQuestion
          ├── EmojiMathQuestion
          ├── VisualArrayQuestion
          ├── FractionVisualQuestion
          ├── ClockQuestion
          └── NumberLineQuestion
```

---

## 4. Visual Question Types

### 4.1 Visual Math Notation (NEW)
**Purpose:** Show math operations using symbols instead of words

**Visual Example:**
```
┌─────────────────────────────────────┐
│                                     │
│        10  ÷  2  =  ?              │
│       ━━    ━    ━                 │
│       (48px bold, charcoal)         │
│                                     │
│    [Answer options as large tiles]  │
│                                     │
└─────────────────────────────────────┘
```

**Features:**
- Large math symbols (48-64px)
- Color-coded elements (numbers in blue, operators in coral)
- Minimal or no question text
- Clear spacing between elements

### 4.2 Emoji Math (NEW)
**Purpose:** Use emoji for counting, addition, subtraction

**Visual Example:**
```
┌─────────────────────────────────────┐
│                                     │
│    🍎 🍎 🍎  +  🍎 🍎  =  ?        │
│    (grouped)    (grouped)           │
│                                     │
│    Tap the answer:                  │
│    [ 3 ] [ 4 ] [ 5 ] [ 6 ]         │
│                                     │
└─────────────────────────────────────┘
```

**Features:**
- Emoji grouped in clear sets (spacing between groups)
- Math symbols between groups
- Optional subtle animation on hover
- Colorful, engaging

### 4.3 Visual Arrays (NEW)
**Purpose:** Show multiplication/division as object arrays

**Visual Example:**
```
┌─────────────────────────────────────┐
│    Hvor mange i alt?                │
│                                     │
│    🟦 🟦 🟦 🟦                      │
│    🟦 🟦 🟦 🟦                      │
│    🟦 🟦 🟦 🟦                      │
│    (3 rows × 4 columns)             │
│                                     │
│    Svar: [____]                     │
│                                     │
└─────────────────────────────────────┘
```

**Features:**
- Clear rows and columns
- Dot arrays, blocks, or emoji
- Visual grouping with spacing
- Interactive counting assistance (hover highlights rows)

### 4.4 Fraction Visuals (NEW)
**Purpose:** Show fractions as pizza/pie slices or shape divisions

**Visual Example:**
```
┌─────────────────────────────────────┐
│    Vælg ½ (halvdelen):              │
│                                     │
│      ╭─────╮                        │
│     ╱  │   ╲    ←  Click this!     │
│    │   │    │   (shaded)            │
│     ╲_ │  _╱                        │
│       ─────                         │
│    (circle divided in 2)            │
│                                     │
│    [ 1/2 ] [ 1/4 ] [ 2/3 ]         │
│                                     │
└─────────────────────────────────────┘
```

**Features:**
- Pizza slices, pie charts, or bar models
- Shaded/colored portions
- Clear visual divisions
- Multiple representations of same fraction

### 4.5 Clock Face (NEW)
**Purpose:** Interactive analog clock for time-telling

**Visual Example:**
```
┌─────────────────────────────────────┐
│    Hvad viser uret?                 │
│                                     │
│         12                          │
│     9   🕐   3                      │
│         6                           │
│    (analog clock with hands)        │
│                                     │
│    [ 3:00 ] [ 6:00 ] [ 9:00 ]      │
│                                     │
└─────────────────────────────────────┘
```

**Features:**
- Clear, large clock face (200-300px)
- Distinct hour and minute hands (different colors/lengths)
- Numbers at 12, 3, 6, 9 positions
- Optional tick marks for minutes

### 4.6 Number Line (ENHANCE EXISTING)
**Purpose:** Visual number positioning and operations

**Current Implementation:** Basic number selection  
**Enhancements Needed:**
- Visual jumps/arcs for addition
- Color-coded regions
- Emoji markers for context
- Range highlighting

---

## 5. JSONB Schemas

### 5.1 VisualMathQuestion Schema
```typescript
interface VisualMathQuestion {
  question: string;           // Optional: "" or "Løs opgaven:"
  interactionType: 'visual_math_notation';
  metadata: {
    operation: '+' | '-' | '×' | '÷' | '=';
    operand1: number;         // First number
    operand2: number;         // Second number
    showSymbol?: boolean;     // Default: true
    symbolColor?: string;     // Default: grade1Nordic-coral
    numberColor?: string;     // Default: grade1Nordic-blue
  };
  correctAnswer: number;
  explanation?: string;
}
```

**Example JSONB:**
```json
{
  "question": "",
  "interactionType": "visual_math_notation",
  "metadata": {
    "operation": "÷",
    "operand1": 10,
    "operand2": 2,
    "showSymbol": true,
    "symbolColor": "#E6A89C",
    "numberColor": "#8FB9D9"
  },
  "correctAnswer": 5,
  "explanation": "10 delt med 2 er 5"
}
```

### 5.2 EmojiMathQuestion Schema
```typescript
interface EmojiMathQuestion {
  question: string;           // Optional: "" or minimal text
  interactionType: 'emoji_math';
  metadata: {
    emoji: string;            // Single emoji to use
    groups: number[];         // Array of group sizes [3, 2] = 3 + 2
    operation: '+' | '-';     // Addition or subtraction
    spacing?: number;         // Gap between groups (px), default: 16
    emojiSize?: string;       // Size class, default: 'text-5xl'
    arrangement?: 'horizontal' | 'vertical'; // Default: horizontal
  };
  correctAnswer: number;
  explanation?: string;
}
```

**Example JSONB:**
```json
{
  "question": "",
  "interactionType": "emoji_math",
  "metadata": {
    "emoji": "🍎",
    "groups": [3, 2],
    "operation": "+",
    "spacing": 24,
    "emojiSize": "text-6xl",
    "arrangement": "horizontal"
  },
  "correctAnswer": 5,
  "explanation": "3 æbler + 2 æbler = 5 æbler"
}
```

### 5.3 VisualArrayQuestion Schema
```typescript
interface VisualArrayQuestion {
  question: string;           // "Hvor mange i alt?" or ""
  interactionType: 'visual_array';
  metadata: {
    rows: number;             // Number of rows
    columns: number;          // Number of columns
    itemType: 'dot' | 'square' | 'emoji';
    emoji?: string;           // If itemType is 'emoji'
    itemColor?: string;       // Color for dots/squares
    itemSize?: number;        // Size in px, default: 32
    spacing?: number;         // Gap between items, default: 8
    highlightOnHover?: boolean; // Highlight row/column on hover
  };
  correctAnswer: number;       // Total count (rows × columns)
  explanation?: string;
}
```

**Example JSONB:**
```json
{
  "question": "Hvor mange i alt?",
  "interactionType": "visual_array",
  "metadata": {
    "rows": 3,
    "columns": 4,
    "itemType": "square",
    "itemColor": "#8FB9D9",
    "itemSize": 40,
    "spacing": 12,
    "highlightOnHover": true
  },
  "correctAnswer": 12,
  "explanation": "3 rækker × 4 = 12"
}
```

### 5.4 FractionVisualQuestion Schema
```typescript
interface FractionVisualQuestion {
  question: string;           // "Vælg ½" or "Hvor meget er skraveret?"
  interactionType: 'fraction_visual';
  metadata: {
    visualType: 'circle' | 'rectangle' | 'bar' | 'pizza';
    totalParts: number;       // Total number of divisions
    shadedParts: number;      // Number of shaded parts
    colors?: {
      shaded: string;         // Default: grade1Nordic-blue
      unshaded: string;       // Default: grade1Nordic-mist
      border: string;         // Default: grade1Nordic-charcoal
    };
    size?: number;            // Width/diameter in px, default: 200
    showFractionLabel?: boolean; // Show "1/2" label
  };
  correctAnswer: {
    numerator: number;
    denominator: number;
  };
  explanation?: string;
}
```

**Example JSONB:**
```json
{
  "question": "Vælg halvdelen:",
  "interactionType": "fraction_visual",
  "metadata": {
    "visualType": "circle",
    "totalParts": 2,
    "shadedParts": 1,
    "colors": {
      "shaded": "#8FB9D9",
      "unshaded": "#F9F8F6",
      "border": "#4A4A4A"
    },
    "size": 240,
    "showFractionLabel": true
  },
  "correctAnswer": {
    "numerator": 1,
    "denominator": 2
  },
  "explanation": "En halv = 1/2"
}
```

### 5.5 ClockQuestion Schema
```typescript
interface ClockQuestion {
  question: string;           // "Hvad viser uret?" or ""
  interactionType: 'clock_time';
  metadata: {
    hour: number;             // 1-12
    minute: number;           // 0, 15, 30, 45 (simplified for Grade 1-3)
    clockSize?: number;       // Diameter in px, default: 240
    showMinuteMarks?: boolean; // Default: false for Grade 1
    hourHandColor?: string;   // Default: grade1Nordic-charcoal
    minuteHandColor?: string; // Default: grade1Nordic-blue
    showDigitalOption?: boolean; // Also show digital time for reference
  };
  correctAnswer: string;      // "3:00" or "9:30"
  explanation?: string;
}
```

**Example JSONB:**
```json
{
  "question": "Hvad viser uret?",
  "interactionType": "clock_time",
  "metadata": {
    "hour": 3,
    "minute": 0,
    "clockSize": 280,
    "showMinuteMarks": false,
    "hourHandColor": "#4A4A4A",
    "minuteHandColor": "#8FB9D9",
    "showDigitalOption": false
  },
  "correctAnswer": "3:00",
  "explanation": "Klokken er 3"
}
```

### 5.6 Enhanced Number Line Schema
```typescript
interface EnhancedNumberLineQuestion {
  question: string;           // Optional: "" or "Find tallet:"
  interactionType: 'number_line';
  metadata: {
    min: number;              // Start of range
    max: number;              // End of range
    visualItems?: string;     // Emoji string for context (existing)
    showOperation?: {         // NEW: Show visual operation
      type: 'addition' | 'subtraction';
      start: number;          // Starting position
      jump: number;           // How many to add/subtract
      showArc?: boolean;      // Show arc/jump visualization
      arcColor?: string;      // Default: grade1Nordic-green
    };
    highlightRange?: {        // NEW: Highlight a region
      start: number;
      end: number;
      color?: string;
    };
    markerEmoji?: string;     // NEW: Show emoji at position
  };
  correctAnswer: {
    position: number;
  };
  explanation?: string;
}
```

**Example JSONB:**
```json
{
  "question": "",
  "interactionType": "number_line",
  "metadata": {
    "min": 0,
    "max": 10,
    "visualItems": "🐸",
    "showOperation": {
      "type": "addition",
      "start": 3,
      "jump": 2,
      "showArc": true,
      "arcColor": "#A8C5A6"
    },
    "markerEmoji": "🐸"
  },
  "correctAnswer": {
    "position": 5
  },
  "explanation": "Frøen hopper fra 3 til 5"
}
```

---

## 6. Visual Design Specifications

### 6.1 Typography & Sizing

#### Math Symbols & Numbers
```css
/* Large math notation (primary display) */
.math-symbol-large {
  font-size: 64px;          /* 4rem */
  line-height: 1.2;
  font-weight: 700;
  font-family: var(--font-number);
  color: grade1Nordic-charcoal;
}

/* Medium math notation (answer options) */
.math-symbol-medium {
  font-size: 48px;          /* 3rem */
  line-height: 1.2;
  font-weight: 600;
}

/* Small math notation (labels, explanations) */
.math-symbol-small {
  font-size: 32px;          /* 2rem */
  line-height: 1.3;
  font-weight: 500;
}
```

#### Emoji Sizing
```css
/* Extra large emoji (counting questions) */
.emoji-xl {
  font-size: 72px;          /* 4.5rem - iPhone emoji size */
  line-height: 1;
  letter-spacing: 0.05em;   /* Slight spacing for clarity */
}

/* Large emoji (operations) */
.emoji-lg {
  font-size: 56px;          /* 3.5rem */
  line-height: 1;
}

/* Medium emoji (arrays, groups) */
.emoji-md {
  font-size: 40px;          /* 2.5rem */
  line-height: 1;
}
```

#### Question Text
```css
/* Primary question text (minimal use) */
.question-text {
  font-size: 24px;          /* 1.5rem */
  line-height: 1.4;
  font-weight: 500;
  color: grade1Nordic-charcoal;
  font-family: var(--font-body);
}

/* Secondary helper text */
.helper-text {
  font-size: 18px;          /* 1.125rem */
  line-height: 1.4;
  font-weight: 400;
  color: grade1Nordic-stone;
}
```

### 6.2 Color Palette

#### Primary Colors (Nordic Grade 1)
```typescript
const visualExerciseColors = {
  // Math elements
  number: '#8FB9D9',          // grade1Nordic-blue
  operator: '#E6A89C',        // grade1Nordic-coral
  equals: '#A8C5A6',          // grade1Nordic-green
  
  // Interactive elements
  interactive: '#8FB9D9',     // Primary blue
  interactiveHover: '#7AA5C5', // Darker blue (15%)
  interactiveActive: '#6B91B1', // Even darker (25%)
  
  // Correct/Incorrect feedback
  correct: '#A8C5A6',         // Forest green
  incorrect: '#E6A89C',       // Soft coral (gentle error)
  
  // Backgrounds
  cardBg: '#FDFCFB',          // Birch white
  highlightBg: '#F9F8F6',     // Snow white
  borderColor: '#D8D8D8',     // Mist gray
  
  // Text
  textPrimary: '#4A4A4A',     // Charcoal
  textSecondary: '#989898',   // Stone gray
};
```

#### Color Usage Rules
- **Never use pure black (#000000)** - too harsh for young eyes
- **Maintain 4.5:1 contrast minimum** (WCAG AA Large Text)
- **Use color + shape** - don't rely on color alone
- **Consistent operator colors** - Same color for same operator across all exercises

### 6.3 Spacing & Layout

#### Component Spacing
```css
/* Vertical spacing between elements */
.visual-exercise-container {
  padding: 32px;            /* 2rem */
  gap: 40px;                /* 2.5rem between sections */
}

/* Math equation spacing */
.math-equation {
  gap: 24px;                /* 1.5rem between operands */
  padding: 24px 0;
}

/* Emoji group spacing */
.emoji-group-gap {
  gap: 32px;                /* 2rem between emoji groups */
}

/* Answer button spacing */
.answer-options {
  gap: 16px;                /* 1rem between buttons */
  margin-top: 40px;         /* 2.5rem from question */
}
```

#### Touch Targets
```css
/* Minimum touch target (Apple HIG & Material Design) */
.touch-target {
  min-width: 64px;          /* 4rem */
  min-height: 64px;
  padding: 12px;            /* Internal padding */
}

/* Large answer buttons */
.answer-button {
  min-width: 80px;
  min-height: 80px;
  border-radius: 16px;      /* 1rem - soft corners */
  font-size: 32px;
  font-weight: 600;
}

/* Number selection tiles */
.number-tile {
  width: 72px;
  height: 72px;
  border-radius: 12px;
  font-size: 36px;
}
```

### 6.4 Visual States

#### Interaction States
```css
/* Default state */
.interactive-element {
  background: white;
  border: 2px solid grade1Nordic-mist;
  transition: all 200ms ease-in-out;
  cursor: pointer;
}

/* Hover state */
.interactive-element:hover {
  border-color: grade1Nordic-blue;
  box-shadow: 0 4px 12px rgba(143, 185, 217, 0.2);
  transform: translateY(-2px);
}

/* Active/Selected state */
.interactive-element.selected {
  background: grade1Nordic-blue;
  border-color: grade1Nordic-blue;
  color: white;
  box-shadow: 0 2px 8px rgba(143, 185, 217, 0.3);
}

/* Disabled state */
.interactive-element:disabled {
  opacity: 0.5;
  cursor: not-allowed;
  pointer-events: none;
}

/* Focus state (keyboard navigation) */
.interactive-element:focus-visible {
  outline: 4px solid grade1Nordic-blue;
  outline-offset: 2px;
}
```

#### Feedback States
```css
/* Correct answer animation */
.correct-feedback {
  animation: success-pulse 600ms ease-out;
  background: linear-gradient(135deg, #A8C5A6 0%, #B5D4B3 100%);
  box-shadow: 0 0 20px rgba(168, 197, 166, 0.5);
}

@keyframes success-pulse {
  0% { transform: scale(1); }
  50% { transform: scale(1.05); }
  100% { transform: scale(1); }
}

/* Incorrect answer shake */
.incorrect-feedback {
  animation: error-shake 400ms ease-in-out;
}

@keyframes error-shake {
  0%, 100% { transform: translateX(0); }
  25% { transform: translateX(-8px); }
  75% { transform: translateX(8px); }
}
```

### 6.5 Visual Elements

#### Math Operation Symbols
```typescript
const MathSymbols = {
  '+': {
    display: '+',
    color: '#E6A89C',       // Coral
    label: 'Plus',
  },
  '-': {
    display: '−',           // Proper minus (U+2212), not hyphen
    color: '#E6A89C',       // Coral
    label: 'Minus',
  },
  '×': {
    display: '×',           // Multiplication sign (U+00D7)
    color: '#8FB9D9',       // Blue
    label: 'Gange',
  },
  '÷': {
    display: '÷',           // Division sign (U+00F7)
    color: '#8FB9D9',       // Blue
    label: 'Delt med',
  },
  '=': {
    display: '=',
    color: '#4A4A4A',       // Charcoal
    label: 'Er lig med',
  },
};
```

#### Emoji Sets (Recommended)
```typescript
const EmojiSets = {
  // Counting & Numbers
  counting: ['🍎', '⭐', '💙', '🌟', '🎈', '🎁', '🍪', '🍭'],
  
  // Animals (diverse, recognizable)
  animals: ['🐶', '🐱', '🐭', '🐹', '🐰', '🦊', '🐻', '🐼'],
  
  // Food (familiar objects)
  food: ['🍎', '🍊', '🍌', '🍇', '🍓', '🍒', '🍑', '🥕'],
  
  // Shapes (for geometry)
  shapes: ['🔵', '🟢', '🔴', '🟡', '🟣', '🟤', '⚫', '⚪'],
  
  // Sports & Activities
  sports: ['⚽', '🏀', '⚾', '🎾', '🏈', '🏐', '🎱', '🏓'],
};
```

### 6.6 Component Layout Templates

#### Template 1: Visual Math Notation
```
┌──────────────────────────────────────────────────┐
│                                                  │
│   [Question text - optional, 24px]               │
│                                                  │
│         ┌────────────────────────┐               │
│         │   10  ÷  2  =  ?      │               │
│         │   (64px, centered)     │               │
│         └────────────────────────┘               │
│                                                  │
│         ┌──────────────────────────────┐         │
│         │  Answer Options (grid)       │         │
│         │  [ 3 ]  [ 4 ]  [ 5 ]  [ 6 ]  │         │
│         │  (80×80px tiles, 16px gap)   │         │
│         └──────────────────────────────┘         │
│                                                  │
└──────────────────────────────────────────────────┘
```

#### Template 2: Emoji Math
```
┌──────────────────────────────────────────────────┐
│                                                  │
│         ┌────────────────────────┐               │
│         │  🍎 🍎 🍎              │               │
│         │       +                 │               │
│         │  🍎 🍎                 │               │
│         │       =                 │               │
│         │       ?                 │               │
│         │  (emoji: 56px)          │               │
│         └────────────────────────┘               │
│                                                  │
│         [ 3 ]  [ 4 ]  [ 5 ]  [ 6 ]              │
│                                                  │
└──────────────────────────────────────────────────┘
```

#### Template 3: Visual Array
```
┌──────────────────────────────────────────────────┐
│                                                  │
│   Hvor mange i alt?  (24px)                      │
│                                                  │
│         ┌────────────────────────┐               │
│         │  🟦 🟦 🟦 🟦          │               │
│         │  🟦 🟦 🟦 🟦          │               │
│         │  🟦 🟦 🟦 🟦          │               │
│         │  (40px squares, 12px gap)│             │
│         └────────────────────────┘               │
│                                                  │
│         Svar: [________]                         │
│         (Number input, 64×64px)                  │
│                                                  │
└──────────────────────────────────────────────────┘
```

#### Template 4: Fraction Visual
```
┌──────────────────────────────────────────────────┐
│                                                  │
│   Vælg halvdelen:  (24px)                        │
│                                                  │
│            ╭─────────╮                           │
│           ╱ ███  │   ╲                          │
│          │  ███  │    │                          │
│           ╲ ███  │  _╱                          │
│            ╰─────────╯                           │
│         (240px diameter circle)                  │
│                                                  │
│         [ 1/2 ]  [ 1/4 ]  [ 3/4 ]               │
│         (Fraction option buttons)                │
│                                                  │
└──────────────────────────────────────────────────┘
```

---

## 7. Example Conversions

### 7.1 Grade 3 - Division (Current vs. Visual)

#### BEFORE (Text-Heavy)
```json
{
  "type": "number_input",
  "question_data": {
    "question": "6 ÷ 2 = ?",
    "correctAnswer": 3,
    "min": 0,
    "max": 20
  }
}
```
**Reading requirement:** Grade 2-3 (math symbol reading)  
**Cognitive load:** Medium  
**Visual support:** None

#### AFTER (Visual Math Notation)
```json
{
  "type": "visual",
  "question_data": {
    "question": "",
    "interactionType": "visual_math_notation",
    "metadata": {
      "operation": "÷",
      "operand1": 6,
      "operand2": 2,
      "symbolColor": "#E6A89C",
      "numberColor": "#8FB9D9"
    },
    "correctAnswer": 3,
    "explanation": "6 delt med 2 er 3"
  },
  "correct_answer": {
    "data": 3,
    "interactionType": "visual_math_notation"
  }
}
```
**Reading requirement:** None (symbols only)  
**Cognitive load:** Low  
**Visual support:** Color-coded symbols, large clear numbers

---

### 7.2 Grade 3 - Fractions (Current vs. Visual)

#### BEFORE (Text-Heavy)
```json
{
  "type": "multiple_choice",
  "question_data": {
    "question": "Hvad er halvdelen af 10?",
    "options": ["3", "4", "5", "6"],
    "correctIndex": 2
  }
}
```
**Reading requirement:** Grade 3+ ("halvdelen af" requires comprehension)  
**Cognitive load:** High (abstract concept)  
**Visual support:** None

#### AFTER Option 1 (Visual Fraction)
```json
{
  "type": "visual",
  "question_data": {
    "question": "Vælg ½:",
    "interactionType": "fraction_visual",
    "metadata": {
      "visualType": "circle",
      "totalParts": 2,
      "shadedParts": 1,
      "colors": {
        "shaded": "#8FB9D9",
        "unshaded": "#F9F8F6",
        "border": "#4A4A4A"
      },
      "size": 240,
      "showFractionLabel": true
    },
    "correctAnswer": {
      "numerator": 1,
      "denominator": 2
    },
    "explanation": "En halv = 1/2 = 5"
  }
}
```

#### AFTER Option 2 (Visual Math + Context)
```json
{
  "type": "visual",
  "question_data": {
    "question": "",
    "interactionType": "visual_math_notation",
    "metadata": {
      "operation": "÷",
      "operand1": 10,
      "operand2": 2,
      "showVisual": true,
      "visualItems": "🍎🍎🍎🍎🍎🍎🍎🍎🍎🍎",
      "groupSize": 2
    },
    "correctAnswer": 5,
    "explanation": "10 æbler delt i 2 grupper = 5 i hver"
  }
}
```
**Reading requirement:** Minimal ("Vælg ½" - just fraction symbol)  
**Cognitive load:** Low (visual representation)  
**Visual support:** Circle/pizza diagram with shading

---

### 7.3 Grade 1 - Counting (Current vs. Enhanced)

#### BEFORE (Basic Emoji)
```json
{
  "type": "number_input",
  "question_data": {
    "question": "Hvor mange hjerter? 💙💙💙💙💙💙💙",
    "correctAnswer": 7,
    "min": 1,
    "max": 10
  }
}
```
**Issues:** Emoji run together, harder to count, requires reading question

#### AFTER (Emoji Math with Grouping)
```json
{
  "type": "visual",
  "question_data": {
    "question": "",
    "interactionType": "emoji_math",
    "metadata": {
      "emoji": "💙",
      "groups": [7],
      "operation": "count",
      "spacing": 16,
      "emojiSize": "text-6xl",
      "arrangement": "horizontal"
    },
    "correctAnswer": 7,
    "explanation": "Der er 7 hjerter"
  }
}
```
**Improvements:**
- No question text needed
- Clear spacing between emoji (easier counting)
- Larger emoji (72px vs ~20px)
- Visual grouping assistance

---

### 7.4 Grade 3 - Multiplication (Current vs. Array)

#### BEFORE (Abstract)
```json
{
  "type": "number_input",
  "question_data": {
    "question": "2 × 3 = ?",
    "correctAnswer": 6,
    "min": 0,
    "max": 20
  }
}
```
**Problem:** Abstract, doesn't show what multiplication means

#### AFTER (Visual Array)
```json
{
  "type": "visual",
  "question_data": {
    "question": "Hvor mange i alt?",
    "interactionType": "visual_array",
    "metadata": {
      "rows": 2,
      "columns": 3,
      "itemType": "emoji",
      "emoji": "⭐",
      "itemSize": 48,
      "spacing": 12,
      "highlightOnHover": true
    },
    "correctAnswer": 6,
    "explanation": "2 rækker × 3 stjerner = 6"
  }
}
```
**Improvements:**
- Shows concrete representation of multiplication
- Interactive (hover highlights rows)
- Builds understanding of multiplication as repeated addition

---

### 7.5 Grade 3 - Time (Current vs. Clock)

#### BEFORE (Text + Emoji Clock)
```json
{
  "type": "multiple_choice",
  "question_data": {
    "question": "Hvad viser uret: 🕐 (kort viser på 3, lang viser på 12)?",
    "options": ["12:00", "1:00", "3:00", "6:00"],
    "correctIndex": 2
  }
}
```
**Problems:**
- Emoji clock is tiny, hard to see hands
- Requires reading long description
- No interactivity

#### AFTER (Interactive Clock)
```json
{
  "type": "visual",
  "question_data": {
    "question": "Hvad viser uret?",
    "interactionType": "clock_time",
    "metadata": {
      "hour": 3,
      "minute": 0,
      "clockSize": 280,
      "showMinuteMarks": false,
      "hourHandColor": "#4A4A4A",
      "minuteHandColor": "#8FB9D9",
      "showDigitalOption": true
    },
    "correctAnswer": "3:00",
    "explanation": "Klokken er 3"
  }
}
```
**Improvements:**
- Large, clear clock face (280px diameter)
- Color-coded hands (easier to distinguish)
- Minimal text
- Optional digital time display for learning

---

### 7.6 Grade 1 - Addition (Current vs. Visual)

#### BEFORE (Number Input)
```json
{
  "type": "number_input",
  "question_data": {
    "question": "2 + 3 = ?",
    "correctAnswer": 5,
    "min": 0,
    "max": 10
  }
}
```

#### AFTER (Emoji Math)
```json
{
  "type": "visual",
  "question_data": {
    "question": "",
    "interactionType": "emoji_math",
    "metadata": {
      "emoji": "🍎",
      "groups": [2, 3],
      "operation": "+",
      "spacing": 32,
      "emojiSize": "text-6xl",
      "arrangement": "horizontal"
    },
    "correctAnswer": 5,
    "explanation": "2 æbler + 3 æbler = 5 æbler"
  }
}
```
**Rendering Visual:**
```
🍎 🍎    +    🍎 🍎 🍎    =    ?
(group 1)   (symbol)  (group 2)

Answer options: [ 4 ]  [ 5 ]  [ 6 ]  [ 7 ]
```

---

### 7.7 Grade 2 - Subtraction (Current vs. Visual)

#### BEFORE
```json
{
  "type": "number_input",
  "question_data": {
    "question": "5 - 2 = ?",
    "correctAnswer": 3,
    "min": 0,
    "max": 10
  }
}
```

#### AFTER (Emoji Math with Crossing Out)
```json
{
  "type": "visual",
  "question_data": {
    "question": "",
    "interactionType": "emoji_math",
    "metadata": {
      "emoji": "🎈",
      "groups": [5],
      "operation": "-",
      "subtractCount": 2,
      "spacing": 16,
      "emojiSize": "text-6xl",
      "showCrossedOut": true
    },
    "correctAnswer": 3,
    "explanation": "5 balloner - 2 balloner = 3 tilbage"
  }
}
```
**Rendering Visual:**
```
🎈 🎈 ❌ ❌ 🎈
       (2 crossed out)

How many left? [ 2 ]  [ 3 ]  [ 4 ]  [ 5 ]
```

---

### 7.8 Summary Table: Text Load Reduction

| Exercise Type | Before (Words) | After (Words) | Reduction |
|---------------|----------------|---------------|-----------|
| Division | "6 ÷ 2 = ?" (2 symbols) | `6 ÷ 2 = ?` (visual) | 100% |
| Fractions | "Hvad er halvdelen af 10?" (5 words) | "Vælg ½:" (1 word) | 80% |
| Counting | "Hvor mange hjerter?" (2 words) | "" (0 words) | 100% |
| Multiplication | "2 × 3 = ?" (2 symbols) | Visual array (0 words) | 100% |
| Time | "Hvad viser uret: 🕐 (kort viser på 3, lang viser på 12)?" (13 words) | "Hvad viser uret?" (3 words) | 77% |
| Addition | "2 + 3 = ?" (2 symbols) | Emoji groups (0 words) | 100% |

**Average text reduction: ~80%**

---

## 8. Accessibility Considerations

### 8.1 Screen Reader Support

#### ARIA Labels for Visual Elements
```tsx
// Math notation
<div
  className="math-equation"
  role="math"
  aria-label="10 divideret med 2 er lig med spørgsmålstegn"
>
  <span aria-hidden="true">10 ÷ 2 = ?</span>
</div>

// Emoji groups
<div
  className="emoji-group"
  role="img"
  aria-label="3 æbler plus 2 æbler"
>
  <span aria-hidden="true">🍎🍎🍎 + 🍎🍎</span>
</div>

// Visual array
<div
  className="visual-array"
  role="img"
  aria-label="Array med 3 rækker og 4 kolonner, i alt 12 elementer"
>
  {/* Visual grid */}
</div>

// Fraction visual
<svg
  role="img"
  aria-label="Cirkel delt i 2 dele, 1 del skraveret, repræsenterer en halv"
>
  {/* SVG circle */}
</svg>

// Clock face
<div
  className="clock-face"
  role="img"
  aria-label="Ur viser klokken 3. Kort viser peger på 3, lang viser peger på 12"
>
  {/* Clock visualization */}
</div>
```

#### Answer Buttons
```tsx
<button
  aria-label="Svar 5"
  aria-pressed={selected === 5}
  role="radio"
  aria-checked={selected === 5}
>
  5
</button>
```

### 8.2 Keyboard Navigation

#### Focus Order
1. Question card (focusable but not interactive)
2. Interactive elements (array items, clock, etc.)
3. Answer option 1
4. Answer option 2
5. Answer option 3... (etc.)
6. Submit button
7. Hint button

#### Keyboard Shortcuts
- **Tab:** Navigate forward
- **Shift+Tab:** Navigate backward
- **Arrow keys:** Navigate between answer options
- **Enter/Space:** Select option
- **Escape:** Exit/cancel (if applicable)

#### Implementation
```tsx
// Answer options container
<div
  role="radiogroup"
  aria-labelledby="question-text"
  onKeyDown={(e) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      // Move to next option
    }
    if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      // Move to previous option
    }
  }}
>
  {/* Answer buttons */}
</div>
```

### 8.3 Color Blindness Accommodations

#### Never Rely on Color Alone
- **Use shapes + colors** for different elements
- **Use patterns** in fraction visuals (not just color fill)
- **Use labels** in addition to color coding

#### Color Combinations to Avoid
- ❌ Red + Green (common colorblindness)
- ❌ Blue + Purple (hard for some types)
- ❌ Light colors on light backgrounds

#### Safe Color Combinations (Protanopia/Deuteranopia friendly)
```typescript
const colorBlindSafe = {
  // Good contrast for most types of colorblindness
  primary: '#0077BB',      // Blue
  secondary: '#EE7733',    // Orange
  success: '#009988',      // Teal (not pure green)
  error: '#CC3311',        // Red-orange
  neutral: '#4A4A4A',      // Gray
};
```

#### Pattern-Based Fractions
```tsx
// Instead of just color, use patterns
<circle 
  fill="url(#pattern-diagonal-lines)"  // Shaded part
  stroke="#4A4A4A"
/>

<circle
  fill="white"                          // Unshaded part
  stroke="#4A4A4A"
/>
```

### 8.4 Low Vision Support

#### High Contrast Mode
```css
@media (prefers-contrast: high) {
  .math-symbol {
    font-weight: 800;
    text-shadow: 0 0 2px rgba(0, 0, 0, 0.3);
  }
  
  .interactive-element {
    border-width: 3px;  /* Thicker borders */
  }
  
  .emoji-display {
    filter: contrast(1.2);
  }
}
```

#### Reduced Motion
```css
@media (prefers-reduced-motion: reduce) {
  .interactive-element {
    transition: none;
  }
  
  .correct-feedback {
    animation: none;
    /* Use color change only, no movement */
    background: #A8C5A6;
  }
  
  .incorrect-feedback {
    animation: none;
    background: #E6A89C;
  }
}
```

#### Zoom Support
- **All elements scale properly** up to 200% zoom
- **No horizontal scrolling** at 200% zoom (WCAG requirement)
- **Touch targets remain 44×44px minimum** even at default zoom

### 8.5 Dyslexia-Friendly Design

#### Font Choices
- ✅ Use **sans-serif fonts** (Inter, Nunito)
- ✅ Avoid thin font weights (use 500+ for numbers)
- ✅ Generous letter spacing (0.05em)
- ❌ No italic or heavily stylized fonts

#### Layout
- ✅ Short lines (max 60 characters for text)
- ✅ Generous line height (1.4-1.5)
- ✅ Left-aligned text (not justified)
- ✅ Visual breaks between sections

#### Number Display
```css
.dyslexia-friendly-number {
  font-family: var(--font-number);  /* Monospace-style */
  font-size: 48px;
  letter-spacing: 0.1em;           /* Extra spacing */
  font-weight: 600;                /* Bold for clarity */
}
```

### 8.6 Touch vs. Mouse Optimization

#### Touch Devices (primary target)
- **Minimum 64×64px** touch targets (Apple HIG)
- **16px spacing** between interactive elements
- **No hover-only features** (always show interactive state)
- **Large drag handles** for drag-and-drop (if used)

#### Mouse/Pointer Devices
- **Hover states** for feedback
- **Cursor changes** to pointer on interactive elements
- **Tooltips** for additional context (optional)

---

## 9. Implementation Priority

### Phase 1: Foundation (Week 1-2) - CRITICAL
**Goal:** Replace most text-heavy exercises with visual alternatives

#### 1.1 Core Components
1. **VisualMathQuestion** ⭐⭐⭐ HIGH PRIORITY
   - Covers: Division, multiplication, basic operations
   - Impact: ~40% of Grade 3 exercises
   - Benefit: Massive reduction in reading requirement
   
2. **EmojiMathQuestion** ⭐⭐⭐ HIGH PRIORITY
   - Covers: Counting, addition, subtraction
   - Impact: ~60% of Grade 1-2 exercises
   - Benefit: Makes early math more engaging and visual

3. **Shared components**
   - `MathSymbol.tsx` - Reusable symbol renderer
   - `TouchableNumber.tsx` - Answer button component
   - `VisualFeedback.tsx` - Success/error animations

#### 1.2 Database Updates
- Create seed data with new visual question types
- Convert 10-15 existing exercises as examples
- Test JSONB schema validation

#### Deliverables:
- ✅ VisualMathQuestion component (fully functional)
- ✅ EmojiMathQuestion component (fully functional)
- ✅ Shared component library
- ✅ 15 converted exercises in seed data
- ✅ Accessibility testing (screen reader, keyboard nav)

---

### Phase 2: Advanced Visuals (Week 3-4)
**Goal:** Add specialized visual types for specific math concepts

#### 2.1 Specialized Components
1. **VisualArrayQuestion** ⭐⭐ MEDIUM PRIORITY
   - Covers: Multiplication arrays, grouping
   - Impact: ~20% of Grade 2-3 exercises
   - Benefit: Builds conceptual understanding of multiplication

2. **FractionVisualQuestion** ⭐⭐ MEDIUM PRIORITY
   - Covers: Simple fractions (½, ¼, ¾)
   - Impact: ~15% of Grade 3 exercises
   - Benefit: Makes abstract fractions concrete

#### 2.2 Enhanced Number Line
- Upgrade existing NumberLineQuestion
- Add visual jumps/arcs for operations
- Add emoji markers and range highlighting

#### Deliverables:
- ✅ VisualArrayQuestion component
- ✅ FractionVisualQuestion component
- ✅ Enhanced NumberLineQuestion
- ✅ 20+ new visual exercises
- ✅ Cross-browser testing

---

### Phase 3: Interactive Elements (Week 5-6)
**Goal:** Add highly interactive components for advanced topics

#### 3.1 Clock Component
1. **ClockQuestion** ⭐ LOWER PRIORITY
   - Covers: Time-telling exercises
   - Impact: ~10% of Grade 3 exercises
   - Benefit: Replaces tiny emoji clocks with interactive SVG

#### 3.2 Drag-and-Drop Enhancements (Optional)
- Visual grouping for drag-and-drop
- Emoji-based drag items
- Better visual feedback

#### Deliverables:
- ✅ ClockQuestion component
- ✅ Enhanced DragAndDrop visuals
- ✅ Complete visual exercise library
- ✅ Full documentation

---

### Phase 4: Content Migration (Week 7-8)
**Goal:** Convert existing exercises to visual format

#### 4.1 Grade 1 Conversion
- Convert 80%+ of exercises to visual format
- Focus on counting, basic addition/subtraction
- Prioritize emoji-based questions

#### 4.2 Grade 3 Conversion
- Convert 60%+ of exercises to visual format
- Focus on multiplication, division, fractions
- Prioritize math notation questions

#### 4.3 Quality Assurance
- User testing with 6-10 year olds
- Accessibility audit
- Performance testing
- Cross-device testing (iPad, Chromebook, touch laptops)

#### Deliverables:
- ✅ 50+ visual exercises for Grade 1
- ✅ 30+ visual exercises for Grade 3
- ✅ User testing report
- ✅ Accessibility compliance certification

---

### Implementation Checklist

#### ✅ Before You Start
- [ ] Review current exercise rendering pipeline
- [ ] Set up visual component testing environment
- [ ] Create emoji/symbol asset library
- [ ] Establish accessibility testing workflow

#### ✅ Phase 1 Checklist
- [ ] Create `src/components/exercise/types/visual/` directory
- [ ] Implement `MathSymbol.tsx`
- [ ] Implement `TouchableNumber.tsx`
- [ ] Implement `VisualMathQuestion.tsx`
- [ ] Implement `EmojiMathQuestion.tsx`
- [ ] Add TypeScript interfaces to `exercise.types.ts`
- [ ] Add Zod schemas to `exercise.schema.ts`
- [ ] Update `VisualExercise.tsx` router
- [ ] Create 15 test exercises
- [ ] Screen reader testing
- [ ] Keyboard navigation testing

#### ✅ Phase 2 Checklist
- [ ] Implement `VisualArrayQuestion.tsx`
- [ ] Implement `FractionVisualQuestion.tsx`
- [ ] Enhance `NumberLineQuestion.tsx`
- [ ] Create 20 test exercises
- [ ] Add hover interaction animations
- [ ] Test on touch devices (iPad)
- [ ] Test on desktop (mouse)

#### ✅ Phase 3 Checklist
- [ ] Implement `ClockQuestion.tsx` with SVG
- [ ] Add interactive clock hands (optional advanced feature)
- [ ] Create clock exercise templates
- [ ] Final accessibility audit
- [ ] Performance optimization
- [ ] Documentation completion

#### ✅ Phase 4 Checklist
- [ ] Convert Grade 1 seed data
- [ ] Convert Grade 3 seed data
- [ ] User testing sessions (5-10 children)
- [ ] Iterate based on feedback
- [ ] Teacher/parent review
- [ ] Final deployment

---

## 10. Technical Implementation Notes

### 10.1 Component Props Pattern
All visual question components should follow this pattern:

```typescript
interface VisualQuestionProps {
  metadata: SpecificMetadata;     // Type-specific configuration
  value: any;                     // Current answer
  onChange: (value: any) => void; // Answer change handler
  disabled?: boolean;             // Validation/feedback state
  className?: string;             // Style overrides
}
```

### 10.2 Rendering Performance
- **Emoji rendering:** Use native emoji, avoid emoji libraries (performance)
- **SVG optimization:** Keep SVG simple, avoid complex paths
- **Animation:** Use CSS transforms (hardware accelerated)
- **Images:** Lazy load, use WebP with PNG fallback

### 10.3 Browser Compatibility
- **Target browsers:** Chrome 90+, Safari 14+, Firefox 88+, Edge 90+
- **Touch events:** Support both touch and mouse
- **Emoji support:** Test emoji rendering across platforms
- **CSS Grid:** Used extensively, fully supported in target browsers

### 10.4 Testing Strategy
```typescript
// Component tests
describe('VisualMathQuestion', () => {
  it('renders math notation correctly', () => {});
  it('handles answer selection', () => {});
  it('respects disabled state', () => {});
  it('supports keyboard navigation', () => {});
  it('announces to screen readers', () => {});
});

// Visual regression tests
describe('Visual appearance', () => {
  it('matches snapshot at 100% zoom', () => {});
  it('matches snapshot at 200% zoom', () => {});
  it('matches snapshot in dark mode', () => {});
});

// Accessibility tests
describe('Accessibility', () => {
  it('has no axe violations', () => {});
  it('supports keyboard navigation', () => {});
  it('has proper ARIA labels', () => {});
});
```

---

## 11. Success Metrics

### Quantitative Metrics
- **Reading load reduction:** Target 80% fewer words per exercise
- **Completion time:** 20-30% faster exercise completion
- **Error rate:** 15% lower error rate (clearer questions)
- **Accessibility score:** 100% WCAG AA compliance, 95%+ AAA

### Qualitative Metrics
- **User testing:** 8/10+ satisfaction from children ages 6-10
- **Teacher feedback:** Positive reception from Danish educators
- **Parent feedback:** Easier for children to work independently
- **Engagement:** Higher completion rates for visual exercises

### A/B Testing Criteria
Compare visual exercises vs. text exercises:
- Time to first answer
- Accuracy rate
- Hint usage
- Session completion rate
- Return rate (do children come back?)

---

## Appendix A: Emoji Reference Guide

### Recommended Emoji by Category

#### Counting & Numbers (Grade 1)
```
🍎 Apple        - Universal, recognizable
⭐ Star         - High contrast, clear
💙 Blue Heart   - Colorful, distinct
🎈 Balloon      - Fun, child-friendly
🍪 Cookie       - Food, relatable
🎁 Gift         - Positive association
```

#### Animals (Grade 1-2)
```
🐶 Dog          - Familiar pet
🐱 Cat          - Familiar pet
🐭 Mouse        - Small, cute
🐹 Hamster      - Small, cute
🐰 Rabbit       - Recognizable
🦊 Fox          - Nordic connection
🐻 Bear         - Large, distinct
🐼 Panda        - Popular, friendly
```

#### Shapes & Objects (Grade 1-3)
```
🔵 Blue Circle
🟢 Green Circle
🔴 Red Circle
🟡 Yellow Circle
⬛ Black Square
⬜ White Square
🟦 Blue Square
🟩 Green Square
```

#### Food (Grade 2-3)
```
🍎 Apple
🍊 Orange
🍌 Banana
🍇 Grapes
🍓 Strawberry
🍒 Cherry
🥕 Carrot
🍕 Pizza (fractions!)
```

### Emoji Rendering Best Practices
- **Test on all platforms:** Emoji look different on Windows, Mac, iOS, Android
- **Use recent emoji:** Stick to emoji from Unicode 12.0 or earlier (2019)
- **Avoid compound emoji:** Skin tones, flags, complex combinations may not render
- **Provide fallbacks:** Always use `aria-label` for screen readers

---

## Appendix B: Math Symbol Unicode Reference

```
ADDITION
+ Plus Sign           U+002B  (Standard keyboard)
＋ Fullwidth Plus     U+FF0B  (Wider, Asian typography)

SUBTRACTION
- Hyphen-Minus        U+002D  (Standard keyboard)
− Minus Sign          U+2212  (Proper math symbol) ✅ RECOMMENDED
⁻ Superscript Minus   U+207B  (Exponents)

MULTIPLICATION
× Multiplication Sign U+00D7  ✅ RECOMMENDED
· Middle Dot          U+00B7  (Alternate)
∗ Asterisk Operator   U+2217  (Math symbol)
* Asterisk            U+002A  (Standard keyboard)

DIVISION
÷ Division Sign       U+00F7  ✅ RECOMMENDED
/ Solidus (Slash)     U+002F  (Fractions)
⁄ Fraction Slash      U+2044  (Proper fraction symbol)

EQUALITY
= Equals Sign         U+003D  ✅ RECOMMENDED
≈ Almost Equal To     U+2248  (Approximation)
≠ Not Equal To        U+2260  (Inequality)

COMPARISON
< Less Than           U+003C
> Greater Than        U+003E
≤ Less or Equal       U+2264
≥ Greater or Equal    U+2265

FRACTIONS (Unicode)
½ Vulgar Fraction One Half      U+00BD
⅓ Vulgar Fraction One Third     U+2153
¼ Vulgar Fraction One Quarter   U+00BC
¾ Vulgar Fraction Three Quarters U+00BE
```

**Recommendation:** Use proper math symbols (U+2212 for minus, U+00D7 for multiply, U+00F7 for divide) for better typography and consistency across browsers.

---

## Appendix C: Color Accessibility Matrix

### Contrast Ratios (WCAG AA/AAA Compliance)

| Text Color | Background | Contrast | WCAG AA | WCAG AAA | Notes |
|------------|------------|----------|---------|----------|-------|
| #4A4A4A (Charcoal) | #F9F8F6 (Snow) | 8.2:1 | ✅ Pass | ✅ Pass | Primary text |
| #989898 (Stone) | #F9F8F6 (Snow) | 3.8:1 | ✅ Pass (Large) | ❌ Fail | Secondary text |
| #8FB9D9 (Blue) | #F9F8F6 (Snow) | 2.7:1 | ❌ Fail | ❌ Fail | Use for shapes only |
| #FFFFFF (White) | #8FB9D9 (Blue) | 3.2:1 | ✅ Pass (Large) | ❌ Fail | Button text |
| #4A4A4A (Charcoal) | #FDFCFB (Birch) | 8.5:1 | ✅ Pass | ✅ Pass | Card text |
| #A8C5A6 (Green) | #F9F8F6 (Snow) | 2.9:1 | ❌ Fail | ❌ Fail | Use for shapes only |

**Key Takeaways:**
- Use **Charcoal (#4A4A4A)** for all critical text
- Use **Stone Gray (#989898)** only for large text (18px+)
- Never use brand colors (blue, green, coral) for text - shapes/symbols only
- For buttons with colored backgrounds, use white text with 3:1+ contrast

---

## Appendix D: Responsive Breakpoints

```typescript
const breakpoints = {
  mobile: '320px - 767px',   // iPhone SE to large phones
  tablet: '768px - 1023px',  // iPad, Android tablets
  desktop: '1024px+',        // Laptops, desktops
};

const exerciseSizing = {
  // Math symbols
  mobile: {
    mathSymbol: '48px',      // 3rem
    emoji: '56px',           // 3.5rem
    answerButton: '64px',    // 4rem
  },
  tablet: {
    mathSymbol: '56px',      // 3.5rem
    emoji: '64px',           // 4rem
    answerButton: '72px',    // 4.5rem
  },
  desktop: {
    mathSymbol: '64px',      // 4rem
    emoji: '72px',           // 4.5rem
    answerButton: '80px',    // 5rem
  },
};
```

---

## Final Notes

### Design Philosophy Summary
1. **Visual First:** Show, don't tell
2. **Minimal Text:** Max 3-5 words per exercise
3. **Large & Clear:** Nothing smaller than 40px for interactive elements
4. **Accessible Always:** WCAG AA minimum, AAA target
5. **Culturally Appropriate:** Nordic aesthetic, universal symbols

### Next Steps for Implementation
1. **Review this spec** with development team
2. **Create Figma prototypes** for Phase 1 components
3. **User test prototypes** with 3-5 children (remote or in-person)
4. **Iterate designs** based on feedback
5. **Begin Phase 1 development** with approved designs

### Questions for Stakeholders
1. Do we want to support multiple languages later? (affects emoji choices)
2. Should we add sound effects for correct/incorrect answers?
3. Do we want to track analytics on visual vs. text exercise performance?
4. Should we provide a settings toggle for parents to choose text vs. visual?

---

**Document Version:** 1.0  
**Last Updated:** February 24, 2026  
**Status:** Ready for Development  
**Estimated Implementation Time:** 6-8 weeks (all phases)


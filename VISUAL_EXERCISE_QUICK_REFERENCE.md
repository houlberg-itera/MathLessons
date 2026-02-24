# Visual Exercise Quick Reference Guide
## MathLessons - Component Visual Mockups

**For Developers & Designers**  
**Companion to:** VISUAL_EXERCISE_DESIGN_SPECS.md  
**Created:** February 24, 2026

---

## Quick Navigation
- [Visual Math Notation](#1-visual-math-notation)
- [Emoji Math](#2-emoji-math)
- [Visual Array](#3-visual-array)
- [Fraction Visual](#4-fraction-visual)
- [Clock Question](#5-clock-question)
- [Enhanced Number Line](#6-enhanced-number-line)

---

## 1. Visual Math Notation

### Use Case
Division, multiplication, basic operations without text

### Component
`VisualMathQuestion.tsx`

### Visual Mockup
```
╔════════════════════════════════════════════════════╗
║                                                    ║
║                                                    ║
║              10   ÷   2   =   ?                   ║
║              ━━       ━             ━              ║
║           (blue)  (coral)        (charcoal)       ║
║           64px    48px           64px             ║
║                                                    ║
║                                                    ║
║       ┌────┐  ┌────┐  ┌────┐  ┌────┐             ║
║       │ 3  │  │ 4  │  │ 5  │  │ 6  │             ║
║       └────┘  └────┘  └────┘  └────┘             ║
║        80×80px tiles, bold numbers                ║
║                                                    ║
╚════════════════════════════════════════════════════╝
```

### Key Features
- ✅ Zero reading required
- ✅ Color-coded elements (blue numbers, coral operators)
- ✅ Large, clear symbols (48-64px)
- ✅ Minimal cognitive load

### JSON Example
```json
{
  "interactionType": "visual_math_notation",
  "metadata": {
    "operation": "÷",
    "operand1": 10,
    "operand2": 2
  },
  "correctAnswer": 5
}
```

---

## 2. Emoji Math

### Use Case
Counting, addition, subtraction with visual objects

### Component
`EmojiMathQuestion.tsx`

### Visual Mockup - Addition
```
╔════════════════════════════════════════════════════╗
║                                                    ║
║                                                    ║
║         🍎 🍎 🍎    +    🍎 🍎                    ║
║         (group 1)  72px  (group 2)                ║
║             32px gap                               ║
║                                                    ║
║                 =   ?                              ║
║                                                    ║
║       ┌────┐  ┌────┐  ┌────┐  ┌────┐             ║
║       │ 3  │  │ 4  │  │ 5  │  │ 6  │             ║
║       └────┘  └────┘  └────┘  └────┘             ║
║                                                    ║
╚════════════════════════════════════════════════════╝
```

### Visual Mockup - Subtraction
```
╔════════════════════════════════════════════════════╗
║                                                    ║
║         🎈 🎈 🎈 🎈 🎈                            ║
║                                                    ║
║                  −                                 ║
║                                                    ║
║            🎈̶ 🎈̶    (crossed out)                 ║
║                                                    ║
║         How many left?                             ║
║                                                    ║
║         ┌────┐  ┌────┐  ┌────┐                   ║
║         │ 2  │  │ 3  │  │ 4  │                   ║
║         └────┘  └────┘  └────┘                   ║
║                                                    ║
╚════════════════════════════════════════════════════╝
```

### Key Features
- ✅ Concrete visual representation
- ✅ Clear grouping with spacing
- ✅ Subtraction shows crossed-out items
- ✅ Fun and engaging for young children

### JSON Example
```json
{
  "interactionType": "emoji_math",
  "metadata": {
    "emoji": "🍎",
    "groups": [3, 2],
    "operation": "+",
    "spacing": 32,
    "emojiSize": "text-6xl"
  },
  "correctAnswer": 5
}
```

---

## 3. Visual Array

### Use Case
Multiplication as repeated addition, counting in groups

### Component
`VisualArrayQuestion.tsx`

### Visual Mockup - Dot Array
```
╔════════════════════════════════════════════════════╗
║                                                    ║
║        Hvor mange i alt?                           ║
║                                                    ║
║             ●  ●  ●  ●                            ║
║             ●  ●  ●  ●                            ║
║             ●  ●  ●  ●                            ║
║                                                    ║
║        (3 rows × 4 columns = 12)                  ║
║        40px dots, 12px spacing                     ║
║        Hover highlights row                        ║
║                                                    ║
║        Svar: ┌────────┐                           ║
║              │   __   │  (number input)           ║
║              └────────┘                            ║
║                                                    ║
╚════════════════════════════════════════════════════╝
```

### Visual Mockup - Emoji Array
```
╔════════════════════════════════════════════════════╗
║                                                    ║
║        Hvor mange stjerner?                        ║
║                                                    ║
║          ⭐ ⭐ ⭐ ⭐ ⭐                           ║
║          ⭐ ⭐ ⭐ ⭐ ⭐                           ║
║                                                    ║
║        (2 rows × 5 columns = 10)                  ║
║                                                    ║
║        ┌────┐  ┌────┐  ┌────┐  ┌────┐            ║
║        │ 8  │  │ 9  │  │ 10 │  │ 11 │            ║
║        └────┘  └────┘  └────┘  └────┘            ║
║                                                    ║
╚════════════════════════════════════════════════════╝
```

### Key Features
- ✅ Shows multiplication visually
- ✅ Interactive hover (highlights rows)
- ✅ Builds understanding of arrays
- ✅ Three styles: dots, squares, emoji

### JSON Example
```json
{
  "interactionType": "visual_array",
  "metadata": {
    "rows": 3,
    "columns": 4,
    "itemType": "dot",
    "itemColor": "#8FB9D9",
    "itemSize": 40,
    "spacing": 12,
    "highlightOnHover": true
  },
  "correctAnswer": 12
}
```

---

## 4. Fraction Visual

### Use Case
Understanding fractions as parts of a whole

### Component
`FractionVisualQuestion.tsx`

### Visual Mockup - Circle (Pizza)
```
╔════════════════════════════════════════════════════╗
║                                                    ║
║        Vælg halvdelen:                             ║
║                                                    ║
║              ╭─────────╮                           ║
║             ╱ █████ │  ╲                          ║
║            │  █████ │   │                          ║
║             ╲ █████ │  ╱                          ║
║              ╰─────────╯                           ║
║                                                    ║
║        (240px diameter, ½ shaded)                 ║
║                                                    ║
║        ┌─────┐  ┌─────┐  ┌─────┐                 ║
║        │ 1/2 │  │ 1/4 │  │ 3/4 │                 ║
║        └─────┘  └─────┘  └─────┘                 ║
║                                                    ║
╚════════════════════════════════════════════════════╝
```

### Visual Mockup - Rectangle Bar
```
╔════════════════════════════════════════════════════╗
║                                                    ║
║        Hvor meget er skraveret?                    ║
║                                                    ║
║          ┌────────┬────────┬────────┬────────┐    ║
║          │ ██████ │ ██████ │        │        │    ║
║          │ ██████ │ ██████ │        │        │    ║
║          └────────┴────────┴────────┴────────┘    ║
║                                                    ║
║        (2 out of 4 parts shaded = 2/4 = 1/2)      ║
║                                                    ║
║        ┌─────┐  ┌─────┐  ┌─────┐                 ║
║        │ 1/2 │  │ 2/3 │  │ 3/4 │                 ║
║        └─────┘  └─────┘  └─────┘                 ║
║                                                    ║
╚════════════════════════════════════════════════════╝
```

### Key Features
- ✅ Multiple visual representations (circle, rectangle, bar)
- ✅ Clear shading with patterns (accessible)
- ✅ Shows fractions as parts of whole
- ✅ Fraction labels for learning

### JSON Example
```json
{
  "interactionType": "fraction_visual",
  "metadata": {
    "visualType": "circle",
    "totalParts": 2,
    "shadedParts": 1,
    "size": 240,
    "showFractionLabel": true
  },
  "correctAnswer": {
    "numerator": 1,
    "denominator": 2
  }
}
```

---

## 5. Clock Question

### Use Case
Teaching time-telling with analog clocks

### Component
`ClockQuestion.tsx`

### Visual Mockup
```
╔════════════════════════════════════════════════════╗
║                                                    ║
║        Hvad viser uret?                            ║
║                                                    ║
║                    12                              ║
║                     ⋮                              ║
║                     │                              ║
║        9 ───────────┼───────── 3                  ║
║                     │                              ║
║                     ⋮                              ║
║                    6                               ║
║                                                    ║
║        (280px diameter clock)                      ║
║        Hour hand: charcoal, thick, short           ║
║        Minute hand: blue, thin, long               ║
║                                                    ║
║        ┌───────┐  ┌───────┐  ┌───────┐           ║
║        │ 3:00  │  │ 6:00  │  │ 9:00  │           ║
║        └───────┘  └───────┘  └───────┘           ║
║                                                    ║
╚════════════════════════════════════════════════════╝
```

### Visual Mockup - 3:30
```
╔════════════════════════════════════════════════════╗
║                                                    ║
║        Hvad viser uret?                            ║
║                                                    ║
║                    12                              ║
║                     ⋮                              ║
║                     ↓ (minute hand to 6)          ║
║        9 ─────→─────┼───────── 3                  ║
║          (hour hand between 3 and 4)              ║
║                     │                              ║
║                    6                               ║
║                                                    ║
║        ┌───────┐  ┌───────┐  ┌───────┐           ║
║        │ 3:00  │  │ 3:30  │  │ 4:00  │           ║
║        └───────┘  └───────┘  └───────┘           ║
║                                                    ║
╚════════════════════════════════════════════════════╝
```

### Key Features
- ✅ Large, clear clock face (280px)
- ✅ Color-coded hands (easy to distinguish)
- ✅ Simplified for early learners (hour marks only)
- ✅ SVG-based for crisp rendering

### JSON Example
```json
{
  "interactionType": "clock_time",
  "metadata": {
    "hour": 3,
    "minute": 30,
    "clockSize": 280,
    "showMinuteMarks": false,
    "hourHandColor": "#4A4A4A",
    "minuteHandColor": "#8FB9D9"
  },
  "correctAnswer": "3:30"
}
```

---

## 6. Enhanced Number Line

### Use Case
Number positioning, addition/subtraction jumps

### Component
`NumberLineQuestion.tsx` (enhanced)

### Visual Mockup - Basic Selection
```
╔════════════════════════════════════════════════════╗
║                                                    ║
║              🍎 🍎 🍎 🍎 🍎                       ║
║                                                    ║
║              Hvor mange æbler?                     ║
║                                                    ║
║    ┌───┬───┬───┬───┬───┬───┬───┬───┬───┬───┐    ║
║    │ 1 │ 2 │ 3 │ 4 │ 5 │ 6 │ 7 │ 8 │ 9 │ 10│    ║
║    └───┴───┴───┴───┴───┴───┴───┴───┴───┴───┘    ║
║     64×64px tiles, touch-friendly                 ║
║                                                    ║
╚════════════════════════════════════════════════════╝
```

### Visual Mockup - Addition Jump
```
╔════════════════════════════════════════════════════╗
║                                                    ║
║              3  +  2  =  ?                        ║
║                                                    ║
║              🐸 (frog at position 3)              ║
║              ╰─────────╮  (jump arc)              ║
║                        ↓                           ║
║    ┌───┬───┬───┬───┬───┬───┬───┬───┬───┬───┐    ║
║    │ 0 │ 1 │ 2 │ 3 │ 4 │ 5 │ 6 │ 7 │ 8 │ 9 │    ║
║    └───┴───┴───┴───┴───┴───┴───┴───┴───┴───┘    ║
║                                                    ║
║    Frøen hopper 2 frem. Hvor lander den?         ║
║                                                    ║
║         ┌────┐  ┌────┐  ┌────┐                   ║
║         │ 4  │  │ 5  │  │ 6  │                   ║
║         └────┘  └────┘  └────┘                   ║
║                                                    ║
╚════════════════════════════════════════════════════╝
```

### Key Features
- ✅ Visual jumps/arcs for operations (NEW)
- ✅ Emoji markers for context (NEW)
- ✅ Range highlighting (NEW)
- ✅ Touch-friendly number tiles

### JSON Example
```json
{
  "interactionType": "number_line",
  "metadata": {
    "min": 0,
    "max": 10,
    "visualItems": "🍎🍎🍎🍎🍎",
    "showOperation": {
      "type": "addition",
      "start": 3,
      "jump": 2,
      "showArc": true,
      "arcColor": "#A8C5A6"
    },
    "markerEmoji": "🐸"
  },
  "correctAnswer": { "position": 5 }
}
```

---

## Component Size Reference

### Touch Targets
```
┌──────────────────────────────────────┐
│ Minimum Touch Target: 64×64px        │
│ ┌────────┐                           │
│ │  64px  │  (Apple HIG standard)     │
│ │   ×    │                           │
│ │  64px  │                           │
│ └────────┘                           │
│                                      │
│ Recommended: 72-80px for answers     │
│ ┌──────────┐                         │
│ │   80px   │  (easier for children)  │
│ │    ×     │                         │
│ │   80px   │                         │
│ └──────────┘                         │
└──────────────────────────────────────┘
```

### Font Sizes
```
┌──────────────────────────────────────┐
│ Math Symbols (Primary Display)      │
│                                      │
│        10  ÷  2  =  ?                │
│        ━━  ━  ━     ━                │
│        64px (4rem)                   │
│                                      │
├──────────────────────────────────────┤
│ Emoji (Visual Elements)              │
│                                      │
│           🍎 🍎 🍎                   │
│            72px (4.5rem)             │
│                                      │
├──────────────────────────────────────┤
│ Answer Options                       │
│                                      │
│     [ 3 ]  [ 4 ]  [ 5 ]             │
│       32-36px (2-2.25rem)            │
│                                      │
├──────────────────────────────────────┤
│ Question Text (Minimal)              │
│                                      │
│     Hvor mange i alt?                │
│          24px (1.5rem)               │
│                                      │
└──────────────────────────────────────┘
```

---

## Color Usage Guide

### Math Elements
```css
.number {
  color: #8FB9D9;  /* grade1Nordic-blue */
}

.operator {
  color: #E6A89C;  /* grade1Nordic-coral */
}

.equals {
  color: #4A4A4A;  /* grade1Nordic-charcoal */
}
```

### Interactive States
```css
/* Default */
.answer-button {
  background: white;
  border: 2px solid #D8D8D8;  /* grade1Nordic-mist */
  color: #4A4A4A;              /* grade1Nordic-charcoal */
}

/* Hover */
.answer-button:hover {
  border-color: #8FB9D9;       /* grade1Nordic-blue */
  box-shadow: 0 4px 12px rgba(143, 185, 217, 0.2);
}

/* Selected */
.answer-button.selected {
  background: #8FB9D9;         /* grade1Nordic-blue */
  border-color: #8FB9D9;
  color: white;
}

/* Correct Feedback */
.answer-button.correct {
  background: #A8C5A6;         /* grade1Nordic-green */
  border-color: #A8C5A6;
  color: white;
}

/* Incorrect Feedback */
.answer-button.incorrect {
  background: #E6A89C;         /* grade1Nordic-coral */
  border-color: #E6A89C;
  color: white;
}
```

---

## Spacing Guide

### Vertical Spacing
```
Container Padding:        32px (2rem)
Section Gap:              40px (2.5rem)
Question to Answers:      40px (2.5rem)
Element Internal Padding: 12-16px
```

### Horizontal Spacing
```
Math Equation Elements:   24px (1.5rem)
Emoji Groups:             32px (2rem)
Answer Button Gap:        16px (1rem)
Array Item Spacing:       12px (0.75rem)
```

---

## Implementation Checklist

### ✅ Phase 1: Core Components (Weeks 1-2)
- [ ] Create `src/components/exercise/types/visual/` directory
- [ ] Implement `VisualMathQuestion.tsx`
  - [ ] Math symbol rendering with colors
  - [ ] Large number display (64px)
  - [ ] Answer option grid
  - [ ] Accessibility (ARIA labels)
- [ ] Implement `EmojiMathQuestion.tsx`
  - [ ] Emoji grouping with spacing
  - [ ] Addition layout (groups + operator)
  - [ ] Subtraction with crossed-out items
  - [ ] Touch-friendly answer buttons
- [ ] Create shared components
  - [ ] `MathSymbol.tsx` (reusable symbol renderer)
  - [ ] `TouchableNumber.tsx` (answer button)
  - [ ] `VisualFeedback.tsx` (animations)
- [ ] Update TypeScript types in `exercise.types.ts`
- [ ] Add Zod schemas in `exercise.schema.ts`
- [ ] Update `VisualExercise.tsx` router component
- [ ] Create 15 test exercises in seed data
- [ ] Test accessibility (screen reader, keyboard)

### ✅ Phase 2: Advanced Visuals (Weeks 3-4)
- [ ] Implement `VisualArrayQuestion.tsx`
  - [ ] Dot array rendering
  - [ ] Emoji array rendering
  - [ ] Hover row/column highlighting
  - [ ] Responsive grid layout
- [ ] Implement `FractionVisualQuestion.tsx`
  - [ ] Circle/pizza SVG rendering
  - [ ] Rectangle bar rendering
  - [ ] Shading with patterns (colorblind-safe)
  - [ ] Fraction label display
- [ ] Enhance `NumberLineQuestion.tsx`
  - [ ] Add visual jump arcs
  - [ ] Add emoji markers
  - [ ] Add range highlighting
  - [ ] Improve touch targets
- [ ] Create 20 test exercises
- [ ] Cross-browser testing

### ✅ Phase 3: Interactive Elements (Weeks 5-6)
- [ ] Implement `ClockQuestion.tsx`
  - [ ] SVG clock face (280px)
  - [ ] Color-coded hands
  - [ ] Hour number labels (12, 3, 6, 9)
  - [ ] Optional minute marks
- [ ] Final accessibility audit
- [ ] Performance optimization
- [ ] Documentation completion

### ✅ Phase 4: Content Migration (Weeks 7-8)
- [ ] Convert 50+ Grade 1 exercises to visual format
- [ ] Convert 30+ Grade 3 exercises to visual format
- [ ] User testing with children (5-10 participants)
- [ ] Iterate based on feedback
- [ ] Final deployment

---

## Quick Command Reference

### Creating a Visual Exercise (Database)
```sql
INSERT INTO exercises (lesson_id, type, order_num, points, question_data, correct_answer, hints) 
VALUES (
  1,
  'visual',
  1,
  10,
  '{
    "question": "",
    "interactionType": "visual_math_notation",
    "metadata": {
      "operation": "÷",
      "operand1": 10,
      "operand2": 2
    },
    "correctAnswer": 5,
    "explanation": "10 delt med 2 er 5"
  }'::jsonb,
  '{
    "data": 5,
    "interactionType": "visual_math_notation"
  }'::jsonb,
  '["Tænk på 10 æbler delt mellem 2 børn"]'::jsonb
);
```

### Component Usage (React)
```tsx
import { VisualExercise } from '@/components/exercise/types/VisualExercise';

<VisualExercise
  interactionType="visual_math_notation"
  metadata={{
    operation: '÷',
    operand1: 10,
    operand2: 2,
  }}
  value={localAnswer}
  onChange={setLocalAnswer}
  disabled={isSubmitting}
/>
```

---

## Design Tokens (Tailwind Classes)

### Common Classes
```typescript
// Container
'bg-grade1Nordic-birch border border-grade1Nordic-mist rounded-3xl p-8'

// Math Symbol
'text-6xl font-bold text-grade1Nordic-charcoal font-number'

// Emoji Display
'text-7xl leading-none'

// Answer Button
'w-20 h-20 rounded-2xl border-2 text-3xl font-semibold 
 transition-all duration-200 focus:ring-4 focus:ring-grade1Nordic-blue/20'

// Answer Button - Default
'bg-white border-grade1Nordic-mist text-grade1Nordic-charcoal 
 hover:border-grade1Nordic-blue hover:shadow-md'

// Answer Button - Selected
'bg-grade1Nordic-blue border-grade1Nordic-blue text-white'

// Question Text
'text-2xl font-medium text-grade1Nordic-charcoal text-center mb-10'
```

---

## Browser Testing Checklist

### Desktop Browsers
- [ ] Chrome 90+ (Windows, macOS)
- [ ] Firefox 88+ (Windows, macOS)
- [ ] Safari 14+ (macOS)
- [ ] Edge 90+ (Windows)

### Mobile Browsers
- [ ] Safari iOS 14+ (iPhone, iPad)
- [ ] Chrome Android 90+
- [ ] Samsung Internet

### Specific Tests
- [ ] Emoji rendering (platform consistency)
- [ ] Touch interactions (tap, drag)
- [ ] Keyboard navigation (Tab, Arrow keys)
- [ ] Screen reader (NVDA, JAWS, VoiceOver)
- [ ] Zoom to 200% (WCAG requirement)
- [ ] Reduced motion mode
- [ ] High contrast mode

---

## Resources

### Unicode References
- **Math Symbols:** https://www.compart.com/en/unicode/category/Sm
- **Emoji:** https://emojipedia.org/
- **ARIA Labels:** https://www.w3.org/WAI/ARIA/apg/

### Design Tools
- **Figma:** For mockups and prototypes
- **Contrast Checker:** https://webaim.org/resources/contrastchecker/
- **Screen Reader Testing:** Use NVDA (free), JAWS (trial), or VoiceOver (Mac/iOS)

### Accessibility Standards
- **WCAG 2.1 AA:** Minimum requirement
- **WCAG 2.1 AAA:** Target for educational content
- **Apple HIG:** Touch target sizes, iOS guidelines
- **Material Design:** Android accessibility guidelines

---

**Quick Reference Version:** 1.0  
**Last Updated:** February 24, 2026  
**For Full Specs, See:** VISUAL_EXERCISE_DESIGN_SPECS.md


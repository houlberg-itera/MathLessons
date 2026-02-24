# Visual Exercise Schema Reference

**Purpose:** Define the new JSONB `question_data` format for visual-first exercises

**Status:** Draft Specification  
**Version:** 1.0

---

## Overview

This document specifies the JSONB schema for visual-first exercises. All examples are backward-compatible with existing text-based exercises.

### Backward Compatibility Strategy

1. **Old field preserved:** `question` (text) remains
2. **New field primary:** `visualQuestion` (emoji/visual) takes precedence
3. **Component logic:** Check for `visualQuestion` first, fallback to `question`

---

## Universal Fields (All Exercise Types)

```typescript
interface BaseVisualExercise {
  // LEGACY (keep for backward compatibility)
  question?: string;              // "Hvad er 2 + 2?"
  explanation?: string;           // Shown after answer
  
  // NEW VISUAL FIELDS (primary)
  visualQuestion?: string;        // "🍎🍎 + 🍎🍎 = ?"
  textPrompt?: string;            // "Hvor mange?" (max 5 words)
  
  // VISUAL METADATA
  visualMetadata?: {
    emojiSet?: string;            // Primary emoji used (e.g., "🍎")
    colorScheme?: string;         // "blue" | "green" | "orange"
    layout?: string;              // "row" | "grid" | "circle"
    animationStyle?: string;      // "bounce" | "fade" | "slide"
    showTextLabels?: boolean;     // Force show text even in visual mode
  };
}
```

---

## Exercise Type: Multiple Choice

### Schema

```typescript
interface VisualMultipleChoiceQuestion extends BaseVisualExercise {
  type: "multiple_choice";
  
  // LEGACY FORMAT (keep)
  options: string[];              // ["2", "3", "4", "5"]
  correctIndex: number;           // 2 (zero-based)
  
  // NEW VISUAL FORMAT (primary)
  visualOptions?: Array<{
    value: string;               // "4" (the answer value)
    visual?: string;             // "🍎🍎🍎🍎" (visual representation)
    icon?: string;               // Alternative to emoji (Lucide icon name)
    image?: string;              // URL to image (for complex visuals)
    label?: string;              // Optional text label (≤3 words)
  }>;
}
```

### Example 1: Simple Addition (Visual-First)

```json
{
  "type": "multiple_choice",
  "visualQuestion": "🐸🐸🐸 + 🐸🐸 = ?",
  "textPrompt": "Hvor mange?",
  "visualOptions": [
    {"value": "3", "visual": "🐸🐸🐸"},
    {"value": "4", "visual": "🐸🐸🐸🐸"},
    {"value": "5", "visual": "🐸🐸🐸🐸🐸"},
    {"value": "6", "visual": "🐸🐸🐸🐸🐸🐸"}
  ],
  "correctIndex": 2,
  "visualMetadata": {
    "emojiSet": "🐸",
    "layout": "row"
  }
}
```

**Corresponding `correct_answer`:**
```json
{"index": 2, "value": "5"}
```

---

### Example 2: Counting (Hybrid - Visual + Number)

```json
{
  "type": "multiple_choice",
  "visualQuestion": "🦋🦋🦋🦋🦋🦋🦋",
  "textPrompt": "",
  "visualOptions": [
    {"value": "5", "visual": "5️⃣", "label": "5"},
    {"value": "6", "visual": "6️⃣", "label": "6"},
    {"value": "7", "visual": "7️⃣", "label": "7"},
    {"value": "8", "visual": "8️⃣", "label": "8"}
  ],
  "correctIndex": 2,
  "visualMetadata": {
    "emojiSet": "🦋",
    "layout": "row"
  }
}
```

---

### Example 3: Shape Recognition (Icon-Based)

```json
{
  "type": "multiple_choice",
  "visualQuestion": "🔵",
  "textPrompt": "Hvad hedder den?",
  "visualOptions": [
    {"value": "cirkel", "visual": "⭕", "label": "Cirkel"},
    {"value": "firkant", "visual": "⬜", "label": "Firkant"},
    {"value": "trekant", "visual": "🔺", "label": "Trekant"}
  ],
  "correctIndex": 0,
  "visualMetadata": {
    "layout": "grid"
  }
}
```

---

## Exercise Type: Fill Blank

### Schema

```typescript
interface VisualFillBlankQuestion extends BaseVisualExercise {
  type: "fill_blank";
  
  // LEGACY FORMAT (keep)
  question: string;               // "1, 2, 3, ___, 5"
  correctAnswers: string[];       // ["4"]
  placeholder?: string;           // "?"
  caseSensitive?: boolean;
  
  // NEW VISUAL FORMAT (primary)
  sequenceType?: "number" | "letter" | "emoji";
  visualSequence?: string[];      // ["1️⃣", "2️⃣", "3️⃣", "❓", "5️⃣"]
  blankIndex?: number;            // 3 (which position is blank)
  inputStyle?: "numberPad" | "keyboard" | "stepper";
}
```

### Example 1: Number Sequence (Visual)

```json
{
  "type": "fill_blank",
  "sequenceType": "number",
  "visualSequence": ["1️⃣", "2️⃣", "3️⃣", "❓", "5️⃣"],
  "blankIndex": 3,
  "correctAnswers": ["4"],
  "textPrompt": "Hvilket tal?",
  "inputStyle": "numberPad",
  "visualMetadata": {
    "layout": "row",
    "showTextLabels": true
  }
}
```

**Corresponding `correct_answer`:**
```json
{"value": "4"}
```

---

### Example 2: Skip Counting (Visual)

```json
{
  "type": "fill_blank",
  "sequenceType": "number",
  "visualSequence": ["5️⃣", "🔟", "❓", "2️⃣0️⃣"],
  "blankIndex": 2,
  "correctAnswers": ["15"],
  "textPrompt": "Tæl i femmer",
  "inputStyle": "numberPad",
  "visualMetadata": {
    "layout": "row"
  }
}
```

---

## Exercise Type: Drag Drop

### Schema

```typescript
interface VisualDragDropQuestion extends BaseVisualExercise {
  type: "drag_drop";
  
  // CORE FIELDS (enhanced)
  items: Array<{
    id: string;
    content: string;             // "2" or "🍎🍎"
    visual?: string;             // Primary visual (emoji)
    type?: "text" | "emoji" | "number";
  }>;
  
  dropZones: Array<{
    id: string;
    label: string;               // "Even" or ""
    visual?: string;             // "✅" icon/emoji for zone
    iconHint?: string;           // Icon to show what goes here
    acceptsType?: string;        // Optional type restriction
  }>;
  
  correctPairs: Array<{
    itemId: string;
    zoneId: string;
  }>;
  
  // VISUAL ENHANCEMENTS
  scenario?: "sorting" | "grouping" | "matching" | "building";
  autoCheck?: boolean;           // Check on drop vs manual submit
}
```

### Example 1: Even/Odd Sorting (Visual)

```json
{
  "type": "drag_drop",
  "visualQuestion": "",
  "textPrompt": "Sorter tallene",
  "scenario": "sorting",
  "items": [
    {"id": "n2", "visual": "2️⃣", "content": "2", "type": "number"},
    {"id": "n3", "visual": "3️⃣", "content": "3", "type": "number"},
    {"id": "n4", "visual": "4️⃣", "content": "4", "type": "number"},
    {"id": "n5", "visual": "5️⃣", "content": "5", "type": "number"}
  ],
  "dropZones": [
    {"id": "even", "label": "Lige", "visual": "✅"},
    {"id": "odd", "label": "Ulige", "visual": "✅"}
  ],
  "correctPairs": [
    {"itemId": "n2", "zoneId": "even"},
    {"itemId": "n3", "zoneId": "odd"},
    {"itemId": "n4", "zoneId": "even"},
    {"itemId": "n5", "zoneId": "odd"}
  ],
  "autoCheck": false,
  "visualMetadata": {
    "layout": "grid"
  }
}
```

**Corresponding `correct_answer`:**
```json
{
  "pairs": [
    {"itemId": "n2", "zoneId": "even"},
    {"itemId": "n3", "zoneId": "odd"},
    {"itemId": "n4", "zoneId": "even"},
    {"itemId": "n5", "zoneId": "odd"}
  ]
}
```

---

### Example 2: Division Sharing (Visual)

```json
{
  "type": "drag_drop",
  "visualQuestion": "6 ÷ 2",
  "textPrompt": "Del lige",
  "scenario": "grouping",
  "items": [
    {"id": "c1", "visual": "🍪", "type": "emoji"},
    {"id": "c2", "visual": "🍪", "type": "emoji"},
    {"id": "c3", "visual": "🍪", "type": "emoji"},
    {"id": "c4", "visual": "🍪", "type": "emoji"},
    {"id": "c5", "visual": "🍪", "type": "emoji"},
    {"id": "c6", "visual": "🍪", "type": "emoji"}
  ],
  "dropZones": [
    {"id": "kid1", "label": "", "visual": "👧"},
    {"id": "kid2", "label": "", "visual": "👦"}
  ],
  "correctPairs": [
    {"itemId": "c1", "zoneId": "kid1"},
    {"itemId": "c2", "zoneId": "kid1"},
    {"itemId": "c3", "zoneId": "kid1"},
    {"itemId": "c4", "zoneId": "kid2"},
    {"itemId": "c5", "zoneId": "kid2"},
    {"itemId": "c6", "zoneId": "kid2"}
  ],
  "autoCheck": true,
  "visualMetadata": {
    "emojiSet": "🍪",
    "scenario": "sharing"
  }
}
```

---

## Exercise Type: Number Input

### Schema

```typescript
interface VisualNumberInputQuestion extends BaseVisualExercise {
  type: "number_input";
  
  // LEGACY FORMAT (keep)
  question: string;               // "Hvad er 5 + 3?"
  correctAnswer: number;          // 8
  min?: number;
  max?: number;
  acceptableRange?: number;       // ±0.1 for tolerance
  unit?: string;                  // "kr", "cm"
  
  // NEW VISUAL FORMAT (primary)
  visualEquation?: string;        // "🐶🐶🐶🐶🐶 + 🐶🐶🐶 = ?"
  inputStyle?: "numberPad" | "stepper" | "slider";
  showVisualFeedback?: boolean;   // Show emojis as you type
  feedbackEmoji?: string;         // "🐶" - emoji to show in feedback
  livePreview?: boolean;          // Update visual count as typing
}
```

### Example 1: Addition with Visual Feedback

```json
{
  "type": "number_input",
  "visualEquation": "🐶🐶🐶🐶🐶 + 🐶🐶🐶 = ?",
  "textPrompt": "Hvor mange?",
  "correctAnswer": 8,
  "min": 0,
  "max": 20,
  "inputStyle": "numberPad",
  "showVisualFeedback": true,
  "feedbackEmoji": "🐶",
  "livePreview": true,
  "visualMetadata": {
    "emojiSet": "🐶",
    "layout": "row"
  }
}
```

**Corresponding `correct_answer`:**
```json
{"value": 8}
```

---

### Example 2: Counting with Stepper

```json
{
  "type": "number_input",
  "visualQuestion": "🦆🦆🦆🦆🦆🦆🦆🦆🦆🦆",
  "textPrompt": "",
  "correctAnswer": 10,
  "min": 1,
  "max": 20,
  "inputStyle": "stepper",
  "showVisualFeedback": true,
  "feedbackEmoji": "🦆",
  "visualMetadata": {
    "emojiSet": "🦆",
    "layout": "row"
  }
}
```

---

## Exercise Type: Visual Interactive

### Schema

```typescript
interface VisualInteractiveQuestion extends BaseVisualExercise {
  type: "visual";
  
  // INTERACTION TYPE (defines which component to render)
  interactionType: 
    | "number_line" 
    | "shape_select"
    | "fraction_selector"
    | "clock"
    | "group_builder"
    | "array"
    | "circle_groups";
  
  // COMMON METADATA
  metadata: Record<string, any>;  // Type-specific data
  
  // Type-specific schemas below...
}
```

---

### Subtype: Number Line

```typescript
interface NumberLineInteraction {
  interactionType: "number_line";
  
  metadata: {
    min: number;                  // 0
    max: number;                  // 10
    visualItems?: string;         // "🦆🦆🦆🦆🦆"
    showNumbers?: boolean;        // true
    startValue?: number;          // For addition/subtraction
    jumpSize?: number;            // For skip counting
    highlightTarget?: boolean;
  };
}
```

**Example: Counting to 5**

```json
{
  "type": "visual",
  "interactionType": "number_line",
  "visualQuestion": "",
  "textPrompt": "Hvor mange?",
  "metadata": {
    "min": 1,
    "max": 10,
    "visualItems": "🦆🦆🦆🦆🦆",
    "showNumbers": true
  }
}
```

**Corresponding `correct_answer`:**
```json
{"data": 5, "interactionType": "number_line"}
```

---

### Subtype: Fraction Selector

```typescript
interface FractionSelectorInteraction {
  interactionType: "fraction_selector";
  
  metadata: {
    shapeType: "circle" | "rectangle" | "pizza" | "bar";
    totalParts: number;           // 4 (quarters)
    targetFraction: string;       // "1/4"
    visual?: string;              // SVG or emoji representation
    interactive?: boolean;        // Click to select parts
  };
}
```

**Example: Select Half**

```json
{
  "type": "visual",
  "interactionType": "fraction_selector",
  "visualQuestion": "½",
  "textPrompt": "Vælg halvdelen",
  "metadata": {
    "shapeType": "circle",
    "totalParts": 2,
    "targetFraction": "1/2",
    "interactive": true
  }
}
```

**Corresponding `correct_answer`:**
```json
{"data": 1, "interactionType": "fraction_selector"}
```

---

### Subtype: Clock Face

```typescript
interface ClockInteraction {
  interactionType: "clock";
  
  metadata: {
    displayType: "analog" | "digital";
    targetTime: string;           // "3:00" or "15:30"
    hourHand?: number;            // 3 (for showing)
    minuteHand?: number;          // 0 (for showing)
    showNumbers?: boolean;        // true
    interactive?: boolean;        // Drag hands vs select
  };
}
```

**Example: Read Clock (3:00)**

```json
{
  "type": "visual",
  "interactionType": "clock",
  "visualQuestion": "🕒",
  "textPrompt": "Hvad er klokken?",
  "metadata": {
    "displayType": "analog",
    "hourHand": 3,
    "minuteHand": 0,
    "targetTime": "3:00",
    "showNumbers": true,
    "interactive": false
  }
}
```

**Options for answer (as multiple choice):**
```json
{
  "type": "multiple_choice",
  "visualQuestion": "🕒",
  "visualOptions": [
    {"value": "3:00", "visual": "🕒", "label": "3:00"},
    {"value": "12:00", "visual": "🕛", "label": "12:00"},
    {"value": "6:00", "visual": "🕕", "label": "6:00"}
  ],
  "correctIndex": 0
}
```

---

### Subtype: Group Builder (Multiplication)

```typescript
interface GroupBuilderInteraction {
  interactionType: "group_builder";
  
  metadata: {
    scenario: "multiplication" | "division";
    totalItems?: string;          // "🧁🧁🧁🧁🧁🧁"
    groupSize?: number;           // 2 (2 items per group)
    numGroups?: number;           // 3 (3 groups)
    emoji: string;                // "🧁"
    visual?: "groups" | "array";  // How to display
  };
}
```

**Example: 3 groups of 2 (3 × 2)**

```json
{
  "type": "visual",
  "interactionType": "group_builder",
  "visualQuestion": "3 × 2 = ?",
  "textPrompt": "Hvor mange?",
  "metadata": {
    "scenario": "multiplication",
    "numGroups": 3,
    "groupSize": 2,
    "emoji": "🧁",
    "visual": "groups"
  }
}
```

**Visual Display (in component):**
```
Group 1: 🧁🧁
Group 2: 🧁🧁
Group 3: 🧁🧁
```

**Corresponding `correct_answer`:**
```json
{"data": 6, "interactionType": "group_builder"}
```

---

### Subtype: Array (Multiplication)

```typescript
interface ArrayInteraction {
  interactionType: "array";
  
  metadata: {
    rows: number;                 // 3
    cols: number;                 // 4
    emoji: string;                // "🟦"
    equation?: string;            // "3 × 4"
    interactive?: boolean;        // Click to count rows/cols
  };
}
```

**Example: 3 × 4 Array**

```json
{
  "type": "visual",
  "interactionType": "array",
  "visualQuestion": "3 × 4 = ?",
  "textPrompt": "",
  "metadata": {
    "rows": 3,
    "cols": 4,
    "emoji": "🟦",
    "equation": "3 × 4",
    "interactive": false
  }
}
```

**Visual Display (in component):**
```
🟦🟦🟦🟦
🟦🟦🟦🟦
🟦🟦🟦🟦
```

**Corresponding `correct_answer`:**
```json
{"data": 12, "interactionType": "array"}
```

---

## Migration Examples

### Converting Existing Text Exercise to Visual

**BEFORE (existing Grade 3 fraction exercise):**
```json
{
  "question": "Hvad er halvdelen af 10?",
  "options": ["3", "4", "5", "6"],
  "correctIndex": 2
}
```

**AFTER (visual-first, backward compatible):**
```json
{
  "question": "Hvad er halvdelen af 10?",
  "visualQuestion": "½ af 🍎🍎🍎🍎🍎🍎🍎🍎🍎🍎",
  "textPrompt": "",
  "options": ["3", "4", "5", "6"],
  "visualOptions": [
    {"value": "3", "visual": "🍎🍎🍎"},
    {"value": "4", "visual": "🍎🍎🍎🍎"},
    {"value": "5", "visual": "🍎🍎🍎🍎🍎"},
    {"value": "6", "visual": "🍎🍎🍎🍎🍎🍎"}
  ],
  "correctIndex": 2,
  "visualMetadata": {
    "emojiSet": "🍎",
    "layout": "row"
  }
}
```

---

### SQL Migration Script Template

```sql
-- Update existing exercise to add visual fields
UPDATE exercises
SET question_data = jsonb_set(
  jsonb_set(
    question_data,
    '{visualQuestion}',
    '"🍎🍎 + 🍎🍎 = ?"'
  ),
  '{textPrompt}',
  '"Hvor mange?"'
),
visual_version = 2
WHERE id = 123;
```

---

## Component Integration

### How Components Check for Visual Fields

```typescript
// In MultipleChoiceExercise component
function MultipleChoiceExercise({ questionData, ... }) {
  // Check for visual-first format
  const isVisual = questionData.visualQuestion || questionData.visualOptions;
  
  // Display logic
  const displayQuestion = questionData.visualQuestion || questionData.question;
  const displayOptions = questionData.visualOptions || 
    questionData.options.map(opt => ({ value: opt, label: opt }));
  
  return (
    <div>
      {/* Question */}
      <div className="text-4xl">{displayQuestion}</div>
      
      {/* Options */}
      {displayOptions.map(option => (
        <VisualChoiceCard
          visual={option.visual}
          value={option.value}
          label={option.label}
          // ...
        />
      ))}
    </div>
  );
}
```

---

## Validation Schema (TypeScript)

```typescript
// Zod schema for runtime validation
import { z } from 'zod';

const BaseVisualExerciseSchema = z.object({
  question: z.string().optional(),
  visualQuestion: z.string().optional(),
  textPrompt: z.string().max(50).optional(),
  visualMetadata: z.object({
    emojiSet: z.string().optional(),
    colorScheme: z.string().optional(),
    layout: z.string().optional(),
    animationStyle: z.string().optional(),
  }).optional(),
});

const VisualMultipleChoiceSchema = BaseVisualExerciseSchema.extend({
  type: z.literal('multiple_choice'),
  options: z.array(z.string()),
  correctIndex: z.number(),
  visualOptions: z.array(z.object({
    value: z.string(),
    visual: z.string().optional(),
    icon: z.string().optional(),
    image: z.string().url().optional(),
    label: z.string().optional(),
  })).optional(),
});

// Use in API/validation
const validateExercise = (data: unknown) => {
  return VisualMultipleChoiceSchema.parse(data);
};
```

---

## Summary

### Key Changes from Text to Visual

1. **Add, don't replace:** Keep `question`, add `visualQuestion`
2. **Visual-first:** Components check visual fields first
3. **Rich options:** `visualOptions` with emoji, icons, images
4. **Metadata:** Track visual design decisions
5. **Interaction types:** Expand `visual` exercises with specific interactions

### Rollout Strategy

1. **Phase 1:** Add visual fields to new exercises
2. **Phase 2:** Migrate high-priority exercises (Grade 1-3)
3. **Phase 3:** Tools for teachers to create visual exercises
4. **Phase 4:** Deprecate text-only mode (optional)

---

**This schema enables visual-first learning while maintaining full backward compatibility! ✨**

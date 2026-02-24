# Visual Exercise Redesign - Quick Reference

## 📋 Plan Overview

**Full Plan:** [VISUAL_EXERCISE_REDESIGN_PLAN.md](VISUAL_EXERCISE_REDESIGN_PLAN.md)

**Goal:** Make MathLessons exercises visual and minimal-text for early readers (ages 6-10)

**Key Metric:** Children complete exercises without adult reading help

---

## 🎯 Core Principles (7 Rules)

1. **EMOJI-FIRST** - Use emojis/visuals before text
2. **5-WORD MAX** - When text needed, ≤5 words
3. **VISUAL HIERARCHY** - Large emojis, small text
4. **COLOR-CODED** - Blue=items, Green=correct, Orange=wrong
5. **TOUCHABLE** - Min 60px touch targets
6. **PROGRESSIVE** - Start visual, add text if needed
7. **PATTERN RECOGNITION** - Consistent visual grammar

---

## 📐 Visual Patterns by Topic

### Counting
- Use: 🍎🍎🍎 (line of emojis)
- Pattern: Show items → "?" → Select number

### Addition
- Use: 🍎🍎 + 🍎🍎🍎 = ?
- Pattern: Groups combine → count total

### Subtraction
- Use: 🍪🍪🍪🍪🍪 → ~~🍪🍪~~ (cross out)
- Pattern: Start amount → remove items → count remaining

### Multiplication
- Use: 3 × 🍎🍎🍎🍎 (groups) OR arrays (rows × cols)
- Pattern: Repeated groups → total count

### Division
- Use: 🍪🍪🍪🍪🍪🍪 → 👧👦 (sharing to kids)
- Pattern: Total items → distribute to groups → count per group

### Fractions
- Use: 🍕 (pizza slices) or ½ of 🍎🍎🍎🍎
- Pattern: Whole divided → select portion

### Time
- Use: 🕒 (clock faces)
- Pattern: Interactive analog clock

---

## 🛠️ New Components Needed

| Component | Purpose | Priority |
|-----------|---------|----------|
| `VisualEquationDisplay` | Show emoji math equations | P0 |
| `EmojiGroup` | Render counted emojis | P0 |
| `VisualNumberPad` | Number input with visual feedback | P0 |
| `VisualChoiceCard` | Enhanced multiple choice with visuals | P0 |
| `NumberLine` | Interactive number line | P1 |
| `FractionVisual` | Pizza/shape fractions | P1 |
| `ClockFace` | Analog clock interaction | P1 |
| `GroupBuilder` | Build groups for mult/div | P2 |

---

## 📊 Database Changes

### Schema Extension (Non-Breaking)

```typescript
// New fields in question_data JSONB:
{
  "question": "...",              // OLD (keep as fallback)
  "visualQuestion": "🍎🍎 + 🍎🍎", // NEW (primary)
  "textPrompt": "Hvor mange?",    // NEW (≤5 words)
  "visualOptions": [...],         // NEW (for choices)
  "interactionType": "...",       // ENHANCED
  "visualMetadata": {...}         // NEW
}
```

### Migration Strategy

1. Add `visual_version` column (1=text, 2=hybrid, 3=visual-first)
2. Keep old exercises (backward compatible)
3. Gradual conversion by grade/topic
4. Track progress with views

---

## 🚀 Implementation Phases

### Phase 1: Foundation (Weeks 1-2)
- [x] Plan created
- [ ] Build 4 core components
- [ ] Schema migration
- [ ] Convert 1 sample lesson (Grade 1 Counting)
- [ ] User test with kids

### Phase 2: Core Math (Weeks 3-5)
- [ ] NumberLine component
- [ ] Convert Grade 1 addition/subtraction
- [ ] Create visual pattern library
- [ ] 50+ visual exercises

### Phase 3: Advanced Topics (Weeks 6-8)
- [ ] FractionVisual component
- [ ] Convert Grade 3 mult/div/fractions
- [ ] Create visual metaphors

### Phase 4: Special Topics (Weeks 9-10)
- [ ] ClockFace component
- [ ] Convert time/shapes/measurement
- [ ] Specialized interactions

### Phase 5: Polish (Weeks 11-12)
- [ ] A/B testing visual vs text
- [ ] Complete remaining exercises
- [ ] Documentation for teachers
- [ ] Launch!

---

## 📝 Exercise Type Guidelines

### Multiple Choice → Visual Choice Cards
**Before:** Text options  
**After:** Visual options (emoji + number)

```json
{
  "visual": "🍎🍎 + 🍎🍎",
  "options": [
    {"value": "3", "visual": "🍎🍎🍎"},
    {"value": "4", "visual": "🍎🍎🍎🍎"},
    {"value": "5", "visual": "🍎🍎🍎🍎🍎"}
  ]
}
```

### Fill Blank → Visual Sequence
**Before:** "1, 2, 3, ___, 5"  
**After:** 1️⃣ 2️⃣ 3️⃣ ❓ 5️⃣

### Drag Drop → Physical Manipulation
**Perfect as-is!** Just add more visual prompts

### Number Input → Visual Number Picker
**Before:** Text input  
**After:** Number pad with live emoji feedback

### Visual → Enhanced Interactions
**Expand to include:**
- Number line (counting, sequences)
- Visual groups (mult/div)
- Fraction selectors (pizza, shapes)
- Clock faces (time)

---

## 🎨 Emoji Library by Topic

| Topic | Emoji Set | Use Case |
|-------|-----------|----------|
| Counting | 🍎🍊🍌🐶🐱⭐ | Distinct, colorful items |
| Addition/Subtraction | 🍪🧁🎈🌸 | Items that combine/split |
| Multiplication | 🟦🟨🧁🎁 | Arrays and groups |
| Division | 🍪🎈🍕🧸 | Items to share |
| Fractions | 🍕🍰🍫⬜ | Divisible wholes |
| Time | 🕐🕑🕒🌅🌞🌙 | Clock faces, times of day |
| Shapes | ⭕🔵⬜🟦🔺 | Geometric shapes |

---

## ✅ Quality Checklist

An exercise is "Visual-First Ready" when:

- [ ] 80%+ kids complete without reading help
- [ ] Completion time < text version
- [ ] First-attempt accuracy ≥ 70%
- [ ] Parent help requests down 60%+
- [ ] Teacher approval ≥ 4/5
- [ ] Passes "silent test" (works with sound off)

---

## 🔑 Key Design Rules

### Text Simplification

**Allowed (Keep):**
- ✅ "Hvor mange?" (How many?)
- ✅ "Vælg" (Choose)
- ✅ "Del" (Share)

**Forbidden (Replace):**
- ❌ "Hvad er resultatet af..."
- ❌ "Beregn følgende..."
- ❌ Long explanatory text

### Visual Principles

**Do:**
- ✅ Large emojis (text-3xl to text-6xl)
- ✅ Consistent patterns
- ✅ High contrast
- ✅ Touch-friendly (min 60px)

**Don't:**
- ❌ Mix visual styles within exercise
- ❌ Use obscure emojis
- ❌ Rely on text for core understanding
- ❌ Fast animations (seizure risk)

---

## 🧪 Testing Strategy

### User Groups

1. **Children (6-8)** - Can they complete alone?
2. **Children (9-10)** - Too childish?
3. **Teachers** - Educationally sound?
4. **Parents** - Reduced help needed?

### Metrics

**Quantitative:**
- Completion time
- Completion rate
- First-attempt accuracy
- Retry rate
- Exit/abandon rate

**Qualitative:**
- Engagement level
- Confusion points
- Verbal feedback
- Parent satisfaction

---

## 📖 Before/After Examples

### Example 1: Addition

**Before:**
```
Question: "Hvad er 3 + 2?"
Type: number_input
```

**After:**
```
Visual: 🐸🐸🐸 + 🐸🐸
Prompt: "Hvor mange?"
Type: visual_number_input (shows 🐸 as you type)
```

### Example 2: Fractions

**Before:**
```
Question: "Hvad er halvdelen af 10?"
Options: ["3", "4", "5", "6"]
```

**After:**
```
Visual: ½ af 🍎🍎🍎🍎🍎🍎🍎🍎🍎🍎
Options: [
  {value: "3", visual: "🍎🍎🍎"},
  {value: "4", visual: "🍎🍎🍎🍎"},
  {value: "5", visual: "🍎🍎🍎🍎🍎"}
]
```

### Example 3: Division

**Before:**
```
Question: "6 cookies delt mellem 2 børn. Hvor mange får hver?"
Type: number_input
```

**After:**
```
Type: drag_drop
Visual: 6 ÷ 2
Items: ["🍪","🍪","🍪","🍪","🍪","🍪"]
Zones: [
  {id: "kid1", visual: "👧"},
  {id: "kid2", visual: "👦"}
]
Prompt: "Del lige"
```

---

## 🎯 Success Vision

### The Silent Test
> "If a child can't do it without reading, we haven't made it visual enough."

Every exercise should work with:
- ✅ Sound off
- ✅ No adult help
- ✅ Just visuals + touch

### End Goal
- 6-year-olds learn independently
- Parents: "They don't need my help!"
- 90%+ exercises visual-first by end of 2026
- Kids develop love for math early

---

## 📂 Related Files

- **Full Plan:** [VISUAL_EXERCISE_REDESIGN_PLAN.md](VISUAL_EXERCISE_REDESIGN_PLAN.md)
- **Current Schema:** [supabase_schema.sql](supabase_schema.sql)
- **Exercise Types:** [src/types/exercise.types.ts](src/types/exercise.types.ts)
- **Current Components:** [src/components/exercise/](src/components/exercise/)

---

## 🚦 Next Actions

1. **Review & approve** this plan
2. **Create GitHub issues** for Phase 1 tasks
3. **Build first component** (VisualEquationDisplay)
4. **Convert first lesson** (Grade 1 Counting)
5. **User test** with real kids
6. **Iterate based on feedback**

---

**Let's make math visual! 🎨📐✨**

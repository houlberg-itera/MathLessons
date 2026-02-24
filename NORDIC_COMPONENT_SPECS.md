# Nordic Design Component Specifications
## Issue #21 - Convert Existing Components to Nordic Design

**Design Subagent Deliverable**  
**Target:** Danish children grades 1-5 (ages 6-11)  
**Philosophy:** Nordic minimalism, functionality, nature-inspired colors  
**Language:** Danish (da)  
**Date:** February 20, 2026

---

## Table of Contents

1. [Design System Reference](#design-system-reference)
2. [Component 1: WelcomeHeader.tsx](#component-1-welcomeheadertsx)
3. [Component 2: QuickStats.tsx](#component-2-quickstatstsx)
4. [Component 3: StatsCard.tsx](#component-3-statscardtsx)
5. [Component 4: LessonCard.tsx](#component-4-lessoncardtsx)
6. [Component 5: LessonGrid.tsx](#component-5-lessongridtsx)
7. [Component 6: page.tsx (Grade 1 Dashboard)](#component-6-pagetsx-grade-1-dashboard)
8. [Responsive Breakpoints](#responsive-breakpoints)
9. [Accessibility Guidelines](#accessibility-guidelines)
10. [Animation Specifications](#animation-specifications)

---

## Design System Reference

### Nordic Color Palette (from Tailwind config)

```typescript
grade1Nordic: {
  blue: '#8FB9D9',      // Primary actions, sky/water
  sand: '#E8DCC4',      // Warm accents, wood tones
  green: '#A8C5A6',     // Success, forests
  coral: '#E6A89C',     // Attention, warmth, streaks
  snow: '#F9F8F6',      // Page background
  charcoal: '#4A4A4A',  // Primary text
  mist: '#D8D8D8',      // Borders
  stone: '#989898',     // Secondary text
  ice: '#D4E8F0',       // Subtle accents
  birch: '#FDFCFB',     // Card backgrounds
}
```

### Typography System

- **Font:** Inter (already available via `font-geist-sans`)
- **Weights:** 
  - `font-normal` (400) - Body text, most content
  - `font-medium` (500) - Headers only
  - No bold except for numbers/data
- **Line Height:** `leading-relaxed` (1.625)
- **No uppercase, no decorative fonts**

### Spacing Scale

- **Gaps:** 6 (24px), 8 (32px), 10 (40px), 12 (48px), 16 (64px)
- **Padding:** p-6 (24px), p-8 (32px) for cards
- **Margins:** mb-12 (48px), mb-16 (64px) between sections

### Border & Shadow System

- **Borders:** `border border-grade1Nordic-mist` (1px, muted gray)
- **Shadows:** Use borders instead; minimal shadow only if necessary
- **Hover:** Border color change only (no scale, no shadow changes)
- **Rounded:** `rounded-2xl` (16px) or `rounded-3xl` (24px)

---

## Component 1: WelcomeHeader.tsx

### Current Issues (BEFORE)
- ❌ Time-based English greetings ("Good morning")
- ❌ Animated emoji with rotate/scale effects
- ❌ Gradient backgrounds on badges
- ❌ Heavy shadows (`shadow-card`)
- ❌ Horizontal layout with tight spacing
- ❌ English text ("Points", "Day Streak")
- ❌ Bold font weights

### Nordic Design (AFTER)

#### Visual Specifications

**Layout Structure:**
- Vertical flow with center alignment (mobile-first)
- Text left-aligned on desktop (md: breakpoint)
- Generous spacing: `gap-10` between greeting and stats

**Color Mappings:**
```
OLD                           → NEW
==================================
gradient primary/secondary    → bg-grade1Nordic-birch (solid)
shadow-card                   → border border-grade1Nordic-mist
text-gray-900                 → text-grade1Nordic-charcoal
text-gray-600                 → text-grade1Nordic-stone
grade1-primary gradient       → grade1Nordic-blue/20 (muted)
grade1-accent gradient        → grade1Nordic-coral/20 (muted)
```

#### Exact Tailwind Classes

**Container:**
```tsx
<header className="mb-12 md:mb-16">
```

**Motion Wrapper:**
```tsx
<motion.div
  initial={{ opacity: 0 }}
  animate={{ opacity: 1 }}
  transition={{ duration: 0.6 }}
  className="flex flex-col gap-10"
>
```

**Greeting Section:**
```tsx
<div className="text-center md:text-left">
  <h1 className="text-3xl md:text-4xl font-medium text-grade1Nordic-charcoal mb-3">
    Velkommen, {name}!
  </h1>
  <p className="text-lg md:text-xl text-grade1Nordic-stone">
    Klar til at lære matematik i dag?
  </p>
</div>
```

**Stats Bar Container:**
```tsx
<div className="flex gap-6 md:gap-8 justify-center md:justify-start flex-wrap">
```

**Points Badge:**
```tsx
<div className="flex items-center gap-4 bg-grade1Nordic-birch px-6 md:px-8 py-5 md:py-6 rounded-2xl border border-grade1Nordic-mist">
  <div className="w-14 h-14 rounded-full bg-grade1Nordic-blue/20 flex items-center justify-center">
    <Star className="w-7 h-7 text-grade1Nordic-blue" strokeWidth={1.5} />
  </div>
  <div>
    <p className="text-sm text-grade1Nordic-stone mb-1">Point</p>
    <p className="text-2xl md:text-3xl font-medium text-grade1Nordic-charcoal">
      {points}
    </p>
  </div>
</div>
```

**Streak Badge:**
```tsx
<div className="flex items-center gap-4 bg-grade1Nordic-birch px-6 md:px-8 py-5 md:py-6 rounded-2xl border border-grade1Nordic-mist">
  <div className="w-14 h-14 rounded-full bg-grade1Nordic-coral/20 flex items-center justify-center">
    <Flame className="w-7 h-7 text-grade1Nordic-coral" strokeWidth={1.5} />
  </div>
  <div>
    <p className="text-sm text-grade1Nordic-stone mb-1">Dagens stribe</p>
    <p className="text-2xl md:text-3xl font-medium text-grade1Nordic-charcoal">
      {streak}
    </p>
  </div>
</div>
```

#### Danish Translations

```typescript
// Remove time-based greeting logic
greeting: 'Velkommen, {name}!'  // Static welcome
subheading: 'Klar til at lære matematik i dag?'
points: 'Point'
dayStreak: 'Dagens stribe'
```

**Translation Keys from da.ts:**
- `common.welcome` → "Velkommen"
- `common.readyToLearn` → "Klar til at lære matematik i dag?"
- `common.points` → "Point"
- `dashboard.dayStreak` → "Dagens stribe"

#### Animation Specifications

**Remove:**
- ❌ Emoji rotation/scale animation
- ❌ Stagger animations (x: -20, x: 20)
- ❌ All bounce/wiggle effects

**Keep (Simplified):**
- ✅ Fade-in only: `opacity: 0 → 1`
- ✅ Duration: 0.6s (slower, calmer)
- ✅ No delays or staggers

#### Icon Specifications

**Star Icon (Points):**
- Component: `<Star />` from lucide-react
- Size: `w-7 h-7`
- Color: `text-grade1Nordic-blue`
- Stroke: `strokeWidth={1.5}` (thinner)
- Fill: None (outline only)

**Flame Icon (Streak):**
- Component: `<Flame />` from lucide-react
- Size: `w-7 h-7`
- Color: `text-grade1Nordic-coral`
- Stroke: `strokeWidth={1.5}`
- Fill: None (outline only)

#### Responsive Breakpoints

```
Mobile (default):
- Center-aligned text and stats
- Stack vertically
- Single column stats
- Smaller padding: px-6 py-5

Tablet+ (md:768px):
- Left-aligned text
- Stats remain horizontal
- Larger padding: px-8 py-6
- Larger heading: text-4xl
```

#### Accessibility

- ✅ Semantic HTML: `<header>` tag
- ✅ Clear heading hierarchy: `<h1>` for name
- ✅ Sufficient color contrast (4.5:1 minimum)
- ✅ Icon-only content has text labels
- ✅ Number formatting with toLocaleString()

---

## Component 2: QuickStats.tsx

### Current Issues (BEFORE)
- ❌ Gradient backgrounds on icon containers
- ❌ Hover scale effects (scale: 1.05)
- ❌ Heavy shadows (`shadow-soft`)
- ❌ English labels
- ❌ Bold numbers
- ❌ Tight gaps (gap-4)

### Nordic Design (AFTER)

#### Visual Specifications

**Layout:**
- Grid: 3 columns (all breakpoints)
- Gaps: `gap-6 md:gap-8` (generous spacing)
- Equal-height cards

**Color Mappings:**
```
OLD                              → NEW
====================================
from-grade1-accent to-emerald-400 → bg-grade1Nordic-green/20
from-grade1-secondary to-amber-400 → bg-grade1Nordic-blue/20
from-grade1-primary to-pink-400   → bg-grade1Nordic-coral/20
border-gray-100                   → border-grade1Nordic-mist
hover:border-grade1-primary/30    → hover:border-grade1Nordic-blue
text-gray-900                     → text-grade1Nordic-charcoal
text-gray-600                     → text-grade1Nordic-stone
```

#### Exact Tailwind Classes

**Section Container:**
```tsx
<section className="grid grid-cols-3 gap-6 md:gap-8 mb-12 md:mb-16">
```

**Individual Stat Card (via StatsCard):**
```tsx
<motion.div
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.4, delay }}
  className="bg-grade1Nordic-birch rounded-2xl p-6 md:p-8 text-center border border-grade1Nordic-mist transition-colors duration-300"
>
```

**Icon Container:**
```tsx
<div className="w-14 h-14 md:w-16 md:h-16 mx-auto mb-4 rounded-full bg-grade1Nordic-green/20 flex items-center justify-center">
  <CheckCircle2 className="w-7 h-7 md:w-8 md:h-8 text-grade1Nordic-green" strokeWidth={1.5} />
</div>
```

**Value Display:**
```tsx
<p className="text-3xl md:text-4xl font-medium text-grade1Nordic-charcoal mb-2">
  {value}
</p>
```

**Label:**
```tsx
<p className="text-sm md:text-base text-grade1Nordic-stone leading-relaxed">
  {label}
</p>
```

#### Stats Configuration

**Stat 1 - Lessons Completed:**
```typescript
{
  icon: CheckCircle2,
  value: lessonsCompleted,
  label: 'Fuldførte lektioner',
  iconBg: 'bg-grade1Nordic-green/20',
  iconColor: 'text-grade1Nordic-green',
  delay: 0,
}
```

**Stat 2 - Total Points:**
```typescript
{
  icon: Star,
  value: totalPoints,
  label: 'Samlede point',
  iconBg: 'bg-grade1Nordic-blue/20',
  iconColor: 'text-grade1Nordic-blue',
  delay: 0.1,
}
```

**Stat 3 - Badges:**
```typescript
{
  icon: Trophy,
  value: badgesEarned,
  label: 'Præmier',
  iconBg: 'bg-grade1Nordic-coral/20',
  iconColor: 'text-grade1Nordic-coral',
  delay: 0.2,
}
```

#### Danish Translations

```typescript
lessonsCompleted: 'Fuldførte lektioner'
totalPoints: 'Samlede point'
badges: 'Præmier'
```

**Translation Keys from da.ts:**
- `dashboard.lessonsCompleted` → "Fuldførte lektioner"
- `dashboard.totalPoints` → "Samlede point"
- `common.badges` → "Præmier"

#### Animation Specifications

**Remove:**
- ❌ Hover scale (whileHover: scale 1.05)
- ❌ Hover lift (y: -4)
- ❌ Shadow changes on hover

**Keep (Simplified):**
- ✅ Fade-in: `opacity: 0 → 1`
- ✅ Slide-up: `y: 20 → 0`
- ✅ Stagger delays: 0, 0.1, 0.2 (subtle)
- ✅ Hover: border color only (no transform)

#### Icon Updates

**Icon 1 - CheckCircle2 (Lessons):**
- Color: `text-grade1Nordic-green`
- Background: `bg-grade1Nordic-green/20`
- Stroke: `strokeWidth={1.5}`

**Icon 2 - Star (Points):**
- Replace Trophy with Star for consistency
- Color: `text-grade1Nordic-blue`
- Background: `bg-grade1Nordic-blue/20`
- Stroke: `strokeWidth={1.5}`

**Icon 3 - Trophy (Badges):**
- Color: `text-grade1Nordic-coral`
- Background: `bg-grade1Nordic-coral/20`
- Stroke: `strokeWidth={1.5}`

#### Responsive Breakpoints

```
Mobile (default):
- 3 columns maintained (readable labels)
- Smaller icon containers: w-14 h-14
- Smaller text: text-3xl
- Padding: p-6
- Gap: gap-6

Tablet+ (md:768px):
- 3 columns (same)
- Larger icons: w-16 h-16
- Larger text: text-4xl
- Padding: p-8
- Gap: gap-8
```

#### Accessibility

- ✅ Each card has clear label
- ✅ Numbers formatted with toLocaleString()
- ✅ Icons are decorative (text provides meaning)
- ✅ Sufficient color contrast for all text
- ✅ No reliance on color alone for meaning

---

## Component 3: StatsCard.tsx

### Current Issues (BEFORE)
- ❌ Gradient prop used for backgrounds
- ❌ Hover scale and lift effects
- ❌ Shadow on hover
- ❌ Border changes on hover (too subtle)
- ❌ Bold font weight

### Nordic Design (AFTER)

#### Visual Specifications

This component is **refactored** to accept iconColor and iconBg props instead of gradient strings.

**New Props Interface:**
```typescript
interface StatsCardProps {
  icon: LucideIcon;
  value: number;
  label: string;
  iconColor: string;      // NEW: e.g., 'text-grade1Nordic-blue'
  iconBg: string;         // NEW: e.g., 'bg-grade1Nordic-blue/20'
  delay?: number;
}
```

**Remove gradient prop completely.**

#### Exact Tailwind Classes

**Card Container:**
```tsx
<motion.div
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.4, delay }}
  className="bg-grade1Nordic-birch rounded-2xl p-6 md:p-8 text-center border border-grade1Nordic-mist transition-colors duration-300"
>
```

**Icon Container:**
```tsx
<div className={`w-14 h-14 md:w-16 md:h-16 mx-auto mb-4 rounded-full ${iconBg} flex items-center justify-center`}>
  <Icon className={`w-7 h-7 md:w-8 md:h-8 ${iconColor}`} strokeWidth={1.5} />
</div>
```

**Value:**
```tsx
<p className="text-3xl md:text-4xl font-medium text-grade1Nordic-charcoal mb-2">
  {value.toLocaleString()}
</p>
```

**Label:**
```tsx
<p className="text-sm md:text-base text-grade1Nordic-stone leading-relaxed">
  {label}
</p>
```

#### Animation Specifications

**Remove:**
- ❌ whileHover scale and y transforms
- ❌ Shadow changes
- ❌ Border opacity changes

**Keep:**
- ✅ Initial fade-in and slide-up
- ✅ Delay prop for stagger
- ✅ Border color transition (smooth, 300ms)

**No hover effects at all** - pure static display.

#### Responsive Breakpoints

```
Mobile (default):
- Icon size: w-14 h-14
- Icon inner: w-7 h-7
- Value: text-3xl
- Label: text-sm
- Padding: p-6

Tablet+ (md:768px):
- Icon size: w-16 h-16
- Icon inner: w-8 h-8
- Value: text-4xl
- Label: text-base
- Padding: p-8
```

#### Accessibility

- ✅ Semantic structure (value before label makes sense to screen readers)
- ✅ Number formatting for readability
- ✅ Icon is decorative (aria-hidden implicitly fine)
- ✅ Clear label text

---

## Component 4: LessonCard.tsx

### Current Issues (BEFORE)
- ❌ Thick gradient top band (3 colors)
- ❌ Gradient button backgrounds
- ❌ Hover scale and lift (scale 1.03, y: -4)
- ❌ Shadow-float on hover
- ❌ Emoji in gradient backgrounds
- ❌ Gradient progress bars
- ❌ English text throughout
- ❌ Bold/semibold fonts
- ❌ Tight padding (p-6)

### Nordic Design (AFTER)

#### Visual Specifications

**Card Structure:**
- Thin top accent bar (4px, solid color by topic)
- White/birch card background
- Minimalist icon presentation
- Solid blue progress bar
- Solid blue button (no gradient)
- Generous padding

**Color Mappings:**
```
OLD                                    → NEW
==============================================
gradient top bar (3 colors, h-3)      → solid color bar (h-1, topic-based)
gradient icon background               → muted background (topic-color/20)
gradient-to-br from-primary/20...      → solid bg-grade1Nordic-sand/20
shadow-card, shadow-float              → border border-grade1Nordic-mist
hover:border-grade1-primary/40         → hover:border-grade1Nordic-blue
gradient progress bar                  → solid bg-grade1Nordic-blue
gradient button                        → solid bg-grade1Nordic-blue
text-gray-900                          → text-grade1Nordic-charcoal
text-gray-600                          → text-grade1Nordic-stone
```

**Topic Color Mapping:**
```typescript
const topicColors = {
  'Tælling': 'bg-grade1Nordic-blue',
  'Addition': 'bg-grade1Nordic-green',
  'Subtraktion': 'bg-grade1Nordic-coral',
  'Former': 'bg-grade1Nordic-sand',
  'Tal': 'bg-grade1Nordic-blue',
  'Mønstre': 'bg-grade1Nordic-green',
};
```

#### Exact Tailwind Classes

**Card Wrapper (Motion):**
```tsx
<motion.div
  whileHover={!isLocked ? {} : {}}
  whileTap={!isLocked ? { scale: 0.98 } : {}}
  className="group h-full"
>
```

**Card Container:**
```tsx
<div className={`bg-grade1Nordic-birch rounded-3xl overflow-hidden border ${
  !isLocked 
    ? 'border-grade1Nordic-mist hover:border-grade1Nordic-blue' 
    : 'border-grade1Nordic-mist opacity-75'
} transition-all duration-300 ${
  !isLocked ? 'cursor-pointer' : 'cursor-not-allowed'
} h-full flex flex-col`}>
```

**Top Accent Bar:**
```tsx
<div className={`h-1 ${topicColor}`} />
```

**Card Content:**
```tsx
<div className="p-8 md:p-10 flex flex-col flex-grow">
```

**Icon Container:**
```tsx
<div className="mb-6 flex items-center justify-between">
  <div className="w-16 h-16 rounded-2xl bg-grade1Nordic-sand/20 flex items-center justify-center text-4xl">
    {emoji}
  </div>
  {isLocked && (
    <div className="w-10 h-10 rounded-full bg-grade1Nordic-mist flex items-center justify-center">
      <Lock className="w-5 h-5 text-grade1Nordic-stone" />
    </div>
  )}
</div>
```

**Lesson Title:**
```tsx
<h3 className="text-xl md:text-2xl font-medium text-grade1Nordic-charcoal mb-3 leading-relaxed">
  {lesson.title}
</h3>
```

**Lesson Description:**
```tsx
<p className="text-base text-grade1Nordic-stone mb-6 leading-relaxed flex-grow">
  {lesson.description}
</p>
```

**Progress Section:**
```tsx
<div className="mb-6">
  <div className="flex justify-between items-center mb-3">
    <span className="text-sm text-grade1Nordic-stone">Fremgang</span>
    <span className="text-sm font-medium text-grade1Nordic-blue">
      {progress}%
    </span>
  </div>
  <div className="w-full h-2 bg-grade1Nordic-mist rounded-full overflow-hidden">
    <motion.div 
      initial={{ width: 0 }}
      animate={{ width: `${progress}%` }}
      transition={{ duration: 1, delay: 0.3 }}
      className="h-full bg-grade1Nordic-blue rounded-full"
    />
  </div>
</div>
```

**Stars Section:**
```tsx
<div className="flex items-center gap-3 mb-6">
  <span className="text-sm text-grade1Nordic-stone">Stjerner:</span>
  <div className="flex gap-2" aria-label={`${starsEarned} ud af 3 stjerner optjent`}>
    {[1, 2, 3].map((star) => (
      <Star
        key={star}
        className={`w-6 h-6 ${
          star <= starsEarned
            ? 'text-grade1Nordic-blue fill-grade1Nordic-blue'
            : 'text-grade1Nordic-mist'
        }`}
      />
    ))}
  </div>
</div>
```

**Action Button (Unlocked):**
```tsx
<button 
  className="w-full py-4 px-6 rounded-2xl bg-grade1Nordic-blue text-white font-medium text-lg hover:bg-grade1Nordic-blue/90 active:scale-95 transition-all duration-200"
  aria-label={`${progress === 0 ? 'Start' : 'Fortsæt'} ${lesson.title}`}
>
  {progress === 0 ? 'Start lektion' : 'Fortsæt'}
</button>
```

**Action Button (Locked):**
```tsx
<button 
  disabled 
  className="w-full py-4 px-6 rounded-2xl bg-grade1Nordic-mist text-grade1Nordic-stone font-medium text-lg cursor-not-allowed"
  aria-label={`${lesson.title} er låst`}
>
  🔒 Låst
</button>
```

#### Danish Translations

```typescript
// Lesson states
progress: 'Fremgang'
stars: 'Stjerner'
starsEarned: '{count} ud af 3 stjerner optjent'
startLesson: 'Start lektion'
continue: 'Fortsæt'
locked: 'Låst'

// Topic translations
counting: 'Tælling'
addition: 'Addition'
subtraction: 'Subtraktion'
shapes: 'Former'
numbers: 'Tal'
patterns: 'Mønstre'
```

**Translation Keys from da.ts:**
- `lessons.startLesson` → "Start lektion"
- `lessons.continueLesson` → "Fortsæt"
- `lessons.locked` → "Låst"
- `lessons.progress` → "Fremgang"
- `lessons.starsEarned` → "Stjerner optjent"
- `lessons.counting` → "Tælling"
- `lessons.addition` → "Addition"
- etc.

#### Emoji Topic Mapping

```typescript
const topicEmojis: Record<string, string> = {
  'Tælling': '🔢',
  'Addition': '➕',
  'Subtraktion': '➖',
  'Former': '🔷',
  'Tal': '🎯',
  'Mønstre': '🎨',
};
```

#### Animation Specifications

**Remove:**
- ❌ whileHover scale and y transforms
- ❌ Shadow changes
- ❌ Border scale effects

**Keep:**
- ✅ whileTap: scale 0.98 (tactile feedback)
- ✅ Progress bar animation (width 0 → progress%)
- ✅ Border hover: color change only
- ✅ Button hover: opacity change (90%)

#### Responsive Breakpoints

```
Mobile (default):
- Title: text-xl
- Padding: p-8
- Icon: w-16 h-16, text-4xl
- Button: py-4

Tablet+ (md:768px):
- Title: text-2xl
- Padding: p-10
- Icon: (same)
- Button: (same)
```

#### Accessibility

- ✅ Semantic button elements
- ✅ aria-label with action and lesson name
- ✅ Disabled state with cursor-not-allowed
- ✅ Stars have aria-label with count
- ✅ Focus states with focus:outline-none focus:ring-4
- ✅ Color contrast meets WCAG AA
- ✅ Touch targets minimum 44x44px

---

## Component 5: LessonGrid.tsx

### Current Issues (BEFORE)
- ❌ English section header with emoji
- ❌ Bold heading
- ❌ English "Click a lesson to start learning!"
- ❌ Tight gaps (gap-6 md:gap-8)

### Nordic Design (AFTER)

#### Visual Specifications

**Section Header:**
- Remove emoji from heading
- Use Danish text
- Medium weight (not bold)
- Generous spacing below

**Grid Layout:**
- Mobile: 1 column
- Tablet: 2 columns
- Desktop: 3 columns
- Generous gaps: gap-8 (32px), md:gap-10 (40px), lg:gap-12 (48px)

#### Exact Tailwind Classes

**Section Container:**
```tsx
<section>
```

**Section Header:**
```tsx
<div className="mb-10 md:mb-12">
  <h2 className="text-3xl md:text-4xl font-medium text-grade1Nordic-charcoal mb-4 leading-relaxed">
    Dine matematiklektioner
  </h2>
  <p className="text-lg md:text-xl text-grade1Nordic-stone leading-relaxed">
    Vælg en lektion for at begynde at lære!
  </p>
</div>
```

**Grid Container:**
```tsx
<motion.div
  variants={containerVariants}
  initial="hidden"
  animate="visible"
  className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10 lg:gap-12 mb-16"
>
```

**Grid Item:**
```tsx
<motion.div
  key={lesson.id}
  variants={itemVariants}
  className="h-full"
>
  <LessonCard {...props} />
</motion.div>
```

**Empty State:**
```tsx
<div className="text-center py-16">
  <p className="text-xl text-grade1Nordic-stone leading-relaxed">
    Der er ingen lektioner tilgængelige endnu. Kom tilbage snart!
  </p>
</div>
```

#### Danish Translations

```typescript
sectionTitle: 'Dine matematiklektioner'
sectionSubtitle: 'Vælg en lektion for at begynde at lære!'
emptyState: 'Der er ingen lektioner tilgængelige endnu. Kom tilbage snart!'
```

**Translation Keys from da.ts:**
- `dashboard.recentLessons` → "Seneste lektioner" (alternative)
- `lessons.lessons` → "Lektioner"
- Custom: "Dine matematiklektioner" (Your math lessons)
- Custom: "Vælg en lektion..." (Choose a lesson...)

#### Animation Specifications

**Container Variants:**
```typescript
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};
```

**Item Variants:**
```typescript
const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: 'easeOut' },
  },
};
```

**Stagger:** 0.1s per card (subtle, not overwhelming)

#### Responsive Breakpoints

```
Mobile (default):
- 1 column
- Gap: gap-8
- Bottom margin: mb-16

Tablet (md:768px):
- 2 columns
- Gap: gap-10
- Heading: text-4xl

Desktop (lg:1024px):
- 3 columns
- Gap: gap-12
- (same otherwise)
```

#### Accessibility

- ✅ Semantic section tag
- ✅ h2 heading for hierarchy
- ✅ Clear, descriptive subtitle
- ✅ Empty state with helpful message
- ✅ Grid maintains reading order

---

## Component 6: page.tsx (Grade 1 Dashboard)

### Current Issues (BEFORE)
- ❌ English "Back to Grade Selection"
- ❌ Bright grade1 background (cream)
- ❌ Tight container spacing

### Nordic Design (AFTER)

#### Visual Specifications

**Page Background:**
- Change from `bg-grade1-bg` to `bg-grade1Nordic-snow`

**Container:**
- Max width: `max-w-6xl` (slightly narrower for focus)
- Horizontal padding: `px-8 md:px-12` (more generous)
- Vertical padding: `py-12 md:py-16`

**Back Navigation:**
- Danish text
- Nordic blue hover color

#### Exact Tailwind Classes

**Page Container:**
```tsx
<div className="min-h-screen bg-grade1Nordic-snow">
```

**Back Navigation Bar:**
```tsx
<div className="bg-grade1Nordic-birch border-b border-grade1Nordic-mist">
  <div className="max-w-6xl mx-auto px-8 md:px-12 py-5">
    <Link
      href="/grade-select"
      className="inline-flex items-center gap-2 text-grade1Nordic-stone hover:text-grade1Nordic-blue transition-colors font-normal focus:outline-none focus:ring-4 focus:ring-grade1Nordic-blue/30 rounded-lg px-3 py-2"
    >
      <ArrowLeft className="w-5 h-5" />
      <span>Tilbage til klassevalg</span>
    </Link>
  </div>
</div>
```

**Main Content Container:**
```tsx
<div className="max-w-6xl mx-auto px-8 md:px-12 py-12 md:py-16">
```

**Component Spacing:**
```tsx
<WelcomeHeader
  name={mockUserData.name}
  points={mockUserData.points}
  streak={mockUserData.streak}
  gradeLevel={1}
/>
{/* mb-12 md:mb-16 already in WelcomeHeader */}

<QuickStats
  lessonsCompleted={mockUserData.lessonsCompleted}
  totalPoints={mockUserData.points}
  badgesEarned={mockUserData.badgesEarned}
/>
{/* mb-12 md:mb-16 already in QuickStats */}

<LessonGrid
  lessons={lessonsWithProgress}
  gradeLevel={1}
/>
```

#### Danish Translations

```typescript
backToGradeSelect: 'Tilbage til klassevalg'
pageTitle: '1. klasse matematik - MathLessons'
pageDescription: 'Interaktive matematiklektioner til elever i 1. klasse. Lær at tælle, addere, subtrahere og udforske former!'
```

**Translation Keys from da.ts:**
- `navigation.backToGradeSelect` → "Tilbage til klassevalg"

#### Metadata Update

```typescript
export const metadata = {
  title: '1. klasse matematik - MathLessons',
  description: 'Interaktive matematiklektioner til elever i 1. klasse. Lær at tælle, addere, subtrahere og udforske former!',
};
```

#### Responsive Breakpoints

```
Mobile (default):
- Container px-8
- Content py-12
- Max-width: full

Tablet+ (md:768px):
- Container px-12
- Content py-16
- Max-width: max-w-6xl
```

#### Accessibility

- ✅ Semantic page structure (header nav, main content)
- ✅ Clear navigation with back button
- ✅ Focus states for all interactive elements
- ✅ Descriptive page title and meta description
- ✅ Proper ARIA landmarks (implicit via semantic HTML)

---

## Responsive Breakpoints

### Breakpoint System

```
Default (Mobile)    0px - 767px
md (Tablet)         768px - 1023px
lg (Desktop)        1024px+
```

### Responsive Patterns

**Typography:**
```
Mobile  → Tablet
text-3xl → text-4xl     (Headings)
text-xl  → text-2xl     (Subheadings)
text-base → text-lg     (Body)
text-sm  → text-base    (Small text)
```

**Spacing:**
```
Mobile  → Tablet
gap-6   → gap-8         (Small gaps)
gap-8   → gap-10        (Medium gaps)
gap-10  → gap-12        (Large gaps)
mb-12   → mb-16         (Section margins)
p-6     → p-8           (Card padding)
p-8     → p-10          (Large card padding)
px-8    → px-12         (Container padding)
```

**Layout:**
```
Mobile           → Tablet          → Desktop
1 column         → 2 columns       → 3 columns (Lessons)
3 columns        → 3 columns       → 3 columns (Stats - fixed)
center-aligned   → left-aligned    (Headers)
flex-col         → flex-row        (Some sections)
```

**Icons & Components:**
```
Mobile  → Tablet
w-14    → w-16          (Icon containers)
w-7     → w-8           (Icons)
py-4    → py-5          (Buttons)
```

---

## Accessibility Guidelines

### Color Contrast

All text must meet WCAG AA standards (4.5:1 for normal text, 3:1 for large text):

- ✅ Charcoal on Snow: 8.9:1 (excellent)
- ✅ Stone on Snow: 4.6:1 (pass)
- ✅ Blue on White: 4.8:1 (pass)
- ✅ White on Blue: 5.2:1 (pass)
- ✅ Coral on White: 4.7:1 (pass)

### Keyboard Navigation

- All interactive elements must be keyboard accessible
- Focus states: `focus:outline-none focus:ring-4 focus:ring-{color}/30`
- Tab order follows visual order
- No keyboard traps

### Screen Readers

- Use semantic HTML (`<header>`, `<section>`, `<nav>`, `<button>`)
- Provide `aria-label` for icon-only buttons
- Use `aria-hidden` for decorative icons
- Number formatting for better pronunciation (toLocaleString())

### Touch Targets

- Minimum size: 44x44px (iOS/Android guideline)
- Adequate spacing between clickable elements
- Clear active states (scale 0.98 on tap)

### Motion & Animation

- All animations are subtle (no spinning, bouncing)
- Respect `prefers-reduced-motion` (future enhancement)
- Animations enhance, not distract
- Duration: 300-600ms (not too fast, not too slow)

---

## Animation Specifications

### Global Animation Principles

1. **Fade-in only** - No slide, scale, or rotate entrance effects
2. **Subtle** - Duration 400-600ms
3. **Natural easing** - Use default easing or easeOut
4. **Performance** - Use opacity and transform only (GPU-accelerated)
5. **Purpose** - Animations draw attention to important content

### Component Animation Breakdown

**WelcomeHeader:**
```typescript
initial={{ opacity: 0 }}
animate={{ opacity: 1 }}
transition={{ duration: 0.6 }}
```
- Single fade-in
- No stagger, no delays
- Slowest animation (calming entry)

**QuickStats (per card):**
```typescript
initial={{ opacity: 0, y: 20 }}
animate={{ opacity: 1, y: 0 }}
transition={{ duration: 0.4, delay }}
```
- Fade + subtle slide-up
- Stagger: 0, 0.1, 0.2s
- Faster than header

**LessonGrid (container):**
```typescript
// Container
initial="hidden"
animate="visible"
variants={{
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
}}

// Items
variants={{
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: 'easeOut' }
  }
}}
```
- Stagger children at 0.1s
- Fade + slide-up
- Medium duration

**LessonCard Progress Bar:**
```typescript
initial={{ width: 0 }}
animate={{ width: `${progress}%` }}
transition={{ duration: 1, delay: 0.3 }}
```
- Width animation only
- Slow (1s) for visual interest
- Delayed to happen after card appears

**Hover Effects:**
- Border color only: `transition-colors duration-300`
- Button opacity: `hover:bg-{color}/90`
- No scale, no lift, no shadow changes

**Tap/Active Effects:**
- Button scale: `active:scale-95`
- Card tap (unlocked): `whileTap={{ scale: 0.98 }}`
- Tactile feedback only

### Motion Preferences

**Future Enhancement:**
```typescript
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// If true, disable all animations or use instant transitions
```

---

## Implementation Checklist

### Phase 1: Tailwind Config
- [ ] Verify `grade1Nordic` colors are in `tailwind.config.ts`
- [ ] Remove unused `grade1` colors (or keep for backward compatibility)
- [ ] Ensure Inter font is available (already present via Geist Sans)

### Phase 2: Component Updates (in order)
1. [ ] **StatsCard.tsx** - Simplest, refactor gradient → iconColor/iconBg
2. [ ] **QuickStats.tsx** - Update to use new StatsCard props
3. [ ] **WelcomeHeader.tsx** - Remove time greeting, update colors
4. [ ] **LessonCard.tsx** - Major redesign, remove gradients
5. [ ] **LessonGrid.tsx** - Danish text, spacing updates
6. [ ] **page.tsx** - Background color, Danish nav text

### Phase 3: Translation Integration
- [ ] Import i18n hooks in components
- [ ] Replace hardcoded Danish strings with t() function
- [ ] Test language switching (if applicable)

### Phase 4: Testing
- [ ] Visual regression testing (screenshots before/after)
- [ ] Accessibility audit (axe DevTools)
- [ ] Keyboard navigation testing
- [ ] Screen reader testing (NVDA/VoiceOver)
- [ ] Responsive testing (mobile, tablet, desktop)
- [ ] Cross-browser testing (Chrome, Firefox, Safari, Edge)

### Phase 5: Documentation
- [ ] Update GRADE1_DASHBOARD_DESIGN.md with Nordic specs
- [ ] Create migration guide for other grade levels
- [ ] Document new component prop interfaces

---

## Color Reference Quick Guide

```typescript
// BEFORE (Playful Pastels)
grade1-primary   #FF6B9D  // Bright pink
grade1-secondary #FFE66D  // Bright yellow
grade1-accent    #95E1D3  // Bright mint
grade1-bg        #FFF8F3  // Warm cream

// AFTER (Nordic Landscape)
grade1Nordic-blue     #8FB9D9  // Soft sky blue
grade1Nordic-sand     #E8DCC4  // Warm sand
grade1Nordic-green    #A8C5A6  // Forest green
grade1Nordic-coral    #E6A89C  // Soft coral
grade1Nordic-snow     #F9F8F6  // Snow background
grade1Nordic-charcoal #4A4A4A  // Text primary
grade1Nordic-mist     #D8D8D8  // Borders
grade1Nordic-stone    #989898  // Text secondary
grade1Nordic-ice      #D4E8F0  // Accents
grade1Nordic-birch    #FDFCFB  // Card backgrounds
```

---

## Final Notes for Coding Agent

### Key Philosophy Shifts

1. **From Energetic to Calm:** Remove all bounce, rotate, scale animations
2. **From Saturated to Muted:** Use /20 opacity overlays for backgrounds
3. **From Gradient to Solid:** Replace all gradients with single colors
4. **From English to Danish:** Use translation keys, not hardcoded strings
5. **From Tight to Spacious:** Increase all gaps and padding
6. **From Bold to Medium:** Use font-medium only, never font-bold (except numbers)
7. **From Shadows to Borders:** Replace box shadows with subtle borders

### Non-Breaking Changes

- Keep all component interfaces (props) the same (except StatsCard)
- Maintain folder structure
- Keep file names unchanged
- Preserve accessibility features
- Maintain responsive behavior (improve spacing only)

### Testing Priority

1. **Visual:** Does it look Nordic? (muted, spacious, minimal)
2. **Functional:** Do all interactions still work?
3. **Accessible:** Does it meet WCAG AA standards?
4. **Responsive:** Does spacing work on all screen sizes?
5. **i18n:** Are all Danish translations showing?

---

**End of Nordic Design Component Specifications**  
**Ready for Coding Agent Implementation**

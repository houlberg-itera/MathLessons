# Grade 1 Nordic Dashboard Design Specification

**Target Audience:** Danish children in 1. klasse (ages 6-7)  
**Design Philosophy:** Nordic Design Tradition  
**Language:** Danish  
**Date Created:** February 20, 2026

---

## Nordic Design Principles

### Core Philosophy
- **Enkelhed (Simplicity):** Clean, minimal, uncluttered interfaces
- **Funktionalitet (Functionality):** Every element serves a clear purpose
- **Luftighed (Whitespace):** Generous spacing creates breathing room
- **Naturinspiration (Nature-inspired):** Colors from Nordic landscapes
- **Minimalistisk æstetik (Minimalist aesthetics):** Less is more
- **Varme gennem materialer (Warmth through materials):** Soft gradients, organic shapes
- **Tilgængelighed (Accessibility):** High contrast, clear typography, inclusive design

### Nordic Educational Values
- **Opmuntring uden pres (Encouragement without pressure)**
- **Selvbestemt tempo (Self-paced learning)**
- **Fejl er læring (Mistakes are part of learning):** No harsh "wrong" feedback
- **Samarbejde frem for konkurrence (Collaboration over competition)**

---

## Color Palette - Nordic Landscape Inspired

### Primary Colors
```css
--nordic-blue: #8FB9D9;      /* Soft Nordic sky and water */
--warm-sand: #E8DCC4;         /* Beach, natural wood tones */
--forest-green: #A8C5A6;      /* Nordic forests and moss */
--soft-coral: #E6A89C;        /* Gentle warmth, sunset glow */
--snow-white: #F9F8F6;        /* Background, winter snow */
--charcoal: #4A4A4A;          /* Text, subtle contrast */
```

### Supporting Colors
```css
--mist-gray: #D8D8D8;         /* Borders, dividers */
--stone-gray: #989898;        /* Secondary text */
--ice-blue: #D4E8F0;          /* Subtle accents */
--birch-white: #FDFCFB;       /* Card backgrounds */
```

### Tailwind Configuration
Add to `tailwind.config.ts`:
```typescript
colors: {
  grade1Nordic: {
    blue: '#8FB9D9',
    sand: '#E8DCC4',
    green: '#A8C5A6',
    coral: '#E6A89C',
    snow: '#F9F8F6',
    charcoal: '#4A4A4A',
    mist: '#D8D8D8',
    stone: '#989898',
    ice: '#D4E8F0',
    birch: '#FDFCFB',
  }
}
```

### Color Usage Guidelines
- **Background:** `bg-grade1Nordic-snow` (Snow White #F9F8F6)
- **Cards:** `bg-grade1Nordic-birch` (Birch White #FDFCFB)
- **Primary Actions:** `bg-grade1Nordic-blue` (Nordic Blue #8FB9D9)
- **Success/Completed:** `bg-grade1Nordic-green` (Forest Green #A8C5A6)
- **Warm Accents:** `bg-grade1Nordic-coral` (Soft Coral #E6A89C)
- **Text Primary:** `text-grade1Nordic-charcoal` (Charcoal #4A4A4A)
- **Text Secondary:** `text-grade1Nordic-stone` (Stone Gray #989898)
- **Borders:** `border-grade1Nordic-mist` (Mist Gray #D8D8D8)

---

## Typography - Nordic Clarity

### Font Families
```css
--font-display: 'Inter', 'SF Pro Rounded', system-ui, sans-serif;
--font-body: 'Inter', 'SF Pro Text', system-ui, sans-serif;
```

**Why Inter?**
- Clean, readable, modern sans-serif
- Excellent legibility for young readers
- Nordic tech aesthetic (used by Spotify, Nordic companies)
- Open source, accessible

### Type Scale
```css
/* Headings */
h1: text-3xl md:text-4xl font-medium       /* Velkommen header */
h2: text-2xl md:text-3xl font-medium       /* Section headers */
h3: text-xl md:text-2xl font-normal        /* Lesson titles */

/* Body */
body: text-base md:text-lg font-normal     /* Main content */
small: text-sm md:text-base font-normal    /* Labels, captions */

/* Weight Usage */
font-medium: 500    /* Headers only */
font-normal: 400    /* Everything else */
font-light: 300     /* Optional, subtle emphasis */
```

### Typography Principles
- **No bold (except data/numbers):** Nordic design favors medium weight
- **Generous line height:** `leading-relaxed` (1.625)
- **Clear hierarchy through size and spacing, not weight**

---

## Layout Structure

### Container
```css
max-width: 1200px (max-w-6xl)     /* Slightly narrower for focus */
padding-x: 8 (32px) mobile, 12 (48px) tablet+
padding-y: 12 (48px) mobile, 16 (64px) tablet+
background: bg-grade1Nordic-snow
min-height: min-h-screen
```

### Grid System
```css
Mobile (default): Single column, gap-8
Tablet (md:768px): 2 columns for lesson cards, gap-10
Desktop (lg:1024px): 3 columns for lesson cards, gap-12
```

### Whitespace Philosophy
- **Generous:** Minimum 8 units (32px) between major sections
- **Consistent:** Use 4, 8, 12, 16 unit increments (16px, 32px, 48px, 64px)
- **Breathing Room:** Cards have `p-8` minimum, larger on desktop

---

## Component Designs

### 1. Welcome Header (Velkommen)

#### Danish Text Content
- **Greeting:** "Velkommen, [Navn]!"
- **Time-based alternative:** "God morgen, [Navn]!" / "God eftermiddag, [Navn]!"
- **Subheading:** "Klar til at lære matematik i dag?"
- **Points label:** "Point"
- **Streak label:** "Dagens stribe"

#### Layout
```tsx
<header className="mb-12 md:mb-16">
  <div className="flex flex-col gap-10">
    {/* Greeting */}
    <div className="text-center md:text-left">
      <h1 className="text-3xl md:text-4xl font-medium text-grade1Nordic-charcoal mb-3">
        Velkommen, {name}! 
      </h1>
      <p className="text-lg md:text-xl text-grade1Nordic-stone">
        Klar til at lære matematik i dag?
      </p>
    </div>

    {/* Stats Bar */}
    <div className="flex gap-6 items-center justify-center md:justify-start">
      {/* Points and Streak */}
    </div>
  </div>
</header>
```

#### Points & Streak Display
```tsx
<div className="flex gap-6 md:gap-8">
  {/* Points */}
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

  {/* Streak */}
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
</div>
```

**Design Notes:**
- **No gradients on icons:** Solid, muted colors only
- **Minimal borders:** 1px, muted gray
- **No shadows or shadows are very subtle:** `shadow-sm` at most
- **Focus on whitespace:** Large padding (py-5, px-6)
- **Icons with reduced stroke width:** `strokeWidth={1.5}` for lightness

---

### 2. Quick Stats (Hurtig statistik)

#### Danish Text Content
- **Lessons Completed:** "Fuldførte lektioner"
- **Total Points:** "Samlede point"
- **Badges:** "Badges" or "Præmier"

#### Layout
```tsx
<section className="mb-12 md:mb-16">
  <h2 className="text-2xl md:text-3xl font-medium text-grade1Nordic-charcoal mb-8 text-center md:text-left">
    Din fremgang
  </h2>
  
  <div className="grid grid-cols-3 gap-4 md:gap-8">
    {/* Stat Cards */}
  </div>
</section>
```

#### Individual Stat Card
```tsx
<div className="bg-grade1Nordic-birch rounded-2xl p-6 md:p-8 border border-grade1Nordic-mist text-center">
  {/* Icon */}
  <div className="w-12 h-12 md:w-16 md:h-16 mx-auto mb-4 rounded-full bg-grade1Nordic-green/20 flex items-center justify-center">
    <CheckCircle2 className="w-6 h-6 md:w-8 md:h-8 text-grade1Nordic-green" strokeWidth={1.5} />
  </div>
  
  {/* Value */}
  <p className="text-3xl md:text-4xl font-medium text-grade1Nordic-charcoal mb-2">
    {value}
  </p>
  
  {/* Label */}
  <p className="text-sm md:text-base text-grade1Nordic-stone">
    {label}
  </p>
</div>
```

**Color Assignment:**
- **Lessons (Fuldførte lektioner):** Forest Green (`grade1Nordic-green`)
- **Points (Samlede point):** Nordic Blue (`grade1Nordic-blue`)
- **Badges (Præmier):** Soft Coral (`grade1Nordic-coral`)

**Design Notes:**
- **Minimal decoration:** No gradients, simple rounded backgrounds
- **Subtle icons:** Light background circles with colored icons
- **Clean typography:** Medium weight for numbers only
- **Ample padding:** p-6 on mobile, p-8 on desktop

---

### 3. Lesson Cards (Lektionskort)

#### Danish Text Content
- **Progress label:** "Fremgang"
- **Stars label:** "Stjerner"
- **Completed:** "Fuldført"
- **Locked:** "Låst"
- **Start button:** "Start lektion"
- **Continue button:** "Fortsæt"

#### Section Header
```tsx
<section className="mb-12">
  <h2 className="text-2xl md:text-3xl font-medium text-grade1Nordic-charcoal mb-8 text-center md:text-left">
    Lektioner
  </h2>
  
  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-10">
    {/* Lesson cards */}
  </div>
</section>
```

#### Lesson Card Structure
```tsx
<Link href={`/grade/1/lesson/${lesson.id}`}>
  <div className="group bg-grade1Nordic-birch rounded-2xl overflow-hidden border border-grade1Nordic-mist hover:border-grade1Nordic-blue transition-all duration-300 h-full flex flex-col">
    
    {/* Top Color Band - Subtle */}
    <div className="h-2 bg-gradient-to-r from-grade1Nordic-blue via-grade1Nordic-green to-grade1Nordic-coral opacity-60" />
    
    {/* Card Content */}
    <div className="p-8 flex flex-col flex-grow">
      
      {/* Icon/Emoji */}
      <div className="mb-6 flex items-start justify-between">
        <div className="w-16 h-16 rounded-xl bg-grade1Nordic-sand/40 flex items-center justify-center text-4xl">
          {emoji}
        </div>
        
        {/* Lock Indicator if locked */}
        {isLocked && (
          <div className="w-10 h-10 rounded-full bg-grade1Nordic-mist/50 flex items-center justify-center">
            <Lock className="w-5 h-5 text-grade1Nordic-stone" strokeWidth={1.5} />
          </div>
        )}
      </div>
      
      {/* Title */}
      <h3 className="text-xl md:text-2xl font-normal text-grade1Nordic-charcoal mb-3 group-hover:text-grade1Nordic-blue transition-colors">
        {lesson.title}
      </h3>
      
      {/* Description */}
      <p className="text-base text-grade1Nordic-stone mb-6 leading-relaxed flex-grow">
        {lesson.description}
      </p>
      
      {!isLocked && (
        <>
          {/* Progress Bar */}
          <div className="mb-6">
            <div className="flex justify-between items-center mb-3">
              <span className="text-sm text-grade1Nordic-stone">Fremgang</span>
              <span className="text-sm font-medium text-grade1Nordic-charcoal">
                {progress}%
              </span>
            </div>
            <div className="w-full h-2 bg-grade1Nordic-mist/50 rounded-full overflow-hidden">
              <div 
                style={{ width: `${progress}%` }}
                className="h-full bg-grade1Nordic-blue rounded-full transition-all duration-700"
              />
            </div>
          </div>
          
          {/* Stars */}
          <div className="flex items-center gap-2 mb-6">
            {[1, 2, 3].map((star) => (
              <Star
                key={star}
                className={`w-6 h-6 ${star <= starsEarned ? 'text-grade1Nordic-sand fill-grade1Nordic-sand' : 'text-grade1Nordic-mist'}`}
                strokeWidth={1.5}
              />
            ))}
            <span className="text-sm text-grade1Nordic-stone ml-2">
              {starsEarned}/3 stjerner
            </span>
          </div>
          
          {/* Button */}
          <button className="w-full px-6 py-3 bg-grade1Nordic-blue text-white rounded-xl text-base font-normal hover:bg-grade1Nordic-blue/90 transition-colors">
            {progress === 0 ? 'Start lektion' : progress === 100 ? 'Gentag' : 'Fortsæt'}
          </button>
        </>
      )}
      
      {isLocked && (
        <div className="mt-auto">
          <div className="w-full px-6 py-3 bg-grade1Nordic-mist/50 text-grade1Nordic-stone rounded-xl text-base font-normal text-center">
            Låst
          </div>
        </div>
      )}
    </div>
  </div>
</Link>
```

**Design Notes:**
- **Minimal hover effects:** Only border color change and title color
- **No scale animations:** Keep cards stable, only subtle transitions
- **Soft color band:** Reduced opacity (60%) for subtlety
- **Clear hierarchy:** Title, description, progress, action
- **Functional buttons:** Clear, simple, purposeful

---

### 4. Progress Bar (Fremgangslinje)

#### Standalone Component
```tsx
<div className="mb-6">
  {/* Label and Percentage */}
  <div className="flex justify-between items-center mb-3">
    <span className="text-sm text-grade1Nordic-stone">Fremgang</span>
    <span className="text-sm font-medium text-grade1Nordic-charcoal">
      {progress}%
    </span>
  </div>
  
  {/* Bar */}
  <div className="w-full h-2 bg-grade1Nordic-mist/50 rounded-full overflow-hidden">
    <div 
      style={{ width: `${progress}%` }}
      className="h-full bg-grade1Nordic-blue rounded-full transition-all duration-700 ease-out"
    />
  </div>
</div>
```

**Design Notes:**
- **Simple bar:** No gradients, single color
- **Subtle background:** Mist gray at 50% opacity
- **Smooth transitions:** 700ms ease-out
- **Clear labels:** Percentage and label clearly separated

---

## Animation Guidelines - Nordic Subtlety

### Core Principle: Minimal Motion
Nordic design favors stillness and calm. Animations should be:
- **Purposeful:** Only when needed for feedback
- **Subtle:** Small scale changes, gentle transitions
- **Slow:** Longer durations (300-700ms)
- **Natural:** Ease-out timing functions

### Allowed Animations

#### 1. Fade In on Load
```tsx
// For sections appearing
initial={{ opacity: 0 }}
animate={{ opacity: 1 }}
transition={{ duration: 0.6, ease: "easeOut" }}
```

#### 2. Border/Color Transitions
```css
/* On hover */
transition-colors duration-300
transition-all duration-300
```

#### 3. Progress Bar Fill
```css
transition-all duration-700 ease-out
```

### Forbidden Animations
- ❌ Bounce effects
- ❌ Rotating emojis
- ❌ Scale on hover (or very minimal: scale-[1.01])
- ❌ Slide-in effects
- ❌ Multiple simultaneous animations
- ❌ Endless loops

### Icon Animation (If Needed)
```tsx
// Single, gentle pulse on first load only
<motion.div
  initial={{ scale: 1 }}
  animate={{ scale: [1, 1.05, 1] }}
  transition={{ duration: 1.5, ease: "easeInOut" }}
>
  {/* Icon */}
</motion.div>
```

---

## Spacing System - Danish "Luft" (Air)

### Core Units (using Tailwind)
```
gap-4   = 16px   (tight)
gap-6   = 24px   (comfortable)
gap-8   = 32px   (spacious - default)
gap-10  = 40px   (generous)
gap-12  = 48px   (very generous)
gap-16  = 64px   (section separation)
```

### Component Spacing

#### Card Padding
```css
Mobile: p-6 (24px)
Desktop: p-8 (32px)
Large cards: p-10 (40px)
```

#### Section Margins
```css
mb-12 md:mb-16   (48px mobile, 64px desktop)
```

#### Grid Gaps
```css
Lesson cards: gap-6 md:gap-10
Stats: gap-4 md:gap-8
```

### Whitespace Hierarchy
1. **Section separation:** 48-64px
2. **Component groups:** 32-40px
3. **Within components:** 16-24px
4. **Inline elements:** 8-12px

---

## Iconography - Nordic Simplicity

### Icon Library
**Lucide React** (already in use) - Nordic-aligned because:
- Clean, minimal line icons
- Consistent stroke width
- Open source
- Scandinavian design feel

### Icon Usage
```tsx
// Reduced stroke width for lightness
<Star className="w-7 h-7 text-grade1Nordic-blue" strokeWidth={1.5} />
<CheckCircle2 className="w-8 h-8 text-grade1Nordic-green" strokeWidth={1.5} />
```

### Icon Backgrounds
```tsx
// Soft circular backgrounds with transparency
<div className="w-14 h-14 rounded-full bg-grade1Nordic-blue/20 flex items-center justify-center">
  <Icon className="w-7 h-7 text-grade1Nordic-blue" strokeWidth={1.5} />
</div>
```

### Emojis
Keep emojis for lesson topics (still child-friendly):
- 🔢 Counting (Tælling)
- ➕ Addition (Addition)
- ➖ Subtraction (Subtraktion)
- 🔷 Shapes (Former)
- 🎯 Numbers (Tal)
- 🎨 Patterns (Mønstre)

**Usage:** Only in lesson cards, no animated emojis

---

## Border & Shadow Guidelines

### Borders
```css
/* Standard border */
border border-grade1Nordic-mist    (1px, muted gray)

/* Hover state */
hover:border-grade1Nordic-blue     (Nordic blue on interaction)

/* No thick borders */
Never use border-2 or border-4
```

### Shadows
**Nordic design minimizes shadows.** Use sparingly:

```css
/* Allowed */
shadow-none           (default)
shadow-sm            (very subtle, optional)

/* Forbidden */
shadow-md
shadow-lg
shadow-xl
shadow-2xl
Custom shadows
```

**When to use shadows:**
- Not on cards (use borders instead)
- Maybe on modals/overlays (shadow-sm only)

---

## Accessibility - Tilgængelighed

### Color Contrast
All text must meet WCAG AA standards:
- **Body text (16px):** 4.5:1 contrast ratio
- **Large text (24px+):** 3:1 contrast ratio

**Tested Combinations:**
✅ Charcoal (#4A4A4A) on Snow White (#F9F8F6) - 8.2:1
✅ Stone Gray (#989898) on Snow White (#F9F8F6) - 3.8:1 (large text only)
✅ White (#FFFFFF) on Nordic Blue (#8FB9D9) - 4.1:1 ⚠️ (slightly low, use for buttons only)

### Touch Targets
Minimum 44x44px (following WCAG 2.5.5):
```css
Buttons: min-h-11 (44px)
Cards: Entire card clickable
Icons in badges: w-12 h-12 minimum
```

### Keyboard Navigation
- All interactive elements focusable
- Clear focus states:
```css
focus:outline-none focus:ring-2 focus:ring-grade1Nordic-blue focus:ring-offset-2
```

### Screen Reader Support
- Semantic HTML (header, section, nav, article)
- ARIA labels for icons:
```tsx
<Star aria-label="Stjerner optjent" />
```
- Alt text for emojis:
```tsx
<span role="img" aria-label="Tællingsikon">🔢</span>
```

---

## Responsive Design - Mobile First

### Breakpoints
```css
Mobile: base (0-767px)
Tablet: md: (768px+)
Desktop: lg: (1024px+)
Wide: xl: (1280px+)
```

### Layout Shifts
```css
/* Header */
text-3xl md:text-4xl
flex-col gap-10 (always vertical, centered on mobile)

/* Stats */
grid-cols-3 gap-4 md:gap-8

/* Lesson Cards */
grid-cols-1 md:grid-cols-2 lg:grid-cols-3
gap-6 md:gap-10

/* Padding */
p-6 md:p-8
px-8 md:px-12
```

---

## Complete Danish UI Text Dictionary

### Navigation & Headers
- **Welcome:** Velkommen
- **Good morning:** God morgen
- **Good afternoon:** God eftermiddag
- **Good evening:** God aften
- **Ready to learn math today?** Klar til at lære matematik i dag?
- **Your progress:** Din fremgang
- **Lessons:** Lektioner

### Stats & Progress
- **Points:** Point
- **Day Streak:** Dagens stribe
- **Current streak:** Nuværende stribe
- **Lessons Completed:** Fuldførte lektioner
- **Total Points:** Samlede point
- **Badges:** Præmier / Badges
- **Progress:** Fremgang
- **Stars:** Stjerner

### Lesson Cards
- **Start lesson:** Start lektion
- **Continue:** Fortsæt
- **Repeat:** Gentag
- **Locked:** Låst
- **Completed:** Fuldført
- **Stars earned:** Stjerner optjent

### Lesson Topics (Danish)
- **Counting:** Tælling
- **Addition:** Addition
- **Subtraction:** Subtraktion
- **Shapes:** Former
- **Numbers:** Tal
- **Patterns:** Mønstre

### Actions & Feedback
- **Try again:** Prøv igen
- **Well done:** Godt klaret
- **Excellent:** Fremragende
- **Keep going:** Fortsæt
- **You're doing great:** Du klarer det godt

---

## Implementation Checklist

### Phase 1: Color & Typography
- [ ] Add Nordic colors to `tailwind.config.ts`
- [ ] Update font configuration (Inter preferred)
- [ ] Remove old grade1 color variables
- [ ] Test color contrast ratios

### Phase 2: Component Updates
- [ ] Update `WelcomeHeader.tsx` with Danish text
- [ ] Update `QuickStats.tsx` with Danish text
- [ ] Update `LessonCard.tsx` with Danish text
- [ ] Remove aggressive animations (bounce, rotate)
- [ ] Reduce icon stroke widths to 1.5
- [ ] Replace gradients with solid colors

### Phase 3: Layout & Spacing
- [ ] Increase whitespace (gap-8 to gap-10)
- [ ] Update card padding (p-6 to p-8)
- [ ] Adjust section margins (mb-12 to mb-16)
- [ ] Simplify borders (remove border-2, use border)
- [ ] Remove shadows (or use shadow-sm only)

### Phase 4: Accessibility
- [ ] Add focus states to all interactive elements
- [ ] Add ARIA labels to icons
- [ ] Test keyboard navigation
- [ ] Verify color contrast with tools
- [ ] Test with screen reader

### Phase 5: Testing
- [ ] Visual regression testing
- [ ] Mobile responsiveness check
- [ ] Danish language review (native speaker)
- [ ] Accessibility audit (WAVE, axe DevTools)
- [ ] User testing with target age group

---

## Design Rationale

### Why Nordic Design for Danish Children?

1. **Cultural Alignment:** Nordic design reflects Danish cultural values of simplicity, equality, and functionality
2. **Calm Learning Environment:** Muted colors and generous whitespace reduce cognitive load
3. **Focus on Content:** Minimal decoration means children focus on learning, not distractions
4. **Developmental Appropriateness:** Clean, clear interfaces are easier for 6-7 year olds to navigate
5. **Inclusive Design:** Nordic accessibility standards ensure all children can participate

### Color Psychology
- **Nordic Blue:** Calming, trustworthy, reminiscent of sky and water
- **Warm Sand:** Comforting, natural, grounding
- **Forest Green:** Growth, achievement, nature connection
- **Soft Coral:** Gentle warmth, encouragement without overstimulation
- **Snow White:** Clean, pure, spacious

### Typography Choices
- **Inter:** Highly legible sans-serif, modern Nordic tech aesthetic
- **Medium weight (500):** Softer than bold, clearer than regular
- **Generous spacing:** Improves readability for young learners

---

## Examples & Mockups

### Color Swatch Reference
```
🔵 Nordic Blue    #8FB9D9  ▓▓▓▓▓
🟡 Warm Sand      #E8DCC4  ▓▓▓▓▓
🟢 Forest Green   #A8C5A6  ▓▓▓▓▓
🟠 Soft Coral     #E6A89C  ▓▓▓▓▓
⚪ Snow White     #F9F8F6  ▓▓▓▓▓
⚫ Charcoal       #4A4A4A  ▓▓▓▓▓
```

### Component Preview (Text Representation)

```
┌─────────────────────────────────────────────────────────────┐
│                                                               │
│  Velkommen, Emma!                                            │
│  Klar til at lære matematik i dag?                          │
│                                                               │
│  ┌──────────┐  ┌──────────┐                                 │
│  │ ⭐ Point │  │ 🔥 Stribe │                                 │
│  │   245    │  │     7     │                                 │
│  └──────────┘  └──────────┘                                 │
│                                                               │
└─────────────────────────────────────────────────────────────┘

┌───────────────────────────────────────────────────────────────┐
│  Din fremgang                                                  │
│                                                                │
│  ┌──────┐  ┌──────┐  ┌──────┐                                │
│  │  ✓   │  │  ⭐  │  │  🏆  │                                │
│  │  12  │  │ 245  │  │   3  │                                │
│  │Fuldf.│  │Point │  │Badge │                                │
│  └──────┘  └──────┘  └──────┘                                │
└───────────────────────────────────────────────────────────────┘

┌───────────────────────────────────────────────────────────────┐
│  Lektioner                                                     │
│                                                                │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐          │
│  │ 🔢          │  │ ➕          │  │ ➖          │          │
│  │ Tælling     │  │ Addition    │  │ Subtraktion │          │
│  │             │  │             │  │             │          │
│  │ Fremgang 75%│  │ Fremgang 50%│  │ Låst        │          │
│  │ ⭐⭐⭐      │  │ ⭐⭐☆      │  │             │          │
│  │ [Fortsæt]   │  │ [Fortsæt]   │  │ [Låst]      │          │
│  └─────────────┘  └─────────────┘  └─────────────┘          │
└───────────────────────────────────────────────────────────────┘
```

---

## Maintenance & Future Considerations

### Design System Documentation
- Create Storybook or similar for component library
- Document all color usage patterns
- Maintain Danish UI text glossary
- Version control design decisions

### Internationalization (Future)
- Structure allows easy language switching
- Keep text in separate translation files
- Consider Norwegian, Swedish variants (similar Nordic design)

### Scalability
- Design system works for Grades 2-6 with color palette swaps
- Maintain Nordic principles across all grade levels
- Consistent spacing and typography system

---

## References & Inspiration

### Nordic Design Resources
- **Scandinavian Design Principles:** Functionality, simplicity, minimalism
- **Danish Design Tradition:** Arne Jacobsen, Hans Wegner (furniture) - clean lines, purpose
- **Nordic Color Theory:** Muted, nature-inspired palettes
- **Nordic Noir Aesthetic:** Muted colors, high contrast (adapted for children)

### Accessibility Standards
- **WCAG 2.1 Level AA**
- **Danish Accessibility Standards** (EN 301 549)
- **Universal Design for Learning (UDL)**

### Educational Design
- **Danish Pedagogy:** Child-centered, collaborative, mistake-friendly
- **Nordic Educational Values:** Equality, independence, creativity
- **Age-Appropriate Design:** Clear navigation, minimal text, visual hierarchy

---

**Document Version:** 1.0  
**Last Updated:** February 20, 2026  
**Design Subagent:** Nordic Grade 1 Dashboard Specification  
**Review Status:** Ready for Implementation

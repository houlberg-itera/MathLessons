# Grade 1 Dashboard Design Specification

**Target Audience:** Grade 1 students (ages 6-7)  
**Design Theme:** "Playful Pastels" - Soft, friendly, welcoming  
**Date Created:** February 20, 2026

---

## Color Palette

### Primary Colors (Grade 1 Palette)
- **Bubblegum Pink** `#FF6B9D` - Primary accent, CTA buttons, highlights
- **Sunshine Yellow** `#FFE66D` - Secondary accent, achievements, earned stars
- **Mint Green** `#95E1D3` - Tertiary accent, success states, completed lessons
- **Warm Cream** `#FFF8F3` - Background color

### Supporting Colors
- **White** `#FFFFFF` - Card backgrounds
- **Text Primary** `#1A1A1A` - Main text
- **Text Secondary** `#666666` - Supporting text
- **Gray 200** `#E5E5E5` - Borders and dividers

---

## Layout Structure

### Container
```
- Max width: 1280px (max-w-7xl)
- Horizontal padding: px-6 (24px) on mobile, px-8 (32px) on tablet+
- Vertical padding: py-8 (32px)
- Background: bg-grade1-bg (warm cream)
- Min height: min-h-screen
```

### Grid System
```
- Mobile (default): Single column, gap-6
- Tablet (md:768px): 2 columns for lesson cards, gap-8
- Desktop (lg:1024px): 3 columns for lesson cards, gap-8
```

---

## Component Designs

### 1. Welcome Header Section

#### Layout
```html
<header className="mb-8 md:mb-12">
  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
    <!-- Left: Greeting and Name -->
    <div>...</div>
    <!-- Right: Points and Streak -->
    <div>...</div>
  </div>
</header>
```

#### Child Name & Greeting
**Container:**
```
- Display: flex flex-col gap-2
```

**Greeting Text:**
```
- Font: font-display (Fredoka)
- Size: text-2xl md:text-3xl
- Weight: font-semibold
- Color: text-gray-900
- Content: "Good morning, [Name]!" or "Welcome back, [Name]!"
```

**Emoji/Icon:**
```
- Display inline with greeting
- Size: text-4xl
- Suggested emojis: 🎈 ✨ 🌟 🎉
- Animation: animate-bounce-slow (subtle bounce)
```

#### Points & Streak Display
**Container:**
```
- Display: flex gap-4 md:gap-6
- Items: items-center
- Background: bg-white
- Padding: px-6 py-4
- Rounded: rounded-2xl
- Shadow: shadow-card
- Border: border-2 border-grade1-primary/20
```

**Points Badge:**
```html
<div className="flex items-center gap-3">
  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-grade1-secondary to-grade1-primary flex items-center justify-center">
    <Star className="w-6 h-6 text-white" fill="white" />
  </div>
  <div>
    <p className="text-sm font-body text-gray-600">Points</p>
    <p className="text-2xl font-display font-bold text-grade1-primary">1,234</p>
  </div>
</div>
```

**Streak Badge:**
```html
<div className="flex items-center gap-3">
  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-grade1-accent to-grade1-secondary flex items-center justify-center">
    <Flame className="w-6 h-6 text-white" fill="white" />
  </div>
  <div>
    <p className="text-sm font-body text-gray-600">Day Streak</p>
    <p className="text-2xl font-display font-bold text-grade1-accent">7</p>
  </div>
</div>
```

**Typography:**
- Label (Points/Day Streak): text-sm font-body text-gray-600
- Value: text-2xl font-display font-bold
- Icon size: w-6 h-6

**Colors:**
- Points icon gradient: from-grade1-secondary to-grade1-primary
- Points value: text-grade1-primary
- Streak icon gradient: from-grade1-accent to-grade1-secondary
- Streak value: text-grade1-accent

---

### 2. Quick Stats Section

**Position:** Below welcome header, above lesson cards

**Container:**
```
- Display: grid grid-cols-3 gap-4 md:gap-6
- Margin: mb-8 md:mb-12
```

**Individual Stat Card:**
```html
<div className="bg-white rounded-2xl p-6 text-center border-2 border-gray-100 hover:border-grade1-primary/30 hover:shadow-soft transition-all duration-300">
  <div className="w-16 h-16 mx-auto mb-3 rounded-full bg-gradient-to-br from-[COLOR1] to-[COLOR2] flex items-center justify-center">
    <Icon className="w-8 h-8 text-white" />
  </div>
  <p className="text-3xl md:text-4xl font-display font-bold text-gray-900 mb-1">[Number]</p>
  <p className="text-sm md:text-base font-body text-gray-600">[Label]</p>
</div>
```

**Three Stats to Display:**

1. **Lessons Completed**
   - Icon: CheckCircle2 (lucide-react)
   - Gradient: from-grade1-accent to-emerald-400
   - Number color: text-gray-900
   - Label: "Lessons Done"

2. **Total Points**
   - Icon: Trophy
   - Gradient: from-grade1-secondary to-amber-400
   - Number color: text-gray-900
   - Label: "Total Points"

3. **Badges Earned**
   - Icon: Sparkles
   - Gradient: from-grade1-primary to-pink-400
   - Number color: text-gray-900
   - Label: "Badges"

**Sizing:**
- Icon container: w-16 h-16 (touch-friendly)
- Icon: w-8 h-8
- Number: text-3xl md:text-4xl
- Label: text-sm md:text-base
- Padding: p-6
- Gap between cards: gap-4 md:gap-6

**Hover State:**
- Border color changes: hover:border-grade1-primary/30
- Shadow appears: hover:shadow-soft
- Transition: transition-all duration-300
- Slight scale: hover:scale-105

---

### 3. Lesson Cards Grid

**Section Header:**
```html
<div className="mb-6">
  <h2 className="text-3xl md:text-4xl font-display font-bold text-gray-900 mb-2">
    Your Math Lessons 🎯
  </h2>
  <p className="text-lg font-body text-gray-600">
    Click a lesson to start learning!
  </p>
</div>
```

**Grid Container:**
```
- Display: grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8
- Margin bottom: mb-12
```

**Individual Lesson Card:**
```html
<motion.div
  whileHover={{ scale: 1.03, y: -4 }}
  whileTap={{ scale: 0.98 }}
  className="group"
>
  <div className="bg-white rounded-3xl overflow-hidden shadow-card hover:shadow-float transition-all duration-300 border-2 border-gray-100 hover:border-grade1-primary/40 cursor-pointer h-full">
    
    <!-- Top Color Band -->
    <div className="h-3 bg-gradient-to-r from-grade1-primary via-grade1-secondary to-grade1-accent"></div>
    
    <!-- Card Content -->
    <div className="p-6">
      
      <!-- Icon/Illustration Area -->
      <div className="mb-4 flex items-center justify-between">
        <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-grade1-primary/20 to-grade1-accent/20 flex items-center justify-center text-4xl">
          [EMOJI]
        </div>
        
        <!-- Lock/Unlock Indicator -->
        {locked && (
          <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center">
            <Lock className="w-5 h-5 text-gray-400" />
          </div>
        )}
      </div>
      
      <!-- Lesson Title -->
      <h3 className="text-xl md:text-2xl font-display font-semibold text-gray-900 mb-2 group-hover:text-grade1-primary transition-colors">
        [Lesson Title]
      </h3>
      
      <!-- Lesson Description -->
      <p className="text-base font-body text-gray-600 mb-4 leading-relaxed">
        [Description]
      </p>
      
      <!-- Progress Bar -->
      <div className="mb-4">
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm font-body text-gray-600">Progress</span>
          <span className="text-sm font-body font-semibold text-grade1-primary">[X]%</span>
        </div>
        <div className="w-full h-2.5 bg-gray-200 rounded-full overflow-hidden">
          <div 
            className="h-full bg-gradient-to-r from-grade1-primary to-grade1-accent rounded-full transition-all duration-500"
            style={{ width: '[X]%' }}
          />
        </div>
      </div>
      
      <!-- Stars Earned -->
      <div className="flex items-center gap-2 mb-4">
        <span className="text-sm font-body text-gray-600">Stars:</span>
        <div className="flex gap-1">
          <Star className={`w-6 h-6 ${earned ? 'text-grade1-secondary fill-grade1-secondary' : 'text-gray-300'}`} />
          <Star className={`w-6 h-6 ${earned ? 'text-grade1-secondary fill-grade1-secondary' : 'text-gray-300'}`} />
          <Star className={`w-6 h-6 ${earned ? 'text-grade1-secondary fill-grade1-secondary' : 'text-gray-300'}`} />
        </div>
      </div>
      
      <!-- Action Button -->
      {!locked ? (
        <button className="w-full py-3 px-6 rounded-xl bg-gradient-to-r from-grade1-primary to-pink-500 text-white font-display font-semibold text-lg hover:shadow-lg transform hover:scale-105 active:scale-95 transition-all duration-200">
          {progress === 0 ? 'Start Lesson' : 'Continue'}
        </button>
      ) : (
        <button disabled className="w-full py-3 px-6 rounded-xl bg-gray-200 text-gray-500 font-display font-semibold text-lg cursor-not-allowed">
          🔒 Locked
        </button>
      )}
      
    </div>
  </div>
</motion.div>
```

#### Lesson Card Specifications

**Dimensions:**
- Min height: Auto (content-based)
- Padding: p-6
- Border radius: rounded-3xl
- Border: border-2 border-gray-100
- Hover border: hover:border-grade1-primary/40

**Color Band:**
- Height: h-3
- Gradient: from-grade1-primary via-grade1-secondary to-grade1-accent

**Icon/Emoji Mappings by Topic:**
- Counting: 🔢 (in blue-pink gradient background)
- Addition: ➕ (in yellow-green gradient background)
- Subtraction: ➖ (in pink-purple gradient background)
- Shapes: 🔷 (in mint-blue gradient background)
- Numbers: 🎯
- Patterns: 🎨

**Icon Container:**
- Size: w-16 h-16
- Rounded: rounded-2xl
- Background: bg-gradient-to-br from-grade1-primary/20 to-grade1-accent/20
- Text size: text-4xl (emoji)

**Title:**
- Font: font-display (Fredoka)
- Size: text-xl md:text-2xl
- Weight: font-semibold
- Color: text-gray-900
- Hover color: group-hover:text-grade1-primary
- Margin: mb-2

**Description:**
- Font: font-body (Quicksand)
- Size: text-base
- Color: text-gray-600
- Line height: leading-relaxed
- Margin: mb-4

**Progress Bar:**
- Container height: h-2.5
- Container background: bg-gray-200
- Fill gradient: from-grade1-primary to-grade1-accent
- Rounded: rounded-full
- Animation: transition-all duration-500

**Stars:**
- Size: w-6 h-6
- Earned: text-grade1-secondary fill-grade1-secondary
- Not earned: text-gray-300
- Gap between stars: gap-1

**Action Button (Unlocked):**
- Width: w-full
- Padding: py-3 px-6
- Rounded: rounded-xl
- Background: bg-gradient-to-r from-grade1-primary to-pink-500
- Text color: text-white
- Font: font-display font-semibold text-lg
- Hover effects:
  - shadow-lg
  - hover:scale-105
  - active:scale-95
- Transition: transition-all duration-200

**Action Button (Locked):**
- Background: bg-gray-200
- Text color: text-gray-500
- Cursor: cursor-not-allowed
- Disabled state

**Card Animations (Framer Motion):**
```javascript
whileHover={{ scale: 1.03, y: -4 }}
whileTap={{ scale: 0.98 }}
```

**Hover States:**
- Shadow: shadow-card → shadow-float
- Border: border-gray-100 → border-grade1-primary/40
- Title color: text-gray-900 → text-grade1-primary
- All transitions: transition-all duration-300

---

### 4. Daily Challenge Card (Optional)

**Position:** After lesson cards or in sidebar

**Container:**
```html
<div className="bg-gradient-to-br from-grade1-secondary/30 via-white to-grade1-accent/30 rounded-3xl p-8 border-2 border-grade1-primary/30 shadow-float">
  
  <!-- Header with Sparkle Icon -->
  <div className="flex items-center gap-3 mb-4">
    <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-grade1-primary to-grade1-secondary flex items-center justify-center animate-pulse-slow">
      <Sparkles className="w-7 h-7 text-white" fill="white" />
    </div>
    <div>
      <h3 className="text-2xl font-display font-bold text-gray-900">Daily Challenge</h3>
      <p className="text-sm font-body text-gray-600">Earn bonus points!</p>
    </div>
  </div>
  
  <!-- Challenge Description -->
  <div className="mb-6 bg-white/80 rounded-2xl p-4">
    <p className="text-lg font-body text-gray-800 leading-relaxed">
      Complete 3 lessons today to earn a special badge! 🏆
    </p>
  </div>
  
  <!-- Progress -->
  <div className="mb-4">
    <div className="flex justify-between mb-2">
      <span className="text-base font-body text-gray-700">Progress</span>
      <span className="text-base font-body font-semibold text-grade1-primary">1/3</span>
    </div>
    <div className="w-full h-3 bg-white rounded-full overflow-hidden">
      <div 
        className="h-full bg-gradient-to-r from-grade1-primary via-grade1-secondary to-grade1-accent rounded-full"
        style={{ width: '33%' }}
      />
    </div>
  </div>
  
  <!-- Reward Display -->
  <div className="flex items-center gap-3 text-grade1-primary">
    <Trophy className="w-6 h-6" />
    <span className="text-lg font-display font-semibold">+100 bonus points</span>
  </div>
  
</div>
```

**Styling Details:**
- Background: Subtle gradient mixing all three Grade 1 colors
- Border: border-2 border-grade1-primary/30
- Shadow: shadow-float (prominent)
- Icon animation: animate-pulse-slow
- Inner content background: bg-white/80 (semi-transparent)

---

## Typography Hierarchy

### Headings
```
Main Page Title: text-3xl md:text-4xl font-display font-bold
Section Headers: text-2xl md:text-3xl font-display font-semibold
Card Titles: text-xl md:text-2xl font-display font-semibold
```

### Body Text
```
Primary: text-base font-body (16px)
Secondary: text-sm font-body (14px)
Stats/Numbers: text-2xl to text-4xl font-display font-bold
```

### Line Heights
```
Headings: leading-tight (1.25)
Body text: leading-relaxed (1.625) - Better for young readers
```

---

## Spacing & Sizing

### Touch-Friendly Targets
- All buttons: Minimum 44px × 44px (py-3 px-6)
- Lesson cards: Large clickable areas with generous padding
- Icon buttons: w-10 h-10 minimum
- Stat badges: w-12 h-12 icon containers

### Padding Scale
```
Card padding: p-6 (24px)
Section spacing: mb-8 md:mb-12
Card gaps: gap-6 md:gap-8
Container padding: px-6 md:px-8
```

### Border Radius
```
Cards: rounded-3xl (24px) - Very friendly, soft
Buttons: rounded-xl (12px)
Badges: rounded-2xl (16px)
Progress bars: rounded-full
```

---

## Interactive States

### Hover Effects (Desktop)

**Lesson Cards:**
```
- Scale: scale-105 (1.03x with Framer)
- Lift: translateY(-4px)
- Shadow: shadow-card → shadow-float
- Border: border-gray-100 → border-grade1-primary/40
- Title color: text-gray-900 → text-grade1-primary
- Duration: 300ms
```

**Buttons:**
```
- Shadow: hover:shadow-lg
- Scale: hover:scale-105
- Transform: active:scale-95
- Duration: 200ms
```

**Stat Cards:**
```
- Border: hover:border-grade1-primary/30
- Shadow: hover:shadow-soft
- Scale: hover:scale-105
- Duration: 300ms
```

### Active/Tap States (Mobile)

**Cards:**
```
- Scale: 0.98x
- Quick snap back
```

**Buttons:**
```
- Scale: active:scale-95
- Immediate feedback
```

### Focus States (Accessibility)
```
- All interactive elements: focus:outline-none focus:ring-4 focus:ring-grade1-primary/30
- Focus visible: focus-visible:ring-4
```

### Disabled States
```
- Background: bg-gray-200
- Text: text-gray-500
- Cursor: cursor-not-allowed
- Opacity: opacity-60
```

---

## Animations

### Framer Motion Variants

**Card Container:**
```javascript
const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.4, ease: "easeOut" }
  }
};
```

**Stagger Children:**
```javascript
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};
```

**Continuous Animations:**
- Badge icons: animate-pulse-slow (gentle pulsing)
- Daily challenge sparkle: animate-pulse-slow
- Greeting emoji: animate-bounce-slow (subtle bounce)

---

## Accessibility Features

### Color Contrast
- All text meets WCAG AA standards
- Primary text (#1A1A1A) on white: 16.12:1 ✓
- Grade 1 primary (#FF6B9D) on white: Large text only
- Always use dark text on light backgrounds

### Touch Targets
- Minimum 44×44px for all interactive elements
- Extra padding around buttons
- Clear visual feedback on interaction

### Screen Reader Support
```javascript
<button aria-label="Start Counting to 20 lesson">
  Start Lesson
</button>

<div role="progressbar" aria-valuenow={progress} aria-valuemin={0} aria-valuemax={100}>
  {/* Progress bar */}
</div>
```

### Keyboard Navigation
- All interactive elements: `tabIndex={0}`
- Focus rings: `focus:ring-4 focus:ring-grade1-primary/30`
- Logical tab order
- Escape key to close modals

---

## Responsive Behavior

### Mobile (< 768px)
```
- Single column layout
- Stack welcome header vertically
- Stats in 3-column grid (compact)
- Lesson cards single column
- Font sizes: Use base sizes (text-2xl, text-xl)
- Padding: px-6 py-8
- Touch-optimized: larger buttons, more spacing
```

### Tablet (768px - 1023px)
```
- 2-column lesson grid
- Horizontal welcome header
- Larger stat cards
- Font sizes: Increase to md: variants
- Padding: px-8
```

### Desktop (≥ 1024px)
```
- 3-column lesson grid
- Full horizontal layout
- Maximum container width: max-w-7xl
- Font sizes: Use largest variants
- Hover states active
```

---

## Example Full Page Structure

```jsx
<div className="min-h-screen bg-grade1-bg">
  <div className="max-w-7xl mx-auto px-6 md:px-8 py-8">
    
    {/* Welcome Header */}
    <header className="mb-8 md:mb-12">
      {/* Greeting, Points, Streak */}
    </header>
    
    {/* Quick Stats */}
    <section className="grid grid-cols-3 gap-4 md:gap-6 mb-8 md:mb-12">
      {/* Stat cards */}
    </section>
    
    {/* Lessons Section */}
    <section>
      <div className="mb-6">
        <h2 className="text-3xl md:text-4xl font-display font-bold text-gray-900 mb-2">
          Your Math Lessons 🎯
        </h2>
        <p className="text-lg font-body text-gray-600">
          Click a lesson to start learning!
        </p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 mb-12">
        {/* Lesson cards */}
      </div>
    </section>
    
    {/* Daily Challenge (Optional) */}
    <section>
      {/* Daily challenge card */}
    </section>
    
  </div>
</div>
```

---

## Color Usage Summary

### Primary Bubblegum Pink (#FF6B9D)
- Primary CTA buttons (gradients)
- Card borders on hover
- Icon backgrounds
- Stats value text
- Active/selected states

### Secondary Sunshine Yellow (#FFE66D)
- Points badges
- Earned stars (fill color)
- Accent gradients
- Success celebrations
- Daily challenge highlights

### Accent Mint Green (#95E1D3)
- Completed lesson indicators
- Progress bars (in gradients)
- Streak badges
- Success states
- Accent dots/decorations

### Background Warm Cream (#FFF8F3)
- Page background
- Creates soft, warm atmosphere
- Reduces eye strain

### White (#FFFFFF)
- Card backgrounds
- Clean, crisp content areas
- Overlay elements

---

## Implementation Notes

### Required Icons (Lucide React)
```
Star, Lock, Trophy, Sparkles, CheckCircle2, Flame
```

### Required Animations (Framer Motion)
```javascript
import { motion } from 'framer-motion';
```

### Font Loading (Next.js app/layout.tsx)
```javascript
import { Fredoka, Quicksand, Comic_Neue, Nunito } from 'next/font/google';

const fredoka = Fredoka({ ... });
const quicksand = Quicksand({ ... });
```

### Gradient Combinations
```
Primary CTA: from-grade1-primary to-pink-500
Progress: from-grade1-primary to-grade1-accent
Points badge: from-grade1-secondary to-grade1-primary
Streak badge: from-grade1-accent to-grade1-secondary
Top band: from-grade1-primary via-grade1-secondary to-grade1-accent
```

---

## Design Principles for Grade 1

1. **Simple & Clear** - No clutter, one main action per card
2. **Large & Touch-Friendly** - Big buttons, generous spacing
3. **Visually Rewarding** - Stars, badges, animations celebrate progress
4. **Playful but Not Distracting** - Subtle animations, not overwhelming
5. **Encouraging** - Positive language, colorful rewards
6. **Age-Appropriate** - Large text, simple words, fun emojis
7. **Safe to Explore** - Locked lessons clearly indicated
8. **Progress Visible** - Always show how much they've achieved

---

**End of Design Specification**

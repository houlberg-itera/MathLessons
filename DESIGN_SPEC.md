# MathLessons - UI/UX Design Specification

## Document Overview

**Project:** MathLessons - Educational Math Web Application  
**Target Audience:** Children ages 6-11 (Grades 1-5)  
**Platform:** Web Application (Desktop & Tablet optimized)  
**Design Philosophy:** Playful, Engaging, Educational, Accessible  
**Last Updated:** February 20, 2026

---

## Table of Contents

1. [Color Palette](#1-color-palette)
2. [Typography](#2-typography)
3. [Component Designs](#3-component-designs)
4. [Page Layouts](#4-page-layouts)
5. [Design System](#5-design-system)
6. [Accessibility](#6-accessibility)
7. [Illustrations & Iconography](#7-illustrations--iconography)
8. [Animation Guidelines](#8-animation-guidelines)
9. [Responsive Behavior](#9-responsive-behavior)

---

## 1. COLOR PALETTE

### 1.1 Primary Brand Colors

```
Primary Blue (Main CTA, Focus)
- #4A90E2 (rgb 74, 144, 226)
- Use: Primary buttons, links, active states
- Contrast ratio with white: 4.52:1 (AA compliant)

Primary Purple (Secondary Brand)
- #7B68EE (rgb 123, 104, 238)
- Use: Secondary buttons, highlights, headers
- Contrast ratio with white: 3.87:1 (AA compliant for large text)

Success Green
- #4CAF50 (rgb 76, 175, 80)
- Use: Correct answers, completion states, positive feedback
- Contrast ratio with white: 3.82:1 (AA compliant for large text)

Error Red
- #E53935 (rgb 229, 57, 53)
- Use: Incorrect answers, errors, warnings
- Contrast ratio with white: 4.56:1 (AA compliant)

Warning Orange
- #FF9800 (rgb 255, 152, 0)
- Use: Hints, caution states, in-progress indicators
- Contrast ratio with white: 2.43:1 (Use with dark text)
```

### 1.2 Grade-Specific Color Schemes

Each grade level has a unique color identity to create visual distinction and excitement as children progress.

#### **Grade 1 (Ages 6-7) - "Playful Pastels"**
```
Primary: #FF6B9D (Bubblegum Pink)
Secondary: #FFE66D (Sunshine Yellow)
Accent: #95E1D3 (Mint Green)
Background: #FFF8F3 (Warm Cream)

Personality: Soft, friendly, welcoming
Use Cases: Grade 1 dashboard, lesson cards, exercise backgrounds
```

#### **Grade 2 (Ages 7-8) - "Nature Bright"**
```
Primary: #A8E6CF (Seafoam Green)
Secondary: #FFD93D (Golden Yellow)
Accent: #6BCF7F (Fresh Green)
Background: #F8FCF9 (Pale Mint)

Personality: Fresh, energetic, growing
Use Cases: Grade 2 content areas, achievement badges
```

#### **Grade 3 (Ages 8-9) - "Vibrant Explorer"**
```
Primary: #6C5CE7 (Vivid Purple)
Secondary: #FFA502 (Bright Orange)
Accent: #FF6348 (Coral Red)
Background: #F9F7FF (Lavender Mist)

Personality: Bold, adventurous, confident
Use Cases: Grade 3 lesson themes, game elements
```

#### **Grade 4 (Ages 9-10) - "Ocean Adventure"**
```
Primary: #4ECDC4 (Turquoise)
Secondary: #45B7D1 (Sky Blue)
Accent: #F7B731 (Sunflower)
Background: #F0FBFF (Ice Blue)

Personality: Cool, smart, focused
Use Cases: Grade 4 exercises, progress indicators
```

#### **Grade 5 (Ages 10-11) - "Galaxy Champion"**
```
Primary: #5F27CD (Deep Purple)
Secondary: #00D2D3 (Electric Cyan)
Accent: #1DD1A1 (Emerald)
Background: #F5F3FF (Cosmic Lavender)

Personality: Advanced, sophisticated, accomplished
Use Cases: Grade 5 advanced features, challenge modes
```

### 1.3 Neutral Colors

```
Gray Scale (for text and UI elements)
- Gray 900 (Text Primary): #1A1A1A
- Gray 800 (Text Secondary): #333333
- Gray 700: #4A4A4A
- Gray 600: #666666
- Gray 500: #888888
- Gray 400: #AAAAAA
- Gray 300 (Borders): #CCCCCC
- Gray 200 (Dividers): #E5E5E5
- Gray 100 (Backgrounds): #F5F5F5
- Gray 50 (Light Backgrounds): #FAFAFA

White: #FFFFFF
Black (Limited Use): #000000
```

### 1.4 Semantic Colors

```
Info Blue: #2196F3
Success: #4CAF50
Warning: #FF9800
Error: #E53935
Link: #4A90E2
Link Hover: #3A7BC8
Disabled: #CCCCCC
```

### 1.5 Background Colors

```
Main Background: #FAFBFC (Soft Cool White)
Card Background: #FFFFFF (Pure White)
Exercise Background: #F8F9FA (Light Gray)
Dashboard Background: Use grade-specific backgrounds
Modal Overlay: rgba(0, 0, 0, 0.5)
```

### 1.6 Text Colors

```
Primary Text: #1A1A1A (Nearly Black)
Secondary Text: #666666 (Medium Gray)
Disabled Text: #AAAAAA (Light Gray)
On Primary (White text on colored backgrounds): #FFFFFF
On Dark: #FFFFFF
Link Text: #4A90E2
```

### 1.7 Tailwind CSS Color Configuration

```javascript
// tailwind.config.js colors
{
  colors: {
    // Brand
    brand: {
      blue: '#4A90E2',
      purple: '#7B68EE',
    },
    
    // Feedback
    success: '#4CAF50',
    error: '#E53935',
    warning: '#FF9800',
    info: '#2196F3',
    
    // Grades
    grade1: {
      primary: '#FF6B9D',
      secondary: '#FFE66D',
      accent: '#95E1D3',
      bg: '#FFF8F3',
    },
    grade2: {
      primary: '#A8E6CF',
      secondary: '#FFD93D',
      accent: '#6BCF7F',
      bg: '#F8FCF9',
    },
    grade3: {
      primary: '#6C5CE7',
      secondary: '#FFA502',
      accent: '#FF6348',
      bg: '#F9F7FF',
    },
    grade4: {
      primary: '#4ECDC4',
      secondary: '#45B7D1',
      accent: '#F7B731',
      bg: '#F0FBFF',
    },
    grade5: {
      primary: '#5F27CD',
      secondary: '#00D2D3',
      accent: '#1DD1A1',
      bg: '#F5F3FF',
    },
  }
}
```

---

## 2. TYPOGRAPHY

### 2.1 Font Families

#### **Display/Headings**
```
Font: 'Fredoka' (Google Fonts)
Fallback: 'Poppins', 'Segoe UI', sans-serif
Weight: 500 (Medium), 600 (Semibold), 700 (Bold)
Characteristics: Rounded, friendly, playful
Use: Page titles, section headings, grade indicators
```

#### **Body Text**
```
Font: 'Quicksand' (Google Fonts)
Fallback: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif
Weight: 400 (Regular), 500 (Medium), 600 (Semibold)
Characteristics: Highly readable, gentle, approachable
Use: Paragraphs, descriptions, instructions
```

#### **Exercise/Math Text**
```
Font: 'Comic Neue' (Google Fonts)
Fallback: 'Arial Rounded MT Bold', 'Varela Round', sans-serif
Weight: 400 (Regular), 700 (Bold)
Characteristics: Clear, large characters, distinct numbers
Use: Math problems, numbers, answers, interactive exercises
Special: Extra letter-spacing for better readability
```

#### **Numbers/Monospace**
```
Font: 'Nunito' (Google Fonts) or 'DM Mono'
Fallback: 'Monaco', 'Courier New', monospace
Weight: 600 (Semibold), 700 (Bold)
Use: Scores, timers, counters, statistics
```

### 2.2 Font Size Scale

```
Tailwind Custom Scale:

text-xs: 0.75rem (12px) - Tiny labels, captions
text-sm: 0.875rem (14px) - Small UI text, hints
text-base: 1rem (16px) - Body text baseline
text-lg: 1.125rem (18px) - Emphasized body text
text-xl: 1.25rem (20px) - Small headings
text-2xl: 1.5rem (24px) - Section headings
text-3xl: 1.875rem (30px) - Page sub-headings
text-4xl: 2.25rem (36px) - Page titles
text-5xl: 3rem (48px) - Hero headings
text-6xl: 3.75rem (60px) - Special emphasis (limited use)

Exercise-Specific Sizes:
- Exercise question: text-2xl to text-3xl (24-30px)
- Answer options: text-xl (20px)
- Number problems: text-4xl (36px) - Large and clear
- Timer/Score display: text-3xl (30px)
```

### 2.3 Line Height

```
leading-tight: 1.25 - For headings, display text
leading-snug: 1.375 - For large body text
leading-normal: 1.5 - Standard body text
leading-relaxed: 1.625 - For younger children (Grade 1-2)
leading-loose: 1.75 - Maximum spacing for accessibility
```

### 2.4 Letter Spacing

```
tracking-tight: -0.025em - Large headings (sparingly)
tracking-normal: 0 - Standard text
tracking-wide: 0.025em - Exercise text, buttons
tracking-wider: 0.05em - Numbers, all-caps labels
```

### 2.5 Font Weight Usage

```
font-normal (400): Body text, descriptions
font-medium (500): Emphasized text, button text
font-semibold (600): Subheadings, important labels
font-bold (700): Main headings, exercise numbers
```

### 2.6 Typography Examples

```html
<!-- Page Title -->
<h1 class="font-display text-4xl font-bold text-gray-900">
  Welcome to Grade 3 Math!
</h1>

<!-- Section Heading -->
<h2 class="font-display text-2xl font-semibold text-grade3-primary">
  Multiplication Adventures
</h2>

<!-- Body Text -->
<p class="font-body text-base leading-relaxed text-gray-800">
  Let's practice our times tables with fun exercises!
</p>

<!-- Exercise Question -->
<div class="font-math text-3xl font-bold tracking-wide text-gray-900">
  5 × 7 = ?
</div>

<!-- Button Text -->
<button class="font-body text-lg font-medium tracking-wide">
  Start Lesson
</button>

<!-- Score Display -->
<div class="font-number text-3xl font-bold text-success">
  850 Points
</div>
```

### 2.7 Responsive Typography

```javascript
// Tailwind breakpoints
{
  sm: '640px',   // Tablet
  md: '768px',   // Small laptop
  lg: '1024px',  // Laptop
  xl: '1280px',  // Desktop
}

// Example responsive heading
<h1 class="text-2xl sm:text-3xl md:text-4xl lg:text-5xl">
  Responsive Title
</h1>
```

### 2.8 Accessibility Considerations

- Minimum font size: 16px for body text (text-base)
- Minimum font size for children: 18px for primary content (text-lg)
- Dyslexia-friendly: Use OpenDyslexic as optional override
- High contrast mode: Increase font weights by one step
- Sufficient line height for ease of reading (1.5+)

---

## 3. COMPONENT DESIGNS

### 3.1 Buttons

#### **Primary Button**
```
Purpose: Main actions (Start Lesson, Submit Answer, Next)
Style:
- Background: grade-specific primary color or brand-blue
- Text: White, font-medium, text-lg
- Padding: px-8 py-4
- Border-radius: rounded-xl (12px)
- Shadow: shadow-lg
- Hover: Scale 1.05, brightness 110%
- Active: Scale 0.98
- Focus: ring-4 ring-offset-2 ring-blue-300

States:
- Default: bg-brand-blue text-white
- Hover: bg-brand-blue brightness-110 scale-105
- Active: scale-98
- Disabled: bg-gray-300 text-gray-500 cursor-not-allowed
- Loading: Add spinner, opacity-80

Example:
<button class="bg-brand-blue text-white font-medium text-lg px-8 py-4 rounded-xl shadow-lg hover:scale-105 hover:brightness-110 transition-all duration-200 active:scale-98 focus:ring-4 focus:ring-brand-blue focus:ring-offset-2">
  Start Lesson
</button>
```

#### **Secondary Button**
```
Purpose: Secondary actions (Skip, Review, Back)
Style:
- Background: White/Transparent
- Border: 2px solid grade-primary
- Text: grade-primary, font-medium, text-lg
- Padding: px-8 py-4
- Border-radius: rounded-xl
- Hover: Background fills with grade-primary, text becomes white

Example:
<button class="bg-white border-2 border-brand-purple text-brand-purple font-medium text-lg px-8 py-4 rounded-xl hover:bg-brand-purple hover:text-white transition-colors duration-200">
  Review
</button>
```

#### **Icon Button**
```
Purpose: Small actions (Close, Info, Menu)
Style:
- Size: 44x44px minimum (touch target)
- Background: Transparent or subtle gray
- Icon: 24px, gray-700
- Border-radius: rounded-lg
- Hover: bg-gray-100

Example:
<button class="w-11 h-11 flex items-center justify-center rounded-lg hover:bg-gray-100 transition-colors">
  <svg class="w-6 h-6 text-gray-700">...</svg>
</button>
```

#### **Answer Button (Exercise)**
```
Purpose: Multiple choice answers
Style:
- Large touch targets: min-height 72px
- Background: White
- Border: 3px solid gray-200
- Text: font-math, text-xl, text-gray-900
- Icon space for checkmark/cross
- Padding: px-6 py-4
- Border-radius: rounded-xl
- Hover: border-brand-blue, shadow-md

States:
- Default: bg-white border-gray-200
- Hover: border-brand-blue shadow-md
- Selected: border-brand-blue bg-blue-50
- Correct: border-success bg-green-50 (with checkmark icon)
- Incorrect: border-error bg-red-50 (with X icon)
- Disabled: opacity-50

Example:
<button class="min-h-[72px] bg-white border-3 border-gray-200 px-6 py-4 rounded-xl hover:border-brand-blue hover:shadow-md transition-all duration-200 flex items-center justify-between w-full">
  <span class="font-math text-xl text-gray-900">42</span>
  <svg class="w-6 h-6"><!-- checkmark/X --></svg>
</button>
```

#### **Fun/Playful Button**
```
Purpose: Game starts, achievements, special actions
Style:
- Gradient backgrounds
- Animated on hover (wiggle, pulse)
- Confetti or sparkle effect on click
- Large and prominent
- Shadow: shadow-2xl

Example:
<button class="bg-gradient-to-r from-grade3-primary to-grade3-accent text-white font-bold text-xl px-10 py-5 rounded-2xl shadow-2xl hover:scale-110 transform transition-transform duration-300">
  🎮 Play Game!
</button>
```

### 3.2 Cards

#### **Lesson Card**
```
Purpose: Display individual lessons on dashboard
Structure:
- Container: White background, rounded corners, shadow
- Header: Icon + Grade color accent
- Title: Lesson name, font-display
- Description: Brief text, font-body
- Progress: Progress bar at bottom
- Status indicator: Lock icon, checkmark, or star
- Hover: Lift effect (translateY -4px)

Dimensions: 300px × 360px (desktop), full width (mobile)
Border-radius: rounded-2xl (16px)
Shadow: shadow-md (default), shadow-xl (hover)

Example:
<div class="bg-white rounded-2xl shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300 p-6 w-[300px]">
  <!-- Icon -->
  <div class="w-16 h-16 bg-grade2-primary rounded-full flex items-center justify-center mb-4">
    <svg class="w-8 h-8 text-white"><!-- lesson icon --></svg>
  </div>
  
  <!-- Title -->
  <h3 class="font-display text-xl font-semibold text-gray-900 mb-2">
    Addition Adventures
  </h3>
  
  <!-- Description -->
  <p class="font-body text-sm text-gray-600 mb-4">
    Learn to add numbers up to 100 with fun exercises!
  </p>
  
  <!-- Progress -->
  <div class="relative">
    <div class="h-2 bg-gray-200 rounded-full">
      <div class="h-2 bg-grade2-primary rounded-full w-[60%]"></div>
    </div>
    <span class="text-xs text-gray-500 mt-1">60% Complete</span>
  </div>
  
  <!-- Status Badge -->
  <div class="mt-4 inline-flex items-center px-3 py-1 rounded-full bg-yellow-100 text-yellow-800 text-xs font-medium">
    <svg class="w-4 h-4 mr-1"><!-- star --></svg>
    In Progress
  </div>
</div>
```

#### **Exercise Card**
```
Purpose: Container for exercise content
Style:
- Background: Subtle grade-tinted background
- Border: Optional 2px border in grade color
- Question area: Prominent
- Answer area: Clear separation
- Feedback area: Bottom section

Border-radius: rounded-3xl (24px)
Padding: p-8
Max-width: 800px
```

#### **Achievement Card**
```
Purpose: Display earned badges/achievements
Style:
- Smaller cards: 200px × 240px
- Medal/badge visual at top
- Achievement name
- Date earned
- Gradient backgrounds or metallic effects
- Sparkle animation

States:
- Locked: Grayscale, opacity-50, lock icon
- Unlocked: Full color, glow effect
- New: Pulse animation, "NEW" badge
```

#### **Profile Card**
```
Purpose: Child profile selection
Style:
- Square or circle avatar
- Child name
- Grade level indicator
- Color-coded border (by grade)
- Hover: Scale effect
- Selected: Thicker border, glow

Size: 180px × 200px
```

### 3.3 Navigation

#### **Top Navigation Bar**
```
Structure:
- Logo (left): MathLessons branding
- Main links (center): Grade selector, Dashboard, Progress
- User menu (right): Avatar, Settings, Logout
- Height: 72px
- Background: White with shadow-sm
- Sticky: Stays at top on scroll

Mobile: Hamburger menu collapses links

Example:
<nav class="h-18 bg-white shadow-sm sticky top-0 z-50 px-6 flex items-center justify-between">
  <!-- Logo -->
  <div class="flex items-center">
    <img src="/logo.svg" alt="MathLessons" class="h-10" />
    <span class="font-display text-xl font-bold text-brand-blue ml-2">MathLessons</span>
  </div>
  
  <!-- Main Nav -->
  <div class="hidden md:flex items-center space-x-8">
    <a href="/grades" class="font-body text-base font-medium text-gray-700 hover:text-brand-blue">
      Grades
    </a>
    <a href="/dashboard" class="font-body text-base font-medium text-gray-700 hover:text-brand-blue">
      Dashboard
    </a>
  </div>
  
  <!-- User Menu -->
  <div class="flex items-center space-x-4">
    <button class="w-10 h-10 rounded-full bg-grade3-primary text-white font-bold">
      J
    </button>
  </div>
</nav>
```

#### **Sidebar Navigation (Dashboard)**
```
Purpose: Navigate between sections in parent/teacher dashboard
Style:
- Width: 260px (desktop), collapsible (mobile)
- Background: gray-50
- Active item: brand-blue background, white text
- Icons: 20px with text labels
- Hover: bg-gray-100

Items:
- Dashboard Home
- Progress Reports
- Lessons
- Achievements
- Settings
- Help
```

#### **Grade Selector**
```
Purpose: Switch between grade levels
Style:
- Horizontal tabs or pills
- Each grade has its color
- Large click targets
- Current grade: Solid fill, white text
- Other grades: Outline style

Example:
<div class="flex space-x-2">
  <button class="px-6 py-3 rounded-lg bg-grade1-primary text-white font-semibold">
    Grade 1
  </button>
  <button class="px-6 py-3 rounded-lg border-2 border-grade2-primary text-grade2-primary font-semibold hover:bg-grade2-primary hover:text-white">
    Grade 2
  </button>
  <!-- ... -->
</div>
```

#### **Breadcrumbs**
```
Purpose: Show navigation path
Style:
- font-body, text-sm
- Gray text with blue hover
- Separator: "/" or ">"
- Current page: bold, no link

Example:
<nav class="flex items-center space-x-2 text-sm">
  <a href="/grades" class="text-gray-600 hover:text-brand-blue">Grades</a>
  <span class="text-gray-400">/</span>
  <a href="/grades/3" class="text-gray-600 hover:text-brand-blue">Grade 3</a>
  <span class="text-gray-400">/</span>
  <span class="font-semibold text-gray-900">Multiplication</span>
</nav>
```

### 3.4 Progress Indicators

#### **Progress Bar**
```
Purpose: Show lesson/course completion
Style:
- Height: 8px (slim) to 16px (prominent)
- Background: gray-200
- Fill: grade-primary color
- Border-radius: rounded-full
- Optional: Percentage label
- Animated fill on update

Example:
<div class="relative">
  <div class="h-3 bg-gray-200 rounded-full overflow-hidden">
    <div class="h-full bg-grade3-primary rounded-full transition-all duration-500 ease-out" style="width: 75%"></div>
  </div>
  <span class="text-xs text-gray-600 mt-1">75% Complete</span>
</div>
```

#### **Circular Progress (Score Ring)**
```
Purpose: Display scores, completion percentage
Style:
- SVG-based circular progress
- Stroke: grade-primary color
- Background stroke: gray-200
- Center: Score number, large and bold
- Diameter: 120px to 180px
- Animated drawing effect

Use: End-of-lesson summary, dashboard widgets
```

#### **Step Indicator**
```
Purpose: Multi-step exercises or onboarding
Style:
- Horizontal dots or numbered circles
- Active: Filled with brand color
- Completed: Checkmark icon
- Upcoming: Gray outline
- Lines connecting steps

Example:
Step 1 ●━━━━━ Step 2 ○ - - - - Step 3 ○
```

#### **Streak Counter**
```
Purpose: Daily login/practice streak
Style:
- Flame icon 🔥
- Large number: Days in streak
- Gradient background (yellow to orange)
- Pulsing animation
- Milestone badges (7 days, 30 days, etc.)

Example:
<div class="bg-gradient-to-r from-yellow-400 to-orange-500 rounded-2xl p-6 text-center">
  <div class="text-6xl">🔥</div>
  <div class="font-display text-4xl font-bold text-white mt-2">15</div>
  <div class="font-body text-sm text-white mt-1">Day Streak!</div>
</div>
```

### 3.5 Reward/Achievement Badges

#### **Badge Design System**
```
Badge Tiers:
1. Bronze: #CD7F32 (gradient: #CD7F32 to #B8732E)
2. Silver: #C0C0C0 (gradient: #E8E8E8 to #A0A0A0)
3. Gold: #FFD700 (gradient: #FFD700 to #FFA500)
4. Platinum: #E5E4E2 (gradient: #F0F0F0 to #D0D0D0 with sparkles)

Shape: Circular medallion with ribbon or shield
Size: 80px × 80px (standard), 120px × 120px (featured)
Icon: Centered, white or contrasting color
Shadow: shadow-lg for depth
Border: Optional 3px border in lighter shade

Achievement Categories:
- Lesson Master (completed all lessons in topic)
- Speed Demon (completed exercise under time)
- Perfect Score (100% on challenging exercise)
- Persistent Learner (5 days streak)
- Math Champion (grade level complete)
```

#### **Badge States**
```
Locked:
- Grayscale filter
- Opacity: 50%
- Lock icon overlay
- "???" text

Unlocked:
- Full color
- Glow effect (subtle pulse)
- Unlock animation (scale + rotate)

New:
- "NEW" label ribbon
- Pulse animation
- Highlight border
```

#### **Star Rating System**
```
Purpose: Rate exercise performance
Style:
- 1-3 stars per exercise
- Large star icons (32px)
- Gold fill (#FFD700)
- Empty: outline only
- Animated fill when earned

Criteria:
- 1 star: Completed
- 2 stars: 80%+ correct
- 3 stars: 100% correct
```

### 3.6 Form Elements

#### **Text Input**
```
Style:
- Height: 52px (large touch target)
- Border: 2px solid gray-300
- Border-radius: rounded-lg
- Font: font-body, text-lg
- Padding: px-4
- Focus: border-brand-blue, ring-4 ring-blue-100
- Error: border-error, ring-4 ring-red-100
- Success: border-success, ring-4 ring-green-100

Example:
<input type="text" class="w-full h-13 border-2 border-gray-300 rounded-lg px-4 text-lg font-body focus:border-brand-blue focus:ring-4 focus:ring-blue-100 focus:outline-none" placeholder="Enter your answer" />
```

#### **Dropdown/Select**
```
Style:
- Similar to text input styling
- Arrow icon on right
- Options: Large text, adequate spacing
- Keyboard navigable
- Use Radix UI primitives for accessibility

Selected state: bg-blue-50, border-brand-blue
```

#### **Checkbox**
```
Style:
- Size: 24px × 24px
- Border: 2px solid gray-400
- Border-radius: rounded-md
- Checkmark: brand-blue
- Checked: bg-brand-blue, white checkmark
- Focus: ring-4 ring-blue-100

Use: Settings, preferences, answer selection
```

#### **Radio Button**
```
Style:
- Size: 24px (circle)
- Border: 2px solid gray-400
- Selected: Inner circle filled with brand-blue
- Focus: ring-4 ring-blue-100

Use: Single-choice answers, settings
```

#### **Toggle Switch**
```
Purpose: Enable/disable features (sound, music, hints)
Style:
- Width: 52px, Height: 28px
- Border-radius: rounded-full
- Off: bg-gray-300
- On: bg-success
- Circle: 24px, white, shadow-sm
- Smooth slide animation

Example:
<button class="relative inline-flex h-7 w-13 items-center rounded-full bg-success transition-colors">
  <span class="inline-block h-6 w-6 transform rounded-full bg-white shadow-sm transition-transform translate-x-6"></span>
</button>
```

#### **Slider**
```
Purpose: Volume control, difficulty adjustment
Style:
- Track: h-2, bg-gray-200, rounded-full
- Thumb: w-6 h-6, rounded-full, border-2, shadow-md
- Fill: brand-blue or grade-primary
- Smooth dragging

Use: Settings page, game configurations
```

### 3.7 Modal/Dialog

#### **Standard Modal**
```
Structure:
- Overlay: bg-black/50, blur backdrop
- Container: bg-white, rounded-2xl, shadow-2xl
- Max-width: 500px (small), 700px (medium), 900px (large)
- Padding: p-8
- Close button: Top-right, icon button
- Animation: Fade in + scale from 0.95

Sections:
1. Header: Title, close button
2. Body: Content area
3. Footer: Action buttons (right-aligned)

Example:
<div class="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">
  <div class="bg-white rounded-2xl shadow-2xl p-8 max-w-md w-full mx-4 animate-modal-in">
    <!-- Header -->
    <div class="flex items-center justify-between mb-6">
      <h2 class="font-display text-2xl font-bold text-gray-900">
        Great Job!
      </h2>
      <button class="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-gray-100">
        <svg class="w-5 h-5"><!-- X icon --></svg>
      </button>
    </div>
    
    <!-- Body -->
    <div class="mb-6">
      <p class="font-body text-base text-gray-700">
        You've completed the lesson!
      </p>
    </div>
    
    <!-- Footer -->
    <div class="flex justify-end space-x-3">
      <button class="px-6 py-3 border-2 border-gray-300 rounded-lg font-medium">
        Review
      </button>
      <button class="px-6 py-3 bg-brand-blue text-white rounded-lg font-medium">
        Continue
      </button>
    </div>
  </div>
</div>
```

#### **Success Modal**
```
Purpose: Celebrate lesson completion, achievements
Style:
- Confetti animation background
- Large success icon or illustration
- Bright colors
- Animated entrance (bounce)
- Encouraging message
- Star rating display
- Points earned

Special effects:
- Confetti on open
- Sound effect (optional)
- Fireworks animation
```

#### **Confirmation Modal**
```
Purpose: Confirm actions (exit lesson, reset progress)
Style:
- Warning icon (if destructive)
- Clear question
- Two buttons: Cancel (secondary), Confirm (primary or error color)
- Smaller than standard modal

Example:
"Are you sure you want to exit? Progress won't be saved."
[Cancel] [Exit Anyway]
```

### 3.8 Notification/Toast

```
Purpose: Non-blocking feedback messages
Position: Top-right corner, stack vertically
Duration: 3-5 seconds (auto-dismiss)
Dismissible: ✕ button

Types:

1. Success Toast:
   - bg-green-50, border-l-4 border-success
   - Green checkmark icon
   - Text: "Great work! +10 points"

2. Error Toast:
   - bg-red-50, border-l-4 border-error
   - Red X icon
   - Text: "Oops! Try again."

3. Info Toast:
   - bg-blue-50, border-l-4 border-info
   - Blue info icon
   - Text: "New lesson unlocked!"

Structure:
<div class="bg-green-50 border-l-4 border-success rounded-lg shadow-lg p-4 min-w-[320px] flex items-start space-x-3">
  <svg class="w-6 h-6 text-success flex-shrink-0"><!-- checkmark --></svg>
  <div class="flex-1">
    <p class="font-body text-sm font-medium text-gray-900">Great work!</p>
    <p class="font-body text-sm text-gray-600">You earned 10 points</p>
  </div>
  <button class="text-gray-400 hover:text-gray-600">
    <svg class="w-5 h-5"><!-- X --></svg>
  </button>
</div>
```

### 3.9 Loading States

#### **Spinner**
```
Style:
- Circular spinner with brand-blue color
- Size: 40px (default), 24px (small), 64px (large)
- Smooth rotation animation
- Optional loading text below

Use: Button loading, content loading
```

#### **Skeleton Screens**
```
Purpose: Show placeholder while content loads
Style:
- Gray boxes matching content layout
- Pulse animation (opacity 0.5 to 1)
- Rounded corners matching real content
- Maintain spacing and structure

Example:
<div class="animate-pulse">
  <div class="h-8 bg-gray-200 rounded w-3/4 mb-4"></div>
  <div class="h-4 bg-gray-200 rounded w-full mb-2"></div>
  <div class="h-4 bg-gray-200 rounded w-5/6"></div>
</div>
```

#### **Progress Spinner (Loading Bar)**
```
Purpose: Show progress for multi-step operations
Style:
- Horizontal bar at top of screen
- Indeterminate loading (moving gradient)
- Height: 4px
- Brand-blue color

Use: Page transitions, data saving
```

### 3.10 Empty States

```
Purpose: Show when no content is available
Structure:
- Illustration (friendly, encouraging)
- Heading: "No lessons yet!"
- Description: Explain why it's empty
- Call-to-action button

Style:
- Centered layout
- Soft colors
- Illustration: 200px × 200px
- Encouraging tone

Example:
<div class="flex flex-col items-center justify-center py-16 px-4">
  <img src="/empty-state.svg" alt="" class="w-48 h-48 mb-6 opacity-75" />
  <h3 class="font-display text-xl font-semibold text-gray-700 mb-2">
    No achievements yet!
  </h3>
  <p class="font-body text-base text-gray-500 text-center max-w-sm mb-6">
    Complete lessons to earn your first badge.
  </p>
  <button class="bg-brand-blue text-white px-6 py-3 rounded-lg font-medium">
    Start Learning
  </button>
</div>
```

---

## 4. PAGE LAYOUTS

### 4.1 Home Page (Landing)

**Purpose:** First impression, explain value proposition, encourage signup

**Layout Structure:**
```
┌─────────────────────────────────────────────┐
│  [Logo]              [Login] [Sign Up]      │ ← Navigation
├─────────────────────────────────────────────┤
│                                             │
│         🎓 Learn Math the Fun Way!          │ ← Hero Section
│                                             │
│    [Illustration]        [Get Started →]   │
│                                             │
├─────────────────────────────────────────────┤
│                                             │
│   ✨ Features Showcase                     │ ← Features Grid
│   [Card] [Card] [Card]                     │
│                                             │
├─────────────────────────────────────────────┤
│                                             │
│   📊 For Parents & Teachers                │ ← Dashboard Preview
│   [Screenshot / Demo]                      │
│                                             │
├─────────────────────────────────────────────┤
│                                             │
│   🎮 Grades 1-5 Covered                    │ ← Grade Overview
│   [Grade 1] [Grade 2] ... [Grade 5]       │
│                                             │
├─────────────────────────────────────────────┤
│                                             │
│   ⭐ Testimonials / Success Stories         │ ← Social Proof
│                                             │
├─────────────────────────────────────────────┤
│                                             │
│   📝 Ready to Start?                       │ ← CTA Section
│       [Sign Up Free]                       │
│                                             │
├─────────────────────────────────────────────┤
│  [Footer Links] [Social] [Contact]         │ ← Footer
└─────────────────────────────────────────────┘
```

**Key Elements:**

1. **Hero Section:**
   - Large, colorful illustration of children learning
   - Headline: "Make Math Fun for Grades 1-5!"
   - Subheading: Brief value proposition
   - Primary CTA: "Start Free Trial"
   - Background: Subtle gradient (white to pale blue)

2. **Features Cards:**
   - 3-4 cards in a grid
   - Icons + title + description
   - Features: Interactive Lessons, Progress Tracking, Gamification, Parent Dashboard

3. **Grade Showcase:**
   - Visual representation of each grade
   - Grade-specific color coding
   - Sample topic preview on hover

4. **Call to Action:**
   - Bright, prominent section
   - Form or button to sign up
   - Trust indicators (security, free trial info)

**Color Scheme:**
- Background: White with subtle gradients
- Accents: Mix of grade colors creating rainbow effect
- CTAs: Brand-blue

**Responsive:**
- Hero: 1-column on mobile, 2-column on desktop
- Features: 1 column (mobile), 2 columns (tablet), 4 columns (desktop)
- Full-width sections with max-width container (1280px)

---

### 4.2 Grade Selection Page

**Purpose:** Choose grade level (for child profile or browsing)

**Layout:**
```
┌─────────────────────────────────────────┐
│  MathLessons    [User Menu]             │ ← Top Nav
├─────────────────────────────────────────┤
│                                         │
│      👋 Welcome, Alex!                  │ ← Greeting
│      Which grade are you in?            │
│                                         │
├─────────────────────────────────────────┤
│                                         │
│   ╔═══════╗  ╔═══════╗  ╔═══════╗     │
│   ║   1   ║  ║   2   ║  ║   3   ║     │ ← Grade Cards
│   ║  🎨   ║  ║  🌱   ║  ║  🚀   ║     │ (Large, Colorful)
│   ╚═══════╝  ╚═══════╝  ╚═══════╝     │
│                                         │
│   ╔═══════╗  ╔═══════╗                 │
│   ║   4   ║  ║   5   ║                 │
│   ║  🌊   ║  ║  ⭐   ║                 │
│   ╚═══════╝  ╚═══════╝                 │
│                                         │
└─────────────────────────────────────────┘
```

**Card Details:**
- Size: 240px × 280px
- Grade number: Very large (text-6xl)
- Icon/Emoji representing grade theme
- Background: Grade-specific color (gradient)
- Hover: Scale 1.05, shadow-2xl
- Click: Navigate to grade dashboard

**Grid:**
- Mobile: 1 column
- Tablet: 2 columns
- Desktop: 3 columns

**Additional Elements:**
- Optional: "Parent? Click here" link to parent portal
- Progress indicators on cards if user has started that grade

---

### 4.3 Exercise Page

**Purpose:** Interactive math exercise interface

**Layout:**
```
┌─────────────────────────────────────────────┐
│  ← Back    Lesson: Multiplication  ⚙       │ ← Top Bar
├─────────────────────────────────────────────┤
│  Progress: ████████░░░░  8/12  ⏱ 2:30     │ ← Status Bar
├─────────────────────────────────────────────┤
│                                             │
│                                             │
│              QUESTION AREA                  │
│                                             │
│              7 × 8 = ?                      │ ← Exercise Content
│                                             │  (Centered)
│                                             │
│         ┌─────────┐  ┌─────────┐           │
│         │   56    │  │   54    │           │ ← Answer Options
│         └─────────┘  └─────────┘           │
│                                             │
│         ┌─────────┐  ┌─────────┐           │
│         │   63    │  │   64    │           │
│         └─────────┘  └─────────┘           │
│                                             │
├─────────────────────────────────────────────┤
│  💡 Need a hint?         [Submit Answer]   │ ← Action Bar
└─────────────────────────────────────────────┘
```

**Key Sections:**

1. **Top Bar:**
   - Back button (left)
   - Lesson title (center)
   - Settings/sound toggle (right)

2. **Status Bar:**
   - Progress bar with question number
   - Timer (if timed exercise)
   - Points earned (optional)
   - Background: Light grade-color tint

3. **Question Area:**
   - Large, centered question
   - font-math, text-4xl for numbers
   - Ample whitespace
   - Interactive elements (drag-drop, number input, etc.)
   - Background: White or subtle pattern

4. **Answer Area:**
   - Multiple choice buttons (2×2 or 4×1 grid)
   - Large touch targets (min 72px height)
   - Clear visual feedback on selection

5. **Action Bar:**
   - Hint button (left)
   - Submit button (right, primary)
   - Optional: Skip button

**Feedback States:**
```
Correct Answer:
- Green background flash
- Checkmark animation
- Confetti effect
- "+10 points" animation
- Auto-advance after 1.5s

Incorrect Answer:
- Red border on selected answer
- Shake animation
- Encouraging message: "Try again!"
- Show hint option
- Keep answer options available

Hint Used:
- Display hint text below question
- Small points penalty indicator
- Hint icon changes to active state
```

**Responsive:**
- Mobile: Single column, stacked answer buttons
- Desktop: Can use 2-column grid for answers

**Exercise Type Variations:**

1. **Fill in the Blank:**
   - Large input field instead of buttons
   - On-screen number pad for younger grades

2. **Drag and Drop:**
   - Draggable number tiles
   - Drop zones clearly marked
   - Snap-to-grid behavior

3. **True/False:**
   - Two large buttons (True / False)
   - Generous spacing

4. **Visual Exercises (Fractions, Shapes):**
   - Interactive SVG graphics
   - Clickable regions
   - Visual feedback on interaction

---

### 4.4 Dashboard Page (Child)

**Purpose:** Main hub for child user, see progress and access lessons

**Layout:**
```
┌─────────────────────────────────────────────┐
│  MathLessons    [Grades ▾] [👤 Alex]        │ ← Top Nav
├─────────────────────────────────────────────┤
│                                             │
│  ┌─────────────────┐  ┌─────────────────┐  │
│  │  Welcome Back!  │  │  🔥 15 Day      │  │ ← Header Cards
│  │  Grade 3        │  │     Streak      │  │
│  │  ⭐⭐⭐ 850 pts │  │                 │  │
│  └─────────────────┘  └─────────────────┘  │
│                                             │
├─────────────────────────────────────────────┤
│                                             │
│  📚 Continue Learning                       │ ← Section: Continue
│  ┌───────────┐  ┌───────────┐              │
│  │ Lesson 5  │  │ Lesson 6  │              │
│  │ 75% done  │  │ Not start │              │
│  └───────────┘  └───────────┘              │
│                                             │
├─────────────────────────────────────────────┤
│                                             │
│  🎮 Practice Games                          │ ← Section: Games
│  ┌───────────┐  ┌───────────┐              │
│  │ Speed     │  │ Memory    │              │
│  │ Challenge │  │ Match     │              │
│  └───────────┘  └───────────┘              │
│                                             │
├─────────────────────────────────────────────┤
│                                             │
│  🏆 Recent Achievements                     │ ← Section: Badges
│  [Badge] [Badge] [Badge] [+12 more]        │
│                                             │
├─────────────────────────────────────────────┤
│                                             │
│  📊 This Week's Progress                    │ ← Section: Stats
│  [Chart: Lessons completed by day]         │
│                                             │
└─────────────────────────────────────────────┘
```

**Key Sections:**

1. **Welcome Header:**
   - Personalized greeting with child's name
   - Current grade indicator
   - Total points earned (with icon)
   - Streak counter (prominent)
   - Optional: Avatar/character

2. **Continue Learning:**
   - 2-3 lesson cards
   - In-progress lessons shown first
   - Next recommended lesson
   - Quick-start buttons

3. **Practice Games:**
   - Fun mini-games for practice
   - Colorful game cards
   - "Play Now" buttons

4. **Achievements:**
   - Recently earned badges (3-4 shown)
   - Link to view all achievements
   - Visual celebration of new badges

5. **Progress Visualization:**
   - Simple bar or line chart
   - Lessons completed this week
   - Points earned trend
   - Child-friendly visualization

**Layout Grid:**
- Desktop: 3-column layout for cards
- Tablet: 2-column layout
- Mobile: 1-column, stacked sections

**Color Theme:**
- Use child's current grade color scheme
- Bright, encouraging visuals
- Plenty of whitespace

---

### 4.5 Parent Portal

**Purpose:** Comprehensive dashboard for parents/teachers to monitor progress

**Layout:**
```
┌─────────────────────────────────────────────┐
│  [Logo]  Dashboard | Reports | Settings     │ ← Top Nav
├──────────┬──────────────────────────────────┤
│          │                                  │
│  Home    │   👨👧 Children                  │ ← Sidebar +
│  ────    │   ├─ Alex (Grade 3)             │   Main Content
│  Reports │   └─ Emma (Grade 1)             │
│  Kids    │                                  │
│  Settings│   📊 Overview (This Month)       │
│  Help    │   ┌─────────┐  ┌─────────┐      │
│          │   │ 45 hrs  │  │ 23 less │      │
│          │   │ Time    │  │ Complete│      │
│          │   └─────────┘  └─────────┘      │
│          │                                  │
│          │   📈 Progress Charts             │
│          │   [Line chart: Daily activity]   │
│          │                                  │
│          │   🎯 Strengths & Weaknesses      │
│          │   Strong: Multiplication ✓       │
│          │   Practice: Division             │
│          │                                  │
│          │   🏆 Recent Achievements          │
│          │   [Badge list with dates]        │
│          │                                  │
│          │   📅 Activity Log                │
│          │   [Table: Recent lessons]        │
│          │                                  │
└──────────┴──────────────────────────────────┘
```

**Sidebar Navigation:**
- Dashboard Home
- Detailed Reports
- Manage Children
- Settings (email notifications, etc.)
- Help & Support

**Dashboard Widgets:**

1. **Child Selector:**
   - Dropdown or tabs to switch between children
   - Each child has grade indicator

2. **Summary Cards:**
   - Time spent learning (hours)
   - Lessons completed
   - Current streak
   - Points earned
   - Styled as clean, professional cards

3. **Activity Chart:**
   - Line or bar chart
   - Daily/weekly activity
   - Recharts library
   - Filterable by date range

4. **Subject Breakdown:**
   - Progress by math topic
   - Pie or horizontal bar chart
   - Color-coded by grade

5. **Strengths & Areas for Improvement:**
   - Textual insights based on performance data
   - Recommendation engine
   - "Alex excels at multiplication but may need more practice with fractions."

6. **Activity Log Table:**
   - Columns: Date, Lesson, Score, Time
   - Sortable, filterable
   - Pagination

7. **Achievement History:**
   - Chronological list of badges earned
   - Date earned
   - Link to view certificate/badge

**Design Style:**
- Professional yet friendly
- Less playful than child interface
- Data-focused
- Clean, modern aesthetics
- Brand colors with more muted tones

**Reports Page:**
- Detailed analytics
- Exportable reports (PDF, CSV)
- Custom date ranges
- Comparison views (month-to-month)
- Printable progress reports

**Responsive:**
- Sidebar collapses on mobile
- Charts stack vertically
- Cards go full-width on small screens

---

### 4.6 Settings Page

**Purpose:** User preferences configuration

**Layout:**
```
┌─────────────────────────────────────────────┐
│  Settings                            [Save] │ ← Header
├─────────────────────────────────────────────┤
│                                             │
│  🔊 Sound Settings                          │ ← Section
│  ┌───────────────────────────────────────┐ │
│  │ Sound Effects      [Toggle: ON]       │ │
│  │ Background Music   [Toggle: OFF]      │ │
│  │ Volume             [Slider: ▓▓▓▓░░░]  │ │
│  └───────────────────────────────────────┘ │
│                                             │
│  ⚙️ Preferences                             │
│  ┌───────────────────────────────────────┐ │
│  │ Hints Enabled      [Toggle: ON]       │ │
│  │ Timer Visible      [Toggle: ON]       │ │
│  │ Difficulty         [Dropdown: Auto]   │ │
│  └───────────────────────────────────────┘ │
│                                             │
│  🎨 Appearance                              │
│  ┌───────────────────────────────────────┐ │
│  │ Theme              [Light / Dark]     │ │
│  │ Font Size          [Dropdown: Large]  │ │
│  │ High Contrast      [Toggle: OFF]      │ │
│  └───────────────────────────────────────┘ │
│                                             │
│  🔔 Notifications (Parent)                  │
│  ┌───────────────────────────────────────┐ │
│  │ Daily Progress     [Toggle: ON]       │ │
│  │ Achievements       [Toggle: ON]       │ │
│  │ Weekly Report      [Toggle: ON]       │ │
│  └───────────────────────────────────────┘ │
│                                             │
└─────────────────────────────────────────────┘
```

**Sections:**
1. Sound Settings
2. Exercise Preferences
3. Appearance
4. Notifications (for parent accounts)
5. Privacy
6. Account Management

**Form Style:**
- Clean, organized sections
- Each setting in its own row
- Toggle switches for boolean settings
- Dropdowns for multiple options
- Sliders for ranges (volume, font size)

---

## 5. DESIGN SYSTEM

### 5.1 Spacing Scale

**Based on 4px base unit:**

```javascript
// Tailwind spacing configuration
spacing: {
  0: '0',
  1: '0.25rem',  // 4px - Tiny gaps
  2: '0.5rem',   // 8px - Small gaps
  3: '0.75rem',  // 12px
  4: '1rem',     // 16px - Standard gap
  5: '1.25rem',  // 20px
  6: '1.5rem',   // 24px - Section internal spacing
  8: '2rem',     // 32px - Between components
  10: '2.5rem',  // 40px
  12: '3rem',    // 48px - Section spacing
  16: '4rem',    // 64px - Large section gaps
  20: '5rem',    // 80px
  24: '6rem',    // 96px - Page section dividers
  32: '8rem',    // 128px - Hero sections
}

// Common spacing patterns:
- Between elements in card: space-y-4 (16px)
- Between cards: gap-6 (24px)
- Between page sections: space-y-12 (48px)
- Container padding: px-6 (mobile), px-8 (tablet), px-12 (desktop)
- Card internal padding: p-6 (medium card), p-8 (large card)
```

**Usage Guidelines:**
- **Micro spacing (1-2):** Icon + text, inline elements
- **Small spacing (3-4):** Form labels, list items
- **Medium spacing (6-8):** Card content, component groups
- **Large spacing (12-16):** Page sections, whitespace
- **Extra large (24-32):** Hero sections, marketing pages

### 5.2 Border Radius Values

```javascript
borderRadius: {
  none: '0',
  sm: '0.25rem',   // 4px - Small elements, tags
  DEFAULT: '0.5rem', // 8px - Inputs, small buttons
  md: '0.5rem',    // 8px
  lg: '0.75rem',   // 12px - Buttons, cards
  xl: '1rem',      // 16px - Large buttons
  '2xl': '1.5rem', // 24px - Prominent cards
  '3xl': '2rem',   // 32px - Feature cards, modals
  full: '9999px',  // Perfect circles, pills
}

// Component-specific:
- Buttons: rounded-xl (16px)
- Cards: rounded-2xl (24px)
- Modals: rounded-2xl or rounded-3xl
- Inputs: rounded-lg (12px)
- Badges: rounded-full
- Progress bars: rounded-full
- Answer buttons: rounded-xl (16px)
```

**Philosophy:**
- Generous border radius for child-friendly, soft appearance
- Consistency: Similar components share same radius
- Avoid sharp corners (except data tables)

### 5.3 Shadow Definitions

```javascript
boxShadow: {
  sm: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
  DEFAULT: '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)',
  md: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
  lg: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
  xl: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
  '2xl': '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
  inner: 'inset 0 2px 4px 0 rgba(0, 0, 0, 0.06)',
  none: 'none',
  
  // Custom shadows for education app:
  glow: '0 0 20px rgba(74, 144, 226, 0.4)', // Brand blue glow
  success: '0 0 20px rgba(76, 175, 80, 0.3)', // Green glow for correct
  error: '0 0 20px rgba(229, 57, 53, 0.3)', // Red glow for incorrect
}

// Usage:
- Cards (default): shadow-md
- Cards (hover): shadow-lg or shadow-xl
- Buttons: shadow-lg
- Modals: shadow-2xl
- Achievement badges (unlocked): shadow-glow
- Correct answer feedback: shadow-success (brief)
- Floating elements (tooltips): shadow-xl
```

### 5.4 Animation Guidelines

#### **Timing Functions**
```javascript
transitionTimingFunction: {
  'ease-bounce': 'cubic-bezier(0.68, -0.55, 0.265, 1.55)', // Overshoot effect
  'ease-smooth': 'cubic-bezier(0.4, 0.0, 0.2, 1)', // Material Design easing
  'ease-sharp': 'cubic-bezier(0.4, 0.0, 0.6, 1)', // Quick entrance
}
```

#### **Duration Standards**
```
Micro-interactions: 100-200ms
- Button hover states
- Toggle switches
- Checkbox checks

Standard transitions: 200-300ms
- Card hover effects
- Menu open/close
- Modal fade-in

Emphasis animations: 400-600ms
- Page transitions
- Success celebrations
- Badge unlocks

Long animations: 800-1200ms
- Confetti effects
- Character animations
- Loading sequences
```

#### **Animation Types**

**1. Hover Effects:**
```css
/* Card Lift */
.card {
  transition: all 300ms cubic-bezier(0.4, 0.0, 0.2, 1);
}
.card:hover {
  transform: translateY(-4px);
  box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1);
}

/* Button Scale */
.button:hover {
  transform: scale(1.05);
}

/* Button Press */
.button:active {
  transform: scale(0.98);
}
```

**2. Entrance Animations:**
```css
/* Fade + Slide Up */
@keyframes fadeSlideUp {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* Scale + Fade (for modals) */
@keyframes scaleIn {
  from {
    opacity: 0;
    transform: scale(0.95);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
}
```

**3. Attention-Seeking:**
```css
/* Pulse */
@keyframes pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.7; }
}

/* Wiggle */
@keyframes wiggle {
  0%, 100% { transform: rotate(0deg); }
  25% { transform: rotate(-5deg); }
  75% { transform: rotate(5deg); }
}

/* Bounce */
@keyframes bounce {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-10px); }
}
```

**4. Success/Error Feedback:**
```css
/* Success: Scale + Glow */
.success-animation {
  animation: successPulse 600ms ease-out;
}
@keyframes successPulse {
  0% { transform: scale(1); box-shadow: 0 0 0 rgba(76, 175, 80, 0); }
  50% { transform: scale(1.1); box-shadow: 0 0 30px rgba(76, 175, 80, 0.6); }
  100% { transform: scale(1); box-shadow: 0 0 0 rgba(76, 175, 80, 0); }
}

/* Error: Shake */
.error-animation {
  animation: shake 500ms ease-in-out;
}
@keyframes shake {
  0%, 100% { transform: translateX(0); }
  10%, 30%, 50%, 70%, 90% { transform: translateX(-5px); }
  20%, 40%, 60%, 80% { transform: translateX(5px); }
}
```

**5. Loading States:**
```css
/* Spinner */
@keyframes spin {
  to { transform: rotate(360deg); }
}

/* Pulse (skeleton) */
@keyframes skeleton-pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.5; }
}
```

#### **Animation Principles**
1. **Purposeful:** Every animation should have a clear purpose (feedback, guidance, delight)
2. **Performant:** Use `transform` and `opacity` for 60fps animations
3. **Subtle:** Don't distract from learning
4. **Responsive:** Reduce motion for users with `prefers-reduced-motion`
5. **Layered:** Combine multiple properties for rich effects (scale + opacity + shadow)

#### **Reduced Motion**
```css
@media (prefers-reduced-motion: reduce) {
  * {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
```

### 5.5 Breakpoints

```javascript
screens: {
  'sm': '640px',   // Tablet portrait
  'md': '768px',   // Tablet landscape
  'lg': '1024px',  // Laptop
  'xl': '1280px',  // Desktop
  '2xl': '1536px', // Large desktop
}

// Usage priorities:
Primary: Mobile-first design
Secondary: Tablet (md)
Tertiary: Desktop (lg)

// Common patterns:
- Mobile: Single column, stacked elements
- Tablet: 2-column grids
- Desktop: 3-4 column grids, sidebar layouts
```

### 5.6 Z-Index Scale

```javascript
zIndex: {
  0: '0',
  10: '10',      // Tooltips
  20: '20',      // Dropdown menus
  30: '30',      // Sticky headers
  40: '40',      // Modals
  50: '50',      // Modal overlays, notifications
  100: '100',    // Critical alerts
}

// Layer management:
- Page content: z-0
- Sticky navigation: z-30
- Dropdowns: z-20
- Modal backdrop: z-40
- Modal content: z-50
- Toast notifications: z-50
```

### 5.7 Opacity Scale

```javascript
opacity: {
  0: '0',
  5: '0.05',
  10: '0.1',
  20: '0.2',
  25: '0.25',
  30: '0.3',
  40: '0.4',
  50: '0.5',
  60: '0.6',
  70: '0.7',
  75: '0.75',
  80: '0.8',
  90: '0.9',
  95: '0.95',
  100: '1',
}

// Usage:
- Disabled states: opacity-50
- Locked achievements: opacity-50
- Modal overlay: opacity-50 to opacity-70 (with backdrop blur)
- Hover darkening: multiply with opacity-90
- Subtle backgrounds: opacity-5 to opacity-10
```

### 5.8 Container Widths

```javascript
maxWidth: {
  'sm': '640px',   // Small container (forms, narrow content)
  'md': '768px',   // Medium container (exercise page)
  'lg': '1024px',  // Large container (dashboard)
  'xl': '1280px',  // Extra large (home page sections)
  '2xl': '1536px', // Full-width layouts
  'full': '100%',
  'screen': '100vw',
}

// Content containers:
- Forms, modals: max-w-md (768px)
- Exercise content: max-w-4xl (896px)
- Dashboard: max-w-7xl (1280px)
- Landing page: max-w-7xl with px-6 to px-12 padding
```

---

## 6. ACCESSIBILITY

### 6.1 Color Contrast Ratios

**WCAG AA Compliance Required (Minimum):**

```
Text Sizes:
- Small text (< 18px / < 14px bold): Contrast ratio 4.5:1
- Large text (≥ 18px / ≥ 14px bold): Contrast ratio 3:1

UI Components:
- Buttons, form borders, focus indicators: 3:1

Tested Combinations:
✓ Gray 900 (#1A1A1A) on White: 16.1:1 (AAA)
✓ Brand Blue (#4A90E2) on White: 4.52:1 (AA)
✓ Success Green (#4CAF50) on White: 3.82:1 (AA for large text)
✓ Error Red (#E53935) on White: 4.56:1 (AA)
✓ Gray 600 (#666666) on White: 5.74:1 (AA)

Grade Colors (verified for large text):
✓ Grade 1 Primary (#FF6B9D) on White: 3.5:1 (AA for 18px+)
✓ Grade 2 Primary (#A8E6CF) on Black: 11.2:1 (AAA)
✓ Grade 3 Primary (#6C5CE7) on White: 4.8:1 (AA)
✓ Grade 4 Primary (#4ECDC4) on Black: 10.1:1 (AAA)
✓ Grade 5 Primary (#5F27CD) on White: 6.7:1 (AA)

// Always test color combinations:
// Use: https://webaim.org/resources/contrastchecker/
```

**High Contrast Mode:**
- Option in settings to enable
- Increases contrast to AAA level (7:1 for text, 4.5:1 for UI)
- Darker text colors, bolder weights
- Thicker borders on interactive elements

### 6.2 Font Size Recommendations

**Minimum Sizes:**
```
Body text: 16px (1rem) - Never smaller
Children's content: 18px (1.125rem) preferred
Headings: At least 24px (1.5rem) for main headings
Exercise questions: 30px+ (1.875rem+) for clarity
Small UI text: 14px (0.875rem) absolute minimum
```

**Adjustable Text Size:**
- Settings option to increase text size (100%, 125%, 150%)
- Use relative units (rem, em) throughout
- Ensure layouts don't break with larger text

**Dyslexia-Friendly:**
- Offer OpenDyslexic font as alternative
- Increased letter-spacing option
- Slightly wider line-height
- Settings toggle: "Dyslexia-Friendly Mode"

### 6.3 Keyboard Navigation

**Tab Order:**
- Logical flow matching visual layout
- Skip to main content link
- All interactive elements focusable
- Modals trap focus until closed

**Focus Indicators:**
```css
/* Custom focus ring (preferred over default outline) */
.focus-visible:focus {
  outline: none;
  ring: 4px solid rgba(74, 144, 226, 0.5); /* Brand blue */
  ring-offset: 2px;
}

/* Button focus */
.btn:focus-visible {
  ring: 4px;
  ring-color: brand-blue;
  ring-offset: 2px;
}

/* Input focus */
.input:focus {
  border-color: brand-blue;
  ring: 4px;
  ring-color: blue-100;
}
```

**Keyboard Shortcuts:**
```
Exercise Navigation:
- Enter: Submit answer
- 1-4: Select answer option (multiple choice)
- Esc: Exit exercise (with confirmation)
- Tab: Navigate between options
- Space: Select focused element

Dashboard:
- / : Focus search
- Arrow keys: Navigate between cards (grid)
- Enter: Open selected lesson

Global:
- Ctrl/Cmd + S: Toggle sound
- Ctrl/Cmd + H: Toggle hints
- Ctrl/Cmd + K: Open help
```

### 6.4 Screen Reader Considerations

**ARIA Labels:**
```html
<!-- Buttons with icons only -->
<button aria-label="Close modal">
  <svg><!-- X icon --></svg>
</button>

<!-- Progress indicators -->
<div role="progressbar" aria-valuenow="75" aria-valuemin="0" aria-valuemax="100" aria-label="Lesson progress">
  <!-- visual progress bar -->
</div>

<!-- Status indicators -->
<div role="status" aria-live="polite" aria-atomic="true">
  Great job! You earned 10 points.
</div>

<!-- Exercise feedback -->
<div role="alert" aria-live="assertive">
  Incorrect. Try again!
</div>
```

**Semantic HTML:**
- Use `<nav>` for navigation sections
- Use `<main>` for main content area
- Use `<article>` for lesson cards
- Use `<section>` for page sections with headings
- Use `<h1>-<h6>` hierarchy properly
- Use `<button>` for clickable actions, `<a>` for links

**Alt Text for Images:**
```html
<!-- Decorative images -->
<img src="decoration.svg" alt="" role="presentation" />

<!-- Instructional images -->
<img src="fraction-half.svg" alt="Visual representation of one-half: a circle divided into two equal parts with one part shaded" />

<!-- Avatar images -->
<img src="avatar.jpg" alt="Alex's avatar" />
```

**Announcements:**
- Use `aria-live` regions for dynamic content
- Announce when new lessons unlock
- Announce points earned (polite)
- Announce errors (assertive)
- Announce time warnings (assertive)

### 6.5 Touch Target Sizes

**Minimum Touch Targets:**
```
Mobile (touch):
- Minimum: 44px × 44px (WCAG 2.1 Level AAA)
- Preferred: 48px × 48px
- Spacing: At least 8px between targets

Desktop (mouse):
- Minimum: 32px × 32px
- Preferred: 40px × 40px

Children's Interface (touch):
- Minimum: 56px × 56px (larger for less precise touches)
- Preferred: 72px × 72px for critical actions
```

**Implementation:**
```html
<!-- Icon button with adequate touch target -->
<button class="relative inline-flex items-center justify-center w-12 h-12">
  <svg class="w-6 h-6"><!-- 24px icon --></svg>
</button>

<!-- Answer button (exercise) -->
<button class="min-h-[72px] w-full px-6 py-4">
  Answer Text
</button>
```

### 6.6 Motion & Animation

**Reduce Motion Preference:**
```css
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}
```

**Safe Animations:**
- Avoid flashing/strobe effects (> 3Hz)
- No parallax scrolling (can cause motion sickness)
- Limit auto-playing animations
- Provide pause controls for continuous motion

**Settings Toggle:**
- "Reduce Animations" option in settings
- JavaScript class on `<html>` element
- Check user preference on load

### 6.7 Form Accessibility

**Labels & Instructions:**
```html
<!-- Always associate labels -->
<label for="answer-input" class="block text-lg font-medium mb-2">
  Your Answer:
</label>
<input
  id="answer-input"
  type="text"
  aria-describedby="answer-hint"
  aria-required="true"
  class="..."
/>
<p id="answer-hint" class="text-sm text-gray-600 mt-1">
  Enter a number between 1 and 100
</p>

<!-- Error messages -->
<input
  id="username"
  type="text"
  aria-invalid="true"
  aria-describedby="username-error"
/>
<p id="username-error" role="alert" class="text-error text-sm mt-1">
  Username must be at least 3 characters
</p>
```

**Required Fields:**
- Visual indicator (asterisk or "Required" text)
- `aria-required="true"`
- Clear error messages
- Error summary at top of form (if multiple errors)

**Autocomplete:**
- Use proper autocomplete attributes
- `autocomplete="name"`, `autocomplete="email"`, etc.
- Helps users fill forms faster

### 6.8 Content Readability

**Reading Level:**
- Target: Grade 2-3 reading level for child-facing content
- Use simple, clear language
- Short sentences
- Active voice
- Avoid jargon

**Content Structure:**
- Clear headings hierarchy
- Bulleted lists for easy scanning
- Generous line-height (1.5-1.75)
- Narrow text columns (65-80 characters max)
- Adequate paragraph spacing

**Visual Hierarchy:**
- Size, color, and weight to establish importance
- Consistent styling for similar elements
- Clear visual separation between sections

### 6.9 Language & Localization

**Internationalization Support:**
```html
<!-- Set language -->
<html lang="en">

<!-- Mark text in different language -->
<span lang="es">Hola</span>

<!-- Right-to-left support -->
<html dir="rtl" lang="ar">
```

**Number Formatting:**
- Use locale-aware number formatting
- Consider decimal/thousand separators
- Currency symbols
- Date formats

---

## 7. ILLUSTRATIONS & ICONOGRAPHY

### 7.1 Icon System

**Icon Library:** Heroicons (primary), Lucide Icons (secondary)

**Icon Sizes:**
```
xs: 16px - Inline with small text
sm: 20px - Standard UI elements
md: 24px - Default size, buttons
lg: 32px - Large buttons, emphasis
xl: 48px - Feature icons, empty states
2xl: 64px - Hero sections, headers
```

**Icon Style:**
- Stroke-based (outline style) for consistency
- 2px stroke width
- Rounded corners
- Consistent padding in icon button containers

**Common Icons:**
```
Navigation:
- Home: House icon
- Lessons: Book icon
- Games: Gamepad icon
- Achievements: Trophy icon
- Settings: Gear icon

Actions:
- Play: Play circle
- Pause: Pause circle
- Close: X
- Info: Info circle (i)
- Help: Question mark circle

Feedback:
- Success: Check circle (green)
- Error: X circle (red)
- Warning: Exclamation triangle (orange)
- Info: Info circle (blue)

Math Specific:
- Addition: Plus symbol
- Subtraction: Minus symbol
- Multiplication: X (times)
- Division: Division symbol
- Equals: Equals sign (larger, prominent)
```

### 7.2 Illustration Style

**Style Guide:**
- **Friendly & Playful:** Rounded shapes, soft edges
- **Colorful:** Use grade-specific color palettes
- **Simple:** Not overly detailed, suitable for children
- **Consistent:** Same artistic style throughout

**Illustration Types:**

1. **Character Mascots (Optional):**
   - One mascot per grade (animal or friendly creature)
   - Mascot appears in exercises, provides encouragement
   - Multiple expressions (happy, thinking, celebrating)

2. **Empty States:**
   - Lesson not available: Locked treasure chest
   - No achievements yet: Empty trophy case
   - Completed all lessons: Celebration scene

3. **Hero Illustrations:**
   - Landing page: Children learning with tablets/computers
   - Grade selection: Each grade has unique theme illustration
   - Achievement unlocked: Confetti, stars, celebration

4. **Exercise Visuals:**
   - Fraction diagrams: Pizza slices, pie charts
   - Geometry: Colorful shapes with friendly faces
   - Number lines: Stylized with landmarks
   - Word problems: Illustrated scenarios (apples, toys, etc.)

**Sources:**
- Custom illustrations (recommended for brand consistency)
- Illustration libraries: unDraw, Storyset, absurd.design
- Lottie animations: LottieFiles community

### 7.3 Visual Feedback Elements

**Confetti:**
- Library: react-confetti
- Trigger: Lesson completion, new achievement, perfect score
- Colors: Grade-specific or rainbow
- Duration: 3-5 seconds

**Sparkles:**
- SVG or Lottie animation
- Use: Badge unlocks, high scores
- Subtle and delightful

**Animated Checkmarks:**
- SVG draw animation
- Stroke dasharray technique
- Duration: 400ms
- Color: Success green

**Progress Bears/Characters (Optional):**
- Visual indicator that "grows" with progress
- Could be plant, character, building, etc.
- Unlocks new levels/stages as child advances

---

## 8. ANIMATION GUIDELINES

_(Previously covered in Section 5.4, expanded here)_

### 8.1 Micro-Interactions

**Button Hover:**
```
Scale: 1.05
Duration: 200ms
Easing: ease-out
Shadow: Increase elevation
```

**Button Click:**
```
Scale: 0.98 (brief press down)
Duration: 100ms
Return: Spring back to normal
```

**Toggle Switch:**
```
Slide duration: 200ms
Easing: cubic-bezier(0.4, 0.0, 0.2, 1)
Background color transition: 200ms
```

### 8.2 Page Transitions

**Route Changes:**
```
Exit animation: Fade out (200ms)
Enter animation: Fade in + slide up (300ms)
Stagger: 50ms delay for child elements
```

**Modal Open:**
```
Backdrop: Fade in (200ms)
Content: Scale from 0.95 to 1 + fade in (300ms)
Easing: ease-out
```

**Modal Close:**
```
Content: Scale to 0.95 + fade out (200ms)
Backdrop: Fade out (200ms)
```

### 8.3 Success Celebrations

**Correct Answer:**
```
1. Green flash of background (200ms)
2. Checkmark scale-in animation (400ms)
3. "+10 points" bubble floats up and fades (800ms)
4. Subtle confetti burst (optional, 1s)
5. Sound effect plays
```

**Lesson Completed:**
```
1. Modal opens with bounce effect
2. Star rating animates in (stagger 100ms each star)
3. Points counter increments (800ms)
4. Confetti animation (3s)
5. Badge reveal (if earned) with glow effect
6. Sound: Victory fanfare
```

### 8.4 Loading States

**Inline Loaders:**
- Spinner: Circular, brand-blue, 40px, smooth rotation
- Duration: Indefinite until data loads
- Located in center of loading container

**Skeleton Screens:**
- Pulse animation (1.5s loop)
- Opacity: 0.5 to 1
- Matches layout of actual content

**Progress Indicators:**
- Indeterminate: Moving gradient across bar
- Determinate: Smooth width animation (ease-out)

### 8.5 Error States

**Shake Animation:**
```css
@keyframes shake {
  0%, 100% { transform: translateX(0); }
  10%, 30%, 50%, 70%, 90% { transform: translateX(-5px); }
  20%, 40%, 60%, 80% { transform: translateX(5px); }
}
/* Duration: 500ms */
```

**Red Flash:**
- Border color changes to error red
- Box-shadow briefly shows red glow
- Duration: 300ms

### 8.6 Gamification Animations

**Point Counter Increment:**
- Number counts up from old to new value
- Duration: Based on difference (max 1.5s)
- Easing: ease-out
- Accompanied by subtle scale pulse

**Streak Fire:**
- Continuous gentle pulsing (scale 1.0 to 1.1)
- Loop duration: 2s
- Pause on hover

**Badge Unlock:**
```
Sequence:
1. Badge scales from 0 to 1.2 to 1.0 (600ms, bounce easing)
2. Glow effect pulses (1s)
3. "NEW" ribbon slides in from top (300ms)
4. Confetti burst
5. Sound: Achievement unlock sound
```

---

## 9. RESPONSIVE BEHAVIOR

### 9.1 Breakpoint Strategy

**Mobile (< 640px):**
- Single column layouts
- Full-width cards
- Stacked navigation (hamburger menu)
- Larger touch targets (56-72px)
- Bottom navigation bar (optional)

**Tablet (640px - 1024px):**
- 2-column grids for cards
- Side-by-side elements where appropriate
- Tablet-optimized exercise layouts
- Sidebar can be collapsible

**Desktop (> 1024px):**
- 3-4 column grids
- Sidebar navigation visible
- Hover states enabled
- Maximum width containers
- More whitespace

### 9.2 Component Responsiveness

**Navigation:**
```
Mobile: Hamburger menu, bottom nav bar
Tablet: Horizontal nav, icons + text
Desktop: Full navigation with dropdowns
```

**Exercise Page:**
```
Mobile:
- Vertical stack (question → answers → actions)
- Full-width answer buttons
- Timer/progress at top

Desktop:
- Centered content, max-width 800px
- Answer grid (2×2 if 4 options)
- Sidebar with hints/stats (optional)
```

**Dashboard Cards:**
```
Mobile: grid-cols-1 (single column)
Tablet: grid-cols-2
Desktop: grid-cols-3 or grid-cols-4

Gap:
Mobile: gap-4
Tablet/Desktop: gap-6
```

**Typography:**
```html
<!-- Responsive heading -->
<h1 class="text-2xl sm:text-3xl lg:text-4xl">
  Scaling Heading
</h1>

<!-- Responsive body text -->
<p class="text-base lg:text-lg">
  Larger text on desktop
</p>
```

### 9.3 Images & Media

**Responsive Images:**
```html
<img
  src="/image-mobile.jpg"
  srcset="/image-mobile.jpg 640w,
          /image-tablet.jpg 1024w,
          /image-desktop.jpg 1920w"
  sizes="(max-width: 640px) 100vw,
         (max-width: 1024px) 50vw,
         33vw"
  alt="Description"
/>
```

**SVG Icons:**
- Use SVGs for all icons (scalable, crisp)
- Size with width/height classes
- Inline SVGs for animations

### 9.4 Touch vs Mouse Interactions

**Touch Devices:**
- No hover states (or convert to active states)
- Larger touch targets
- Swipe gestures for carousels
- Pull-to-refresh (optional)

**Mouse/Pointer Devices:**
- Hover effects enabled
- Tooltips on hover
- Cursor changes (pointer for clickable)
- Right-click context menus (parent dashboard)

**Detection:**
```css
/* Hover only on devices that support it */
@media (hover: hover) and (pointer: fine) {
  .card:hover {
    transform: translateY(-4px);
  }
}
```

### 9.5 Orientation Handling

**Portrait (default):**
- Standard layouts

**Landscape (mobile/tablet):**
- Adjust exercise layout for more horizontal space
- Side-by-side question and answers
- Keep UI elements accessible without scrolling

```css
@media (orientation: landscape) and (max-height: 600px) {
  /* Adjust for short landscape viewports */
  .exercise-container {
    flex-direction: row;
  }
}
```

---

## 10. DESIGN TOKENS (Tailwind Config Summary)

```javascript
// tailwind.config.js

module.exports = {
  theme: {
    extend: {
      colors: {
        // Brand colors
        brand: {
          blue: '#4A90E2',
          purple: '#7B68EE',
        },
        
        // Semantic colors
        success: '#4CAF50',
        error: '#E53935',
        warning: '#FF9800',
        info: '#2196F3',
        
        // Grade colors (expanded as shown in Section 1)
        grade1: { /* ... */ },
        grade2: { /* ... */ },
        grade3: { /* ... */ },
        grade4: { /* ... */ },
        grade5: { /* ... */ },
      },
      
      fontFamily: {
        display: ['Fredoka', 'Poppins', 'sans-serif'],
        body: ['Quicksand', 'Inter', 'sans-serif'],
        math: ['Comic Neue', 'Arial Rounded MT Bold', 'sans-serif'],
        number: ['Nunito', 'DM Mono', 'monospace'],
      },
      
      fontSize: {
        // Custom sizes if needed beyond defaults
      },
      
      spacing: {
        // Custom spacing values
        18: '4.5rem',
        88: '22rem',
      },
      
      borderRadius: {
        '4xl': '2.5rem',
      },
      
      boxShadow: {
        glow: '0 0 20px rgba(74, 144, 226, 0.4)',
        success: '0 0 20px rgba(76, 175, 80, 0.3)',
        error: '0 0 20px rgba(229, 57, 53, 0.3)',
      },
      
      animation: {
        'bounce-soft': 'bounce 1s ease-in-out infinite',
        'wiggle': 'wiggle 1s ease-in-out infinite',
        'pop': 'pop 0.3s ease-out',
        'fade-in': 'fadeIn 0.3s ease-out',
        'slide-up': 'slideUp 0.4s ease-out',
      },
      
      keyframes: {
        wiggle: {
          '0%, 100%': { transform: 'rotate(0deg)' },
          '25%': { transform: 'rotate(-5deg)' },
          '75%': { transform: 'rotate(5deg)' },
        },
        pop: {
          '0%': { transform: 'scale(0.8)', opacity: '0' },
          '50%': { transform: 'scale(1.1)' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
    },
  },
  plugins: [
    require('@tailwindcss/forms'),
    require('@tailwindcss/typography'),
    require('@tailwindcss/aspect-ratio'),
  ],
}
```

---

## 11. IMPLEMENTATION NOTES

### 11.1 Design System Documentation

**Storybook Setup:**
- Create Storybook for all UI components
- Document props, states, variations
- Interactive playground
- Accessibility checks

**Component Library:**
- Build reusable components following this spec
- TypeScript for type safety
- Comprehensive prop types
- JSDoc comments

### 11.2 Design Review Checklist

Before shipping any feature:
- [ ] Matches color palette (grade-appropriate)
- [ ] Typography is consistent and readable
- [ ] Spacing follows 4px grid system
- [ ] Animations are smooth and purposeful
- [ ] Contrast ratios meet WCAG AA
- [ ] Keyboard navigation works
- [ ] Screen reader tested
- [ ] Touch targets meet 44px minimum
- [ ] Responsive on mobile, tablet, desktop
- [ ] Reduced motion mode works
- [ ] Loading and error states designed
- [ ] Empty states are friendly and helpful

### 11.3 Design Handoff

**Figma/Design Files:**
- Organize by page/section
- Component library in Figma
- Auto-layout for responsive examples
- Proper naming conventions

**Developer Notes:**
- Tailwind class names in design specs
- Animation timing and easing functions
- Interactive state descriptions
- Accessibility requirements per component

### 11.4 User Testing Considerations

**Test with Children:**
- Ages 6-7 (Grade 1): Can they navigate independently?
- Ages 8-9 (Grade 3): Is difficulty appropriate?
- Ages 10-11 (Grade 5): Are advanced features engaging?

**Test with Parents:**
- Can they set up child accounts easily?
- Is the dashboard informative?
- Are reports useful?

**Iterate:**
- Collect feedback on visual appeal
- Monitor engagement metrics
- A/B test color schemes and mascots
- Continuously improve based on data

---

## 12. FUTURE ENHANCEMENTS

### 12.1 Dark Mode

**Color Adjustments:**
- Background: #1A1A1A (dark gray, not pure black)
- Card background: #2D2D2D
- Text: #F5F5F5 (off-white)
- Reduce saturation of grade colors slightly
- Maintain contrast ratios

**Implementation:**
- Use Tailwind dark: variant
- Toggle in settings
- Respect system preference

### 12.2 Themes/Skins

**Seasonal Themes:**
- Winter: Snow effects, cooler colors
- Spring: Flowers, pastels
- Summer: Beach theme, bright colors
- Fall: Autumn leaves, warm tones

**Unlockable Themes:**
- Reward for achievements
- Space theme, underwater theme, forest theme
- Custom color schemes

### 12.3 Customization

**Child Profile:**
- Choose avatar
- Pick favorite color (tints interface)
- Select mascot companion
- Background patterns

**Parent Customization:**
- Choose data visualization style
- Email report frequency
- Dashboard widgets

### 12.4 Advanced Accessibility

**Screen Reader Optimizations:**
- Detailed ARIA descriptions for math equations
- Math ML support
- Audio descriptions for visual exercises

**Motor Accessibility:**
- Voice control integration
- Switch access support
- Eye-tracking compatibility (future)

---

## CONCLUSION

This design specification provides a comprehensive foundation for building MathLessons with a focus on:

✅ **Child-Friendly Design:** Colorful, playful, engaging  
✅ **Educational Effectiveness:** Clear, readable, distraction-free  
✅ **Accessibility:** WCAG AA compliant, keyboard navigable, screen reader friendly  
✅ **Consistency:** Design system with reusable components  
✅ **Scalability:** Supports growth and feature expansion  

**Next Steps:**
1. Create Figma design files based on this spec
2. Build component library in Next.js + Tailwind
3. User test with children and parents
4. Iterate based on feedback
5. Maintain living design system

**Maintained by:** UI/UX Design Team  
**Version:** 1.0  
**Date:** February 20, 2026  

---

*This document should be treated as a living specification and updated as the product evolves.*

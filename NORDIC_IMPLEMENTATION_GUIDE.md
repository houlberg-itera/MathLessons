# Nordic Design - Quick Implementation Guide

**Quick Start Guide for Developers**  
**Grade 1 Dashboard - Nordic Design with Danish Language**

---

## 🎨 Step 1: Update Tailwind Config

Add this to your `tailwind.config.ts`:

```typescript
import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Existing grade colors...
        
        // NEW: Nordic Grade 1 Colors
        grade1Nordic: {
          blue: '#8FB9D9',      // Soft Nordic sky/water
          sand: '#E8DCC4',      // Warm sand/wood
          green: '#A8C5A6',     // Forest green
          coral: '#E6A89C',     // Soft coral
          snow: '#F9F8F6',      // Snow white background
          charcoal: '#4A4A4A',  // Text primary
          mist: '#D8D8D8',      // Borders
          stone: '#989898',     // Secondary text
          ice: '#D4E8F0',       // Subtle accents
          birch: '#FDFCFB',     // Card backgrounds
        },
      },
      fontFamily: {
        display: ['Inter', 'var(--font-geist-sans)', 'system-ui', 'sans-serif'],
        body: ['Inter', 'var(--font-geist-sans)', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};

export default config;
```

---

## 📝 Step 2: Danish Text Translations

### Quick Copy-Paste Dictionary

```typescript
// translations/da-grade1.ts
export const danishGrade1 = {
  // Welcome Header
  welcome: 'Velkommen',
  goodMorning: 'God morgen',
  goodAfternoon: 'God eftermiddag',
  goodEvening: 'God aften',
  readyToLearn: 'Klar til at lære matematik i dag?',
  
  // Stats
  points: 'Point',
  streak: 'Dagens stribe',
  currentStreak: 'Nuværende stribe',
  yourProgress: 'Din fremgang',
  
  // Quick Stats
  lessonsCompleted: 'Fuldførte lektioner',
  totalPoints: 'Samlede point',
  badges: 'Præmier',
  
  // Lesson Cards
  lessons: 'Lektioner',
  progress: 'Fremgang',
  stars: 'Stjerner',
  starsEarned: 'Stjerner optjent',
  startLesson: 'Start lektion',
  continue: 'Fortsæt',
  repeat: 'Gentag',
  locked: 'Låst',
  completed: 'Fuldført',
  
  // Lesson Topics
  counting: 'Tælling',
  addition: 'Addition',
  subtraction: 'Subtraktion',
  shapes: 'Former',
  numbers: 'Tal',
  patterns: 'Mønstre',
  
  // Feedback
  tryAgain: 'Prøv igen',
  wellDone: 'Godt klaret',
  excellent: 'Fremragende',
  keepGoing: 'Fortsæt',
  youreDoingGreat: 'Du klarer det godt',
};
```

---

## 🔧 Step 3: Component Updates

### WelcomeHeader.tsx - Nordic Version

**Key Changes:**
- ❌ Remove: `animate-bounce`, gradients, time-based dynamic greetings
- ✅ Add: Danish text, Nordic colors, minimal animation
- ✅ Change: Layout to vertical center-aligned

```tsx
'use client';

import { Star, Flame } from 'lucide-react';
import { motion } from 'framer-motion';

interface WelcomeHeaderProps {
  name: string;
  points: number;
  streak: number;
}

export default function WelcomeHeader({ name, points, streak }: WelcomeHeaderProps) {
  return (
    <header className="mb-12 md:mb-16">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="flex flex-col gap-10"
      >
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
        <div className="flex gap-6 md:gap-8 justify-center md:justify-start flex-wrap">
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
      </motion.div>
    </header>
  );
}
```

---

### QuickStats.tsx - Nordic Version

**Key Changes:**
- ❌ Remove: Gradients, hover scale effects, shadows
- ✅ Add: Danish text, Nordic colors, simple borders
- ✅ Change: Icons with reduced stroke width

```tsx
'use client';

import { CheckCircle2, Star, Trophy } from 'lucide-react';
import { motion } from 'framer-motion';

interface QuickStatsProps {
  lessonsCompleted: number;
  totalPoints: number;
  badgesEarned: number;
}

export default function QuickStats({ lessonsCompleted, totalPoints, badgesEarned }: QuickStatsProps) {
  const stats = [
    {
      icon: CheckCircle2,
      value: lessonsCompleted,
      label: 'Fuldførte lektioner',
      color: 'green',
      bgClass: 'bg-grade1Nordic-green/20',
      iconClass: 'text-grade1Nordic-green',
    },
    {
      icon: Star,
      value: totalPoints,
      label: 'Samlede point',
      color: 'blue',
      bgClass: 'bg-grade1Nordic-blue/20',
      iconClass: 'text-grade1Nordic-blue',
    },
    {
      icon: Trophy,
      value: badgesEarned,
      label: 'Præmier',
      color: 'coral',
      bgClass: 'bg-grade1Nordic-coral/20',
      iconClass: 'text-grade1Nordic-coral',
    },
  ];

  return (
    <section className="mb-12 md:mb-16">
      <h2 className="text-2xl md:text-3xl font-medium text-grade1Nordic-charcoal mb-8 text-center md:text-left">
        Din fremgang
      </h2>
      
      <div className="grid grid-cols-3 gap-4 md:gap-8">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6 }}
              className="bg-grade1Nordic-birch rounded-2xl p-6 md:p-8 border border-grade1Nordic-mist text-center"
            >
              {/* Icon */}
              <div className={`w-12 h-12 md:w-16 md:h-16 mx-auto mb-4 rounded-full ${stat.bgClass} flex items-center justify-center`}>
                <Icon className={`w-6 h-6 md:w-8 md:h-8 ${stat.iconClass}`} strokeWidth={1.5} />
              </div>
              
              {/* Value */}
              <p className="text-3xl md:text-4xl font-medium text-grade1Nordic-charcoal mb-2">
                {stat.value}
              </p>
              
              {/* Label */}
              <p className="text-sm md:text-base text-grade1Nordic-stone">
                {stat.label}
              </p>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
```

---

### LessonCard.tsx - Nordic Version

**Key Changes:**
- ❌ Remove: Hover scale, shadows, gradients on buttons
- ✅ Add: Danish text, minimal borders, simple transitions
- ✅ Change: Clean progress bars, subtle color band

```tsx
'use client';

import { Star, Lock, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import type { Lesson } from '@/types';

interface LessonCardProps {
  lesson: Lesson;
  progress: number;
  starsEarned: number;
  isLocked: boolean;
  gradeLevel: number;
}

export default function LessonCard({ 
  lesson, 
  progress, 
  starsEarned, 
  isLocked, 
  gradeLevel 
}: LessonCardProps) {
  const topicEmojis: Record<string, string> = {
    'Tælling': '🔢',
    'Addition': '➕',
    'Subtraktion': '➖',
    'Former': '🔷',
    'Tal': '🎯',
    'Mønstre': '🎨',
  };

  const emoji = topicEmojis[lesson.topic] || '📚';

  const cardContent = (
    <div className="group h-full">
      <div className={`bg-grade1Nordic-birch rounded-2xl overflow-hidden border border-grade1Nordic-mist ${!isLocked ? 'hover:border-grade1Nordic-blue' : ''} transition-all duration-300 ${!isLocked ? 'cursor-pointer' : 'cursor-not-allowed opacity-75'} h-full flex flex-col`}>
        
        {/* Subtle Color Band */}
        <div className="h-2 bg-gradient-to-r from-grade1Nordic-blue via-grade1Nordic-green to-grade1Nordic-coral opacity-60" />
        
        {/* Card Content */}
        <div className="p-8 flex flex-col flex-grow">
          
          {/* Icon/Emoji */}
          <div className="mb-6 flex items-start justify-between">
            <div className="w-16 h-16 rounded-xl bg-grade1Nordic-sand/40 flex items-center justify-center text-4xl">
              {emoji}
            </div>
            
            {isLocked && (
              <div className="w-10 h-10 rounded-full bg-grade1Nordic-mist/50 flex items-center justify-center">
                <Lock className="w-5 h-5 text-grade1Nordic-stone" strokeWidth={1.5} />
              </div>
            )}
          </div>
          
          {/* Title */}
          <h3 className={`text-xl md:text-2xl font-normal text-grade1Nordic-charcoal mb-3 ${!isLocked ? 'group-hover:text-grade1Nordic-blue' : ''} transition-colors`}>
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
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${progress}%` }}
                    transition={{ duration: 0.7, ease: "easeOut" }}
                    className="h-full bg-grade1Nordic-blue rounded-full"
                  />
                </div>
              </div>
              
              {/* Stars */}
              <div className="flex items-center gap-2 mb-6">
                {[1, 2, 3].map((star) => (
                  <Star
                    key={star}
                    className={`w-6 h-6 ${
                      star <= starsEarned 
                        ? 'text-grade1Nordic-sand fill-grade1Nordic-sand' 
                        : 'text-grade1Nordic-mist'
                    }`}
                    strokeWidth={1.5}
                  />
                ))}
                <span className="text-sm text-grade1Nordic-stone ml-2">
                  {starsEarned}/3 stjerner
                </span>
              </div>
              
              {/* Button */}
              <button className="w-full px-6 py-3 bg-grade1Nordic-blue text-white rounded-xl text-base font-normal hover:bg-grade1Nordic-blue/90 transition-colors flex items-center justify-center gap-2">
                {progress === 0 ? 'Start lektion' : progress === 100 ? 'Gentag' : 'Fortsæt'}
                <ArrowRight className="w-5 h-5" strokeWidth={1.5} />
              </button>
            </>
          )}
          
          {isLocked && (
            <div className="mt-auto">
              <div className="w-full px-6 py-3 bg-grade1Nordic-mist/50 text-grade1Nordic-stone rounded-xl text-base font-normal text-center flex items-center justify-center gap-2">
                <Lock className="w-5 h-5" strokeWidth={1.5} />
                Låst
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );

  if (isLocked) {
    return <div>{cardContent}</div>;
  }

  return (
    <Link href={`/grade/${gradeLevel}/lesson/${lesson.id}`}>
      {cardContent}
    </Link>
  );
}
```

---

### LessonGrid.tsx - Minimal Update

```tsx
'use client';

import LessonCard from './LessonCard';
import type { Lesson } from '@/types';

interface LessonGridProps {
  lessons: Lesson[];
  gradeLevel: number;
  userProgress?: Map<string, number>;
  userStars?: Map<string, number>;
}

export default function LessonGrid({ 
  lessons, 
  gradeLevel, 
  userProgress = new Map(), 
  userStars = new Map() 
}: LessonGridProps) {
  return (
    <section className="mb-12">
      <h2 className="text-2xl md:text-3xl font-medium text-grade1Nordic-charcoal mb-8 text-center md:text-left">
        Lektioner
      </h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-10">
        {lessons.map((lesson, index) => (
          <LessonCard
            key={lesson.id}
            lesson={lesson}
            progress={userProgress.get(lesson.id) || 0}
            starsEarned={userStars.get(lesson.id) || 0}
            isLocked={index > 0 && (userProgress.get(lessons[index - 1].id) || 0) < 100}
            gradeLevel={gradeLevel}
          />
        ))}
      </div>
    </section>
  );
}
```

---

## 🎯 Step 4: Page Layout Update

### src/app/grade/[grade]/page.tsx

```tsx
import WelcomeHeader from '@/components/dashboard/WelcomeHeader';
import QuickStats from '@/components/dashboard/QuickStats';
import LessonGrid from '@/components/dashboard/LessonGrid';
import { getLessonsByGrade } from '@/data/lessons';

export default async function GradePage({ params }: { params: { grade: string } }) {
  const gradeLevel = parseInt(params.grade);
  const lessons = getLessonsByGrade(gradeLevel);

  // Mock data - replace with actual user data
  const userData = {
    name: 'Emma',
    points: 245,
    streak: 7,
    lessonsCompleted: 12,
    badgesEarned: 3,
  };

  return (
    <main className="min-h-screen bg-grade1Nordic-snow px-8 md:px-12 py-12 md:py-16">
      <div className="max-w-6xl mx-auto">
        <WelcomeHeader
          name={userData.name}
          points={userData.points}
          streak={userData.streak}
        />

        <QuickStats
          lessonsCompleted={userData.lessonsCompleted}
          totalPoints={userData.points}
          badgesEarned={userData.badgesEarned}
        />

        <LessonGrid
          lessons={lessons}
          gradeLevel={gradeLevel}
        />
      </div>
    </main>
  );
}
```

---

## ✅ Step 5: Checklist

### Pre-Implementation
- [ ] Review complete design spec (`GRADE1_NORDIC_DESIGN.md`)
- [ ] Backup current components
- [ ] Update Tailwind config
- [ ] Test color contrast ratios

### Component Updates
- [ ] Update `WelcomeHeader.tsx` 
- [ ] Update `QuickStats.tsx`
- [ ] Update `LessonCard.tsx`
- [ ] Update `LessonGrid.tsx`
- [ ] Update page layout

### Content Updates
- [ ] Translate lesson data to Danish
- [ ] Update achievement badges text
- [ ] Update error/success messages

### Testing
- [ ] Visual regression test
- [ ] Mobile responsive check
- [ ] Accessibility audit (WAVE, axe)
- [ ] Color contrast verification
- [ ] Keyboard navigation test

### Polish
- [ ] Remove old color classes
- [ ] Clean up unused animations
- [ ] Verify all Danish translations
- [ ] Native Danish speaker review

---

## 🚀 Quick Commands

```bash
# Install dependencies (if needed)
npm install lucide-react framer-motion

# Run type checking
npm run type-check

# Run development server
npm run dev

# Build for production
npm run build

# Run accessibility audit
npx @axe-core/cli http://localhost:3000/grade/1
```

---

## 📚 Resources

- **Full Design Spec:** `GRADE1_NORDIC_DESIGN.md`
- **Tailwind Docs:** https://tailwindcss.com/docs
- **Lucide Icons:** https://lucide.dev/icons
- **Framer Motion:** https://www.framer.com/motion/
- **WCAG Contrast Checker:** https://webaim.org/resources/contrastchecker/

---

## 🎨 Color Quick Reference

```css
/* Backgrounds */
bg-grade1Nordic-snow      /* Page background #F9F8F6 */
bg-grade1Nordic-birch     /* Card background #FDFCFB */

/* Borders */
border-grade1Nordic-mist  /* #D8D8D8 */
hover:border-grade1Nordic-blue

/* Text */
text-grade1Nordic-charcoal  /* Primary text #4A4A4A */
text-grade1Nordic-stone     /* Secondary text #989898 */

/* Accents */
bg-grade1Nordic-blue      /* Buttons, progress #8FB9D9 */
bg-grade1Nordic-green     /* Completed/success #A8C5A6 */
bg-grade1Nordic-coral     /* Warm accent #E6A89C */
bg-grade1Nordic-sand      /* Subtle accent #E8DCC4 */

/* Icon Backgrounds (20% opacity) */
bg-grade1Nordic-blue/20
bg-grade1Nordic-green/20
bg-grade1Nordic-coral/20
```

---

## 🇩🇰 Danish Text Quick Copy

```typescript
// Headers
'Velkommen, {name}!'
'Klar til at lære matematik i dag?'
'Din fremgang'
'Lektioner'

// Stats
'Point'
'Dagens stribe'
'Fuldførte lektioner'
'Samlede point'
'Præmier'

// Lesson Cards
'Fremgang'
'Stjerner'
'Start lektion'
'Fortsæt'
'Gentag'
'Låst'

// Topics
'Tælling'
'Addition'
'Subtraktion'
'Former'
'Tal'
'Mønstre'
```

---

**Implementation Time Estimate:** 2-4 hours  
**Difficulty:** Intermediate  
**Dependencies:** Tailwind CSS, Framer Motion, Lucide React

**Questions?** Refer to `GRADE1_NORDIC_DESIGN.md` for comprehensive details.

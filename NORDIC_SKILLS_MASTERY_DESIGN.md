# Nordic Skills Mastery System - Design Specification

**Project:** MathLessons - Danish Math Learning Platform  
**Target:** Ages 6-11 (Grades 1-5)  
**Design Philosophy:** Nordic Minimalism + Transparent Learning  
**Date:** February 25, 2026  
**Status:** Ready for Implementation

---

## 📋 Executive Summary

This document specifies the **Skills Mastery System** to replace the generic "points" metric with meaningful, transparent learning progress. The system shows students **what they've actually learned** rather than just a number, aligning with Danish pedagogical values of competence-based learning and intrinsic motivation.

**Core Principle:** *"Make learning visible"* - Students should see their competence grow, not just watch numbers increase.

---

## 🎯 Design Goals

1. **Transparency:** Students know exactly what skills they've mastered
2. **Motivation:** Celebrate competence, not arbitrary achievements
3. **Curriculum-Aligned:** Skills map to Danish "Fælles Mål" (Common Goals)
4. **Age-Appropriate:** Simpler for younger grades, more detailed for older
5. **Nordic Design:** Minimize clutter, maximize clarity
6. **Growth Mindset:** Emphasize progress over perfection

---

## 🏗️ Skills Taxonomy

### 1. Core Skill Categories

Skills are organized into **8 main categories** aligned with Danish mathematics curriculum:

| Category | Danish Name | Icon | Color | Grades |
|----------|-------------|------|-------|--------|
| **Counting & Numbers** | Tælling & Tal | 🔢 | `grade1Nordic-blue` | 1-2 |
| **Addition** | Addition | ➕ | `grade1Nordic-green` | 1-5 |
| **Subtraction** | Subtraktion | ➖ | `grade1Nordic-coral` | 1-5 |
| **Multiplication** | Multiplikation | ✖️ | `grade1Nordic-sand` | 3-5 |
| **Division** | Division | ➗ | `grade1Nordic-ice` | 3-5 |
| **Fractions & Decimals** | Brøker & Decimaltal | 🍰 | `grade1Nordic-green` | 3-5 |
| **Geometry** | Geometri | 🔺 | `grade1Nordic-blue` | 1-5 |
| **Word Problems** | Tekstopgaver | 📖 | `grade1Nordic-coral` | 2-5 |

### 2. Grade-Specific Skill Breakdown

#### **Grade 1 (Ages 6-7)**

```typescript
const grade1Skills = [
  {
    id: 'counting-1-20',
    category: 'counting',
    name: 'Tælling 1-20',
    description: 'Tælle fra 1 til 20',
    icon: '🔢',
    relatedLessons: ['counting-1-10', 'counting-11-20'],
  },
  {
    id: 'number-recognition',
    category: 'counting',
    name: 'Talgenkendelse',
    description: 'Genkende tal 0-20',
    icon: '👀',
    relatedLessons: ['number-recognition'],
  },
  {
    id: 'addition-0-10',
    category: 'addition',
    name: 'Addition 0-10',
    description: 'Lægge tal sammen inden for 10',
    icon: '➕',
    relatedLessons: ['addition-basics', 'addition-within-10'],
  },
  {
    id: 'subtraction-0-10',
    category: 'subtraction',
    name: 'Subtraktion 0-10',
    description: 'Trække tal fra inden for 10',
    icon: '➖',
    relatedLessons: ['subtraction-basics'],
  },
  {
    id: 'shape-recognition',
    category: 'geometry',
    name: 'Formgenkendelse',
    description: 'Genkende cirkel, firkant, trekant',
    icon: '🔺',
    relatedLessons: ['shapes'],
  },
];
```

#### **Grade 2 (Ages 7-8)**

```typescript
const grade2Skills = [
  {
    id: 'addition-0-100',
    category: 'addition',
    name: 'Addition 0-100',
    description: 'Lægge tal sammen inden for 100',
    icon: '➕',
    relatedLessons: ['addition-to-100'],
  },
  {
    id: 'subtraction-0-100',
    category: 'subtraction',
    name: 'Subtraktion 0-100',
    description: 'Trække tal fra inden for 100',
    icon: '➖',
    relatedLessons: ['subtraction-to-100'],
  },
  {
    id: 'place-value',
    category: 'counting',
    name: 'Pladsværdi',
    description: 'Forstå tiere og enere',
    icon: '💯',
    relatedLessons: ['tens-ones'],
  },
  {
    id: 'skip-counting',
    category: 'counting',
    name: 'Tælling med spring',
    description: 'Tælle med 2, 5, 10',
    icon: '🦘',
    relatedLessons: ['skip-counting-2', 'skip-counting-5'],
  },
  {
    id: 'simple-word-problems',
    category: 'word-problems',
    name: 'Simple tekstopgaver',
    description: 'Løse enkle opgaver med plus og minus',
    icon: '📖',
    relatedLessons: ['word-problems-addition', 'word-problems-subtraction'],
  },
];
```

#### **Grade 3 (Ages 8-9)**

```typescript
const grade3Skills = [
  {
    id: 'multiplication-tables-2-5-10',
    category: 'multiplication',
    name: 'Gangetabeller (2, 5, 10)',
    description: 'Kende tabellerne for 2, 5 og 10',
    icon: '✖️',
    relatedLessons: ['multiplication-2', 'multiplication-5', 'multiplication-10'],
  },
  {
    id: 'multiplication-tables-all',
    category: 'multiplication',
    name: 'Alle gangetabeller',
    description: 'Kende tabellerne 1-10',
    icon: '🎯',
    relatedLessons: ['multiplication-tables-complete'],
  },
  {
    id: 'division-basic',
    category: 'division',
    name: 'Grundlæggende division',
    description: 'Dividere med tal 1-10',
    icon: '➗',
    relatedLessons: ['division-intro', 'division-practice'],
  },
  {
    id: 'fractions-halves-quarters',
    category: 'fractions',
    name: 'Halve og kvarte dele',
    description: 'Forstå ½ og ¼',
    icon: '🍰',
    relatedLessons: ['fractions-half', 'fractions-quarter'],
  },
  {
    id: 'area-perimeter',
    category: 'geometry',
    name: 'Areal og omkreds',
    description: 'Beregne areal og omkreds',
    icon: '📐',
    relatedLessons: ['area', 'perimeter'],
  },
];
```

#### **Grade 4-5 (Ages 9-11)**

```typescript
const grade4_5Skills = [
  {
    id: 'multi-digit-operations',
    category: 'addition',
    name: 'Flercifrede operationer',
    description: 'Arbejde med store tal',
    icon: '🔢',
  },
  {
    id: 'fractions-advanced',
    category: 'fractions',
    name: 'Avancerede brøker',
    description: 'Lægge sammen og trække brøker fra',
    icon: '🎂',
  },
  {
    id: 'decimals',
    category: 'fractions',
    name: 'Decimaltal',
    description: 'Arbejde med decimaler',
    icon: '0.5',
  },
  {
    id: 'complex-word-problems',
    category: 'word-problems',
    name: 'Komplekse tekstopgaver',
    description: 'Løse opgaver med flere trin',
    icon: '📚',
  },
];
```

### 3. Skill-to-Lesson Mapping

Skills are automatically derived from **lesson topics** and **exercise attempts**:

```typescript
// Mapping logic
const skillMapping = {
  'counting': ['counting-1-20', 'number-recognition'],
  'addition': ['addition-0-10', 'addition-0-100'],
  'subtraction': ['subtraction-0-10', 'subtraction-0-100'],
  'multiplication': ['multiplication-tables-2-5-10', 'multiplication-tables-all'],
  'division': ['division-basic'],
  'fractions': ['fractions-halves-quarters', 'fractions-advanced', 'decimals'],
  'geometry': ['shape-recognition', 'area-perimeter'],
  'word-problems': ['simple-word-problems', 'complex-word-problems'],
};
```

---

## ⭐ Mastery Level System

### 1. Three-Level Progression

We use **3 mastery levels** to keep it simple and age-appropriate:

| Level | Danish Name | English | Icon | Color | Description |
|-------|-------------|---------|------|-------|-------------|
| 🌱 | **Lærer** | Learning | Sprout | `grade1Nordic-stone` | Just started (1-4 correct) |
| 🔄 | **Øver** | Practicing | Loop | `grade1Nordic-blue` | Making progress (5-9 correct) |
| ⭐ | **Mestret** | Mastered | Star | `grade1Nordic-sand` | Competent (10+ correct) |

### 2. Mastery Thresholds

Mastery is calculated from **correct exercise attempts** per skill:

```typescript
const masteryThresholds = {
  LEARNING: { min: 1, max: 4 },    // 1-4 correct
  PRACTICING: { min: 5, max: 9 },  // 5-9 correct
  MASTERED: { min: 10, max: null }, // 10+ correct
};

function getMasteryLevel(correctAttempts: number): MasteryLevel {
  if (correctAttempts >= 10) return 'MASTERED';
  if (correctAttempts >= 5) return 'PRACTICING';
  if (correctAttempts >= 1) return 'LEARNING';
  return 'NOT_STARTED';
}
```

### 3. Visual Indicators

Each level has distinct visual styling:

#### **🌱 Learning (Lærer)**
```tsx
<div className="bg-grade1Nordic-mist/30 border-2 border-grade1Nordic-stone">
  <div className="text-grade1Nordic-stone">
    🌱 Lærer
  </div>
  <div className="text-xs text-grade1Nordic-stone">
    2/10 korrekte
  </div>
</div>
```

#### **🔄 Practicing (Øver)**
```tsx
<div className="bg-grade1Nordic-blue/20 border-2 border-grade1Nordic-blue">
  <div className="text-grade1Nordic-blue font-medium">
    🔄 Øver
  </div>
  <div className="text-xs text-grade1Nordic-blue">
    7/10 korrekte
  </div>
</div>
```

#### **⭐ Mastered (Mestret)**
```tsx
<div className="bg-grade1Nordic-sand/40 border-2 border-grade1Nordic-sand">
  <div className="text-grade1Nordic-charcoal font-medium">
    ⭐ Mestret!
  </div>
  <div className="text-xs text-grade1Nordic-charcoal">
    12 korrekte ✓
  </div>
</div>
```

---

## 🎨 UI Components Design

### Component 1: SkillsBadge

**Purpose:** Display individual skill with mastery level

```tsx
interface SkillsBadgeProps {
  skill: Skill;
  masteryLevel: 'LEARNING' | 'PRACTICING' | 'MASTERED' | 'NOT_STARTED';
  correctCount: number;
  totalRequired: number;
}

export function SkillsBadge({ 
  skill, 
  masteryLevel, 
  correctCount, 
  totalRequired = 10 
}: SkillsBadgeProps) {
  const getStyles = () => {
    switch (masteryLevel) {
      case 'MASTERED':
        return {
          bg: 'bg-grade1Nordic-sand/40',
          border: 'border-grade1Nordic-sand',
          text: 'text-grade1Nordic-charcoal',
          icon: '⭐',
          label: 'Mestret',
        };
      case 'PRACTICING':
        return {
          bg: 'bg-grade1Nordic-blue/20',
          border: 'border-grade1Nordic-blue',
          text: 'text-grade1Nordic-blue',
          icon: '🔄',
          label: 'Øver',
        };
      case 'LEARNING':
        return {
          bg: 'bg-grade1Nordic-mist/30',
          border: 'border-grade1Nordic-stone',
          text: 'text-grade1Nordic-stone',
          icon: '🌱',
          label: 'Lærer',
        };
      default:
        return {
          bg: 'bg-grade1Nordic-birch',
          border: 'border-grade1Nordic-mist',
          text: 'text-grade1Nordic-stone',
          icon: '○',
          label: 'Start',
        };
    }
  };

  const styles = getStyles();
  const progress = Math.min((correctCount / totalRequired) * 100, 100);

  return (
    <div className={`
      ${styles.bg} ${styles.border} 
      border-2 rounded-2xl p-4 
      transition-all duration-300
      hover:scale-105
    `}>
      {/* Skill Icon & Name */}
      <div className="flex items-center gap-3 mb-3">
        <span className="text-2xl" role="img" aria-label={skill.name}>
          {skill.icon}
        </span>
        <div className="flex-1">
          <h4 className={`text-sm font-medium ${styles.text}`}>
            {skill.name}
          </h4>
          <p className="text-xs text-grade1Nordic-stone">
            {skill.description}
          </p>
        </div>
      </div>

      {/* Mastery Status */}
      <div className="flex items-center justify-between mb-2">
        <span className={`text-xs font-medium ${styles.text}`}>
          {styles.icon} {styles.label}
        </span>
        <span className={`text-xs ${styles.text}`}>
          {correctCount}/{totalRequired}
        </span>
      </div>

      {/* Progress Bar */}
      <div className="w-full h-2 bg-grade1Nordic-mist/50 rounded-full overflow-hidden">
        <div 
          className={`h-full ${styles.border.replace('border-', 'bg-')} transition-all duration-500`}
          style={{ width: `${progress}%` }}
          role="progressbar"
          aria-valuenow={progress}
          aria-valuemin={0}
          aria-valuemax={100}
        />
      </div>
    </div>
  );
}
```

**Specifications:**
- **Size:** 280px × 160px (desktop), full-width mobile
- **Spacing:** `p-4` internal, `gap-3` between elements
- **Border:** 2px solid, color varies by mastery level
- **Animation:** Subtle scale on hover (`hover:scale-105`)
- **Progress bar:** 2px height, rounded, 500ms transition

---

### Component 2: SkillsOverview

**Purpose:** Dashboard section showing all skills grouped by category

```tsx
interface SkillsOverviewProps {
  gradeLevel: number;
  userSkills: UserSkill[];
}

export function SkillsOverview({ gradeLevel, userSkills }: SkillsOverviewProps) {
  const t = useTranslation('skills');
  
  // Group skills by category
  const groupedSkills = userSkills.reduce((acc, skill) => {
    if (!acc[skill.category]) acc[skill.category] = [];
    acc[skill.category].push(skill);
    return acc;
  }, {} as Record<string, UserSkill[]>);

  // Calculate mastered count
  const masteredCount = userSkills.filter(s => s.masteryLevel === 'MASTERED').length;
  const totalSkills = userSkills.length;

  return (
    <section className="mb-12 md:mb-16">
      {/* Section Header */}
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-2xl md:text-3xl font-medium text-grade1Nordic-charcoal">
          {t('yourSkills')} {/* Dine færdigheder */}
        </h2>
        <div className="text-right">
          <p className="text-sm text-grade1Nordic-stone">
            {t('masteredSkills')}
          </p>
          <p className="text-2xl font-medium text-grade1Nordic-charcoal">
            {masteredCount}/{totalSkills}
          </p>
        </div>
      </div>

      {/* Filter Tabs (Optional - Phase 2) */}
      <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
        <button className="px-4 py-2 rounded-full bg-grade1Nordic-blue text-white text-sm whitespace-nowrap">
          Alle
        </button>
        <button className="px-4 py-2 rounded-full bg-grade1Nordic-birch border border-grade1Nordic-mist text-grade1Nordic-charcoal text-sm whitespace-nowrap">
          Mestret
        </button>
        <button className="px-4 py-2 rounded-full bg-grade1Nordic-birch border border-grade1Nordic-mist text-grade1Nordic-charcoal text-sm whitespace-nowrap">
          Øver
        </button>
      </div>

      {/* Skills Grid by Category */}
      {Object.entries(groupedSkills).map(([category, skills]) => (
        <div key={category} className="mb-10">
          <h3 className="text-lg font-medium text-grade1Nordic-charcoal mb-4 flex items-center gap-2">
            <span>{getCategoryIcon(category)}</span>
            {getCategoryName(category)}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {skills.map((skill) => (
              <SkillsBadge
                key={skill.id}
                skill={skill}
                masteryLevel={skill.masteryLevel}
                correctCount={skill.correctCount}
                totalRequired={10}
              />
            ))}
          </div>
        </div>
      ))}

      {/* Empty State */}
      {totalSkills === 0 && (
        <div className="text-center py-16">
          <div className="text-6xl mb-4">🚀</div>
          <h3 className="text-xl font-medium text-grade1Nordic-charcoal mb-2">
            {t('emptyState.title')} {/* Start din læringsrejse! */}
          </h3>
          <p className="text-grade1Nordic-stone mb-6">
            {t('emptyState.description')} 
            {/* Gennemfør lektioner for at låse færdigheder op */}
          </p>
          <button className="bg-grade1Nordic-blue text-white px-8 py-3 rounded-full hover:bg-grade1Nordic-blue/90 transition-colors">
            {t('emptyState.button')} {/* Se lektioner */}
          </button>
        </div>
      )}
    </section>
  );
}
```

**Specifications:**
- **Layout:** Grid (1 col mobile, 2 cols tablet, 3 cols desktop)
- **Spacing:** `gap-6` between cards, `mb-10` between categories
- **Grouping:** Skills grouped by category with headers
- **Empty state:** Friendly encouragement with call-to-action
- **Responsive:** Horizontal scroll for filter tabs on mobile

---

### Component 3: QuickStats Integration

**Option A: Replace "Points" with "Skills Mastered"**

```tsx
export function QuickStats({ 
  lessonsCompleted, 
  skillsMastered,  // NEW: Replace totalPoints
  badgesEarned 
}: QuickStatsProps) {
  const stats = [
    {
      icon: CheckCircle2,
      value: lessonsCompleted,
      label: 'Fuldførte lektioner',
      iconBg: 'bg-grade1Nordic-green/20',
      iconColor: 'text-grade1Nordic-green',
    },
    {
      icon: Sparkles,  // NEW: Changed from Star
      value: skillsMastered,
      label: 'Mestrede færdigheder',  // NEW
      iconBg: 'bg-grade1Nordic-sand/40',
      iconColor: 'text-grade1Nordic-sand',
    },
    {
      icon: Trophy,
      value: badgesEarned,
      label: 'Præmier',
      iconBg: 'bg-grade1Nordic-coral/20',
      iconColor: 'text-grade1Nordic-coral',
    },
  ];
  
  // ... rest of component
}
```

**Option B: Add as 4th stat (Keep Points)**

```tsx
const stats = [
  { icon: CheckCircle2, value: lessonsCompleted, label: 'Lektioner' },
  { icon: Sparkles, value: skillsMastered, label: 'Færdigheder' },
  { icon: Star, value: totalPoints, label: 'Point' },
  { icon: Trophy, value: badgesEarned, label: 'Præmier' },
];

// Layout: grid grid-cols-2 md:grid-cols-4
```

**Recommendation:** **Option A** - Replace points with skills mastered for better pedagogical alignment.

---

### Component 4: SkillCelebration (Achievement Animation)

**Purpose:** Celebrate when a skill reaches "Mastered" status

```tsx
interface SkillCelebrationProps {
  skill: Skill;
  onClose: () => void;
}

export function SkillCelebration({ skill, onClose }: SkillCelebrationProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.8 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/20 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div
        initial={{ y: 20 }}
        animate={{ y: 0 }}
        className="bg-grade1Nordic-birch rounded-3xl p-8 md:p-12 max-w-md mx-4 text-center border-4 border-grade1Nordic-sand shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Animated Stars */}
        <motion.div
          animate={{ rotate: [0, 360] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
          className="text-6xl mb-4"
        >
          ⭐
        </motion.div>

        {/* Skill Icon */}
        <div className="text-5xl mb-4">{skill.icon}</div>

        {/* Congratulations */}
        <h2 className="text-3xl font-medium text-grade1Nordic-charcoal mb-2">
          Tillykke!
        </h2>
        <p className="text-lg text-grade1Nordic-stone mb-6">
          Du har mestret
        </p>
        <h3 className="text-2xl font-medium text-grade1Nordic-charcoal mb-8">
          {skill.name}
        </h3>

        {/* Close Button */}
        <button 
          onClick={onClose}
          className="bg-grade1Nordic-blue text-white px-8 py-3 rounded-full hover:bg-grade1Nordic-blue/90 transition-colors font-medium"
        >
          Fantastisk!
        </button>
      </motion.div>
    </motion.div>
  );
}
```

**Specifications:**
- **Trigger:** When skill reaches 10 correct attempts
- **Animation:** Fade + scale in, rotating star
- **Duration:** Auto-dismiss after 3 seconds, or click to close
- **Sound:** Optional gentle "success" sound (Nordic design: subtle)

---

## 📱 Dashboard Integration

### Layout Structure

```
┌─────────────────────────────────────────────────┐
│ WelcomeHeader (Velkommen, Anna!)                │
│ Points: 450 | Learning Days: 12                 │
└─────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────┐
│ QuickStats                                      │
│ ┌──────────┐ ┌──────────┐ ┌──────────┐        │
│ │ Lektioner│ │Færdigheder│ │ Præmier │        │
│ │    8     │ │     5     │ │    3    │        │
│ └──────────┘ └──────────┘ └──────────┘        │
└─────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────┐
│ SkillsOverview - Dine færdigheder      5/12    │
│                                                 │
│ Addition ➕                                     │
│ ┌──────────┐ ┌──────────┐ ┌──────────┐        │
│ │⭐ Mestret│ │🔄 Øver   │ │🌱 Lærer  │        │
│ │Add 0-10  │ │Add 0-100 │ │Add 2-cifre│       │
│ │10/10 ✓   │ │ 7/10     │ │ 2/10     │        │
│ └──────────┘ └──────────┘ └──────────┘        │
│                                                 │
│ Subtraktion ➖                                  │
│ ┌──────────┐ ┌──────────┐                     │
│ │⭐ Mestret│ │🌱 Lærer  │                     │
│ │Sub 0-10  │ │Sub 0-100 │                     │
│ └──────────┘ └──────────┘                     │
└─────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────┐
│ LessonGrid (Lektioner)                          │
│ ...existing lesson cards...                     │
└─────────────────────────────────────────────────┘
```

### Placement Options

**Option 1: Above Lessons** (Recommended)
- Place SkillsOverview between QuickStats and LessonGrid
- Gives skills prominence
- Shows "what you've learned" before "what to learn next"

**Option 2: Tab Navigation**
- Add tabs: "Lektioner" | "Færdigheder"
- Switch between lesson grid and skills overview
- Cleaner for many skills

**Option 3: Sidebar** (Desktop Only)
- Show recent mastered skills in right sidebar
- Main content remains lesson-focused
- Good for "quick wins" visibility

**Recommendation:** **Option 1** for initial implementation.

---

## 🎨 Visual Design Specifications

### Colors

All mastery levels use Nordic palette:

```typescript
const masteryColors = {
  MASTERED: {
    bg: 'bg-grade1Nordic-sand/40',
    border: 'border-grade1Nordic-sand',
    text: 'text-grade1Nordic-charcoal',
    progressBar: 'bg-grade1Nordic-sand',
  },
  PRACTICING: {
    bg: 'bg-grade1Nordic-blue/20',
    border: 'border-grade1Nordic-blue',
    text: 'text-grade1Nordic-blue',
    progressBar: 'bg-grade1Nordic-blue',
  },
  LEARNING: {
    bg: 'bg-grade1Nordic-mist/30',
    border: 'border-grade1Nordic-stone',
    text: 'text-grade1Nordic-stone',
    progressBar: 'bg-grade1Nordic-stone',
  },
  NOT_STARTED: {
    bg: 'bg-grade1Nordic-birch',
    border: 'border-grade1Nordic-mist',
    text: 'text-grade1Nordic-stone',
    progressBar: 'bg-grade1Nordic-mist',
  },
};
```

### Typography

- **Skill name:** `text-sm font-medium`
- **Description:** `text-xs text-grade1Nordic-stone`
- **Mastery label:** `text-xs font-medium`
- **Count:** `text-xs`
- **Section headers:** `text-2xl md:text-3xl font-medium`

### Icons

Use **emoji** for skill icons (not Lucide) for:
- Age-appropriateness (6-11 years)
- Visual warmth
- Universal recognition
- No additional icon library needed

**Icon library:**
```typescript
const skillIcons = {
  counting: '🔢',
  addition: '➕',
  subtraction: '➖',
  multiplication: '✖️',
  division: '➗',
  fractions: '🍰',
  geometry: '🔺',
  wordProblems: '📖',
  placeValue: '💯',
  skipCounting: '🦘',
};
```

### Spacing

- **Card padding:** `p-4`
- **Grid gap:** `gap-6`
- **Section margin:** `mb-10` (categories), `mb-12 md:mb-16` (sections)
- **Progress bar height:** `h-2`
- **Border width:** `border-2`

### Animations

Nordic principle: **Subtle, purposeful**

```typescript
const animations = {
  cardHover: 'hover:scale-105 transition-all duration-300',
  progressBar: 'transition-all duration-500',
  celebration: {
    initial: { opacity: 0, scale: 0.8, y: 20 },
    animate: { opacity: 1, scale: 1, y: 0 },
    exit: { opacity: 0, scale: 0.8 },
  },
};
```

**No:**
- ❌ Bouncing
- ❌ Spinning (except celebration animation)
- ❌ Excessive particle effects
- ❌ Distracting movements

**Yes:**
- ✅ Gentle scale on hover
- ✅ Smooth progress bar fills
- ✅ Fade transitions
- ✅ One celebration animation per mastery

---

## 📐 Responsive Design

### Breakpoints

```typescript
const breakpoints = {
  mobile: '< 768px',   // 1 column
  tablet: '768-1024px', // 2 columns
  desktop: '> 1024px',  // 3 columns
};
```

### Mobile Layout

```tsx
<div className="grid grid-cols-1 gap-6">
  {/* Full-width skill badges */}
  <SkillsBadge ... />
</div>
```

### Tablet Layout

```tsx
<div className="grid grid-cols-2 gap-6">
  {/* 2-column grid */}
</div>
```

### Desktop Layout

```tsx
<div className="grid grid-cols-3 gap-6">
  {/* 3-column grid */}
</div>
```

### Filter Tabs (Mobile)

```tsx
<div className="flex gap-2 overflow-x-auto pb-2">
  {/* Horizontal scroll on mobile */}
</div>
```

---

## 🇩🇰 Danish Copy Recommendations

### UI Labels

```typescript
export const skillsTranslations = {
  da: {
    skills: {
      yourSkills: 'Dine færdigheder',
      masteredSkills: 'Mestrede færdigheder',
      all: 'Alle',
      mastered: 'Mestret',
      practicing: 'Øver',
      learning: 'Lærer',
      notStarted: 'Ikke startet',
      
      masteryLevels: {
        MASTERED: 'Mestret',
        PRACTICING: 'Øver',
        LEARNING: 'Lærer',
        NOT_STARTED: 'Start',
      },
      
      progress: {
        outOf: '{current} af {total}',
        correct: 'korrekte',
        almostThere: 'Næsten der!',
        keepGoing: 'Fortsæt!',
        excellent: 'Fremragende!',
      },
      
      categories: {
        counting: 'Tælling & Tal',
        addition: 'Addition',
        subtraction: 'Subtraktion',
        multiplication: 'Multiplikation',
        division: 'Division',
        fractions: 'Brøker & Decimaltal',
        geometry: 'Geometri',
        wordProblems: 'Tekstopgaver',
      },
      
      emptyState: {
        title: 'Start din læringsrejse!',
        description: 'Gennemfør lektioner for at låse færdigheder op',
        button: 'Se lektioner',
      },
      
      celebration: {
        title: 'Tillykke!',
        youMastered: 'Du har mestret',
        closeButton: 'Fantastisk!',
      },
    },
  },
};
```

### Encouragement Messages

Based on mastery level:

```typescript
const encouragement = {
  LEARNING: [
    'God start!',
    'Du er godt på vej!',
    'Fortsæt sådan!',
  ],
  PRACTICING: [
    'Næsten der!',
    'Du klarer det rigtig godt!',
    'Snart mestret!',
  ],
  MASTERED: [
    'Fantastisk!',
    'Du kan det!',
    'Perfekt!',
    'Fremragende arbejde!',
  ],
};
```

---

## 👥 User Journey

### Journey 1: First-Time User (Empty State)

```
1. User lands on dashboard
2. Sees QuickStats: 0 lektioner, 0 færdigheder, 0 præmier
3. Scrolls to SkillsOverview
4. Sees empty state:
   🚀
   "Start din læringsrejse!"
   "Gennemfør lektioner for at låse færdigheder op"
   [Se lektioner] button
5. Clicks button → scrolls to lesson grid
```

**Goal:** Encourage first lesson completion

---

### Journey 2: During Practice

```
1. User completes exercise
2. Backend increments skill attempt count
3. If skill reaches new mastery level:
   - Progress bar updates (smooth animation)
   - Badge border color changes
   - Mastery icon updates (🌱 → 🔄 → ⭐)
4. If skill reaches MASTERED:
   - Show SkillCelebration modal
   - Auto-dismiss after 3 seconds
   - Update QuickStats "Mestrede færdigheder" count
```

**Goal:** Instant feedback, visible progress

---

### Journey 3: Achievement Moment

```
1. User completes 10th correct addition-0-10 exercise
2. Skill "Addition 0-10" → MASTERED
3. SkillCelebration animation:
   - Modal appears with ⭐ rotating star
   - "Tillykke! Du har mestret Addition 0-10"
   - [Fantastisk!] button
4. User closes modal
5. Dashboard updates:
   - QuickStats: Færdigheder 4 → 5
   - SkillsBadge: Now shows ⭐ Mestret with sand background
```

**Goal:** Celebrate competence milestone

---

### Journey 4: Dashboard Overview

```
1. User returns to dashboard
2. Sees QuickStats summary:
   - 8 Lektioner
   - 5 Færdigheder (mestrede)
   - 3 Præmier
3. Scrolls to SkillsOverview
4. Sees skills grouped by category:
   
   Addition ➕
   [⭐ Add 0-10] [🔄 Add 0-100] [🌱 Add 2-cifre]
   
   Subtraktion ➖
   [⭐ Sub 0-10] [🌱 Sub 0-100]
   
5. Clicks filter "Øver" → shows only practicing skills
6. Clicks on "Add 0-100" card → future: navigate to related lessons
```

**Goal:** Clear overview of learning progress

---

## 📊 Success Metrics & Analytics

### Metrics to Track

1. **Engagement Metrics**
   - % of users who view SkillsOverview
   - Average time spent on skills page
   - Click-through rate from skills to lessons

2. **Motivation Metrics**
   - Number of skills mastered per user per week
   - Time to first mastery (onboarding metric)
   - Lesson completion rate after seeing skills progress

3. **Learning Metrics**
   - Accuracy rate by skill
   - Average attempts to mastery
   - Skills abandoned vs. completed

4. **Satisfaction Metrics**
   - User preference: Skills vs. Points (A/B test)
   - Parent feedback on learning visibility
   - Teacher feedback on curriculum alignment

### Database Schema Additions

```sql
-- Skills mastery tracking
CREATE TABLE user_skills (
  id SERIAL PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  skill_id TEXT NOT NULL,
  category TEXT NOT NULL,
  correct_attempts INTEGER DEFAULT 0,
  total_attempts INTEGER DEFAULT 0,
  mastery_level TEXT DEFAULT 'NOT_STARTED',
  mastered_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  CONSTRAINT unique_user_skill UNIQUE (user_id, skill_id)
);

CREATE INDEX idx_user_skills_user_id ON user_skills(user_id);
CREATE INDEX idx_user_skills_mastery ON user_skills(mastery_level);
CREATE INDEX idx_user_skills_category ON user_skills(category);

-- Track skill masteries for analytics
CREATE TABLE skill_mastery_events (
  id SERIAL PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  skill_id TEXT NOT NULL,
  previous_level TEXT,
  new_level TEXT NOT NULL,
  correct_attempts INTEGER NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_skill_mastery_events_user ON skill_mastery_events(user_id);
CREATE INDEX idx_skill_mastery_events_date ON skill_mastery_events(created_at DESC);
```

### Analytics Queries

```sql
-- Most mastered skills
SELECT 
  skill_id,
  COUNT(*) as mastery_count
FROM user_skills
WHERE mastery_level = 'MASTERED'
GROUP BY skill_id
ORDER BY mastery_count DESC
LIMIT 10;

-- Average attempts to mastery by skill
SELECT 
  skill_id,
  AVG(correct_attempts) as avg_attempts_to_mastery
FROM user_skills
WHERE mastery_level = 'MASTERED'
GROUP BY skill_id;

-- User mastery distribution
SELECT 
  mastery_level,
  COUNT(*) as count
FROM user_skills
WHERE user_id = $1
GROUP BY mastery_level;

-- Skills mastered over time
SELECT 
  DATE(created_at) as date,
  COUNT(*) as masteries_today
FROM skill_mastery_events
WHERE new_level = 'MASTERED'
GROUP BY DATE(created_at)
ORDER BY date DESC;
```

---

## 🚀 Implementation Plan

### Phase 1: Foundation (Week 1)

**Goal:** Database + basic skill tracking

- [ ] Create `user_skills` table
- [ ] Create `skill_mastery_events` table
- [ ] Define skill taxonomy (TypeScript types)
- [ ] Create skill mapping logic (lessons → skills)
- [ ] Implement mastery calculation function
- [ ] Add Danish translations for skills

**Deliverables:**
- Database migrations
- `src/types/skills.ts`
- `src/utils/skillMapping.ts`
- `src/utils/masteryCalculation.ts`

---

### Phase 2: UI Components (Week 2)

**Goal:** Build visual components

- [ ] Create `SkillsBadge.tsx`
- [ ] Create `SkillsOverview.tsx`
- [ ] Create `SkillCelebration.tsx`
- [ ] Update `QuickStats.tsx` (add skills count)
- [ ] Add skills section to Grade 1 dashboard
- [ ] Implement responsive layouts
- [ ] Add animations

**Deliverables:**
- `src/components/skills/SkillsBadge.tsx`
- `src/components/skills/SkillsOverview.tsx`
- `src/components/skills/SkillCelebration.tsx`
- Updated `src/app/grade/1/page.tsx`

---

### Phase 3: Integration (Week 3)

**Goal:** Connect UI to data

- [ ] Create API endpoints for user skills
- [ ] Implement skill increment on exercise completion
- [ ] Trigger mastery level updates
- [ ] Show SkillCelebration on mastery achievement
- [ ] Update dashboard with real data
- [ ] Add loading states
- [ ] Error handling

**Deliverables:**
- `src/app/api/skills/route.ts`
- `src/app/api/skills/[skillId]/route.ts`
- Updated exercise completion handlers
- Integration tests

---

### Phase 4: Enhancement (Week 4)

**Goal:** Polish and expand

- [ ] Add filter functionality (All, Mastered, Practicing)
- [ ] Implement skill search
- [ ] Add tooltips with skill details
- [ ] Create skill detail modal (future: lesson recommendations)
- [ ] Add "Skills This Week" widget
- [ ] Implement analytics tracking
- [ ] Add parent report view

**Deliverables:**
- Enhanced filtering
- Analytics dashboard
- Parent-facing reports

---

### Phase 5: Testing & Launch (Week 5)

**Goal:** Validate and deploy

- [ ] Unit tests for mastery calculation
- [ ] Component tests (Jest + React Testing Library)
- [ ] E2E tests (Playwright)
- [ ] Accessibility audit (screen reader, keyboard nav)
- [ ] Performance testing (large skill counts)
- [ ] User testing with 5-10 children (ages 6-11)
- [ ] Teacher feedback session
- [ ] Launch to production

**Deliverables:**
- Test coverage > 80%
- Accessibility compliance (WCAG 2.1 AA)
- User testing report
- Launch announcement

---

## 🎯 Future Enhancements

### Short-term (3-6 months)

1. **Skill Recommendations**
   - "You're close to mastering Addition 0-100! Try these lessons:"
   - Smart suggestions based on current skill levels

2. **Skill Streaks**
   - Track consecutive days working on a skill
   - "7-day streak on Multiplikation!"

3. **Peer Comparison** (Optional, careful with competition)
   - "42% of 1. klasse students have mastered this skill"
   - Focus on encouragement, not pressure

4. **Parent Dashboard**
   - Weekly skills report
   - "Anna mastered 2 new skills this week!"

### Long-term (6-12 months)

5. **Skill Trees**
   - Visual prerequisite relationships
   - "Master Addition 0-10 to unlock Addition 0-100"

6. **Adaptive Learning**
   - Recommend next skill based on strengths/weaknesses
   - Personalized practice paths

7. **Print Certificates**
   - "Certificate of Mastery: Addition 0-10"
   - Printable PDF, shareable with parents

8. **Skills Leaderboard** (Class-based, optional)
   - Collaborative class goals
   - "Our class mastered 150 skills this month!"

---

## ✅ Accessibility Considerations

### Screen Reader Support

```tsx
<div 
  role="region" 
  aria-label="Dine færdigheder"
>
  <SkillsBadge 
    aria-label={`${skill.name}: ${masteryLevel}. ${correctCount} af ${totalRequired} korrekte forsøg.`}
  />
</div>
```

### Keyboard Navigation

- All interactive elements must be focusable
- Tab order: QuickStats → Filter tabs → Skill cards
- Enter/Space to activate buttons
- Escape to close SkillCelebration modal

### Visual Accessibility

- **Color contrast:** All text meets WCAG AA (4.5:1 minimum)
- **Color independence:** Mastery indicated by icon + text + border, not just color
- **Focus indicators:** High-contrast focus rings
- **Text alternatives:** Emoji have `aria-label`

### Motor Accessibility

- **Touch targets:** Minimum 44×44px (iOS), 48×48px (Android)
- **Spacing:** Adequate gaps between interactive elements
- **No hover-only:** All hover states have click equivalents

---

## 🧪 Testing Strategy

### Unit Tests

```typescript
// __tests__/utils/masteryCalculation.test.ts
describe('getMasteryLevel', () => {
  it('returns NOT_STARTED for 0 attempts', () => {
    expect(getMasteryLevel(0)).toBe('NOT_STARTED');
  });
  
  it('returns LEARNING for 1-4 correct', () => {
    expect(getMasteryLevel(3)).toBe('LEARNING');
  });
  
  it('returns PRACTICING for 5-9 correct', () => {
    expect(getMasteryLevel(7)).toBe('PRACTICING');
  });
  
  it('returns MASTERED for 10+ correct', () => {
    expect(getMasteryLevel(12)).toBe('MASTERED');
  });
});
```

### Component Tests

```typescript
// __tests__/components/SkillsBadge.test.tsx
describe('SkillsBadge', () => {
  it('renders skill name and icon', () => {
    render(<SkillsBadge skill={mockSkill} masteryLevel="LEARNING" />);
    expect(screen.getByText('Addition 0-10')).toBeInTheDocument();
  });
  
  it('shows correct progress bar width', () => {
    render(<SkillsBadge correctCount={7} totalRequired={10} />);
    const progressBar = screen.getByRole('progressbar');
    expect(progressBar).toHaveStyle({ width: '70%' });
  });
  
  it('applies MASTERED styles when mastered', () => {
    render(<SkillsBadge masteryLevel="MASTERED" />);
    expect(screen.getByText('Mestret')).toBeInTheDocument();
  });
});
```

### E2E Tests

```typescript
// e2e/skills.spec.ts
test('completes skill mastery journey', async ({ page }) => {
  await page.goto('/grade/1');
  
  // Complete 10 exercises for addition-0-10 skill
  for (let i = 0; i < 10; i++) {
    await page.click('[data-lesson="addition-basics"]');
    await completeExerciseCorrectly(page);
  }
  
  // Should see celebration
  await expect(page.locator('[data-testid="skill-celebration"]')).toBeVisible();
  await expect(page.locator('text=Tillykke!')).toBeVisible();
  
  // Close celebration
  await page.click('text=Fantastisk!');
  
  // QuickStats should update
  await expect(page.locator('[data-stat="skills-mastered"]')).toHaveText('1');
  
  // Skill badge should show mastered
  await expect(page.locator('[data-skill="addition-0-10"] text=⭐ Mestret')).toBeVisible();
});
```

---

## 📝 Summary

### Key Design Decisions

| Decision | Rationale |
|----------|-----------|
| **3 mastery levels** | Simple enough for ages 6-11, meaningful progression |
| **10 attempts to mastery** | Balances achievement with practice quality |
| **Replace points with skills** | Aligns with transparent learning goals |
| **Emoji icons** | Age-appropriate, warm, no additional library |
| **Category grouping** | Mirrors curriculum structure, easy to understand |
| **Nordic color palette** | Consistent with existing design system |
| **No gamification** | Focus on competence, not competition |

### Success Criteria

**Launch Success:**
- [ ] 70%+ of active users view SkillsOverview within first week
- [ ] 50%+ of users master at least 1 skill in first 2 weeks
- [ ] 4+ average user satisfaction rating (1-5 scale)
- [ ] Zero critical accessibility issues

**Long-term Success:**
- [ ] Increase in lesson completion rate (baseline: TBD)
- [ ] Positive parent feedback on learning visibility
- [ ] Alignment with Danish curriculum verified by teachers
- [ ] Skills mastery correlates with improved assessment scores

---

## 📚 Reference Documents

- [NORDIC_COLOR_REFERENCE.md](NORDIC_COLOR_REFERENCE.md) - Color palette
- [NORDIC_COMPONENT_SPECS.md](NORDIC_COMPONENT_SPECS.md) - Component patterns
- [GRADE1_NORDIC_DESIGN.md](GRADE1_NORDIC_DESIGN.md) - Grade 1 design system
- [I18N_USAGE_GUIDE.md](I18N_USAGE_GUIDE.md) - Danish translations
- [PROJECT_PLAN.md](PROJECT_PLAN.md) - Math topics by grade
- [supabase_schema.sql](supabase_schema.sql) - Database structure

---

## 🤝 Implementation Team Recommendations

**Design Lead:** Review visual specifications with UX team  
**Frontend Lead:** Implement UI components in Phase 2  
**Backend Lead:** Create database schema and APIs in Phase 1  
**QA Lead:** Prepare test plan for Phase 5  
**Product Owner:** Define success metrics and analytics tracking  
**Educator Consultant:** Validate curriculum alignment and pedagogical approach

---

**Document Status:** ✅ Ready for Implementation  
**Next Steps:** Begin Phase 1 - Database foundation and skill taxonomy  
**Questions?** Contact Design Subagent for clarifications

---

*Designed with ❤️ for Danish children to see and celebrate what they've learned*

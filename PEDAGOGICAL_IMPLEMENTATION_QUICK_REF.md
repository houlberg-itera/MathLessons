# Pedagogical Implementation - Quick Reference

**Quick access guide for developers implementing pedagogical improvements**

Last Updated: February 25, 2026  
[Full Plan](PEDAGOGICAL_IMPLEMENTATION_PLAN.md) | [Pedagogical Review](PEDAGOGICAL_REVIEW_REPORT.md)

---

## 🎯 Quick Priority List

### Sprint 1 (Week 1) - 12 hours
- ❌ **#101** Remove Retry Button - **CANCELLED (Client Decision)** ~~(0.5h)~~
- ✅ **#102** Add "Hvorfor?" (10h) → [Files: FeedbackOverlay.tsx + DB migration]
- ✅ Testing (2h)

**Note:** Issue #33/101 cancelled - client chose to keep retry button as user choice feature despite pedagogical recommendation.

### Sprint 2-3 (Weeks 2-3) - 28 hours
- ✅ **#105** Learning Days (8h) → [Files: WelcomeHeader.tsx, profiles table]
- ✅ **#103** Skills System (12h) → [Files: New skills tables, SkillsProgress.tsx]
- ✅ **#106** Context Feedback (8h) → [Files: feedback-generator.ts]

### Sprint 4-5 (Weeks 4-5) - 36 hours
- ✅ **#107** Adaptive Difficulty (18h) → [Files: lesson-prerequisites.ts, adaptive-difficulty.ts]
- ✅ **#110** Age-Adaptive Length (10h) → [Files: BreakSuggestion.tsx]

### Sprint 6 (Week 6) - 24 hours
- ✅ **#109** Audio Narration (8h) → [Files: AudioNarration.tsx, useTextToSpeech.ts]
- ✅ **#111** Accessibility (16h) → [Files: AccessibilitySettings.tsx]

---

## 📋 File Quick Reference

### Components to Modify

```
src/components/
├── dashboard/
│   ├── WelcomeHeader.tsx          # Sprint 2-3: Replace points → skills
│   ├── QuickStats.tsx             # Sprint 2-3: Learning days display
│   └── LessonCard.tsx             # Sprint 4-5: Show prerequisites lock
├── exercise/
│   ├── CompletionScreen.tsx       # Sprint 1: Remove retry button
│   ├── FeedbackOverlay.tsx        # Sprint 1: Add "Hvorfor?" button
│   └── ExerciseSessionContainer.tsx # Sprint 5: Break logic
```

### Components to Create

```
src/components/
├── dashboard/
│   └── SkillsProgress.tsx         # Sprint 2-3: Skills overview
├── exercise/
│   ├── ExplanationModal.tsx       # Sprint 1: Show "Hvorfor?"
│   └── BreakSuggestion.tsx        # Sprint 5: Suggest breaks
├── pedagogy/
│   ├── SkillMasteryModal.tsx      # Sprint 2-3: Celebrate skills
│   ├── PrerequisitesModal.tsx     # Sprint 4-5: Show locked reasons
│   └── AdaptiveDifficultyEngine.tsx # Sprint 4-5: Difficulty selection
└── accessibility/
    ├── AudioNarration.tsx         # Sprint 6: Text-to-speech
    └── AccessibilitySettings.tsx  # Sprint 6: Settings panel
```

### Database Migrations

```
supabase/migrations/
├── 20260225_add_exercise_explanations.sql    # Sprint 1
├── 20260226_learning_days.sql                # Sprint 2
├── 20260227_skills_system.sql                # Sprint 2-3
└── 20260301_lesson_prerequisites.sql         # Sprint 4-5
```

---

## 🗄️ Database Schema Quick Reference

### New Tables (Sprint 2-3)

```sql
-- Skills catalog
CREATE TABLE skills (
  id SERIAL PRIMARY KEY,
  skill_key TEXT UNIQUE NOT NULL,
  display_name_da TEXT NOT NULL,
  grade_level INTEGER NOT NULL,
  category TEXT NOT NULL,
  icon TEXT DEFAULT '⭐',
  order_num INTEGER NOT NULL
);

-- User mastered skills
CREATE TABLE user_skills (
  id SERIAL PRIMARY KEY,
  user_id UUID REFERENCES profiles(id),
  skill_id INTEGER REFERENCES skills(id),
  mastered_at TIMESTAMPTZ DEFAULT NOW(),
  mastery_level INTEGER DEFAULT 100,
  UNIQUE(user_id, skill_id)
);

-- Lesson-skill mapping
CREATE TABLE lesson_skills (
  lesson_id INTEGER REFERENCES lessons(id),
  skill_id INTEGER REFERENCES skills(id),
  is_primary_skill BOOLEAN DEFAULT true,
  PRIMARY KEY (lesson_id, skill_id)
);
```

### New Tables (Sprint 4-5)

```sql
-- Prerequisites
CREATE TABLE lesson_prerequisites (
  lesson_id INTEGER REFERENCES lessons(id),
  prerequisite_lesson_id INTEGER REFERENCES lessons(id),
  minimum_score INTEGER DEFAULT 70,
  PRIMARY KEY (lesson_id, prerequisite_lesson_id)
);
```

### Modified Tables

```sql
-- profiles (Sprint 2)
ALTER TABLE profiles ADD COLUMN total_learning_days INTEGER DEFAULT 0;
ALTER TABLE profiles ADD COLUMN learning_days_this_week INTEGER DEFAULT 0;
ALTER TABLE profiles ADD COLUMN week_start_date DATE;

-- exercises (Sprint 1, 4-5)
ALTER TABLE exercises ADD COLUMN explanation_text TEXT;
ALTER TABLE exercises ADD COLUMN difficulty_level INTEGER DEFAULT 2;

-- lessons (Sprint 5)
ALTER TABLE lessons ADD COLUMN max_exercises_grade_1 INTEGER DEFAULT 5;
ALTER TABLE lessons ADD COLUMN break_after_exercises INTEGER;
```

---

## 🔑 Key Functions Quick Reference

### Sprint 2: Learning Days

```typescript
// src/lib/learning-days.ts

// Increment learning days (call on lesson completion)
await incrementLearningDays(userId, profile);

// Check if practiced today
const practicedToday = hasPracticedToday(lastActiveAt);

// Get stats for display
const stats = getLearningDaysStats(profile);
```

### Sprint 2-3: Skills

```typescript
// src/lib/skills.ts

// Award skill (call on lesson completion)
const newlyMastered = await awardSkill(userId, skillId, lessonId, score);

// Get all skills for grade with user status
const skills = await getSkillsForGrade(gradeLevel, userId);

// Calculate progress
const progress = calculateSkillProgress(skills);

// Get recently mastered
const recent = await getRecentlyMasteredSkills(userId, limit);
```

### Sprint 4-5: Prerequisites & Adaptive

```typescript
// src/lib/lesson-prerequisites.ts

// Check if user can access lesson
const check = await checkLessonPrerequisites(userId, lessonId);
if (!check.canAccess) {
  // Show locked page with check.missingPrerequisites
}

// Get all lessons with status
const lessons = await getLessonsWithPrerequisiteStatus(gradeLevel, userId);
```

```typescript
// src/lib/adaptive-difficulty.ts

// Analyze recent performance
const performance = await analyzeUserPerformance(userId, gradeLevel);

// Select exercises adaptively
const selection = await selectAdaptiveExercises(lessonId, userId, gradeLevel);

// Track for analytics
trackAdaptiveDifficulty(userId, lessonId, performance, selection);
```

---

## 🧪 Testing Checklist

### Before Each PR

- [ ] Unit tests pass: `npm test`
- [ ] No TypeScript errors: `npm run type-check`
- [ ] No linting errors: `npm run lint`
- [ ] Visual regression (if UI changes)
- [ ] Manual QA on key user flows
- [ ] Check feature flag configuration

### Sprint-Specific Tests

**Sprint 1:**
- [ ] Retry button removed, no console errors
- [ ] "Hvorfor?" button appears on correct answers
- [ ] Explanation modal displays correctly
- [ ] Analytics event fires on explanation view

**Sprint 2-3:**
- [ ] Learning days increment only once per day
- [ ] Week rollover resets weekly counter
- [ ] Skills awarded at 80% threshold
- [ ] No duplicate skills
- [ ] Skill celebration modal appears

**Sprint 4-5:**
- [ ] Prerequisites block access correctly
- [ ] Adaptive selection adjusts difficulty
- [ ] Performance analysis calculates correctly
- [ ] Break suggestion appears at right time

**Sprint 6:**
- [ ] Audio plays on button click
- [ ] Accessibility settings persist
- [ ] Graceful degradation in unsupported browsers

---

## 🚀 Deployment Checklist

### Before Deployment

- [ ] Code reviewed by peer
- [ ] All tests passing
- [ ] Feature flag created (if needed)
- [ ] Database migration tested on staging
- [ ] Rollback plan documented
- [ ] Success metrics defined
- [ ] Analytics events configured

### After Deployment

- [ ] Monitor error logs (first 30 minutes)
- [ ] Check analytics dashboard (first 24 hours)
- [ ] Review user feedback channels
- [ ] Compare metrics to baseline
- [ ] Document any issues found

---

## 📊 Success Metrics by Sprint

| Sprint | Key Metric | Target | How to Measure |
|--------|------------|--------|----------------|
| 1 | "Hvorfor?" view rate | 40-50% | Analytics: `explanation_viewed` events |
| 2-3 | Engagement increase | +10-15% | Daily active users, session duration |
| 2-3 | Learning days consistency | 60% at 4+ days/week | `learning_days_this_week` distribution |
| 4-5 | Completion rate (struggling) | +20% | Compare before/after adaptive |
| 6 | Audio usage (Grade 1) | 30-40% | `audio_narration_played` events |

---

## 🔧 Common Tasks

### Add a New Skill

```sql
INSERT INTO skills (
  skill_key, 
  display_name_da, 
  display_name_en, 
  grade_level, 
  category, 
  icon, 
  order_num
) VALUES (
  'new_skill_key',
  'Dansk navn',
  'English name',
  1,
  'Category',
  '🎯',
  100
);
```

### Link Skill to Lesson

```sql
INSERT INTO lesson_skills (lesson_id, skill_id, is_primary_skill)
VALUES (1, 1, true);
```

### Add Prerequisite

```sql
INSERT INTO lesson_prerequisites (
  lesson_id, 
  prerequisite_lesson_id, 
  minimum_score
) VALUES (2, 1, 70);
```

### Add Exercise Explanation

```sql
UPDATE exercises 
SET explanation_text = 'Fordi...'
WHERE id = 1;
```

---

## 🐛 Troubleshooting

### "Skills not appearing for user"

- Check: User completed lesson with 80%+ score?
- Check: `lesson_skills` mapping exists?
- Check: `user_skills` record created?
- Debug: `SELECT * FROM user_skills WHERE user_id = 'xxx';`

### "Prerequisite not blocking access"

- Check: `lesson_prerequisites` record exists?
- Check: User's score on prerequisite lesson?
- Check: RLS policies allowing read?
- Debug: `SELECT * FROM user_progress WHERE user_id = 'xxx' AND lesson_id = 1;`

### "Learning days not incrementing"

- Check: `hasPracticedToday()` logic (timezone issues?)
- Check: `incrementLearningDays()` called on completion?
- Check: Database update successful?
- Debug: `SELECT last_active_at, total_learning_days FROM profiles WHERE id = 'xxx';`

### "Adaptive difficulty not working"

- Check: Enough recent progress data? (needs 3+ lessons)
- Check: Exercises have `difficulty_level` set?
- Check: `analyzeUserPerformance()` returning expected values?
- Debug: Log `performance` and `selection` objects

---

## 📞 Quick Contacts

**Technical Issues:** Dev team Slack #mathlessons-dev  
**Database Questions:** Database admin  
**Pedagogical Questions:** Education team  
**Bug Reports:** GitHub Issues  
**Urgent Production Issues:** On-call dev (see runbook)

---

## 🔗 Important Links

- [Full Implementation Plan](PEDAGOGICAL_IMPLEMENTATION_PLAN.md)
- [Pedagogical Review Report](PEDAGOGICAL_REVIEW_REPORT.md)
- [Pedagogical Quick Reference](PEDAGOGICAL_IMPROVEMENTS_QUICK_REF.md)
- [Database Schema](supabase_schema.sql)
- [Testing Guide](TESTING_GUIDE.md)
- [Deployment Runbook](DEPLOYMENT_RUNBOOK.md) (if exists)

---

**REMEMBER:**
- ✅ Test locally before pushing
- ✅ Use feature flags for risky changes
- ✅ Monitor after deployment
- ✅ Document as you go
- ✅ Ask for help when stuck!

---

Last Updated: February 25, 2026  
Version: 1.0

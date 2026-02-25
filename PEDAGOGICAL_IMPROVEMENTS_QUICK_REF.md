# Pedagogical Improvements - Quick Reference
**Based on:** [PEDAGOGICAL_REVIEW_REPORT.md](PEDAGOGICAL_REVIEW_REPORT.md)  
**For:** GitHub Issue Creation & Sprint Planning

---

## 🎯 Top 5 Priority Improvements

### 1. ✅ QUICK WIN: Remove "Retry Lesson" Button (30 min)
- **File:** [src/components/exercise/CompletionScreen.tsx](src/components/exercise/CompletionScreen.tsx#L133-L143)
- **Impact:** Reduces perfectionism pressure ⭐⭐⭐⭐⭐
- **Change:** Delete `onRetryLesson` prop and button
- **Issue Label:** `pedagogy` `quick-win` `nordic-values`

---

### 2. 🔥 HIGH: Add "Hvorfor?" (Why?) Explanations (10 hrs)
- **Files:** 
  - [src/components/exercise/FeedbackOverlay.tsx](src/components/exercise/FeedbackOverlay.tsx)
  - [src/types/exercise.types.ts](src/types/exercise.types.ts)
  - Exercise data files
- **Impact:** Builds metacognition ⭐⭐⭐⭐⭐
- **Feature:** Optional button revealing why answer is correct
- **Issue Label:** `pedagogy` `feedback` `metacognition`

---

### 3. 🔥 HIGH: Replace Streak with "Learning Days" (8 hrs)
- **Files:**
  - [src/components/dashboard/WelcomeHeader.tsx](src/components/dashboard/WelcomeHeader.tsx#L50-L62)
  - [src/lib/utils.ts](src/lib/utils.ts)
  - [src/types/user.types.ts](src/types/user.types.ts#L370-L378)
  - Database: `profiles` table
- **Impact:** Reduces anxiety, supports self-paced learning ⭐⭐⭐⭐⭐
- **Change:** Cumulative "days practiced" vs. streak that resets
- **Issue Label:** `pedagogy` `motivation` `nordic-values`

---

### 4. 🔥 HIGH: Replace Points with Skills Mastered (12 hrs)
- **Files:**
  - [src/components/dashboard/WelcomeHeader.tsx](src/components/dashboard/WelcomeHeader.tsx)
  - [src/components/dashboard/QuickStats.tsx](src/components/dashboard/QuickStats.tsx)
  - Database schema
- **Impact:** Intrinsic motivation focus ⭐⭐⭐⭐⭐
- **Change:** Display "Skills Mastered: 8/15" vs "Points: 450"
- **Issue Label:** `pedagogy` `motivation` `intrinsic-learning`

---

### 5. 🔥 HIGH: Adaptive Difficulty & Prerequisites (18 hrs)
- **Files:**
  - Database: `lessons` table (add `prerequisite_lesson_ids`)
  - [src/app/grade/[grade]/lesson/[lessonId]/page.tsx](src/app/grade/[grade]/lesson/[lessonId]/page.tsx)
  - [src/components/dashboard/LessonCard.tsx](src/components/dashboard/LessonCard.tsx)
  - New: [src/lib/lesson-utils.ts](src/lib/lesson-utils.ts)
- **Impact:** ZPD alignment, prevents frustration ⭐⭐⭐⭐⭐
- **Feature:** Check prerequisites before lesson access + adaptive exercise selection
- **Issue Label:** `pedagogy` `adaptive-learning` `scaffolding`

---

## 📊 Implementation Roadmap

### Sprint 1 (Week 1) - Quick Wins
- [ ] #1: Remove retry button (0.5h)
- [ ] #2: Add "Hvorfor?" framework (10h)
- [ ] Testing (2h)

### Sprint 2-3 (Weeks 2-3) - Motivation Redesign  
- [ ] #4: Replace points with skills (12h)
- [ ] #3: Replace streak with learning days (8h)
- [ ] Context-aware feedback (8h)

### Sprint 4-5 (Weeks 4-5) - Adaptive Learning
- [ ] #5: Prerequisites + adaptive difficulty (18h)
- [ ] Age-adaptive lesson length (10h)
- [ ] Break suggestions (4h)

### Sprint 6 (Week 6) - Accessibility
- [ ] Audio narration (8h)
- [ ] Cognitive accessibility settings (8h)

---

## 🏷️ GitHub Issue Labels to Create

```
pedagogy (parent label)
├── pedagogy/quick-win
├── pedagogy/motivation
├── pedagogy/feedback
├── pedagogy/metacognition
├── pedagogy/scaffolding
├── pedagogy/accessibility
└── pedagogy/nordic-values
```

---

## 📈 Success Metrics

**Before Implementation (Baseline):**
- Lesson completion rate: TBD%
- Daily return rate: TBD%
- Avg time on task: TBD min
- Hint exploration: TBD%

**Target After Implementation:**
- Lesson completion: 85%+
- Daily return (without streak pressure): 60%+
- Time on task: +15-20%
- "Hvorfor?" exploration: 40-50%

---

## 🔗 Related Documents

- **Full Report:** [PEDAGOGICAL_REVIEW_REPORT.md](PEDAGOGICAL_REVIEW_REPORT.md)
- **Existing Plan:** [NORDIC_PEDAGOGY_IMPLEMENTATION_PLAN.md](NORDIC_PEDAGOGY_IMPLEMENTATION_PLAN.md)
- **Design Specs:** [NORDIC_DESIGN_INDEX.md](NORDIC_DESIGN_INDEX.md)

---

## 💡 Issue Template Example

```markdown
**Title:** [Pedagogy] Remove "Retry Lesson" Button to Reduce Perfectionism

**Labels:** `pedagogy`, `pedagogy/quick-win`, `pedagogy/nordic-values`

**Priority:** P0 (Critical)

**Estimated Effort:** 30 minutes

**Problem:**
"Gentag lektion" button on completion screen subtly suggests child's performance wasn't good enough, encouraging perfectionism over learning.

**Pedagogical Impact:**
- Violates Nordic "good enough" principle  
- Creates anxiety: "Did I not do well enough?"
- Undermines celebration of achievement

**Solution:**
Remove retry button from CompletionScreen component. Children can retry by navigating from dashboard (intentional friction).

**Files to Modify:**
- [ ] src/components/exercise/CompletionScreen.tsx (remove button + prop)
- [ ] ExerciseSessionContainer.tsx (remove handler if needed)

**Testing:**
- [ ] Visual regression test
- [ ] Verify completion flow still works
- [ ] Confirm navigation to dashboard

**Research:**
Implicit perfectionism messages reduce motivation (Flett et al., 2016). Nordic pedagogy emphasizes acceptance of "good enough" performance (Telhaug et al., 2006).

**See:** PEDAGOGICAL_REVIEW_REPORT.md Section 2.4
```

---

## 🧠 Key Pedagogical Principles (Reference)

1. **Growth Mindset** - Mistakes are learning opportunities
2. **Intrinsic Motivation** - Joy of learning > points/badges
3. **Self-Paced Learning** - No pressure, no anxiety
4. **Metacognition** - Understanding WHY, not just getting right answer
5. **Zone of Proximal Development** - Challenge fits current ability
6. **Universal Design for Learning** - Multiple ways to learn/show knowledge
7. **Nordic Values** - Tryghed (safety), fejlkultur (mistake culture), process > results

---

END OF QUICK REFERENCE

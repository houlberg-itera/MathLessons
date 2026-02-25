# Pedagogical Improvements - Sprint Tracker

**Progress tracking for 6-week implementation plan**

Last Updated: February 25, 2026  
[Full Plan](PEDAGOGICAL_IMPLEMENTATION_PLAN.md) | [Quick Ref](PEDAGOGICAL_IMPLEMENTATION_QUICK_REF.md)

---

## 📊 Overall Progress

**Status:** Not Started  
**Sprints Completed:** 0/6  
**Hours Completed:** 0/119.5 *(Updated: Issue #33 cancelled, -0.5h)*  
**Completion:** 0%

---

## Sprint 1: Quick Wins (Week 1)

**Dates:** ___________ to ___________  
**Effort:** 12 hours ~~(was 12.5h)~~  
**Status:** ⬜ Not Started

### 🎯 Sprint Goals

- Add metacognitive support framework
- Foundation for feedback improvements
- ~~Remove perfectionism triggers~~ (Issue #33 cancelled per client decision)

### ✅ Tasks

#### ~~Improvement 2.4: Remove "Retry Lesson" Button~~ - CANCELLED

**Status:** ❌ **CANCELLED - CLIENT DECISION**  
**Date Cancelled:** February 25, 2026

**Reason:** Client has decided to keep the retry button as a user choice feature. While the pedagogical expert recommended removal to reduce perfectionism pressure, the business decision is to maintain this feature for students who want to improve their performance.

**Pedagogical Trade-off Acknowledged:** The retry button may subtly reinforce perfectionism and fixed mindset, but client values user autonomy and choice. This is a business/product decision that overrides the pedagogical recommendation.

**Impact:** No development work required. Retry button remains in CompletionScreen.tsx.

---

#### Improvement 2.3: Add "Hvorfor?" Explanations (10h)

**Owner:** _________  
**Status:** ⬜ Not Started | ⬜ In Progress | ⬜ Done

**Database (1h):**
- [ ] Create migration: `20260225_add_exercise_explanations.sql`
- [ ] Add `explanation_text` column to `exercises` table
- [ ] Test migration on staging
- [ ] Run migration on production

**Types (0.5h):**
- [ ] Update `DbExercise` interface
- [ ] Update `Exercise` interface
- [ ] Add type conversion functions

**Components (4h):**
- [ ] Update `FeedbackOverlay.tsx` with "Hvorfor?" button
- [ ] Create `ExplanationModal.tsx` component
- [ ] Add animation for explanation reveal
- [ ] Add analytics tracking
- [ ] Style with Nordic design principles

**Translations (0.25h):**
- [ ] Add `whyButton: 'Hvorfor?'` to `da.ts`
- [ ] Add `understood: 'Forstået!'` to `da.ts`
- [ ] Add explanations section to translations

**Content (2.5h):**
- [ ] Write 10-15 sample explanations (Grade 1)
- [ ] Review explanations for clarity
- [ ] Create seed script: `seed-explanations.ts`
- [ ] Run seed script on staging
- [ ] Run seed script on production

**Analytics (1h):**
- [ ] Setup `explanation_viewed` event
- [ ] Setup `explanation_skipped` event
- [ ] Test analytics in dev environment
- [ ] Configure dashboard visualization

**Testing (1h):**
- [ ] Unit test: FeedbackOverlay with/without explanation
- [ ] Integration test: Exercise flow with explanation
- [ ] Visual test: Nordic design adherence
- [ ] Analytics test: Events fire correctly
- [ ] Mobile responsive test

**Deployment:**
- [ ] Code review completed
- [ ] Feature flag created: `SHOW_EXPLANATIONS`
- [ ] Deployed to staging
- [ ] Beta testing (5-10 users)
- [ ] Deployed to production (10% rollout)
- [ ] Monitor metrics for 48 hours
- [ ] Full rollout (100%)

**Notes:** ___________________________________________

---

#### Sprint 1 Testing & Review (2h)

- [ ] All unit tests passing
- [ ] All integration tests passing
- [ ] No TypeScript errors
- [ ] No linting errors
- [ ] Visual regression tests pass
- [ ] Performance benchmarks met
- [ ] Sprint review meeting held
- [ ] Retrospective completed
- [ ] Sprint 2 planning completed

---

### 📊 Sprint 1 Metrics

**Baseline (Before Sprint):**
- Lesson completion rate: ________%
- Average time on lesson: ________ min
- Student satisfaction: ________/10

**Target (After Sprint):**
- Explanation view rate: 40-50%
- No decrease in completion rate
- Positive user feedback

**Actual (Post-Deployment):**
- Explanation view rate: ________%
- Completion rate: ________%
- User feedback: ___________________________________________

---

## Sprint 2-3: Motivation Redesign (Weeks 2-3)

**Dates:** ___________ to ___________  
**Effort:** 28 hours  
**Status:** ⬜ Not Started

### 🎯 Sprint Goals

- Replace extrinsic motivation with intrinsic
- Skills system live for Grade 1
- Learning days replace streaks

### ✅ Tasks

#### Improvement 2.2: Replace Streak with Learning Days (8h)

**Owner:** _________  
**Status:** ⬜ Not Started | ⬜ In Progress | ⬜ Done

**Database (1.5h):**
- [ ] Create migration: `20260226_learning_days.sql`
- [ ] Add `total_learning_days` column
- [ ] Add `learning_days_this_week` column
- [ ] Add `week_start_date` column
- [ ] Add `use_streak_mode` column (optional)
- [ ] Migrate existing streak data
- [ ] Test migration on staging
- [ ] Run migration on production

**Types (0.5h):**
- [ ] Update `DbProfile` interface
- [ ] Update `UserProfile` interface
- [ ] Add `LearningDaysStats` interface

**Utilities (2h):**
- [ ] Create `src/lib/learning-days.ts`
- [ ] Implement `incrementLearningDays()`
- [ ] Implement `hasPracticedToday()`
- [ ] Implement `isNewWeek()`
- [ ] Implement `getLearningDaysStats()`
- [ ] Unit tests for all functions

**Components (2h):**
- [ ] Update `WelcomeHeader.tsx` to show learning days
- [ ] Update `QuickStats.tsx` to show weekly progress
- [ ] (Optional) Create `LearningModeSettings.tsx`
- [ ] Update styles for Nordic design

**Translations (0.5h):**
- [ ] Add learning days translations
- [ ] Update dashboard strings

**Testing (1.5h):**
- [ ] Test: Increment only once per day
- [ ] Test: Week rollover
- [ ] Test: Migration preserves data
- [ ] Integration test: Update on lesson completion
- [ ] Visual test: UI displays correctly

**Deployment:**
- [ ] Code review completed
- [ ] Feature flag: `USE_LEARNING_DAYS`
- [ ] A/B test setup (learning days vs streak)
- [ ] Deployed to staging
- [ ] Deployed to production (gradual rollout)
- [ ] Monitor engagement metrics

**Notes:** ___________________________________________

---

#### Improvement 2.1: Replace Points with Skills (12h)

**Owner:** _________  
**Status:** ⬜ Not Started | ⬜ In Progress | ⬜ Done

**Database (2h):**
- [ ] Create migration: `20260227_skills_system.sql`
- [ ] Create `skills` table
- [ ] Create `user_skills` table
- [ ] Create `lesson_skills` table
- [ ] Seed Grade 1 skills (10+ skills)
- [ ] Create indexes
- [ ] Test migration on staging
- [ ] Run migration on production

**Types (1h):**
- [ ] Create `src/types/skill.types.ts`
- [ ] Add skill interfaces
- [ ] Add conversion functions
- [ ] Update related types

**Utilities (2.5h):**
- [ ] Create `src/lib/skills.ts`
- [ ] Implement `awardSkill()`
- [ ] Implement `getSkillsForGrade()`
- [ ] Implement `groupSkillsByCategory()`
- [ ] Implement `calculateSkillProgress()`
- [ ] Implement `getRecentlyMasteredSkills()`
- [ ] Unit tests for all functions

**Components (4h):**
- [ ] Create `SkillsProgress.tsx` component
- [ ] Create `SkillCard.tsx` component
- [ ] Create `SkillMasteryModal.tsx` celebration
- [ ] Create `RecentSkillsCelebration.tsx`
- [ ] Update `WelcomeHeader.tsx` (replace points)
- [ ] Update `QuickStats.tsx`
- [ ] Style with Nordic design

**Integration (1.5h):**
- [ ] Update lesson completion to award skills
- [ ] Integrate celebration modal
- [ ] Setup analytics tracking

**Translations (0.5h):**
- [ ] Add skills translations

**Testing (2h):**
- [ ] Test: Skill awarded at 80% threshold
- [ ] Test: No duplicate skills
- [ ] Test: Skills progress calculates correctly
- [ ] Test: Celebration modal appears
- [ ] E2E test: Complete lesson → skill → celebration
- [ ] Visual tests

**Deployment:**
- [ ] Code review completed
- [ ] Feature flag: `SKILLS_SYSTEM`
- [ ] A/B test setup (skills vs points)
- [ ] Deployed to staging
- [ ] Deployed to production (gradual rollout)
- [ ] Monitor engagement comparison

**Notes:** ___________________________________________

---

#### Improvement 2.6: Context-Aware Feedback (8h)

**Owner:** _________  
**Status:** ⬜ Not Started | ⬜ In Progress | ⬜ Done

**Implementation:**
- [ ] Create `src/lib/feedback-generator.ts`
- [ ] Implement topic-specific feedback logic
- [ ] Update `FeedbackOverlay.tsx` to use contextual messages
- [ ] Add feedback templates to translations
- [ ] Unit tests
- [ ] Integration tests

**Content:**
- [ ] Write feedback for 5+ topics
- [ ] Peer review feedback quality

**Testing:**
- [ ] Test varied messages display
- [ ] Test no repetition within session
- [ ] Visual tests

**Deployment:**
- [ ] Code review completed
- [ ] Deployed to staging
- [ ] Deployed to production

**Notes:** ___________________________________________

---

#### Sprint 2-3 Testing & Review (8h)

- [ ] All tests passing
- [ ] A/B test results reviewed
- [ ] User feedback collected
- [ ] Sprint review meeting
- [ ] Retrospective
- [ ] Sprint 4 planning

---

### 📊 Sprint 2-3 Metrics

**Baseline:**
- Daily Active Users: ________
- Session duration: ________ min
- Return rate (7-day): ________%

**Target:**
- Engagement: +10-15%
- Learning days: 60% at 4+ days/week
- Skills mastery: Track progression

**Actual:**
- Daily Active Users: ________ (Change: ___%)
- Session duration: ________ min (Change: ___%)  
- Return rate: ________% (Change: ___%)
- Learning days consistency: ________%
- Avg skills mastered: ________ per student

---

## Sprint 4-5: Adaptive Learning (Weeks 4-5)

**Dates:** ___________ to ___________  
**Effort:** 36 hours  
**Status:** ⬜ Not Started

### 🎯 Sprint Goals

- Prerequisites prevent frustration
- Adaptive difficulty live
- Age-appropriate pacing

### ✅ Tasks

#### Improvement 2.5: Adaptive Difficulty (18h)

**Owner:** _________  
**Status:** ⬜ Not Started | ⬜ In Progress | ⬜ Done

**Phase 1: Prerequisites (6h):**

**Database:**
- [ ] Create migration: `20260301_lesson_prerequisites.sql`
- [ ] Create `lesson_prerequisites` table
- [ ] Seed sample prerequisites for Grade 1
- [ ] Test migration

**Types:**
- [ ] Add prerequisite types
- [ ] Add `LessonWithPrerequisites` interface

**Utilities:**
- [ ] Create `src/lib/lesson-prerequisites.ts`
- [ ] Implement `checkLessonPrerequisites()`
- [ ] Implement `getLessonsWithPrerequisiteStatus()`
- [ ] Unit tests

**Components:**
- [ ] Update `LessonCard.tsx` to show lock icon
- [ ] Create `PrerequisitesModal.tsx`
- [ ] Update lesson page with prerequisite check

**Testing:**
- [ ] Test prerequisite blocking
- [ ] Test unlocking after completion
- [ ] E2E test: Complete prereq → unlock

**Phase 2: Adaptive Selection (12h):**

**Database:**
- [ ] Add `difficulty_level` to exercises
- [ ] Update existing exercises with levels

**Types:**
- [ ] Add adaptive selection types
- [ ] Add performance analysis types

**Utilities:**
- [ ] Create `src/lib/adaptive-difficulty.ts`
- [ ] Implement `analyzeUserPerformance()`
- [ ] Implement `selectAdaptiveExercises()`
- [ ] Implement `ensureExerciseVariety()`
- [ ] Analytics tracking
- [ ] Unit tests

**Integration:**
- [ ] Update lesson page to use adaptive selection
- [ ] Show adaptive message to user
- [ ] Track selections for analytics

**Testing:**
- [ ] Test performance analysis
- [ ] Test difficulty filtering
- [ ] Test variety enforcement
- [ ] Integration tests

**Deployment:**
- [ ] Code review completed
- [ ] Feature flag: `ENABLE_ADAPTIVE_DIFFICULTY`
- [ ] Deployed to staging
- [ ] Deployed to production (gradual)
- [ ] Monitor completion rates by cohort

**Notes:** ___________________________________________

---

#### Improvement 2.7: Age-Adaptive Lesson Length (10h)

**Owner:** _________  
**Status:** ⬜ Not Started | ⬜ In Progress | ⬜ Done

**Database:**
- [ ] Add max exercises columns to lessons table
- [ ] Add `break_after_exercises` column
- [ ] Update lesson data with grade-specific counts

**Components:**
- [ ] Create `BreakSuggestion.tsx` component
- [ ] Update `ExerciseSessionContainer.tsx` with break logic
- [ ] Style break suggestion

**Data:**
- [ ] Adjust exercise counts per grade

**Testing:**
- [ ] Test break appears at right time
- [ ] Test continue/pause flows
- [ ] Visual tests

**Deployment:**
- [ ] Code review completed
- [ ] Deployed to staging
- [ ] Deployed to production
- [ ] Monitor session abandonment rates

**Notes:** ___________________________________________

---

#### Sprint 4-5 Testing & Review (4h)

- [ ] All tests passing
- [ ] Performance benchmarks met
- [ ] User feedback collected
- [ ] Sprint review meeting
- [ ] Retrospective
- [ ] Sprint 6 planning

---

### 📊 Sprint 4-5 Metrics

**Baseline:**
- Struggling student completion: ________%
- Advanced student engagement: ________%
- Session abandonment: ________%

**Target:**
- Struggling completion: +20%
- Break suggestion usage: 40-50%
- Prerequisites understood: 90%+

**Actual:**
- Struggling completion: ________% (Change: ___%)
- Advanced engagement: ________% (Change: ___%)
- Break usage: ________%
- Prerequisite clarity: User feedback ___________

---

## Sprint 6: Accessibility (Week 6)

**Dates:** ___________ to ___________  
**Effort:** 24 hours  
**Status:** ⬜ Not Started

### 🎯 Sprint Goals

- Audio narration for Grade 1
- Cognitive accessibility settings
- Inclusive learning environment

### ✅ Tasks

#### Improvement 3.1: Audio Narration (8h)

**Owner:** _________  
**Status:** ⬜ Not Started | ⬜ In Progress | ⬜ Done

**Components:**
- [ ] Create `src/hooks/useTextToSpeech.ts`
- [ ] Create `AudioNarration.tsx` component
- [ ] Add speaker icons to questions
- [ ] Add audio settings toggle
- [ ] Implement browser compatibility detection
- [ ] Graceful degradation for unsupported browsers

**Testing:**
- [ ] Test in multiple browsers
- [ ] Test Danish language support
- [ ] Test playback controls
- [ ] Test settings persistence

**Deployment:**
- [ ] Code review completed
- [ ] Feature flag: `ENABLE_AUDIO_NARRATION`
- [ ] Deployed to staging
- [ ] Deployed to production
- [ ] Monitor usage by grade

**Notes:** ___________________________________________

---

#### Improvement 4.4: Cognitive Accessibility (16h)

**Owner:** _________  
**Status:** ⬜ Not Started | ⬜ In Progress | ⬜ Done

**Components:**
- [ ] Create `AccessibilitySettings.tsx` panel
- [ ] Implement font switching (OpenDyslexic)
- [ ] Implement text spacing options
- [ ] Implement color overlay options
- [ ] Implement exercise count preferences
- [ ] Settings persistence

**Styling:**
- [ ] CSS for font variants
- [ ] CSS for spacing variants
- [ ] CSS for color overlays
- [ ] Ensure layout stability

**Testing:**
- [ ] Test all setting combinations
- [ ] Test settings persistence
- [ ] Test no layout breaks
- [ ] Accessibility audit (WCAG)

**Deployment:**
- [ ] Code review completed
- [ ] Deployed to staging
- [ ] Deployed to production
- [ ] Monitor settings usage

**Notes:** ___________________________________________

---

#### Sprint 6 Documentation & Polish (2h)

- [ ] Update README.md
- [ ] Document new features
- [ ] Create user guides
- [ ] Create parent communication materials
- [ ] Finalize analytics dashboard

---

#### Sprint 6 Review

- [ ] All tests passing
- [ ] Documentation complete
- [ ] User guides published
- [ ] Sprint review meeting
- [ ] Final retrospective
- [ ] Celebrate! 🎉

---

### 📊 Sprint 6 Metrics

**Baseline:**
- Grade 1 accessibility: ________%
- Settings usage: ________%

**Target:**
- Audio usage (Grade 1): 30-40%
- Accessibility settings: 10-15%

**Actual:**
- Audio usage: ________%
- Settings usage: ________%
- User feedback: ___________________________________________

---

## Sprint 7+: Advanced Features (Weeks 7-10)

**Status:** ⬜ Not Started

### Future Improvements

- [ ] **2.8** Spaced Repetition System (16h)
- [ ] **2.9** Mastery-Based Achievements (12h)
- [ ] **3.4** Growth Visualization (10h)
- [ ] **3.5** Parent Insight Dashboard (12h)
- [ ] **2.10** Self-Regulation Tools (14h)

**Total Effort:** ~64 hours

---

## 📊 Overall Success Metrics

### Progress Tracking

| Metric | Baseline | Target | Current | Status |
|--------|----------|--------|---------|--------|
| Lesson Completion | ___% | 85% | ___% | ⬜ |
| Engagement (DAU) | ___ | +10-15% | ___ | ⬜ |
| Session Duration | ___min | +15-20% | ___min | ⬜ |
| Return Rate (7d) | ___% | +12% | ___% | ⬜ |

### Feature Adoption

| Feature | Target Adoption | Current | Status |
|---------|----------------|---------|--------|
| "Hvorfor?" views | 40-50% | ___% | ⬜ |
| Learning days consistency | 60% at 4+ days | ___% | ⬜ |
| Skills vs Points preference | 70% prefer skills | ___% | ⬜ |
| Audio narration (Gr1) | 30-40% | ___% | ⬜ |
| Accessibility settings | 10-15% | ___% | ⬜ |

### User Satisfaction

| Metric | Baseline | Target | Current | Status |
|--------|----------|--------|---------|--------|
| Student satisfaction | ___/10 | 9.2/10 | ___/10 | ⬜ |
| Parent satisfaction | ___/10 | 9.0/10 | ___/10 | ⬜ |
| NPS Score | ___ | +20 | ___ | ⬜ |

---

## 🚨 Issues & Blockers

### Current Blockers

_None yet_

### Resolved Issues

_None yet_

---

## 📝 Sprint Notes

### Sprint 1 Notes

___________________________________________
___________________________________________
___________________________________________

### Sprint 2-3 Notes

___________________________________________
___________________________________________
___________________________________________

### Sprint 4-5 Notes

___________________________________________
___________________________________________
___________________________________________

### Sprint 6 Notes

___________________________________________
___________________________________________
___________________________________________

---

## ✅ Final Checklist

### Pre-Launch

- [ ] All 6 sprints completed
- [ ] All tests passing
- [ ] Documentation complete
- [ ] User guides published
- [ ] Analytics dashboard configured
- [ ] Feature flags configured
- [ ] Rollback procedures documented

### Launch

- [ ] Production deployment successful
- [ ] No critical errors in first 24h
- [ ] Metrics monitoring active
- [ ] User feedback collection active
- [ ] Communication sent to users

### Post-Launch

- [ ] Week 1 review completed
- [ ] Week 2 review completed
- [ ] Month 1 review completed
- [ ] Success metrics achieved
- [ ] Lessons learned documented
- [ ] Next iteration planned

---

**Last Updated:** February 25, 2026  
**Next Update:** ___________  
**Status:** ⬜ Not Started | ⬜ In Progress | ⬜ Complete

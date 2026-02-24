# Migration Review: Parent/Child to Direct Student Authentication

**Reviewer:** Technical Architect  
**Date:** February 23, 2026  
**Documents Reviewed:**
- STUDENT_AUTH_IMPLEMENTATION_PLAN.md (42+ file changes, 16-24 hour estimate)
- STUDENT_AUTH_UI_DESIGN.md (5 design docs, 4-step signup, Nordic design)
- STUDENT_AUTH_BEFORE_AFTER.md (Architecture comparison)
- Current codebase (migration 003 already deployed)

---

## APPROVAL STATUS

## ⚠️ **APPROVED WITH SIGNIFICANT CHANGES REQUIRED**

**Recommendation:** Do NOT proceed with implementation until critical issues are addressed.

**Required Actions Before Go:**
1. Fix time estimate (currently 50% underestimated)
2. Resolve email migration strategy
3. Add complete rollback plan
4. Update RLS migration scripts
5. Add data validation checkpoints
6. Clarify deployment strategy

---

## CRITICAL ISSUES (must fix)

### 🔴 ISSUE #1: Email Migration Strategy Incomplete

**Problem:** Child profiles currently have NO email addresses. Migration script shows:
```typescript
email: `child-${child.id}@temp.mathlessons.dk`  // Temporary email
```

**Risks:**
- Temporary emails prevent password resets
- Parents can't access accounts without email change
- No auth.users validation for temp emails
- Email confirmation flow will fail for temp emails
- Supabase may reject obviously fake emails

**Required Fix:**
```markdown
MUST HAVE before migration:
1. Pre-migration: Collect parent email for each child profile
2. Email strategy options:
   Option A: `{childname}.{familyname}@{parentemail}` (e.g., emma.smith@gmail.com)
   Option B: `{parentemail}+child{N}` (Gmail aliases, e.g., parent+child1@gmail.com)
   Option C: Require parents to provide unique email for each child pre-migration
3. Email verification plan (send magic link to parent?)
4. Handle edge cases:
   - Multiple children with same parent email
   - Parent email no longer valid
   - Parent refuses to provide child emails
```

**Impact:** HIGH - Migration will create unusable accounts without this

---

### 🔴 ISSUE #2: Foreign Key Migration Data Loss Risk

**Problem:** The plan references updating foreign keys but the current schema (migration 003) already has:
- `user_progress.child_profile_id` → `child_profiles(id)`
- `exercise_attempts.child_profile_id` → `child_profiles(id)`
- `user_achievements.child_profile_id` → `child_profiles(id)`

**Migration Plan Shows:**
```sql
ALTER TABLE user_progress RENAME COLUMN user_id TO child_profile_id;
```

**But Current Schema Already Has:** `child_profile_id` column!

**Risk:**
- Script assumes column is `user_id` but it's already `child_profile_id`
- Running migration will fail or skip critical FK updates
- Could lose progress data linkage

**Required Fix:**
```sql
-- MUST check current schema first!
-- Step 1: Verify what columns exist NOW
SELECT column_name, data_type 
FROM information_schema.columns 
WHERE table_name = 'user_progress';

-- Step 2: Conditional migration based on actual state
DO $$
BEGIN
  IF EXISTS (
    SELECT 1 FROM information_schema.columns 
    WHERE table_name = 'user_progress' 
    AND column_name = 'child_profile_id'
  ) THEN
    -- Column already renamed, update to user_id differently
    ALTER TABLE user_progress RENAME COLUMN child_profile_id TO user_id;
  END IF;
  
  -- Then update FK constraint
  ALTER TABLE user_progress DROP CONSTRAINT IF EXISTS user_progress_child_id_fkey;
  ALTER TABLE user_progress ADD CONSTRAINT user_progress_user_id_fkey 
    FOREIGN KEY (user_id) REFERENCES auth.users(id) ON DELETE CASCADE;
END $$;
```

**Impact:** CRITICAL - Could lose all student progress data

---

### 🔴 ISSUE #3: Missing Rollback Plan

**Problem:** Plan mentions "monitor for issues" but provides NO rollback strategy.

**What happens if:**
- Migration fails halfway through (100 children migrated, 50 pending)?
- Parent emails bounce (invalid addresses)?
- RLS policies block legitimate access?
- Production data corrupted?

**Required Fix:**

Add comprehensive rollback section:

```markdown
## ROLLBACK STRATEGY

### Pre-Migration Backup
1. Export ALL child_profiles to JSON
2. Export ALL user_progress, exercise_attempts, user_achievements
3. Backup Supabase auth.users table
4. Create database snapshot (point-in-time recovery)
5. Document current RLS policies
6. Store migration mapping (child_profile_id → new_user_id)

### Rollback Procedure (if migration fails)
1. **Immediate:** Put app in maintenance mode
2. **Data:** Restore database from snapshot
3. **Auth:** Delete all newly created auth.users (use migration mapping)
4. **Deploy:** Rollback to previous code version
5. **Verify:** Test with known accounts
6. **Communicate:** Email parents about delay
7. **Post-mortem:** Analyze failure, fix issues
8. **Timeline:** Complete rollback within 2 hours

### Point-of-No-Return Detection
- After 24 hours: Hard rollback too risky (parents already using new accounts)
- Solution: Keep old schema in read-only mode for 1 week
- Dual-write to both old and new tables during grace period
```

**Impact:** CRITICAL - No recovery plan if migration fails

---

### 🔴 ISSUE #4: RLS Policy Migration Incomplete

**Problem:** Plan mentions updating RLS policies but current schema has:
```sql
-- OLD: Parents can view own children
CREATE POLICY "Parents can view own children"
  ON child_profiles FOR SELECT
  USING (auth.uid() = parent_id);
```

**New plan needs:**
```sql
-- NEW: Users can view own profile
CREATE POLICY "Users can view own profile"
  ON user_profiles FOR SELECT
  USING (auth.uid() = user_id);
```

**But the plan FORGETS to update:**
- `user_progress` RLS policies (currently reference `child_profiles`)
- `exercise_attempts` RLS policies
- `user_achievements` RLS policies
- `lessons` and `exercises` (currently allow authenticated, but may need changes)

**Required Fix:**

```sql
-- COMPLETE RLS Migration Script

-- 1. Drop OLD policies
DROP POLICY IF EXISTS "Parents can view own children" ON child_profiles;
DROP POLICY IF EXISTS "Parents can create children" ON child_profiles;
DROP POLICY IF EXISTS "Parents can update own children" ON child_profiles;
DROP POLICY IF EXISTS "Parents can delete own children" ON child_profiles;

-- 2. Create NEW user_profiles policies
CREATE POLICY "Users can view own profile"
  ON user_profiles FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can update own profile"
  ON user_profiles FOR UPDATE
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own profile"
  ON user_profiles FOR INSERT
  WITH CHECK (auth.uid() = user_id);

-- 3. UPDATE user_progress policies (CRITICAL FIX)
DROP POLICY IF EXISTS "Users can view own progress" ON user_progress;
DROP POLICY IF EXISTS "Users can insert own progress" ON user_progress;
DROP POLICY IF EXISTS "Users can update own progress" ON user_progress;

CREATE POLICY "Users can view own progress"
  ON user_progress FOR SELECT
  USING (auth.uid() = user_id);  -- Now references auth.users directly

CREATE POLICY "Users can insert own progress"
  ON user_progress FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own progress"
  ON user_progress FOR UPDATE
  USING (auth.uid() = user_id);

-- 4. UPDATE exercise_attempts policies
DROP POLICY IF EXISTS "Users can view own attempts" ON exercise_attempts;
DROP POLICY IF EXISTS "Users can insert own attempts" ON exercise_attempts;

CREATE POLICY "Users can view own attempts"
  ON exercise_attempts FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own attempts"
  ON exercise_attempts FOR INSERT
  WITH CHECK (auth.uid() = user_id);

-- 5. UPDATE user_achievements policies
DROP POLICY IF EXISTS "Users can view own achievements" ON user_achievements;
DROP POLICY IF EXISTS "Users can unlock achievements" ON user_achievements;

CREATE POLICY "Users can view own achievements"
  ON user_achievements FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can unlock achievements"
  ON user_achievements FOR INSERT
  WITH CHECK (auth.uid() = user_id);
```

**Impact:** CRITICAL - Students won't see their data without proper RLS

---

### 🔴 ISSUE #5: Session Cleanup Not Addressed

**Problem:** Current implementation stores active child profile in session/localStorage:
```typescript
// Current pattern (from child-profile.ts and middleware)
localStorage.setItem('activeChildProfile', child.id);
```

**After migration:** This will be orphaned data causing bugs.

**Required Fix:**
```typescript
// Add to migration plan:
## Session Storage Cleanup

### Client-Side Cleanup Script
```typescript
// Run on first load after migration
function cleanupOldAuthSession() {
  // Remove old parent/child session keys
  localStorage.removeItem('activeChildProfile');
  localStorage.removeItem('parentId');
  localStorage.removeItem('selectedProfile');
  localStorage.removeItem('pinVerified');
  
  // Remove old cookies
  document.cookie = 'child-profile-id=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;';
  document.cookie = 'parent-session=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;';
  
  // Clear old Supabase session if needed
  // (Supabase handles this, but verify)
}
```

### Add to middleware.ts
```typescript
export async function middleware(request: NextRequest) {
  // ... existing auth check ...
  
  // Check for legacy session keys
  const hasLegacySession = request.cookies.has('child-profile-id');
  if (hasLegacySession && user) {
    // Clear legacy cookies
    const response = NextResponse.next();
    response.cookies.delete('child-profile-id');
    response.cookies.delete('parent-session');
    return response;
  }
}
```
```

**Impact:** HIGH - Users will see stale data/errors without cleanup

---

## WARNINGS (should fix)

### ⚠️ WARNING #1: Time Estimate 50% Too Low

**Current Estimate:** 16-24 hours (2-3 days)

**Realistic Estimate:** 40-60 hours (1-2 weeks)

**Missing from estimate:**
- Database migration script development & testing: +8 hours
- Email collection from parents (can't automate): +4 hours  
- RLS policy updates & testing: +6 hours
- Session cleanup implementation: +4 hours
- Migration dry-run testing: +8 hours
- Rollback procedure testing: +4 hours
- Production migration execution: +4 hours (off-hours deployment)
- Post-migration monitoring & bug fixes: +8 hours
- Documentation updates: +4 hours

**Breakdown by Phase:**

| Phase | Plan Says | Reality |
|-------|-----------|---------|
| Phase 1 (Foundation) | 4-6h | 12-16h |
| Phase 2 (Signup) | 6-8h | 8-10h |
| Phase 3 (Login) | 3-4h | 4-6h |
| Phase 4 (Navigation) | 3-4h | 4-6h |
| Phase 5 (Testing) | 2-3h | 6-8h |
| **Migration Work** | ❌ 0h | ✅ 12-16h |
| **TOTAL** | 18-25h | **46-62h** |

**Recommendation:** Budget 2 full weeks (10 working days) for safe implementation.

---

### ⚠️ WARNING #2: User Metadata vs user_profiles Table

**Current Plan:** Create separate `user_profiles` table

**Alternative Approach:** Use Supabase `auth.users.user_metadata` (JSONB)

**Comparison:**

| Aspect | user_profiles table | user_metadata |
|--------|-------------------|---------------|
| **Complexity** | Requires FK, RLS | Built-in |
| **Queries** | Need JOIN | Direct access |
| **Type Safety** | Full TypeScript | Partial |
| **Migration** | Must create table | Just update JSON |
| **Performance** | Slightly slower (JOIN) | Faster (no JOIN) |
| **Schema Evolution** | Need migrations | Just add fields |
| **Best Practice** | Supabase recommends table | For simple cases only |

**Recommendation:**
- Current plan (separate table) is CORRECT for this use case
- Would only use user_metadata if we had <5 fields
- We have: display_name, avatar_id, current_grade_id, last_grade_id (4 fields - borderline)
- But we'll likely add more: points, streak_days, preferences, etc.
- **KEEP the user_profiles table approach**

**However:** Consider renaming to `student_profiles` for clarity?

---

### ⚠️ WARNING #3: Translation Loading Not Specified

**Problem:** Design shows all Danish translations but doesn't specify:
- Client-side vs server-side rendering
- Translation bundle size
- Loading strategy
- Fallback behavior

**Required Clarification:**
```typescript
// Where should translations live?

// Option A: Server Component (recommended)
import { getTranslations } from '@/i18n/server';

export default async function SignupPage() {
  const t = await getTranslations('auth.signup');
  return <SignupStep1 translations={t} />;
}

// Option B: Client Component  
'use client';
import { useTranslations } from '@/i18n/hooks';

export default function SignupPage() {
  const t = useTranslations('auth.signup');
  // ...
}
```

**Recommendation:** Use Server Components for initial render, Client Components for dynamic forms.

---

### ⚠️ WARNING #4: No Data Validation Checkpoints

**Problem:** Migration script has no intermediate validation.

**Add Validation Steps:**

```typescript
// Migration Script with Validation Checkpoints

async function migrateWithValidation() {
  // CHECKPOINT 1: Pre-migration counts
  const counts = await validatePreMigration();
  console.log('Pre-migration validation:', counts);
  /*
  {
    totalChildProfiles: 150,
    profilesWithProgress: 120,
    totalProgressRecords: 450,
    totalAttempts: 1200,
    totalAchievements: 80
  }
  */
  
  // CHECKPOINT 2: Email validation
  const emailCheck = await validateEmails();
  if (emailCheck.invalid.length > 0) {
    throw new Error(`Invalid emails for ${emailCheck.invalid.length} profiles`);
  }
  
  // CHECKPOINT 3: Migrate in batches
  const batchSize = 10;
  for (let i = 0; i < children.length; i += batchSize) {
    const batch = children.slice(i, i + batchSize);
    await migrateBatch(batch);
    
    // Validate batch
    const batchValid = await validateBatch(batch);
    if (!batchValid) {
      await rollbackBatch(batch);
      throw new Error(`Batch ${i}-${i+batchSize} failed validation`);
    }
  }
  
  // CHECKPOINT 4: Post-migration counts
  const finalCounts = await validatePostMigration();
  console.log('Post-migration validation:', finalCounts);
  
  // CHECKPOINT 5: Data integrity check
  if (finalCounts.totalProgressRecords !== counts.totalProgressRecords) {
    throw new Error('Progress data count mismatch!');
  }
  
  // CHECKPOINT 6: Spot check random accounts
  await spotCheckAccounts(10);
}

async function validatePreMigration() {
  const { count: profiles } = await supabase
    .from('child_profiles')
    .select('*', { count: 'exact', head: true });
    
  const { count: progress } = await supabase
    .from('user_progress')
    .select('*', { count: 'exact', head: true });
    
  // ... etc
  
  return { totalChildProfiles: profiles, totalProgressRecords: progress };
}
```

**Impact:** MEDIUM - Increases confidence in migration

---

### ⚠️ WARNING #5: Middleware Redirect Logic Incomplete

**Current middleware:**
```typescript
// Protected routes that require parent authentication
const protectedRoutes = ['/grade', '/grade-select', '/profile', '/parent', '/auth/select-profile'];
```

**After migration, these routes need updates:**
- ❌ Remove: `/parent`, `/auth/select-profile`, `/auth/create-profile`
- ✅ Add: `/signup`, `/settings` (if we add it)
- ⚠️ Update: Redirect logic for authenticated users

**Required Fix:**
```typescript
export async function middleware(request: NextRequest) {
  const { data: { user } } = await supabase.auth.getUser();
  const pathname = request.nextUrl.pathname;

  // Public routes (no auth required)
  const publicRoutes = ['/', '/login', '/signup'];
  const isPublic = publicRoutes.includes(pathname);

  // Protected routes (require auth)
  const protectedRoutes = ['/grade', '/grade-select', '/settings', '/lesson'];
  const isProtected = protectedRoutes.some(route => pathname.startsWith(route));

  // Redirect unauthenticated users from protected routes
  if (isProtected && !user) {
    const url = request.nextUrl.clone();
    url.pathname = '/login';
    url.searchParams.set('redirect', pathname);
    return NextResponse.redirect(url);
  }

  // Redirect authenticated users from login/signup to grade-select or last grade
  if (user && (pathname === '/login' || pathname === '/signup')) {
    // Get user profile to check last_grade_id
    const { data: profile } = await supabase
      .from('user_profiles')
      .select('last_grade_id')
      .eq('user_id', user.id)
      .single();
    
    const url = request.nextUrl.clone();
    if (profile?.last_grade_id) {
      url.pathname = `/grade/${profile.last_grade_id}`;
    } else {
      url.pathname = '/grade-select';
    }
    return NextResponse.redirect(url);
  }

  return NextResponse.next();
}
```

---

## SUGGESTIONS (nice to have)

### 💡 SUGGESTION #1: Add Password Strength Indicator

**Current Design:** Shows "Mindst 8 tegn" hint

**Enhancement:**
```tsx
<PasswordInput
  value={password}
  onChange={setPassword}
  showStrengthIndicator  // NEW
/>

// Visual feedback:
// Weak:   ▓░░░ (red)
// Fair:   ▓▓░░ (orange)
// Good:   ▓▓▓░ (yellow)
// Strong: ▓▓▓▓ (green)
```

**Why:** Encourages stronger passwords, reduces support tickets

---

### 💡 SUGGESTION #2: Add Progressive Profile Completion

**Current:** All 4 signup steps required

**Enhancement:** Allow skipping grade selection initially
```typescript
// Step 4: Make grade optional
<GradeSelector 
  onSelect={(grade) => completeSignup(grade)}
  onSkip={() => completeSignup(null)}  // NEW
/>

// Then redirect to grade-select page
// User can choose grade when ready to learn
```

**Why:** Reduces signup friction, increases completion rate

**Trade-off:** Adds complexity (what if user_profiles.current_grade_id is null?)

---

### 💡 SUGGESTION #3: Add Signup Analytics

Track drop-off rates at each step:

```typescript
// Add to signup context
const trackSignupStep = (step: number, action: 'view' | 'complete' | 'abandon') => {
  // Send to analytics
  analytics.track('signup_step', {
    step,
    action,
    timestamp: Date.now(),
  });
};

// Use to optimize:
// - If 50% drop at step 2 → simplify name input
// - If 30% drop at step 3 → add avatar preview
// - If 20% drop at step 4 → make grade optional
```

**Why:** Data-driven improvements to signup flow

---

### 💡 SUGGESTION #4: Add "Remember Me" Actually Works

**Current Design:** Shows checkbox but implementation unclear

**Required Implementation:**
```typescript
// Update Supabase session based on "Remember Me"
const { data, error } = await supabase.auth.signInWithPassword({
  email,
  password,
  options: {
    persistSession: rememberMe,  // Use checkbox value
  },
});

// If rememberMe = true: Session persists 7 days
// If rememberMe = false: Session expires on browser close
```

**Also update:** Cookie settings in middleware

---

### 💡 SUGGESTION #5: Add Social Login (Future)

**Not for initial launch**, but plan for it:

```typescript
// Reserve space in user_profiles schema
CREATE TABLE user_profiles (
  -- ... existing columns ...
  auth_provider TEXT DEFAULT 'email',  // 'email' | 'google' | 'apple'
  provider_id TEXT,  // Google ID, Apple ID, etc.
  -- ...
);

// Then add to login page later:
<div className="flex gap-4 mt-6">
  <GoogleLoginButton />
  <AppleLoginButton />
</div>
```

**Why:** Popular request for educational apps (easier for young students)

---

## RECOMMENDED CHANGES TO PLAN

### 📝 Change #1: Add Pre-Migration Parent Communication

```markdown
## NEW SECTION: Parent Preparation (BEFORE Phase 1)

### Timeline: 2 weeks before migration

1. **Week -2: Initial announcement**
   - Email to all parents: "MathLessons is improving!"
   - Explain what's changing (simpler login)
   - WHY it's better (faster for kids)
   - Ask parents to verify/update email addresses

2. **Week -1: Email collection**
   - Send form: "Provide email for each child"
   - Validate emails (not typos)
   - Handle edge cases (siblings, no email, bounced email)
   
3. **Day -3: Final warning**
   - "Migration happening this weekend"
   - Remind parents to check email for new logins
   - Support email address for issues

4. **Day 0: Migration day**
   - Maintenance mode: 2am-6am (low traffic)
   - Run migration
   - Send credentials to parents
   
5. **Day +1: Monitor & support**
   - High support availability
   - Monitor error logs
   - Quick fixes for common issues
```

---

### 📝 Change #2: Revise Phase 1 Timeline

**OLD:**
```
Phase 1: Foundation (4-6 hours)
- 1.1 Database Schema: 2h
- 1.2 Translations: 1h
- 1.3 Shared Components: 3h
```

**NEW:**
```
Phase 1: Foundation (12-16 hours)
- 1.1 Database Schema Design: 2h
- 1.2 Migration Script Development: 6h
  - Write migration SQL
  - Add validation checkpoints
  - Test on copy of production data
  - Test rollback procedure
- 1.3 RLS Policy Updates: 2h
- 1.4 Translations: 1h
- 1.5 Shared Components: 3h
```

---

### 📝 Change #3: Add Data Migration Phase

```markdown
## NEW: Phase 0: Data Migration (8-12 hours)

**Must complete BEFORE Phase 1 code changes**

### 0.1 Preparation
- [ ] Create production database fork
- [ ] Export all child_profiles to JSON backup
- [ ] Export all progress data with child_profile_id mappings
- [ ] Create rollback snapshot

### 0.2 Email Collection
- [ ] Send email form to all parents (manual process)
- [ ] Collect & validate emails for each child
- [ ] Store mapping: child_profile_id → email
- [ ] Handle edge cases (no email, bounced, duplicate)

### 0.3 Dry Run
- [ ] Run migration on forked database
- [ ] Validate data integrity
- [ ] Test rollback
- [ ] Time the migration (must complete in <2 hours)
- [ ] Fix any issues
- [ ] Re-test until perfect

### 0.4 Production Migration (Off-hours)
- [ ] Put app in maintenance mode (2am Saturday)
- [ ] Run migration script with validation
- [ ] Verify all data migrated correctly
- [ ] Test random accounts (spot check)
- [ ] Remove maintenance mode
- [ ] Monitor for 24 hours

### 0.5 Post-Migration Cleanup
- [ ] Mark child_profiles table as deprecated (don't drop yet!)
- [ ] Keep for 1 week for emergency rollback
- [ ] After 1 week: Archive and drop table
```

---

### 📝 Change #4: Update Success Criteria

**OLD:**
```
- [ ] New student can sign up in <2 minutes
- [ ] Returning student can log in in <10 seconds
```

**NEW (More Specific):**
```
SUCCESS CRITERIA:

Functional:
- [ ] New student completes all 4 signup steps in <90 seconds
- [ ] Email validation catches invalid emails
- [ ] Password validation enforces 8+ characters
- [ ] Display name accepts emoji and Danish characters (æ, ø, å)
- [ ] Avatar selection saves correctly
- [ ] Grade selection redirects to correct dashboard
- [ ] Returning student logs in in <8 seconds
- [ ] "Remember me" persists session for 7 days
- [ ] Session expires correctly when unchecked
- [ ] Forgot password sends reset email

Data Integrity:
- [ ] All child profile data migrated
- [ ] Zero data loss (progress, attempts, achievements)
- [ ] Foreign keys correctly updated
- [ ] RLS policies allow correct access
- [ ] No orphaned records

Performance:
- [ ] Signup page loads in <1 second
- [ ] Login page loads in <1 second
- [ ] Form submissions respond in <300ms
- [ ] API endpoints respond in <500ms
- [ ] Database queries use indexes (explain plan)

Accessibility:
- [ ] Keyboard navigation works (Tab, Enter, Escape)
- [ ] Screen reader announces form errors
- [ ] Color contrast meets WCAG AA (4.5:1)
- [ ] Touch targets are 44px+ on mobile
- [ ] Focus indicators visible

Security:
- [ ] Passwords hashed with bcrypt
- [ ] RLS prevents cross-user data access
- [ ] SQL injection prevented (parameterized queries)
- [ ] XSS prevented (sanitized inputs)
- [ ] CSRF protected (Supabase handles)
- [ ] Rate limiting on login/signup (Supabase handles)
```

---

## RECOMMENDED CHANGES TO DESIGN

### 🎨 Change #1: Add Loading States to All Designs

**Current Design:** Shows static screens only

**Missing:** Loading states for:
- Initial auth check (landing page)
- Form submission (signup/login)
- Redirect after signup
- Session restoration

**Add to design spec:**
```tsx
// Signup Step 1 - Submitting state
<PrimaryButton loading={isSubmitting} disabled={!isValid}>
  {isSubmitting ? (
    <>
      <Spinner className="mr-2" />
      Opretter konto...
    </>
  ) : (
    'Næste'
  )}
</PrimaryButton>

// Login - Submitting state
<PrimaryButton loading={isLoggingIn}>
  {isLoggingIn ? 'Logger ind...' : 'Log ind'}
</PrimaryButton>
```

---

### 🎨 Change #2: Add Error States to Form Inputs

**Current Design:** Shows error text below inputs

**Enhancement:** Add visual error indicators
```tsx
<FormInput
  label="Email"
  value={email}
  onChange={setEmail}
  error={emailError}
  className={emailError ? 'border-red-500' : 'border-gray-300'}  // Visual feedback
/>

// Error message styling
{emailError && (
  <p className="text-sm text-red-600 mt-1 flex items-center">
    <ErrorIcon className="w-4 h-4 mr-1" />
    {emailError}
  </p>
)}
```

---

### 🎨 Change #3: Add Success Confirmation

**Current Design:** Signup step 4 → redirect to dashboard

**Enhancement:** Add success screen
```tsx
// After signup completion, before redirect:
<SuccessScreen>
  <CheckmarkAnimation />  // Animated green checkmark
  <h2>Velkommen, {displayName}! 🎉</h2>
  <p>Din konto er klar. Lad os starte med at lære matematik!</p>
  {/* Auto-redirect after 2 seconds */}
</SuccessScreen>
```

**Why:** Provides psychological closure, feels more complete

---

### 🎨 Change #4: Specify Mobile Keyboard Types

**Current Design:** Generic input fields

**Enhancement:** Use HTML5 input types
```tsx
// Email input
<input
  type="email"  // Shows @ key on mobile keyboard
  inputMode="email"
  autoComplete="email"
/>

// Password input
<input
  type="password"
  autoComplete="new-password"  // For signup
  autoComplete="current-password"  // For login
/>

// Display name input
<input
  type="text"
  inputMode="text"
  autoCapitalize="words"  // Capitalize first letter
/>
```

---

## FINAL RECOMMENDATIONS

### Deployment Strategy

**RECOMMENDED: Phased Rollout (Option B with modifications)**

```
Week 0: Preparation
├─ Send parent communications
├─ Collect emails for all children
├─ Complete code development
├─ Test on staging with production data copy
└─ Prepare rollback scripts

Week 1: Soft Launch
├─ Friday 11pm: Deploy new code (feature-flagged OFF)
├─ Saturday 2am: Run migration on 10 test accounts
├─ Saturday 8am: Monitor test accounts for issues
├─ Sunday: If successful, proceed. If issues, rollback.
└─ Monday: Fix any issues found

Week 2: Beta Rollout
├─ Monday: Enable for 20% of users (feature flag)
├─ Tuesday-Thursday: Monitor error logs, support tickets
├─ Friday: Review metrics (signup completion, login success)
└─ Weekend: Adjust based on feedback

Week 3: Full Rollout
├─ Monday: Enable for 60% of users
├─ Wednesday: Enable for 90% of users
├─ Friday: Enable for 100% of users
└─ Weekend: Final monitoring

Week 4: Cleanup
├─ Monday: Archive child_profiles table (don't drop!)
├─ Wednesday: Remove old auth code
├─ Friday: Remove feature flags
└─ Done!
```

**Why Phased:**
- Low risk (can rollback at any point)
- Catch issues with small user group first
- Build confidence before full rollout
- Easier to support small groups

**Trade-offs:**
- Takes 4 weeks instead of 1 day
- More complex (two systems running in parallel)
- Requires feature flags in code

---

### Testing Requirements

**Before Production Deployment:**

```
MUST PASS ALL TESTS:

Unit Tests:
- [ ] Email validation (valid, invalid, edge cases)
- [ ] Password validation (length, complexity)
- [ ] Display name validation (length, characters, emoji)
- [ ] PIN removal (no legacy code remaining)
- [ ] RLS policies (cannot query other users' data)

Integration Tests:
- [ ] Complete signup flow (all 4 steps)
- [ ] Login with valid credentials
- [ ] Login with invalid credentials
- [ ] Session persistence (remember me)
- [ ] Session expiration (no remember me)
- [ ] Redirect logic (logged in/logged out)
- [ ] Grade selection updates profile
- [ ] Dashboard shows correct grade

Migration Tests (on copy of production):
- [ ] All child profiles migrated
- [ ] All progress data linked correctly
- [ ] All attempts data linked correctly
- [ ] All achievements linked correctly
- [ ] Email validation (no invalid emails)
- [ ] Data counts match (before/after)
- [ ] Rollback script works
- [ ] Re-migration after rollback works

Performance Tests:
- [ ] Page load <1s (Lighthouse score >90)
- [ ] Form submission <300ms
- [ ] Database queries <100ms
- [ ] Handles 100 concurrent signups
- [ ] Handles 500 concurrent logins

Security Tests:
- [ ] Cannot access other users' data
- [ ] SQL injection prevented
- [ ] XSS prevented
- [ ] CSRF tokens valid
- [ ] Password hashing verified
- [ ] Session token rotation works

Accessibility Tests:
- [ ] Keyboard navigation works
- [ ] Screen reader compatible (NVDA, JAWS)
- [ ] Color contrast >4.5:1
- [ ] Touch targets >44px
- [ ] No WCAG violations

Browser Tests:
- [ ] Chrome (desktop + mobile)
- [ ] Safari (desktop + iOS)
- [ ] Firefox (desktop)
- [ ] Edge (desktop)
- [ ] Samsung Internet (Android tablets)

Manual Tests:
- [ ] Parent completes full flow (signup → lesson)
- [ ] Teacher completes full flow
- [ ] Child (age 6) can use without help
- [ ] Child (age 11) can use without help
- [ ] Password reset email works
- [ ] Support can help locked-out users
```

---

### Rollback Approach

**3-Tier Rollback Strategy:**

```
TIER 1: Quick Rollback (0-24 hours post-migration)
├─ Trigger: >5% login failure rate OR data loss detected
├─ Action: Immediate maintenance mode → restore DB snapshot → deploy old code
├─ Time: 30 minutes
└─ Impact: <1 hour downtime

TIER 2: Partial Rollback (24-72 hours post-migration)
├─ Trigger: >10% support tickets OR major UX issues
├─ Action: Feature flag OFF → dual-system (new accounts keep new system, old accounts use old)
├─ Time: 2 hours
└─ Impact: No downtime, but complexity increases

TIER 3: Data Preservation Rollback (72+ hours post-migration)
├─ Trigger: Critical data loss discovered late
├─ Action: Cannot restore snapshot (too old). Manual data merge required.
├─ Time: 1-2 days
└─ Impact: Significant support burden, possible data loss

POINT OF NO RETURN: 1 week post-migration
├─ After 1 week: Delete old child_profiles table
├─ After that: Full rollback impossible
└─ Only forward fixes possible
```

**Rollback Decision Matrix:**

| Issue | Severity | Rollback? | Alternative |
|-------|----------|-----------|-------------|
| 100% login failures | CRITICAL | YES (Tier 1) | - |
| 50% login failures | HIGH | YES (Tier 1) | - |
| 10% login failures | MEDIUM | NO | Hot-fix specific issue |
| Data loss (any amount) | CRITICAL | YES (Tier 1) | - |
| Slow performance | MEDIUM | NO | Optimize queries |
| UI bugs | LOW | NO | Deploy fix |
| Missing translations | LOW | NO | Add translations |
| 1-2 parent complaints | LOW | NO | Support handles |
| 20+ parent complaints | HIGH | MAYBE (Tier 2) | Assess root cause |

---

### Go/No-Go Criteria

**Launch Decision Meeting: Day before migration**

**GO Decision requires ALL of these:**
- ✅ All critical issues in this review are resolved
- ✅ All unit tests passing (100%)
- ✅ All integration tests passing (100%)
- ✅ Migration tested successfully on production data copy
- ✅ Rollback tested successfully
- ✅ All parent emails collected and validated
- ✅ Support team trained on new flow
- ✅ Monitoring dashboards configured
- ✅ Communication emails drafted and scheduled
- ✅ Emergency contact list prepared (on-call engineers)
- ✅ Migration time <2 hours (proven in dry run)
- ✅ Zero data loss in dry run
- ✅ Database snapshot created (backup)
- ✅ Senior engineer available for migration execution
- ✅ Product manager approval
- ✅ CTO approval

**NO-GO triggers (any of these):**
- ❌ Any critical issue unresolved
- ❌ >5% test failures
- ❌ Migration takes >3 hours in dry run
- ❌ Data loss in dry run
- ❌ Rollback test failed
- ❌ Major bugs found in last 48 hours
- ❌ <90% parent emails collected
- ❌ Support team not ready
- ❌ Weekend unavailable (low traffic needed)
- ❌ Key engineer unavailable
- ❌ Major holiday weekend (avoid support issues)

---

## SUMMARY

### Critical Path (must fix before implementation)

1. **Email Migration Strategy** (📅 1 week)
   - Collect parent emails for all children
   - Validate emails
   - Store mapping

2. **Complete Migration Scripts** (📅 3 days)
   - Fix FK migration (check current schema)
   - Add validation checkpoints
   - Add rollback procedure
   - Test on production data copy

3. **Update RLS Policies** (📅 1 day)
   - Write complete RLS migration
   - Test policies thoroughly
   - Document policy logic

4. **Session Cleanup** (📅 1 day)
   - Remove legacy localStorage keys
   - Update middleware
   - Clear old cookies

5. **Dry Run Testing** (📅 2 days)
   - Run full migration on copy
   - Validate data integrity
   - Test rollback
   - Time the process

**TOTAL PREP TIME: 2-3 weeks** (not 2-3 days!)

---

### Risk Level

**Overall Risk: MEDIUM-HIGH**

**Mitigated by:**
- ✅ Comprehensive validation checkpoints
- ✅ Phased rollout
- ✅ Tested rollback plan
- ✅ Clear go/no-go criteria

**Still risky:**
- ⚠️ Complex data migration (many-to-many becomes one-to-one)
- ⚠️ Email collection requires parent cooperation
- ⚠️ Session cleanup may have edge cases
- ⚠️ New auth flow may confuse existing users

---

### Recommended Next Steps

1. **Review Meeting** (📅 Tomorrow)
   - Discuss this review with team
   - Assign owners to each critical issue
   - Set deadlines

2. **Go/No-Go Decision** (📅 In 3 weeks)
   - After all prep work complete
   - Use criteria above

3. **Migration Window** (📅 In 4 weeks, if GO)
   - Saturday 2am-6am
   - Low traffic period
   - Engineer on-call

4. **Post-Migration** (📅 Following week)
   - High support availability
   - Daily monitoring
   - Quick hot-fixes if needed

---

**FINAL VERDICT: This is a solid plan that needs significant refinement before execution. The design is excellent, but the implementation underestimates complexity. Budget 4-6 weeks total, not 2-3 days.**

---

**Questions? Contact the reviewer before proceeding.**

📧 technical-architect@mathlessons.dk  
🔒 Confidential - Internal Use Only  
📅 Valid until: March 9, 2026

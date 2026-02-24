# Progress Tracking System - GitHub Issues

## Issue #1: Fix Database Schema Migration Conflicts for user_progress Table

### Priority
**CRITICAL** - Blocks entire progress system

### Problem Description
The `user_progress` table has conflicting schema definitions between the base schema file and migrations. The original schema defines `user_id`, but migration `003_child_profiles.sql` renames it to `child_profile_id`. This mismatch causes all progress save operations to fail with "column does not exist" errors.

### Root Cause
- `supabase/supabase_schema.sql` (line 110) defines: `user_id UUID NOT NULL REFERENCES profiles(id)`
- `supabase/migrations/003_child_profiles.sql` (line 81) renames: `ALTER TABLE user_progress RENAME COLUMN user_id TO child_profile_id`
- Inconsistency between base schema and migrations creates uncertainty about actual database state
- RLS policies in base schema still reference `user_id`, but migration updates them to use `child_profile_id`

### Files Affected
- `supabase/supabase_schema.sql` (lines 110, 154-163)
- `supabase/migrations/003_child_profiles.sql` (lines 81-104)
- All RLS policies for `user_progress` table

### Technical Specifications

1. **Verify Current Database State**
   - Run query to check actual column name in production database: `SELECT column_name FROM information_schema.columns WHERE table_name = 'user_progress'`
   - Document which schema is actually active

2. **Update Base Schema File**
   - Modify `supabase/supabase_schema.sql` line 110 to use `child_profile_id` instead of `user_id`
   - Update foreign key reference to point to `child_profiles(id)` instead of `profiles(id)`
   - Update all RLS policies (lines 154-163) to use `child_profile_id`

3. **Verify Migration Consistency**
   - Ensure `003_child_profiles.sql` migration correctly handles both scenarios:
     - Fresh database: creates table with `child_profile_id` directly
     - Existing database: renames `user_id` to `child_profile_id`
   - Add idempotent checks (e.g., `ALTER TABLE ... RENAME COLUMN IF EXISTS`)

4. **Update API to Match Final Schema**
   - Confirm `src/app/api/user-progress/route.ts` uses `child_profile_id` (already correct at lines 70-73)

### Acceptance Criteria
- [ ] Base schema file (`supabase_schema.sql`) uses `child_profile_id` with correct foreign key to `child_profiles(id)`
- [ ] All RLS policies reference `child_profile_id` consistently
- [ ] Migration `003_child_profiles.sql` is idempotent and handles both fresh and existing databases
- [ ] Can successfully execute: `INSERT INTO user_progress (child_profile_id, lesson_id, score) VALUES (...)` 
- [ ] RLS policies correctly filter by `child_profile_id`
- [ ] No schema-related errors in Supabase logs

### Dependencies
- **Blocks**: Issues #2, #3, #4, #5 (all progress functionality depends on correct schema)
- **Requires**: None (must be fixed first)

### Notes
- After fixing, run `node scripts/check-schema.js` to verify consistency
- May need to coordinate with database admin if production already has data
- Consider adding schema validation to CI/CD pipeline

---

## Issue #2: Implement Server-Side Child Profile Selection Mechanism

### Priority
**CRITICAL** - Required for server-side progress queries

### Problem Description
Server Components in grade dashboard pages cannot determine which child profile's progress to display. The current implementation stores `selectedChildId` in browser `sessionStorage`, which is completely inaccessible to Server Components running on the server.

### Root Cause
- `src/lib/auth/child-profile.ts` (line 194) uses `sessionStorage.getItem('selectedChildId')`
- `sessionStorage` is a browser-only API (requires `window` object)
- Server Components execute on server where `window` is `undefined`
- No mechanism exists to pass selected child context from client to server

### Files Affected
- `src/lib/auth/child-profile.ts` (line 194)
- `src/app/grade/[grade]/page.tsx` (server component, needs child context)
- `src/app/grade/1/page.tsx` (server component, needs child context)

### Technical Specifications

1. **Implement Cookie-Based Child Selection**
   - Create utility function to set child selection in HTTP-only cookie
   - Cookie name: `selected_child_id`
   - Set cookie when user selects child profile (client-side action)
   - Cookie should be httpOnly: false (needs client-side read), secure: true, sameSite: 'lax'

2. **Create Server-Side Helper Function**
   ```typescript
   // src/lib/auth/server-child-profile.ts
   import { cookies } from 'next/headers'
   
   export async function getSelectedChildId(): Promise<string | null> {
     const cookieStore = cookies()
     return cookieStore.get('selected_child_id')?.value || null
   }
   ```

3. **Update Client-Side Selection Function**
   - Modify `src/lib/auth/child-profile.ts` `setSelectedChildProfile()` function
   - Keep sessionStorage for client-side access
   - Also set cookie using `document.cookie` or `js-cookie` library
   - Ensure both are set atomically

4. **Add Cookie Cleanup**
   - Clear cookie on logout
   - Clear cookie when switching between parent accounts

5. **Fallback Strategy**
   - If no child selected (cookie empty), return first child profile for the authenticated user
   - Or redirect to child selection screen

### Acceptance Criteria
- [ ] `setSelectedChildProfile()` sets both sessionStorage AND cookie
- [ ] New `getSelectedChildId()` function in server-utils can read selected child from cookies
- [ ] Server Components can successfully retrieve selected child ID
- [ ] Cookie persists across page navigations
- [ ] Cookie is cleared on logout
- [ ] Can verify by checking Application > Cookies in Chrome DevTools

### Dependencies
- **Blocks**: Issues #3, #4 (cannot fetch correct child's progress without this)
- **Requires**: Issue #1 (schema must use `child_profile_id`)

### Notes
- Consider security implications of cookie storage
- May want to validate that child profile belongs to authenticated user
- Alternative approach: URL parameter (e.g., `/grade/1?child=abc123`), but less user-friendly

---

## Issue #3: Create GET API Endpoint for User Progress Retrieval

### Priority
**CRITICAL** - Required to display any progress data

### Problem Description
No API endpoint exists to retrieve user progress data. The `src/app/api/user-progress/route.ts` file only exports a `POST` handler for saving progress. Grade dashboard pages have TODO comments indicating they need to fetch from `user_progress` table but have no way to do so.

### Root Cause
- `src/app/api/user-progress/route.ts` only exports `POST` function
- No `GET` handler implemented
- Grade pages have placeholder comments: `// TODO: Fetch from user_progress table` (lines 72-73)
- Results in hardcoded mock data being used instead (e.g., `src/app/grade/1/page.tsx` lines 10-16)

### Files Affected
- `src/app/api/user-progress/route.ts` (needs GET handler)
- `src/app/grade/[grade]/page.tsx` (will consume this API)
- `src/app/grade/1/page.tsx` (will consume this API)

### Technical Specifications

1. **Implement GET Handler**
   ```typescript
   // src/app/api/user-progress/route.ts
   export async function GET(request: Request) {
     const { searchParams } = new URL(request.url)
     const childProfileId = searchParams.get('childProfileId')
     const lessonId = searchParams.get('lessonId') // optional
     
     // Validate childProfileId exists
     // Query user_progress table
     // Return progress data
   }
   ```

2. **Query Patterns to Support**
   - **All progress for a child**: `/api/user-progress?childProfileId=abc123`
     - Returns all lesson progress for that child
     - Includes: lesson_id, score, stars_earned, completed, completed_at
   - **Specific lesson progress**: `/api/user-progress?childProfileId=abc123&lessonId=xyz789`
     - Returns single lesson's progress or null if not attempted
   
3. **Response Format**
   ```typescript
   // Multiple lessons
   {
     success: true,
     data: [
       {
         lesson_id: string,
         score: number,
         stars_earned: number,
         completed: boolean,
         completed_at: string | null,
         attempts: number
       }
     ]
   }
   
   // Single lesson
   {
     success: true,
     data: {
       lesson_id: string,
       score: number,
       stars_earned: number,
       completed: boolean,
       completed_at: string | null,
       attempts: number
     } | null
   }
   ```

4. **RLS Enforcement**
   - Use authenticated Supabase client
   - RLS policies will ensure user only sees their own child's progress
   - Validate that requesting user is authorized for the child profile

5. **Error Handling**
   - Return 400 if childProfileId missing
   - Return 401 if not authenticated
   - Return 403 if user doesn't have access to that child profile
   - Return 500 on database errors with appropriate message

### Acceptance Criteria
- [ ] Can fetch all progress for a child: `GET /api/user-progress?childProfileId=X`
- [ ] Can fetch single lesson progress: `GET /api/user-progress?childProfileId=X&lessonId=Y`
- [ ] Returns empty array `[]` if child has no progress yet
- [ ] Returns `null` data if specific lesson not attempted
- [ ] RLS policies prevent accessing other users' children's progress
- [ ] Returns proper HTTP status codes (400, 401, 403, 500)
- [ ] Response includes all necessary fields (score, stars, completed, etc.)
- [ ] Can test with: `curl http://localhost:3000/api/user-progress?childProfileId=...` (with auth cookie)

### Dependencies
- **Blocks**: Issue #4 (dashboard needs this to display progress)
- **Requires**: Issues #1 (schema fixed), #2 (child selection working)

### Notes
- Consider adding caching headers for performance
- May want to add pagination if a child has hundreds of completed lessons
- Consider returning aggregate stats (total_stars, total_lessons_completed, total_points)

---

## Issue #4: Implement Server-Side Progress Fetching in Grade Dashboards

### Priority
**HIGH** - Makes progress visible to users

### Problem Description
Grade dashboard pages are Server Components with Supabase access, but they don't query the `user_progress` table. Instead, they render lessons with hardcoded `progress: 0, starsEarned: 0`, making all lessons appear as never attempted even if the user has completed them.

### Root Cause
- `src/app/grade/[grade]/page.tsx` (lines 86-90) is a Server Component with Supabase client
- `src/app/grade/[grade]/page.tsx` (lines 107-111) maps lessons but hardcodes progress to 0
- TODO comments (lines 72-73) indicate this was intentionally left unimplemented
- Server Component can query database directly but doesn't

### Files Affected
- `src/app/grade/[grade]/page.tsx` (lines 72-111)
- `src/app/grade/1/page.tsx` (lines 10-89)
- Any other grade-specific dashboard pages

### Technical Specifications

1. **Fetch Progress Data in Server Component**
   ```typescript
   // src/app/grade/[grade]/page.tsx
   import { getSelectedChildId } from '@/lib/auth/server-child-profile'
   
   export default async function GradePage({ params }) {
     const supabase = createClient()
     const selectedChildId = await getSelectedChildId()
     
     // Fetch lessons (existing code)
     const { data: lessons } = await supabase
       .from('lessons')
       .select('*')
       .eq('grade_level', params.grade)
     
     // NEW: Fetch progress for selected child
     const { data: progressData } = await supabase
       .from('user_progress')
       .select('lesson_id, score, stars_earned, completed')
       .eq('child_profile_id', selectedChildId)
     
     // Create progress lookup map
     const progressMap = new Map(
       progressData?.map(p => [p.lesson_id, p]) || []
     )
     
     // Merge progress with lessons
     const lessonsWithProgress = lessons.map(lesson => ({
       ...lesson,
       progress: progressMap.get(lesson.id)?.score || 0,
       starsEarned: progressMap.get(lesson.id)?.stars_earned || 0,
       completed: progressMap.get(lesson.id)?.completed || false
     }))
   }
   ```

2. **Handle Missing Child Profile**
   - If `selectedChildId` is null, redirect to child selection screen
   - Or show message: "Please select a child profile"

3. **Update Grade 1 Page**
   - Apply same pattern to `src/app/grade/1/page.tsx`
   - Remove hardcoded mock data (lines 10-16)
   - Use real progress data from database

4. **Update Other Grade Pages**
   - Apply same pattern to all grade-specific pages
   - Ensure consistency across all grades

5. **Performance Optimization**
   - Use single query with JOIN if possible
   - Consider caching strategy for lesson data

### Acceptance Criteria
- [ ] Grade dashboard displays actual progress from database (0-100 score)
- [ ] Stars display correctly based on `stars_earned` from database
- [ ] Completed lessons show as completed (checkmark/badge)
- [ ] Unattempted lessons show 0% progress and 0 stars
- [ ] Switching between child profiles updates displayed progress
- [ ] Can verify by: Complete lesson → refresh dashboard → see progress
- [ ] No "TODO" comments remain in progress fetching code

### Dependencies
- **Blocks**: None (this is the final piece)
- **Requires**: Issues #1 (schema), #2 (child selection), #3 (GET endpoint - optional if using direct DB query)

### Notes
- Decision: Use GET API endpoint OR direct database query?
  - GET API: More consistent, easier to test, can cache
  - Direct DB query: Faster (no extra HTTP round-trip), simpler
  - Recommendation: Use direct database query since already in Server Component
- May need loading states if queries are slow
- Consider showing "last updated" timestamp

---

## Issue #5: Fix Progress Calculation Logic (Deduplication & Points)

### Priority
**HIGH** - Prevents data corruption and unfair scoring

### Problem Description
The progress calculation logic has two critical bugs that cause incorrect scoring:
1. **Duplicate Completion Counting**: `lessons_completed` increments every time a user completes a lesson, even if they already completed it before. Retrying Lesson 1 twice results in `lessons_completed = 2` instead of 1.
2. **Point Inflation on Retries**: Points are added on every completion. If a user scores 85% then retries and gets 95%, they receive 180 total points instead of just 95.

### Root Cause
- `src/app/api/user-progress/route.ts` (line 131) unconditionally increments: `lessons_completed: parent.lessons_completed + 1`
- `src/app/api/user-progress/route.ts` (line 123) unconditionally adds: `total_points: parent.total_points + score`
- No logic to detect if lesson was previously completed
- No logic to calculate point differential on retries

### Files Affected
- `src/app/api/user-progress/route.ts` (lines 120-135)

### Technical Specifications

1. **Check Existing Progress Before Update**
   ```typescript
   // Before updating parent profile
   const { data: existingProgress } = await supabase
     .from('user_progress')
     .select('completed, score')
     .eq('child_profile_id', childProfileId)
     .eq('lesson_id', lessonId)
     .single()
   
   const wasAlreadyCompleted = existingProgress?.completed || false
   const previousScore = existingProgress?.score || 0
   ```

2. **Conditional Lesson Completion Increment**
   ```typescript
   // Only increment if this is first time completing
   const lessonCompletedDelta = (!wasAlreadyCompleted && completed) ? 1 : 0
   
   const { data: parent } = await supabase
     .from('child_profiles')
     .update({
       lessons_completed: parent.lessons_completed + lessonCompletedDelta,
       // ...
     })
   ```

3. **Smart Points Calculation**
   - **Option A**: Only award points on first completion
     ```typescript
     const pointsDelta = wasAlreadyCompleted ? 0 : score
     ```
   - **Option B**: Award difference if improvement (recommended)
     ```typescript
     const pointsDelta = Math.max(0, score - previousScore)
     ```
   - **Option C**: Award full points, subtract old (net change)
     ```typescript
     const pointsDelta = score - previousScore
     ```
   - Recommendation: Use Option B (reward improvement, never penalize)

4. **Update Stars Calculation**
   - Stars should be based on BEST score, not current score
   ```typescript
   const bestScore = Math.max(score, previousScore)
   const starsEarned = calculateStars(bestScore) // existing function
   ```

5. **Update Total Stars Tracking**
   - If parent profile tracks total stars, recalculate to avoid same issue
   - Consider storing `lessons_with_3_stars` counter

### Acceptance Criteria
- [ ] Complete lesson once → `lessons_completed = 1`
- [ ] Retry same lesson → `lessons_completed` stays 1
- [ ] Complete different lesson → `lessons_completed = 2`
- [ ] Score 85% → receive 85 points
- [ ] Retry same lesson, score 95% → receive +10 points (total 95)
- [ ] Retry same lesson, score 80% → receive +0 points (total 85, no penalty)
- [ ] Stars reflect best score ever achieved on that lesson
- [ ] Total stars calculation is accurate
- [ ] Can verify by: Complete lesson → check DB → retry → check DB again

### Dependencies
- **Blocks**: None (but should fix before launch)
- **Requires**: Issue #1 (schema must be correct to test)

### Notes
- This is a logic fix, not a schema fix
- May want to add `best_score` column to track highest score separately
- Consider whether to show "best score" vs "latest score" in UI
- Edge case: What if user got 3 stars previously but now gets 2? (Keep 3 stars)
- May need migration to fix existing data if production already has inflated counts

---

## Implementation Order Summary

**Critical Path** (must be done in order):
1. **Issue #1** → Fix database schema (foundation)
2. **Issue #2** → Implement child selection (enables server queries)
3. **Issue #3** OR **Issue #4** → Can be done in parallel or skip #3 if using direct DB queries
4. **Issue #5** → Fix calculation logic (important but doesn't block display)

**Parallel Work Possible**:
- Issues #3 and #4 can be worked simultaneously by different developers
- Issue #5 can be started once Issue #1 is complete

**Testing Checklist After All Issues Fixed**:
- [ ] Fresh user can complete a lesson and see progress
- [ ] Progress persists across page refreshes
- [ ] Switching child profiles shows correct progress
- [ ] Retrying lessons doesn't inflate counters
- [ ] Stars and points calculate correctly
- [ ] Server-side and client-side data match

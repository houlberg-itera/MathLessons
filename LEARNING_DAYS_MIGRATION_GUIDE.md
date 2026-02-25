# Learning Days Migration Guide

## Migration 006: Learning Days Counter

**Purpose:** Replace the anxiety-inducing "streak" system with a cumulative "Learning Days" counter that tracks total unique days with learning activity.

**Issue:** #35 - Learning Days (Læringsdage)  
**Design Spec:** [NORDIC_LEARNING_DAYS_DESIGN.md](../NORDIC_LEARNING_DAYS_DESIGN.md)

---

## 📋 **What This Migration Does**

### 1. **Profiles Table Changes**
- ✅ Adds `total_learning_days` (integer, default 0) - main counter
- ✅ Adds `last_activity_date` (date, nullable) - tracks most recent activity
- ✅ Keeps `streak_days` for backward compatibility (can deprecate later)

### 2. **New Table: learning_activity_days**
Tracks unique dates when user had learning activity:
- One row per user per date (enforced by UNIQUE constraint)
- Tracks exercises completed, lessons completed, stars earned per day
- Uses DATE type (not timestamp) to avoid timezone issues

### 3. **Database Functions**
- `record_daily_activity()` - Record or update activity for a date
- `get_total_learning_days()` - Get current count of learning days
- `update_learning_days_counter()` - Recalculate and update counter
- `get_learning_streak_calendar()` - Get array of active dates for display
- `get_activity_stats()` - Comprehensive statistics for analytics

### 4. **Automatic Features**
- Triggers auto-update `total_learning_days` when activity recorded
- RLS policies ensure users can only access their own data
- Backfill script populates historical data from existing tables

---

## 🚀 **How to Apply the Migration**

### Option 1: Supabase Dashboard (Recommended)
1. Go to Supabase Dashboard: https://supabase.com/dashboard
2. Select your project: `vvrcgroxipwgpoghkdrs`
3. Navigate to **SQL Editor**
4. Copy entire content of `006_learning_days.sql`
5. Paste and click **Run**
6. Wait for completion (backfill may take 1-2 minutes)

### Option 2: Supabase CLI
```bash
# Make sure you're in the project directory
cd c:\source\repos\MathLessons

# Apply migration
supabase db push

# Or apply specific migration
supabase migration up
```

### Option 3: Manual psql Connection
```bash
psql "postgresql://postgres:[YOUR-PASSWORD]@db.vvrcgroxipwgpoghkdrs.supabase.co:5432/postgres" < supabase/migrations/006_learning_days.sql
```

---

## 📊 **Backfill Strategy**

The migration includes automatic backfill that:

1. **Extracts historical data** from:
   - `user_progress` table (completed lessons with timestamps)
   - `exercise_attempts` table (exercise completions)

2. **Groups by DATE** (local date, not UTC)
   - Aggregates all activity per user per date
   - Counts exercises, lessons, stars earned

3. **Populates** `learning_activity_days`
   - Creates one row per user per historical date
   - Uses UPSERT to handle duplicates gracefully

4. **Updates counters**
   - Recalculates `total_learning_days` for each user
   - Sets `last_activity_date` to most recent date

**Note:** Backfill runs automatically as part of migration. To re-run separately:
```sql
\i supabase/migrations/006_learning_days_backfill.sql
```

---

## 🔍 **How the System Works**

### Recording Daily Activity (From Your App)

```typescript
import { createClient } from '@supabase/supabase-js';

// After user completes an exercise or lesson:
const { error } = await supabase.rpc('record_daily_activity', {
  p_user_id: userId,
  p_exercises: 1,  // Increment by 1 for each exercise
  p_lessons: 0,    // Increment by 1 for each lesson
  p_stars: 2,      // Stars earned in this activity
  p_activity_date: new Date().toISOString().split('T')[0] // Today's date (YYYY-MM-DD)
});
```

**What happens automatically:**
1. Function inserts or updates row in `learning_activity_days`
2. Trigger fires and updates `total_learning_days` in profiles
3. Updates `last_activity_date` to today

### Getting User's Learning Days

```typescript
// Option 1: Query profiles table (fastest)
const { data: profile } = await supabase
  .from('profiles')
  .select('total_learning_days, last_activity_date')
  .eq('id', userId)
  .single();

console.log(`Learning Days: ${profile.total_learning_days}`);

// Option 2: Call function (recalculates on the fly)
const { data: days } = await supabase.rpc('get_total_learning_days', {
  p_user_id: userId
});
```

### Getting Activity Calendar (for UI visualization)

```typescript
// Get last 30 days of activity
const { data: activeDates } = await supabase.rpc('get_learning_streak_calendar', {
  p_user_id: userId,
  p_days: 30
});

// Returns array: ['2026-02-25', '2026-02-24', '2026-02-22', ...]
// Use to highlight active days in a calendar UI
```

### Getting Comprehensive Stats

```typescript
const { data: stats } = await supabase.rpc('get_activity_stats', {
  p_user_id: userId,
  p_days: 30
});

// Returns:
// {
//   total_days: 42,
//   days_last_30: 18,
//   total_exercises: 150,
//   total_lessons: 30,
//   total_stars: 75,
//   avg_exercises_per_day: 3.57,
//   most_active_date: '2026-02-20',
//   longest_gap_days: 5
// }
```

---

## 📈 **Leaderboard Query**

Show top learners by learning days:

```typescript
const { data: leaderboard } = await supabase
  .from('learning_days_summary')
  .select('*')
  .order('total_learning_days', { ascending: false })
  .limit(10);

// Each record contains:
// - username, display_name, grade_level
// - total_learning_days
// - days_last_week, days_last_month
// - total_exercises, total_lessons, total_stars
// - avg_exercises_per_day
```

---

## 🔧 **Verification & Testing**

### After Migration: Run These Queries

```sql
-- 1. Check column exists
SELECT total_learning_days, last_activity_date 
FROM profiles 
LIMIT 5;

-- 2. Verify activity data populated
SELECT COUNT(*) FROM learning_activity_days;

-- 3. Check top users
SELECT username, total_learning_days, last_activity_date
FROM profiles
WHERE total_learning_days > 0
ORDER BY total_learning_days DESC
LIMIT 10;

-- 4. Test function
SELECT record_daily_activity(
  (SELECT id FROM profiles LIMIT 1)::UUID,
  1, 0, 1
);

-- 5. Verify counter updated
SELECT get_total_learning_days(
  (SELECT id FROM profiles LIMIT 1)::UUID
);
```

---

## ⚠️ **Rollback Procedure (Emergency Only)**

If something goes wrong:

```sql
-- Execute rollback function
SELECT rollback_migration_006();
```

**Warning:** This will:
- Drop all learning_activity_days data
- Remove new columns from profiles
- Delete all functions and triggers
- **Cannot be undone!**

---

## 📝 **TypeScript Types Updated**

Updated: `src/types/database.types.ts`

**New Interfaces:**
- `DbLearningActivityDay` - Activity day record
- `DbLearningDaysSummary` - Summary view type
- `DbActivityStats` - Stats function return type

**Updated Interface:**
- `DbProfile` - Now includes `total_learning_days` and `last_activity_date`

---

## 🎯 **Next Steps**

After applying migration:

1. **Update UI Components**
   - Replace "Streak" display with "Learning Days"
   - Update translations (da.json, en.json)
   - Add calendar visualization (optional)

2. **Hook Up Activity Recording**
   - Call `record_daily_activity()` after exercise completion
   - Call `record_daily_activity()` after lesson completion
   - Update dashboard to show learning days

3. **Test Thoroughly**
   - Verify counter increments on activity
   - Test timezone handling (use local dates)
   - Check RLS policies work correctly

4. **Monitor**
   - Watch for duplicate activity day inserts
   - Verify trigger performance is acceptable
   - Check backfill accuracy against old streak data

---

## 📞 **Support**

Questions? Check:
- Design Spec: [NORDIC_LEARNING_DAYS_DESIGN.md](../NORDIC_LEARNING_DAYS_DESIGN.md)
- Schema Reference: [supabase_schema.sql](../supabase_schema.sql)
- GitHub Issue: #35

---

**Migration Created:** 2026-02-25  
**Database:** vvrcgroxipwgpoghkdrs.supabase.co  
**Status:** Ready for deployment ✅

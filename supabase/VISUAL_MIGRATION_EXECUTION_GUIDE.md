# Visual Exercise Migration - Execution Instructions

## Overview
This guide provides step-by-step instructions for executing the visual exercise migration scripts for the MathLessons Supabase database.

**Migration Goal:** Convert text-heavy Danish math exercises to visual, emoji-rich, minimal-text format suitable for young learners (Grades 1-3).

---

## Prerequisites

### 1. Database Requirements
- ✅ Supabase PostgreSQL database (project: vvrcgroxipwgpoghkdrs)
- ✅ Existing schema from `supabase_schema.sql` applied
- ✅ Migration 003 (child_profiles) already applied
- ✅ Grade 1 and Grade 3 seed data loaded (`seed.sql`, `seed_grade3.sql`)

### 2. Access Requirements
- Database admin credentials
- Permission to execute DDL statements (CREATE, ALTER)
- Permission to execute DML statements (INSERT, UPDATE)

### 3. Backup Recommendations
⚠️ **IMPORTANT:** Before running any migration, create a database backup:

```sql
-- Option 1: Supabase Dashboard
-- Navigate to: Database → Backups → Create Backup

-- Option 2: pg_dump (if you have direct access)
pg_dump -h [HOST] -U postgres -d [DATABASE] -F c -b -v -f backup_before_visual_migration.dump
```

---

## Migration Scripts

### Available Scripts

| Script | Purpose | Execution Time |
|--------|---------|----------------|
| `004_visual_exercises.sql` | Schema migration - add visual mode support | ~5 seconds |
| `update_grade1_visual.sql` | Convert Grade 1 exercises to visual format | ~2 seconds |
| `update_grade3_visual.sql` | Convert Grade 3 exercises to visual format | ~2 seconds |
| `seed_visual_examples.sql` | Create visual exercise examples and guidelines | ~3 seconds |
| `validate_visual_data.sql` | Validate migration success and data integrity | ~5 seconds |

---

## Execution Order

### Step 1: Schema Migration
**File:** `migrations/004_visual_exercises.sql`

**What it does:**
- Adds `visual_mode` boolean column to exercises table
- Adds `visual_config` JSONB column for visual settings
- Creates helper functions for visual question generation
- Creates visual exercise patterns documentation table
- Creates rollback backup table

**How to execute:**

```sql
-- In Supabase SQL Editor:
-- 1. Open migrations/004_visual_exercises.sql
-- 2. Execute entire script
-- 3. Verify success message appears

-- Expected output:
-- "Migration 004 completed successfully"
-- "Visual mode support added to exercises table"
```

**Verification:**
```sql
-- Check columns were added
SELECT column_name, data_type 
FROM information_schema.columns 
WHERE table_name = 'exercises' 
  AND column_name IN ('visual_mode', 'visual_config');

-- Should return 2 rows
```

---

### Step 2: Update Grade 1 Exercises
**File:** `update_grade1_visual.sql`

**What it does:**
- Backs up original Grade 1 exercises to `migration_rollback_004` table
- Converts all Grade 1 exercises to visual format
- Updates questions to use emojis and minimal text
- Adds visual_config for rendering

**How to execute:**

```sql
-- In Supabase SQL Editor:
-- 1. Open update_grade1_visual.sql
-- 2. Execute entire script
-- 3. Review summary output

-- Expected output:
-- "Grade 1 Visual Update Complete"
-- Shows conversion statistics
```

**Verification:**
```sql
-- Check Grade 1 visual conversion
SELECT 
  COUNT(*) as total,
  COUNT(CASE WHEN visual_mode = true THEN 1 END) as visual_count
FROM exercises e
JOIN lessons l ON e.lesson_id = l.id
WHERE l.grade_level = 1;

-- Sample visual questions
SELECT 
  l.title,
  e.question_data->>'question' as visual_question
FROM exercises e
JOIN lessons l ON e.lesson_id = l.id
WHERE l.grade_level = 1 AND e.visual_mode = true
LIMIT 5;
```

---

### Step 3: Update Grade 3 Exercises
**File:** `update_grade3_visual.sql`

**What it does:**
- Backs up original Grade 3 exercises
- Converts Grade 3 exercises to visual format
- Simplifies multiplication, division, fraction, and time questions
- Uses appropriate emojis for each topic

**How to execute:**

```sql
-- In Supabase SQL Editor:
-- 1. Open update_grade3_visual.sql
-- 2. Execute entire script
-- 3. Review summary output

-- Expected output:
-- "Grade 3 Visual Update Complete"
-- Shows conversion statistics
```

**Verification:**
```sql
-- Check Grade 3 visual conversion
SELECT 
  COUNT(*) as total,
  COUNT(CASE WHEN visual_mode = true THEN 1 END) as visual_count
FROM exercises e
JOIN lessons l ON e.lesson_id = l.id
WHERE l.grade_level = 3;
```

---

### Step 4: Seed Visual Examples (Optional but Recommended)
**File:** `seed_visual_examples.sql`

**What it does:**
- Creates a Grade 2 demo lesson with 10 visual exercise examples
- Documents visual exercise patterns
- Adds design guidelines for creating visual exercises

**How to execute:**

```sql
-- In Supabase SQL Editor:
-- 1. Open seed_visual_examples.sql
-- 2. Execute entire script
-- 3. Review examples created

-- Expected output:
-- "Visual Exercise Examples Seeded"
-- Lists 10 example types
```

**Usage:**
The demo lesson (Grade 2, order_num 99) serves as a reference for:
- Frontend developers implementing visual renderers
- Content creators designing new exercises
- QA testing visual exercise features

---

### Step 5: Validation
**File:** `validate_visual_data.sql`

**What it does:**
- Runs comprehensive validation checks
- Verifies schema changes
- Checks data integrity
- Analyzes question text minimization
- Validates visual config content
- Provides overall migration status

**How to execute:**

```sql
-- In Supabase SQL Editor:
-- 1. Open validate_visual_data.sql
-- 2. Execute entire script
-- 3. Review all validation results

-- Expected final output:
-- "✓✓✓ MIGRATION SUCCESSFUL ✓✓✓"
-- "All validation checks passed!"
```

**What to check:**
- ✓ All schema checks pass
- ✓ Data integrity checks pass
- ✓ Grade 1 and Grade 3 conversion rates > 90%
- ✓ Emoji usage in visual questions > 80%
- ✓ Backup table has data
- ⚠ Review any warnings

---

## Complete Execution Script

For convenience, here's a complete script to run all migrations in order:

```sql
-- ============================================================
-- COMPLETE VISUAL EXERCISE MIGRATION
-- Execute in Supabase SQL Editor
-- Estimated time: ~20 seconds total
-- ============================================================

-- STEP 1: Schema Migration
\i migrations/004_visual_exercises.sql

-- Brief pause to verify
SELECT 'STEP 1 COMPLETED - Schema migration done' as status;
SELECT pg_sleep(2);

-- STEP 2: Grade 1 Update
\i update_grade1_visual.sql

SELECT 'STEP 2 COMPLETED - Grade 1 updated' as status;
SELECT pg_sleep(2);

-- STEP 3: Grade 3 Update
\i update_grade3_visual.sql

SELECT 'STEP 3 COMPLETED - Grade 3 updated' as status;
SELECT pg_sleep(2);

-- STEP 4: Visual Examples (Optional)
\i seed_visual_examples.sql

SELECT 'STEP 4 COMPLETED - Examples seeded' as status;
SELECT pg_sleep(2);

-- STEP 5: Validation
\i validate_visual_data.sql

SELECT 'MIGRATION COMPLETE - Check validation results above' as status;
```

**Note:** The `\i` (include) command may not work in Supabase SQL Editor. Instead, copy and paste each file's contents sequentially.

---

## Rollback Instructions

If you need to rollback the migration:

### Option 1: Automated Rollback

```sql
-- Rollback using helper function
SELECT rollback_migration_004();

-- Verify rollback
SELECT 
  COUNT(*) as total_exercises,
  COUNT(CASE WHEN visual_mode = true THEN 1 END) as still_visual
FROM exercises;
-- still_visual should be 0 after rollback
```

### Option 2: Manual Rollback

```sql
-- Restore from backup table
UPDATE exercises e
SET 
  question_data = r.original_question_data,
  visual_mode = r.original_visual_mode
FROM migration_rollback_004 r
WHERE e.id = r.exercise_id;

-- Drop new columns
ALTER TABLE exercises DROP COLUMN IF EXISTS visual_config;
ALTER TABLE exercises DROP COLUMN IF EXISTS visual_mode;

-- Drop new tables
DROP TABLE IF EXISTS visual_exercise_patterns;
DROP TABLE IF EXISTS visual_exercise_guidelines;
DROP TABLE IF EXISTS migration_rollback_004;

-- Drop functions
DROP FUNCTION IF EXISTS generate_visual_number(INTEGER, TEXT);
DROP FUNCTION IF EXISTS get_topic_emoji(TEXT);
DROP FUNCTION IF EXISTS create_visual_config(exercise_type, TEXT, INTEGER[], TEXT);
DROP FUNCTION IF EXISTS convert_to_visual_question(TEXT, TEXT);
DROP FUNCTION IF EXISTS update_exercise_visual_mode(INTEGER, BOOLEAN);
DROP FUNCTION IF EXISTS rollback_migration_004();
```

### Option 3: Database Restore

```sql
-- Restore from backup taken before migration
-- Use Supabase Dashboard: Database → Backups → Restore
```

---

## Post-Migration Tasks

### 1. Frontend Integration
Update frontend components to render visual exercises:

**Files to Update:**
- `src/components/exercise/ExerciseRenderer.tsx` - Add visual mode detection
- `src/components/exercise/VisualExercise.tsx` - Create visual renderer
- `src/lib/exercise-utils.ts` - Add visual config helpers

**Example:**
```typescript
// Check if exercise is visual
if (exercise.visual_mode && exercise.visual_config) {
  return <VisualExercise config={exercise.visual_config} />;
}
```

### 2. Testing
Test visual exercises in the app:

1. **Load Grade 1 lessons** - Verify emojis render correctly
2. **Test all exercise types** - multiple_choice, number_input, fill_blank
3. **Check different topics** - counting, addition, subtraction, shapes
4. **Verify animations** - if visual_config.animateItems is true
5. **Test on mobile** - Ensure emojis display on iOS/Android

### 3. Content Review
Review converted exercises with subject matter experts:

```sql
-- Get all visual questions for review
SELECT 
  l.grade_level,
  l.topic,
  l.title as lesson,
  e.order_num,
  e.question_data->>'question' as visual_question,
  e.visual_config->>'emoji' as emoji_used
FROM exercises e
JOIN lessons l ON e.lesson_id = l.id
WHERE e.visual_mode = true
ORDER BY l.grade_level, l.order_num, e.order_num;
```

### 4. Analytics
Monitor student engagement with visual exercises:

```sql
-- Track visual exercise performance
SELECT 
  e.visual_mode,
  COUNT(ea.id) as attempt_count,
  AVG(CASE WHEN ea.is_correct THEN 1.0 ELSE 0.0 END) as success_rate,
  AVG(ea.time_taken) as avg_time_seconds
FROM exercise_attempts ea
JOIN exercises e ON ea.exercise_id = e.id
GROUP BY e.visual_mode;
```

---

## Troubleshooting

### Issue: Migration fails with "column already exists"
**Cause:** Migration was partially run before  
**Solution:** Run rollback, then re-run migration

### Issue: Visual config is null for some exercises
**Cause:** Script execution was interrupted  
**Solution:** Re-run the specific grade update script (idempotent - safe to re-run)

### Issue: Emojis don't display in database viewer
**Cause:** Character encoding issue in viewer  
**Solution:** This is cosmetic - emojis will display correctly in the app

### Issue: Validation shows low emoji usage
**Cause:** Some exercises may need manual emoji enhancement  
**Solution:** Manually update specific exercises:

```sql
UPDATE exercises SET
  question_data = jsonb_set(question_data, '{question}', '"🍎🍎 ➕ 🍎 = ?"'::jsonb),
  visual_config = '{"emoji": "🍎", "topicEmoji": "➕"}'::jsonb
WHERE id = [EXERCISE_ID];
```

---

## Support and Documentation

### Reference Tables
- `visual_exercise_patterns` - Pattern examples and use cases
- `visual_exercise_guidelines` - Design guidelines for creating visual exercises
- `migration_rollback_004` - Backup data for rollback

### Helper Functions
- `generate_visual_number(num, emoji)` - Generate emoji representations
- `get_topic_emoji(topic)` - Get emoji for math topic
- `create_visual_config(...)` - Generate visual config
- `convert_to_visual_question(text)` - Convert text to visual notation

### Additional Resources
- [NORDIC_EXERCISE_COMPONENTS_DESIGN.md](../NORDIC_EXERCISE_COMPONENTS_DESIGN.md) - Frontend component design
- [EXERCISE_ENGINE_DESIGN.md](../EXERCISE_ENGINE_DESIGN.md) - Exercise engine architecture

---

## Migration Checklist

Print this checklist and mark items as completed:

- [ ] Database backup created
- [ ] Pre-migration validation run
- [ ] Migration 004 (schema) executed successfully
- [ ] Grade 1 update executed successfully
- [ ] Grade 3 update executed successfully
- [ ] Visual examples seeded (optional)
- [ ] Post-migration validation run
- [ ] All validation checks pass
- [ ] Frontend components updated
- [ ] Visual rendering tested in dev environment
- [ ] Content review completed
- [ ] QA testing completed
- [ ] Migration approved for production
- [ ] Production deployment completed
- [ ] Production validation completed
- [ ] Analytics monitoring enabled

---

## Summary

**Total Scripts:** 5  
**Total Execution Time:** ~20 seconds  
**Exercises Affected:** ~50+ (all Grade 1 and Grade 3)  
**Database Objects Added:** 2 columns, 6 functions, 3 tables  
**Rollback Available:** Yes (automated + manual)  
**Safe to Re-run:** Yes (all scripts are idempotent)

---

**Last Updated:** 2026-02-24  
**Migration Version:** 004  
**Database Engineer:** AI Assistant  
**Status:** Ready for execution ✅

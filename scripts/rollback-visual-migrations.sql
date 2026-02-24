-- ============================================================================
-- Rollback Visual Migrations (Clean Slate)
-- Run this to remove garbled emoji data before re-running migrations properly
-- ============================================================================

-- Set UTF-8 encoding for this session
SET CLIENT_ENCODING TO 'UTF8';

-- Restore original exercise data from backup (if backup exists)
DO $$
BEGIN
  IF EXISTS (SELECT 1 FROM information_schema.tables WHERE table_name = 'migration_rollback_004') THEN
    -- Restore from backup
    UPDATE exercises e
    SET 
      question_data = r.original_question_data,
      visual_mode = r.original_visual_mode,
      updated_at = NOW()
    FROM migration_rollback_004 r
    WHERE e.id = r.exercise_id;
    
    RAISE NOTICE 'Restored % exercises from backup', (SELECT COUNT(*) FROM migration_rollback_004);
  ELSE
    RAISE NOTICE 'No backup table found - will drop visual columns only';
  END IF;
END $$;

-- Remove visual columns
ALTER TABLE exercises DROP COLUMN IF EXISTS visual_mode CASCADE;
ALTER TABLE exercises DROP COLUMN IF EXISTS visual_config CASCADE;

-- Drop indexes
DROP INDEX IF EXISTS idx_exercises_visual_mode;
DROP INDEX IF EXISTS idx_exercises_visual_config;

-- Drop helper functions
DROP FUNCTION IF EXISTS generate_visual_number(INTEGER, TEXT);
DROP FUNCTION IF EXISTS get_topic_emoji(TEXT);
DROP FUNCTION IF EXISTS create_visual_config(exercise_type, TEXT, INTEGER[]);
DROP FUNCTION IF EXISTS make_exercise_visual(INTEGER, BOOLEAN);

-- Drop backup table
DROP TABLE IF EXISTS migration_rollback_004;

-- Drop patterns table if exists
DROP TABLE IF EXISTS visual_exercise_patterns;

-- Final message
DO $$
BEGIN
  RAISE NOTICE 'Rollback complete - database is clean';
  RAISE NOTICE 'Now run: node scripts/execute-migrations.js';
END $$;

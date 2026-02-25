-- ============================================================================
-- Migration 006: Learning Days Counter
-- Description: Replace streak system with total learning days counter
-- Feature: Issue #35 - Learning Days (Læringsdage)
-- Created: 2026-02-25
-- Pedagogical Goal: Reduce anxiety by removing streak reset punishment
-- ============================================================================

-- ============================================================================
-- PART 1: Profiles Table Changes
-- ============================================================================

-- Add total_learning_days column (main counter)
ALTER TABLE profiles
  ADD COLUMN IF NOT EXISTS total_learning_days INTEGER DEFAULT 0 NOT NULL CHECK (total_learning_days >= 0);

-- Add last_activity_date to track most recent learning day
ALTER TABLE profiles
  ADD COLUMN IF NOT EXISTS last_activity_date DATE;

-- Keep streak_days for backward compatibility (can deprecate later)
-- No changes to existing streak_days column

-- Create index for learning days leaderboard queries
CREATE INDEX IF NOT EXISTS idx_profiles_learning_days 
  ON profiles(total_learning_days DESC);

-- Create index for recent activity queries
CREATE INDEX IF NOT EXISTS idx_profiles_last_activity 
  ON profiles(last_activity_date DESC) 
  WHERE last_activity_date IS NOT NULL;

-- Comments
COMMENT ON COLUMN profiles.total_learning_days IS 
  'Total unique days with learning activity (replaces anxiety-inducing streak)';

COMMENT ON COLUMN profiles.last_activity_date IS 
  'Most recent date (local date, not UTC) when user had any learning activity';

-- ============================================================================
-- PART 2: Learning Activity Days Table
-- ============================================================================

-- Create table to track unique activity dates
-- One row per user per date (local date, timezone-aware)
CREATE TABLE IF NOT EXISTS learning_activity_days (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  activity_date DATE NOT NULL,
  exercises_completed INTEGER DEFAULT 0 NOT NULL CHECK (exercises_completed >= 0),
  lessons_completed INTEGER DEFAULT 0 NOT NULL CHECK (lessons_completed >= 0),
  stars_earned INTEGER DEFAULT 0 NOT NULL CHECK (stars_earned >= 0),
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
  updated_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
  
  -- Ensure one row per user per date
  CONSTRAINT unique_user_activity_date UNIQUE (user_id, activity_date)
);

-- Indexes for performance
CREATE INDEX IF NOT EXISTS idx_learning_activity_user_id 
  ON learning_activity_days(user_id);

CREATE INDEX IF NOT EXISTS idx_learning_activity_user_date 
  ON learning_activity_days(user_id, activity_date DESC);

CREATE INDEX IF NOT EXISTS idx_learning_activity_date 
  ON learning_activity_days(activity_date DESC);

-- Comments
COMMENT ON TABLE learning_activity_days IS 
  'Tracks unique dates when user had learning activity (exercises or lessons)';

COMMENT ON COLUMN learning_activity_days.activity_date IS 
  'Local date of activity (DATE type avoids timezone issues)';

COMMENT ON COLUMN learning_activity_days.exercises_completed IS 
  'Number of exercises completed on this date';

COMMENT ON COLUMN learning_activity_days.lessons_completed IS 
  'Number of lessons completed on this date';

COMMENT ON COLUMN learning_activity_days.stars_earned IS 
  'Total stars earned across all activities on this date';

-- ============================================================================
-- PART 3: Database Functions
-- ============================================================================

-- ----------------------------------------------------------------------------
-- Function: record_daily_activity
-- Description: Insert or update activity for current date
-- Usage: Called after exercise/lesson completion
-- ----------------------------------------------------------------------------
CREATE OR REPLACE FUNCTION record_daily_activity(
  p_user_id UUID,
  p_exercises INT DEFAULT 0,
  p_lessons INT DEFAULT 0,
  p_stars INT DEFAULT 0,
  p_activity_date DATE DEFAULT CURRENT_DATE
)
RETURNS VOID AS $$
BEGIN
  -- Upsert: insert new or update existing row for this date
  INSERT INTO learning_activity_days (
    user_id,
    activity_date,
    exercises_completed,
    lessons_completed,
    stars_earned,
    updated_at
  )
  VALUES (
    p_user_id,
    p_activity_date,
    p_exercises,
    p_lessons,
    p_stars,
    NOW()
  )
  ON CONFLICT (user_id, activity_date)
  DO UPDATE SET
    exercises_completed = learning_activity_days.exercises_completed + EXCLUDED.exercises_completed,
    lessons_completed = learning_activity_days.lessons_completed + EXCLUDED.lessons_completed,
    stars_earned = learning_activity_days.stars_earned + EXCLUDED.stars_earned,
    updated_at = NOW();
  
  -- Update profiles table
  UPDATE profiles
  SET 
    last_activity_date = p_activity_date,
    updated_at = NOW()
  WHERE id = p_user_id;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

COMMENT ON FUNCTION record_daily_activity IS 
  'Records activity for a specific date, incrementing counters if date already exists';

-- ----------------------------------------------------------------------------
-- Function: get_total_learning_days
-- Description: Count distinct activity dates for a user
-- Usage: Get current learning days count
-- ----------------------------------------------------------------------------
CREATE OR REPLACE FUNCTION get_total_learning_days(p_user_id UUID)
RETURNS INTEGER AS $$
DECLARE
  v_count INTEGER;
BEGIN
  SELECT COUNT(DISTINCT activity_date)
  INTO v_count
  FROM learning_activity_days
  WHERE user_id = p_user_id;
  
  RETURN COALESCE(v_count, 0);
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

COMMENT ON FUNCTION get_total_learning_days IS 
  'Returns total number of unique days with learning activity';

-- ----------------------------------------------------------------------------
-- Function: update_learning_days_counter
-- Description: Recalculate and update total_learning_days in profiles
-- Usage: Called after activity recorded or during data migrations
-- ----------------------------------------------------------------------------
CREATE OR REPLACE FUNCTION update_learning_days_counter(p_user_id UUID)
RETURNS INTEGER AS $$
DECLARE
  v_total_days INTEGER;
BEGIN
  -- Count distinct activity dates
  v_total_days := get_total_learning_days(p_user_id);
  
  -- Update profiles table
  UPDATE profiles
  SET 
    total_learning_days = v_total_days,
    updated_at = NOW()
  WHERE id = p_user_id;
  
  RETURN v_total_days;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

COMMENT ON FUNCTION update_learning_days_counter IS 
  'Updates profiles.total_learning_days based on distinct activity dates';

-- ----------------------------------------------------------------------------
-- Function: get_learning_streak_calendar
-- Description: Get array of activity dates for calendar visualization
-- Usage: Display visual calendar showing active days
-- ----------------------------------------------------------------------------
CREATE OR REPLACE FUNCTION get_learning_streak_calendar(
  p_user_id UUID,
  p_days INT DEFAULT 30
)
RETURNS DATE[] AS $$
DECLARE
  v_dates DATE[];
BEGIN
  SELECT ARRAY_AGG(activity_date ORDER BY activity_date DESC)
  INTO v_dates
  FROM learning_activity_days
  WHERE 
    user_id = p_user_id
    AND activity_date >= CURRENT_DATE - p_days
  ORDER BY activity_date DESC;
  
  RETURN COALESCE(v_dates, ARRAY[]::DATE[]);
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

COMMENT ON FUNCTION get_learning_streak_calendar IS 
  'Returns array of activity dates for last N days (for calendar display)';

-- ----------------------------------------------------------------------------
-- Function: get_activity_stats
-- Description: Get comprehensive activity statistics for a user
-- Usage: Dashboard analytics and reporting
-- ----------------------------------------------------------------------------
CREATE OR REPLACE FUNCTION get_activity_stats(
  p_user_id UUID,
  p_days INT DEFAULT 30
)
RETURNS TABLE (
  total_days INTEGER,
  days_last_30 INTEGER,
  total_exercises INTEGER,
  total_lessons INTEGER,
  total_stars INTEGER,
  avg_exercises_per_day NUMERIC,
  most_active_date DATE,
  longest_gap_days INTEGER
) AS $$
BEGIN
  RETURN QUERY
  WITH stats AS (
    SELECT
      COUNT(DISTINCT lad.activity_date) AS all_days,
      COUNT(DISTINCT lad.activity_date) FILTER (WHERE lad.activity_date >= CURRENT_DATE - p_days) AS recent_days,
      COALESCE(SUM(lad.exercises_completed), 0) AS total_ex,
      COALESCE(SUM(lad.lessons_completed), 0) AS total_les,
      COALESCE(SUM(lad.stars_earned), 0) AS total_st,
      CASE 
        WHEN COUNT(DISTINCT lad.activity_date) > 0 
        THEN SUM(lad.exercises_completed)::NUMERIC / COUNT(DISTINCT lad.activity_date)
        ELSE 0
      END AS avg_ex
    FROM learning_activity_days lad
    WHERE lad.user_id = p_user_id
  ),
  most_active AS (
    SELECT lad.activity_date
    FROM learning_activity_days lad
    WHERE lad.user_id = p_user_id
    ORDER BY (lad.exercises_completed + lad.lessons_completed) DESC
    LIMIT 1
  ),
  gaps AS (
    SELECT MAX(
      COALESCE(
        activity_date - LAG(activity_date) OVER (ORDER BY activity_date), 
        0
      )
    ) AS max_gap
    FROM learning_activity_days
    WHERE user_id = p_user_id
  )
  SELECT
    s.all_days::INTEGER,
    s.recent_days::INTEGER,
    s.total_ex::INTEGER,
    s.total_les::INTEGER,
    s.total_st::INTEGER,
    ROUND(s.avg_ex, 2),
    ma.activity_date,
    COALESCE(g.max_gap, 0)::INTEGER
  FROM stats s
  CROSS JOIN most_active ma
  CROSS JOIN gaps g;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

COMMENT ON FUNCTION get_activity_stats IS 
  'Returns comprehensive activity statistics for analytics and reporting';

-- ============================================================================
-- PART 4: Row Level Security (RLS) Policies
-- ============================================================================

-- Enable RLS on learning_activity_days table
ALTER TABLE learning_activity_days ENABLE ROW LEVEL SECURITY;

-- Policy: Users can view their own activity days
CREATE POLICY learning_activity_select_own
  ON learning_activity_days
  FOR SELECT
  USING (auth.uid() = user_id);

-- Policy: Users can insert their own activity days
CREATE POLICY learning_activity_insert_own
  ON learning_activity_days
  FOR INSERT
  WITH CHECK (auth.uid() = user_id);

-- Policy: Users can update their own activity days
CREATE POLICY learning_activity_update_own
  ON learning_activity_days
  FOR UPDATE
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- No DELETE policy - preserve data for analytics
-- Admins can delete via service role if necessary

-- ============================================================================
-- PART 5: Triggers for Auto-Updates
-- ============================================================================

-- Trigger function to auto-update learning days counter
CREATE OR REPLACE FUNCTION trigger_update_learning_days()
RETURNS TRIGGER AS $$
BEGIN
  -- Update the counter whenever activity is recorded
  PERFORM update_learning_days_counter(NEW.user_id);
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger: Update counter on insert
CREATE TRIGGER learning_activity_insert_trigger
  AFTER INSERT ON learning_activity_days
  FOR EACH ROW
  EXECUTE FUNCTION trigger_update_learning_days();

-- Trigger: Update counter on update (edge case)
CREATE TRIGGER learning_activity_update_trigger
  AFTER UPDATE ON learning_activity_days
  FOR EACH ROW
  WHEN (OLD.activity_date IS DISTINCT FROM NEW.activity_date)
  EXECUTE FUNCTION trigger_update_learning_days();

COMMENT ON FUNCTION trigger_update_learning_days IS 
  'Automatically updates total_learning_days counter when activity is recorded';

-- ============================================================================
-- PART 6: Analytics View
-- ============================================================================

-- Create materialized view for learning days summary (can be refreshed periodically)
CREATE VIEW learning_days_summary AS
SELECT
  p.id AS user_id,
  p.username,
  p.display_name,
  p.grade_level,
  p.total_learning_days,
  p.last_activity_date,
  COUNT(DISTINCT lad.activity_date) FILTER (
    WHERE lad.activity_date >= CURRENT_DATE - 7
  ) AS days_last_week,
  COUNT(DISTINCT lad.activity_date) FILTER (
    WHERE lad.activity_date >= CURRENT_DATE - 30
  ) AS days_last_month,
  COALESCE(SUM(lad.exercises_completed), 0) AS total_exercises,
  COALESCE(SUM(lad.lessons_completed), 0) AS total_lessons,
  COALESCE(SUM(lad.stars_earned), 0) AS total_stars,
  CASE 
    WHEN COUNT(DISTINCT lad.activity_date) > 0 
    THEN ROUND(SUM(lad.exercises_completed)::NUMERIC / COUNT(DISTINCT lad.activity_date), 2)
    ELSE 0
  END AS avg_exercises_per_day
FROM profiles p
LEFT JOIN learning_activity_days lad ON lad.user_id = p.id
GROUP BY p.id, p.username, p.display_name, p.grade_level, p.total_learning_days, p.last_activity_date;

COMMENT ON VIEW learning_days_summary IS 
  'Summary view of learning days statistics for all users (for leaderboards and analytics)';

-- Grant SELECT on view to authenticated users
GRANT SELECT ON learning_days_summary TO authenticated;

-- ============================================================================
-- PART 7: Backfill Historical Data
-- ============================================================================
-- This section populates historical learning_activity_days from existing data

DO $$
DECLARE
  v_user RECORD;
  v_date_record RECORD;
  v_rows_inserted INTEGER := 0;
BEGIN
  RAISE NOTICE 'Starting backfill of historical learning activity data...';
  
  -- Loop through all users
  FOR v_user IN 
    SELECT DISTINCT id FROM profiles
  LOOP
    -- Aggregate historical data by date from user_progress (lessons)
    FOR v_date_record IN
      SELECT
        v_user.id AS user_id,
        DATE(completed_at) AS activity_date,
        0 AS exercises_completed,
        COUNT(*) AS lessons_completed,
        COALESCE(SUM(stars), 0) AS stars_earned
      FROM user_progress
      WHERE 
        user_id = v_user.id
        AND completed_at IS NOT NULL
        AND status = 'completed'
      GROUP BY DATE(completed_at)
    LOOP
      -- Insert or update learning_activity_days
      INSERT INTO learning_activity_days (
        user_id,
        activity_date,
        exercises_completed,
        lessons_completed,
        stars_earned
      )
      VALUES (
        v_date_record.user_id,
        v_date_record.activity_date,
        v_date_record.exercises_completed,
        v_date_record.lessons_completed,
        v_date_record.stars_earned
      )
      ON CONFLICT (user_id, activity_date)
      DO UPDATE SET
        lessons_completed = learning_activity_days.lessons_completed + EXCLUDED.lessons_completed,
        stars_earned = learning_activity_days.stars_earned + EXCLUDED.stars_earned;
      
      v_rows_inserted := v_rows_inserted + 1;
    END LOOP;
    
    -- Aggregate historical data from exercise_attempts
    FOR v_date_record IN
      SELECT
        v_user.id AS user_id,
        DATE(ea.created_at) AS activity_date,
        COUNT(*) FILTER (WHERE ea.is_correct = true) AS exercises_completed,
        0 AS lessons_completed,
        0 AS stars_earned
      FROM exercise_attempts ea
      WHERE 
        ea.user_id = v_user.id
      GROUP BY DATE(ea.created_at)
    LOOP
      -- Insert or update learning_activity_days
      INSERT INTO learning_activity_days (
        user_id,
        activity_date,
        exercises_completed,
        lessons_completed,
        stars_earned
      )
      VALUES (
        v_date_record.user_id,
        v_date_record.activity_date,
        v_date_record.exercises_completed,
        v_date_record.lessons_completed,
        v_date_record.stars_earned
      )
      ON CONFLICT (user_id, activity_date)
      DO UPDATE SET
        exercises_completed = learning_activity_days.exercises_completed + EXCLUDED.exercises_completed;
      
      v_rows_inserted := v_rows_inserted + 1;
    END LOOP;
    
    -- Update the learning days counter for this user
    PERFORM update_learning_days_counter(v_user.id);
  END LOOP;
  
  RAISE NOTICE 'Backfill complete. Processed % activity records.', v_rows_inserted;
END $$;

-- ============================================================================
-- PART 8: Validation Queries
-- ============================================================================

-- Verify migration success
DO $$
DECLARE
  v_total_users INTEGER;
  v_users_with_days INTEGER;
  v_total_activity_rows INTEGER;
BEGIN
  SELECT COUNT(*) INTO v_total_users FROM profiles;
  SELECT COUNT(*) INTO v_users_with_days FROM profiles WHERE total_learning_days > 0;
  SELECT COUNT(*) INTO v_total_activity_rows FROM learning_activity_days;
  
  RAISE NOTICE '=== Migration 006 Validation ===';
  RAISE NOTICE 'Total users: %', v_total_users;
  RAISE NOTICE 'Users with learning days: %', v_users_with_days;
  RAISE NOTICE 'Total activity day records: %', v_total_activity_rows;
  RAISE NOTICE '================================';
END $$;

-- ============================================================================
-- ROLLBACK FUNCTION (For Emergency Use Only)
-- ============================================================================

CREATE OR REPLACE FUNCTION rollback_migration_006()
RETURNS VOID AS $$
BEGIN
  RAISE NOTICE 'Rolling back Migration 006: Learning Days...';
  
  -- Drop triggers
  DROP TRIGGER IF EXISTS learning_activity_update_trigger ON learning_activity_days;
  DROP TRIGGER IF EXISTS learning_activity_insert_trigger ON learning_activity_days;
  
  -- Drop functions
  DROP FUNCTION IF EXISTS trigger_update_learning_days();
  DROP FUNCTION IF EXISTS get_activity_stats(UUID, INT);
  DROP FUNCTION IF EXISTS get_learning_streak_calendar(UUID, INT);
  DROP FUNCTION IF EXISTS update_learning_days_counter(UUID);
  DROP FUNCTION IF EXISTS get_total_learning_days(UUID);
  DROP FUNCTION IF EXISTS record_daily_activity(UUID, INT, INT, INT, DATE);
  
  -- Drop view
  DROP VIEW IF EXISTS learning_days_summary;
  
  -- Drop table (CASCADE to remove RLS policies)
  DROP TABLE IF EXISTS learning_activity_days CASCADE;
  
  -- Remove columns from profiles
  ALTER TABLE profiles DROP COLUMN IF EXISTS last_activity_date;
  ALTER TABLE profiles DROP COLUMN IF EXISTS total_learning_days;
  
  -- Drop indexes
  DROP INDEX IF EXISTS idx_profiles_last_activity;
  DROP INDEX IF EXISTS idx_profiles_learning_days;
  
  RAISE NOTICE 'Rollback complete. Migration 006 has been reversed.';
END;
$$ LANGUAGE plpgsql;

COMMENT ON FUNCTION rollback_migration_006 IS 
  'Emergency rollback function - removes all changes from Migration 006';

-- ============================================================================
-- Migration Complete
-- ============================================================================
-- Execute: Apply this migration to your Supabase project
-- Test: SELECT * FROM learning_days_summary;
-- Use: PERFORM record_daily_activity(auth.uid(), 1, 0, 1);
-- ============================================================================

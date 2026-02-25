-- ============================================================================
-- Learning Days Backfill Script
-- Description: Standalone script to populate historical learning_activity_days
-- ============================================================================
-- This script can be run independently if backfill needs to be repeated
-- or if the main migration was run without the backfill section
-- ============================================================================

DO $$
DECLARE
  v_user RECORD;
  v_date_record RECORD;
  v_rows_inserted INTEGER := 0;
  v_start_time TIMESTAMPTZ;
  v_end_time TIMESTAMPTZ;
BEGIN
  v_start_time := clock_timestamp();
  RAISE NOTICE '=== Learning Days Backfill Script ===';
  RAISE NOTICE 'Started at: %', v_start_time;
  RAISE NOTICE 'Processing historical data...';
  RAISE NOTICE '';
  
  -- Loop through all users
  FOR v_user IN 
    SELECT DISTINCT id, username FROM profiles ORDER BY id
  LOOP
    RAISE NOTICE 'Processing user: % (ID: %)', v_user.username, v_user.id;
    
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
        stars_earned = learning_activity_days.stars_earned + EXCLUDED.stars_earned,
        updated_at = NOW();
      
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
        exercises_completed = learning_activity_days.exercises_completed + EXCLUDED.exercises_completed,
        updated_at = NOW();
      
      v_rows_inserted := v_rows_inserted + 1;
    END LOOP;
    
    -- Update the learning days counter for this user
    PERFORM update_learning_days_counter(v_user.id);
    
    -- Show progress for this user
    DECLARE
      v_user_days INTEGER;
    BEGIN
      SELECT total_learning_days INTO v_user_days FROM profiles WHERE id = v_user.id;
      RAISE NOTICE '  → User % has % learning days', v_user.username, v_user_days;
    END;
  END LOOP;
  
  v_end_time := clock_timestamp();
  
  RAISE NOTICE '';
  RAISE NOTICE '=== Backfill Complete ===';
  RAISE NOTICE 'Activity records processed: %', v_rows_inserted;
  RAISE NOTICE 'Execution time: %', v_end_time - v_start_time;
  RAISE NOTICE '';
  
  -- Show summary statistics
  DECLARE
    v_total_users INTEGER;
    v_users_with_days INTEGER;
    v_total_activity_rows INTEGER;
    v_avg_days NUMERIC;
  BEGIN
    SELECT COUNT(*) INTO v_total_users FROM profiles;
    SELECT COUNT(*) INTO v_users_with_days FROM profiles WHERE total_learning_days > 0;
    SELECT COUNT(*) INTO v_total_activity_rows FROM learning_activity_days;
    SELECT ROUND(AVG(total_learning_days), 2) INTO v_avg_days FROM profiles WHERE total_learning_days > 0;
    
    RAISE NOTICE '=== Summary Statistics ===';
    RAISE NOTICE 'Total users: %', v_total_users;
    RAISE NOTICE 'Users with learning days: %', v_users_with_days;
    RAISE NOTICE 'Total activity day records: %', v_total_activity_rows;
    RAISE NOTICE 'Average learning days per user: %', v_avg_days;
    RAISE NOTICE '==========================';
  END;
END $$;

-- ============================================================================
-- Verification Queries
-- ============================================================================

-- Check top 10 users by learning days
SELECT 
  username,
  display_name,
  grade_level,
  total_learning_days,
  last_activity_date,
  streak_days AS old_streak
FROM profiles
WHERE total_learning_days > 0
ORDER BY total_learning_days DESC
LIMIT 10;

-- Check recent activity
SELECT 
  p.username,
  lad.activity_date,
  lad.exercises_completed,
  lad.lessons_completed,
  lad.stars_earned
FROM learning_activity_days lad
JOIN profiles p ON p.id = lad.user_id
WHERE lad.activity_date >= CURRENT_DATE - 7
ORDER BY lad.activity_date DESC, p.username
LIMIT 20;

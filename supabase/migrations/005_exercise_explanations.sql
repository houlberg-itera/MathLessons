-- ============================================================================
-- Migration 005: Exercise Explanations ("Hvorfor?" Feature)
-- Description: Add metacognitive explanation support for exercises
-- Feature: Issue #34 - "Hvorfor?" (Why?) Explanation Panel
-- Created: 2026-02-25
-- ============================================================================

-- ============================================================================
-- PART 1: Schema Changes - Exercises Table
-- ============================================================================

-- Add explanation columns to exercises table
-- All columns are nullable to maintain backward compatibility

-- Main explanation text in Danish
ALTER TABLE exercises
  ADD COLUMN IF NOT EXISTS explanation_text TEXT;

-- URL to visual aid (SVG/PNG diagram)
ALTER TABLE exercises
  ADD COLUMN IF NOT EXISTS explanation_visual_url TEXT;

-- Age-adaptive explanations (JSONB)
-- Structure: { "grades_1_2": "...", "grades_3_4": "...", "grades_5_6": "..." }
ALTER TABLE exercises
  ADD COLUMN IF NOT EXISTS explanation_grade_adaptive JSONB DEFAULT NULL;

-- Create index for exercises with explanations (analytics queries)
CREATE INDEX IF NOT EXISTS idx_exercises_with_explanations 
  ON exercises(id) 
  WHERE explanation_text IS NOT NULL;

-- Create GIN index for JSONB grade-adaptive explanations
CREATE INDEX IF NOT EXISTS idx_exercises_explanation_adaptive 
  ON exercises USING GIN (explanation_grade_adaptive)
  WHERE explanation_grade_adaptive IS NOT NULL;

-- Comments
COMMENT ON COLUMN exercises.explanation_text IS 
  'Optional Danish explanation of why the answer is correct (metacognitive support)';

COMMENT ON COLUMN exercises.explanation_visual_url IS 
  'Optional URL to visual aid/diagram for explanation (SVG or PNG)';

COMMENT ON COLUMN exercises.explanation_grade_adaptive IS 
  'Age-specific explanations in JSONB format: {"grades_1_2": "simple", "grades_3_4": "medium", "grades_5_6": "advanced"}';

-- ============================================================================
-- PART 2: Explanation Views Tracking Table
-- ============================================================================

-- Track when students view explanations (for analytics and pedagogy research)
CREATE TABLE IF NOT EXISTS explanation_views (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  exercise_id INTEGER NOT NULL REFERENCES exercises(id) ON DELETE CASCADE,
  viewed_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
  session_id UUID NOT NULL, -- Groups views by lesson session
  time_spent_seconds INTEGER CHECK (time_spent_seconds >= 0), -- Optional: how long they read
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- Indexes for analytics queries
CREATE INDEX idx_explanation_views_user_id 
  ON explanation_views(user_id);

CREATE INDEX idx_explanation_views_exercise_id 
  ON explanation_views(exercise_id);

CREATE INDEX idx_explanation_views_session_id 
  ON explanation_views(session_id);

CREATE INDEX idx_explanation_views_viewed_at 
  ON explanation_views(viewed_at DESC);

-- Composite index for user + exercise analytics
CREATE INDEX idx_explanation_views_user_exercise 
  ON explanation_views(user_id, exercise_id);

-- Comments
COMMENT ON TABLE explanation_views IS 
  'Track when students view "Hvorfor?" explanations for analytics and pedagogical research';

COMMENT ON COLUMN explanation_views.session_id IS 
  'Groups explanation views by lesson session (UUID generated at session start)';

COMMENT ON COLUMN explanation_views.time_spent_seconds IS 
  'Optional: Duration student spent reading explanation (for engagement metrics)';

-- ============================================================================
-- PART 3: Row-Level Security (RLS) Policies
-- ============================================================================

-- Enable RLS on explanation_views
ALTER TABLE explanation_views ENABLE ROW LEVEL SECURITY;

-- Policy: Users can view their own explanation history
CREATE POLICY explanation_views_select_own
  ON explanation_views
  FOR SELECT
  USING (auth.uid() = user_id);

-- Policy: Users can insert their own explanation views
CREATE POLICY explanation_views_insert_own
  ON explanation_views
  FOR INSERT
  WITH CHECK (auth.uid() = user_id);

-- Policy: Users can delete their own explanation views (GDPR compliance)
CREATE POLICY explanation_views_delete_own
  ON explanation_views
  FOR DELETE
  USING (auth.uid() = user_id);

-- Comments
COMMENT ON POLICY explanation_views_select_own ON explanation_views IS 
  'Users can view their own explanation view history';

COMMENT ON POLICY explanation_views_insert_own ON explanation_views IS 
  'Users can record when they view explanations';

COMMENT ON POLICY explanation_views_delete_own ON explanation_views IS 
  'Users can delete their explanation view history (GDPR compliance)';

-- ============================================================================
-- PART 4: Helper Functions
-- ============================================================================

-- Function: Get age-appropriate explanation for a grade
CREATE OR REPLACE FUNCTION get_explanation_for_grade(
  p_exercise_id INTEGER,
  p_grade INTEGER
) RETURNS TEXT AS $$
DECLARE
  v_explanation TEXT;
  v_adaptive_explanations JSONB;
  v_grade_key TEXT;
BEGIN
  -- Get exercise explanations
  SELECT 
    explanation_text,
    explanation_grade_adaptive
  INTO 
    v_explanation,
    v_adaptive_explanations
  FROM exercises
  WHERE id = p_exercise_id;

  -- If no adaptive explanations, return default
  IF v_adaptive_explanations IS NULL THEN
    RETURN v_explanation;
  END IF;

  -- Determine grade key
  v_grade_key := CASE
    WHEN p_grade <= 2 THEN 'grades_1_2'
    WHEN p_grade <= 4 THEN 'grades_3_4'
    ELSE 'grades_5_6'
  END;

  -- Return grade-specific explanation, fallback to default
  RETURN COALESCE(
    v_adaptive_explanations->>v_grade_key,
    v_explanation
  );
END;
$$ LANGUAGE plpgsql STABLE;

COMMENT ON FUNCTION get_explanation_for_grade IS 
  'Get age-appropriate explanation for a student grade level (1-6)';

-- Function: Get explanation view statistics for an exercise
CREATE OR REPLACE FUNCTION get_explanation_stats(p_exercise_id INTEGER)
RETURNS TABLE (
  exercise_id INTEGER,
  total_views BIGINT,
  unique_students BIGINT,
  avg_time_spent_seconds NUMERIC,
  view_rate_percent NUMERIC -- % of students who view explanation after completing exercise
) AS $$
BEGIN
  RETURN QUERY
  SELECT 
    p_exercise_id as exercise_id,
    COUNT(*) as total_views,
    COUNT(DISTINCT user_id) as unique_students,
    ROUND(AVG(time_spent_seconds), 1) as avg_time_spent_seconds,
    -- Calculate view rate (views / attempts)
    ROUND(
      (COUNT(DISTINCT ev.user_id)::NUMERIC / 
       NULLIF(COUNT(DISTINCT ea.user_id), 0) * 100),
      1
    ) as view_rate_percent
  FROM explanation_views ev
  FULL OUTER JOIN exercise_attempts ea 
    ON ea.exercise_id = p_exercise_id
  WHERE ev.exercise_id = p_exercise_id;
END;
$$ LANGUAGE plpgsql STABLE;

COMMENT ON FUNCTION get_explanation_stats IS 
  'Get analytics for explanation views: total views, unique students, avg time, view rate';

-- Function: Record explanation view (convenience function)
CREATE OR REPLACE FUNCTION record_explanation_view(
  p_user_id UUID,
  p_exercise_id INTEGER,
  p_session_id UUID,
  p_time_spent_seconds INTEGER DEFAULT NULL
) RETURNS UUID AS $$
DECLARE
  v_view_id UUID;
BEGIN
  INSERT INTO explanation_views (
    user_id,
    exercise_id,
    session_id,
    time_spent_seconds
  ) VALUES (
    p_user_id,
    p_exercise_id,
    p_session_id,
    p_time_spent_seconds
  )
  RETURNING id INTO v_view_id;
  
  RETURN v_view_id;
END;
$$ LANGUAGE plpgsql;

COMMENT ON FUNCTION record_explanation_view IS 
  'Convenience function to record an explanation view event';

-- ============================================================================
-- PART 5: Analytics Views
-- ============================================================================

-- View: Explanation engagement summary
CREATE OR REPLACE VIEW explanation_engagement_summary AS
SELECT 
  e.id as exercise_id,
  e.type as exercise_type,
  l.topic,
  l.grade_level,
  COUNT(DISTINCT ev.user_id) as students_viewed,
  COUNT(ev.id) as total_views,
  ROUND(AVG(ev.time_spent_seconds), 1) as avg_time_seconds,
  -- Calculate view rate
  ROUND(
    (COUNT(DISTINCT ev.user_id)::NUMERIC / 
     NULLIF(COUNT(DISTINCT ea.user_id), 0) * 100),
    1
  ) as view_rate_percent
FROM exercises e
LEFT JOIN lessons l ON e.lesson_id = l.id
LEFT JOIN explanation_views ev ON e.id = ev.exercise_id
LEFT JOIN exercise_attempts ea ON e.id = ea.exercise_id
WHERE e.explanation_text IS NOT NULL
GROUP BY e.id, e.type, l.topic, l.grade_level
ORDER BY view_rate_percent DESC NULLS LAST;

COMMENT ON VIEW explanation_engagement_summary IS 
  'Summary of explanation engagement metrics per exercise';

-- ============================================================================
-- PART 6: Rollback Support
-- ============================================================================

-- Function to rollback migration 005
CREATE OR REPLACE FUNCTION rollback_migration_005() RETURNS void AS $$
BEGIN
  RAISE NOTICE 'Rolling back migration 005: Exercise Explanations';
  
  -- Drop views
  DROP VIEW IF EXISTS explanation_engagement_summary;
  
  -- Drop helper functions
  DROP FUNCTION IF EXISTS get_explanation_for_grade(INTEGER, INTEGER);
  DROP FUNCTION IF EXISTS get_explanation_stats(INTEGER);
  DROP FUNCTION IF EXISTS record_explanation_view(UUID, INTEGER, UUID, INTEGER);
  
  -- Drop RLS policies
  DROP POLICY IF EXISTS explanation_views_select_own ON explanation_views;
  DROP POLICY IF EXISTS explanation_views_insert_own ON explanation_views;
  DROP POLICY IF EXISTS explanation_views_delete_own ON explanation_views;
  
  -- Drop table
  DROP TABLE IF EXISTS explanation_views;
  
  -- Drop indexes
  DROP INDEX IF EXISTS idx_exercises_with_explanations;
  DROP INDEX IF EXISTS idx_exercises_explanation_adaptive;
  
  -- Drop columns from exercises table
  ALTER TABLE exercises DROP COLUMN IF EXISTS explanation_grade_adaptive;
  ALTER TABLE exercises DROP COLUMN IF EXISTS explanation_visual_url;
  ALTER TABLE exercises DROP COLUMN IF EXISTS explanation_text;
  
  RAISE NOTICE 'Migration 005 rolled back successfully';
END;
$$ LANGUAGE plpgsql;

COMMENT ON FUNCTION rollback_migration_005 IS 
  'Rollback migration 005 (Exercise Explanations) - removes all explanation features';

-- ============================================================================
-- PART 7: Verification
-- ============================================================================

-- Verify migration success
DO $$
BEGIN
  -- Check explanation columns exist
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns 
    WHERE table_name = 'exercises' AND column_name = 'explanation_text'
  ) THEN
    RAISE EXCEPTION 'Migration failed: explanation_text column not created';
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns 
    WHERE table_name = 'exercises' AND column_name = 'explanation_visual_url'
  ) THEN
    RAISE EXCEPTION 'Migration failed: explanation_visual_url column not created';
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns 
    WHERE table_name = 'exercises' AND column_name = 'explanation_grade_adaptive'
  ) THEN
    RAISE EXCEPTION 'Migration failed: explanation_grade_adaptive column not created';
  END IF;

  -- Check explanation_views table exists
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.tables 
    WHERE table_name = 'explanation_views'
  ) THEN
    RAISE EXCEPTION 'Migration failed: explanation_views table not created';
  END IF;

  RAISE NOTICE '✓ Migration 005 completed successfully';
  RAISE NOTICE '✓ Explanation columns added to exercises table';
  RAISE NOTICE '✓ Explanation views tracking table created';
  RAISE NOTICE '✓ RLS policies enabled';
  RAISE NOTICE '✓ Helper functions created';
  RAISE NOTICE '✓ Analytics views created';
END $$;

-- Display summary
SELECT 
  'Migration 005 Summary' as status,
  (SELECT COUNT(*) FROM exercises) as total_exercises,
  (SELECT COUNT(*) FROM exercises WHERE explanation_text IS NOT NULL) as exercises_with_explanations,
  (SELECT COUNT(*) FROM explanation_views) as explanation_views_recorded;

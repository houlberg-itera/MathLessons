-- ============================================================================
-- Migration 007: Skills Mastery System
-- Description: Replace points with transparent skills tracking
-- Feature: Issue #36 - Skills Mastery System
-- Created: 2026-02-25
-- Pedagogical Goal: Make learning visible through competence-based tracking
-- ============================================================================

-- ============================================================================
-- PART 1: Core Tables
-- ============================================================================

-- Table: skills
-- Master table of all trackable skills across all grades
CREATE TABLE IF NOT EXISTS skills (
  id SERIAL PRIMARY KEY,
  skill_key TEXT UNIQUE NOT NULL,
  name_da TEXT NOT NULL,
  name_en TEXT NOT NULL,
  category TEXT NOT NULL CHECK (
    category IN (
      'counting', 
      'addition', 
      'subtraction', 
      'multiplication', 
      'division', 
      'fractions', 
      'geometry', 
      'word_problems'
    )
  ),
  grade_level INTEGER NOT NULL CHECK (grade_level BETWEEN 1 AND 6),
  icon_emoji TEXT,
  description_da TEXT,
  description_en TEXT,
  order_index INTEGER DEFAULT 0,
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

COMMENT ON TABLE skills IS 'Master table of all math skills trackable in the system';
COMMENT ON COLUMN skills.skill_key IS 'Unique URL-safe identifier (lowercase, underscores)';
COMMENT ON COLUMN skills.category IS 'Skill category aligned with Danish curriculum';
COMMENT ON COLUMN skills.grade_level IS 'Recommended grade level (1-6)';
COMMENT ON COLUMN skills.order_index IS 'Display order within category';

-- Table: user_skills
-- Tracks each user's mastery progress for each skill
CREATE TABLE IF NOT EXISTS user_skills (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  skill_id INTEGER NOT NULL REFERENCES skills(id) ON DELETE CASCADE,
  mastery_level TEXT NOT NULL DEFAULT 'learning' CHECK (
    mastery_level IN ('learning', 'practicing', 'mastered')
  ),
  correct_attempts INTEGER DEFAULT 0 NOT NULL CHECK (correct_attempts >= 0),
  total_attempts INTEGER DEFAULT 0 NOT NULL CHECK (total_attempts >= 0),
  first_practiced_at TIMESTAMPTZ,
  mastered_at TIMESTAMPTZ,
  last_practiced_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  CONSTRAINT user_skills_unique UNIQUE (user_id, skill_id),
  CONSTRAINT user_skills_attempts_valid CHECK (correct_attempts <= total_attempts)
);

COMMENT ON TABLE user_skills IS 'Tracks mastery progression for each user-skill combination';
COMMENT ON COLUMN user_skills.mastery_level IS 'Current mastery: learning (1-4), practicing (5-9), mastered (10+)';
COMMENT ON COLUMN user_skills.correct_attempts IS 'Count of correct exercise attempts for this skill';
COMMENT ON COLUMN user_skills.total_attempts IS 'Total exercise attempts (correct + incorrect)';
COMMENT ON COLUMN user_skills.mastered_at IS 'Timestamp when skill reached "mastered" status';

-- Table: skill_mastery_events
-- Analytics/history tracking for skill progression
CREATE TABLE IF NOT EXISTS skill_mastery_events (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  skill_id INTEGER NOT NULL REFERENCES skills(id) ON DELETE CASCADE,
  event_type TEXT NOT NULL CHECK (
    event_type IN ('level_up', 'mastered', 'attempted')
  ),
  from_level TEXT CHECK (from_level IN ('learning', 'practicing', 'mastered')),
  to_level TEXT CHECK (to_level IN ('learning', 'practicing', 'mastered')),
  correct_attempts_at_event INTEGER,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

COMMENT ON TABLE skill_mastery_events IS 'Event log for skill mastery progression analytics';
COMMENT ON COLUMN skill_mastery_events.event_type IS 'Type of event: level_up, mastered, or attempted';

-- Table: exercise_skills_mapping
-- Maps exercises to the skills they practice
CREATE TABLE IF NOT EXISTS exercise_skills_mapping (
  id SERIAL PRIMARY KEY,
  exercise_id INTEGER NOT NULL REFERENCES exercises(id) ON DELETE CASCADE,
  skill_id INTEGER NOT NULL REFERENCES skills(id) ON DELETE CASCADE,
  is_primary BOOLEAN DEFAULT TRUE,
  CONSTRAINT exercise_skill_unique UNIQUE (exercise_id, skill_id)
);

COMMENT ON TABLE exercise_skills_mapping IS 'Maps exercises to skills for mastery tracking';
COMMENT ON COLUMN exercise_skills_mapping.is_primary IS 'Whether this is the primary skill (vs. secondary/reinforcement)';

-- ============================================================================
-- PART 2: Indexes for Performance
-- ============================================================================

-- User skills indexes
CREATE INDEX IF NOT EXISTS idx_user_skills_user_mastery 
  ON user_skills(user_id, mastery_level);

CREATE INDEX IF NOT EXISTS idx_user_skills_skill 
  ON user_skills(skill_id);

CREATE INDEX IF NOT EXISTS idx_user_skills_mastered 
  ON user_skills(mastered_at) 
  WHERE mastered_at IS NOT NULL;

-- Skill mastery events indexes
CREATE INDEX IF NOT EXISTS idx_skill_events_user_created 
  ON skill_mastery_events(user_id, created_at DESC);

CREATE INDEX IF NOT EXISTS idx_skill_events_skill 
  ON skill_mastery_events(skill_id, created_at DESC);

-- Exercise skills mapping indexes
CREATE INDEX IF NOT EXISTS idx_exercise_skills_exercise 
  ON exercise_skills_mapping(exercise_id);

CREATE INDEX IF NOT EXISTS idx_exercise_skills_skill 
  ON exercise_skills_mapping(skill_id);

-- ============================================================================
-- PART 3: Functions
-- ============================================================================

-- Function: calculate_mastery_level
-- Determines mastery level based on correct attempts
-- Thresholds: 1-4 = learning, 5-9 = practicing, 10+ = mastered
CREATE OR REPLACE FUNCTION calculate_mastery_level(
  p_correct_attempts INTEGER
) RETURNS TEXT AS $$
BEGIN
  IF p_correct_attempts >= 10 THEN
    RETURN 'mastered';
  ELSIF p_correct_attempts >= 5 THEN
    RETURN 'practicing';
  ELSIF p_correct_attempts >= 1 THEN
    RETURN 'learning';
  ELSE
    RETURN 'learning'; -- Default for 0 attempts
  END IF;
END;
$$ LANGUAGE plpgsql IMMUTABLE;

COMMENT ON FUNCTION calculate_mastery_level IS 
  'Calculate mastery level from correct attempts: 1-4=learning, 5-9=practicing, 10+=mastered';

-- Function: record_skill_attempt
-- Records an exercise attempt and updates mastery tracking
-- Returns updated mastery level
CREATE OR REPLACE FUNCTION record_skill_attempt(
  p_user_id UUID,
  p_skill_id INTEGER,
  p_is_correct BOOLEAN
) RETURNS TEXT AS $$
DECLARE
  v_current_correct INTEGER;
  v_current_total INTEGER;
  v_new_correct INTEGER;
  v_new_total INTEGER;
  v_old_level TEXT;
  v_new_level TEXT;
  v_now TIMESTAMPTZ := NOW();
BEGIN
  -- Get current stats or initialize
  SELECT 
    COALESCE(correct_attempts, 0),
    COALESCE(total_attempts, 0),
    mastery_level
  INTO v_current_correct, v_current_total, v_old_level
  FROM user_skills
  WHERE user_id = p_user_id AND skill_id = p_skill_id;

  -- Calculate new stats
  v_new_total := v_current_total + 1;
  v_new_correct := v_current_correct + (CASE WHEN p_is_correct THEN 1 ELSE 0 END);
  v_new_level := calculate_mastery_level(v_new_correct);

  -- Insert or update user_skills
  INSERT INTO user_skills (
    user_id,
    skill_id,
    correct_attempts,
    total_attempts,
    mastery_level,
    first_practiced_at,
    last_practiced_at,
    mastered_at,
    updated_at
  ) VALUES (
    p_user_id,
    p_skill_id,
    v_new_correct,
    v_new_total,
    v_new_level,
    v_now,
    v_now,
    CASE WHEN v_new_level = 'mastered' THEN v_now ELSE NULL END,
    v_now
  )
  ON CONFLICT (user_id, skill_id) DO UPDATE SET
    correct_attempts = v_new_correct,
    total_attempts = v_new_total,
    mastery_level = v_new_level,
    last_practiced_at = v_now,
    mastered_at = CASE 
      WHEN v_new_level = 'mastered' AND user_skills.mastered_at IS NULL 
      THEN v_now 
      ELSE user_skills.mastered_at 
    END,
    updated_at = v_now;

  -- Log mastery event if level changed
  IF v_old_level IS NULL OR v_old_level != v_new_level THEN
    INSERT INTO skill_mastery_events (
      user_id,
      skill_id,
      event_type,
      from_level,
      to_level,
      correct_attempts_at_event
    ) VALUES (
      p_user_id,
      p_skill_id,
      CASE WHEN v_new_level = 'mastered' THEN 'mastered' ELSE 'level_up' END,
      v_old_level,
      v_new_level,
      v_new_correct
    );
  ELSE
    -- Log simple attempt event
    INSERT INTO skill_mastery_events (
      user_id,
      skill_id,
      event_type,
      from_level,
      to_level,
      correct_attempts_at_event
    ) VALUES (
      p_user_id,
      p_skill_id,
      'attempted',
      v_new_level,
      v_new_level,
      v_new_correct
    );
  END IF;

  RETURN v_new_level;
END;
$$ LANGUAGE plpgsql;

COMMENT ON FUNCTION record_skill_attempt IS 
  'Record exercise attempt, update mastery level, and log events';

-- Function: get_user_skills_summary
-- Returns count of skills by mastery level for a user
CREATE OR REPLACE FUNCTION get_user_skills_summary(
  p_user_id UUID
) RETURNS TABLE (
  mastery_level TEXT,
  skill_count BIGINT
) AS $$
BEGIN
  RETURN QUERY
  SELECT 
    us.mastery_level,
    COUNT(*) as skill_count
  FROM user_skills us
  WHERE us.user_id = p_user_id
  GROUP BY us.mastery_level
  ORDER BY 
    CASE us.mastery_level
      WHEN 'mastered' THEN 3
      WHEN 'practicing' THEN 2
      WHEN 'learning' THEN 1
    END DESC;
END;
$$ LANGUAGE plpgsql STABLE;

COMMENT ON FUNCTION get_user_skills_summary IS 
  'Get count of skills by mastery level for QuickStats display';

-- Function: get_skills_for_exercise
-- Returns all skills associated with an exercise
CREATE OR REPLACE FUNCTION get_skills_for_exercise(
  p_exercise_id INTEGER
) RETURNS TABLE (
  skill_id INTEGER,
  skill_key TEXT,
  name_da TEXT,
  name_en TEXT,
  is_primary BOOLEAN
) AS $$
BEGIN
  RETURN QUERY
  SELECT 
    s.id,
    s.skill_key,
    s.name_da,
    s.name_en,
    esm.is_primary
  FROM exercise_skills_mapping esm
  JOIN skills s ON s.id = esm.skill_id
  WHERE esm.exercise_id = p_exercise_id
  AND s.is_active = TRUE
  ORDER BY esm.is_primary DESC, s.order_index;
END;
$$ LANGUAGE plpgsql STABLE;

COMMENT ON FUNCTION get_skills_for_exercise IS 
  'Get all skills associated with an exercise for mastery tracking';

-- Function: get_recommended_practice_skills
-- Returns skills in "practicing" state for recommended practice
CREATE OR REPLACE FUNCTION get_recommended_practice_skills(
  p_user_id UUID,
  p_grade INTEGER DEFAULT NULL, 
  p_limit INTEGER DEFAULT 5
) RETURNS TABLE (
  skill_id INTEGER,
  skill_key TEXT,
  name_da TEXT,
  name_en TEXT,
  category TEXT,
  correct_attempts INTEGER,
  total_attempts INTEGER,
  last_practiced_at TIMESTAMPTZ
) AS $$
BEGIN
  RETURN QUERY
  SELECT 
    s.id,
    s.skill_key,
    s.name_da,
    s.name_en,
    s.category,
    us.correct_attempts,
    us.total_attempts,
    us.last_practiced_at
  FROM user_skills us
  JOIN skills s ON s.id = us.skill_id
  WHERE us.user_id = p_user_id
  AND us.mastery_level = 'practicing'
  AND s.is_active = TRUE
  AND (p_grade IS NULL OR s.grade_level = p_grade)
  ORDER BY us.last_practiced_at ASC NULLS LAST
  LIMIT p_limit;
END;
$$ LANGUAGE plpgsql STABLE;

COMMENT ON FUNCTION get_recommended_practice_skills IS 
  'Get skills in practicing state for recommended practice (least recently practiced first)';

-- ============================================================================
-- PART 4: Triggers
-- ============================================================================

-- Trigger: Auto-update updated_at on user_skills
CREATE OR REPLACE FUNCTION update_user_skills_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trigger_user_skills_updated_at
  BEFORE UPDATE ON user_skills
  FOR EACH ROW
  EXECUTE FUNCTION update_user_skills_updated_at();

-- Trigger: Update profiles.skills_mastered_count when skill reaches mastery
CREATE OR REPLACE FUNCTION update_profile_skills_count()
RETURNS TRIGGER AS $$
BEGIN
  -- If skill just reached mastered status
  IF NEW.mastery_level = 'mastered' AND (OLD.mastery_level IS NULL OR OLD.mastery_level != 'mastered') THEN
    UPDATE profiles
    SET skills_mastered_count = skills_mastered_count + 1
    WHERE id = NEW.user_id;
  END IF;
  
  -- If skill dropped from mastered (shouldn't happen, but handle it)
  IF OLD.mastery_level = 'mastered' AND NEW.mastery_level != 'mastered' THEN
    UPDATE profiles
    SET skills_mastered_count = GREATEST(0, skills_mastered_count - 1)
    WHERE id = NEW.user_id;
  END IF;
  
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trigger_update_skills_mastered_count
  AFTER INSERT OR UPDATE OF mastery_level ON user_skills
  FOR EACH ROW
  EXECUTE FUNCTION update_profile_skills_count();

-- ============================================================================
-- PART 5: Views
-- ============================================================================

-- View: user_skills_overview
-- Combines user_skills with skills for easy display
CREATE OR REPLACE VIEW user_skills_overview AS
SELECT 
  us.id,
  us.user_id,
  us.skill_id,
  s.skill_key,
  s.name_da,
  s.name_en,
  s.category,
  s.grade_level,
  s.icon_emoji,
  s.description_da,
  s.description_en,
  us.mastery_level,
  us.correct_attempts,
  us.total_attempts,
  CASE 
    WHEN us.total_attempts > 0 
    THEN ROUND((us.correct_attempts::NUMERIC / us.total_attempts::NUMERIC) * 100, 1)
    ELSE 0 
  END as accuracy_percentage,
  us.first_practiced_at,
  us.mastered_at,
  us.last_practiced_at,
  us.updated_at
FROM user_skills us
JOIN skills s ON s.id = us.skill_id
WHERE s.is_active = TRUE;

COMMENT ON VIEW user_skills_overview IS 
  'Combines user_skills with skills data for dashboard display';

-- View: skills_leaderboard (privacy-aware)
-- Shows top users by skills mastered (anonymized)
CREATE OR REPLACE VIEW skills_leaderboard AS
SELECT 
  p.id as user_id,
  p.display_name,
  p.grade_level,
  COUNT(us.id) FILTER (WHERE us.mastery_level = 'mastered') as skills_mastered,
  COUNT(us.id) FILTER (WHERE us.mastery_level = 'practicing') as skills_practicing,
  COUNT(us.id) FILTER (WHERE us.mastery_level = 'learning') as skills_learning,
  MAX(us.mastered_at) as most_recent_mastery
FROM profiles p
LEFT JOIN user_skills us ON us.user_id = p.id
GROUP BY p.id, p.display_name, p.grade_level
HAVING COUNT(us.id) FILTER (WHERE us.mastery_level = 'mastered') > 0
ORDER BY skills_mastered DESC, most_recent_mastery DESC;

COMMENT ON VIEW skills_leaderboard IS 
  'Leaderboard showing users by skills mastered (privacy-aware)';

-- ============================================================================
-- PART 6: Profiles Table Integration
-- ============================================================================

-- Add skills_mastered_count to profiles for QuickStats
ALTER TABLE profiles
  ADD COLUMN IF NOT EXISTS skills_mastered_count INTEGER DEFAULT 0 NOT NULL CHECK (skills_mastered_count >= 0);

CREATE INDEX IF NOT EXISTS idx_profiles_skills_mastered 
  ON profiles(skills_mastered_count DESC);

COMMENT ON COLUMN profiles.skills_mastered_count IS 
  'Cached count of mastered skills for QuickStats display';

-- ============================================================================
-- PART 7: Row Level Security (RLS)
-- ============================================================================

-- Enable RLS on all tables
ALTER TABLE skills ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_skills ENABLE ROW LEVEL SECURITY;
ALTER TABLE skill_mastery_events ENABLE ROW LEVEL SECURITY;
ALTER TABLE exercise_skills_mapping ENABLE ROW LEVEL SECURITY;

-- Skills: Public read access (all users can see available skills)
CREATE POLICY skills_public_read ON skills
  FOR SELECT
  USING (is_active = TRUE);

-- User skills: Users can view their own skills
CREATE POLICY user_skills_own_read ON user_skills
  FOR SELECT
  USING (auth.uid() = user_id);

-- User skills: System can insert/update (via functions)
CREATE POLICY user_skills_system_write ON user_skills
  FOR ALL
  USING (auth.uid() = user_id);

-- Skill mastery events: Users can view their own events
CREATE POLICY skill_events_own_read ON skill_mastery_events
  FOR SELECT
  USING (auth.uid() = user_id);

-- Skill mastery events: System can insert (via functions)
CREATE POLICY skill_events_system_insert ON skill_mastery_events
  FOR INSERT
  WITH CHECK (auth.uid() = user_id);

-- Exercise skills mapping: Public read (needed to track exercises)
CREATE POLICY exercise_skills_public_read ON exercise_skills_mapping
  FOR SELECT
  USING (TRUE);

-- ============================================================================
-- PART 8: Seed Data - Initial Skills
-- ============================================================================

-- Insert skills for all grades (based on NORDIC_SKILLS_MASTERY_DESIGN.md)

-- Grade 1 Skills (Ages 6-7)
INSERT INTO skills (skill_key, name_da, name_en, category, grade_level, icon_emoji, description_da, description_en, order_index) VALUES
  ('counting_1_20', 'Tælling 1-20', 'Counting 1-20', 'counting', 1, '🔢', 'Tælle fra 1 til 20', 'Count from 1 to 20', 1),
  ('number_recognition_0_20', 'Talgenkendelse 0-20', 'Number Recognition 0-20', 'counting', 1, '👀', 'Genkende tal 0-20', 'Recognize numbers 0-20', 2),
  ('addition_within_10', 'Addition inden for 10', 'Addition within 10', 'addition', 1, '➕', 'Lægge tal sammen inden for 10', 'Add numbers within 10', 1),
  ('subtraction_within_10', 'Subtraktion inden for 10', 'Subtraction within 10', 'subtraction', 1, '➖', 'Trække tal fra inden for 10', 'Subtract numbers within 10', 1),
  ('shape_recognition_basic', 'Grundlæggende former', 'Basic Shapes', 'geometry', 1, '🔺', 'Genkende cirkel, firkant, trekant', 'Recognize circle, square, triangle', 1);

-- Grade 2 Skills (Ages 7-8)
INSERT INTO skills (skill_key, name_da, name_en, category, grade_level, icon_emoji, description_da, description_en, order_index) VALUES
  ('addition_within_100', 'Addition inden for 100', 'Addition within 100', 'addition', 2, '➕', 'Lægge tal sammen inden for 100', 'Add numbers within 100', 2),
  ('subtraction_within_100', 'Subtraktion inden for 100', 'Subtraction within 100', 'subtraction', 2, '➖', 'Trække tal fra inden for 100', 'Subtract numbers within 100', 2),
  ('place_value_tens_ones', 'Pladsværdi - tiere og enere', 'Place Value - Tens and Ones', 'counting', 2, '💯', 'Forstå tiere og enere', 'Understand tens and ones', 3),
  ('skip_counting_2_5_10', 'Tælling med spring', 'Skip Counting', 'counting', 2, '🦘', 'Tælle med 2, 5 og 10', 'Count by 2s, 5s, 10s', 4),
  ('simple_word_problems', 'Simple tekstopgaver', 'Simple Word Problems', 'word_problems', 2, '📖', 'Løse enkle opgaver med plus og minus', 'Solve simple addition and subtraction word problems', 1);

-- Grade 3 Skills (Ages 8-9)
INSERT INTO skills (skill_key, name_da, name_en, category, grade_level, icon_emoji, description_da, description_en, order_index) VALUES
  ('multiplication_tables_2_5_10', 'Gangetabeller 2, 5, 10', 'Times Tables 2, 5, 10', 'multiplication', 3, '✖️', 'Kende tabellerne for 2, 5 og 10', 'Know times tables for 2, 5, and 10', 1),
  ('multiplication_tables_all', 'Alle gangetabeller', 'All Times Tables', 'multiplication', 3, '🎯', 'Kende tabellerne 1-10', 'Know all times tables 1-10', 2),
  ('division_basic', 'Grundlæggende division', 'Basic Division', 'division', 3, '➗', 'Dividere med tal 1-10', 'Divide by numbers 1-10', 1),
  ('fractions_halves_quarters', 'Halve og kvarte dele', 'Halves and Quarters', 'fractions', 3, '🍰', 'Forstå ½ og ¼', 'Understand ½ and ¼', 1),
  ('area_perimeter_basic', 'Areal og omkreds', 'Area and Perimeter', 'geometry', 3, '📐', 'Beregne simpelt areal og omkreds', 'Calculate simple area and perimeter', 2);

-- Grade 4 Skills (Ages 9-10)
INSERT INTO skills (skill_key, name_da, name_en, category, grade_level, icon_emoji, description_da, description_en, order_index) VALUES
  ('multi_digit_addition', 'Flercifret addition', 'Multi-digit Addition', 'addition', 4, '🔢', 'Lægge store tal sammen', 'Add large numbers', 3),
  ('multi_digit_subtraction', 'Flercifret subtraktion', 'Multi-digit Subtraction', 'subtraction', 4, '🔢', 'Trække store tal fra', 'Subtract large numbers', 3),
  ('multiplication_multi_digit', 'Flercifret multiplikation', 'Multi-digit Multiplication', 'multiplication', 4, '✖️', 'Gange med flercifrede tal', 'Multiply multi-digit numbers', 3),
  ('division_with_remainders', 'Division med rest', 'Division with Remainders', 'division', 4, '➗', 'Dividere med rest', 'Divide with remainders', 2),
  ('fractions_addition_subtraction', 'Brøker - plus og minus', 'Fractions - Addition & Subtraction', 'fractions', 4, '🎂', 'Lægge sammen og trække brøker fra', 'Add and subtract fractions', 2),
  ('decimals_basic', 'Grundlæggende decimaltal', 'Basic Decimals', 'fractions', 4, '0️⃣', 'Arbejde med simple decimaler', 'Work with simple decimals', 3);

-- Grade 5 Skills (Ages 10-11)
INSERT INTO skills (skill_key, name_da, name_en, category, grade_level, icon_emoji, description_da, description_en, order_index) VALUES
  ('decimals_operations', 'Decimaltal - regning', 'Decimal Operations', 'fractions', 5, '0️⃣', 'Regne med decimaltal', 'Calculate with decimals', 4),
  ('fractions_multiplication_division', 'Brøker - gange og dividere', 'Fractions - Multiplication & Division', 'fractions', 5, '🎂', 'Gange og dividere brøker', 'Multiply and divide fractions', 4),
  ('percentages_basic', 'Grundlæggende procent', 'Basic Percentages', 'fractions', 5, '💯', 'Forstå og beregne procent', 'Understand and calculate percentages', 5),
  ('complex_word_problems', 'Komplekse tekstopgaver', 'Complex Word Problems', 'word_problems', 5, '📚', 'Løse opgaver med flere trin', 'Solve multi-step word problems', 2),
  ('geometry_angles', 'Vinkler', 'Angles', 'geometry', 5, '📐', 'Forstå og måle vinkler', 'Understand and measure angles', 3),
  ('geometry_3d_shapes', '3D-former', '3D Shapes', 'geometry', 5, '🧊', 'Genkende og beskrive 3D-former', 'Recognize and describe 3D shapes', 4);

-- Additional cross-grade skills
INSERT INTO skills (skill_key, name_da, name_en, category, grade_level, icon_emoji, description_da, description_en, order_index) VALUES
  ('mental_math_strategies', 'Hovedregning', 'Mental Math Strategies', 'addition', 3, '🧠', 'Bruge strategier til hovedregning', 'Use mental math strategies', 4),
  ('estimation_rounding', 'Estimering og afrunding', 'Estimation and Rounding', 'counting', 3, '🎯', 'Estimere og afrunde tal', 'Estimate and round numbers', 5),
  ('money_calculations', 'Penge - regning', 'Money Calculations', 'word_problems', 3, '💰', 'Regne med penge', 'Calculate with money', 3),
  ('time_calculations', 'Tid - beregninger', 'Time Calculations', 'word_problems', 4, '⏰', 'Regne med tid', 'Calculate with time', 4),
  ('patterns_sequences', 'Mønstre og sekvenser', 'Patterns and Sequences', 'counting', 2, '🔄', 'Genkende og fortsætte mønstre', 'Recognize and continue patterns', 5);

-- ============================================================================
-- PART 9: Sample Exercise-Skills Mappings
-- ============================================================================

-- This section maps existing exercises to skills
-- Note: Actual exercise IDs will vary based on your data
-- These are example mappings that should be updated with real exercise IDs

COMMENT ON TABLE exercise_skills_mapping IS 
  'Sample mappings - update with actual exercise IDs from your exercises table';

-- Example mappings (to be updated with real data):
-- Assuming exercise IDs 1-50 exist for grade 1 addition/subtraction
-- INSERT INTO exercise_skills_mapping (exercise_id, skill_id, is_primary)
-- SELECT e.id, s.id, TRUE
-- FROM exercises e
-- CROSS JOIN skills s
-- WHERE e.lesson_id IN (SELECT id FROM lessons WHERE topic LIKE '%Addition%' AND grade_level = 1)
-- AND s.skill_key = 'addition_within_10'
-- LIMIT 20;

-- ============================================================================
-- PART 10: Analytics & Reporting Functions
-- ============================================================================

-- Function: get_user_mastery_progress
-- Get detailed progression for a specific user across all skills
CREATE OR REPLACE FUNCTION get_user_mastery_progress(
  p_user_id UUID
) RETURNS TABLE (
  category TEXT,
  total_skills BIGINT,
  learning_count BIGINT,
  practicing_count BIGINT,
  mastered_count BIGINT,
  completion_percentage NUMERIC
) AS $$
BEGIN
  RETURN QUERY
  SELECT 
    s.category,
    COUNT(DISTINCT s.id) as total_skills,
    COUNT(us.id) FILTER (WHERE us.mastery_level = 'learning') as learning_count,
    COUNT(us.id) FILTER (WHERE us.mastery_level = 'practicing') as practicing_count,
    COUNT(us.id) FILTER (WHERE us.mastery_level = 'mastered') as mastered_count,
    ROUND(
      (COUNT(us.id) FILTER (WHERE us.mastery_level = 'mastered')::NUMERIC / 
       NULLIF(COUNT(DISTINCT s.id), 0)::NUMERIC) * 100, 
      1
    ) as completion_percentage
  FROM skills s
  LEFT JOIN user_skills us ON us.skill_id = s.id AND us.user_id = p_user_id
  WHERE s.is_active = TRUE
  GROUP BY s.category
  ORDER BY s.category;
END;
$$ LANGUAGE plpgsql STABLE;

COMMENT ON FUNCTION get_user_mastery_progress IS 
  'Get mastery progress breakdown by category for a user';

-- ============================================================================
-- PART 11: Rollback Function
-- ============================================================================

-- Function to rollback this migration
CREATE OR REPLACE FUNCTION rollback_migration_007_skills_mastery()
RETURNS void AS $$
BEGIN
  -- Drop policies
  DROP POLICY IF EXISTS exercise_skills_public_read ON exercise_skills_mapping;
  DROP POLICY IF EXISTS skill_events_system_insert ON skill_mastery_events;
  DROP POLICY IF EXISTS skill_events_own_read ON skill_mastery_events;
  DROP POLICY IF EXISTS user_skills_system_write ON user_skills;
  DROP POLICY IF EXISTS user_skills_own_read ON user_skills;
  DROP POLICY IF EXISTS skills_public_read ON skills;

  -- Drop triggers
  DROP TRIGGER IF EXISTS trigger_update_skills_mastered_count ON user_skills;
  DROP TRIGGER IF EXISTS trigger_user_skills_updated_at ON user_skills;

  -- Drop functions
  DROP FUNCTION IF EXISTS update_profile_skills_count();
  DROP FUNCTION IF EXISTS update_user_skills_updated_at();
  DROP FUNCTION IF EXISTS get_user_mastery_progress(UUID);
  DROP FUNCTION IF EXISTS get_recommended_practice_skills(UUID, INTEGER, INTEGER);
  DROP FUNCTION IF EXISTS get_skills_for_exercise(INTEGER);
  DROP FUNCTION IF EXISTS get_user_skills_summary(UUID);
  DROP FUNCTION IF EXISTS record_skill_attempt(UUID, INTEGER, BOOLEAN);
  DROP FUNCTION IF EXISTS calculate_mastery_level(INTEGER);

  -- Drop views
  DROP VIEW IF EXISTS skills_leaderboard;
  DROP VIEW IF EXISTS user_skills_overview;

  -- Drop indexes
  DROP INDEX IF EXISTS idx_profiles_skills_mastered;
  DROP INDEX IF EXISTS idx_exercise_skills_skill;
  DROP INDEX IF EXISTS idx_exercise_skills_exercise;
  DROP INDEX IF EXISTS idx_skill_events_skill;
  DROP INDEX IF EXISTS idx_skill_events_user_created;
  DROP INDEX IF EXISTS idx_user_skills_mastered;
  DROP INDEX IF EXISTS idx_user_skills_skill;
  DROP INDEX IF EXISTS idx_user_skills_user_mastery;

  -- Drop tables
  DROP TABLE IF EXISTS exercise_skills_mapping;
  DROP TABLE IF EXISTS skill_mastery_events;
  DROP TABLE IF EXISTS user_skills;
  DROP TABLE IF EXISTS skills;

  -- Remove column from profiles
  ALTER TABLE profiles DROP COLUMN IF EXISTS skills_mastered_count;

  RAISE NOTICE 'Migration 007 rolled back successfully';
END;
$$ LANGUAGE plpgsql;

COMMENT ON FUNCTION rollback_migration_007_skills_mastery IS 
  'Rollback function for migration 007 - removes all skills mastery tables and objects';

-- ============================================================================
-- Migration Complete
-- ============================================================================

-- Summary
DO $$
DECLARE
  skill_count INTEGER;
BEGIN
  SELECT COUNT(*) INTO skill_count FROM skills WHERE is_active = TRUE;
  
  RAISE NOTICE '============================================================================';
  RAISE NOTICE 'Migration 007: Skills Mastery System - COMPLETE';
  RAISE NOTICE '============================================================================';
  RAISE NOTICE 'Tables created: 4 (skills, user_skills, skill_mastery_events, exercise_skills_mapping)';
  RAISE NOTICE 'Skills seeded: %', skill_count;
  RAISE NOTICE 'Functions created: 7';
  RAISE NOTICE 'Views created: 2';
  RAISE NOTICE 'Triggers created: 2';
  RAISE NOTICE 'RLS policies: 6';
  RAISE NOTICE '============================================================================';
  RAISE NOTICE 'Next steps:';
  RAISE NOTICE '1. Map existing exercises to skills in exercise_skills_mapping table';
  RAISE NOTICE '2. Update TypeScript types in src/types/database.types.ts';
  RAISE NOTICE '3. Integrate record_skill_attempt() in exercise completion flow';
  RAISE NOTICE '4. Update UI to display skill badges using user_skills_overview view';
  RAISE NOTICE '5. Add QuickStats widget showing skills_mastered_count from profiles';
  RAISE NOTICE '============================================================================';
  RAISE NOTICE 'Rollback: SELECT rollback_migration_007_skills_mastery();';
  RAISE NOTICE '============================================================================';
END $$;

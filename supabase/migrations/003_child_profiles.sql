-- ============================================================================
-- Migration 003: Child Profiles
-- Description: Add child_profiles table and update foreign keys
--              Parent/child authentication model
-- ============================================================================

-- ============================================================================
-- TABLE: child_profiles
-- Description: Child profiles linked to parent accounts (not separate auth users)
-- ============================================================================
CREATE TABLE child_profiles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  parent_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  display_name TEXT NOT NULL CHECK (char_length(display_name) <= 20),
  avatar_id TEXT NOT NULL,
  grade_level INTEGER NOT NULL CHECK (grade_level >= 1 AND grade_level <= 5),
  pin_hash TEXT, -- bcrypt hash of 4-digit PIN (nullable = no PIN set)
  pin_expires_at TIMESTAMPTZ, -- For security, PIN expires after 24h
  
  -- Stats
  points INTEGER DEFAULT 0 NOT NULL CHECK (points >= 0),
  streak_days INTEGER DEFAULT 0 NOT NULL CHECK (streak_days >= 0),
  lessons_completed INTEGER DEFAULT 0 NOT NULL CHECK (lessons_completed >= 0),
  last_active_at TIMESTAMPTZ DEFAULT NOW(),
  
  -- Metadata
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
  updated_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
  
  -- Constraints
  CONSTRAINT valid_avatar CHECK (avatar_id IN (
    'fox', 'bear', 'rabbit', 'panda', 'koala', 'lion', 
    'tiger', 'unicorn', 'dragon', 'owl', 'penguin', 'dolphin'
  ))
);

-- Indexes
CREATE INDEX idx_child_profiles_parent_id ON child_profiles(parent_id);
CREATE INDEX idx_child_profiles_grade_level ON child_profiles(grade_level);
CREATE INDEX idx_child_profiles_last_active ON child_profiles(last_active_at DESC);

-- Trigger for updated_at
CREATE TRIGGER update_child_profiles_updated_at 
  BEFORE UPDATE ON child_profiles
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- RLS Policies
ALTER TABLE child_profiles ENABLE ROW LEVEL SECURITY;

-- Parents can view their own children
CREATE POLICY "Parents can view own children"
  ON child_profiles FOR SELECT
  USING (auth.uid() = parent_id);

-- Parents can insert their own children
CREATE POLICY "Parents can create children"
  ON child_profiles FOR INSERT
  WITH CHECK (auth.uid() = parent_id);

-- Parents can update their own children
CREATE POLICY "Parents can update own children"
  ON child_profiles FOR UPDATE
  USING (auth.uid() = parent_id);

-- Parents can delete their own children
CREATE POLICY "Parents can delete own children"
  ON child_profiles FOR DELETE
  USING (auth.uid() = parent_id);

-- Comments
COMMENT ON TABLE child_profiles IS 'Child profiles linked to parent accounts (not separate auth users)';
COMMENT ON COLUMN child_profiles.pin_hash IS 'Bcrypt hash of 4-digit PIN for quick profile switching';
COMMENT ON COLUMN child_profiles.pin_expires_at IS 'PIN expires after 24 hours for security';

-- ============================================================================
-- MIGRATION: Update foreign keys to reference child_profiles
-- ============================================================================

-- Update user_progress to reference child_profiles
ALTER TABLE user_progress 
  DROP CONSTRAINT user_progress_user_id_fkey,
  ADD CONSTRAINT user_progress_child_id_fkey 
    FOREIGN KEY (user_id) REFERENCES child_profiles(id) ON DELETE CASCADE;

-- Rename column for clarity
ALTER TABLE user_progress RENAME COLUMN user_id TO child_profile_id;

-- Update exercise_attempts to reference child_profiles
ALTER TABLE exercise_attempts 
  DROP CONSTRAINT exercise_attempts_user_id_fkey,
  ADD CONSTRAINT exercise_attempts_child_id_fkey 
    FOREIGN KEY (user_id) REFERENCES child_profiles(id) ON DELETE CASCADE;

-- Rename column for clarity
ALTER TABLE exercise_attempts RENAME COLUMN user_id TO child_profile_id;

-- Update user_achievements to reference child_profiles
ALTER TABLE user_achievements 
  DROP CONSTRAINT user_achievements_user_id_fkey,
  ADD CONSTRAINT user_achievements_child_id_fkey 
    FOREIGN KEY (user_id) REFERENCES child_profiles(id) ON DELETE CASCADE;

-- Rename column for clarity
ALTER TABLE user_achievements RENAME COLUMN user_id TO child_profile_id;

-- ============================================================================
-- Update RLS policies to use child_profile_id
-- ============================================================================

-- user_progress policies
DROP POLICY IF EXISTS "Users can view own progress" ON user_progress;
DROP POLICY IF EXISTS "Users can insert own progress" ON user_progress;
DROP POLICY IF EXISTS "Users can update own progress" ON user_progress;

CREATE POLICY "Child profiles can view own progress"
  ON user_progress FOR SELECT
  USING (child_profile_id IN (
    SELECT id FROM child_profiles WHERE parent_id = auth.uid()
  ));

CREATE POLICY "Child profiles can insert own progress"
  ON user_progress FOR INSERT
  WITH CHECK (child_profile_id IN (
    SELECT id FROM child_profiles WHERE parent_id = auth.uid()
  ));

CREATE POLICY "Child profiles can update own progress"
  ON user_progress FOR UPDATE
  USING (child_profile_id IN (
    SELECT id FROM child_profiles WHERE parent_id = auth.uid()
  ));

-- exercise_attempts policies
DROP POLICY IF EXISTS "Users can view own attempts" ON exercise_attempts;
DROP POLICY IF EXISTS "Users can insert own attempts" ON exercise_attempts;

CREATE POLICY "Child profiles can view own attempts"
  ON exercise_attempts FOR SELECT
  USING (child_profile_id IN (
    SELECT id FROM child_profiles WHERE parent_id = auth.uid()
  ));

CREATE POLICY "Child profiles can insert own attempts"
  ON exercise_attempts FOR INSERT
  WITH CHECK (child_profile_id IN (
    SELECT id FROM child_profiles WHERE parent_id = auth.uid()
  ));

-- user_achievements policies
DROP POLICY IF EXISTS "Users can view own achievements" ON user_achievements;
DROP POLICY IF EXISTS "Users can unlock achievements" ON user_achievements;

CREATE POLICY "Child profiles can view own achievements"
  ON user_achievements FOR SELECT
  USING (child_profile_id IN (
    SELECT id FROM child_profiles WHERE parent_id = auth.uid()
  ));

CREATE POLICY "Child profiles can unlock achievements"
  ON user_achievements FOR INSERT
  WITH CHECK (child_profile_id IN (
    SELECT id FROM child_profiles WHERE parent_id = auth.uid()
  ));

-- ============================================================================
-- END OF MIGRATION
-- ============================================================================

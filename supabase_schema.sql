-- ============================================================================
-- MathLessons Database Schema
-- Project: vvrcgroxipwgpoghkdrs
-- Description: Complete schema for K-5 mathematics learning platform
-- ============================================================================

-- Create custom types
CREATE TYPE lesson_difficulty AS ENUM ('easy', 'medium', 'hard');
CREATE TYPE progress_status AS ENUM ('not_started', 'in_progress', 'completed');
CREATE TYPE exercise_type AS ENUM ('multiple_choice', 'fill_blank', 'drag_drop', 'number_input', 'visual');

-- ============================================================================
-- TABLE: profiles
-- Description: Extended user profiles linked to Supabase auth.users
-- ============================================================================
CREATE TABLE profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  username TEXT UNIQUE NOT NULL,
  display_name TEXT NOT NULL,
  avatar_url TEXT,
  grade_level INTEGER NOT NULL CHECK (grade_level >= 1 AND grade_level <= 5),
  points INTEGER DEFAULT 0 NOT NULL CHECK (points >= 0),
  streak_days INTEGER DEFAULT 0 NOT NULL CHECK (streak_days >= 0),
  last_active_at TIMESTAMPTZ DEFAULT NOW(),
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
  updated_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- Indexes
CREATE INDEX idx_profiles_username ON profiles(username);
CREATE INDEX idx_profiles_grade_level ON profiles(grade_level);
CREATE INDEX idx_profiles_points ON profiles(points DESC);

-- Comments
COMMENT ON TABLE profiles IS 'User profiles extending Supabase auth with grade level, points, and streaks';
COMMENT ON COLUMN profiles.grade_level IS 'Student grade level (1-5)';
COMMENT ON COLUMN profiles.points IS 'Total accumulated points for achievements';
COMMENT ON COLUMN profiles.streak_days IS 'Consecutive days of practice';

-- ============================================================================
-- TABLE: lessons
-- Description: Mathematics lessons organized by grade, topic, and difficulty
-- ============================================================================
CREATE TABLE lessons (
  id SERIAL PRIMARY KEY,
  grade_level INTEGER NOT NULL CHECK (grade_level >= 1 AND grade_level <= 5),
  topic TEXT NOT NULL,
  title TEXT NOT NULL,
  description TEXT,
  difficulty lesson_difficulty DEFAULT 'easy' NOT NULL,
  order_num INTEGER NOT NULL,
  is_active BOOLEAN DEFAULT true NOT NULL,
  thumbnail_url TEXT,
  estimated_minutes INTEGER DEFAULT 10,
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
  updated_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
  CONSTRAINT unique_lesson_order UNIQUE (grade_level, order_num)
);

-- Indexes
CREATE INDEX idx_lessons_grade_level ON lessons(grade_level);
CREATE INDEX idx_lessons_topic ON lessons(topic);
CREATE INDEX idx_lessons_difficulty ON lessons(difficulty);
CREATE INDEX idx_lessons_active ON lessons(is_active) WHERE is_active = true;
CREATE INDEX idx_lessons_grade_order ON lessons(grade_level, order_num);

-- Comments
COMMENT ON TABLE lessons IS 'Mathematics lessons organized by grade level and topic';
COMMENT ON COLUMN lessons.order_num IS 'Sequential order within grade level';
COMMENT ON COLUMN lessons.topic IS 'Math topic (e.g., addition, fractions, geometry)';
COMMENT ON COLUMN lessons.estimated_minutes IS 'Estimated completion time';

-- ============================================================================
-- TABLE: exercises
-- Description: Individual exercises within lessons with JSONB question data
-- ============================================================================
CREATE TABLE exercises (
  id SERIAL PRIMARY KEY,
  lesson_id INTEGER NOT NULL REFERENCES lessons(id) ON DELETE CASCADE,
  type exercise_type NOT NULL,
  question_data JSONB NOT NULL,
  correct_answer JSONB NOT NULL,
  points INTEGER DEFAULT 10 NOT NULL CHECK (points > 0),
  time_limit INTEGER CHECK (time_limit > 0),
  hints JSONB DEFAULT '[]'::JSONB,
  order_num INTEGER NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
  updated_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
  CONSTRAINT unique_exercise_order UNIQUE (lesson_id, order_num)
);

-- Indexes
CREATE INDEX idx_exercises_lesson_id ON exercises(lesson_id);
CREATE INDEX idx_exercises_type ON exercises(type);
CREATE INDEX idx_exercises_lesson_order ON exercises(lesson_id, order_num);

-- Comments
COMMENT ON TABLE exercises IS 'Individual exercises with flexible JSONB question format';
COMMENT ON COLUMN exercises.question_data IS 'JSONB containing question text, images, options, etc.';
COMMENT ON COLUMN exercises.correct_answer IS 'JSONB containing correct answer(s) for validation';
COMMENT ON COLUMN exercises.hints IS 'Array of hints to help students';
COMMENT ON COLUMN exercises.time_limit IS 'Optional time limit in seconds';

-- ============================================================================
-- TABLE: user_progress
-- Description: Track student progress through lessons
-- ============================================================================
CREATE TABLE user_progress (
  id SERIAL PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  lesson_id INTEGER NOT NULL REFERENCES lessons(id) ON DELETE CASCADE,
  status progress_status DEFAULT 'not_started' NOT NULL,
  score INTEGER DEFAULT 0 NOT NULL CHECK (score >= 0 AND score <= 100),
  stars INTEGER DEFAULT 0 NOT NULL CHECK (stars >= 0 AND stars <= 3),
  attempts INTEGER DEFAULT 0 NOT NULL CHECK (attempts >= 0),
  started_at TIMESTAMPTZ,
  completed_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
  updated_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
  CONSTRAINT unique_user_lesson UNIQUE (user_id, lesson_id),
  CONSTRAINT completed_has_date CHECK (
    (status = 'completed' AND completed_at IS NOT NULL) OR 
    (status != 'completed' AND completed_at IS NULL)
  )
);

-- Indexes
CREATE INDEX idx_user_progress_user_id ON user_progress(user_id);
CREATE INDEX idx_user_progress_lesson_id ON user_progress(lesson_id);
CREATE INDEX idx_user_progress_status ON user_progress(status);
CREATE INDEX idx_user_progress_user_status ON user_progress(user_id, status);
CREATE INDEX idx_user_progress_completed ON user_progress(completed_at DESC) WHERE completed_at IS NOT NULL;

-- Comments
COMMENT ON TABLE user_progress IS 'Student progress tracking for each lesson';
COMMENT ON COLUMN user_progress.score IS 'Percentage score (0-100)';
COMMENT ON COLUMN user_progress.stars IS 'Star rating (0-3) based on performance';
COMMENT ON COLUMN user_progress.attempts IS 'Number of times lesson was attempted';

-- ============================================================================
-- TABLE: exercise_attempts
-- Description: Detailed tracking of individual exercise attempts
-- ============================================================================
CREATE TABLE exercise_attempts (
  id SERIAL PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  exercise_id INTEGER NOT NULL REFERENCES exercises(id) ON DELETE CASCADE,
  answer_given JSONB NOT NULL,
  is_correct BOOLEAN NOT NULL,
  time_taken INTEGER NOT NULL CHECK (time_taken >= 0),
  hints_used INTEGER DEFAULT 0 NOT NULL CHECK (hints_used >= 0),
  points_earned INTEGER DEFAULT 0 NOT NULL CHECK (points_earned >= 0),
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- Indexes
CREATE INDEX idx_exercise_attempts_user_id ON exercise_attempts(user_id);
CREATE INDEX idx_exercise_attempts_exercise_id ON exercise_attempts(exercise_id);
CREATE INDEX idx_exercise_attempts_user_exercise ON exercise_attempts(user_id, exercise_id);
CREATE INDEX idx_exercise_attempts_created ON exercise_attempts(created_at DESC);
CREATE INDEX idx_exercise_attempts_correct ON exercise_attempts(is_correct);

-- Comments
COMMENT ON TABLE exercise_attempts IS 'Detailed log of every exercise attempt for analytics';
COMMENT ON COLUMN exercise_attempts.answer_given IS 'JSONB containing student answer';
COMMENT ON COLUMN exercise_attempts.time_taken IS 'Time taken in seconds';
COMMENT ON COLUMN exercise_attempts.hints_used IS 'Number of hints viewed';

-- ============================================================================
-- TABLE: achievements
-- Description: Achievement definitions and unlock criteria
-- ============================================================================
CREATE TABLE achievements (
  id SERIAL PRIMARY KEY,
  name TEXT UNIQUE NOT NULL,
  description TEXT NOT NULL,
  icon TEXT NOT NULL,
  criteria JSONB NOT NULL,
  points INTEGER DEFAULT 0 NOT NULL CHECK (points >= 0),
  is_active BOOLEAN DEFAULT true NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
  updated_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- Indexes
CREATE INDEX idx_achievements_active ON achievements(is_active) WHERE is_active = true;

-- Comments
COMMENT ON TABLE achievements IS 'Achievement definitions with unlock criteria';
COMMENT ON COLUMN achievements.criteria IS 'JSONB containing unlock logic (e.g., {"type":"points","value":100})';
COMMENT ON COLUMN achievements.icon IS 'Icon identifier or URL';

-- ============================================================================
-- TABLE: user_achievements
-- Description: Track which achievements users have unlocked
-- ============================================================================
CREATE TABLE user_achievements (
  id SERIAL PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  achievement_id INTEGER NOT NULL REFERENCES achievements(id) ON DELETE CASCADE,
  unlocked_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
  CONSTRAINT unique_user_achievement UNIQUE (user_id, achievement_id)
);

-- Indexes
CREATE INDEX idx_user_achievements_user_id ON user_achievements(user_id);
CREATE INDEX idx_user_achievements_achievement_id ON user_achievements(achievement_id);
CREATE INDEX idx_user_achievements_unlocked ON user_achievements(unlocked_at DESC);

-- Comments
COMMENT ON TABLE user_achievements IS 'Junction table tracking unlocked achievements per user';

-- ============================================================================
-- TRIGGERS: updated_at timestamp automation
-- ============================================================================

-- Function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Apply to all tables with updated_at
CREATE TRIGGER update_profiles_updated_at BEFORE UPDATE ON profiles
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_lessons_updated_at BEFORE UPDATE ON lessons
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_exercises_updated_at BEFORE UPDATE ON exercises
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_user_progress_updated_at BEFORE UPDATE ON user_progress
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_achievements_updated_at BEFORE UPDATE ON achievements
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- ============================================================================
-- ROW LEVEL SECURITY (RLS) POLICIES
-- ============================================================================

-- Enable RLS on all tables
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE lessons ENABLE ROW LEVEL SECURITY;
ALTER TABLE exercises ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_progress ENABLE ROW LEVEL SECURITY;
ALTER TABLE exercise_attempts ENABLE ROW LEVEL SECURITY;
ALTER TABLE achievements ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_achievements ENABLE ROW LEVEL SECURITY;

-- ============================================================================
-- RLS POLICIES: profiles
-- ============================================================================

-- Users can view their own profile
CREATE POLICY "Users can view own profile"
  ON profiles FOR SELECT
  USING (auth.uid() = id);

-- Users can update their own profile
CREATE POLICY "Users can update own profile"
  ON profiles FOR UPDATE
  USING (auth.uid() = id);

-- Users can insert their own profile (on signup)
CREATE POLICY "Users can insert own profile"
  ON profiles FOR INSERT
  WITH CHECK (auth.uid() = id);

-- ============================================================================
-- RLS POLICIES: lessons
-- ============================================================================

-- All authenticated users can view active lessons
CREATE POLICY "Authenticated users can view active lessons"
  ON lessons FOR SELECT
  TO authenticated
  USING (is_active = true);

-- Only service role can modify lessons
CREATE POLICY "Service role can manage lessons"
  ON lessons FOR ALL
  TO service_role
  USING (true)
  WITH CHECK (true);

-- ============================================================================
-- RLS POLICIES: exercises
-- ============================================================================

-- Authenticated users can view exercises for active lessons
CREATE POLICY "Authenticated users can view exercises"
  ON exercises FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM lessons 
      WHERE lessons.id = exercises.lesson_id 
      AND lessons.is_active = true
    )
  );

-- Only service role can modify exercises
CREATE POLICY "Service role can manage exercises"
  ON exercises FOR ALL
  TO service_role
  USING (true)
  WITH CHECK (true);

-- ============================================================================
-- RLS POLICIES: user_progress
-- ============================================================================

-- Users can view their own progress
CREATE POLICY "Users can view own progress"
  ON user_progress FOR SELECT
  USING (auth.uid() = user_id);

-- Users can insert their own progress
CREATE POLICY "Users can insert own progress"
  ON user_progress FOR INSERT
  WITH CHECK (auth.uid() = user_id);

-- Users can update their own progress
CREATE POLICY "Users can update own progress"
  ON user_progress FOR UPDATE
  USING (auth.uid() = user_id);

-- ============================================================================
-- RLS POLICIES: exercise_attempts
-- ============================================================================

-- Users can view their own attempts
CREATE POLICY "Users can view own attempts"
  ON exercise_attempts FOR SELECT
  USING (auth.uid() = user_id);

-- Users can insert their own attempts
CREATE POLICY "Users can insert own attempts"
  ON exercise_attempts FOR INSERT
  WITH CHECK (auth.uid() = user_id);

-- No updates or deletes allowed (immutable log)

-- ============================================================================
-- RLS POLICIES: achievements
-- ============================================================================

-- All authenticated users can view active achievements
CREATE POLICY "Authenticated users can view active achievements"
  ON achievements FOR SELECT
  TO authenticated
  USING (is_active = true);

-- Only service role can modify achievements
CREATE POLICY "Service role can manage achievements"
  ON achievements FOR ALL
  TO service_role
  USING (true)
  WITH CHECK (true);

-- ============================================================================
-- RLS POLICIES: user_achievements
-- ============================================================================

-- Users can view their own achievements
CREATE POLICY "Users can view own achievements"
  ON user_achievements FOR SELECT
  USING (auth.uid() = user_id);

-- Users can insert their own achievements (unlock)
CREATE POLICY "Users can unlock achievements"
  ON user_achievements FOR INSERT
  WITH CHECK (auth.uid() = user_id);

-- No updates or deletes (achievements are permanent)

-- ============================================================================
-- SAMPLE DATA (Optional - for testing)
-- ============================================================================

-- Insert sample achievements
INSERT INTO achievements (name, description, icon, criteria, points) VALUES
  ('First Steps', 'Complete your first lesson', '🎯', '{"type":"lessons_completed","value":1}', 10),
  ('Quick Learner', 'Complete a lesson with 3 stars', '⭐', '{"type":"perfect_lesson","value":1}', 25),
  ('Math Rookie', 'Earn 100 points', '🏅', '{"type":"total_points","value":100}', 50),
  ('Streak Master', 'Practice for 7 days in a row', '🔥', '{"type":"streak_days","value":7}', 75),
  ('Grade Champion', 'Complete all lessons in one grade', '🏆', '{"type":"grade_complete","value":1}', 100);

-- ============================================================================
-- END OF SCHEMA
-- ============================================================================

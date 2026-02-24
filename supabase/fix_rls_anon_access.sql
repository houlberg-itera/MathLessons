-- ============================================================================
-- Fix RLS Policies for Anonymous Access to Lessons & Exercises
-- MathLessons - Allow browsing content before login
-- ============================================================================

-- Drop existing policies if they exist (avoids errors)
DROP POLICY IF EXISTS "Anonymous users can view active lessons" ON lessons;
DROP POLICY IF EXISTS "Anonymous users can view exercises" ON exercises;
DROP POLICY IF EXISTS "Anonymous users can view active achievements" ON achievements;

-- Add policy for anonymous users to view active lessons
CREATE POLICY "Anonymous users can view active lessons"
  ON lessons FOR SELECT
  TO anon
  USING (is_active = true);

-- Add policy for anonymous users to view exercises for active lessons
CREATE POLICY "Anonymous users can view exercises"
  ON exercises FOR SELECT
  TO anon
  USING (
    EXISTS (
      SELECT 1 FROM lessons 
      WHERE lessons.id = exercises.lesson_id 
      AND lessons.is_active = true
    )
  );

-- Add policy for anonymous users to view active achievements
CREATE POLICY "Anonymous users can view active achievements"
  ON achievements FOR SELECT
  TO anon
  USING (is_active = true);

-- Verify policies were created
SELECT 
  schemaname,
  tablename,
  policyname,
  permissive,
  roles,
  cmd
FROM pg_policies
WHERE tablename IN ('lessons', 'exercises', 'achievements')
ORDER BY tablename, policyname;

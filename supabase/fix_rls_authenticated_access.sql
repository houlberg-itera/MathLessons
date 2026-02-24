-- ============================================================================
-- Fix RLS Policies for Authenticated Access to Lessons & Exercises
-- MathLessons - Allow authenticated users to view and complete lessons
-- ============================================================================

-- Drop existing authenticated policies if they exist
DROP POLICY IF EXISTS "Authenticated users can view active lessons" ON lessons;
DROP POLICY IF EXISTS "Authenticated users can view exercises" ON exercises;
DROP POLICY IF EXISTS "Authenticated users can view achievements" ON achievements;

-- Add policy for authenticated users to view active lessons
CREATE POLICY "Authenticated users can view active lessons"
  ON lessons FOR SELECT
  TO authenticated
  USING (is_active = true);

-- Add policy for authenticated users to view exercises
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

-- Add policy for authenticated users to view achievements
CREATE POLICY "Authenticated users can view achievements"
  ON achievements FOR SELECT
  TO authenticated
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
  AND 'authenticated' = ANY(roles)
ORDER BY tablename, policyname;

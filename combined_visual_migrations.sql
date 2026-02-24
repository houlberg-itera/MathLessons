-- ============================================================================
-- COMBINED VISUAL EXERCISE MIGRATIONS
-- Generated: 2026-02-24T09:23:58.415Z
-- Execute this entire file in Supabase SQL Editor
-- ============================================================================



-- ============================================================================
-- Schema Migration - Add visual_mode columns
-- Source: supabase/migrations/004_visual_exercises.sql
-- ============================================================================

-- ============================================================================
-- Migration 004: Visual Exercises Enhancement
-- Description: Add visual mode support for exercises with minimal text
-- Created: 2026-02-24
-- ============================================================================

-- ============================================================================
-- PART 1: Schema Changes
-- ============================================================================

-- Add visual mode columns to exercises table
-- These are optional and backward compatible with existing exercises

-- Add visual_mode flag to indicate if exercise uses visual representation
ALTER TABLE exercises
  ADD COLUMN IF NOT EXISTS visual_mode BOOLEAN DEFAULT false NOT NULL;

-- Add visual_config for visual-specific settings (emojis, images, colors, etc.)
ALTER TABLE exercises
  ADD COLUMN IF NOT EXISTS visual_config JSONB DEFAULT '{}'::jsonb;

-- Create index for visual mode queries
CREATE INDEX IF NOT EXISTS idx_exercises_visual_mode 
  ON exercises(visual_mode) WHERE visual_mode = true;

-- Create GIN index for visual_config JSONB queries
CREATE INDEX IF NOT EXISTS idx_exercises_visual_config 
  ON exercises USING GIN (visual_config);

-- Comments
COMMENT ON COLUMN exercises.visual_mode IS 'TRUE if exercise uses visual/minimal-text representation';
COMMENT ON COLUMN exercises.visual_config IS 'JSONB containing visual settings: emojis, colors, images, animation config';

-- ============================================================================
-- PART 2: Helper Functions
-- ============================================================================

-- Function: Generate visual number representation using emojis
CREATE OR REPLACE FUNCTION generate_visual_number(
  num INTEGER,
  emoji TEXT DEFAULT '●'
) RETURNS TEXT AS $$
BEGIN
  -- Return emoji repeated num times (max 20 for readability)
  IF num <= 0 THEN
    RETURN '';
  ELSIF num > 20 THEN
    -- For large numbers, use groups
    RETURN format('%s × %s', emoji, num);
  ELSE
    RETURN repeat(emoji || ' ', num);
  END IF;
END;
$$ LANGUAGE plpgsql IMMUTABLE;

COMMENT ON FUNCTION generate_visual_number IS 'Generate visual representation of numbers using emojis';

-- Function: Get visual emoji for topic
CREATE OR REPLACE FUNCTION get_topic_emoji(topic TEXT) RETURNS TEXT AS $$
BEGIN
  RETURN CASE topic
    WHEN 'counting' THEN '🔢'
    WHEN 'addition' THEN '➕'
    WHEN 'subtraction' THEN '➖'
    WHEN 'multiplication' THEN '✖️'
    WHEN 'division' THEN '➗'
    WHEN 'fractions' THEN '🍕'
    WHEN 'shapes' THEN '⬛'
    WHEN 'time' THEN '🕐'
    WHEN 'numbers' THEN '💯'
    ELSE '📐'
  END;
END;
$$ LANGUAGE plpgsql IMMUTABLE;

COMMENT ON FUNCTION get_topic_emoji IS 'Get emoji icon for math topic';

-- Function: Create visual question config for different question types
CREATE OR REPLACE FUNCTION create_visual_config(
  exercise_type exercise_type,
  topic TEXT,
  numbers INTEGER[],
  operation TEXT DEFAULT NULL
) RETURNS JSONB AS $$
DECLARE
  config JSONB := '{}'::jsonb;
  item_emoji TEXT;
BEGIN
  -- Determine emoji based on topic
  item_emoji := CASE 
    WHEN topic = 'counting' THEN 
      -- Rotate through different emojis for variety
      (ARRAY['🍎', '⭐', '💙', '🐶', '🍪', '🎈'])[1 + (numbers[1] % 6)]
    WHEN topic IN ('addition', 'subtraction') THEN
      (ARRAY['🍎', '🍊', '🍋', '🍌', '🍉'])[1 + ((numbers[1] + COALESCE(numbers[2], 0)) % 5)]
    WHEN topic = 'multiplication' THEN '👥'
    WHEN topic = 'division' THEN '🍕'
    WHEN topic = 'fractions' THEN '🍰'
    WHEN topic = 'shapes' THEN '🔷'
    WHEN topic = 'time' THEN '🕐'
    ELSE '●'
  END;

  -- Build visual config
  config := jsonb_build_object(
    'emoji', item_emoji,
    'topicEmoji', get_topic_emoji(topic),
    'showVisualItems', true,
    'useColorCoding', true,
    'animateItems', true,
    'layout', CASE 
      WHEN exercise_type = 'visual' THEN 'grid'
      WHEN exercise_type = 'multiple_choice' THEN 'vertical'
      WHEN exercise_type = 'drag_drop' THEN 'interactive'
      ELSE 'default'
    END
  );

  -- Add number-specific visuals
  IF array_length(numbers, 1) > 0 THEN
    config := config || jsonb_build_object(
      'visualNumbers', jsonb_build_array(
        jsonb_build_object(
          'value', numbers[1],
          'display', generate_visual_number(numbers[1], item_emoji)
        )
      )
    );
  END IF;

  RETURN config;
END;
$$ LANGUAGE plpgsql IMMUTABLE;

COMMENT ON FUNCTION create_visual_config IS 'Generate visual configuration for exercises';

-- ============================================================================
-- PART 3: Data Migration Helpers
-- ============================================================================

-- Function: Convert text question to visual format
CREATE OR REPLACE FUNCTION convert_to_visual_question(
  original_question TEXT,
  operation TEXT DEFAULT NULL
) RETURNS TEXT AS $$
BEGIN
  -- Remove Danish text prompts and keep only mathematical notation
  
  -- Pattern: "Hvad er X + Y?" -> "X + Y = ?"
  original_question := regexp_replace(original_question, '^(Hvad er |Hvor meget er |Hvad giver )', '', 'i');
  
  -- Pattern: "Hvilket tal..." -> just the number pattern
  original_question := regexp_replace(original_question, '^Hvilket tal (.*)\?', '\1?', 'i');
  
  -- Pattern: "Tæl..." -> remove
  original_question := regexp_replace(original_question, '^(Tæl |Hvor mange )', '', 'i');
  
  -- Pattern: "ser du?" -> remove
  original_question := regexp_replace(original_question, ' (ser du|har du|får du)\?$', '?', 'i');
  
  -- Simplify mathematical expressions
  original_question := regexp_replace(original_question, ' = \?', ' = ?', 'g');
  
  -- If no operation symbols, try to extract them
  IF operation IS NOT NULL THEN
    original_question := regexp_replace(original_question, '(\d+)\s+(\d+)', '\1 ' || operation || ' \2', 'g');
  END IF;
  
  RETURN trim(original_question);
END;
$$ LANGUAGE plpgsql IMMUTABLE;

COMMENT ON FUNCTION convert_to_visual_question IS 'Convert Danish text questions to minimal mathematical notation';

-- Function: Update exercise to visual mode (idempotent)
CREATE OR REPLACE FUNCTION update_exercise_visual_mode(
  p_exercise_id INTEGER,
  p_visual_mode BOOLEAN DEFAULT true
) RETURNS void AS $$
DECLARE
  v_question_data JSONB;
  v_current_question TEXT;
  v_visual_question TEXT;
  v_lesson_topic TEXT;
  v_type exercise_type;
BEGIN
  -- Get current exercise data
  SELECT 
    e.question_data, 
    e.type,
    l.topic
  INTO 
    v_question_data,
    v_type,
    v_lesson_topic
  FROM exercises e
  JOIN lessons l ON e.lesson_id = l.id
  WHERE e.id = p_exercise_id;

  IF NOT FOUND THEN
    RAISE EXCEPTION 'Exercise % not found', p_exercise_id;
  END IF;

  -- Extract current question
  v_current_question := v_question_data->>'question';
  
  -- Convert to visual format
  v_visual_question := convert_to_visual_question(v_current_question);
  
  -- Update question_data with visual version
  v_question_data := jsonb_set(
    v_question_data,
    '{question}',
    to_jsonb(v_visual_question)
  );

  -- Generate and add visual_config if not exists
  IF NOT (v_question_data ? 'visualConfig') THEN
    v_question_data := v_question_data || jsonb_build_object(
      'visualConfig', create_visual_config(
        v_type,
        v_lesson_topic,
        ARRAY[1] -- Placeholder, could extract from question
      )
    );
  END IF;

  -- Update the exercise
  UPDATE exercises
  SET 
    visual_mode = p_visual_mode,
    question_data = v_question_data,
    visual_config = v_question_data->'visualConfig',
    updated_at = NOW()
  WHERE id = p_exercise_id;
  
END;
$$ LANGUAGE plpgsql;

COMMENT ON FUNCTION update_exercise_visual_mode IS 'Update exercise to use visual mode (idempotent)';

-- ============================================================================
-- PART 4: Visual Exercise Types Documentation
-- ============================================================================

-- Create a metadata table for visual exercise patterns (for documentation)
CREATE TABLE IF NOT EXISTS visual_exercise_patterns (
  id SERIAL PRIMARY KEY,
  pattern_name TEXT UNIQUE NOT NULL,
  description TEXT NOT NULL,
  example_config JSONB NOT NULL,
  use_cases TEXT[] NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

COMMENT ON TABLE visual_exercise_patterns IS 'Catalog of visual exercise patterns and configurations';

-- Insert pattern examples
INSERT INTO visual_exercise_patterns (pattern_name, description, example_config, use_cases) 
VALUES
  (
    'emoji_counting',
    'Use emojis to represent countable items',
    '{"emoji":"🍎","count":5,"showNumbers":false,"layout":"grid","groupBy":5}'::jsonb,
    ARRAY['counting', 'addition', 'subtraction']
  ),
  (
    'visual_array',
    'Show multiplication as arrays/groups',
    '{"emoji":"👥","rows":3,"cols":4,"showEquation":true,"highlightGroups":true}'::jsonb,
    ARRAY['multiplication', 'division', 'arrays']
  ),
  (
    'fraction_visual',
    'Visual fraction representation',
    '{"emoji":"🍕","total":4,"shaded":1,"showLabel":true,"colors":["#FFD700","#DDD"]}'::jsonb,
    ARRAY['fractions', 'division']
  ),
  (
    'number_line',
    'Interactive number line visualization',
    '{"min":0,"max":20,"interval":1,"highlight":[],"showJumps":true}'::jsonb,
    ARRAY['counting', 'addition', 'subtraction', 'ordering']
  ),
  (
    'clock_visual',
    'Analog clock representation',
    '{"hour":3,"minute":30,"showDigital":false,"interactive":true}'::jsonb,
    ARRAY['time', 'fractions']
  ),
  (
    'shape_recognition',
    'Geometric shape visuals',
    '{"shape":"circle","color":"#FF6B6B","size":"large","showName":false}'::jsonb,
    ARRAY['shapes', 'geometry']
  )
ON CONFLICT (pattern_name) DO NOTHING;

-- ============================================================================
-- PART 5: Rollback Support
-- ============================================================================

-- Store rollback information
CREATE TABLE IF NOT EXISTS migration_rollback_004 (
  id SERIAL PRIMARY KEY,
  exercise_id INTEGER NOT NULL,
  original_question_data JSONB NOT NULL,
  original_visual_mode BOOLEAN NOT NULL,
  backed_up_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

COMMENT ON TABLE migration_rollback_004 IS 'Backup data for rolling back migration 004';

-- Function to rollback migration 004
CREATE OR REPLACE FUNCTION rollback_migration_004() RETURNS void AS $$
BEGIN
  RAISE NOTICE 'Rolling back migration 004: Visual Exercises';
  
  -- Restore original data from backup
  UPDATE exercises e
  SET 
    question_data = r.original_question_data,
    visual_mode = r.original_visual_mode
  FROM migration_rollback_004 r
  WHERE e.id = r.exercise_id;
  
  -- Drop new columns
  ALTER TABLE exercises DROP COLUMN IF EXISTS visual_config;
  ALTER TABLE exercises DROP COLUMN IF EXISTS visual_mode;
  
  -- Drop helper functions
  DROP FUNCTION IF EXISTS generate_visual_number(INTEGER, TEXT);
  DROP FUNCTION IF EXISTS get_topic_emoji(TEXT);
  DROP FUNCTION IF EXISTS create_visual_config(exercise_type, TEXT, INTEGER[], TEXT);
  DROP FUNCTION IF EXISTS convert_to_visual_question(TEXT, TEXT);
  DROP FUNCTION IF EXISTS update_exercise_visual_mode(INTEGER, BOOLEAN);
  
  -- Drop tables
  DROP TABLE IF EXISTS visual_exercise_patterns;
  DROP TABLE IF EXISTS migration_rollback_004;
  
  RAISE NOTICE 'Migration 004 rolled back successfully';
END;
$$ LANGUAGE plpgsql;

COMMENT ON FUNCTION rollback_migration_004 IS 'Rollback migration 004 changes';

-- ============================================================================
-- PART 6: Verification
-- ============================================================================

-- Verify migration success
DO $$
BEGIN
  -- Check columns exist
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns 
    WHERE table_name = 'exercises' AND column_name = 'visual_mode'
  ) THEN
    RAISE EXCEPTION 'Migration failed: visual_mode column not created';
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns 
    WHERE table_name = 'exercises' AND column_name = 'visual_config'
  ) THEN
    RAISE EXCEPTION 'Migration failed: visual_config column not created';
  END IF;

  RAISE NOTICE 'Migration 004 completed successfully';
  RAISE NOTICE 'Visual mode support added to exercises table';
  RAISE NOTICE 'Helper functions created for visual question generation';
  RAISE NOTICE 'Visual exercise patterns documented';
END $$;

-- Display summary
SELECT 
  'Migration 004 Summary' as status,
  (SELECT COUNT(*) FROM exercises) as total_exercises,
  (SELECT COUNT(*) FROM exercises WHERE visual_mode = true) as visual_exercises,
  (SELECT COUNT(*) FROM visual_exercise_patterns) as visual_patterns;




-- ============================================================================
-- Grade 1 Visual Conversion
-- Source: supabase/update_grade1_visual.sql
-- ============================================================================

-- ============================================================================
-- Update Grade 1 Exercises to Visual Format
-- Description: Convert Grade 1 exercises to minimal text, emoji-rich format
-- Prerequisites: Run 004_visual_exercises.sql migration first
-- Idempotent: Safe to run multiple times
-- ============================================================================

-- IMPORTANT: This script assumes migration 004 has been run
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns 
    WHERE table_name = 'exercises' AND column_name = 'visual_mode'
  ) THEN
    RAISE EXCEPTION 'Please run migration 004_visual_exercises.sql first';
  END IF;
END $$;

-- ============================================================================
-- Backup existing data before conversion
-- ============================================================================

INSERT INTO migration_rollback_004 (exercise_id, original_question_data, original_visual_mode)
SELECT 
  e.id,
  e.question_data,
  COALESCE(e.visual_mode, false)
FROM exercises e
JOIN lessons l ON e.lesson_id = l.id
WHERE l.grade_level = 1
  AND NOT EXISTS (
    SELECT 1 FROM migration_rollback_004 r WHERE r.exercise_id = e.id
  );

-- ============================================================================
-- LESSON 1: Tælling 1-10 (Counting 1-10) - VISUAL UPDATES
-- ============================================================================

-- Get lesson ID
DO $$
DECLARE
  v_lesson_id INTEGER;
BEGIN
  SELECT id INTO v_lesson_id FROM lessons 
  WHERE grade_level = 1 AND order_num = 1;

  -- Exercise 1: Count apples - Already visual, enhance it
  UPDATE exercises SET
    visual_mode = true,
    question_data = jsonb_set(
      question_data,
      '{question}',
      '"🍎🍎🍎🍎🍎 = ?"'::jsonb
    ),
    visual_config = '{
      "emoji": "🍎",
      "topicEmoji": "🔢",
      "count": 5,
      "layout": "horizontal",
      "showNumbers": false,
      "groupBy": 5,
      "animateItems": true,
      "useColorCoding": true
    }'::jsonb,
    updated_at = NOW()
  WHERE lesson_id = v_lesson_id AND order_num = 1;

  -- Exercise 2: Count stars - Convert to pure visual
  UPDATE exercises SET
    visual_mode = true,
    question_data = jsonb_set(
      jsonb_set(
        question_data,
        '{question}',
        '"⭐⭐⭐ = ?"'::jsonb
      ),
      '{options}',
      '["2️⃣", "3️⃣", "4️⃣", "5️⃣"]'::jsonb
    ),
    visual_config = '{
      "emoji": "⭐",
      "topicEmoji": "🔢",
      "count": 3,
      "layout": "horizontal",
      "showNumbers": false,
      "optionsWithEmojis": true
    }'::jsonb,
    updated_at = NOW()
  WHERE lesson_id = v_lesson_id AND order_num = 2;

  -- Exercise 3: Count hearts - Simplify question
  UPDATE exercises SET
    visual_mode = true,
    question_data = jsonb_set(
      question_data,
      '{question}',
      '"💙💙💙💙💙💙💙 = ?"'::jsonb
    ),
    visual_config = '{
      "emoji": "💙",
      "topicEmoji": "🔢",
      "count": 7,
      "layout": "horizontal",
      "showNumbers": false,
      "groupBy": 5
    }'::jsonb,
    updated_at = NOW()
  WHERE lesson_id = v_lesson_id AND order_num = 3;

  -- Exercise 4: Number sequence - Visual with emojis
  UPDATE exercises SET
    visual_mode = true,
    question_data = jsonb_set(
      question_data,
      '{question}',
      '"1️⃣ 2️⃣ 3️⃣ __ 5️⃣"'::jsonb
    ),
    visual_config = '{
      "topicEmoji": "🔢",
      "showPattern": true,
      "highlightMissing": true,
      "useNumberEmojis": true
    }'::jsonb,
    updated_at = NOW()
  WHERE lesson_id = v_lesson_id AND order_num = 4;

  -- Exercise 5: Count animals - Pure visual
  UPDATE exercises SET
    visual_mode = true,
    question_data = jsonb_set(
      question_data,
      '{question}',
      '"🐶🐱🐭🐹🐰🐻🦊🐼🐨🐯 = ?"'::jsonb
    ),
    visual_config = '{
      "emoji": "🐾",
      "topicEmoji": "🔢",
      "count": 10,
      "layout": "grid",
      "showNumbers": false,
      "variety": ["🐶","🐱","🐭","🐹","🐰","🐻","🦊","🐼","🐨","🐯"]
    }'::jsonb,
    updated_at = NOW()
  WHERE lesson_id = v_lesson_id AND order_num = 5;

END $$;

-- ============================================================================
-- LESSON 2: Tælling 11-20 - VISUAL UPDATES
-- ============================================================================

DO $$
DECLARE
  v_lesson_id INTEGER;
BEGIN
  SELECT id INTO v_lesson_id FROM lessons 
  WHERE grade_level = 1 AND order_num = 2;

  -- Exercise 1: Number sequence 10-14
  UPDATE exercises SET
    visual_mode = true,
    question_data = jsonb_set(
      question_data,
      '{question}',
      '"🔟 1️⃣1️⃣ 1️⃣2️⃣ __ 1️⃣4️⃣"'::jsonb
    ),
    visual_config = '{
      "topicEmoji": "🔢",
      "showPattern": true,
      "useNumberEmojis": true
    }'::jsonb,
    updated_at = NOW()
  WHERE lesson_id = v_lesson_id AND order_num = 1;

  -- Exercise 2: What comes after 15
  UPDATE exercises SET
    visual_mode = true,
    question_data = jsonb_set(
      question_data,
      '{question}',
      '"1️⃣5️⃣ → ?"'::jsonb
    ),
    visual_config = '{
      "topicEmoji": "🔢",
      "showArrow": true,
      "useNumberEmojis": true
    }'::jsonb,
    updated_at = NOW()
  WHERE lesson_id = v_lesson_id AND order_num = 2;

  -- Exercise 3: What comes before 20
  UPDATE exercises SET
    visual_mode = true,
    question_data = jsonb_set(
      jsonb_set(
        question_data,
        '{question}',
        '"? → 2️⃣0️⃣"'::jsonb
      ),
      '{options}',
      '["1️⃣7️⃣", "1️⃣8️⃣", "1️⃣9️⃣", "2️⃣1️⃣"]'::jsonb
    ),
    visual_config = '{
      "topicEmoji": "🔢",
      "showArrow": true,
      "useNumberEmojis": true,
      "optionsWithEmojis": true
    }'::jsonb,
    updated_at = NOW()
  WHERE lesson_id = v_lesson_id AND order_num = 3;

END $$;

-- ============================================================================
-- LESSON 3: Addition 1-5 - VISUAL UPDATES
-- ============================================================================

DO $$
DECLARE
  v_lesson_id INTEGER;
BEGIN
  SELECT id INTO v_lesson_id FROM lessons 
  WHERE grade_level = 1 AND order_num = 3;

  -- Exercise 1: 1 + 1
  UPDATE exercises SET
    visual_mode = true,
    question_data = jsonb_set(
      question_data,
      '{question}',
      '"🍎 ➕ 🍎 = ?"'::jsonb
    ),
    visual_config = '{
      "emoji": "🍎",
      "topicEmoji": "➕",
      "operation": "addition",
      "operands": [1, 1],
      "showVisualAddition": true,
      "animateItems": true
    }'::jsonb,
    updated_at = NOW()
  WHERE lesson_id = v_lesson_id AND order_num = 1;

  -- Exercise 2: 2 + 2
  UPDATE exercises SET
    visual_mode = true,
    question_data = jsonb_set(
      jsonb_set(
        question_data,
        '{question}',
        '"🍊🍊 ➕ 🍊🍊 = ?"'::jsonb
      ),
      '{options}',
      '["2️⃣", "3️⃣", "4️⃣", "5️⃣"]'::jsonb
    ),
    visual_config = '{
      "emoji": "🍊",
      "topicEmoji": "➕",
      "operation": "addition",
      "operands": [2, 2],
      "showVisualAddition": true,
      "optionsWithEmojis": true
    }'::jsonb,
    updated_at = NOW()
  WHERE lesson_id = v_lesson_id AND order_num = 2;

  -- Exercise 3: 3 + 1
  UPDATE exercises SET
    visual_mode = true,
    question_data = jsonb_set(
      question_data,
      '{question}',
      '"🍋🍋🍋 ➕ 🍋 = ?"'::jsonb
    ),
    visual_config = '{
      "emoji": "🍋",
      "topicEmoji": "➕",
      "operation": "addition",
      "operands": [3, 1],
      "showVisualAddition": true
    }'::jsonb,
    updated_at = NOW()
  WHERE lesson_id = v_lesson_id AND order_num = 3;

  -- Exercise 4: 2 + 3
  UPDATE exercises SET
    visual_mode = true,
    question_data = jsonb_set(
      question_data,
      '{question}',
      '"🍌🍌 ➕ 🍌🍌🍌 = ?"'::jsonb
    ),
    visual_config = '{
      "emoji": "🍌",
      "topicEmoji": "➕",
      "operation": "addition",
      "operands": [2, 3],
      "showVisualAddition": true,
      "useColorCoding": true
    }'::jsonb,
    updated_at = NOW()
  WHERE lesson_id = v_lesson_id AND order_num = 4;

  -- Exercise 5: 1 + 4
  UPDATE exercises SET
    visual_mode = true,
    question_data = jsonb_set(
      question_data,
      '{question}',
      '"🍉 ➕ 🍉🍉🍉🍉 = __"'::jsonb
    ),
    visual_config = '{
      "emoji": "🍉",
      "topicEmoji": "➕",
      "operation": "addition",
      "operands": [1, 4],
      "showVisualAddition": true
    }'::jsonb,
    updated_at = NOW()
  WHERE lesson_id = v_lesson_id AND order_num = 5;

END $$;

-- ============================================================================
-- LESSON 4: Addition 6-10 - VISUAL UPDATES
-- ============================================================================

DO $$
DECLARE
  v_lesson_id INTEGER;
BEGIN
  SELECT id INTO v_lesson_id FROM lessons 
  WHERE grade_level = 1 AND order_num = 4;

  -- Exercise 1: 5 + 2
  UPDATE exercises SET
    visual_mode = true,
    question_data = jsonb_set(
      question_data,
      '{question}',
      '"5️⃣ ➕ 2️⃣ = ?"'::jsonb
    ),
    visual_config = '{
      "topicEmoji": "➕",
      "operation": "addition",
      "operands": [5, 2],
      "useNumberEmojis": true,
      "showNumberLine": true
    }'::jsonb,
    updated_at = NOW()
  WHERE lesson_id = v_lesson_id AND order_num = 1;

  -- Exercise 2: 4 + 4 (doubles)
  UPDATE exercises SET
    visual_mode = true,
    question_data = jsonb_set(
      question_data,
      '{question}',
      '"4️⃣ ➕ 4️⃣ = ?"'::jsonb
    ),
    visual_config = '{
      "topicEmoji": "➕",
      "operation": "addition",
      "operands": [4, 4],
      "useNumberEmojis": true,
      "highlightDoubles": true,
      "showPattern": "doubles"
    }'::jsonb,
    updated_at = NOW()
  WHERE lesson_id = v_lesson_id AND order_num = 2;

  -- Exercise 3: 6 + 3
  UPDATE exercises SET
    visual_mode = true,
    question_data = jsonb_set(
      jsonb_set(
        question_data,
        '{question}',
        '"6️⃣ ➕ 3️⃣ = ?"'::jsonb
      ),
      '{options}',
      '["7️⃣", "8️⃣", "9️⃣", "🔟"]'::jsonb
    ),
    visual_config = '{
      "topicEmoji": "➕",
      "operation": "addition",
      "operands": [6, 3],
      "useNumberEmojis": true,
      "optionsWithEmojis": true
    }'::jsonb,
    updated_at = NOW()
  WHERE lesson_id = v_lesson_id AND order_num = 3;

  -- Exercise 4: 5 + 5 (doubles to 10)
  UPDATE exercises SET
    visual_mode = true,
    question_data = jsonb_set(
      question_data,
      '{question}',
      '"5️⃣ ➕ 5️⃣ = ?"'::jsonb
    ),
    visual_config = '{
      "topicEmoji": "➕",
      "operation": "addition",
      "operands": [5, 5],
      "useNumberEmojis": true,
      "highlightDoubles": true,
      "showPattern": "making_ten",
      "celebrate": true
    }'::jsonb,
    updated_at = NOW()
  WHERE lesson_id = v_lesson_id AND order_num = 4;

END $$;

-- ============================================================================
-- LESSON 5: Subtraction 1-5 - VISUAL UPDATES
-- ============================================================================

DO $$
DECLARE
  v_lesson_id INTEGER;
BEGIN
  SELECT id INTO v_lesson_id FROM lessons 
  WHERE grade_level = 1 AND order_num = 5;

  -- Exercise 1: 3 - 1
  UPDATE exercises SET
    visual_mode = true,
    question_data = jsonb_set(
      question_data,
      '{question}',
      '"⚽⚽⚽ ➖ ⚽ = ?"'::jsonb
    ),
    visual_config = '{
      "emoji": "⚽",
      "topicEmoji": "➖",
      "operation": "subtraction",
      "operands": [3, 1],
      "showVisualSubtraction": true,
      "crossOutItems": true,
      "animateItems": true
    }'::jsonb,
    updated_at = NOW()
  WHERE lesson_id = v_lesson_id AND order_num = 1;

  -- Exercise 2: 5 - 2
  UPDATE exercises SET
    visual_mode = true,
    question_data = jsonb_set(
      jsonb_set(
        question_data,
        '{question}',
        '"🎈🎈🎈🎈🎈 ➖ 🎈🎈 = ?"'::jsonb
      ),
      '{options}',
      '["2️⃣", "3️⃣", "4️⃣", "5️⃣"]'::jsonb
    ),
    visual_config = '{
      "emoji": "🎈",
      "topicEmoji": "➖",
      "operation": "subtraction",
      "operands": [5, 2],
      "showVisualSubtraction": true,
      "crossOutItems": true,
      "optionsWithEmojis": true
    }'::jsonb,
    updated_at = NOW()
  WHERE lesson_id = v_lesson_id AND order_num = 2;

  -- Exercise 3: 4 - 1
  UPDATE exercises SET
    visual_mode = true,
    question_data = jsonb_set(
      question_data,
      '{question}',
      '"4️⃣ ➖ 1️⃣ = ?"'::jsonb
    ),
    visual_config = '{
      "topicEmoji": "➖",
      "operation": "subtraction",
      "operands": [4, 1],
      "useNumberEmojis": true,
      "showNumberLine": true
    }'::jsonb,
    updated_at = NOW()
  WHERE lesson_id = v_lesson_id AND order_num = 3;

END $$;

-- ============================================================================
-- LESSON 6: Shapes - VISUAL UPDATES
-- ============================================================================

DO $$
DECLARE
  v_lesson_id INTEGER;
BEGIN
  SELECT id INTO v_lesson_id FROM lessons 
  WHERE grade_level = 1 AND order_num = 6;

  -- Exercise 1: Circle
  UPDATE exercises SET
    visual_mode = true,
    question_data = jsonb_set(
      jsonb_set(
        question_data,
        '{question}',
        '"⚪ = ?"'::jsonb
      ),
      '{options}',
      '["⭕", "⬛", "🔺", "⭐"]'::jsonb
    ),
    visual_config = '{
      "topicEmoji": "🔷",
      "shape": "circle",
      "showShapeName": false,
      "optionsWithEmojis": true,
      "interactiveShape": true
    }'::jsonb,
    updated_at = NOW()
  WHERE lesson_id = v_lesson_id AND order_num = 1;

  -- Exercise 2: Square (4 equal sides)
  UPDATE exercises SET
    visual_mode = true,
    question_data = jsonb_set(
      jsonb_set(
        question_data,
        '{question}',
        '"⬛ → 4️⃣ sider"'::jsonb
      ),
      '{options}',
      '["⭕", "⬛", "🔺", "⬜"]'::jsonb
    ),
    visual_config = '{
      "topicEmoji": "🔷",
      "shape": "square",
      "highlightSides": true,
      "showSideCount": true,
      "optionsWithEmojis": true
    }'::jsonb,
    updated_at = NOW()
  WHERE lesson_id = v_lesson_id AND order_num = 2;

  -- Exercise 3: Triangle corners
  UPDATE exercises SET
    visual_mode = true,
    question_data = jsonb_set(
      jsonb_set(
        question_data,
        '{question}',
        '"🔺 → __ hjørner"'::jsonb
      ),
      '{options}',
      '["2️⃣", "3️⃣", "4️⃣", "5️⃣"]'::jsonb
    ),
    visual_config = '{
      "topicEmoji": "🔷",
      "shape": "triangle",
      "highlightCorners": true,
      "showCornerCount": true,
      "optionsWithEmojis": true
    }'::jsonb,
    updated_at = NOW()
  WHERE lesson_id = v_lesson_id AND order_num = 3;

END $$;

-- ============================================================================
-- Summary and Verification
-- ============================================================================

DO $$
DECLARE
  v_updated_count INTEGER;
  v_visual_count INTEGER;
BEGIN
  -- Count updated exercises
  SELECT COUNT(*) INTO v_updated_count
  FROM exercises e
  JOIN lessons l ON e.lesson_id = l.id
  WHERE l.grade_level = 1;

  -- Count visual mode exercises
  SELECT COUNT(*) INTO v_visual_count
  FROM exercises e
  JOIN lessons l ON e.lesson_id = l.id
  WHERE l.grade_level = 1 AND e.visual_mode = true;

  RAISE NOTICE '============================================================';
  RAISE NOTICE 'Grade 1 Visual Update Complete';
  RAISE NOTICE '============================================================';
  RAISE NOTICE 'Total Grade 1 exercises: %', v_updated_count;
  RAISE NOTICE 'Exercises in visual mode: %', v_visual_count;
  RAISE NOTICE 'Conversion rate: %%%', ROUND((v_visual_count::NUMERIC / v_updated_count::NUMERIC) * 100);
  RAISE NOTICE '';
  RAISE NOTICE 'Key changes:';
  RAISE NOTICE '  - Questions simplified to mathematical notation';
  RAISE NOTICE '  - Emoji-rich visual representations added';
  RAISE NOTICE '  - Danish text minimized or removed';
  RAISE NOTICE '  - Visual configs added for rendering';
  RAISE NOTICE '';
  RAISE NOTICE 'Backup stored in: migration_rollback_004';
  RAISE NOTICE '============================================================';
END $$;

-- Show sample conversions
SELECT 
  l.title,
  e.order_num,
  e.type,
  e.question_data->>'question' as visual_question,
  e.visual_mode,
  jsonb_pretty(e.visual_config) as visual_config_preview
FROM exercises e
JOIN lessons l ON e.lesson_id = l.id
WHERE l.grade_level = 1
ORDER BY l.order_num, e.order_num
LIMIT 10;




-- ============================================================================
-- Grade 3 Visual Conversion
-- Source: supabase/update_grade3_visual.sql
-- ============================================================================

-- ============================================================================
-- Update Grade 3 Exercises to Visual Format
-- Description: Convert Grade 3 exercises to minimal text, visual format
-- Prerequisites: Run 004_visual_exercises.sql migration first
-- Idempotent: Safe to run multiple times
-- ============================================================================

-- IMPORTANT: This script assumes migration 004 has been run
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns 
    WHERE table_name = 'exercises' AND column_name = 'visual_mode'
  ) THEN
    RAISE EXCEPTION 'Please run migration 004_visual_exercises.sql first';
  END IF;
END $$;

-- ============================================================================
-- Backup existing data before conversion
-- ============================================================================

INSERT INTO migration_rollback_004 (exercise_id, original_question_data, original_visual_mode)
SELECT 
  e.id,
  e.question_data,
  COALESCE(e.visual_mode, false)
FROM exercises e
JOIN lessons l ON e.lesson_id = l.id
WHERE l.grade_level = 3
  AND NOT EXISTS (
    SELECT 1 FROM migration_rollback_004 r WHERE r.exercise_id = e.id
  );

-- ============================================================================
-- LESSON 1: Gangetabel 2 (2 Times Table) - VISUAL UPDATES
-- ============================================================================

DO $$
DECLARE
  v_lesson_id INTEGER;
BEGIN
  SELECT id INTO v_lesson_id FROM lessons 
  WHERE grade_level = 3 AND order_num = 1;

  -- Exercise 1: 2 × 1
  UPDATE exercises SET
    visual_mode = true,
    question_data = jsonb_set(
      question_data,
      '{question}',
      '"2️⃣ ✖️ 1️⃣ = ?"'::jsonb
    ),
    visual_config = '{
      "topicEmoji": "✖️",
      "operation": "multiplication",
      "operands": [2, 1],
      "useNumberEmojis": true,
      "showAsArray": false
    }'::jsonb,
    updated_at = NOW()
  WHERE lesson_id = v_lesson_id AND order_num = 1;

  -- Exercise 2: 2 × 2
  UPDATE exercises SET
    visual_mode = true,
    question_data = jsonb_set(
      question_data,
      '{question}',
      '"2️⃣ ✖️ 2️⃣ = ?"'::jsonb
    ),
    visual_config = '{
      "topicEmoji": "✖️",
      "operation": "multiplication",
      "operands": [2, 2],
      "useNumberEmojis": true,
      "showAsArray": true,
      "arrayEmoji": "👥"
    }'::jsonb,
    updated_at = NOW()
  WHERE lesson_id = v_lesson_id AND order_num = 2;

  -- Exercise 3: 2 × 3
  UPDATE exercises SET
    visual_mode = true,
    question_data = jsonb_set(
      jsonb_set(
        question_data,
        '{question}',
        '"2️⃣ ✖️ 3️⃣ = ?"'::jsonb
      ),
      '{options}',
      '["4️⃣", "5️⃣", "6️⃣", "7️⃣"]'::jsonb
    ),
    visual_config = '{
      "topicEmoji": "✖️",
      "operation": "multiplication",
      "operands": [2, 3],
      "useNumberEmojis": true,
      "showAsArray": true,
      "arrayEmoji": "👥",
      "optionsWithEmojis": true
    }'::jsonb,
    updated_at = NOW()
  WHERE lesson_id = v_lesson_id AND order_num = 3;

  -- Exercise 4: 2 × 4
  UPDATE exercises SET
    visual_mode = true,
    question_data = jsonb_set(
      question_data,
      '{question}',
      '"2️⃣ ✖️ 4️⃣ = ?"'::jsonb
    ),
    visual_config = '{
      "topicEmoji": "✖️",
      "operation": "multiplication",
      "operands": [2, 4],
      "useNumberEmojis": true,
      "showAsArray": true,
      "arrayEmoji": "🧦",
      "arrayLayout": "pairs"
    }'::jsonb,
    updated_at = NOW()
  WHERE lesson_id = v_lesson_id AND order_num = 4;

  -- Exercise 5: 2 × 5
  UPDATE exercises SET
    visual_mode = true,
    question_data = jsonb_set(
      question_data,
      '{question}',
      '"2️⃣ ✖️ 5️⃣ = ?"'::jsonb
    ),
    visual_config = '{
      "topicEmoji": "✖️",
      "operation": "multiplication",
      "operands": [2, 5],
      "useNumberEmojis": true,
      "showAsArray": true,
      "arrayEmoji": "👥",
      "arrayLayout": "pairs"
    }'::jsonb,
    updated_at = NOW()
  WHERE lesson_id = v_lesson_id AND order_num = 5;

  -- Exercise 6: 2 × 10
  UPDATE exercises SET
    visual_mode = true,
    question_data = jsonb_set(
      question_data,
      '{question}',
      '"2️⃣ ✖️ 🔟 = __"'::jsonb
    ),
    visual_config = '{
      "topicEmoji": "✖️",
      "operation": "multiplication",
      "operands": [2, 10],
      "useNumberEmojis": true,
      "showAsArray": true,
      "arrayEmoji": "👥",
      "arrayLayout": "pairs",
      "celebrate": true
    }'::jsonb,
    updated_at = NOW()
  WHERE lesson_id = v_lesson_id AND order_num = 6;

END $$;

-- ============================================================================
-- LESSON 2: Gangetabel 5 og 10 (5 and 10 Times Tables) - VISUAL UPDATES
-- ============================================================================

DO $$
DECLARE
  v_lesson_id INTEGER;
BEGIN
  SELECT id INTO v_lesson_id FROM lessons 
  WHERE grade_level = 3 AND order_num = 2;

  -- Exercise 1: 5 × 1
  UPDATE exercises SET
    visual_mode = true,
    question_data = jsonb_set(
      question_data,
      '{question}',
      '"5️⃣ ✖️ 1️⃣ = ?"'::jsonb
    ),
    visual_config = '{
      "topicEmoji": "✖️",
      "operation": "multiplication",
      "operands": [5, 1],
      "useNumberEmojis": true
    }'::jsonb,
    updated_at = NOW()
  WHERE lesson_id = v_lesson_id AND order_num = 1;

  -- Exercise 2: 5 × 2
  UPDATE exercises SET
    visual_mode = true,
    question_data = jsonb_set(
      question_data,
      '{question}',
      '"5️⃣ ✖️ 2️⃣ = ?"'::jsonb
    ),
    visual_config = '{
      "topicEmoji": "✖️",
      "operation": "multiplication",
      "operands": [5, 2],
      "useNumberEmojis": true,
      "showPattern": "count_by_5"
    }'::jsonb,
    updated_at = NOW()
  WHERE lesson_id = v_lesson_id AND order_num = 2;

  -- Exercise 3: 5 × 4
  UPDATE exercises SET
    visual_mode = true,
    question_data = jsonb_set(
      jsonb_set(
        question_data,
        '{question}',
        '"5️⃣ ✖️ 4️⃣ = ?"'::jsonb
      ),
      '{options}',
      '["1️⃣5️⃣", "2️⃣0️⃣", "2️⃣5️⃣", "3️⃣0️⃣"]'::jsonb
    ),
    visual_config = '{
      "topicEmoji": "✖️",
      "operation": "multiplication",
      "operands": [5, 4],
      "useNumberEmojis": true,
      "showPattern": "count_by_5",
      "optionsWithEmojis": true
    }'::jsonb,
    updated_at = NOW()
  WHERE lesson_id = v_lesson_id AND order_num = 3;

  -- Exercise 4: 10 × 2
  UPDATE exercises SET
    visual_mode = true,
    question_data = jsonb_set(
      question_data,
      '{question}',
      '"🔟 ✖️ 2️⃣ = ?"'::jsonb
    ),
    visual_config = '{
      "topicEmoji": "✖️",
      "operation": "multiplication",
      "operands": [10, 2],
      "useNumberEmojis": true,
      "showPattern": "count_by_10"
    }'::jsonb,
    updated_at = NOW()
  WHERE lesson_id = v_lesson_id AND order_num = 4;

  -- Exercise 5: 10 × 5
  UPDATE exercises SET
    visual_mode = true,
    question_data = jsonb_set(
      question_data,
      '{question}',
      '"🔟 ✖️ 5️⃣ = ?"'::jsonb
    ),
    visual_config = '{
      "topicEmoji": "✖️",
      "operation": "multiplication",
      "operands": [10, 5],
      "useNumberEmojis": true,
      "showPattern": "count_by_10"
    }'::jsonb,
    updated_at = NOW()
  WHERE lesson_id = v_lesson_id AND order_num = 5;

  -- Exercise 6: 10 × 10
  UPDATE exercises SET
    visual_mode = true,
    question_data = jsonb_set(
      jsonb_set(
        question_data,
        '{question}',
        '"🔟 ✖️ 🔟 = ?"'::jsonb
      ),
      '{options}',
      '["5️⃣0️⃣", "7️⃣5️⃣", "💯", "1️⃣1️⃣0️⃣"]'::jsonb
    ),
    visual_config = '{
      "topicEmoji": "✖️",
      "operation": "multiplication",
      "operands": [10, 10],
      "useNumberEmojis": true,
      "showPattern": "count_by_10",
      "optionsWithEmojis": true,
      "celebrate": true
    }'::jsonb,
    updated_at = NOW()
  WHERE lesson_id = v_lesson_id AND order_num = 6;

END $$;

-- ============================================================================
-- LESSON 3: Division Grundlæggende (Basic Division) - VISUAL UPDATES
-- ============================================================================

DO $$
DECLARE
  v_lesson_id INTEGER;
BEGIN
  SELECT id INTO v_lesson_id FROM lessons 
  WHERE grade_level = 3 AND order_num = 3;

  -- Exercise 1: 6 ÷ 2
  UPDATE exercises SET
    visual_mode = true,
    question_data = jsonb_set(
      question_data,
      '{question}',
      '"6️⃣ ➗ 2️⃣ = ?"'::jsonb
    ),
    visual_config = '{
      "topicEmoji": "➗",
      "operation": "division",
      "operands": [6, 2],
      "useNumberEmojis": true,
      "showAsGrouping": true,
      "groupEmoji": "🍎"
    }'::jsonb,
    updated_at = NOW()
  WHERE lesson_id = v_lesson_id AND order_num = 1;

  -- Exercise 2: 8 ÷ 2
  UPDATE exercises SET
    visual_mode = true,
    question_data = jsonb_set(
      jsonb_set(
        question_data,
        '{question}',
        '"8️⃣ ➗ 2️⃣ = ?"'::jsonb
      ),
      '{options}',
      '["2️⃣", "3️⃣", "4️⃣", "5️⃣"]'::jsonb
    ),
    visual_config = '{
      "topicEmoji": "➗",
      "operation": "division",
      "operands": [8, 2],
      "useNumberEmojis": true,
      "showAsGrouping": true,
      "groupEmoji": "🍎",
      "optionsWithEmojis": true
    }'::jsonb,
    updated_at = NOW()
  WHERE lesson_id = v_lesson_id AND order_num = 2;

  -- Exercise 3: 10 ÷ 2
  UPDATE exercises SET
    visual_mode = true,
    question_data = jsonb_set(
      question_data,
      '{question}',
      '"🔟 ➗ 2️⃣ = ?"'::jsonb
    ),
    visual_config = '{
      "topicEmoji": "➗",
      "operation": "division",
      "operands": [10, 2],
      "useNumberEmojis": true,
      "showAsGrouping": true
    }'::jsonb,
    updated_at = NOW()
  WHERE lesson_id = v_lesson_id AND order_num = 3;

  -- Exercise 4: 15 ÷ 5
  UPDATE exercises SET
    visual_mode = true,
    question_data = jsonb_set(
      question_data,
      '{question}',
      '"1️⃣5️⃣ ➗ 5️⃣ = ?"'::jsonb
    ),
    visual_config = '{
      "topicEmoji": "➗",
      "operation": "division",
      "operands": [15, 5],
      "useNumberEmojis": true,
      "showAsGrouping": true,
      "groupEmoji": "⚽"
    }'::jsonb,
    updated_at = NOW()
  WHERE lesson_id = v_lesson_id AND order_num = 4;

  -- Exercise 5: 20 ÷ 10
  UPDATE exercises SET
    visual_mode = true,
    question_data = jsonb_set(
      jsonb_set(
        question_data,
        '{question}',
        '"2️⃣0️⃣ ➗ 🔟 = ?"'::jsonb
      ),
      '{options}',
      '["1️⃣", "2️⃣", "3️⃣", "4️⃣"]'::jsonb
    ),
    visual_config = '{
      "topicEmoji": "➗",
      "operation": "division",
      "operands": [20, 10],
      "useNumberEmojis": true,
      "showAsGrouping": true,
      "optionsWithEmojis": true
    }'::jsonb,
    updated_at = NOW()
  WHERE lesson_id = v_lesson_id AND order_num = 5;

END $$;

-- ============================================================================
-- LESSON 4: Tal til 1000 (Numbers to 1000) - VISUAL UPDATES
-- ============================================================================

DO $$
DECLARE
  v_lesson_id INTEGER;
BEGIN
  SELECT id INTO v_lesson_id FROM lessons 
  WHERE grade_level = 3 AND order_num = 4;

  -- Exercise 1: 100 + 100
  UPDATE exercises SET
    visual_mode = true,
    question_data = jsonb_set(
      question_data,
      '{question}',
      '"💯 ➕ 💯 = ?"'::jsonb
    ),
    visual_config = '{
      "topicEmoji": "💯",
      "operation": "addition",
      "operands": [100, 100],
      "useNumberEmojis": true,
      "showAsHundreds": true
    }'::jsonb,
    updated_at = NOW()
  WHERE lesson_id = v_lesson_id AND order_num = 1;

  -- Exercise 2: What comes after 299?
  UPDATE exercises SET
    visual_mode = true,
    question_data = jsonb_set(
      jsonb_set(
        question_data,
        '{question}',
        '"2️⃣9️⃣9️⃣ → ?"'::jsonb
      ),
      '{options}',
      '["3️⃣0️⃣0️⃣", "3️⃣0️⃣1️⃣", "3️⃣9️⃣9️⃣", "4️⃣0️⃣0️⃣"]'::jsonb
    ),
    visual_config = '{
      "topicEmoji": "🔢",
      "showArrow": true,
      "useNumberEmojis": true,
      "optionsWithEmojis": true,
      "highlightHundredsTransition": true
    }'::jsonb,
    updated_at = NOW()
  WHERE lesson_id = v_lesson_id AND order_num = 2;

  -- Exercise 3: 500 + 200
  UPDATE exercises SET
    visual_mode = true,
    question_data = jsonb_set(
      question_data,
      '{question}',
      '"5️⃣0️⃣0️⃣ ➕ 2️⃣0️⃣0️⃣ = ?"'::jsonb
    ),
    visual_config = '{
      "topicEmoji": "➕",
      "operation": "addition",
      "operands": [500, 200],
      "useNumberEmojis": true,
      "showAsHundreds": true
    }'::jsonb,
    updated_at = NOW()
  WHERE lesson_id = v_lesson_id AND order_num = 3;

  -- Exercise 4: 600, 700, 800, ___
  UPDATE exercises SET
    visual_mode = true,
    question_data = jsonb_set(
      question_data,
      '{question}',
      '"6️⃣0️⃣0️⃣, 7️⃣0️⃣0️⃣, 8️⃣0️⃣0️⃣, __"'::jsonb
    ),
    visual_config = '{
      "topicEmoji": "🔢",
      "showPattern": true,
      "useNumberEmojis": true,
      "patternType": "hundreds"
    }'::jsonb,
    updated_at = NOW()
  WHERE lesson_id = v_lesson_id AND order_num = 4;

  -- Exercise 5: 1000 - 500
  UPDATE exercises SET
    visual_mode = true,
    question_data = jsonb_set(
      jsonb_set(
        question_data,
        '{question}',
        '"1️⃣0️⃣0️⃣0️⃣ ➖ 5️⃣0️⃣0️⃣ = ?"'::jsonb
      ),
      '{options}',
      '["4️⃣0️⃣0️⃣", "5️⃣0️⃣0️⃣", "6️⃣0️⃣0️⃣", "7️⃣0️⃣0️⃣"]'::jsonb
    ),
    visual_config = '{
      "topicEmoji": "➖",
      "operation": "subtraction",
      "operands": [1000, 500],
      "useNumberEmojis": true,
      "showAsHundreds": true,
      "optionsWithEmojis": true
    }'::jsonb,
    updated_at = NOW()
  WHERE lesson_id = v_lesson_id AND order_num = 5;

END $$;

-- ============================================================================
-- LESSON 5: Brøker - Halve og Kvarte (Fractions) - VISUAL UPDATES
-- ============================================================================

DO $$
DECLARE
  v_lesson_id INTEGER;
BEGIN
  SELECT id INTO v_lesson_id FROM lessons 
  WHERE grade_level = 3 AND order_num = 5;

  -- Exercise 1: Half of 10
  UPDATE exercises SET
    visual_mode = true,
    question_data = jsonb_set(
      jsonb_set(
        question_data,
        '{question}',
        '"🔟 ➗ 2️⃣ = ?"'::jsonb
      ),
      '{options}',
      '["3️⃣", "4️⃣", "5️⃣", "6️⃣"]'::jsonb
    ),
    visual_config = '{
      "topicEmoji": "🍕",
      "operation": "division",
      "operands": [10, 2],
      "useNumberEmojis": true,
      "showAsFraction": "½",
      "optionsWithEmojis": true
    }'::jsonb,
    updated_at = NOW()
  WHERE lesson_id = v_lesson_id AND order_num = 1;

  -- Exercise 2: Half of 8
  UPDATE exercises SET
    visual_mode = true,
    question_data = jsonb_set(
      question_data,
      '{question}',
      '"8️⃣ ➗ 2️⃣ = ?"'::jsonb
    ),
    visual_config = '{
      "topicEmoji": "🍕",
      "operation": "division",
      "operands": [8, 2],
      "useNumberEmojis": true,
      "showAsFraction": "½"
    }'::jsonb,
    updated_at = NOW()
  WHERE lesson_id = v_lesson_id AND order_num = 2;

  -- Exercise 3: Quarter of pizza
  UPDATE exercises SET
    visual_mode = true,
    question_data = jsonb_set(
      jsonb_set(
        question_data,
        '{question}',
        '"🍕 (4 stykker) → ¼ = ?"'::jsonb
      ),
      '{options}',
      '["1️⃣", "2️⃣", "3️⃣", "4️⃣"]'::jsonb
    ),
    visual_config = '{
      "topicEmoji": "🍕",
      "showAsFraction": "¼",
      "showPizzaSlices": 4,
      "highlightSlices": 1,
      "optionsWithEmojis": true
    }'::jsonb,
    updated_at = NOW()
  WHERE lesson_id = v_lesson_id AND order_num = 3;

  -- Exercise 4: Half of 20
  UPDATE exercises SET
    visual_mode = true,
    question_data = jsonb_set(
      question_data,
      '{question}',
      '"2️⃣0️⃣ ➗ 2️⃣ = ?"'::jsonb
    ),
    visual_config = '{
      "topicEmoji": "🍕",
      "operation": "division",
      "operands": [20, 2],
      "useNumberEmojis": true,
      "showAsFraction": "½"
    }'::jsonb,
    updated_at = NOW()
  WHERE lesson_id = v_lesson_id AND order_num = 4;

  -- Exercise 5: Half of 100
  UPDATE exercises SET
    visual_mode = true,
    question_data = jsonb_set(
      jsonb_set(
        question_data,
        '{question}',
        '"💯 ➗ 2️⃣ = ?"'::jsonb
      ),
      '{options}',
      '["2️⃣5️⃣", "4️⃣0️⃣", "5️⃣0️⃣", "7️⃣5️⃣"]'::jsonb
    ),
    visual_config = '{
      "topicEmoji": "🍕",
      "operation": "division",
      "operands": [100, 2],
      "useNumberEmojis": true,
      "showAsFraction": "½",
      "optionsWithEmojis": true
    }'::jsonb,
    updated_at = NOW()
  WHERE lesson_id = v_lesson_id AND order_num = 5;

END $$;

-- ============================================================================
-- LESSON 6: Klokkeslæt (Telling Time) - VISUAL UPDATES
-- ============================================================================

DO $$
DECLARE
  v_lesson_id INTEGER;
BEGIN
  SELECT id INTO v_lesson_id FROM lessons 
  WHERE grade_level = 3 AND order_num = 6;

  -- Exercise 1: Clock showing 3:00
  UPDATE exercises SET
    visual_mode = true,
    question_data = jsonb_set(
      jsonb_set(
        question_data,
        '{question}',
        '"🕒 → ?"'::jsonb
      ),
      '{options}',
      '["🕛", "🕐", "🕒", "🕕"]'::jsonb
    ),
    visual_config = '{
      "topicEmoji": "🕐",
      "clockType": "analog",
      "hour": 3,
      "minute": 0,
      "showDigital": false,
      "optionsWithEmojis": true
    }'::jsonb,
    updated_at = NOW()
  WHERE lesson_id = v_lesson_id AND order_num = 1;

  -- Exercise 2: 12:00
  UPDATE exercises SET
    visual_mode = true,
    question_data = jsonb_set(
      jsonb_set(
        question_data,
        '{question}',
        '"🕛 → ?"'::jsonb
      ),
      '{options}',
      '["1️⃣2️⃣", "3️⃣", "6️⃣", "9️⃣"]'::jsonb
    ),
    visual_config = '{
      "topicEmoji": "🕐",
      "clockType": "analog",
      "hour": 12,
      "minute": 0,
      "optionsWithEmojis": true
    }'::jsonb,
    updated_at = NOW()
  WHERE lesson_id = v_lesson_id AND order_num = 2;

  -- Exercise 3: Long hand on 6 = 30 minutes
  UPDATE exercises SET
    visual_mode = true,
    question_data = jsonb_set(
      jsonb_set(
        question_data,
        '{question}',
        '"🕐 → 6️⃣ = __ min"'::jsonb
      ),
      '{options}',
      '["1️⃣5️⃣", "3️⃣0️⃣", "4️⃣5️⃣", "6️⃣0️⃣"]'::jsonb
    ),
    visual_config = '{
      "topicEmoji": "🕐",
      "clockType": "analog",
      "highlightMinuteHand": true,
      "minuteHandPosition": 6,
      "optionsWithEmojis": true
    }'::jsonb,
    updated_at = NOW()
  WHERE lesson_id = v_lesson_id AND order_num = 3;

  -- Exercise 4: 7:00
  UPDATE exercises SET
    visual_mode = true,
    question_data = jsonb_set(
      jsonb_set(
        question_data,
        '{question}',
        '"🕖 → ?"'::jsonb
      ),
      '{options}',
      '["6️⃣:0️⃣0️⃣", "7️⃣:0️⃣0️⃣", "🕛", "7️⃣:3️⃣0️⃣"]'::jsonb
    ),
    visual_config = '{
      "topicEmoji": "🕐",
      "clockType": "analog",
      "hour": 7,
      "minute": 0,
      "optionsWithEmojis": true
    }'::jsonb,
    updated_at = NOW()
  WHERE lesson_id = v_lesson_id AND order_num = 4;

  -- Exercise 5: 2:30
  UPDATE exercises SET
    visual_mode = true,
    question_data = jsonb_set(
      jsonb_set(
        question_data,
        '{question}',
        '"🕝 → ?"'::jsonb
      ),
      '{options}',
      '["2️⃣:0️⃣0️⃣", "2️⃣:3️⃣0️⃣", "3️⃣:0️⃣0️⃣", "3️⃣:3️⃣0️⃣"]'::jsonb
    ),
    visual_config = '{
      "topicEmoji": "🕐",
      "clockType": "analog",
      "hour": 2,
      "minute": 30,
      "optionsWithEmojis": true
    }'::jsonb,
    updated_at = NOW()
  WHERE lesson_id = v_lesson_id AND order_num = 5;

END $$;

-- ============================================================================
-- Summary and Verification
-- ============================================================================

DO $$
DECLARE
  v_updated_count INTEGER;
  v_visual_count INTEGER;
BEGIN
  -- Count updated exercises
  SELECT COUNT(*) INTO v_updated_count
  FROM exercises e
  JOIN lessons l ON e.lesson_id = l.id
  WHERE l.grade_level = 3;

  -- Count visual mode exercises
  SELECT COUNT(*) INTO v_visual_count
  FROM exercises e
  JOIN lessons l ON e.lesson_id = l.id
  WHERE l.grade_level = 3 AND e.visual_mode = true;

  RAISE NOTICE '============================================================';
  RAISE NOTICE 'Grade 3 Visual Update Complete';
  RAISE NOTICE '============================================================';
  RAISE NOTICE 'Total Grade 3 exercises: %', v_updated_count;
  RAISE NOTICE 'Exercises in visual mode: %', v_visual_count;
  RAISE NOTICE 'Conversion rate: %%%', ROUND((v_visual_count::NUMERIC / v_updated_count::NUMERIC) * 100);
  RAISE NOTICE '';
  RAISE NOTICE 'Key changes:';
  RAISE NOTICE '  - Questions converted to mathematical notation with emojis';
  RAISE NOTICE '  - Times tables show arrays and groupings';
  RAISE NOTICE '  - Division shows visual grouping';
  RAISE NOTICE '  - Fractions use pizza/visual metaphors';
  RAISE NOTICE '  - Time uses clock emojis';
  RAISE NOTICE '  - Danish text minimized';
  RAISE NOTICE '';
  RAISE NOTICE 'Backup stored in: migration_rollback_004';
  RAISE NOTICE '============================================================';
END $$;

-- Show sample conversions
SELECT 
  l.title,
  e.order_num,
  e.type,
  e.question_data->>'question' as visual_question,
  e.visual_mode,
  jsonb_pretty(e.visual_config) as visual_config_preview
FROM exercises e
JOIN lessons l ON e.lesson_id = l.id
WHERE l.grade_level = 3
ORDER BY l.order_num, e.order_num
LIMIT 10;




-- ============================================================================
-- Visual Exercise Examples
-- Source: supabase/seed_visual_examples.sql
-- ============================================================================

-- ============================================================================
-- Seed Visual Exercise Examples
-- Description: New visual exercise examples demonstrating best practices
-- Prerequisites: Run 004_visual_exercises.sql migration first
-- ============================================================================

-- IMPORTANT: This script assumes migration 004 has been run
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns 
    WHERE table_name = 'exercises' AND column_name = 'visual_mode'
  ) THEN
    RAISE EXCEPTION 'Please run migration 004_visual_exercises.sql first';
  END IF;
END $$;

-- ============================================================================
-- Create demo lesson for visual exercises (Grade 2)
-- ============================================================================

INSERT INTO lessons (grade_level, topic, title, description, difficulty, order_num, estimated_minutes) 
VALUES (2, 'visual_demo', '🎨 Visuel Matematik', 'Demonstration af visuelle opgaver', 'easy', 99, 10)
ON CONFLICT (grade_level, order_num) DO UPDATE 
SET topic = EXCLUDED.topic, 
    title = EXCLUDED.title,
    description = EXCLUDED.description;

-- ============================================================================
-- EXAMPLE 1: Pure Emoji Counting (Zero text)
-- ============================================================================

DO $$
DECLARE
  v_lesson_id INTEGER;
BEGIN
  SELECT id INTO v_lesson_id FROM lessons 
  WHERE grade_level = 2 AND order_num = 99;

  -- Delete existing demo exercises to make script idempotent
  DELETE FROM exercises WHERE lesson_id = v_lesson_id;

  -- Example 1: Pure visual counting
  INSERT INTO exercises (lesson_id, type, order_num, points, question_data, correct_answer, hints, visual_mode, visual_config) 
  VALUES (
    v_lesson_id,
    'number_input',
    1,
    10,
    '{
      "question": "🍎🍎🍎🍎🍎🍎🍎🍎 = ?",
      "correctAnswer": 8,
      "min": 1,
      "max": 20
    }'::jsonb,
    '{"value": 8}'::jsonb,
    '["👆 Tæl æblerne", "8️⃣"]'::jsonb,
    true,
    '{
      "emoji": "🍎",
      "topicEmoji": "🔢",
      "count": 8,
      "layout": "grid",
      "columns": 4,
      "showNumbers": false,
      "animateItems": true,
      "animationType": "fadeIn",
      "groupBy": 5
    }'::jsonb
  );

  -- Example 2: Visual addition with color grouping
  INSERT INTO exercises (lesson_id, type, order_num, points, question_data, correct_answer, hints, visual_mode, visual_config)
  VALUES (
    v_lesson_id,
    'number_input',
    2,
    10,
    '{
      "question": "🟢🟢🟢 ➕ 🔵🔵🔵🔵 = ?",
      "correctAnswer": 7,
      "min": 1,
      "max": 20
    }'::jsonb,
    '{"value": 7}'::jsonb,
    '["3️⃣ ➕ 4️⃣ = 7️⃣"]'::jsonb,
    true,
    '{
      "topicEmoji": "➕",
      "operation": "addition",
      "operands": [3, 4],
      "useColorCoding": true,
      "leftColor": "#4CAF50",
      "rightColor": "#2196F3",
      "showVisualAddition": true,
      "animateCombining": true,
      "layout": "horizontal_split"
    }'::jsonb
  );

  -- Example 3: Multiplication as array
  INSERT INTO exercises (lesson_id, type, order_num, points, question_data, correct_answer, hints, visual_mode, visual_config)
  VALUES (
    v_lesson_id,
    'multiple_choice',
    3,
    10,
    '{
      "question": "3️⃣ ✖️ 4️⃣ = ?",
      "options": ["7️⃣", "1️⃣0️⃣", "1️⃣2️⃣", "1️⃣5️⃣"],
      "correctIndex": 2
    }'::jsonb,
    '{"index": 2, "value": "12"}'::jsonb,
    '["3 rækker × 4 kolonner", "1️⃣2️⃣"]'::jsonb,
    true,
    '{
      "topicEmoji": "✖️",
      "operation": "multiplication",
      "operands": [3, 4],
      "useNumberEmojis": true,
      "showAsArray": true,
      "arrayEmoji": "⬛",
      "arrayLayout": "grid",
      "rows": 3,
      "cols": 4,
      "highlightRows": true,
      "highlightCols": true,
      "optionsWithEmojis": true
    }'::jsonb
  );

  -- Example 4: Division with grouping
  INSERT INTO exercises (lesson_id, type, order_num, points, question_data, correct_answer, hints, visual_mode, visual_config)
  VALUES (
    v_lesson_id,
    'number_input',
    4,
    10,
    '{
      "question": "🍕🍕🍕🍕🍕🍕 ➗ 3️⃣ = ?",
      "correctAnswer": 2,
      "min": 1,
      "max": 10
    }'::jsonb,
    '{"value": 2}'::jsonb,
    '["Del i 3 grupper", "2️⃣ i hver"]'::jsonb,
    true,
    '{
      "emoji": "🍕",
      "topicEmoji": "➗",
      "operation": "division",
      "operands": [6, 3],
      "showAsGrouping": true,
      "groups": 3,
      "itemsPerGroup": 2,
      "groupColor": ["#FF6B6B", "#4ECDC4", "#45B7D1"],
      "animateGrouping": true,
      "useNumberEmojis": true
    }'::jsonb
  );

  -- Example 5: Fraction visualization
  INSERT INTO exercises (lesson_id, type, order_num, points, question_data, correct_answer, hints, visual_mode, visual_config)
  VALUES (
    v_lesson_id,
    'multiple_choice',
    5,
    10,
    '{
      "question": "🍰🍰🍰🍰 → ½ = ?",
      "options": ["1️⃣", "2️⃣", "3️⃣", "4️⃣"],
      "correctIndex": 1
    }'::jsonb,
    '{"index": 1, "value": "2"}'::jsonb,
    '["Halvdelen af 4", "2️⃣"]'::jsonb,
    true,
    '{
      "emoji": "🍰",
      "topicEmoji": "🍕",
      "showAsFraction": "½",
      "total": 4,
      "shaded": 2,
      "showFractionVisual": true,
      "fractionType": "circle",
      "highlightParts": true,
      "colors": ["#FFD700", "#DDD"],
      "optionsWithEmojis": true
    }'::jsonb
  );

  -- Example 6: Number line for skip counting
  INSERT INTO exercises (lesson_id, type, order_num, points, question_data, correct_answer, hints, visual_mode, visual_config)
  VALUES (
    v_lesson_id,
    'fill_blank',
    6,
    10,
    '{
      "question": "2️⃣, 4️⃣, 6️⃣, __, 1️⃣0️⃣",
      "correctAnswers": ["8", "8️⃣"],
      "placeholder": "?"
    }'::jsonb,
    '{"value": "8"}'::jsonb,
    '["Tæl i 2-ere", "8️⃣"]'::jsonb,
    true,
    '{
      "topicEmoji": "🔢",
      "showPattern": true,
      "patternType": "skip_count",
      "skipBy": 2,
      "useNumberEmojis": true,
      "showNumberLine": true,
      "numberLineMin": 0,
      "numberLineMax": 12,
      "highlightMultiples": 2,
      "animateJumps": true
    }'::jsonb
  );

  -- Example 7: Shape pattern recognition
  INSERT INTO exercises (lesson_id, type, order_num, points, question_data, correct_answer, hints, visual_mode, visual_config)
  VALUES (
    v_lesson_id,
    'multiple_choice',
    7,
    10,
    '{
      "question": "🔴🔵🔴🔵🔴__",
      "options": ["🔴", "🔵", "🟢", "🟡"],
      "correctIndex": 1
    }'::jsonb,
    '{"index": 1, "value": "🔵"}'::jsonb,
    '["Hvilket mønster?", "🔵"]'::jsonb,
    true,
    '{
      "topicEmoji": "🎨",
      "patternType": "alternating",
      "showPattern": true,
      "pattern": ["🔴", "🔵"],
      "highlightPattern": true,
      "optionsWithEmojis": true
    }'::jsonb
  );

  -- Example 8: Comparison (greater than / less than)
  INSERT INTO exercises (lesson_id, type, order_num, points, question_data, correct_answer, hints, visual_mode, visual_config)
  VALUES (
    v_lesson_id,
    'multiple_choice',
    8,
    10,
    '{
      "question": "🍎🍎🍎🍎🍎 __ 🍊🍊🍊",
      "options": [">", "<", "="],
      "correctIndex": 0
    }'::jsonb,
    '{"index": 0, "value": ">"}'::jsonb,
    '["5️⃣ > 3️⃣"]'::jsonb,
    true,
    '{
      "topicEmoji": "⚖️",
      "operation": "comparison",
      "leftValue": 5,
      "rightValue": 3,
      "leftEmoji": "🍎",
      "rightEmoji": "🍊",
      "showBalance": true,
      "animateBalance": true,
      "visualComparison": true
    }'::jsonb
  );

  -- Example 9: Time - analog clock
  INSERT INTO exercises (lesson_id, type, order_num, points, question_data, correct_answer, hints, visual_mode, visual_config)
  VALUES (
    v_lesson_id,
    'multiple_choice',
    9,
    10,
    '{
      "question": "🕒 → ?",
      "options": ["2️⃣:0️⃣0️⃣", "3️⃣:0️⃣0️⃣", "6️⃣:0️⃣0️⃣", "9️⃣:0️⃣0️⃣"],
      "correctIndex": 1
    }'::jsonb,
    '{"index": 1, "value": "3:00"}'::jsonb,
    '["Kort viser → time", "3️⃣ 🕒"]'::jsonb,
    true,
    '{
      "topicEmoji": "🕐",
      "clockType": "analog",
      "hour": 3,
      "minute": 0,
      "showClock": true,
      "highlightHourHand": true,
      "highlightMinuteHand": false,
      "showDigitalOption": false,
      "optionsWithEmojis": true
    }'::jsonb
  );

  -- Example 10: Money (coins)
  INSERT INTO exercises (lesson_id, type, order_num, points, question_data, correct_answer, hints, visual_mode, visual_config)
  VALUES (
    v_lesson_id,
    'number_input',
    10,
    10,
    '{
      "question": "💰 5kr 5kr 1kr 1kr = ?",
      "correctAnswer": 12,
      "min": 1,
      "max": 50
    }'::jsonb,
    '{"value": 12}'::jsonb,
    '["5+5+1+1", "1️⃣2️⃣ kr"]'::jsonb,
    true,
    '{
      "topicEmoji": "💰",
      "operation": "money",
      "coins": [
        {"value": 5, "emoji": "🪙", "label": "5kr"},
        {"value": 5, "emoji": "🪙", "label": "5kr"},
        {"value": 1, "emoji": "🟡", "label": "1kr"},
        {"value": 1, "emoji": "🟡", "label": "1kr"}
      ],
      "showCoins": true,
      "animateCoins": true,
      "showTotal": false
    }'::jsonb
  );

END $$;

-- ============================================================================
-- VISUAL EXERCISE BEST PRACTICES (Documentation)
-- ============================================================================

-- Insert best practice patterns
INSERT INTO visual_exercise_patterns (pattern_name, description, example_config, use_cases)
VALUES
  (
    'pure_emoji_math',
    'Mathematical expressions using only emojis and symbols',
    '{
      "question": "🍎🍎🍎 ➕ 🍎🍎 = ?",
      "style": "emoji_only",
      "noText": true,
      "visualOperator": "➕"
    }'::jsonb,
    ARRAY['addition', 'subtraction', 'counting']
  ),
  (
    'color_coded_groups',
    'Use colors to differentiate operands visually',
    '{
      "question": "🟢🟢🟢 ➕ 🔵🔵",
      "leftColor": "#4CAF50",
      "rightColor": "#2196F3",
      "useColorCoding": true
    }'::jsonb,
    ARRAY['addition', 'subtraction', 'grouping']
  ),
  (
    'grid_array_multiplication',
    'Show multiplication as visual array/grid',
    '{
      "rows": 3,
      "cols": 4,
      "emoji": "⬛",
      "layout": "grid",
      "highlightRows": true,
      "highlightCols": true
    }'::jsonb,
    ARRAY['multiplication', 'arrays', 'area']
  ),
  (
    'grouping_division',
    'Show division as grouping items into sets',
    '{
      "emoji": "🍕",
      "total": 12,
      "groups": 3,
      "itemsPerGroup": 4,
      "animateGrouping": true
    }'::jsonb,
    ARRAY['division', 'grouping', 'sharing']
  ),
  (
    'fraction_circle',
    'Circular fraction representation (pie chart)',
    '{
      "fractionType": "circle",
      "total": 4,
      "shaded": 1,
      "colors": ["#FFD700", "#DDD"],
      "showFractionLabel": "¼"
    }'::jsonb,
    ARRAY['fractions', 'parts_whole']
  ),
  (
    'number_line_jumps',
    'Number line with animated jumps for counting/operations',
    '{
      "min": 0,
      "max": 20,
      "interval": 1,
      "startAt": 5,
      "jumpTo": 12,
      "animateJumps": true,
      "showJumpSize": true
    }'::jsonb,
    ARRAY['addition', 'subtraction', 'skip_counting']
  ),
  (
    'balance_comparison',
    'Balance/scale metaphor for comparison',
    '{
      "leftValue": 7,
      "rightValue": 5,
      "leftEmoji": "🍎",
      "rightEmoji": "🍊",
      "showBalance": true,
      "tiltDirection": "left"
    }'::jsonb,
    ARRAY['comparison', 'greater_less', 'equality']
  )
ON CONFLICT (pattern_name) DO UPDATE
SET 
  description = EXCLUDED.description,
  example_config = EXCLUDED.example_config,
  use_cases = EXCLUDED.use_cases;

-- ============================================================================
-- Create visual exercise design guidelines table
-- ============================================================================

CREATE TABLE IF NOT EXISTS visual_exercise_guidelines (
  id SERIAL PRIMARY KEY,
  guideline_category TEXT NOT NULL,
  guideline_title TEXT NOT NULL,
  guideline_description TEXT NOT NULL,
  examples TEXT[],
  priority TEXT CHECK (priority IN ('required', 'recommended', 'optional')),
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

COMMENT ON TABLE visual_exercise_guidelines IS 'Design guidelines for creating visual exercises';

-- Insert guidelines
INSERT INTO visual_exercise_guidelines (guideline_category, guideline_title, guideline_description, examples, priority)
VALUES
  (
    'Text Minimization',
    'Reduce or eliminate Danish text',
    'Replace question text with mathematical notation and emojis. Question should be understandable without reading.',
    ARRAY[
      'BAD: "Hvad er 2 plus 3?" → GOOD: "2️⃣ ➕ 3️⃣ = ?"',
      'BAD: "Tæl æblerne" → GOOD: "🍎🍎🍎 = ?"'
    ],
    'required'
  ),
  (
    'Emoji Usage',
    'Use emojis consistently and meaningfully',
    'Choose emojis that clearly represent the concept. Use consistent emojis within a lesson.',
    ARRAY[
      'Counting: 🍎🍊🍋🍌🍉 (variety) or 🍎🍎🍎 (same)',
      'Operations: ➕ ➖ ✖️ ➗',
      'Numbers: 0️⃣1️⃣2️⃣...🔟'
    ],
    'required'
  ),
  (
    'Visual Hierarchy',
    'Make important elements visually prominent',
    'Use size, color, and spacing to guide attention. Highlight what students should focus on.',
    ARRAY[
      'Use larger emojis for main question',
      'Use color to differentiate operands',
      'Add spacing around operators'
    ],
    'recommended'
  ),
  (
    'Progressive Disclosure',
    'Show complexity gradually',
    'Start with simple visuals, add complexity as students progress. Hide hints initially.',
    ARRAY[
      'Grade 1: Show all items visually',
      'Grade 2: Mix visuals with symbolic numbers',
      'Grade 3: Primarily symbolic with visual support'
    ],
    'recommended'
  ),
  (
    'Interactive Elements',
    'Enable interaction where appropriate',
    'Let students manipulate visual elements when it aids understanding.',
    ARRAY[
      'Drag items to group for division',
      'Click to combine for addition',
      'Move hands on clock for time'
    ],
    'optional'
  ),
  (
    'Accessibility',
    'Ensure visuals work for all students',
    'Use distinct emojis, avoid relying solely on color, provide alternative text.',
    ARRAY[
      'Use shape AND color differences',
      'Provide text fallbacks',
      'Support screen readers'
    ],
    'required'
  ),
  (
    'Animation',
    'Use animation to show processes',
    'Animate combining items for addition, crossing out for subtraction, grouping for division.',
    ARRAY[
      'Addition: Slide items together',
      'Subtraction: Cross out or fade items',
      'Multiplication: Build array row by row'
    ],
    'recommended'
  ),
  (
    'Cultural Relevance',
    'Use culturally appropriate visuals',
    'Choose emojis and contexts familiar to Danish students.',
    ARRAY[
      'Use kr (kroner) for money',
      '24-hour clock options',
      'Familiar food items'
    ],
    'recommended'
  )
ON CONFLICT DO NOTHING;

-- ============================================================================
-- Summary
-- ============================================================================

DO $$
DECLARE
  v_example_count INTEGER;
  v_pattern_count INTEGER;
  v_guideline_count INTEGER;
BEGIN
  SELECT COUNT(*) INTO v_example_count
  FROM exercises e
  JOIN lessons l ON e.lesson_id = l.id
  WHERE l.order_num = 99;

  SELECT COUNT(*) INTO v_pattern_count
  FROM visual_exercise_patterns;

  SELECT COUNT(*) INTO v_guideline_count
  FROM visual_exercise_guidelines;

  RAISE NOTICE '============================================================';
  RAISE NOTICE 'Visual Exercise Examples Seeded';
  RAISE NOTICE '============================================================';
  RAISE NOTICE 'Example exercises created: %', v_example_count;
  RAISE NOTICE 'Visual patterns documented: %', v_pattern_count;
  RAISE NOTICE 'Design guidelines added: %', v_guideline_count;
  RAISE NOTICE '';
  RAISE NOTICE 'Examples include:';
  RAISE NOTICE '  1. Pure emoji counting';
  RAISE NOTICE '  2. Color-coded addition';
  RAISE NOTICE '  3. Multiplication arrays';
  RAISE NOTICE '  4. Division grouping';
  RAISE NOTICE '  5. Fraction visuals';
  RAISE NOTICE '  6. Number line skip counting';
  RAISE NOTICE '  7. Shape patterns';
  RAISE NOTICE '  8. Visual comparison';
  RAISE NOTICE '  9. Clock reading';
  RAISE NOTICE '  10. Money counting';
  RAISE NOTICE '============================================================';
END $$;

-- Display examples
SELECT 
  e.order_num,
  e.type,
  e.question_data->>'question' as visual_question,
  jsonb_pretty(e.visual_config) as config
FROM exercises e
JOIN lessons l ON e.lesson_id = l.id
WHERE l.order_num = 99
ORDER BY e.order_num;



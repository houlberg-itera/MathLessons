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

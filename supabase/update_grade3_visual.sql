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
  RAISE NOTICE 'Conversion rate: %% ', ROUND((v_visual_count::NUMERIC / v_updated_count::NUMERIC) * 100);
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

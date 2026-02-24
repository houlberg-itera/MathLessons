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

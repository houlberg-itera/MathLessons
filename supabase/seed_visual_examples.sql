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

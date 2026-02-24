-- ============================================================================
-- Sample Exercise Data for Testing Exercise Engine
-- ============================================================================
-- Instructions:
-- 1. Ensure tables are created (run supabase_schema.sql first)
-- 2. Run this file to insert sample data
-- 3. Test the exercise engine at: /grade/1/lesson/1/exercise

-- ============================================================================
-- Sample Lesson: Tælling 1-10 (Grade 1)
-- ============================================================================

INSERT INTO lessons (
  grade_level,
  topic,
  title,
  description,
  difficulty,
  order_num,
  is_active,
  estimated_minutes
) VALUES (
  1,
  'Tælling',
  'Tælling 1-10',
  'Lær at tælle fra 1 til 10 med sjove øvelser',
  'easy',
  1,
  true,
  15
) ON CONFLICT (grade_level, order_num) DO UPDATE SET
  title = EXCLUDED.title,
  description = EXCLUDED.description;

-- Get the lesson ID (assuming it's the first lesson for grade 1)
-- In a real scenario, you'd query this or use RETURNING

-- ============================================================================
-- Sample Exercises for Lesson 1
-- ============================================================================

-- Exercise 1: Multiple Choice - Count apples
INSERT INTO exercises (
  lesson_id,
  type,
  question_data,
  correct_answer,
  points,
  hints,
  order_num
) VALUES (
  1, -- Assuming lesson_id = 1
  'multiple_choice',
  '{
    "question": "Hvor mange æbler er der?",
    "options": ["3", "4", "5", "6"],
    "correctIndex": 2,
    "visualElements": [
      {
        "type": "emoji",
        "content": "🍎",
        "count": 5
      }
    ]
  }'::jsonb,
  '{"index": 2, "value": "5"}'::jsonb,
  10,
  '["Tæl æblerne en ad gangen", "Start fra venstre og peg på hvert æble mens du tæller"]'::jsonb,
  1
) ON CONFLICT (lesson_id, order_num) DO UPDATE SET
  question_data = EXCLUDED.question_data;

-- Exercise 2: Number Input - Simple addition
INSERT INTO exercises (
  lesson_id,
  type,
  question_data,
  correct_answer,
  points,
  hints,
  order_num
) VALUES (
  1,
  'number_input',
  '{
    "question": "Hvad er 2 + 3?",
    "min": 0,
    "max": 10,
    "visualElements": [
      {
        "type": "emoji",
        "content": "⭐",
        "count": 2
      },
      {
        "type": "emoji",
        "content": "➕"
      },
      {
        "type": "emoji",
        "content": "⭐",
        "count": 3
      }
    ]
  }'::jsonb,
  '{"value": 5}'::jsonb,
  10,
  '["Tæl de første stjerner, så tæl de næste stjerner", "Du kan tælle på fingrene"]'::jsonb,
  2
) ON CONFLICT (lesson_id, order_num) DO UPDATE SET
  question_data = EXCLUDED.question_data;

-- Exercise 3: Multiple Choice - Count cars
INSERT INTO exercises (
  lesson_id,
  type,
  question_data,
  correct_answer,
  points,
  hints,
  order_num
) VALUES (
  1,
  'multiple_choice',
  '{
    "question": "Hvor mange biler kan du se?",
    "options": ["5", "6", "7", "8"],
    "correctIndex": 2,
    "visualElements": [
      {
        "type": "emoji",
        "content": "🚗",
        "count": 7
      }
    ]
  }'::jsonb,
  '{"index": 2, "value": "7"}'::jsonb,
  10,
  '["Tæl langsomt", "Peg på hver bil mens du tæller: 1, 2, 3..."]'::jsonb,
  3
) ON CONFLICT (lesson_id, order_num) DO UPDATE SET
  question_data = EXCLUDED.question_data;

-- Exercise 4: Fill in the Blank - Number sequence
INSERT INTO exercises (
  lesson_id,
  type,
  question_data,
  correct_answer,
  points,
  hints,
  order_num
) VALUES (
  1,
  'fill_blank',
  '{
    "question": "Hvilket tal kommer efter 6? (6, 7, ___)",
    "placeholder": "Dit svar",
    "caseSensitive": false,
    "correctAnswers": ["8", "otte"]
  }'::jsonb,
  '{"value": "8"}'::jsonb,
  10,
  '["Tænk på talrækken: 1, 2, 3, 4, 5, 6, 7, ?", "Det er 8!"]'::jsonb,
  4
) ON CONFLICT (lesson_id, order_num) DO UPDATE SET
  question_data = EXCLUDED.question_data;

-- Exercise 5: Visual - Number line
INSERT INTO exercises (
  lesson_id,
  type,
  question_data,
  correct_answer,
  points,
  hints,
  order_num
) VALUES (
  1,
  'visual',
  '{
    "question": "Peg på tallet 4 på tallinjen",
    "interactionType": "number_line",
    "metadata": {
      "min": 0,
      "max": 10,
      "step": 1
    }
  }'::jsonb,
  '{"data": 4, "interactionType": "number_line"}'::jsonb,
  10,
  '["Find tallet mellem 3 og 5", "Det er 4!"]'::jsonb,
  5
) ON CONFLICT (lesson_id, order_num) DO UPDATE SET
  question_data = EXCLUDED.question_data;

-- Exercise 6: Multiple Choice - More counting
INSERT INTO exercises (
  lesson_id,
  type,
  question_data,
  correct_answer,
  points,
  hints,
  order_num
) VALUES (
  1,
  'multiple_choice',
  '{
    "question": "Hvor mange balloner er der?",
    "options": ["7", "8", "9", "10"],
    "correctIndex": 2,
    "visualElements": [
      {
        "type": "emoji",
        "content": "🎈",
        "count": 9
      }
    ]
  }'::jsonb,
  '{"index": 2, "value": "9"}'::jsonb,
  10,
  '["Tæl alle ballonerne", "Husk at tælle dem alle sammen: 1, 2, 3..."]'::jsonb,
  6
) ON CONFLICT (lesson_id, order_num) DO UPDATE SET
  question_data = EXCLUDED.question_data;

-- Exercise 7: Number Input - Subtraction
INSERT INTO exercises (
  lesson_id,
  type,
  question_data,
  correct_answer,
  points,
  hints,
  order_num
) VALUES (
  1,
  'number_input',
  '{
    "question": "Hvad er 5 - 2?",
    "min": 0,
    "max": 10
  }'::jsonb,
  '{"value": 3}'::jsonb,
  10,
  '["Start med 5 og tag 2 væk", "Svaret er 3!"]'::jsonb,
  7
) ON CONFLICT (lesson_id, order_num) DO UPDATE SET
  question_data = EXCLUDED.question_data;

-- Exercise 8: Drag and Drop - Match numbers to words
INSERT INTO exercises (
  lesson_id,
  type,
  question_data,
  correct_answer,
  points,
  hints,
  order_num
) VALUES (
  1,
  'drag_drop',
  '{
    "question": "Match tallet med ordet",
    "items": [
      {"id": "num1", "content": "5"},
      {"id": "num2", "content": "8"},
      {"id": "num3", "content": "3"}
    ],
    "dropZones": [
      {"id": "zone1", "label": "Fem"},
      {"id": "zone2", "label": "Otte"},
      {"id": "zone3", "label": "Tre"}
    ],
    "correctPairs": [
      {"itemId": "num1", "zoneId": "zone1"},
      {"itemId": "num2", "zoneId": "zone2"},
      {"itemId": "num3", "zoneId": "zone3"}
    ]
  }'::jsonb,
  '{"pairs": [{"itemId": "num1", "zoneId": "zone1"}, {"itemId": "num2", "zoneId": "zone2"}, {"itemId": "num3", "zoneId": "zone3"}]}'::jsonb,
  10,
  '["Fem betyder 5", "Otte betyder 8, og Tre betyder 3"]'::jsonb,
  8
) ON CONFLICT (lesson_id, order_num) DO UPDATE SET
  question_data = EXCLUDED.question_data;

-- Exercise 9: Multiple Choice - Final counting challenge
INSERT INTO exercises (
  lesson_id,
  type,
  question_data,
  correct_answer,
  points,
  hints,
  order_num
) VALUES (
  1,
  'multiple_choice',
  '{
    "question": "Hvor mange stjerner er der i alt?",
    "options": ["8", "9", "10", "11"],
    "correctIndex": 2,
    "visualElements": [
      {
        "type": "emoji",
        "content": "⭐",
        "count": 10
      }
    ]
  }'::jsonb,
  '{"index": 2, "value": "10"}'::jsonb,
  15,
  '["Tæl meget langsomt", "Der er præcis 10 stjerner!"]'::jsonb,
  9
) ON CONFLICT (lesson_id, order_num) DO UPDATE SET
  question_data = EXCLUDED.question_data;

-- Exercise 10: Number Input - Final addition
INSERT INTO exercises (
  lesson_id,
  type,
  question_data,
  correct_answer,
  points,
  hints,
  order_num
) VALUES (
  1,
  'number_input',
  '{
    "question": "Hvad er 4 + 4?",
    "min": 0,
    "max": 10
  }'::jsonb,
  '{"value": 8}'::jsonb,
  15,
  '["Fire plus fire", "Tæl på fingrene: 4 på venstre hånd og 4 på højre hånd"]'::jsonb,
  10
) ON CONFLICT (lesson_id, order_num) DO UPDATE SET
  question_data = EXCLUDED.question_data;

-- ============================================================================
-- Verification Query
-- ============================================================================
-- Run this to verify exercises were inserted correctly:
-- SELECT l.title, COUNT(e.id) as exercise_count
-- FROM lessons l
-- LEFT JOIN exercises e ON l.id = e.lesson_id
-- WHERE l.grade_level = 1 AND l.order_num = 1
-- GROUP BY l.id, l.title;

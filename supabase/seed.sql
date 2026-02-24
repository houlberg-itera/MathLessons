-- ============================================================================
-- MathLessons - Seed Data
-- Grade 1 Danish Mathematics Lessons
-- ============================================================================

-- Clear existing data (for development only)
TRUNCATE exercises, lessons CASCADE;

-- ============================================================================
-- GRADE 1 LESSONS (Tælling og Addition)
-- ============================================================================

INSERT INTO lessons (grade_level, topic, title, description, difficulty, order_num, estimated_minutes) VALUES
  (1, 'counting', 'Tælling 1-10', 'Lær at tælle fra 1 til 10 med sjove billeder', 'easy', 1, 5),
  (1, 'counting', 'Tælling 11-20', 'Tæl videre fra 11 til 20', 'easy', 2, 5),
  (1, 'addition', 'Addition 1-5', 'Plus med små tal', 'easy', 3, 8),
  (1, 'addition', 'Addition 6-10', 'Plus med lidt større tal', 'medium', 4, 10),
  (1, 'subtraction', 'Minus 1-5', 'Træk små tal fra', 'easy', 5, 8),
  (1, 'shapes', 'Former', 'Kend dine former: cirkel, firkant, trekant', 'easy', 6, 7);

-- Get lesson IDs for exercise insertion
DO $$
DECLARE
  lesson_counting_1_10 INTEGER;
  lesson_counting_11_20 INTEGER;
  lesson_addition_1_5 INTEGER;
  lesson_addition_6_10 INTEGER;
  lesson_subtraction INTEGER;
  lesson_shapes INTEGER;
BEGIN
  -- Get lesson IDs
  SELECT id INTO lesson_counting_1_10 FROM lessons WHERE grade_level = 1 AND order_num = 1;
  SELECT id INTO lesson_counting_11_20 FROM lessons WHERE grade_level = 1 AND order_num = 2;
  SELECT id INTO lesson_addition_1_5 FROM lessons WHERE grade_level = 1 AND order_num = 3;
  SELECT id INTO lesson_addition_6_10 FROM lessons WHERE grade_level = 1 AND order_num = 4;
  SELECT id INTO lesson_subtraction FROM lessons WHERE grade_level = 1 AND order_num = 5;
  SELECT id INTO lesson_shapes FROM lessons WHERE grade_level = 1 AND order_num = 6;

  -- ============================================================================
  -- LESSON 1: Tælling 1-10 (Counting 1-10)
  -- ============================================================================
  
  -- Exercise 1: Count apples (Visual)
  INSERT INTO exercises (lesson_id, type, order_num, points, question_data, correct_answer, hints) VALUES
  (lesson_counting_1_10, 'visual', 1, 10,
    '{"question":"Hvor mange æbler ser du?","interactionType":"number_line","metadata":{"min":1,"max":10,"visualItems":"🍎🍎🍎🍎🍎"}}'::jsonb,
    '{"data":5,"interactionType":"number_line"}'::jsonb,
    '["Tæl æblerne én ad gangen","Brug dine fingre til at hjælpe"]'::jsonb);

  -- Exercise 2: Multiple choice - count stars
  INSERT INTO exercises (lesson_id, type, order_num, points, question_data, correct_answer, hints) VALUES
  (lesson_counting_1_10, 'multiple_choice', 2, 10,
    '{"question":"Hvor mange stjerner ser du? ⭐⭐⭐","options":["2","3","4","5"],"correctIndex":1,"imageUrl":null}'::jsonb,
    '{"index":1,"value":"3"}'::jsonb,
    '["Der er 3 stjerner","Tæl én ad gangen"]'::jsonb);

  -- Exercise 3: Number input
  INSERT INTO exercises (lesson_id, type, order_num, points, question_data, correct_answer, hints) VALUES
  (lesson_counting_1_10, 'number_input', 3, 10,
    '{"question":"Hvor mange hjerter? 💙💙💙💙💙💙💙","correctAnswer":7,"min":1,"max":10}'::jsonb,
    '{"value":7}'::jsonb,
    '["Tæl hjernterne","Der er 7 hjerter"]'::jsonb);

  -- Exercise 4: Fill in blank
  INSERT INTO exercises (lesson_id, type, order_num, points, question_data, correct_answer, hints) VALUES
  (lesson_counting_1_10, 'fill_blank', 4, 10,
    '{"question":"1, 2, 3, ___, 5","correctAnswers":["4"],"placeholder":"?"}'::jsonb,
    '{"value":"4"}'::jsonb,
    '["Hvilket tal kommer efter 3?","Det er 4"]'::jsonb);

  -- Exercise 5: Count to 10
  INSERT INTO exercises (lesson_id, type, order_num, points, question_data, correct_answer, hints) VALUES
  (lesson_counting_1_10, 'number_input', 5, 10,
    '{"question":"Tæl alle dyrene: 🐶🐱🐭🐹🐰🐻🦊🐼🐨🐯","correctAnswer":10,"min":1,"max":10}'::jsonb,
    '{"value":10}'::jsonb,
    '["Tæl langsomt","Der er 10 dyr i alt"]'::jsonb);

  -- ============================================================================
  -- LESSON 2: Tælling 11-20
  -- ============================================================================
  
  INSERT INTO exercises (lesson_id, type, order_num, points, question_data, correct_answer, hints) VALUES
  (lesson_counting_11_20, 'fill_blank', 1, 10,
    '{"question":"10, 11, 12, ___, 14","correctAnswers":["13"],"placeholder":"?"}'::jsonb,
    '{"value":"13"}'::jsonb,
    '["Hvilket tal kommer efter 12?"]'::jsonb);

  INSERT INTO exercises (lesson_id, type, order_num, points, question_data, correct_answer, hints) VALUES
  (lesson_counting_11_20, 'number_input', 2, 10,
    '{"question":"Hvad kommer efter 15?","correctAnswer":16,"min":10,"max":20}'::jsonb,
    '{"value":16}'::jsonb,
    '["15 + 1 = ?"]'::jsonb);

  INSERT INTO exercises (lesson_id, type, order_num, points, question_data, correct_answer, hints) VALUES
  (lesson_counting_11_20, 'multiple_choice', 3, 10,
    '{"question":"Hvilket tal kommer før 20?","options":["17","18","19","21"],"correctIndex":2}'::jsonb,
    '{"index":2,"value":"19"}'::jsonb,
    '["Tænk på tallet lige før 20"]'::jsonb);

  -- ============================================================================
  -- LESSON 3: Addition 1-5
  -- ============================================================================
  
  INSERT INTO exercises (lesson_id, type, order_num, points, question_data, correct_answer, hints) VALUES
  (lesson_addition_1_5, 'number_input', 1, 10,
    '{"question":"1 + 1 = ?","correctAnswer":2,"min":0,"max":10}'::jsonb,
    '{"value":2}'::jsonb,
    '["Hvis du har 1 æble og får 1 mere, hvor mange har du så?"]'::jsonb);

  INSERT INTO exercises (lesson_id, type, order_num, points, question_data, correct_answer, hints) VALUES
  (lesson_addition_1_5, 'multiple_choice', 2, 10,
    '{"question":"2 + 2 = ?","options":["2","3","4","5"],"correctIndex":2}'::jsonb,
    '{"index":2,"value":"4"}'::jsonb,
    '["2 pærer + 2 pærer = 4 pærer"]'::jsonb);

  INSERT INTO exercises (lesson_id, type, order_num, points, question_data, correct_answer, hints) VALUES
  (lesson_addition_1_5, 'number_input', 3, 10,
    '{"question":"3 + 1 = ?","correctAnswer":4,"min":0,"max":10}'::jsonb,
    '{"value":4}'::jsonb,
    '["Tæl videre fra 3: 4"]'::jsonb);

  INSERT INTO exercises (lesson_id, type, order_num, points, question_data, correct_answer, hints) VALUES
  (lesson_addition_1_5, 'number_input', 4, 10,
    '{"question":"2 + 3 = ?","correctAnswer":5,"min":0,"max":10}'::jsonb,
    '{"value":5}'::jsonb,
    '["Brug dine fingre: 2 fingre + 3 fingre"]'::jsonb);

  INSERT INTO exercises (lesson_id, type, order_num, points, question_data, correct_answer, hints) VALUES
  (lesson_addition_1_5, 'fill_blank', 5, 10,
    '{"question":"1 + 4 = ___","correctAnswers":["5"],"placeholder":"?"}'::jsonb,
    '{"value":"5"}'::jsonb,
    '["1 + 4 = 5"]'::jsonb);

  -- ============================================================================
  -- LESSON 4: Addition 6-10
  -- ============================================================================
  
  INSERT INTO exercises (lesson_id, type, order_num, points, question_data, correct_answer, hints) VALUES
  (lesson_addition_6_10, 'number_input', 1, 10,
    '{"question":"5 + 2 = ?","correctAnswer":7,"min":0,"max":15}'::jsonb,
    '{"value":7}'::jsonb,
    '["Tæl videre fra 5: 6, 7"]'::jsonb);

  INSERT INTO exercises (lesson_id, type, order_num, points, question_data, correct_answer, hints) VALUES
  (lesson_addition_6_10, 'number_input', 2, 10,
    '{"question":"4 + 4 = ?","correctAnswer":8,"min":0,"max":15}'::jsonb,
    '{"value":8}'::jsonb,
    '["Dobbelt 4 er 8"]'::jsonb);

  INSERT INTO exercises (lesson_id, type, order_num, points, question_data, correct_answer, hints) VALUES
  (lesson_addition_6_10, 'multiple_choice', 3, 10,
    '{"question":"6 + 3 = ?","options":["7","8","9","10"],"correctIndex":2}'::jsonb,
    '{"index":2,"value":"9"}'::jsonb,
    '["6 + 3 = 9"]'::jsonb);

  INSERT INTO exercises (lesson_id, type, order_num, points, question_data, correct_answer, hints) VALUES
  (lesson_addition_6_10, 'number_input', 4, 10,
    '{"question":"5 + 5 = ?","correctAnswer":10,"min":0,"max":15}'::jsonb,
    '{"value":10}'::jsonb,
    '["Dobbelt 5 er 10"]'::jsonb);

  -- ============================================================================
  -- LESSON 5: Subtraction 1-5
  -- ============================================================================
  
  INSERT INTO exercises (lesson_id, type, order_num, points, question_data, correct_answer, hints) VALUES
  (lesson_subtraction, 'number_input', 1, 10,
    '{"question":"3 - 1 = ?","correctAnswer":2,"min":0,"max":10}'::jsonb,
    '{"value":2}'::jsonb,
    '["Hvis du har 3 bolde og mister 1, hvor mange har du så?"]'::jsonb);

  INSERT INTO exercises (lesson_id, type, order_num, points, question_data, correct_answer, hints) VALUES
  (lesson_subtraction, 'multiple_choice', 2, 10,
    '{"question":"5 - 2 = ?","options":["2","3","4","5"],"correctIndex":1}'::jsonb,
    '{"index":1,"value":"3"}'::jsonb,
    '["5 - 2 = 3"]'::jsonb);

  INSERT INTO exercises (lesson_id, type, order_num, points, question_data, correct_answer, hints) VALUES
  (lesson_subtraction, 'number_input', 3, 10,
    '{"question":"4 - 1 = ?","correctAnswer":3,"min":0,"max":10}'::jsonb,
    '{"value":3}'::jsonb,
    '["Tæl baglæns fra 4: 3"]'::jsonb);

  -- ============================================================================
  -- LESSON 6: Shapes (Former)
  -- ============================================================================
  
  INSERT INTO exercises (lesson_id, type, order_num, points, question_data, correct_answer, hints) VALUES
  (lesson_shapes, 'multiple_choice', 1, 10,
    '{"question":"Hvilken form er dette? ⚪","options":["Cirkel","Firkant","Trekant","Stjerne"],"correctIndex":0}'::jsonb,
    '{"index":0,"value":"Cirkel"}'::jsonb,
    '["Det er rundt hele vejen rundt"]'::jsonb);

  INSERT INTO exercises (lesson_id, type, order_num, points, question_data, correct_answer, hints) VALUES
  (lesson_shapes, 'multiple_choice', 2, 10,
    '{"question":"Hvilken form har 4 lige sider? ⬛","options":["Cirkel","Firkant","Trekant","Oval"],"correctIndex":1}'::jsonb,
    '{"index":1,"value":"Firkant"}'::jsonb,
    '["Tæl siderne på firkanten"]'::jsonb);

  INSERT INTO exercises (lesson_id, type, order_num, points, question_data, correct_answer, hints) VALUES
  (lesson_shapes, 'multiple_choice', 3, 10,
    '{"question":"Hvor mange hjørner har en trekant? 🔺","options":["2","3","4","5"],"correctIndex":1}'::jsonb,
    '{"index":1,"value":"3"}'::jsonb,
    '["Tæl hjørnerne på trekanten"]'::jsonb);

END $$;

-- ============================================================================
-- Verify seed data
-- ============================================================================
SELECT 
  'Lessons created:' as info,
  COUNT(*) as count 
FROM lessons 
WHERE grade_level = 1;

SELECT 
  'Exercises created:' as info,
  COUNT(*) as count 
FROM exercises;

SELECT 
  l.title,
  COUNT(e.id) as exercise_count
FROM lessons l
LEFT JOIN exercises e ON l.id = e.lesson_id
WHERE l.grade_level = 1
GROUP BY l.id, l.title, l.order_num
ORDER BY l.order_num;

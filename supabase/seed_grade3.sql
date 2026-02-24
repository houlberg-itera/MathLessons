-- ============================================================================
-- MathLessons - Seed Data
-- Grade 3 Danish Mathematics Lessons
-- ============================================================================

-- Note: Run this AFTER seed.sql or separately
-- This adds Grade 3 content to existing Grade 1 data

-- ============================================================================
-- GRADE 3 LESSONS (Gangetabeller, Division, og Brøker)
-- ============================================================================

INSERT INTO lessons (grade_level, topic, title, description, difficulty, order_num, estimated_minutes) VALUES
  (3, 'multiplication', 'Gangetabel 2', 'Lær 2-tabellen', 'easy', 1, 10),
  (3, 'multiplication', 'Gangetabel 5 og 10', 'Lær 5- og 10-tabellen', 'easy', 2, 10),
  (3, 'division', 'Division Grundlæggende', 'Introduktion til division', 'medium', 3, 12),
  (3, 'numbers', 'Tal til 1000', 'Arbejd med hundreder', 'medium', 4, 12),
  (3, 'fractions', 'Brøker: Halve og Kvarte', 'Introduktion til simple brøker', 'medium', 5, 10),
  (3, 'time', 'Klokkeslæt', 'Aflæs uret', 'medium', 6, 10);

-- Get lesson IDs for exercise insertion
DO $$
DECLARE
  lesson_mult_2 INTEGER;
  lesson_mult_5_10 INTEGER;
  lesson_division INTEGER;
  lesson_numbers_1000 INTEGER;
  lesson_fractions INTEGER;
  lesson_time INTEGER;
BEGIN
  -- Get lesson IDs
  SELECT id INTO lesson_mult_2 FROM lessons WHERE grade_level = 3 AND order_num = 1;
  SELECT id INTO lesson_mult_5_10 FROM lessons WHERE grade_level = 3 AND order_num = 2;
  SELECT id INTO lesson_division FROM lessons WHERE grade_level = 3 AND order_num = 3;
  SELECT id INTO lesson_numbers_1000 FROM lessons WHERE grade_level = 3 AND order_num = 4;
  SELECT id INTO lesson_fractions FROM lessons WHERE grade_level = 3 AND order_num = 5;
  SELECT id INTO lesson_time FROM lessons WHERE grade_level = 3 AND order_num = 6;

  -- ============================================================================
  -- LESSON 1: Gangetabel 2 (2 Times Table)
  -- ============================================================================
  
  INSERT INTO exercises (lesson_id, type, order_num, points, question_data, correct_answer, hints) VALUES
  (lesson_mult_2, 'number_input', 1, 10,
    '{"question":"2 × 1 = ?","correctAnswer":2,"min":0,"max":20}'::jsonb,
    '{"value":2}'::jsonb,
    '["2 gange 1 er bare 2"]'::jsonb);

  INSERT INTO exercises (lesson_id, type, order_num, points, question_data, correct_answer, hints) VALUES
  (lesson_mult_2, 'number_input', 2, 10,
    '{"question":"2 × 2 = ?","correctAnswer":4,"min":0,"max":20}'::jsonb,
    '{"value":4}'::jsonb,
    '["2 + 2 = 4"]'::jsonb);

  INSERT INTO exercises (lesson_id, type, order_num, points, question_data, correct_answer, hints) VALUES
  (lesson_mult_2, 'multiple_choice', 3, 10,
    '{"question":"2 × 3 = ?","options":["4","5","6","7"],"correctIndex":2}'::jsonb,
    '{"index":2,"value":"6"}'::jsonb,
    '["2 + 2 + 2 = 6"]'::jsonb);

  INSERT INTO exercises (lesson_id, type, order_num, points, question_data, correct_answer, hints) VALUES
  (lesson_mult_2, 'number_input', 4, 10,
    '{"question":"2 × 4 = ?","correctAnswer":8,"min":0,"max":20}'::jsonb,
    '{"value":8}'::jsonb,
    '["4 par sokker = 8 sokker"]'::jsonb);

  INSERT INTO exercises (lesson_id, type, order_num, points, question_data, correct_answer, hints) VALUES
  (lesson_mult_2, 'number_input', 5, 10,
    '{"question":"2 × 5 = ?","correctAnswer":10,"min":0,"max":20}'::jsonb,
    '{"value":10}'::jsonb,
    '["5 par = 10"]'::jsonb);

  INSERT INTO exercises (lesson_id, type, order_num, points, question_data, correct_answer, hints) VALUES
  (lesson_mult_2, 'fill_blank', 6, 10,
    '{"question":"2 × 10 = ___","correctAnswers":["20"],"placeholder":"?"}'::jsonb,
    '{"value":"20"}'::jsonb,
    '["10 par = 20"]'::jsonb);

  -- ============================================================================
  -- LESSON 2: Gangetabel 5 og 10 (5 and 10 Times Tables)
  -- ============================================================================
  
  INSERT INTO exercises (lesson_id, type, order_num, points, question_data, correct_answer, hints) VALUES
  (lesson_mult_5_10, 'number_input', 1, 10,
    '{"question":"5 × 1 = ?","correctAnswer":5,"min":0,"max":50}'::jsonb,
    '{"value":5}'::jsonb,
    '["5 gange 1 er 5"]'::jsonb);

  INSERT INTO exercises (lesson_id, type, order_num, points, question_data, correct_answer, hints) VALUES
  (lesson_mult_5_10, 'number_input', 2, 10,
    '{"question":"5 × 2 = ?","correctAnswer":10,"min":0,"max":50}'::jsonb,
    '{"value":10}'::jsonb,
    '["5 + 5 = 10"]'::jsonb);

  INSERT INTO exercises (lesson_id, type, order_num, points, question_data, correct_answer, hints) VALUES
  (lesson_mult_5_10, 'multiple_choice', 3, 10,
    '{"question":"5 × 4 = ?","options":["15","20","25","30"],"correctIndex":1}'::jsonb,
    '{"index":1,"value":"20"}'::jsonb,
    '["Tæl i femmer: 5, 10, 15, 20"]'::jsonb);

  INSERT INTO exercises (lesson_id, type, order_num, points, question_data, correct_answer, hints) VALUES
  (lesson_mult_5_10, 'number_input', 4, 10,
    '{"question":"10 × 2 = ?","correctAnswer":20,"min":0,"max":100}'::jsonb,
    '{"value":20}'::jsonb,
    '["10 + 10 = 20"]'::jsonb);

  INSERT INTO exercises (lesson_id, type, order_num, points, question_data, correct_answer, hints) VALUES
  (lesson_mult_5_10, 'number_input', 5, 10,
    '{"question":"10 × 5 = ?","correctAnswer":50,"min":0,"max":100}'::jsonb,
    '{"value":50}'::jsonb,
    '["Tæl i tiere: 10, 20, 30, 40, 50"]'::jsonb);

  INSERT INTO exercises (lesson_id, type, order_num, points, question_data, correct_answer, hints) VALUES
  (lesson_mult_5_10, 'multiple_choice', 6, 10,
    '{"question":"10 × 10 = ?","options":["50","75","100","110"],"correctIndex":2}'::jsonb,
    '{"index":2,"value":"100"}'::jsonb,
    '["10 tiere er 100"]'::jsonb);

  -- ============================================================================
  -- LESSON 3: Division Grundlæggende (Basic Division)
  -- ============================================================================
  
  INSERT INTO exercises (lesson_id, type, order_num, points, question_data, correct_answer, hints) VALUES
  (lesson_division, 'number_input', 1, 10,
    '{"question":"6 ÷ 2 = ?","correctAnswer":3,"min":0,"max":20}'::jsonb,
    '{"value":3}'::jsonb,
    '["6 æbler deles mellem 2 børn. Hvor mange får hver?"]'::jsonb);

  INSERT INTO exercises (lesson_id, type, order_num, points, question_data, correct_answer, hints) VALUES
  (lesson_division, 'multiple_choice', 2, 10,
    '{"question":"8 ÷ 2 = ?","options":["2","3","4","5"],"correctIndex":2}'::jsonb,
    '{"index":2,"value":"4"}'::jsonb,
    '["8 delt i 2 grupper = 4 i hver"]'::jsonb);

  INSERT INTO exercises (lesson_id, type, order_num, points, question_data, correct_answer, hints) VALUES
  (lesson_division, 'number_input', 3, 10,
    '{"question":"10 ÷ 2 = ?","correctAnswer":5,"min":0,"max":20}'::jsonb,
    '{"value":5}'::jsonb,
    '["10 delt på 2 = 5"]'::jsonb);

  INSERT INTO exercises (lesson_id, type, order_num, points, question_data, correct_answer, hints) VALUES
  (lesson_division, 'number_input', 4, 10,
    '{"question":"15 ÷ 5 = ?","correctAnswer":3,"min":0,"max":20}'::jsonb,
    '{"value":3}'::jsonb,
    '["15 bolde i grupper af 5"]'::jsonb);

  INSERT INTO exercises (lesson_id, type, order_num, points, question_data, correct_answer, hints) VALUES
  (lesson_division, 'multiple_choice', 5, 10,
    '{"question":"20 ÷ 10 = ?","options":["1","2","3","4"],"correctIndex":1}'::jsonb,
    '{"index":1,"value":"2"}'::jsonb,
    '["20 delt på 10 = 2"]'::jsonb);

  -- ============================================================================
  -- LESSON 4: Tal til 1000 (Numbers to 1000)
  -- ============================================================================
  
  INSERT INTO exercises (lesson_id, type, order_num, points, question_data, correct_answer, hints) VALUES
  (lesson_numbers_1000, 'number_input', 1, 10,
    '{"question":"100 + 100 = ?","correctAnswer":200,"min":0,"max":1000}'::jsonb,
    '{"value":200}'::jsonb,
    '["1 hundrede + 1 hundrede = 2 hundreder"]'::jsonb);

  INSERT INTO exercises (lesson_id, type, order_num, points, question_data, correct_answer, hints) VALUES
  (lesson_numbers_1000, 'multiple_choice', 2, 10,
    '{"question":"Hvilket tal kommer efter 299?","options":["300","301","399","400"],"correctIndex":0}'::jsonb,
    '{"index":0,"value":"300"}'::jsonb,
    '["299 → 300"]'::jsonb);

  INSERT INTO exercises (lesson_id, type, order_num, points, question_data, correct_answer, hints) VALUES
  (lesson_numbers_1000, 'number_input', 3, 10,
    '{"question":"500 + 200 = ?","correctAnswer":700,"min":0,"max":1000}'::jsonb,
    '{"value":700}'::jsonb,
    '["5 hundreder + 2 hundreder = 7 hundreder"]'::jsonb);

  INSERT INTO exercises (lesson_id, type, order_num, points, question_data, correct_answer, hints) VALUES
  (lesson_numbers_1000, 'fill_blank', 4, 10,
    '{"question":"600, 700, 800, ___","correctAnswers":["900"],"placeholder":"?"}'::jsonb,
    '{"value":"900"}'::jsonb,
    '["Tæl i hundreder"]'::jsonb);

  INSERT INTO exercises (lesson_id, type, order_num, points, question_data, correct_answer, hints) VALUES
  (lesson_numbers_1000, 'multiple_choice', 5, 10,
    '{"question":"1000 - 500 = ?","options":["400","500","600","700"],"correctIndex":1}'::jsonb,
    '{"index":1,"value":"500"}'::jsonb,
    '["1000 - 500 = 500"]'::jsonb);

  -- ============================================================================
  -- LESSON 5: Brøker - Halve og Kvarte (Fractions - Halves and Quarters)
  -- ============================================================================
  
  INSERT INTO exercises (lesson_id, type, order_num, points, question_data, correct_answer, hints) VALUES
  (lesson_fractions, 'multiple_choice', 1, 10,
    '{"question":"Hvad er halvdelen af 10?","options":["3","4","5","6"],"correctIndex":2}'::jsonb,
    '{"index":2,"value":"5"}'::jsonb,
    '["Del 10 i 2 lige dele: 10 ÷ 2 = 5"]'::jsonb);

  INSERT INTO exercises (lesson_id, type, order_num, points, question_data, correct_answer, hints) VALUES
  (lesson_fractions, 'number_input', 2, 10,
    '{"question":"Halvdelen af 8 = ?","correctAnswer":4,"min":0,"max":20}'::jsonb,
    '{"value":4}'::jsonb,
    '["8 ÷ 2 = 4"]'::jsonb);

  INSERT INTO exercises (lesson_id, type, order_num, points, question_data, correct_answer, hints) VALUES
  (lesson_fractions, 'multiple_choice', 3, 10,
    '{"question":"Hvis du har en pizza delt i 4 stykker, hvor mange stykker er ¼?","options":["1","2","3","4"],"correctIndex":0}'::jsonb,
    '{"index":0,"value":"1"}'::jsonb,
    '["¼ betyder én fjerdedel = 1 stykke"]'::jsonb);

  INSERT INTO exercises (lesson_id, type, order_num, points, question_data, correct_answer, hints) VALUES
  (lesson_fractions, 'number_input', 4, 10,
    '{"question":"Halvdelen af 20 = ?","correctAnswer":10,"min":0,"max":30}'::jsonb,
    '{"value":10}'::jsonb,
    '["20 ÷ 2 = 10"]'::jsonb);

  INSERT INTO exercises (lesson_id, type, order_num, points, question_data, correct_answer, hints) VALUES
  (lesson_fractions, 'multiple_choice', 5, 10,
    '{"question":"Hvad er ½ af 100?","options":["25","40","50","75"],"correctIndex":2}'::jsonb,
    '{"index":2,"value":"50"}'::jsonb,
    '["100 ÷ 2 = 50"]'::jsonb);

  -- ============================================================================
  -- LESSON 6: Klokkeslæt (Telling Time)
  -- ============================================================================
  
  INSERT INTO exercises (lesson_id, type, order_num, points, question_data, correct_answer, hints) VALUES
  (lesson_time, 'multiple_choice', 1, 10,
    '{"question":"Hvad viser uret: 🕐 (kort viser på 3, lang viser på 12)?","options":["12:00","1:00","3:00","6:00"],"correctIndex":2}'::jsonb,
    '{"index":2,"value":"3:00"}'::jsonb,
    '["Den korte viser viser timen"]'::jsonb);

  INSERT INTO exercises (lesson_id, type, order_num, points, question_data, correct_answer, hints) VALUES
  (lesson_time, 'multiple_choice', 2, 10,
    '{"question":"Kl. 12:00 - hvad viser begge visere?","options":["På 12","På 3","På 6","På 9"],"correctIndex":0}'::jsonb,
    '{"index":0,"value":"På 12"}'::jsonb,
    '["Begge visere er på 12"]'::jsonb);

  INSERT INTO exercises (lesson_id, type, order_num, points, question_data, correct_answer, hints) VALUES
  (lesson_time, 'multiple_choice', 3, 10,
    '{"question":"Hvad betyder det, når den lange viser er på 6?","options":["15 minutter","30 minutter","45 minutter","60 minutter"],"correctIndex":1}'::jsonb,
    '{"index":1,"value":"30 minutter"}'::jsonb,
    '["Den lange viser på 6 = halv time = 30 minutter"]'::jsonb);

  INSERT INTO exercises (lesson_id, type, order_num, points, question_data, correct_answer, hints) VALUES
  (lesson_time, 'multiple_choice', 4, 10,
    '{"question":"🕖 Hvad er klokken, hvis den korte viser er på 7 og den lange på 12?","options":["6:00","7:00","12:00","7:30"],"correctIndex":1}'::jsonb,
    '{"index":1,"value":"7:00"}'::jsonb,
    '["Kort viser = time, lang på 12 = hel time"]'::jsonb);

  INSERT INTO exercises (lesson_id, type, order_num, points, question_data, correct_answer, hints) VALUES
  (lesson_time, 'multiple_choice', 5, 10,
    '{"question":"Hvad er klokken, når den korte viser er mellem 2 og 3, og den lange er på 6?","options":["2:00","2:30","3:00","3:30"],"correctIndex":1}'::jsonb,
    '{"index":1,"value":"2:30"}'::jsonb,
    '["Mellem 2 og 3 + lang viser på 6 = 2:30"]'::jsonb);

END $$;

-- ============================================================================
-- Verify Grade 3 seed data
-- ============================================================================
SELECT 
  'Grade 3 Lessons created:' as info,
  COUNT(*) as count 
FROM lessons 
WHERE grade_level = 3;

SELECT 
  'Grade 3 Exercises created:' as info,
  COUNT(*) as count 
FROM exercises 
WHERE lesson_id IN (SELECT id FROM lessons WHERE grade_level = 3);

SELECT 
  l.title,
  COUNT(e.id) as exercise_count
FROM lessons l
LEFT JOIN exercises e ON l.id = e.lesson_id
WHERE l.grade_level = 3
GROUP BY l.id, l.title, l.order_num
ORDER BY l.order_num;

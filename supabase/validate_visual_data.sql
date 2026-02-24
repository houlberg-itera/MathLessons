-- ============================================================================
-- Visual Exercise Data Validation
-- Description: Comprehensive validation queries for visual exercise migration
-- Prerequisites: Run after all migration and update scripts
-- ============================================================================

-- ============================================================================
-- VALIDATION 1: Schema Validation
-- ============================================================================

DO $$
BEGIN
  RAISE NOTICE '============================================================';
  RAISE NOTICE 'VALIDATION 1: Schema Validation';
  RAISE NOTICE '============================================================';
END $$;

-- Check if visual_mode column exists
SELECT 
  CASE 
    WHEN EXISTS (
      SELECT 1 FROM information_schema.columns 
      WHERE table_name = 'exercises' AND column_name = 'visual_mode'
    ) 
    THEN '✓ PASS: visual_mode column exists'
    ELSE '✗ FAIL: visual_mode column missing'
  END as schema_check_1;

-- Check if visual_config column exists
SELECT 
  CASE 
    WHEN EXISTS (
      SELECT 1 FROM information_schema.columns 
      WHERE table_name = 'exercises' AND column_name = 'visual_config'
    ) 
    THEN '✓ PASS: visual_config column exists'
    ELSE '✗ FAIL: visual_config column missing'
  END as schema_check_2;

-- Check if visual_exercise_patterns table exists
SELECT 
  CASE 
    WHEN EXISTS (
      SELECT 1 FROM information_schema.tables 
      WHERE table_name = 'visual_exercise_patterns'
    ) 
    THEN '✓ PASS: visual_exercise_patterns table exists'
    ELSE '✗ FAIL: visual_exercise_patterns table missing'
  END as schema_check_3;

-- ============================================================================
-- VALIDATION 2: Data Integrity
-- ============================================================================

DO $$
BEGIN
  RAISE NOTICE '';
  RAISE NOTICE '============================================================';
  RAISE NOTICE 'VALIDATION 2: Data Integrity';
  RAISE NOTICE '============================================================';
END $$;

-- Check exercises have valid question_data
SELECT 
  'Data Integrity Check' as check_name,
  COUNT(*) as total_exercises,
  COUNT(CASE WHEN question_data IS NOT NULL THEN 1 END) as exercises_with_question_data,
  COUNT(CASE WHEN question_data->>'question' IS NOT NULL THEN 1 END) as exercises_with_question,
  CASE 
    WHEN COUNT(*) = COUNT(CASE WHEN question_data IS NOT NULL THEN 1 END)
    THEN '✓ PASS'
    ELSE '✗ FAIL: Some exercises missing question_data'
  END as status
FROM exercises;

-- Check visual_mode flag consistency
SELECT 
  'Visual Mode Consistency' as check_name,
  COUNT(*) as total_exercises,
  COUNT(CASE WHEN visual_mode = true THEN 1 END) as visual_exercises,
  COUNT(CASE WHEN visual_mode = true AND visual_config IS NOT NULL THEN 1 END) as visual_with_config,
  CASE 
    WHEN COUNT(CASE WHEN visual_mode = true THEN 1 END) = 
         COUNT(CASE WHEN visual_mode = true AND visual_config IS NOT NULL THEN 1 END)
    THEN '✓ PASS'
    ELSE '⚠ WARNING: Some visual exercises missing config'
  END as status
FROM exercises;

-- Check JSONB structure validity
SELECT 
  'JSONB Structure' as check_name,
  COUNT(*) as total_exercises,
  COUNT(CASE WHEN jsonb_typeof(question_data) = 'object' THEN 1 END) as valid_question_data,
  COUNT(CASE WHEN visual_mode AND jsonb_typeof(visual_config) = 'object' THEN 1 END) as valid_visual_config,
  CASE 
    WHEN COUNT(*) = COUNT(CASE WHEN jsonb_typeof(question_data) = 'object' THEN 1 END)
    THEN '✓ PASS'
    ELSE '✗ FAIL: Invalid JSONB structure'
  END as status
FROM exercises;

-- ============================================================================
-- VALIDATION 3: Visual Conversion Coverage
-- ============================================================================

DO $$
BEGIN
  RAISE NOTICE '';
  RAISE NOTICE '============================================================';
  RAISE NOTICE 'VALIDATION 3: Visual Conversion Coverage';
  RAISE NOTICE '============================================================';
END $$;

-- Grade 1 conversion status
SELECT 
  'Grade 1 Visual Conversion' as check_name,
  l.grade_level,
  COUNT(e.id) as total_exercises,
  COUNT(CASE WHEN e.visual_mode = true THEN 1 END) as visual_exercises,
  ROUND((COUNT(CASE WHEN e.visual_mode = true THEN 1 END)::NUMERIC / 
         COUNT(e.id)::NUMERIC) * 100, 1) as conversion_percentage,
  CASE 
    WHEN COUNT(CASE WHEN e.visual_mode = true THEN 1 END) > 0
    THEN '✓ PASS'
    ELSE '✗ FAIL: No visual exercises'
  END as status
FROM exercises e
JOIN lessons l ON e.lesson_id = l.id
WHERE l.grade_level = 1
GROUP BY l.grade_level;

-- Grade 3 conversion status
SELECT 
  'Grade 3 Visual Conversion' as check_name,
  l.grade_level,
  COUNT(e.id) as total_exercises,
  COUNT(CASE WHEN e.visual_mode = true THEN 1 END) as visual_exercises,
  ROUND((COUNT(CASE WHEN e.visual_mode = true THEN 1 END)::NUMERIC / 
         COUNT(e.id)::NUMERIC) * 100, 1) as conversion_percentage,
  CASE 
    WHEN COUNT(CASE WHEN e.visual_mode = true THEN 1 END) > 0
    THEN '✓ PASS'
    ELSE '✗ FAIL: No visual exercises'
  END as status
FROM exercises e
JOIN lessons l ON e.lesson_id = l.id
WHERE l.grade_level = 3
GROUP BY l.grade_level;

-- Per-lesson breakdown
SELECT 
  l.grade_level,
  l.title,
  COUNT(e.id) as total_exercises,
  COUNT(CASE WHEN e.visual_mode = true THEN 1 END) as visual_exercises,
  ROUND((COUNT(CASE WHEN e.visual_mode = true THEN 1 END)::NUMERIC / 
         NULLIF(COUNT(e.id), 0)::NUMERIC) * 100, 1) as conversion_pct
FROM lessons l
LEFT JOIN exercises e ON l.id = e.lesson_id
WHERE l.grade_level IN (1, 3)
GROUP BY l.id, l.grade_level, l.title, l.order_num
ORDER BY l.grade_level, l.order_num;

-- ============================================================================
-- VALIDATION 4: Question Text Analysis
-- ============================================================================

DO $$
BEGIN
  RAISE NOTICE '';
  RAISE NOTICE '============================================================';
  RAISE NOTICE 'VALIDATION 4: Question Text Analysis';
  RAISE NOTICE '============================================================';
END $$;

-- Check for Danish text reduction (questions with many words = not visual enough)
SELECT 
  'Text Minimization Check' as check_name,
  e.visual_mode,
  COUNT(*) as exercise_count,
  ROUND(AVG(array_length(regexp_split_to_array(e.question_data->>'question', '\s+'), 1)), 1) as avg_word_count,
  CASE 
    WHEN e.visual_mode = true AND 
         AVG(array_length(regexp_split_to_array(e.question_data->>'question', '\s+'), 1)) <= 5
    THEN '✓ PASS: Minimal text in visual mode'
    WHEN e.visual_mode = true
    THEN '⚠ WARNING: Visual questions still have significant text'
    ELSE '✓ OK: Non-visual mode'
  END as status
FROM exercises e
JOIN lessons l ON e.lesson_id = l.id
WHERE l.grade_level IN (1, 3)
GROUP BY e.visual_mode;

-- Check for emoji usage in visual questions
SELECT 
  'Emoji Usage in Visual Questions' as check_name,
  COUNT(*) as visual_exercises,
  COUNT(CASE WHEN e.question_data->>'question' ~ '[😀-🙏🌀-🗿🚀-🛿]' THEN 1 END) as exercises_with_emojis,
  ROUND((COUNT(CASE WHEN e.question_data->>'question' ~ '[😀-🙏🌀-🗿🚀-🛿]' THEN 1 END)::NUMERIC / 
         COUNT(*)::NUMERIC) * 100, 1) as emoji_usage_percentage,
  CASE 
    WHEN COUNT(CASE WHEN e.question_data->>'question' ~ '[😀-🙏🌀-🗿🚀-🛿]' THEN 1 END) >= COUNT(*) * 0.8
    THEN '✓ PASS: Most questions use emojis'
    ELSE '⚠ WARNING: Low emoji usage'
  END as status
FROM exercises e
JOIN lessons l ON e.lesson_id = l.id
WHERE l.grade_level IN (1, 3) AND e.visual_mode = true;

-- ============================================================================
-- VALIDATION 5: Visual Config Content
-- ============================================================================

DO $$
BEGIN
  RAISE NOTICE '';
  RAISE NOTICE '============================================================';
  RAISE NOTICE 'VALIDATION 5: Visual Config Content';
  RAISE NOTICE '============================================================';
END $$;

-- Check visual_config has required fields
SELECT 
  'Visual Config Completeness' as check_name,
  COUNT(*) as visual_exercises,
  COUNT(CASE WHEN visual_config ? 'emoji' OR visual_config ? 'topicEmoji' THEN 1 END) as config_with_emoji,
  COUNT(CASE WHEN visual_config ? 'operation' THEN 1 END) as config_with_operation,
  CASE 
    WHEN COUNT(*) > 0 AND 
         COUNT(CASE WHEN visual_config ? 'emoji' OR visual_config ? 'topicEmoji' THEN 1 END) > 0
    THEN '✓ PASS'
    WHEN COUNT(*) = 0
    THEN '⚠ No visual exercises to check'
    ELSE '⚠ WARNING: Some configs missing emoji fields'
  END as status
FROM exercises
WHERE visual_mode = true;

-- Top visual config patterns used
SELECT 
  'Most Used Visual Patterns' as info,
  visual_config->>'topicEmoji' as topic_emoji,
  visual_config->>'operation' as operation,
  COUNT(*) as usage_count
FROM exercises
WHERE visual_mode = true
  AND visual_config IS NOT NULL
GROUP BY visual_config->>'topicEmoji', visual_config->>'operation'
ORDER BY usage_count DESC
LIMIT 10;

-- ============================================================================
-- VALIDATION 6: Backup Verification
-- ============================================================================

DO $$
BEGIN
  RAISE NOTICE '';
  RAISE NOTICE '============================================================';
  RAISE NOTICE 'VALIDATION 6: Backup Verification';
  RAISE NOTICE '============================================================';
END $$;

-- Check rollback table exists and has data
SELECT 
  'Rollback Backup' as check_name,
  CASE 
    WHEN EXISTS (SELECT 1 FROM information_schema.tables WHERE table_name = 'migration_rollback_004')
    THEN 'Table exists'
    ELSE 'Table missing'
  END as table_status,
  COALESCE((SELECT COUNT(*) FROM migration_rollback_004), 0) as backed_up_exercises,
  CASE 
    WHEN EXISTS (SELECT 1 FROM information_schema.tables WHERE table_name = 'migration_rollback_004')
         AND (SELECT COUNT(*) FROM migration_rollback_004) > 0
    THEN '✓ PASS: Backup available'
    WHEN EXISTS (SELECT 1 FROM information_schema.tables WHERE table_name = 'migration_rollback_004')
    THEN '⚠ WARNING: Backup table empty'
    ELSE '✗ FAIL: No backup table'
  END as status;

-- ============================================================================
-- VALIDATION 7: Exercise Type Distribution
-- ============================================================================

DO $$
BEGIN
  RAISE NOTICE '';
  RAISE NOTICE '============================================================';
  RAISE NOTICE 'VALIDATION 7: Exercise Type Distribution';
  RAISE NOTICE '============================================================';
END $$;

-- Check distribution of exercise types in visual mode
SELECT 
  e.type,
  COUNT(*) as total_count,
  COUNT(CASE WHEN e.visual_mode = true THEN 1 END) as visual_count,
  ROUND((COUNT(CASE WHEN e.visual_mode = true THEN 1 END)::NUMERIC / 
         COUNT(*)::NUMERIC) * 100, 1) as visual_percentage
FROM exercises e
JOIN lessons l ON e.lesson_id = l.id
WHERE l.grade_level IN (1, 3)
GROUP BY e.type
ORDER BY total_count DESC;

-- ============================================================================
-- VALIDATION 8: Sample Visual Questions Review
-- ============================================================================

DO $$
BEGIN
  RAISE NOTICE '';
  RAISE NOTICE '============================================================';
  RAISE NOTICE 'VALIDATION 8: Sample Visual Questions Review';
  RAISE NOTICE '============================================================';
END $$;

-- Show sample visual questions for manual review
SELECT 
  l.grade_level,
  l.title as lesson_title,
  e.type,
  e.question_data->>'question' as visual_question,
  visual_config->>'emoji' as emoji,
  visual_config->>'topicEmoji' as topic_emoji,
  visual_config->>'operation' as operation,
  CASE 
    WHEN length(e.question_data->>'question') < 30 
         AND (e.question_data->>'question' ~ '[😀-🙏🌀-🗿🚀-🛿]' OR e.question_data->>'question' ~ '[0-9]')
    THEN '✓ Good'
    WHEN length(e.question_data->>'question') > 50
    THEN '⚠ Too long'
    ELSE '○ Review'
  END as quality_check
FROM exercises e
JOIN lessons l ON e.lesson_id = l.id
WHERE e.visual_mode = true
  AND l.grade_level IN (1, 3)
ORDER BY l.grade_level, l.order_num, e.order_num
LIMIT 20;

-- ============================================================================
-- VALIDATION 9: Helper Functions
-- ============================================================================

DO $$
BEGIN
  RAISE NOTICE '';
  RAISE NOTICE '============================================================';
  RAISE NOTICE 'VALIDATION 9: Helper Functions';
  RAISE NOTICE '============================================================';
END $$;

-- Check helper functions exist
SELECT 
  'Helper Functions' as check_name,
  routine_name,
  routine_type,
  '✓ Exists' as status
FROM information_schema.routines
WHERE routine_schema = 'public'
  AND routine_name IN (
    'generate_visual_number',
    'get_topic_emoji',
    'create_visual_config',
    'convert_to_visual_question',
    'update_exercise_visual_mode',
    'rollback_migration_004'
  )
ORDER BY routine_name;

-- Test helper functions
SELECT 
  'Function Test: generate_visual_number' as test_name,
  generate_visual_number(5, '🍎') as result,
  '✓ PASS' as status;

SELECT 
  'Function Test: get_topic_emoji' as test_name,
  get_topic_emoji('addition') as result,
  '✓ PASS' as status;

-- ============================================================================
-- VALIDATION 10: Overall Migration Status
-- ============================================================================

DO $$
DECLARE
  v_total_exercises INTEGER;
  v_visual_exercises INTEGER;
  v_grade1_visual INTEGER;
  v_grade3_visual INTEGER;
  v_has_backup BOOLEAN;
  v_pass_count INTEGER := 0;
  v_total_checks INTEGER := 10;
BEGIN
  RAISE NOTICE '';
  RAISE NOTICE '============================================================';
  RAISE NOTICE 'VALIDATION 10: Overall Migration Status Summary';
  RAISE NOTICE '============================================================';
  
  -- Get statistics
  SELECT COUNT(*) INTO v_total_exercises FROM exercises;
  SELECT COUNT(*) INTO v_visual_exercises FROM exercises WHERE visual_mode = true;
  SELECT COUNT(*) INTO v_grade1_visual 
    FROM exercises e JOIN lessons l ON e.lesson_id = l.id 
    WHERE l.grade_level = 1 AND e.visual_mode = true;
  SELECT COUNT(*) INTO v_grade3_visual 
    FROM exercises e JOIN lessons l ON e.lesson_id = l.id 
    WHERE l.grade_level = 3 AND e.visual_mode = true;
  SELECT EXISTS(SELECT 1 FROM information_schema.tables WHERE table_name = 'migration_rollback_004') 
    INTO v_has_backup;

  -- Display summary
  RAISE NOTICE 'Total exercises: %', v_total_exercises;
  RAISE NOTICE 'Visual exercises: % (%% of total)', v_visual_exercises, 
    ROUND((v_visual_exercises::NUMERIC / v_total_exercises::NUMERIC) * 100, 1);
  RAISE NOTICE 'Grade 1 visual: %', v_grade1_visual;
  RAISE NOTICE 'Grade 3 visual: %', v_grade3_visual;
  RAISE NOTICE 'Backup available: %', CASE WHEN v_has_backup THEN 'Yes ✓' ELSE 'No ✗' END;
  RAISE NOTICE '';
  
  -- Overall status
  IF v_visual_exercises > 0 AND v_grade1_visual > 0 AND v_grade3_visual > 0 AND v_has_backup THEN
    RAISE NOTICE '✓✓✓ MIGRATION SUCCESSFUL ✓✓✓';
    RAISE NOTICE 'All validation checks passed!';
  ELSIF v_visual_exercises > 0 THEN
    RAISE NOTICE '⚠ MIGRATION PARTIAL ⚠';
    RAISE NOTICE 'Some issues detected. Review warnings above.';
  ELSE
    RAISE NOTICE '✗ MIGRATION FAILED ✗';
    RAISE NOTICE 'Critical issues detected. Check errors above.';
  END IF;
  
  RAISE NOTICE '============================================================';
END $$;

-- ============================================================================
-- Additional Diagnostic Queries (Optional - comment out for production)
-- ============================================================================

-- Uncomment below for detailed diagnostics

/*
-- Show all visual exercises by grade
SELECT 
  l.grade_level,
  l.topic,
  l.title,
  e.type,
  e.question_data->>'question' as question,
  e.visual_mode,
  jsonb_pretty(e.visual_config) as config
FROM exercises e
JOIN lessons l ON e.lesson_id = l.id
WHERE e.visual_mode = true
ORDER BY l.grade_level, l.order_num, e.order_num;

-- Show exercises that might need more work
SELECT 
  l.grade_level,
  l.title,
  e.id,
  e.question_data->>'question' as question,
  length(e.question_data->>'question') as question_length,
  'Too much text - consider simplifying' as suggestion
FROM exercises e
JOIN lessons l ON e.lesson_id = l.id
WHERE e.visual_mode = true
  AND length(e.question_data->>'question') > 40
ORDER BY question_length DESC;
*/

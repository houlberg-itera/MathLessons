-- ============================================================================
-- Fix Emoji Encoding Issues
-- Run this if you see garbled emojis like "ðŸ'¯ âž•" instead of "💯 ➕"
-- ============================================================================

-- Check current database encoding
SHOW SERVER_ENCODING;
SHOW CLIENT_ENCODING;

-- Set client encoding to UTF8 for this session
SET CLIENT_ENCODING TO 'UTF8';

-- Check for exercises with garbled emoji (contains special chars)
SELECT 
  id,
  lesson_id,
  order_num,
  question_data->>'question' as question_text,
  length(question_data->>'question') as text_length,
  octet_length(question_data->>'question') as byte_length
FROM exercises
WHERE question_data->>'question' LIKE '%ðŸ%'
   OR question_data->>'question' LIKE '%â%'
LIMIT 10;

-- If you see garbled data above, the problem is in the database
-- Solution: Re-run the visual migrations with proper UTF-8 encoding

-- To fix manually, you can update individual records:
-- UPDATE exercises 
-- SET question_data = jsonb_set(
--   question_data, 
--   '{question}', 
--   '"💯 ➕ 💯 = ?"'::jsonb
-- )
-- WHERE id = [exercise_id];


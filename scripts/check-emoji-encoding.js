/**
 * Quick Emoji Check
 * Shows if emojis are properly encoded in the database
 */

const { createClient } = require('@supabase/supabase-js');
require('dotenv').config({ path: '.env.local' });

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
);

async function checkEmojis() {
  console.log('🔍 Checking emoji encoding in database...\n');
  
  // Fetch a few exercises
  const { data: exercises, error } = await supabase
    .from('exercises')
    .select('id, lesson_id, question_data')
    .limit(10);
    
  if (error) {
    console.error('❌ Error:', error.message);
    return;
  }
  
  console.log('Sample exercises:\n');
  
  exercises.forEach(ex => {
    const question = ex.question_data?.question || 'No question';
    const hasGarbled = question.includes('ðŸ') || question.includes('â');
    const hasEmoji = /[\u{1F300}-\u{1F9FF}]/u.test(question);
    
    console.log(`Exercise ${ex.id}:`);
    console.log(`  Question: ${question}`);
    console.log(`  Status: ${hasGarbled ? '❌ GARBLED' : hasEmoji ? '✅ Has emoji' : '⚪ No emoji'}`);
    console.log('');
  });
  
  const garbledCount = exercises.filter(ex => {
    const q = ex.question_data?.question || '';
    return q.includes('ðŸ') || q.includes('â');
  }).length;
  
  if (garbledCount > 0) {
    console.log(`\n⚠️  Found ${garbledCount} exercises with garbled encoding!`);
    console.log('\nSOLUTION:');
    console.log('Run the migrations using the Node.js script (preserves UTF-8):');
    console.log('  node scripts/execute-migrations.js');
    console.log('\nDO NOT copy/paste SQL into Supabase Dashboard - it breaks UTF-8!');
  } else {
    console.log('\n✅ All exercises have proper encoding!');
  }
}

checkEmojis().catch(console.error);

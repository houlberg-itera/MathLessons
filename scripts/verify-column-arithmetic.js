const { createClient } = require('@supabase/supabase-js');
require('dotenv').config({ path: '.env.local' });

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY
);

async function checkColumnArithmetic() {
  const { data, error } = await supabase
    .from('exercises')
    .select('id, lesson_id, type, question_data')
    .eq('type', 'visual')
    .order('id', { ascending: false })
    .limit(50);
  
  if (error) {
    console.error('Error:', error);
    return;
  }
  
  console.log('Recent column arithmetic exercises:\n');
  let count = 0;
  
  data.forEach(ex => {
    const qd = ex.question_data;
    if (qd.interactionType === 'column_arithmetic') {
      count++;
      console.log(`  [ID: ${ex.id}] Lesson ${ex.lesson_id}: ${qd.metadata.number1} ${qd.metadata.operation} ${qd.metadata.number2} = ${ex.question_data.question}`);
    }
  });
  
  console.log(`\nTotal column arithmetic exercises found: ${count}`);
}

checkColumnArithmetic();

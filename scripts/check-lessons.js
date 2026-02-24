const { createClient } = require('@supabase/supabase-js');
require('dotenv').config({ path: '.env.local' });

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
);

async function checkLessons() {
  const { data } = await supabase
    .from('lessons')
    .select('*')
    .order('grade_level')
    .order('order_num');
  
  console.log('All Lessons:\n');
  data.forEach(l => {
    console.log(`Grade ${l.grade_level} | Topic: "${l.topic}" | Title: ${l.title}`);
  });
}

checkLessons();

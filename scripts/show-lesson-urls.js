/**
 * Quick helper to show lesson URLs
 */
const { createClient } = require('@supabase/supabase-js');
require('dotenv').config({ path: '.env.local' });

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
);

async function showLessonUrls() {
  const { data: lessons } = await supabase
    .from('lessons')
    .select('id, title, grade_level')
    .eq('is_active', true)
    .order('grade_level')
    .order('order_num');

  console.log('\n📚 Available Lesson URLs (use port 3001):\n');
  
  let currentGrade = null;
  lessons.forEach(lesson => {
    if (currentGrade !== lesson.grade_level) {
      currentGrade = lesson.grade_level;
      console.log(`\n🎓 Grade ${currentGrade}:`);
    }
    console.log(`   http://localhost:3001/lesson/${lesson.id} - ${lesson.title}`);
  });

  console.log('\n\n⚠️  IMPORTANT: You must login first!');
  console.log('   1. Go to: http://localhost:3001/auth/login');
  console.log('   2. Create/login as parent');
  console.log('   3. Select or create a child profile');
  console.log('   4. Then visit any lesson URL above\n');
}

showLessonUrls();

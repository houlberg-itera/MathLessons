const { createClient } = require('@supabase/supabase-js');
require('dotenv').config({ path: '.env.local' });

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY
);

// Create column arithmetic exercises for grades 3-5
function createColumnAdditionExercise(lesson_id, order_num, num1, num2, wrongOptions, points) {
  const correctAnswer = num1 + num2;
  const allOptions = [correctAnswer, ...wrongOptions].sort(() => Math.random() - 0.5);
  
  return {
    lesson_id,
    type: 'visual',
    order_num,
    points,
    question_data: {
      question: `${num1} + ${num2} = ?`,
      interactionType: 'column_arithmetic',
      metadata: {
        number1: num1,
        number2: num2,
        operation: '+',
        options: allOptions
      }
    },
    correct_answer: { value: correctAnswer },
    hints: [`Læg sammen ét ciffer ad gangen, start med enerne`, `Husk at overføre til næste ciffer hvis summen er over 9`]
  };
}

function createColumnSubtractionExercise(lesson_id, order_num, num1, num2, wrongOptions, points) {
  const correctAnswer = num1 - num2;
  const allOptions = [correctAnswer, ...wrongOptions].sort(() => Math.random() - 0.5);
  
  return {
    lesson_id,
    type: 'visual',
    order_num,
    points,
    question_data: {
      question: `${num1} - ${num2} = ?`,
      interactionType: 'column_arithmetic',
      metadata: {
        number1: num1,
        number2: num2,
        operation: '-',
        options: allOptions
      }
    },
    correct_answer: { value: correctAnswer },
    hints: [`Træk én ciffer ad gangen fra, start med enerne`, `Husk at låne fra næste ciffer hvis nødvendigt`]
  };
}

async function seedColumnArithmetic() {
  console.log('🔢 Adding column arithmetic exercises to existing lessons...\n');
  
  // Grade 3: Addition to 1000, Subtraction to 1000
  const { data: grade3Lessons } = await supabase
    .from('lessons')
    .select('id, title')
    .eq('grade_level', 3)
    .order('id');
  
  if (grade3Lessons && grade3Lessons.length > 0) {
    console.log('📚 Grade 3 - Adding column arithmetic exercises');
    
    // Find addition and subtraction lessons
    const additionLesson = grade3Lessons.find(l => l.title.includes('Addition til 100') || l.title.includes('Addition'));
    const subtractionLesson = grade3Lessons.find(l => l.title.includes('Subtraktion til 100') || l.title.includes('Subtraktion'));
    
    const exercises = [];
    
    if (additionLesson) {
      console.log(`  ➕ Adding to lesson: ${additionLesson.title} (ID: ${additionLesson.id})`);
      exercises.push(
        createColumnAdditionExercise(additionLesson.id, 101, 45, 28, [71, 63, 73], 15),
        createColumnAdditionExercise(additionLesson.id, 102, 67, 59, [124, 126, 136], 15),
        createColumnAdditionExercise(additionLesson.id, 103, 234, 156, [380, 400, 390], 20),
        createColumnAdditionExercise(additionLesson.id, 104, 478, 365, [833, 843, 853], 20),
        createColumnAdditionExercise(additionLesson.id, 105, 527, 298, [815, 825, 835], 25)
      );
    }
    
    if (subtractionLesson) {
      console.log(`  ➖ Adding to lesson: ${subtractionLesson.title} (ID: ${subtractionLesson.id})`);
      exercises.push(
        createColumnSubtractionExercise(subtractionLesson.id, 101, 73, 28, [41, 55, 45], 15),
        createColumnSubtractionExercise(subtractionLesson.id, 102, 92, 47, [45, 55, 35], 15),
        createColumnSubtractionExercise(subtractionLesson.id, 103, 456, 189, [257, 277, 267], 20),
        createColumnSubtractionExercise(subtractionLesson.id, 104, 634, 278, [346, 356, 366], 20),
        createColumnSubtractionExercise(subtractionLesson.id, 105, 801, 456, [335, 345, 355], 25)
      );
    }
    
    if (exercises.length > 0) {
      const { error } = await supabase.from('exercises').insert(exercises);
      if (error) {
        console.error('  ❌ Error:', error.message);
      } else {
        console.log(`  ✅ Added ${exercises.length} column arithmetic exercises to Grade 3`);
      }
    }
  }
  
  // Grade 4: Larger numbers
  const { data: grade4Lessons } = await supabase
    .from('lessons')
    .select('id, title')
    .eq('grade_level', 4)
    .order('id');
  
  if (grade4Lessons && grade4Lessons.length > 0) {
    console.log('\n📚 Grade 4 - Adding column arithmetic exercises');
    
    const additionLesson = grade4Lessons.find(l => l.title.includes('Tal til 10.000'));
    const exercises = [];
    
    if (additionLesson) {
      console.log(`  ➕ Adding to lesson: ${additionLesson.title} (ID: ${additionLesson.id})`);
      exercises.push(
        createColumnAdditionExercise(additionLesson.id, 101, 1456, 2378, [3824, 3834, 3844], 20),
        createColumnAdditionExercise(additionLesson.id, 102, 3729, 4685, [8404, 8414, 8424], 20),
        createColumnSubtractionExercise(additionLesson.id, 103, 5432, 2789, [2633, 2643, 2653], 20),
        createColumnSubtractionExercise(additionLesson.id, 104, 8001, 3456, [4535, 4545, 4555], 25),
        createColumnAdditionExercise(additionLesson.id, 105, 6789, 2456, [9235, 9245, 9255], 25)
      );
      
      const { error } = await supabase.from('exercises').insert(exercises);
      if (error) {
        console.error('  ❌ Error:', error.message);
      } else {
        console.log(`  ✅ Added ${exercises.length} column arithmetic exercises to Grade 4`);
      }
    }
  }
  
  // Grade 5: Even larger numbers
  const { data: grade5Lessons } = await supabase
    .from('lessons')
    .select('id, title')
    .eq('grade_level', 5)
    .order('id');
  
  if (grade5Lessons && grade5Lessons.length > 0) {
    console.log('\n📚 Grade 5 - Adding column arithmetic exercises');
    
    const multiplicationLesson = grade5Lessons.find(l => l.title.includes('Store Gangetabeller'));
    const exercises = [];
    
    if (multiplicationLesson) {
      console.log(`  ➕ Adding to lesson: ${multiplicationLesson.title} (ID: ${multiplicationLesson.id})`);
      exercises.push(
        createColumnAdditionExercise(multiplicationLesson.id, 101, 12456, 23789, [36235, 36245, 36255], 20),
        createColumnAdditionExercise(multiplicationLesson.id, 102, 45678, 67890, [113558, 113568, 113578], 25),
        createColumnSubtractionExercise(multiplicationLesson.id, 103, 98765, 43210, [55545, 55555, 55565], 25),
        createColumnSubtractionExercise(multiplicationLesson.id, 104, 100000, 67834, [32156, 32166, 32176], 30),
        createColumnAdditionExercise(multiplicationLesson.id, 105, 78901, 54321, [133212, 133222, 133232], 30)
      );
      
      const { error } = await supabase.from('exercises').insert(exercises);
      if (error) {
        console.error('  ❌ Error:', error.message);
      } else {
        console.log(`  ✅ Added ${exercises.length} column arithmetic exercises to Grade 5`);
      }
    }
  }
  
  console.log('\n✨ Column arithmetic seeding complete!');
}

seedColumnArithmetic();

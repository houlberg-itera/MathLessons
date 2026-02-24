const { createClient } = require('@supabase/supabase-js');
require('dotenv').config({ path: '.env.local' });

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY
);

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

async function addGrade3Exercises() {
  console.log('🔢 Adding column arithmetic to Grade 3...\n');
  
  // Find the "Tal til 1000" lesson for Grade 3
  const { data: lesson } = await supabase
    .from('lessons')
    .select('id, title')
    .eq('grade_level', 3)
    .eq('title', 'Tal til 1000')
    .single();
  
  if (!lesson) {
    console.log('❌ Could not find "Tal til 1000" lesson for Grade 3');
    return;
  }
  
  console.log(`📚 Adding to lesson: ${lesson.title} (ID: ${lesson.id})\n`);
  
  const exercises = [
    // Start with 2-digit addition without carrying
    createColumnAdditionExercise(lesson.id, 201, 23, 45, [67, 68, 78], 10),
    createColumnAdditionExercise(lesson.id, 202, 34, 52, [85, 86, 96], 10),
    
    // 2-digit addition with carrying
    createColumnAdditionExercise(lesson.id, 203, 47, 28, [71, 75, 85], 15),
    createColumnAdditionExercise(lesson.id, 204, 59, 67, [126, 124, 136], 15),
    
    // 2-digit subtraction without borrowing
    createColumnSubtractionExercise(lesson.id, 205, 68, 25, [42, 43, 53], 10),
    createColumnSubtractionExercise(lesson.id, 206, 97, 32, [64, 65, 75], 10),
    
    // 2-digit subtraction with borrowing
    createColumnSubtractionExercise(lesson.id, 207, 73, 28, [41, 45, 55], 15),
    createColumnSubtractionExercise(lesson.id, 208, 91, 47, [44, 54, 46], 15),
    
    // 3-digit addition
    createColumnAdditionExercise(lesson.id, 209, 234, 156, [380, 390, 400], 20),
    createColumnAdditionExercise(lesson.id, 210, 478, 365, [833, 843, 853], 20),
    
    // 3-digit subtraction
    createColumnSubtractionExercise(lesson.id, 211, 567, 234, [323, 333, 343], 20),
    createColumnSubtractionExercise(lesson.id, 212, 801, 456, [335, 345, 355], 25),
  ];
  
  const { error } = await supabase.from('exercises').insert(exercises);
  
  if (error) {
    console.error('❌ Error:', error.message);
  } else {
    console.log(`✅ Added ${exercises.length} column arithmetic exercises to Grade 3`);
  }
}

addGrade3Exercises();

const { createClient } = require('@supabase/supabase-js');
require('dotenv').config({ path: '.env.local' });

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY
);

// Fisher-Yates shuffle algorithm for proper randomization
function shuffle(array) {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

// Generate wrong options that are plausibly wrong
function generateWrongOptions(correctAnswer, count = 3) {
  const wrongOptions = new Set();
  const digits = correctAnswer.toString().length;
  const magnitude = Math.pow(10, Math.max(0, digits - 2));
  
  while (wrongOptions.size < count) {
    const variation = Math.floor(Math.random() * 5) + 1;
    let wrong;
    
    switch (Math.floor(Math.random() * 4)) {
      case 0: // Off by carrying error (±10, ±20, ±100)
        wrong = correctAnswer + (Math.random() > 0.5 ? 1 : -1) * magnitude * 10;
        break;
      case 1: // Off by one position error
        wrong = correctAnswer + (Math.random() > 0.5 ? 1 : -1) * magnitude * variation;
        break;
      case 2: // Digit swap error
        wrong = correctAnswer + (Math.random() > 0.5 ? variation : -variation);
        break;
      case 3: // Forgot to carry/borrow
        wrong = correctAnswer + (Math.random() > 0.5 ? magnitude : -magnitude);
        break;
    }
    
    // Make sure it's positive and different from correct answer
    if (wrong > 0 && wrong !== correctAnswer) {
      wrongOptions.add(wrong);
    }
  }
  
  return Array.from(wrongOptions);
}

function createColumnAdditionExercise(lesson_id, order_num, num1, num2, points) {
  const correctAnswer = num1 + num2;
  const wrongOptions = generateWrongOptions(correctAnswer, 3);
  const allOptions = shuffle([correctAnswer, ...wrongOptions]);
  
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

function createColumnSubtractionExercise(lesson_id, order_num, num1, num2, points) {
  const correctAnswer = num1 - num2;
  const wrongOptions = generateWrongOptions(correctAnswer, 3);
  const allOptions = shuffle([correctAnswer, ...wrongOptions]);
  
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

async function updateExercises() {
  console.log('🔢 Updating column arithmetic exercises with bigger numbers...\n');
  
  // Delete all existing column arithmetic exercises
  const { error: deleteError } = await supabase
    .from('exercises')
    .delete()
    .eq('type', 'visual')
    .contains('question_data', { interactionType: 'column_arithmetic' });
  
  if (deleteError) {
    console.error('❌ Error deleting old exercises:', deleteError);
    return;
  }
  console.log('✅ Deleted old column arithmetic exercises\n');
  
  // Grade 3: Tal til 1000 (Lesson 22) - 3-digit numbers
  console.log('📚 Grade 3 - Adding 3-digit exercises');
  const grade3Exercises = [
    // 3-digit addition without carrying
    createColumnAdditionExercise(22, 201, 234, 142, 15),
    createColumnAdditionExercise(22, 202, 315, 263, 15),
    
    // 3-digit addition with carrying
    createColumnAdditionExercise(22, 203, 456, 287, 20),
    createColumnAdditionExercise(22, 204, 578, 369, 20),
    createColumnAdditionExercise(22, 205, 689, 495, 25),
    
    // 3-digit subtraction without borrowing
    createColumnSubtractionExercise(22, 206, 578, 235, 15),
    createColumnSubtractionExercise(22, 207, 897, 462, 15),
    
    // 3-digit subtraction with borrowing
    createColumnSubtractionExercise(22, 208, 625, 378, 20),
    createColumnSubtractionExercise(22, 209, 834, 567, 20),
    createColumnSubtractionExercise(22, 210, 1000, 456, 25),
  ];
  
  const { error: err3 } = await supabase.from('exercises').insert(grade3Exercises);
  if (err3) {
    console.error('  ❌ Error:', err3.message);
  } else {
    console.log(`  ✅ Added ${grade3Exercises.length} exercises\n`);
  }
  
  // Grade 4: Tal til 10.000 (Lesson 34) - 4-5 digit numbers
  console.log('📚 Grade 4 - Adding 4-5 digit exercises');
  const grade4Exercises = [
    // 4-digit addition
    createColumnAdditionExercise(34, 101, 2456, 3678, 20),
    createColumnAdditionExercise(34, 102, 5789, 6234, 20),
    createColumnAdditionExercise(34, 103, 7894, 5678, 25),
    
    // 4-digit subtraction
    createColumnSubtractionExercise(34, 104, 8567, 3489, 20),
    createColumnSubtractionExercise(34, 105, 10000, 4567, 25),
  ];
  
  const { error: err4 } = await supabase.from('exercises').insert(grade4Exercises);
  if (err4) {
    console.error('  ❌ Error:', err4.message);
  } else {
    console.log(`  ✅ Added ${grade4Exercises.length} exercises\n`);
  }
  
  // Grade 5: Store Gangetabeller (Lesson 26) - 5-6 digit numbers
  console.log('📚 Grade 5 - Adding 5-6 digit exercises');
  const grade5Exercises = [
    // 5-digit addition
    createColumnAdditionExercise(26, 101, 34567, 28934, 25),
    createColumnAdditionExercise(26, 102, 67890, 45678, 25),
    createColumnAdditionExercise(26, 103, 89456, 76543, 30),
    
    // 5-digit subtraction
    createColumnSubtractionExercise(26, 104, 98765, 43210, 25),
    createColumnSubtractionExercise(26, 105, 100000, 67834, 30),
  ];
  
  const { error: err5 } = await supabase.from('exercises').insert(grade5Exercises);
  if (err5) {
    console.error('  ❌ Error:', err5.message);
  } else {
    console.log(`  ✅ Added ${grade5Exercises.length} exercises\n`);
  }
  
  console.log('✨ Update complete! Options are now properly randomized.');
}

updateExercises();

/**
 * Expand Grade 2 Lessons with Visual Exercises
 * Math for 8-9 year olds in Danish
 */

const { createClient } = require('@supabase/supabase-js');
require('dotenv').config({ path: '.env.local' });

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY
);

async function expandGrade2() {
  console.log('🌱 Expanding Grade 2 lessons...\n');

  try {
    // Create additional Grade 2 lessons
    const lessons = [
      {
        grade_level: 2,
        topic: 'addition',
        title: 'Addition til 100',
        description: 'Læg tal sammen til 100',
        difficulty: 'easy',
        order_num: 2,
        estimated_minutes: 12,
        is_active: true
      },
      {
        grade_level: 2,
        topic: 'subtraction',
        title: 'Subtraktion til 100',
        description: 'Træk tal fra til 100',
        difficulty: 'easy',
        order_num: 3,
        estimated_minutes: 12,
        is_active: true
      },
      {
        grade_level: 2,
        topic: 'multiplication',
        title: 'Introduktion til Multiplikation',
        description: 'Lær 2- og 5-tabellen',
        difficulty: 'medium',
        order_num: 4,
        estimated_minutes: 15,
        is_active: true
      },
      {
        grade_level: 2,
        topic: 'numbers',
        title: 'Tal til 100',
        description: 'Arbejd med tal op til 100',
        difficulty: 'easy',
        order_num: 5,
        estimated_minutes: 12,
        is_active: true
      }
    ];

    console.log('📚 Creating additional Grade 2 lessons...');
    const { data: createdLessons, error: lessonError } = await supabase
      .from('lessons')
      .insert(lessons)
      .select();

    if (lessonError) throw lessonError;
    console.log(`✅ Created ${createdLessons.length} lessons\n`);

    // Create visual exercises for each lesson
    for (const lesson of createdLessons) {
      console.log(`  📝 ${lesson.title}`);
      const exercises = generateExercises(lesson);
      
      const { error: exError } = await supabase
        .from('exercises')
        .insert(exercises);

      if (exError) {
        console.log(`     ❌ Error: ${exError.message}`);
      } else {
        console.log(`     ✅ Added ${exercises.length} visual exercises`);
      }
    }

    console.log('\n✅ Grade 2 expansion complete!');

  } catch (error) {
    console.error('❌ Error:', error);
    process.exit(1);
  }
}

function generateExercises(lesson) {
  const exercises = [];
  const { topic, id: lesson_id } = lesson;

  if (topic === 'addition') {
    exercises.push(
      createVisualMathExercise(lesson_id, 1, 23, 45, '+', [67, 68, 69], 15),
      createVisualMathExercise(lesson_id, 2, 34, 28, '+', [61, 62, 63], 15),
      createEmojiMathExercise(lesson_id, 3, '🌟', 15, 12, '+', [26, 27, 28], 20),
      createNumberLineExercise(lesson_id, 4, 30, '+', 25, 55, [53, 54, 55, 56], 20),
      createVisualMathExercise(lesson_id, 5, 47, 38, '+', [84, 85, 86], 25)
    );
  }

  if (topic === 'subtraction') {
    exercises.push(
      createVisualMathExercise(lesson_id, 1, 50, 23, '−', [26, 27, 28], 15),
      createVisualMathExercise(lesson_id, 2, 67, 34, '−', [32, 33, 34], 15),
      createNumberLineExercise(lesson_id, 3, 45, '−', 18, 27, [26, 27, 28, 29], 20),
      createEmojiMathExercise(lesson_id, 4, '🎈', 38, 15, '−', [22, 23, 24], 20),
      createVisualMathExercise(lesson_id, 5, 82, 47, '−', [34, 35, 36], 25)
    );
  }

  if (topic === 'multiplication') {
    exercises.push(
      createVisualArrayExercise(lesson_id, 1, 2, 3, '🟦', [5, 6, 7], 15),
      createVisualArrayExercise(lesson_id, 2, 5, 2, '⭐', [9, 10, 11], 15),
      createVisualMathExercise(lesson_id, 3, 2, 6, '×', [11, 12, 13], 20),
      createVisualArrayExercise(lesson_id, 4, 5, 4, '🍎', [19, 20, 21], 20),
      createVisualMathExercise(lesson_id, 5, 5, 5, '×', [24, 25, 26], 25)
    );
  }

  if (topic === 'numbers') {
    exercises.push(
      createVisualMathExercise(lesson_id, 1, 45, 30, '+', [74, 75, 76], 15),
      createVisualMathExercise(lesson_id, 2, 60, 25, '−', [34, 35, 36], 15),
      createVisualMathExercise(lesson_id, 3, 38, 41, '+', [78, 79, 80], 20),
      createVisualMathExercise(lesson_id, 4, 90, 45, '−', [44, 45, 46], 20),
      createVisualMathExercise(lesson_id, 5, 52, 37, '+', [88, 89, 90], 25)
    );
  }

  return exercises;
}

function createVisualMathExercise(lesson_id, order_num, operand1, operand2, operation, options, points) {
  let correctAnswer;
  switch (operation) {
    case '+': correctAnswer = operand1 + operand2; break;
    case '−': correctAnswer = operand1 - operand2; break;
    case '×': correctAnswer = operand1 * operand2; break;
  }
  
  return {
    lesson_id,
    type: 'visual',
    order_num,
    points,
    question_data: {
      question: `${operand1} ${operation} ${operand2} = ?`,
      interactionType: 'visual_math_notation',
      metadata: {
        operand1,
        operand2,
        operation,
        options
      }
    },
    correct_answer: { value: correctAnswer },
    hints: [`Brug papir til at hjælpe`]
  };
}

function createEmojiMathExercise(lesson_id, order_num, emoji, leftCount, rightCount, operation, options, points) {
  let correctAnswer;
  switch (operation) {
    case '+': correctAnswer = leftCount + rightCount; break;
    case '−': correctAnswer = leftCount - rightCount; break;
  }
  
  return {
    lesson_id,
    type: 'visual',
    order_num,
    points,
    question_data: {
      question: `${emoji.repeat(leftCount)} ${operation} ${emoji.repeat(rightCount)}`,
      interactionType: 'emoji_math',
      metadata: {
        emoji,
        operation,
        leftCount,
        rightCount,
        options
      }
    },
    correct_answer: { value: correctAnswer },
    hints: [`Tel ${emoji} symbolerne`]
  };
}

function createVisualArrayExercise(lesson_id, order_num, rows, cols, emoji, options, points) {
  const correctAnswer = rows * cols;
  
  return {
    lesson_id,
    type: 'visual',
    order_num,
    points,
    question_data: {
      question: `${rows} × ${cols} = ?`,
      interactionType: 'visual_array',
      metadata: {
        rows,
        cols,
        emoji,
        showMultiplication: true,
        options
      }
    },
    correct_answer: { value: correctAnswer },
    hints: [`Tel alle ${emoji} symbolerne`]
  };
}

function createNumberLineExercise(lesson_id, order_num, start, operation, jump, end, options, points) {
  return {
    lesson_id,
    type: 'visual',
    order_num,
    points,
    question_data: {
      question: `${start} ${operation} ${jump} = ?`,
      interactionType: 'number_line',
      metadata: {
        start,
        end,
        jump,
        operation,
        options
      }
    },
    correct_answer: { value: options[1] },
    hints: [`Hop ${jump} felter ${operation === '+' ? 'frem' : 'tilbage'}`]
  };
}

expandGrade2();

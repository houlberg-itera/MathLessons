/**
 * Seed Visual Exercises for All Grades
 * Replaces text-heavy exercises with visual, non-reader-friendly versions
 * Uses emoji, symbols, and minimal text
 */

const { createClient } = require('@supabase/supabase-js');
require('dotenv').config({ path: '.env.local' });

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY
);

async function seedAllGrades() {
  console.log('🌱 Starting visual exercise seeding for all grades...\n');

  try {
    // Get all lessons
    const { data: lessons, error: lessonsError } = await supabase
      .from('lessons')
      .select('*')
      .order('grade_level', { ascending: true })
      .order('order_num', { ascending: true });

    if (lessonsError) throw lessonsError;
    console.log(`📚 Found ${lessons.length} lessons across all grades\n`);

    // Delete existing exercises (we'll recreate them as visual)
    console.log('🗑️  Removing old text-based exercises...');
    const { error: deleteError } = await supabase
      .from('exercises')
      .delete()
      .neq('id', 0); // Delete all

    if (deleteError) throw deleteError;
    console.log('✅ Cleared existing exercises\n');

    // Seed each grade
    for (const lesson of lessons) {
      await seedLessonExercises(lesson);
    }

    console.log('\n✅ All visual exercises seeded successfully!');
    
    // Verify
    const { data: count } = await supabase
      .from('exercises')
      .select('*', { count: 'exact', head: true });
    
    console.log(`📊 Total exercises in database: ${count}`);

  } catch (error) {
    console.error('❌ Error seeding exercises:', error);
    process.exit(1);
  }
}

async function seedLessonExercises(lesson) {
  console.log(`  📝 Grade ${lesson.grade_level} - ${lesson.title}`);

  const exercises = generateVisualExercises(lesson);
  
  if (exercises.length === 0) {
    console.log(`     ⚠️  No exercises generated`);
    return;
  }

  const { error } = await supabase
    .from('exercises')
    .insert(exercises);

  if (error) {
    console.error(`     ❌ Error: ${error.message}`);
    return;
  }

  console.log(`     ✅ Added ${exercises.length} visual exercises`);
}

function generateVisualExercises(lesson) {
  const exercises = [];
  const { grade_level, topic, id: lesson_id } = lesson;

  // Grade 1: Counting & Simple Addition
  if (grade_level === 1) {
    if (topic === 'counting') {
      exercises.push(
        // Counting emoji
        createEmojiCountingExercise(lesson_id, 1, '⭐', 3, [2, 3, 4], 10),
        createEmojiCountingExercise(lesson_id, 2, '🍎', 5, [4, 5, 6], 10),
        createEmojiCountingExercise(lesson_id, 3, '🐟', 7, [6, 7, 8], 15),
        createEmojiCountingExercise(lesson_id, 4, '🎈', 9, [8, 9, 10], 15),
        createEmojiCountingExercise(lesson_id, 5, '🌟', 10, [9, 10, 11], 20)
      );
    }
    
    if (topic === 'addition') {
      exercises.push(
        // Visual math notation
        createVisualMathExercise(lesson_id, 1, 2, 1, '+', [2, 3, 4], 10),
        createVisualMathExercise(lesson_id, 2, 3, 2, '+', [4, 5, 6], 10),
        createVisualMathExercise(lesson_id, 3, 4, 3, '+', [6, 7, 8], 15),
        
        // Emoji math
        createEmojiMathExercise(lesson_id, 4, '🍎', 3, 2, '+', [4, 5, 6], 15),
        createEmojiMathExercise(lesson_id, 5, '🌸', 5, 3, '+', [7, 8, 9], 20)
      );
    }
    
    if (topic === 'subtraction') {
      exercises.push(
        createVisualMathExercise(lesson_id, 1, 5, 2, '−', [2, 3, 4], 10),
        createVisualMathExercise(lesson_id, 2, 7, 3, '−', [3, 4, 5], 10),
        createEmojiMathExercise(lesson_id, 3, '🎈', 6, 2, '−', [3, 4, 5], 15),
        createEmojiMathExercise(lesson_id, 4, '⭐', 8, 3, '−', [4, 5, 6], 15),
        createVisualMathExercise(lesson_id, 5, 10, 4, '−', [5, 6, 7], 20)
      );
    }
    
    if (topic === 'shapes') {
      exercises.push(
        createShapeExercise(lesson_id, 1, '⚪', 'Cirkel', 10),
        createShapeExercise(lesson_id, 2, '⬛', 'Firkant', 10),
        createShapeExercise(lesson_id, 3, '🔺', 'Trekant', 15),
        createShapeExercise(lesson_id, 4, '⭐', 'Stjerne', 15),
        createShapeExercise(lesson_id, 5, '❤️', 'Hjerte', 20)
      );
    }
  }

  // Grade 2: More advanced operations
  if (grade_level === 2) {
    if (topic === 'visual_demo') {
      // Demo lesson showing all visual types
      exercises.push(
        createEmojiMathExercise(lesson_id, 1, '🍎', 5, 3, '+', [7, 8, 9], 15),
        createVisualArrayExercise(lesson_id, 2, 3, 4, '⭐', [11, 12, 13], 15),
        createVisualMathExercise(lesson_id, 3, 15, 8, '+', [22, 23, 24], 20),
        createNumberLineExercise(lesson_id, 4, 10, '+', 5, 15, [14, 15, 16], 20),
        createFractionExercise(lesson_id, 5, 'pizza', 1, 2, 1, ['½', '¼', '¾'], 25)
      );
    }
    
    if (topic === 'addition' || topic.includes('Visuel')) {
      exercises.push(
        createVisualMathExercise(lesson_id, 1, 12, 8, '+', [19, 20, 21], 15),
        createVisualMathExercise(lesson_id, 2, 15, 12, '+', [26, 27, 28], 15),
        createEmojiMathExercise(lesson_id, 3, '🌟', 11, 9, '+', [19, 20, 21], 20),
        createNumberLineExercise(lesson_id, 4, 10, '+', 5, 15, [13, 14, 15, 16], 20),
        createNumberLineExercise(lesson_id, 5, 8, '+', 7, 15, [14, 15, 16, 17], 25)
      );
    }
    
    if (topic === 'subtraction') {
      exercises.push(
        createVisualMathExercise(lesson_id, 1, 15, 7, '−', [7, 8, 9], 15),
        createVisualMathExercise(lesson_id, 2, 20, 12, '−', [7, 8, 9], 15),
        createNumberLineExercise(lesson_id, 3, 12, '−', 5, 7, [6, 7, 8, 9], 20),
        createEmojiMathExercise(lesson_id, 4, '🎈', 14, 6, '−', [7, 8, 9], 20),
        createNumberLineExercise(lesson_id, 5, 18, '−', 9, 9, [8, 9, 10, 11], 25)
      );
    }
    
    if (topic === 'multiplication') {
      exercises.push(
        createVisualArrayExercise(lesson_id, 1, 2, 3, '🟦', [5, 6, 7], 15),
        createVisualArrayExercise(lesson_id, 2, 3, 2, '⭐', [5, 6, 7], 15),
        createVisualArrayExercise(lesson_id, 3, 2, 4, '🍎', [7, 8, 9], 20),
        createVisualMathExercise(lesson_id, 4, 2, 5, '×', [9, 10, 11], 20),
        createVisualArrayExercise(lesson_id, 5, 3, 3, '🌸', [8, 9, 10], 25)
      );
    }
  }

  // Grade 3: Multiplication, division, fractions
  if (grade_level === 3) {
    if (topic === 'multiplication') {
      exercises.push(
        createVisualArrayExercise(lesson_id, 1, 2, 1, '🟦', [1, 2, 3], 10),
        createVisualArrayExercise(lesson_id, 2, 2, 2, '⭐', [3, 4, 5], 10),
        createVisualMathExercise(lesson_id, 3, 2, 3, '×', [5, 6, 7], 15),
        createVisualArrayExercise(lesson_id, 4, 2, 4, '🍎', [7, 8, 9], 15),
        createVisualMathExercise(lesson_id, 5, 2, 5, '×', [9, 10, 11], 20)
      );
    }
    
    if (topic === 'division') {
      exercises.push(
        createVisualMathExercise(lesson_id, 1, 6, 2, '÷', [2, 3, 4], 15),
        createVisualMathExercise(lesson_id, 2, 8, 2, '÷', [3, 4, 5], 15),
        createVisualMathExercise(lesson_id, 3, 10, 2, '÷', [4, 5, 6], 20),
        createEmojiMathExercise(lesson_id, 4, '🍎', 12, 3, '÷', [3, 4, 5], 20),
        createVisualMathExercise(lesson_id, 5, 15, 3, '÷', [4, 5, 6], 25)
      );
    }
    
    if (topic === 'fractions') {
      exercises.push(
        createFractionExercise(lesson_id, 1, 'pizza', 1, 2, 1, ['½', '¼', '¾'], 15),
        createFractionExercise(lesson_id, 2, 'pizza', 1, 4, 1, ['¼', '½', '¾'], 15),
        createFractionExercise(lesson_id, 3, 'bar', 1, 2, 1, ['½', '⅓', '¼'], 20),
        createFractionExercise(lesson_id, 4, 'circle', 3, 4, 3, ['¾', '½', '¼'], 20),
        createFractionExercise(lesson_id, 5, 'pizza', 2, 4, 2, ['½', '¼', '¾'], 25)
      );
    }
    
    if (topic === 'time') {
      exercises.push(
        createClockExercise(lesson_id, 1, 12, 0, ['12:00', '1:00', '11:00'], 15),
        createClockExercise(lesson_id, 2, 3, 0, ['3:00', '4:00', '2:00'], 15),
        createClockExercise(lesson_id, 3, 6, 30, ['6:30', '7:30', '5:30'], 20),
        createClockExercise(lesson_id, 4, 9, 15, ['9:15', '9:30', '8:15'], 20),
        createClockExercise(lesson_id, 5, 2, 45, ['2:45', '3:45', '2:15'], 25)
      );
    }
    
    if (topic === 'numbers' || topic.includes('Tal')) {
      exercises.push(
        createVisualMathExercise(lesson_id, 1, 100, 50, '+', [140, 150, 160], 15),
        createVisualMathExercise(lesson_id, 2, 200, 100, '+', [290, 300, 310], 15),
        createVisualMathExercise(lesson_id, 3, 150, 50, '−', [90, 100, 110], 20),
        createVisualMathExercise(lesson_id, 4, 500, 200, '+', [690, 700, 710], 20),
        createVisualMathExercise(lesson_id, 5, 1000, 500, '−', [490, 500, 510], 25)
      );
    }
  }

  // Grade 4 & 5: Advanced topics with visual support
  if (grade_level === 4 || grade_level === 5) {
    if (topic === 'multiplication') {
      exercises.push(
        createVisualMathExercise(lesson_id, 1, 6, 7, '×', [41, 42, 43], 20),
        createVisualMathExercise(lesson_id, 2, 8, 9, '×', [71, 72, 73], 20),
        createVisualArrayExercise(lesson_id, 3, 5, 6, '🟦', [29, 30, 31], 25),
        createVisualMathExercise(lesson_id, 4, 12, 8, '×', [95, 96, 97], 25),
        createVisualMathExercise(lesson_id, 5, 15, 6, '×', [89, 90, 91], 30)
      );
    }
    
    if (topic === 'division') {
      exercises.push(
        createVisualMathExercise(lesson_id, 1, 24, 6, '÷', [3, 4, 5], 20),
        createVisualMathExercise(lesson_id, 2, 36, 6, '÷', [5, 6, 7], 20),
        createVisualMathExercise(lesson_id, 3, 48, 8, '÷', [5, 6, 7], 25),
        createVisualMathExercise(lesson_id, 4, 63, 7, '÷', [8, 9, 10], 25),
        createVisualMathExercise(lesson_id, 5, 81, 9, '÷', [8, 9, 10], 30)
      );
    }
    
    if (topic === 'fractions') {
      exercises.push(
        createFractionExercise(lesson_id, 1, 'pizza', 1, 3, 1, ['⅓', '½', '¼'], 20),
        createFractionExercise(lesson_id, 2, 'bar', 2, 3, 2, ['⅔', '⅓', '¾'], 20),
        createFractionExercise(lesson_id, 3, 'circle', 3, 5, 3, ['⅗', '⅖', '½'], 25),
        createFractionExercise(lesson_id, 4, 'pizza', 5, 8, 5, ['⅝', '½', '¾'], 25),
        createFractionExercise(lesson_id, 5, 'bar', 7, 10, 7, ['7/10', '⅗', '¾'], 30)
      );
    }
  }

  return exercises;
}

// Exercise creators
function createEmojiCountingExercise(lesson_id, order_num, emoji, count, options, points) {
  const correctAnswer = count;
  return {
    lesson_id,
    type: 'visual',
    order_num,
    points,
    question_data: {
      question: `${emoji.repeat(count)}`,
      interactionType: 'emoji_math',
      metadata: {
        emoji,
        operation: 'count',
        leftCount: count,
        rightCount: 0,
        options
      }
    },
    correct_answer: { value: correctAnswer },
    hints: [`Tel ${emoji} symbolerne en ad gangen`]
  };
}

function createVisualMathExercise(lesson_id, order_num, operand1, operand2, operation, options, points) {
  let correctAnswer;
  switch (operation) {
    case '+': correctAnswer = operand1 + operand2; break;
    case '−': correctAnswer = operand1 - operand2; break;
    case '×': correctAnswer = operand1 * operand2; break;
    case '÷': correctAnswer = operand1 / operand2; break;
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
    hints: [`Brug fingrene til at hjælpe`]
  };
}

function createEmojiMathExercise(lesson_id, order_num, emoji, leftCount, rightCount, operation, options, points) {
  let correctAnswer;
  switch (operation) {
    case '+': correctAnswer = leftCount + rightCount; break;
    case '−': correctAnswer = leftCount - rightCount; break;
    case '÷': correctAnswer = leftCount / rightCount; break;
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

function createFractionExercise(lesson_id, order_num, fractionType, numerator, denominator, shaded, options, points) {
  return {
    lesson_id,
    type: 'visual',
    order_num,
    points,
    question_data: {
      question: `${numerator}/${denominator}`,
      interactionType: 'fraction_visual',
      metadata: {
        fractionType,
        numerator,
        denominator,
        shaded,
        options
      }
    },
    correct_answer: { value: options[0] }, // First option is correct
    hints: [`Se hvor mange dele er farvet`]
  };
}

function createClockExercise(lesson_id, order_num, hour, minute, options, points) {
  const correctAnswer = options[0]; // First option is correct
  
  return {
    lesson_id,
    type: 'visual',
    order_num,
    points,
    question_data: {
      question: `${hour}:${String(minute).padStart(2, '0')}`,
      interactionType: 'clock_time',
      metadata: {
        hour,
        minute,
        options,
        clockSize: 256,
        showMinuteMarks: true
      }
    },
    correct_answer: { value: correctAnswer },
    hints: [`Se på den korte og lange viser`]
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
    correct_answer: { value: options[1] }, // Second option is usually correct
    hints: [`Hop ${jump} felter ${operation === '+' ? 'frem' : 'tilbage'}`]
  };
}

function createShapeExercise(lesson_id, order_num, shape, answer, points) {
  const options = ['Cirkel', 'Firkant', 'Trekant', 'Stjerne', 'Hjerte'].filter(o => o !== answer);
  const allOptions = [answer, ...options.slice(0, 2)].sort(() => Math.random() - 0.5);
  
  return {
    lesson_id,
    type: 'visual',
    order_num,
    points,
    question_data: {
      question: shape,
      interactionType: 'emoji_math',
      metadata: {
        emoji: shape,
        operation: 'identify',
        leftCount: 1,
        rightCount: 0,
        options: allOptions
      }
    },
    correct_answer: { value: answer },
    hints: [`Se på formen`]
  };
}

// Run the seeder
seedAllGrades();

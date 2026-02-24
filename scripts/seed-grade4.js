/**
 * Seed Grade 4 Lessons with Visual Exercises
 * Math for 10-11 year olds in Danish
 */

const { createClient } = require('@supabase/supabase-js');
require('dotenv').config({ path: '.env.local' });

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY
);

async function seedGrade4() {
  console.log('🌱 Seeding Grade 4 lessons...\n');

  try {
    // Create Grade 4 lessons
    const lessons = [
      {
        grade_level: 4,
        topic: 'multiplication',
        title: 'Gangetabeller til 12',
        description: 'Lær alle gangetabeller',
        difficulty: 'medium',
        order_num: 1,
        estimated_minutes: 15,
        is_active: true
      },
      {
        grade_level: 4,
        topic: 'division',
        title: 'Division Øvelser',
        description: 'Mestre division',
        difficulty: 'medium',
        order_num: 2,
        estimated_minutes: 15,
        is_active: true
      },
      {
        grade_level: 4,
        topic: 'fractions',
        title: 'Brøker og Andelsdele',
        description: 'Arbejd med brøker',
        difficulty: 'medium',
        order_num: 3,
        estimated_minutes: 15,
        is_active: true
      },
      {
        grade_level: 4,
        topic: 'numbers',
        title: 'Tal til 10.000',
        description: 'Store tal og tusinder',
        difficulty: 'medium',
        order_num: 4,
        estimated_minutes: 15,
        is_active: true
      },
      {
        grade_level: 4,
        topic: 'geometry',
        title: 'Geometri og Former',
        description: 'Matematiske former',
        difficulty: 'easy',
        order_num: 5,
        estimated_minutes: 12,
        is_active: true
      }
    ];

    console.log('📚 Creating Grade 4 lessons...');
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

    console.log('\n✅ Grade 4 seeding complete!');

  } catch (error) {
    console.error('❌ Error:', error);
    process.exit(1);
  }
}

function generateExercises(lesson) {
  const exercises = [];
  const { topic, id: lesson_id } = lesson;

  if (topic === 'multiplication') {
    exercises.push(
      createVisualMathExercise(lesson_id, 1, 7, 6, '×', [41, 42, 43], 15),
      createVisualMathExercise(lesson_id, 2, 8, 7, '×', [54, 55, 56], 15),
      createVisualMathExercise(lesson_id, 3, 9, 8, '×', [71, 72, 73], 20),
      createVisualMathExercise(lesson_id, 4, 11, 6, '×', [65, 66, 67], 20),
      createVisualMathExercise(lesson_id, 5, 12, 9, '×', [107, 108, 109], 25)
    );
  }

  if (topic === 'division') {
    exercises.push(
      createVisualMathExercise(lesson_id, 1, 36, 6, '÷', [5, 6, 7], 15),
      createVisualMathExercise(lesson_id, 2, 48, 8, '÷', [5, 6, 7], 15),
      createVisualMathExercise(lesson_id, 3, 63, 7, '÷', [8, 9, 10], 20),
      createVisualMathExercise(lesson_id, 4, 72, 9, '÷', [7, 8, 9], 20),
      createVisualMathExercise(lesson_id, 5, 88, 11, '÷', [7, 8, 9], 25)
    );
  }

  if (topic === 'fractions') {
    exercises.push(
      createFractionExercise(lesson_id, 1, 'pizza', 1, 4, 1, ['¼', '½', '¾'], 15),
      createFractionExercise(lesson_id, 2, 'bar', 1, 3, 1, ['⅓', '½', '⅔'], 15),
      createFractionExercise(lesson_id, 3, 'circle', 3, 4, 3, ['¾', '½', '¼'], 20),
      createFractionExercise(lesson_id, 4, 'pizza', 2, 3, 2, ['⅔', '⅓', '½'], 20),
      createFractionExercise(lesson_id, 5, 'bar', 5, 8, 5, ['⅝', '½', '¾'], 25)
    );
  }

  if (topic === 'numbers') {
    exercises.push(
      createVisualMathExercise(lesson_id, 1, 345, 200, '+', [540, 545, 550], 15),
      createVisualMathExercise(lesson_id, 2, 678, 150, '+', [825, 828, 830], 15),
      createVisualMathExercise(lesson_id, 3, 500, 250, '−', [245, 250, 255], 20),
      createVisualMathExercise(lesson_id, 4, 1000, 350, '−', [645, 650, 655], 20),
      createVisualMathExercise(lesson_id, 5, 2500, 1500, '+', [3995, 4000, 4005], 25)
    );
  }

  if (topic === 'geometry') {
    exercises.push(
      createShapeExercise(lesson_id, 1, '🔶', 'Rombe', 15),
      createShapeExercise(lesson_id, 2, '🔷', 'Rektangel', 15),
      createShapeExercise(lesson_id, 3, '🔵', 'Cirkel', 20),
      createShapeExercise(lesson_id, 4, '🔺', 'Trekant', 20),
      createShapeExercise(lesson_id, 5, '⬛', 'Kvadrat', 25)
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
    hints: [`Brug papir til at hjælpe`]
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
    correct_answer: { value: options[0] },
    hints: [`Se hvor mange dele er farvet`]
  };
}

function createShapeExercise(lesson_id, order_num, shape, answer, points) {
  const options = ['Cirkel', 'Kvadrat', 'Trekant', 'Rektangel', 'Rombe'].filter(o => o !== answer);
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

seedGrade4();

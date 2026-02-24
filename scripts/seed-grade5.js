/**
 * Seed Grade 5 Lessons with Visual Exercises
 * Advanced math for 11-12 year olds in Danish
 */

const { createClient } = require('@supabase/supabase-js');
require('dotenv').config({ path: '.env.local' });

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY
);

async function seedGrade5() {
  console.log('🌱 Seeding Grade 5 lessons...\n');

  try {
    // Create Grade 5 lessons
    const lessons = [
      {
        grade_level: 5,
        topic: 'multiplication',
        title: 'Store Gangetabeller',
        description: 'Mestre 6-12 tabellerne',
        difficulty: 'medium',
        order_num: 1,
        estimated_minutes: 15,
        is_active: true
      },
      {
        grade_level: 5,
        topic: 'division',
        title: 'Division med Rest',
        description: 'Lær division med rest',
        difficulty: 'medium',
        order_num: 2,
        estimated_minutes: 15,
        is_active: true
      },
      {
        grade_level: 5,
        topic: 'fractions',
        title: 'Brøkregning Avanceret',
        description: 'Addition og subtraktion af brøker',
        difficulty: 'hard',
        order_num: 3,
        estimated_minutes: 20,
        is_active: true
      },
      {
        grade_level: 5,
        topic: 'decimals',
        title: 'Decimaltal',
        description: 'Introduktion til decimaltal',
        difficulty: 'medium',
        order_num: 4,
        estimated_minutes: 15,
        is_active: true
      },
      {
        grade_level: 5,
        topic: 'geometry',
        title: 'Areal og Omkreds',
        description: 'Beregn areal og omkreds',
        difficulty: 'hard',
        order_num: 5,
        estimated_minutes: 20,
        is_active: true
      }
    ];

    console.log('📚 Creating Grade 5 lessons...');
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

    console.log('\n✅ Grade 5 seeding complete!');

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
      createVisualMathExercise(lesson_id, 1, 6, 7, '×', [41, 42, 43], 15),
      createVisualMathExercise(lesson_id, 2, 8, 7, '×', [54, 55, 56], 15),
      createVisualMathExercise(lesson_id, 3, 9, 6, '×', [53, 54, 55], 20),
      createVisualMathExercise(lesson_id, 4, 12, 8, '×', [95, 96, 97], 20),
      createVisualMathExercise(lesson_id, 5, 11, 9, '×', [98, 99, 100], 25)
    );
  }

  if (topic === 'division') {
    exercises.push(
      createVisualMathExercise(lesson_id, 1, 42, 6, '÷', [6, 7, 8], 15),
      createVisualMathExercise(lesson_id, 2, 56, 7, '÷', [7, 8, 9], 15),
      createVisualMathExercise(lesson_id, 3, 72, 8, '÷', [8, 9, 10], 20),
      createVisualMathExercise(lesson_id, 4, 63, 9, '÷', [6, 7, 8], 20),
      createVisualMathExercise(lesson_id, 5, 144, 12, '÷', [11, 12, 13], 25)
    );
  }

  if (topic === 'fractions') {
    exercises.push(
      createFractionExercise(lesson_id, 1, 'pizza', 1, 3, 1, ['⅓', '¼', '½'], 15),
      createFractionExercise(lesson_id, 2, 'bar', 2, 5, 2, ['⅖', '⅗', '½'], 15),
      createFractionExercise(lesson_id, 3, 'circle', 3, 8, 3, ['⅜', '½', '⅝'], 20),
      createFractionExercise(lesson_id, 4, 'pizza', 5, 6, 5, ['⅚', '⅔', '¾'], 20),
      createFractionExercise(lesson_id, 5, 'bar', 7, 10, 7, ['7/10', '⅗', '¾'], 25)
    );
  }

  if (topic === 'decimals') {
    exercises.push(
      createDecimalExercise(lesson_id, 1, 2.5, 1.5, '+', [3.5, 4.0, 4.5], 15),
      createDecimalExercise(lesson_id, 2, 5.0, 2.5, '−', [2.0, 2.5, 3.0], 15),
      createDecimalExercise(lesson_id, 3, 3.5, 2.0, '+', [5.0, 5.5, 6.0], 20),
      createDecimalExercise(lesson_id, 4, 10.0, 3.5, '−', [6.0, 6.5, 7.0], 20),
      createDecimalExercise(lesson_id, 5, 7.5, 2.5, '+', [9.5, 10.0, 10.5], 25)
    );
  }

  if (topic === 'geometry') {
    exercises.push(
      createGeometryExercise(lesson_id, 1, 'square', 5, 'area', [20, 25, 30], 15),
      createGeometryExercise(lesson_id, 2, 'rectangle', 4, 6, 'area', [20, 24, 28], 15),
      createGeometryExercise(lesson_id, 3, 'square', 6, 'perimeter', [20, 24, 28], 20),
      createGeometryExercise(lesson_id, 4, 'rectangle', 5, 7, 'perimeter', [20, 24, 28], 20),
      createGeometryExercise(lesson_id, 5, 'rectangle', 8, 3, 'area', [20, 24, 28], 25)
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
    hints: [`Brug fingrene eller papir til at hjælpe`]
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

function createDecimalExercise(lesson_id, order_num, operand1, operand2, operation, options, points) {
  let correctAnswer;
  switch (operation) {
    case '+': correctAnswer = operand1 + operand2; break;
    case '−': correctAnswer = operand1 - operand2; break;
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
    hints: [`Tænk på decimaltal som kroner og øre`]
  };
}

function createGeometryExercise(lesson_id, order_num, shape, width, heightOrType, typeOrOptions, optionsOrPoints, pointsOrNull) {
  // Handle both square and rectangle
  let height, type, options, points;
  
  if (typeof heightOrType === 'string') {
    // Square: (lesson_id, order_num, 'square', side, 'area', [options], points)
    height = width;
    type = heightOrType;
    options = typeOrOptions;
    points = optionsOrPoints;
  } else {
    // Rectangle: (lesson_id, order_num, 'rectangle', width, height, 'area', [options], points)
    height = heightOrType;
    type = typeOrOptions;
    options = optionsOrPoints;
    points = pointsOrNull;
  }
  
  const correctAnswer = type === 'area' 
    ? width * height 
    : 2 * (width + height);
  
  const question = type === 'area' ? 'Areal = ?' : 'Omkreds = ?';
  
  return {
    lesson_id,
    type: 'visual',
    order_num,
    points,
    question_data: {
      question,
      interactionType: 'geometry_shape',
      metadata: {
        shape,
        width,
        height,
        calculationType: type,
        options
      }
    },
    correct_answer: { value: correctAnswer },
    hints: [type === 'area' ? `Areal = ${width} × ${height}` : `Omkreds = 2 × (${width} + ${height})`]
  };
}

seedGrade5();

/**
 * Fix Grade 5 Geometry Lesson
 */

const { createClient } = require('@supabase/supabase-js');
require('dotenv').config({ path: '.env.local' });

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY
);

async function fixGeometry() {
  console.log('🔧 Fixing Grade 5 geometry exercises...\n');

  const exercises = [
    createGeometryExercise(30, 1, 'square', 5, 'area', [20, 25, 30], 15),
    createGeometryExercise(30, 2, 'rectangle', 4, 6, 'area', [20, 24, 28], 15),
    createGeometryExercise(30, 3, 'square', 6, 'perimeter', [20, 24, 28], 20),
    createGeometryExercise(30, 4, 'rectangle', 5, 7, 'perimeter', [20, 24, 28], 20),
    createGeometryExercise(30, 5, 'rectangle', 8, 3, 'area', [20, 24, 28], 25)
  ];

  const { error } = await supabase
    .from('exercises')
    .insert(exercises);

  if (error) {
    console.error('❌ Error:', error);
  } else {
    console.log('✅ Inserted 5 corrected geometry exercises');
  }
}

function createGeometryExercise(lesson_id, order_num, shape, width, heightOrType, typeOrOptions, optionsOrPoints, pointsOrNull) {
  let height, type, options, points;
  
  if (typeof heightOrType === 'string') {
    height = width;
    type = heightOrType;
    options = typeOrOptions;
    points = optionsOrPoints;
  } else {
    height = heightOrType;
    type = typeOrOptions;
    options = optionsOrPoints;
    points = pointsOrNull;
  }
  
  const correctAnswer = type === 'area' 
    ? width * height 
    : 2 * (width + height);
  
  const question = type === 'area'
    ? `${width} × ${height} = ?`
    : `2 × (${width} + ${height}) = ?`;
  
  return {
    lesson_id,
    type: 'visual',
    order_num,
    points,
    question_data: {
      question,
      interactionType: 'visual_math_notation',
      metadata: {
        operand1: width,
        operand2: height,
        operation: type === 'area' ? '×' : '+',
        shape,
        calculationType: type,
        options
      }
    },
    correct_answer: { value: correctAnswer },
    hints: [type === 'area' ? `Areal = ${width} × ${height}` : `Omkreds = 2 × (${width} + ${height})`]
  };
}

fixGeometry();

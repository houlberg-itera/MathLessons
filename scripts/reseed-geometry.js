const { createClient } = require('@supabase/supabase-js');
require('dotenv').config({ path: '.env.local' });

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY
);

function createGeometryExercise(lesson_id, order_num, shape, width, heightOrType, typeOrOptions, optionsOrPoints, pointsOrNull) {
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

async function reseedGeometry() {
  console.log('🔄 Reseeding geometry exercises...');
  
  // Get the lesson ID
  const { data: lesson, error: lessonError } = await supabase
    .from('lessons')
    .select('id')
    .eq('title', 'Areal og Omkreds')
    .single();
  
  if (lessonError || !lesson) {
    console.error('❌ Lesson not found:', lessonError);
    return;
  }
  
  const lesson_id = lesson.id;
  console.log(`📖 Found lesson ID: ${lesson_id}`);
  
  // Create geometry exercises with visual shapes
  const exercises = [
    createGeometryExercise(lesson_id, 1, 'square', 5, 'area', [20, 25, 30], 15),
    createGeometryExercise(lesson_id, 2, 'rectangle', 4, 6, 'area', [20, 24, 28], 15),
    createGeometryExercise(lesson_id, 3, 'square', 6, 'perimeter', [20, 24, 28], 20),
    createGeometryExercise(lesson_id, 4, 'rectangle', 5, 7, 'perimeter', [20, 24, 28], 20),
    createGeometryExercise(lesson_id, 5, 'rectangle', 8, 3, 'area', [20, 24, 28], 25)
  ];
  
  // Insert exercises
  const { error: insertError } = await supabase
    .from('exercises')
    .insert(exercises);
  
  if (insertError) {
    console.error('❌ Error inserting exercises:', insertError);
  } else {
    console.log('✅ Inserted 5 visual geometry exercises with shapes!');
    console.log('📐 Exercises now show actual rectangles and squares');
  }
}

reseedGeometry();

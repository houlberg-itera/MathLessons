/**
 * Seed Decimal Number Line Exercises for Grades 4-6
 * Covers decimal operations, comparisons, and place value
 */

import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY!;
const supabase = createClient(supabaseUrl, supabaseKey);

interface DecimalExercise {
  lesson_id: number;
  exercise_type: 'visual';
  question_text: string;
  question_data: {
    visualType: 'decimal_number_line';
    metadata: {
      operation: 'add' | 'subtract' | 'compare' | 'identify';
      startValue: number;
      endValue: number;
      targetValue?: number;
      operand?: number;
      question: string;
      decimalPlaces: 1 | 2;
      showTenths?: boolean;
      showHundredths?: boolean;
    };
  };
  correct_answer: string;
  answer_options: string[];
  difficulty_level: number;
  order_number: number;
}

const exercises: DecimalExercise[] = [
  // Grade 4 - Lesson 28 (Identify decimals on number line)
  {
    lesson_id: 28,
    exercise_type: 'visual',
    question_text: 'Hvilket tal viser pilen på?',
    question_data: {
      visualType: 'decimal_number_line',
      metadata: {
        operation: 'identify',
        startValue: 0,
        endValue: 1,
        targetValue: 0.5,
        question: 'Hvilket tal viser pilen på?',
        decimalPlaces: 1,
        showTenths: true,
      },
    },
    correct_answer: '0,5',
    answer_options: ['0,3', '0,5', '0,6', '0,8'],
    difficulty_level: 2,
    order_number: 1,
  },
  {
    lesson_id: 28,
    exercise_type: 'visual',
    question_text: 'Hvilket tal viser pilen på?',
    question_data: {
      visualType: 'decimal_number_line',
      metadata: {
        operation: 'identify',
        startValue: 0,
        endValue: 1,
        targetValue: 0.3,
        question: 'Hvilket tal viser pilen på?',
        decimalPlaces: 1,
        showTenths: true,
      },
    },
    correct_answer: '0,3',
    answer_options: ['0,2', '0,3', '0,4', '0,5'],
    difficulty_level: 2,
    order_number: 2,
  },

  // Grade 4 - Lesson 29 (Addition with decimals)
  {
    lesson_id: 29,
    exercise_type: 'visual',
    question_text: 'Hvad er 0,4 + 0,3?',
    question_data: {
      visualType: 'decimal_number_line',
      metadata: {
        operation: 'add',
        startValue: 0,
        endValue: 1,
        targetValue: 0.4,
        operand: 0.3,
        question: 'Hvad er 0,4 + 0,3?',
        decimalPlaces: 1,
        showTenths: true,
      },
    },
    correct_answer: '0,7',
    answer_options: ['0,6', '0,7', '0,8', '0,9'],
    difficulty_level: 3,
    order_number: 1,
  },
  {
    lesson_id: 29,
    exercise_type: 'visual',
    question_text: 'Hvad er 0,2 + 0,5?',
    question_data: {
      visualType: 'decimal_number_line',
      metadata: {
        operation: 'add',
        startValue: 0,
        endValue: 1,
        targetValue: 0.2,
        operand: 0.5,
        question: 'Hvad er 0,2 + 0,5?',
        decimalPlaces: 1,
        showTenths: true,
      },
    },
    correct_answer: '0,7',
    answer_options: ['0,5', '0,6', '0,7', '0,8'],
    difficulty_level: 3,
    order_number: 2,
  },

  // Grade 5 - Lesson 24 (Subtraction with decimals)
  {
    lesson_id: 24,
    exercise_type: 'visual',
    question_text: 'Hvad er 0,8 - 0,3?',
    question_data: {
      visualType: 'decimal_number_line',
      metadata: {
        operation: 'subtract',
        startValue: 0,
        endValue: 1,
        targetValue: 0.8,
        operand: 0.3,
        question: 'Hvad er 0,8 - 0,3?',
        decimalPlaces: 1,
        showTenths: true,
      },
    },
    correct_answer: '0,5',
    answer_options: ['0,3', '0,4', '0,5', '0,6'],
    difficulty_level: 3,
    order_number: 1,
  },
  {
    lesson_id: 24,
    exercise_type: 'visual',
    question_text: 'Hvad er 1,2 - 0,7?',
    question_data: {
      visualType: 'decimal_number_line',
      metadata: {
        operation: 'subtract',
        startValue: 0,
        endValue: 2,
        targetValue: 1.2,
        operand: 0.7,
        question: 'Hvad er 1,2 - 0,7?',
        decimalPlaces: 1,
        showTenths: true,
      },
    },
    correct_answer: '0,5',
    answer_options: ['0,4', '0,5', '0,6', '0,7'],
    difficulty_level: 4,
    order_number: 2,
  },

  // Grade 5 - Lesson 25 (Hundredths on number line)
  {
    lesson_id: 25,
    exercise_type: 'visual',
    question_text: 'Hvilket tal viser pilen på?',
    question_data: {
      visualType: 'decimal_number_line',
      metadata: {
        operation: 'identify',
        startValue: 0,
        endValue: 1,
        targetValue: 0.25,
        question: 'Hvilket tal viser pilen på?',
        decimalPlaces: 2,
        showHundredths: true,
      },
    },
    correct_answer: '0,25',
    answer_options: ['0,20', '0,25', '0,30', '0,35'],
    difficulty_level: 4,
    order_number: 1,
  },
  {
    lesson_id: 25,
    exercise_type: 'visual',
    question_text: 'Hvilket tal viser pilen på?',
    question_data: {
      visualType: 'decimal_number_line',
      metadata: {
        operation: 'identify',
        startValue: 0,
        endValue: 1,
        targetValue: 0.75,
        question: 'Hvilket tal viser pilen på?',
        decimalPlaces: 2,
        showHundredths: true,
      },
    },
    correct_answer: '0,75',
    answer_options: ['0,65', '0,70', '0,75', '0,80'],
    difficulty_level: 4,
    order_number: 2,
  },

  // Grade 6 - Lesson 28 (Complex decimal operations)
  {
    lesson_id: 28,
    exercise_type: 'visual',
    question_text: 'Hvad er 1,5 + 0,8?',
    question_data: {
      visualType: 'decimal_number_line',
      metadata: {
        operation: 'add',
        startValue: 0,
        endValue: 3,
        targetValue: 1.5,
        operand: 0.8,
        question: 'Hvad er 1,5 + 0,8?',
        decimalPlaces: 1,
        showTenths: true,
      },
    },
    correct_answer: '2,3',
    answer_options: ['2,0', '2,1', '2,3', '2,5'],
    difficulty_level: 5,
    order_number: 1,
  },
  {
    lesson_id: 28,
    exercise_type: 'visual',
    question_text: 'Hvad er 2,6 - 1,4?',
    question_data: {
      visualType: 'decimal_number_line',
      metadata: {
        operation: 'subtract',
        startValue: 0,
        endValue: 3,
        targetValue: 2.6,
        operand: 1.4,
        question: 'Hvad er 2,6 - 1,4?',
        decimalPlaces: 1,
        showTenths: true,
      },
    },
    correct_answer: '1,2',
    answer_options: ['1,0', '1,1', '1,2', '1,3'],
    difficulty_level: 5,
    order_number: 2,
  },
];

async function seedDecimalExercises() {
  console.log('🌱 Seeding decimal number line exercises...');

  try {
    const { data, error } = await supabase
      .from('exercises')
      .insert(exercises)
      .select();

    if (error) {
      console.error('❌ Error seeding exercises:', error);
      return;
    }

    console.log(`✅ Successfully seeded ${data.length} decimal number line exercises`);
    console.log('   - Grade 4: Identify decimals (2 exercises)');
    console.log('   - Grade 4: Addition with decimals (2 exercises)');
    console.log('   - Grade 5: Subtraction with decimals (2 exercises)');
    console.log('   - Grade 5: Hundredths identification (2 exercises)');
    console.log('   - Grade 6: Complex operations (2 exercises)');
  } catch (err) {
    console.error('❌ Unexpected error:', err);
  }
}

seedDecimalExercises();

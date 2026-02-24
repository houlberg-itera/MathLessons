/**
 * Seed Percentage Visual Exercises for Grades 5-6
 * Covers percentage concepts, fraction-to-percent conversions, visual representations
 */

import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY!;
const supabase = createClient(supabaseUrl, supabaseKey);

interface PercentageExercise {
  lesson_id: number;
  exercise_type: 'visual';
  question_text: string;
  question_data: {
    visualType: 'percentage_visual';
    metadata: {
      visualizationType: 'circle' | 'bar' | 'grid';
      percentage: number;
      fraction?: {
        numerator: number;
        denominator: number;
      };
      question: string;
      showBoth?: boolean;
    };
  };
  correct_answer: string;
  answer_options: string[];
  difficulty_level: number;
  order_number: number;
}

const exercises: PercentageExercise[] = [
  // Grade 5 - Lesson 26 (Basic percentage recognition)
  {
    lesson_id: 26,
    exercise_type: 'visual',
    question_text: 'Hvor mange procent er farvet?',
    question_data: {
      visualType: 'percentage_visual',
      metadata: {
        visualizationType: 'grid',
        percentage: 50,
        fraction: { numerator: 1, denominator: 2 },
        question: 'Hvor mange procent af felterne er farvet?',
        showBoth: true,
      },
    },
    correct_answer: '50%',
    answer_options: ['25%', '40%', '50%', '60%'],
    difficulty_level: 3,
    order_number: 1,
  },
  {
    lesson_id: 26,
    exercise_type: 'visual',
    question_text: 'Hvor mange procent er farvet?',
    question_data: {
      visualType: 'percentage_visual',
      metadata: {
        visualizationType: 'circle',
        percentage: 25,
        fraction: { numerator: 1, denominator: 4 },
        question: 'Hvor mange procent af cirklen er farvet?',
        showBoth: true,
      },
    },
    correct_answer: '25%',
    answer_options: ['20%', '25%', '30%', '50%'],
    difficulty_level: 3,
    order_number: 2,
  },

  // Grade 5 - Lesson 27 (Common percentages)
  {
    lesson_id: 27,
    exercise_type: 'visual',
    question_text: 'Hvor mange procent af bjælken er fyldt?',
    question_data: {
      visualType: 'percentage_visual',
      metadata: {
        visualizationType: 'bar',
        percentage: 75,
        fraction: { numerator: 3, denominator: 4 },
        question: 'Hvor mange procent af bjælken er fyldt?',
        showBoth: true,
      },
    },
    correct_answer: '75%',
    answer_options: ['60%', '70%', '75%', '80%'],
    difficulty_level: 3,
    order_number: 1,
  },
  {
    lesson_id: 27,
    exercise_type: 'visual',
    question_text: 'Hvilken brøk svarer til den viste procent?',
    question_data: {
      visualType: 'percentage_visual',
      metadata: {
        visualizationType: 'grid',
        percentage: 10,
        fraction: { numerator: 1, denominator: 10 },
        question: 'Hvilken brøk svarer til den viste procent?',
        showBoth: false,
      },
    },
    correct_answer: '1/10',
    answer_options: ['1/5', '1/10', '1/20', '2/10'],
    difficulty_level: 4,
    order_number: 2,
  },

  // Grade 6 - Lesson 26 (Advanced percentages)
  {
    lesson_id: 26,
    exercise_type: 'visual',
    question_text: 'Hvor mange procent er farvet?',
    question_data: {
      visualType: 'percentage_visual',
      metadata: {
        visualizationType: 'grid',
        percentage: 20,
        question: 'Hvor mange procent af felterne er farvet?',
        showBoth: false,
      },
    },
    correct_answer: '20%',
    answer_options: ['15%', '20%', '25%', '30%'],
    difficulty_level: 4,
    order_number: 1,
  },
  {
    lesson_id: 26,
    exercise_type: 'visual',
    question_text: 'Hvor mange procent er farvet?',
    question_data: {
      visualType: 'percentage_visual',
      metadata: {
        visualizationType: 'circle',
        percentage: 40,
        fraction: { numerator: 2, denominator: 5 },
        question: 'Hvor mange procent af cirklen er farvet?',
        showBoth: true,
      },
    },
    correct_answer: '40%',
    answer_options: ['30%', '35%', '40%', '45%'],
    difficulty_level: 4,
    order_number: 2,
  },

  // Grade 6 - Lesson 27 (Percentage calculations)
  {
    lesson_id: 27,
    exercise_type: 'visual',
    question_text: 'Hvor mange procent af bjælken mangler?',
    question_data: {
      visualType: 'percentage_visual',
      metadata: {
        visualizationType: 'bar',
        percentage: 65,
        question: 'Bjælken er fyldt 65%. Hvor mange procent mangler?',
        showBoth: false,
      },
    },
    correct_answer: '35%',
    answer_options: ['25%', '30%', '35%', '40%'],
    difficulty_level: 5,
    order_number: 1,
  },
  {
    lesson_id: 27,
    exercise_type: 'visual',
    question_text: 'Hvilken brøk svarer til den viste procent?',
    question_data: {
      visualType: 'percentage_visual',
      metadata: {
        visualizationType: 'grid',
        percentage: 60,
        fraction: { numerator: 3, denominator: 5 },
        question: 'Hvilken brøk svarer til den viste procent?',
        showBoth: false,
      },
    },
    correct_answer: '3/5',
    answer_options: ['1/2', '2/3', '3/5', '4/5'],
    difficulty_level: 5,
    order_number: 2,
  },

  // Grade 6 - Lesson 28 (Complex percentage understanding)
  {
    lesson_id: 28,
    exercise_type: 'visual',
    question_text: 'Hvor mange procent er farvet?',
    question_data: {
      visualType: 'percentage_visual',
      metadata: {
        visualizationType: 'grid',
        percentage: 35,
        question: 'Hvor mange procent af felterne er farvet?',
        showBoth: false,
      },
    },
    correct_answer: '35%',
    answer_options: ['30%', '33%', '35%', '40%'],
    difficulty_level: 5,
    order_number: 1,
  },
  {
    lesson_id: 28,
    exercise_type: 'visual',
    question_text: 'Hvor mange procent af cirklen er IKKE farvet?',
    question_data: {
      visualType: 'percentage_visual',
      metadata: {
        visualizationType: 'circle',
        percentage: 80,
        question: 'Cirklen er 80% farvet. Hvor mange procent er IKKE farvet?',
        showBoth: false,
      },
    },
    correct_answer: '20%',
    answer_options: ['10%', '15%', '20%', '25%'],
    difficulty_level: 5,
    order_number: 2,
  },
];

async function seedPercentageExercises() {
  console.log('🌱 Seeding percentage visual exercises...');

  try {
    const { data, error } = await supabase
      .from('exercises')
      .insert(exercises)
      .select();

    if (error) {
      console.error('❌ Error seeding exercises:', error);
      return;
    }

    console.log(`✅ Successfully seeded ${data.length} percentage visual exercises`);
    console.log('   - Grade 5: Basic recognition (2 exercises)');
    console.log('   - Grade 5: Common percentages (2 exercises)');
    console.log('   - Grade 6: Advanced percentages (2 exercises)');
    console.log('   - Grade 6: Percentage calculations (2 exercises)');
    console.log('   - Grade 6: Complex understanding (2 exercises)');
  } catch (err) {
    console.error('❌ Unexpected error:', err);
  }
}

seedPercentageExercises();

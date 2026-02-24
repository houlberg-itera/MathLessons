/**
 * Seed Data Analysis Exercises for Grade 6
 * Covers mean, median, mode, range, and graph interpretation
 */

import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY!;
const supabase = createClient(supabaseUrl, supabaseKey);

interface DataAnalysisExercise {
  lesson_id: number;
  exercise_type: 'visual';
  question_text: string;
  question_data: {
    visualType: 'data_analysis';
    metadata: {
      analysisType: 'mean' | 'median' | 'mode' | 'range' | 'read_value';
      graphType?: 'bar' | 'line' | 'table';
      title: string;
      question: string;
      data: Array<{
        label: string;
        value: number;
        color?: string;
      }>;
      highlightValue?: number;
    };
  };
  correct_answer: string;
  answer_options: string[];
  difficulty_level: number;
  order_number: number;
}

const exercises: DataAnalysisExercise[] = [
  // Grade 6 - Lesson 29 (Reading values from graphs)
  {
    lesson_id: 29,
    exercise_type: 'visual',
    question_text: 'Hvor mange point scorede holdet i uge 3?',
    question_data: {
      visualType: 'data_analysis',
      metadata: {
        analysisType: 'read_value',
        graphType: 'bar',
        title: 'Point scoret per uge',
        question: 'Hvor mange point scorede holdet i uge 3?',
        data: [
          { label: 'Uge 1', value: 12, color: 'bg-blue-400' },
          { label: 'Uge 2', value: 15, color: 'bg-blue-400' },
          { label: 'Uge 3', value: 18, color: 'bg-blue-400' },
          { label: 'Uge 4', value: 14, color: 'bg-blue-400' },
        ],
      },
    },
    correct_answer: '18',
    answer_options: ['14', '15', '18', '20'],
    difficulty_level: 4,
    order_number: 1,
  },
  {
    lesson_id: 29,
    exercise_type: 'visual',
    question_text: 'Hvilken uge havde flest point?',
    question_data: {
      visualType: 'data_analysis',
      metadata: {
        analysisType: 'read_value',
        graphType: 'line',
        title: 'Point over tid',
        question: 'Hvilken uge havde flest point?',
        data: [
          { label: 'Uge 1', value: 8 },
          { label: 'Uge 2', value: 12 },
          { label: 'Uge 3', value: 10 },
          { label: 'Uge 4', value: 15 },
        ],
      },
    },
    correct_answer: 'Uge 4',
    answer_options: ['Uge 1', 'Uge 2', 'Uge 3', 'Uge 4'],
    difficulty_level: 4,
    order_number: 2,
  },

  // Grade 6 - Lesson 30 (Mean/Average)
  {
    lesson_id: 30,
    exercise_type: 'visual',
    question_text: 'Hvad er gennemsnittet af tallene?',
    question_data: {
      visualType: 'data_analysis',
      metadata: {
        analysisType: 'mean',
        graphType: 'table',
        title: 'Karakterer i matematik',
        question: 'Hvad er gennemsnittet af karaktererne?',
        data: [
          { label: 'Prøve 1', value: 7 },
          { label: 'Prøve 2', value: 10 },
          { label: 'Prøve 3', value: 4 },
          { label: 'Prøve 4', value: 12 },
        ],
      },
    },
    correct_answer: '8,25',
    answer_options: ['7,5', '8', '8,25', '9'],
    difficulty_level: 5,
    order_number: 1,
  },
  {
    lesson_id: 30,
    exercise_type: 'visual',
    question_text: 'Hvad er gennemsnittet?',
    question_data: {
      visualType: 'data_analysis',
      metadata: {
        analysisType: 'mean',
        graphType: 'bar',
        title: 'Antal besøgende per dag',
        question: 'Hvad er gennemsnittet af besøgende per dag?',
        data: [
          { label: 'Mandag', value: 20, color: 'bg-green-400' },
          { label: 'Tirsdag', value: 25, color: 'bg-green-400' },
          { label: 'Onsdag', value: 30, color: 'bg-green-400' },
          { label: 'Torsdag', value: 25, color: 'bg-green-400' },
        ],
      },
    },
    correct_answer: '25',
    answer_options: ['22', '23', '25', '27'],
    difficulty_level: 5,
    order_number: 2,
  },

  // Grade 6 - Lesson 31 (Median)
  {
    lesson_id: 31,
    exercise_type: 'visual',
    question_text: 'Hvad er medianen?',
    question_data: {
      visualType: 'data_analysis',
      metadata: {
        analysisType: 'median',
        graphType: 'table',
        title: 'Point i konkurrence',
        question: 'Hvad er medianen (den midterste værdi)?',
        data: [
          { label: 'Person A', value: 15 },
          { label: 'Person B', value: 8 },
          { label: 'Person C', value: 12 },
          { label: 'Person D', value: 20 },
          { label: 'Person E', value: 10 },
        ],
      },
    },
    correct_answer: '12',
    answer_options: ['10', '11', '12', '13'],
    difficulty_level: 5,
    order_number: 1,
  },
  {
    lesson_id: 31,
    exercise_type: 'visual',
    question_text: 'Hvad er medianen?',
    question_data: {
      visualType: 'data_analysis',
      metadata: {
        analysisType: 'median',
        graphType: 'bar',
        title: 'Højde i cm',
        question: 'Hvad er medianen (den midterste højde)?',
        data: [
          { label: 'Anna', value: 150, color: 'bg-purple-400' },
          { label: 'Bo', value: 145, color: 'bg-purple-400' },
          { label: 'Clara', value: 155, color: 'bg-purple-400' },
          { label: 'David', value: 160, color: 'bg-purple-400' },
        ],
      },
    },
    correct_answer: '152,5',
    answer_options: ['150', '152,5', '155', '157,5'],
    difficulty_level: 5,
    order_number: 2,
  },

  // Grade 6 - Lesson 32 (Mode)
  {
    lesson_id: 32,
    exercise_type: 'visual',
    question_text: 'Hvad er typetallet?',
    question_data: {
      visualType: 'data_analysis',
      metadata: {
        analysisType: 'mode',
        graphType: 'table',
        title: 'Antal mål scoret',
        question: 'Hvad er typetallet (den mest almindelige værdi)?',
        data: [
          { label: 'Kamp 1', value: 2 },
          { label: 'Kamp 2', value: 3 },
          { label: 'Kamp 3', value: 2 },
          { label: 'Kamp 4', value: 1 },
          { label: 'Kamp 5', value: 2 },
        ],
      },
    },
    correct_answer: '2',
    answer_options: ['1', '2', '3', '2,5'],
    difficulty_level: 5,
    order_number: 1,
  },
  {
    lesson_id: 32,
    exercise_type: 'visual',
    question_text: 'Hvad er typetallet?',
    question_data: {
      visualType: 'data_analysis',
      metadata: {
        analysisType: 'mode',
        graphType: 'bar',
        title: 'Antal fejl per dag',
        question: 'Hvad er typetallet (den hyppigst forekommende værdi)?',
        data: [
          { label: 'Dag 1', value: 5, color: 'bg-red-400' },
          { label: 'Dag 2', value: 3, color: 'bg-red-400' },
          { label: 'Dag 3', value: 5, color: 'bg-red-400' },
          { label: 'Dag 4', value: 4, color: 'bg-red-400' },
          { label: 'Dag 5', value: 5, color: 'bg-red-400' },
        ],
      },
    },
    correct_answer: '5',
    answer_options: ['3', '4', '5', '4,4'],
    difficulty_level: 5,
    order_number: 2,
  },

  // Grade 6 - Lesson 33 (Range)
  {
    lesson_id: 33,
    exercise_type: 'visual',
    question_text: 'Hvad er variationsbredden?',
    question_data: {
      visualType: 'data_analysis',
      metadata: {
        analysisType: 'range',
        graphType: 'table',
        title: 'Temperatur i grader',
        question: 'Hvad er variationsbredden (højeste minus laveste)?',
        data: [
          { label: 'Mandag', value: 18 },
          { label: 'Tirsdag', value: 22 },
          { label: 'Onsdag', value: 15 },
          { label: 'Torsdag', value: 25 },
          { label: 'Fredag', value: 20 },
        ],
      },
    },
    correct_answer: '10',
    answer_options: ['8', '9', '10', '12'],
    difficulty_level: 5,
    order_number: 1,
  },
  {
    lesson_id: 33,
    exercise_type: 'visual',
    question_text: 'Hvad er variationsbredden?',
    question_data: {
      visualType: 'data_analysis',
      metadata: {
        analysisType: 'range',
        graphType: 'bar',
        title: 'Point i quiz',
        question: 'Hvad er variationsbredden af point?',
        data: [
          { label: 'Runde 1', value: 30, color: 'bg-yellow-400' },
          { label: 'Runde 2', value: 45, color: 'bg-yellow-400' },
          { label: 'Runde 3', value: 38, color: 'bg-yellow-400' },
          { label: 'Runde 4', value: 50, color: 'bg-yellow-400' },
        ],
      },
    },
    correct_answer: '20',
    answer_options: ['15', '18', '20', '25'],
    difficulty_level: 5,
    order_number: 2,
  },
];

async function seedDataAnalysisExercises() {
  console.log('🌱 Seeding data analysis exercises...');

  try {
    const { data, error } = await supabase
      .from('exercises')
      .insert(exercises)
      .select();

    if (error) {
      console.error('❌ Error seeding exercises:', error);
      return;
    }

    console.log(`✅ Successfully seeded ${data.length} data analysis exercises`);
    console.log('   - Lesson 29: Reading values from graphs (2 exercises)');
    console.log('   - Lesson 30: Mean/Average (2 exercises)');
    console.log('   - Lesson 31: Median (2 exercises)');
    console.log('   - Lesson 32: Mode (2 exercises)');
    console.log('   - Lesson 33: Range (2 exercises)');
  } catch (err) {
    console.error('❌ Unexpected error:', err);
  }
}

seedDataAnalysisExercises();

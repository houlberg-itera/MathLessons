/**
 * Seed Simple Data Graph Exercises for Grades 2-3
 * Covers basic bar charts and pictographs for informal statistics
 */

import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY!;
const supabase = createClient(supabaseUrl, supabaseKey);

interface DataGraphExercise {
  lesson_id: number;
  exercise_type: 'visual';
  question_text: string;
  question_data: {
    visualType: 'simple_data_graph';
    metadata: {
      graphType: 'bar' | 'pictograph';
      title: string;
      question: string;
      categories: Array<{
        name: string;
        value: number;
        color?: string;
        emoji?: string;
      }>;
      yAxisLabel?: string;
    };
  };
  correct_answer: string;
  answer_options: string[];
  difficulty_level: number;
  order_number: number;
}

const exercises: DataGraphExercise[] = [
  // Grade 2 - Lesson 14 (Simple counting from pictograph)
  {
    lesson_id: 14,
    exercise_type: 'visual',
    question_text: 'Hvor mange æbler er der?',
    question_data: {
      visualType: 'simple_data_graph',
      metadata: {
        graphType: 'pictograph',
        title: 'Frugt i kurven',
        question: 'Hvor mange æbler er der?',
        categories: [
          { name: 'Æbler', value: 5, emoji: '🍎' },
          { name: 'Bananer', value: 3, emoji: '🍌' },
          { name: 'Appelsiner', value: 4, emoji: '🍊' },
        ],
      },
    },
    correct_answer: '5',
    answer_options: ['3', '4', '5', '6'],
    difficulty_level: 1,
    order_number: 1,
  },
  {
    lesson_id: 14,
    exercise_type: 'visual',
    question_text: 'Hvilken frugt er der flest af?',
    question_data: {
      visualType: 'simple_data_graph',
      metadata: {
        graphType: 'pictograph',
        title: 'Frugt i skålen',
        question: 'Hvilken frugt er der flest af?',
        categories: [
          { name: 'Jordbær', value: 8, emoji: '🍓' },
          { name: 'Druer', value: 6, emoji: '🍇' },
          { name: 'Kirsebær', value: 4, emoji: '🍒' },
        ],
      },
    },
    correct_answer: 'Jordbær',
    answer_options: ['Jordbær', 'Druer', 'Kirsebær'],
    difficulty_level: 1,
    order_number: 2,
  },

  // Grade 2 - Lesson 15 (Bar charts)
  {
    lesson_id: 15,
    exercise_type: 'visual',
    question_text: 'Hvor mange børn kan lide hunde?',
    question_data: {
      visualType: 'simple_data_graph',
      metadata: {
        graphType: 'bar',
        title: 'Klassens yndlingsdyr',
        question: 'Hvor mange børn kan lide hunde?',
        categories: [
          { name: 'Hunde', value: 12, emoji: '🐕', color: 'bg-blue-400' },
          { name: 'Katte', value: 8, emoji: '🐈', color: 'bg-green-400' },
          { name: 'Kaniner', value: 5, emoji: '🐰', color: 'bg-yellow-400' },
        ],
        yAxisLabel: 'Antal børn',
      },
    },
    correct_answer: '12',
    answer_options: ['8', '10', '12', '15'],
    difficulty_level: 2,
    order_number: 1,
  },
  {
    lesson_id: 15,
    exercise_type: 'visual',
    question_text: 'Hvilket yndlingsdyr har færrest stemmer?',
    question_data: {
      visualType: 'simple_data_graph',
      metadata: {
        graphType: 'bar',
        title: 'Klassens yndlingsdyr',
        question: 'Hvilket yndlingsdyr har færrest stemmer?',
        categories: [
          { name: 'Hunde', value: 12, emoji: '🐕', color: 'bg-blue-400' },
          { name: 'Katte', value: 8, emoji: '🐈', color: 'bg-green-400' },
          { name: 'Kaniner', value: 5, emoji: '🐰', color: 'bg-yellow-400' },
        ],
        yAxisLabel: 'Antal børn',
      },
    },
    correct_answer: 'Kaniner',
    answer_options: ['Hunde', 'Katte', 'Kaniner'],
    difficulty_level: 2,
    order_number: 2,
  },

  // Grade 3 - Lesson 20 (Comparing differences)
  {
    lesson_id: 20,
    exercise_type: 'visual',
    question_text: 'Hvor mange flere elsker sommer end vinter?',
    question_data: {
      visualType: 'simple_data_graph',
      metadata: {
        graphType: 'bar',
        title: 'Klassens yndlingsårstid',
        question: 'Hvor mange flere elsker sommer end vinter?',
        categories: [
          { name: 'Sommer', value: 15, emoji: '☀️', color: 'bg-yellow-400' },
          { name: 'Vinter', value: 7, emoji: '❄️', color: 'bg-blue-400' },
          { name: 'Forår', value: 5, emoji: '🌸', color: 'bg-pink-400' },
          { name: 'Efterår', value: 3, emoji: '🍂', color: 'bg-red-400' },
        ],
        yAxisLabel: 'Antal børn',
      },
    },
    correct_answer: '8',
    answer_options: ['5', '7', '8', '10'],
    difficulty_level: 3,
    order_number: 1,
  },
  {
    lesson_id: 20,
    exercise_type: 'visual',
    question_text: 'Hvor mange stemmer er der i alt?',
    question_data: {
      visualType: 'simple_data_graph',
      metadata: {
        graphType: 'bar',
        title: 'Favoritfrugt',
        question: 'Hvor mange stemmer er der i alt?',
        categories: [
          { name: 'Æble', value: 6, emoji: '🍎', color: 'bg-red-400' },
          { name: 'Banan', value: 9, emoji: '🍌', color: 'bg-yellow-400' },
          { name: 'Appelsin', value: 5, emoji: '🍊', color: 'bg-orange-400' },
        ],
        yAxisLabel: 'Antal stemmer',
      },
    },
    correct_answer: '20',
    answer_options: ['15', '18', '20', '22'],
    difficulty_level: 3,
    order_number: 2,
  },

  // Grade 3 - Lesson 21 (More complex comparisons)
  {
    lesson_id: 21,
    exercise_type: 'visual',
    question_text: 'Hvilken farve er dobbelt så populær som gul?',
    question_data: {
      visualType: 'simple_data_graph',
      metadata: {
        graphType: 'bar',
        title: 'Klassens yndlingsfarve',
        question: 'Hvilken farve er dobbelt så populær som gul?',
        categories: [
          { name: 'Rød', value: 8, color: 'bg-red-400' },
          { name: 'Blå', value: 10, color: 'bg-blue-400' },
          { name: 'Gul', value: 4, color: 'bg-yellow-400' },
          { name: 'Grøn', value: 6, color: 'bg-green-400' },
        ],
        yAxisLabel: 'Antal børn',
      },
    },
    correct_answer: 'Rød',
    answer_options: ['Rød', 'Blå', 'Grøn'],
    difficulty_level: 4,
    order_number: 1,
  },
  {
    lesson_id: 21,
    exercise_type: 'visual',
    question_text: 'Hvor mange flere elsker bold end svømning?',
    question_data: {
      visualType: 'simple_data_graph',
      metadata: {
        graphType: 'pictograph',
        title: 'Yndlingssport',
        question: 'Hvor mange flere elsker bold end svømning?',
        categories: [
          { name: 'Fodbold', value: 14, emoji: '⚽' },
          { name: 'Svømning', value: 9, emoji: '🏊' },
          { name: 'Cykling', value: 7, emoji: '🚴' },
        ],
      },
    },
    correct_answer: '5',
    answer_options: ['3', '4', '5', '6'],
    difficulty_level: 4,
    order_number: 2,
  },
];

async function seedDataGraphExercises() {
  console.log('🌱 Seeding simple data graph exercises...');

  try {
    const { data, error } = await supabase
      .from('exercises')
      .insert(exercises)
      .select();

    if (error) {
      console.error('❌ Error seeding exercises:', error);
      return;
    }

    console.log(`✅ Successfully seeded ${data.length} simple data graph exercises`);
    console.log('   - Grade 2: Pictographs (2 exercises)');
    console.log('   - Grade 2: Simple bar charts (2 exercises)');
    console.log('   - Grade 3: Comparing differences (2 exercises)');
    console.log('   - Grade 3: Complex comparisons (2 exercises)');
  } catch (err) {
    console.error('❌ Unexpected error:', err);
  }
}

seedDataGraphExercises();

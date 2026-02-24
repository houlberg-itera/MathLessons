/**
 * Seed Measurement Comparison Exercises for Grades 1-3
 * Covers weight, volume, and length comparisons
 */

import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY!;
const supabase = createClient(supabaseUrl, supabaseKey);

interface MeasurementExercise {
  lesson_id: number;
  exercise_type: 'visual';
  question_text: string;
  question_data: {
    visualType: 'measurement_comparison';
    metadata: {
      measurementType: 'weight' | 'volume' | 'length';
      items: Array<{
        name: string;
        value: number;
        unit: string;
        emoji?: string;
      }>;
      question: string;
    };
  };
  correct_answer: string;
  answer_options: string[];
  difficulty_level: number;
  order_number: number;
}

const exercises: MeasurementExercise[] = [
  // Grade 1 - Lesson 3 (Weight comparisons with familiar objects)
  {
    lesson_id: 3,
    exercise_type: 'visual',
    question_text: 'Hvad vejer mest?',
    question_data: {
      visualType: 'measurement_comparison',
      metadata: {
        measurementType: 'weight',
        items: [
          { name: 'Æble', value: 200, unit: 'g', emoji: '🍎' },
          { name: 'Banan', value: 150, unit: 'g', emoji: '🍌' },
        ],
        question: 'Hvad vejer mest?',
      },
    },
    correct_answer: 'Æble',
    answer_options: ['Æble', 'Banan', 'De vejer det samme'],
    difficulty_level: 1,
    order_number: 1,
  },
  {
    lesson_id: 3,
    exercise_type: 'visual',
    question_text: 'Hvilken vugger mindst?',
    question_data: {
      visualType: 'measurement_comparison',
      metadata: {
        measurementType: 'weight',
        items: [
          { name: 'Bog', value: 500, unit: 'g', emoji: '📚' },
          { name: 'Blyant', value: 10, unit: 'g', emoji: '✏️' },
          { name: 'Nøgle', value: 25, unit: 'g', emoji: '🔑' },
        ],
        question: 'Hvilken ting vejer mindst?',
      },
    },
    correct_answer: 'Blyant',
    answer_options: ['Bog', 'Blyant', 'Nøgle'],
    difficulty_level: 1,
    order_number: 2,
  },

  // Grade 2 - Lesson 15 (Volume comparisons)
  {
    lesson_id: 15,
    exercise_type: 'visual',
    question_text: 'Hvilken beholder rummer mest vand?',
    question_data: {
      visualType: 'measurement_comparison',
      metadata: {
        measurementType: 'volume',
        items: [
          { name: 'Kop', value: 250, unit: 'ml', emoji: '☕' },
          { name: 'Flaske', value: 500, unit: 'ml', emoji: '🍼' },
          { name: 'Kande', value: 1000, unit: 'ml', emoji: '🫗' },
        ],
        question: 'Hvilken beholder rummer mest vand?',
      },
    },
    correct_answer: 'Kande',
    answer_options: ['Kop', 'Flaske', 'Kande'],
    difficulty_level: 2,
    order_number: 1,
  },
  {
    lesson_id: 15,
    exercise_type: 'visual',
    question_text: 'Hvilket glas indeholder mindst saft?',
    question_data: {
      visualType: 'measurement_comparison',
      metadata: {
        measurementType: 'volume',
        items: [
          { name: 'Glas A', value: 200, unit: 'ml', emoji: '🥤' },
          { name: 'Glas B', value: 150, unit: 'ml', emoji: '🥤' },
        ],
        question: 'Hvilket glas indeholder mindst saft?',
      },
    },
    correct_answer: 'Glas B',
    answer_options: ['Glas A', 'Glas B', 'De indeholder det samme'],
    difficulty_level: 2,
    order_number: 2,
  },

  // Grade 3 - Lesson 21 (Length comparisons with metric units)
  {
    lesson_id: 21,
    exercise_type: 'visual',
    question_text: 'Hvad er længst?',
    question_data: {
      visualType: 'measurement_comparison',
      metadata: {
        measurementType: 'length',
        items: [
          { name: 'Lineal', value: 30, unit: 'cm', emoji: '📏' },
          { name: 'Pen', value: 15, unit: 'cm', emoji: '🖊️' },
          { name: 'Blyant', value: 20, unit: 'cm', emoji: '✏️' },
        ],
        question: 'Hvad er længst?',
      },
    },
    correct_answer: 'Lineal',
    answer_options: ['Lineal', 'Pen', 'Blyant'],
    difficulty_level: 3,
    order_number: 1,
  },
  {
    lesson_id: 21,
    exercise_type: 'visual',
    question_text: 'Hvilket insekt er kortest?',
    question_data: {
      visualType: 'measurement_comparison',
      metadata: {
        measurementType: 'length',
        items: [
          { name: 'Sommerfugl', value: 8, unit: 'cm', emoji: '🦋' },
          { name: 'Myg', value: 1, unit: 'cm', emoji: '🦟' },
          { name: 'Bi', value: 2, unit: 'cm', emoji: '🐝' },
        ],
        question: 'Hvilket insekt er kortest?',
      },
    },
    correct_answer: 'Myg',
    answer_options: ['Sommerfugl', 'Myg', 'Bi'],
    difficulty_level: 3,
    order_number: 2,
  },

  // Grade 3 - Lesson 22 (Mixed units - conversions)
  {
    lesson_id: 22,
    exercise_type: 'visual',
    question_text: 'Hvad vejer mest?',
    question_data: {
      visualType: 'measurement_comparison',
      metadata: {
        measurementType: 'weight',
        items: [
          { name: 'Pakke A', value: 1, unit: 'kg', emoji: '📦' },
          { name: 'Pakke B', value: 800, unit: 'g', emoji: '📦' },
          { name: 'Pakke C', value: 1200, unit: 'g', emoji: '📦' },
        ],
        question: 'Hvad vejer mest? (Husk: 1 kg = 1000 g)',
      },
    },
    correct_answer: 'Pakke C',
    answer_options: ['Pakke A', 'Pakke B', 'Pakke C'],
    difficulty_level: 4,
    order_number: 1,
  },
  {
    lesson_id: 22,
    exercise_type: 'visual',
    question_text: 'Hvilken beholder rummer mindst?',
    question_data: {
      visualType: 'measurement_comparison',
      metadata: {
        measurementType: 'volume',
        items: [
          { name: 'Spand A', value: 2, unit: 'L', emoji: '🪣' },
          { name: 'Spand B', value: 1500, unit: 'ml', emoji: '🪣' },
          { name: 'Spand C', value: 2500, unit: 'ml', emoji: '🪣' },
        ],
        question: 'Hvilken beholder rummer mindst? (Husk: 1 L = 1000 ml)',
      },
    },
    correct_answer: 'Spand B',
    answer_options: ['Spand A', 'Spand B', 'Spand C'],
    difficulty_level: 4,
    order_number: 2,
  },
];

async function seedMeasurementExercises() {
  console.log('🌱 Seeding measurement comparison exercises...');

  try {
    const { data, error } = await supabase
      .from('exercises')
      .insert(exercises)
      .select();

    if (error) {
      console.error('❌ Error seeding exercises:', error);
      return;
    }

    console.log(`✅ Successfully seeded ${data.length} measurement comparison exercises`);
    console.log('   - Grade 1: Weight comparisons (2 exercises)');
    console.log('   - Grade 2: Volume comparisons (2 exercises)');
    console.log('   - Grade 3: Length comparisons (2 exercises)');
    console.log('   - Grade 3: Mixed units with conversions (2 exercises)');
  } catch (err) {
    console.error('❌ Unexpected error:', err);
  }
}

seedMeasurementExercises();

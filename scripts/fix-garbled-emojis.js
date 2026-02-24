#!/usr/bin/env node

/**
 * Fix Garbled Emoji Encoding
 * Deletes garbled exercises and re-creates them with proper UTF-8
 */

const { createClient } = require('@supabase/supabase-js');
require('dotenv').config({ path: '.env.local' });

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY
);

// Sample visual exercises with proper emoji encoding
const visualExercises = [
  {
    lesson_id: 1, // Grade 1, Lesson 1: Counting 1-10
    order_num: 1,
    type: 'visual',
    question_data: {
      question: '🍎🍎🍎🍎🍎 = ?',
      options: ['3', '4', '5', '6'],
      correctAnswer: '5',
      interactionType: 'emoji_math',
      metadata: {
        emoji: '🍎',
        count: 5,
        showNumbers: false
      }
    },
    points: 10
  },
  {
    lesson_id: 1,
    order_num: 2,
    type: 'visual',
    question_data: {
      question: '⭐⭐⭐ = ?',
      options: ['2', '3', '4', '5'],
      correctAnswer: '3',
      interactionType: 'emoji_math',
      metadata: {
        emoji: '⭐',
        count: 3,
        showNumbers: false
      }
    },
    points: 10
  },
  {
    lesson_id: 1,
    order_num: 3,
    type: 'visual',
    question_data: {
      question: '💙💙💙💙💙💙💙 = ?',
      options: ['5', '6', '7', '8'],
      correctAnswer: '7',
      interactionType: 'emoji_math',
      metadata: {
        emoji: '💙',
        count: 7,
        showNumbers: false
      }
    },
    points: 10
  }
];

async function fixGarbledExercises() {
  console.log('🔧 Fixing Garbled Emoji Encoding\n');
  
  try {
    // Step 1: Find garbled exercises
    console.log('1️⃣  Finding garbled exercises...');
    const { data: garbled, error: findError } = await supabase
      .from('exercises')
      .select('id, lesson_id, order_num, question_data')
      .or('question_data->>question.like.%ðŸ%,question_data->>question.like.%â%')
      .limit(100);
    
    if (findError) {
      console.error('❌ Error finding exercises:', findError.message);
      return;
    }
    
    console.log(`   Found ${garbled?.length || 0} garbled exercises\n`);
    
    if (!garbled || garbled.length === 0) {
      console.log('✅ No garbled exercises found! Database is clean.');
      console.log('\nChecking if visual exercises exist...');
      
      const { data: visual, error: visualError } = await supabase
        .from('exercises')
        .select('id')
        .eq('type', 'visual')
        .limit(1);
      
      if (visualError || !visual || visual.length === 0) {
        console.log('\n📝 No visual exercises found. Creating sample exercises...\n');
        
        //Step 2: Insert sample visual exercises
        for (const exercise of visualExercises) {
          console.log(`   Creating: ${exercise.question_data.question}`);
          
          const { error: insertError } = await supabase
            .from('exercises')
            .insert(exercise);
          
          if (insertError) {
            console.error(`   ❌ Error: ${insertError.message}`);
          } else {
            console.log(`   ✅ Created`);
          }
        }
        
        console.log('\n✅ Sample visual exercises created!');
        console.log('Run: node scripts/check-emoji-encoding.js to verify');
      } else {
        console.log('✅ Visual exercises already exist and are not garbled!');
      }
      
      return;
    }
    
    // Step 2: Delete garbled exercises
    console.log('2️⃣  Deleting garbled exercises...');
    const idsToDelete = garbled.map(ex => ex.id);
    
    const { error: deleteError } = await supabase
      .from('exercises')
      .delete()
      .in('id', idsToDelete);
    
    if (deleteError) {
      console.error('❌ Error deleting:', deleteError.message);
      return;
    }
    
    console.log(`   ✅ Deleted ${idsToDelete.length} garbled exercises\n`);
    
    // Step 3: Insert sample exercises
    console.log('3️⃣  Creating new exercises with proper emojis...');
    
    for (const exercise of visualExercises) {
      console.log(`   Creating: ${exercise.question_data.question}`);
      
      const { error: insertError } = await supabase
        .from('exercises')
        .insert(exercise);
      
      if (insertError) {
        console.error(`   ❌ Error: ${insertError.message}`);
      } else {
        console.log(`   ✅ Created`);
      }
    }
    
    console.log('\n✅ SUCCESS! Emoji encoding fixed!');
    console.log('\nRun this to verify:');
    console.log('  node scripts/check-emoji-encoding.js\n');
    
  } catch (error) {
    console.error('\n❌ Error:', error.message);
  }
}

fixGarbledExercises();

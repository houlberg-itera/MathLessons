#!/usr/bin/env node

/**
 * Check Migration Status
 * Verify if visual exercise migrations have been applied
 */

const { createClient } = require('@supabase/supabase-js');
const fs = require('fs');
const path = require('path');

// Load environment variables
const envPath = path.join(__dirname, '..', '.env.local');
const envContent = fs.readFileSync(envPath, 'utf8');

let supabaseUrl = null;
let serviceRoleKey = null;

envContent.split('\n').forEach(line => {
  if (line.startsWith('NEXT_PUBLIC_SUPABASE_URL=')) {
    supabaseUrl = line.split('=')[1].trim();
  }
  if (line.startsWith('SUPABASE_SERVICE_ROLE_KEY=')) {
    serviceRoleKey = line.split('=')[1].trim();
  }
});

if (!supabaseUrl || !serviceRoleKey) {
  console.error('❌ Missing Supabase credentials');
  process.exit(1);
}

// Create Supabase client
const supabase = createClient(supabaseUrl, serviceRoleKey, {
  auth: {
    autoRefreshToken: false,
    persistSession: false
  }
});

async function checkStatus() {
  console.log('🔍 Checking Visual Exercise Migration Status\n');
  console.log('=' .repeat(60));
  
  try {
    // Try to fetch exercises with visual_mode column
    const { data: exercises, error } = await supabase
      .from('exercises')
      .select('id, visual_mode, visual_config, lesson_id')
      .limit(10);
    
    if (error) {
      console.log('❌ Error querying exercises:', error.message);
      
      if (error.message.includes('visual_mode') || error.message.includes('column')) {
        console.log('\n📋 STATUS: Migrations NOT applied');
        console.log('   The visual_mode column does not exist yet.\n');
        return { migrated: false, error: error.message };
      }
      
      throw error;
    }
    
    // Check if visual_mode column exists
    const hasVisualMode = exercises.length > 0 && exercises[0].hasOwnProperty('visual_mode');
    const hasVisualConfig = exercises.length > 0 && exercises[0].hasOwnProperty('visual_config');
    
    if (!hasVisualMode || !hasVisualConfig) {
      console.log('📋 STATUS: Migrations NOT applied');
      console.log('   Required columns are missing.\n');
      return { migrated: false };
    }
    
    // Count visual exercises
    const visualCount = exercises.filter(e => e.visual_mode === true).length;
    
    console.log('✅ STATUS: Migrations APPLIED\n');
    console.log('📊 Sample Data:');
    console.log(`   Total exercises sampled: ${exercises.length}`);
    console.log(`   Visual exercises: ${visualCount}`);
    console.log(`   Columns found: visual_mode ✓, visual_config ✓\n`);
    
    // Get detailed stats
    const { data: allExercises, error: allError } = await supabase
      .from('exercises')
      .select('id, visual_mode, lesson_id');
    
    if (allExercises && !allError) {
      const totalVisual = allExercises.filter(e => e.visual_mode === true).length;
      console.log('   Total exercises in database: ' + allExercises.length);
      console.log(`   Total visual exercises: ${totalVisual} (${((totalVisual/allExercises.length)*100).toFixed(1)}%)\n`);
      
      // Get lessons to show by grade
      const { data: lessons } = await supabase
        .from('lessons')
        .select('id, grade_level, title');
      
      if (lessons) {
        const lessonMap = {};
        lessons.forEach(l => lessonMap[l.id] = l);
        
        const byGrade = {};
        allExercises.forEach(e => {
          const lesson = lessonMap[e.lesson_id];
          if (lesson) {
            const grade = lesson.grade_level;
            if (!byGrade[grade]) byGrade[grade] = { total: 0, visual: 0 };
            byGrade[grade].total++;
            if (e.visual_mode) byGrade[grade].visual++;
          }
        });
        
        console.log('   By Grade:');
        Object.keys(byGrade).sort((a, b) => a - b).forEach(grade => {
          const stats = byGrade[grade];
          const pct = ((stats.visual / stats.total) * 100).toFixed(1);
          console.log(`   Grade ${grade}: ${stats.visual}/${stats.total} visual (${pct}%)`);
        });
        console.log('');
      }
    }
    
    // Show sample visual exercises
    const { data: samples, error: sampleError } = await supabase
      .from('exercises')
      .select('id, question_data, visual_mode, visual_config, lesson_id')
      .eq('visual_mode', true)
      .limit(3);
    
    if (samples && samples.length > 0) {
      console.log('📝 Sample Visual Exercises:\n');
      
      const { data: lessons } = await supabase
        .from('lessons')
        .select('id, grade_level, title')
        .in('id', samples.map(s => s.lesson_id));
      
      const lessonMap = {};
      if (lessons) lessons.forEach(l => lessonMap[l.id] = l);
      
      samples.forEach((ex, idx) => {
        const lesson = lessonMap[ex.lesson_id];
        console.log(`   ${idx + 1}. ${lesson ? `Grade ${lesson.grade_level}: ${lesson.title}` : `Exercise ${ex.id}`}`);
        console.log(`      Question: ${ex.question_data?.question || 'N/A'}`);
        if (ex.visual_config?.emoji) {
          console.log(`      Emoji: ${ex.visual_config.emoji} ${ex.visual_config.topicEmoji || ''}`);
        }
        console.log('');
      });
    }
    
    return { migrated: true, totalVisual, total: allExercises?.length || 0 };
    
  } catch (err) {
    console.log('❌ Error:', err.message);
    return { migrated: false, error: err.message };
  }
}

async function main() {
  const result = await checkStatus();
  
  console.log('=' .repeat(60));
  
  if (!result.migrated) {
    console.log('\n🚨 ACTION REQUIRED: Migrations need to be executed\n');
    console.log('📋 Execute migrations using ONE of these methods:\n');
    console.log('METHOD 1: Supabase Dashboard (Recommended)');
    console.log('   1. Open: https://supabase.com/dashboard/project/vvrcgroxipwgpoghkdrs/sql/new');
    console.log('   2. Open file: combined_visual_migrations.sql');
    console.log('   3. Copy all content and paste into SQL Editor');
    console.log('   4. Click "Run"\n');
    console.log('METHOD 2: Node.js with Database Password');
    console.log('   1. Run: node scripts/execute-migrations.js');
    console.log('   2. Enter your database password when prompted');
    console.log('   3. Wait for completion\n');
  } else {
    console.log('\n✅ Visual exercise system is ready!');
    console.log(`   ${result.totalVisual} out of ${result.total} exercises are visual\n`);
  }
  
  console.log('=' .repeat(60));
  console.log('');
}

main().catch(err => {
  console.error('\n❌ Fatal error:', err.message);
  process.exit(1);
});

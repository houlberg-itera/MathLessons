#!/usr/bin/env node

/**
 * Visual Exercise Migration Runner
 * Executes database migrations for visual exercise redesign
 */

const { Client } = require('pg');
const fs = require('fs');
const path = require('path');

// Load environment variables
const envPath = path.join(__dirname, '..', '.env.local');
const envContent = fs.readFileSync(envPath, 'utf8');

// Parse DATABASE_URL from .env.local
let databaseUrl = null;
envContent.split('\n').forEach(line => {
  if (line.startsWith('DATABASE_URL=')) {
    databaseUrl = line.split('=')[1].trim();
  }
});

if (!databaseUrl || databaseUrl.includes('[YOUR-PASSWORD]')) {
  console.error('❌ DATABASE_URL not configured in .env.local');
  console.error('   Please replace [YOUR-PASSWORD] with your actual Supabase database password');
  console.error('   Find it in: Supabase Dashboard > Settings > Database > Connection String');
  process.exit(1);
}

// Create PostgreSQL client
const client = new Client({
  connectionString: databaseUrl,
  ssl: {
    rejectUnauthorized: false
  }
});

// Migration files in order
const MIGRATIONS = [
  {
    name: 'Schema Migration - Add visual_mode columns',
    file: 'supabase/migrations/004_visual_exercises.sql',
    required: true
  },
  {
    name: 'Grade 1 Visual Conversion',
    file: 'supabase/update_grade1_visual.sql',
    required: true
  },
  {
    name: 'Grade 3 Visual Conversion',
    file: 'supabase/update_grade3_visual.sql',
    required: true
  },
  {
    name: 'Visual Exercise Examples',
    file: 'supabase/seed_visual_examples.sql',
    required: false
  }
];

async function checkMigrationStatus() {
  console.log('🔍 Checking current database state...\n');
  
  try {
    const result = await client.query(`
      SELECT column_name 
      FROM information_schema.columns 
      WHERE table_name = 'exercises' 
      AND column_name IN ('visual_mode', 'visual_config')
      ORDER BY column_name;
    `);

    return {
      migrated: result.rows.length >= 2,
      columns: result.rows.map(row => row.column_name)
    };
  } catch (err) {
    console.log('⚠️  Could not check migration status:', err.message);
    return { migrated: false, columns: [] };
  }
}

async function executeSQLFile(filePath, migrationName) {
  const absolutePath = path.join(__dirname, '..', filePath);
  
  if (!fs.existsSync(absolutePath)) {
    throw new Error(`File not found: ${filePath}`);
  }

  const sql = fs.readFileSync(absolutePath, 'utf8');
  
  console.log(`\n📄 Executing: ${migrationName}`);
  console.log(`   File: ${filePath}`);
  console.log(`   Size: ${sql.length} characters`);
  
  try {
    // Execute the raw SQL
    await client.query(sql);
    console.log('   ✅ SUCCESS');
    return { success: true, error: null };
  } catch (err) {
    console.log('   ❌ FAILED:', err.message);
    return { success: false, error: err.message };
  }
}

async function executeSQL(sql) {
  // This function is no longer needed with direct pg client
  return await client.query(sql);
}

async function runMigrations() {
  console.log('🚀 Visual Exercise Migration Runner\n');
  console.log('=' .repeat(60));
  
  // Connect to database
  console.log('📡 Connecting to Supabase database...');
  try {
    await client.connect();
    console.log('✅ Connected successfully\n');
  } catch (err) {
    console.error('❌ Connection failed:', err.message);
    console.error('\n💡 Make sure DATABASE_URL in .env.local has the correct password');
    throw err;
  }
  
  // Check current status
  const status = await checkMigrationStatus();
  
  console.log('📋 Current Database Status:');
  console.log('   Visual columns:', status.columns.length > 0 ? status.columns.join(', ') : 'none found');
  console.log('   Already migrated:', status.migrated ? 'YES ✓' : 'NO');
  
  if (status.migrated) {
    console.log('\n⚠️  Migrations appear to be already applied!');
    console.log('   The database already has visual_mode and visual_config columns.');
    console.log('\n   Continue anyway? This will re-run all migrations.');
    console.log('   (Some migrations are idempotent and safe to re-run)\n');
    // For automation, we'll continue anyway
  }
  
  console.log('\n' + '='.repeat(60));
  console.log('📥 Executing migrations...\n');
  
  const results = [];
  
  for (let i = 0; i < MIGRATIONS.length; i++) {
    const migration = MIGRATIONS[i];
    const result = await executeSQLFile(migration.file, migration.name);
    results.push({ ...migration, ...result });
    
    if (!result.success && migration.required) {
      console.log('\n❌ Required migration failed. Stopping.');
      break;
    }
    
    // Small delay between migrations
    await new Promise(resolve => setTimeout(resolve, 500));
  }
  
  return results;
}

async function validateMigrations() {
  console.log('\n' + '='.repeat(60));
  console.log('🔍 Validating migrations...\n');
  
  try {
    // Count exercises by visual_mode
    const countResult = await client.query(`
      SELECT 
        COUNT(*) as total_exercises,
        COUNT(CASE WHEN visual_mode = true THEN 1 END) as visual_exercises
      FROM exercises
    `);
    
    const { total_exercises, visual_exercises } = countResult.rows[0];
    
    // Count by grade
    const gradeResult = await client.query(`
      SELECT 
        l.grade_level,
        COUNT(e.id) as total_exercises,
        COUNT(CASE WHEN e.visual_mode = true THEN 1 END) as visual_exercises
      FROM exercises e
      JOIN lessons l ON e.lesson_id = l.id
      GROUP BY l.grade_level
      ORDER BY l.grade_level
    `);
    
    console.log('📊 Database Statistics:');
    console.log(`   Total exercises: ${total_exercises}`);
    console.log(`   Visual exercises: ${visual_exercises} (${((visual_exercises/total_exercises)*100).toFixed(1)}%)\n`);
    
    console.log('   By Grade:');
    gradeResult.rows.forEach(row => {
      const pct = row.total_exercises > 0 
        ? ((row.visual_exercises/row.total_exercises)*100).toFixed(1)
        : '0.0';
      console.log(`   Grade ${row.grade_level}: ${row.visual_exercises}/${row.total_exercises} visual (${pct}%)`);
    });
    
    // Show sample visual exercises
    console.log('\n📝 Sample Visual Exercises:\n');
    const sampleResult = await client.query(`
      SELECT 
        l.grade_level,
        l.title as lesson_title,
        e.order_num,
        e.question_data->>'question' as question,
        e.visual_config->>'emoji' as emoji,
        e.visual_config->>'topicEmoji' as topic_emoji
      FROM exercises e
      JOIN lessons l ON e.lesson_id = l.id
      WHERE e.visual_mode = true
      ORDER BY l.grade_level, e.lesson_id, e.order_num
      LIMIT 5
    `);
    
    sampleResult.rows.forEach((row, idx) => {
      console.log(`   ${idx + 1}. Grade ${row.grade_level} - ${row.lesson_title}`);
      console.log(`      Question: ${row.question}`);
      if (row.emoji) console.log(`      Emoji: ${row.emoji} ${row.topic_emoji || ''}`);
      console.log('');
    });
    
    return {
      total: parseInt(total_exercises),
      visual: parseInt(visual_exercises),
      byGrade: gradeResult.rows
    };
    
  } catch (err) {
    console.log('⚠️  Validation error:', err.message);
    return null;
  }
}

// Main execution
(async () => {
  try {
    const migrationResults = await runMigrations();
    const validationStats = await validateMigrations();
    
    console.log('\n' + '='.repeat(60));
    console.log('📋 Migration Summary:\n');
    
    migrationResults.forEach((result, idx) => {
      const status = result.success ? '✅ SUCCESS' : '❌ FAILED';
      console.log(`   ${idx + 1}. ${status} - ${result.name}`);
      if (result.error) {
        console.log(`      Error: ${result.error}`);
      }
    });
    
    const allSuccess = migrationResults.every(r => r.success || !r.required);
    
    console.log('\n' + '='.repeat(60));
    if (allSuccess) {
      console.log('✅ All migrations completed successfully!\n');
      
      if (validationStats) {
        console.log('🎉 Visual Exercise System is now active!');
        console.log(`   ${validationStats.visual} out of ${validationStats.total} exercises are visual\n`);
      }
    } else {
      console.log('⚠️  Some migrations failed. Please review errors above.\n');
    }
    
    // Cleanup
    await client.end();
    
    process.exit(allSuccess ? 0 : 1);
    
  } catch (err) {
    console.error('\n❌ Fatal error:', err.message);
    console.error(err.stack);
    
    try {
      await client.end();
    } catch (e) {
      // Ignore cleanup errors
    }
    
    process.exit(1);
  }
})();

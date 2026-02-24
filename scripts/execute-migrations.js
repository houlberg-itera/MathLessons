#!/usr/bin/env node

/**
 * Execute Visual Migrations
 * Interactive script to run migrations with database password
 */

const { Client } = require('pg');
const fs = require('fs');
const path = require('path');
const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

function question(query) {
  return new Promise(resolve => rl.question(query, resolve));
}

async function main() {
  console.log('🚀 Visual Exercise Migration Executor\n');
  console.log('This script will execute the visual exercise migrations on Supabase.\n');
  
  // Read environment
  const envPath = path.join(__dirname, '..', '.env.local');
  const envContent = fs.readFileSync(envPath, 'utf8');
  
  let supabaseUrl = null;
  envContent.split('\n').forEach(line => {
    if (line.startsWith('NEXT_PUBLIC_SUPABASE_URL=')) {
      supabaseUrl = line.split('=')[1].trim();
    }
  });
  
  const projectRef = supabaseUrl.match(/https:\/\/(.+?)\.supabase\.co/)[1];
  
  console.log(`Project: ${projectRef}.supabase.co\n`);
  console.log('To find your database password:');
  console.log('1. Go to: https://supabase.com/dashboard/project/' + projectRef + '/settings/database');
  console.log('2. Look for "Database password" (you may need to reset it if you forgot)\n');
  
  const password = await question('Enter your Supabase database password: ');
  
  if (!password || password.trim().length === 0) {
    console.log('\n❌ Password is required');
    rl.close();
    process.exit(1);
  }
  
  rl.close();
  
  console.log('\n🔌 Connection method:');
  console.log('We\'ll try connection pooling (recommended for most Supabase projects)\n');
  
  // Try connection pooler first (more reliable for modern Supabase)
  // Session mode on port 5432 for migrations (not transaction pooling)
  const connectionString = `postgresql://postgres.${projectRef}:${password.trim()}@aws-0-eu-central-1.pooler.supabase.com:5432/postgres`;
  
  // Fallback: direct connection (older Supabase projects)
  // const connectionString = `postgresql://postgres:${password.trim()}@db.${projectRef}.supabase.co:5432/postgres`;
  
  // Connect to database
  const client = new Client({
    connectionString: connectionString,
    ssl: {
      rejectUnauthorized: false
    },
    // Ensure UTF-8 encoding for emoji support
    client_encoding: 'UTF8'
  });
  
  try {
    console.log('\n📡 Connecting to database...');
    await client.connect();
    console.log('✅ Connected!\n');
    
    // Check current state
    const checkResult = await client.query(`
      SELECT column_name 
      FROM information_schema.columns 
      WHERE table_name = 'exercises' 
      AND column_name IN ('visual_mode', 'visual_config')
    `);
    
    console.log('📋 Current state:');
    console.log('   Visual columns found:', checkResult.rows.map(r => r.column_name).join(', ') || 'none');
    
    if (checkResult.rows.length >= 2) {
      console.log('   ⚠️  Migrations appear to already be applied!\n');
      const answer = await new Promise(resolve => {
        const rl2 = readline.createInterface({
          input: process.stdin,
          output: process.stdout
        });
        rl2.question('Continue anyway? (yes/no): ', (ans) => {
          rl2.close();
          resolve(ans);
        });
      });
      
      if (answer.toLowerCase() !== 'yes') {
        console.log('\n✅ Exiting without changes');
        await client.end();
        process.exit(0);
      }
    }
    
    // Read combined migration file
    const migrationPath = path.join(__dirname, '..', 'combined_visual_migrations.sql');
    if (!fs.existsSync(migrationPath)) {
      console.log('\n❌ Combined migration file not found. Run run-visual-migrations-api.js first.');
      await client.end();
      process.exit(1);
    }
    
    const sql = fs.readFileSync(migrationPath, 'utf8');
    console.log(`\n📄 Executing combined migrations (${(sql.length / 1024).toFixed(1)}KB)...\n`);
    
    // Set client encoding to UTF-8 first
    await client.query("SET CLIENT_ENCODING TO 'UTF8';");
    
    // Execute the migration
    const startTime = Date.now();
    await client.query(sql);
    const duration = ((Date.now() - startTime) / 1000).toFixed(1);
    
    console.log(`✅ Migration executed successfully in ${duration}s!\n`);
    
    // Validate
    console.log('🔍 Validating results...\n');
    
    const validationResult = await client.query(`
      SELECT 
        l.grade_level,
        COUNT(e.id) as total_exercises,
        COUNT(CASE WHEN e.visual_mode = true THEN 1 END) as visual_exercises
      FROM exercises e
      JOIN lessons l ON e.lesson_id = l.id
      GROUP BY l.grade_level
      ORDER BY l.grade_level
    `);
    
    console.log('📊 Results by Grade:');
    let totalVisual = 0;
    let totalExercises = 0;
    
    validationResult.rows.forEach(row => {
      const pct = ((row.visual_exercises / row.total_exercises) * 100).toFixed(1);
      console.log(`   Grade ${row.grade_level}: ${row.visual_exercises}/${row.total_exercises} visual (${pct}%)`);
      totalVisual += parseInt(row.visual_exercises);
      totalExercises += parseInt(row.total_exercises);
    });
    
    console.log(`   TOTAL: ${totalVisual}/${totalExercises} visual (${((totalVisual/totalExercises)*100).toFixed(1)}%)\n`);
    
    // Show samples
    console.log('📝 Sample Visual Exercises:\n');
    const sampleResult = await client.query(`
      SELECT 
        l.grade_level,
        l.title,
        e.question_data->>'question' as question,
        e.visual_config->>'emoji' as emoji
      FROM exercises e
      JOIN lessons l ON e.lesson_id = l.id
      WHERE e.visual_mode = true
      ORDER BY l.grade_level, e.lesson_id, e.order_num
      LIMIT 3
    `);
    
    sampleResult.rows.forEach((row, idx) => {
      console.log(`   ${idx + 1}. Grade ${row.grade_level}: ${row.title}`);
      console.log(`      ${row.question}`);
      if (row.emoji) console.log(`      Emoji: ${row.emoji}`);
      console.log('');
    });
    
    console.log('=' .repeat(60));
    console.log('🎉 Visual exercise system is now active!\n');
    console.log('Next steps:');
    console.log('1. Restart your dev server to see the changes');
    console.log('2. Test visual exercises in Grade 1 and Grade 3');
    console.log('3. Verify emoji rendering in the UI\n');
    
    await client.end();
    
  } catch (err) {
    console.error('\n❌ Error:', err.message);
    console.error('\nDetails:', err.stack);
    
    if (err.message.includes('password authentication failed')) {
      console.error('\n💡 The password is incorrect. Please check your Supabase dashboard.');
    }
    
    try {
      await client.end();
    } catch (e) {
      // Ignore
    }
    
    process.exit(1);
  }
}

main();

#!/usr/bin/env node

/**
 * Execute Visual Migrations - Simplified Version
 * Uses Supabase connection string from dashboard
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
  console.log('🚀 Visual Exercise Migration Executor (Simplified)\n');
  console.log('This script will execute the visual exercise migrations on Supabase.\n');
  
  // Read environment for project reference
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
  console.log('📋 To get your connection string:');
  console.log(`1. Open: https://supabase.com/dashboard/project/${projectRef}/settings/database`);
  console.log('2. Scroll to "Connection string" section');
  console.log('3. Select "URI" tab');
  console.log('4. Copy the connection string (it starts with postgresql://)\n');
  console.log('⚠️  IMPORTANT: Replace [YOUR-PASSWORD] in the string with your actual database password\n');
  
  const connectionString = await question('Paste your Supabase connection string here: ');
  
  if (!connectionString || !connectionString.startsWith('postgresql://')) {
    console.log('\n❌ Invalid connection string. Must start with postgresql://');
    rl.close();
    process.exit(1);
  }
  
  rl.close();
  
  // Connect to database
  const client = new Client({
    connectionString: connectionString.trim(),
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
    
    // Set UTF-8 encoding
    await client.query("SET CLIENT_ENCODING TO 'UTF8';");
    console.log('✅ UTF-8 encoding enabled\n');
    
    // Check current state
    const checkResult = await client.query(`
      SELECT column_name 
      FROM information_schema.columns 
      WHERE table_name = 'exercises' 
      AND column_name IN ('visual_mode', 'visual_config')
    `);
    
    console.log('📋 Current state:');
    console.log('   Visual columns found:', checkResult.rows.map(r => r.column_name).join(', ') || 'none');
    console.log('');
    
    // Read combined migration file
    const migrationPath = path.join(__dirname, '..', 'combined_visual_migrations.sql');
    if (!fs.existsSync(migrationPath)) {
      console.log('\n❌ Combined migration file not found.');
      await client.end();
      process.exit(1);
    }
    
    const sql = fs.readFileSync(migrationPath, 'utf8');
    console.log(`📄 Executing combined migrations (${(sql.length / 1024).toFixed(1)}KB)...\n`);
    
    // Execute the migration
    const startTime = Date.now();
    await client.query(sql);
    const duration = ((Date.now() - startTime) / 1000).toFixed(1);
    
    console.log(`✅ Migration executed successfully in ${duration}s!\n`);
    
    // Validate
    console.log('🔍 Validating results...\n');
    
    const stats = await client.query(`
      SELECT 
        COUNT(*) as total,
        COUNT(*) FILTER (WHERE visual_mode = true) as visual_count
      FROM exercises
    `);
    
    console.log('📊 Statistics:');
    console.log(`   Total exercises: ${stats.rows[0].total}`);
    console.log(`   Visual exercises: ${stats.rows[0].visual_count}`);
    console.log('');
    
    // Check for emoji encoding
    const emojiCheck = await client.query(`
      SELECT 
        id,
        question_data->>'question' as question
      FROM exercises
      WHERE visual_mode = true
      LIMIT 3
    `);
    
    console.log('🔍 Sample visual exercises:');
    emojiCheck.rows.forEach((row, i) => {
      console.log(`   ${i + 1}. ${row.question}`);
    });
    console.log('');
    
    const hasGarbled = emojiCheck.rows.some(row => 
      row.question && (row.question.includes('ðŸ') || row.question.includes('â'))
    );
    
    if (hasGarbled) {
      console.log('⚠️  WARNING: Emojis still appear garbled!');
      console.log('   Check if your terminal supports UTF-8 display.');
    } else {
      console.log('✅ SUCCESS! Visual exercises are properly encoded.');
    }
    
    await client.end();
    console.log('\n✅ Migration complete!');
    console.log('Run: node scripts/check-emoji-encoding.js to verify\n');
    
  } catch (error) {
    console.error('\n❌ Error:', error.message);
    console.error('\nDetails:', error);
    await client.end();
    process.exit(1);
  }
}

main().catch(console.error);

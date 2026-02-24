#!/usr/bin/env node

/**
 * Check Database Schema
 * Verify column names in user_progress and exercise_attempts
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

async function checkSchema() {
  console.log('🔍 Checking Database Schema\n');
  console.log('=' .repeat(60));
  
  try {
    // Check user_progress table
    console.log('\n📋 USER_PROGRESS TABLE:');
    const { data: progressData, error: progressError } = await supabase
      .from('user_progress')
      .select('*')
      .limit(1);
    
    if (progressError) {
      console.log('   ❌ Error:', progressError.message);
    } else if (progressData && progressData.length > 0) {
      const columns = Object.keys(progressData[0]);
      console.log('   Columns:', columns.join(', '));
      console.log('   ✅ Has user_id:', columns.includes('user_id'));
      console.log('   ✅ Has child_profile_id:', columns.includes('child_profile_id'));
    } else {
      console.log('   ⚠️ No data in table, trying to describe table...');
      
      // Try inserting dummy data to see what columns are required
      const { error: insertError } = await supabase
        .from('user_progress')
        .insert({ test: 'test' });
      
      if (insertError) {
        console.log('   Error message:', insertError.message);
      }
    }
    
    // Check exercise_attempts table
    console.log('\n📋 EXERCISE_ATTEMPTS TABLE:');
    const { data: attemptsData, error: attemptsError } = await supabase
      .from('exercise_attempts')
      .select('*')
      .limit(1);
    
    if (attemptsError) {
      console.log('   ❌ Error:', attemptsError.message);
    } else if (attemptsData && attemptsData.length > 0) {
      const columns = Object.keys(attemptsData[0]);
      console.log('   Columns:', columns.join(', '));
      console.log('   ✅ Has user_id:', columns.includes('user_id'));
      console.log('   ✅ Has child_profile_id:', columns.includes('child_profile_id'));
    } else {
      console.log('   ⚠️ No data in table');
    }
    
    // Check child_profiles table
    console.log('\n📋 CHILD_PROFILES TABLE:');
    const { data: childData, error: childError } = await supabase
      .from('child_profiles')
      .select('*')
      .limit(1);
    
    if (childError) {
      console.log('   ❌ Error:', childError.message);
      console.log('   ⚠️ child_profiles table may not exist!');
    } else if (childData) {
      console.log('   ✅ Table exists');
      console.log('   Records found:', childData.length);
      if (childData.length > 0) {
        const columns = Object.keys(childData[0]);
        console.log('   Columns:', columns.join(', '));
      }
    }
    
    console.log('\n' + '='.repeat(60));
    console.log('\n✅ Schema check complete\n');
    
  } catch (error) {
    console.error('\n❌ Error checking schema:', error);
    process.exit(1);
  }
}

checkSchema();

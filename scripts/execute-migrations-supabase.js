#!/usr/bin/env node

/**
 * Execute Visual Migrations using Supabase Client
 * No database password needed - uses your Supabase service role key
 */

const { createClient } = require('@supabase/supabase-js');
const fs = require('fs');
const path = require('path');
require('dotenv').config({ path: '.env.local' });

async function main() {
  console.log('🚀 Visual Exercise Migration Executor (Supabase Client)\n');
  
  // Check environment variables
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  
  if (!supabaseUrl || !serviceRoleKey) {
    console.error('❌ Missing environment variables!');
    console.error('Make sure .env.local has:');
    console.error('  - NEXT_PUBLIC_SUPABASE_URL');
    console.error('  - SUPABASE_SERVICE_ROLE_KEY');
    process.exit(1);
  }
  
  console.log(`Project: ${supabaseUrl}\n`);
  
  // Create Supabase client with service role (bypasses RLS)
  const supabase = createClient(supabaseUrl, serviceRoleKey, {
    auth: {
      persistSession: false,
      autoRefreshToken: false
    }
  });
  
  try {
    // Check current state
    console.log('📋 Checking current state...\n');
    
    const { data: columns, error: colError } = await supabase
      .rpc('check_visual_columns', {}, { head: false })
      .catch(() => ({ data: null, error: null }));
    
    // Alternative check using SQL
    const { data: exercises, error: exError } = await supabase
      .from('exercises')
      .select('id')
      .limit(1);
    
    if (exError) {
      console.error('❌ Cannot connect to database:', exError.message);
      process.exit(1);
    }
    
    console.log('✅ Connected to database!\n');
    
    // Read migration file
    const migrationPath = path.join(__dirname, '..', 'combined_visual_migrations.sql');
    if (!fs.existsSync(migrationPath)) {
      console.error('❌ Combined migration file not found.');
      process.exit(1);
    }
    
    const sql = fs.readFileSync(migrationPath, 'utf8');
    console.log(`📄 Loaded migration file (${(sql.length / 1024).toFixed(1)}KB)\n`);
    
    console.log('⚠️  IMPORTANT:\n');
    console.log('Supabase client cannot execute raw SQL with multiple statements.');
    console.log('You need to run the migration via Supabase Dashboard.\n');
    console.log('STEPS:\n');
    console.log('1. Open: https://supabase.com/dashboard/project/' + supabaseUrl.match(/https:\/\/(.+?)\.supabase\.co/)[1] + '/sql/new');
    console.log('2. The SQL is ready in: combined_visual_migrations.sql');
    console.log('3. Copy/paste the entire file into the SQL editor');
    console.log('4. Click "Run"\n');
    
    // Copy to clipboard
    const { exec } = require('child_process');
    exec(`powershell -command "Set-Clipboard -Value (Get-Content '${migrationPath}' | Out-String)"`, (error) => {
      if (!error) {
        console.log('✅ Migration SQL copied to clipboard!\n');
      }
      
      console.log('Or use this alternative:');
      console.log('1. Install Supabase CLI: npm install -g supabase');
      console.log('2. Login: supabase login');
      console.log('3. Run: supabase db push --db-url "YOUR_CONNECTION_STRING"\n');
      
      console.log('Connection string format:');
      console.log('postgresql://postgres:YOUR_PASSWORD@db.' + supabaseUrl.match(/https:\/\/(.+?)\.supabase\.co/)[1] + '.supabase.co:5432/postgres\n');
      
      console.log('To get your password:');
      console.log('Settings > Database > Database settings > Reset database password');
    });
    
  } catch (error) {
    console.error('\n❌ Error:', error.message);
    process.exit(1);
  }
}

main().catch(console.error);

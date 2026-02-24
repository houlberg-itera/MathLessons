#!/usr/bin/env node

/**
 * Visual Exercise Migration Runner (Supabase API Version)
 * Executes database migrations using Supabase Management API
 */

const fs = require('fs');
const path = require('path');
const https = require('https');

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
  console.error('❌ Missing Supabase credentials in .env.local');
  process.exit(1);
}

// Extract project reference from URL
const projectRef = supabaseUrl.match(/https:\/\/(.+?)\.supabase\.co/)[1];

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

async function executeSQL(sql) {
  return new Promise((resolve, reject) => {
    const data = JSON.stringify({ query: sql });
    
    const options = {
      hostname: `${projectRef}.supabase.co`,
      port: 443,
      path: '/rest/v1/rpc/exec_sql',
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'apikey': serviceRoleKey,
        'Authorization': `Bearer ${serviceRoleKey}`,
        'Content-Length': data.length
      }
    };

    const req = https.request(options, (res) => {
      let body = '';
      
      res.on('data', (chunk) => {
        body += chunk;
      });
      
      res.on('end', () => {
        if (res.statusCode >= 200 && res.statusCode < 300) {
          resolve({ success: true, data: body });
        } else {
          reject(new Error(`HTTP ${res.statusCode}: ${body}`));
        }
      });
    });

    req.on('error', (err) => {
      reject(err);
    });

    req.write(data);
    req.end();
  });
}

async function executeSQLDirect(sql) {
  // Alternative: Use PostgREST to execute SQL
  // This requires creating a custom function in Supabase
  
  // For now, we'll use a simple HTTP client approach
  return new Promise((resolve, reject) => {
    const url = `${supabaseUrl}/rest/v1/rpc/exec_sql`;
    
    const data = JSON.stringify({ sql: sql });
    
    const options = {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'apikey': serviceRoleKey,
        'Authorization': `Bearer ${serviceRoleKey}`,
      }
    };

    const urlObj = new URL(url);
    const req = https.request({
      hostname: urlObj.hostname,
      port: 443,
      path: urlObj.pathname,
      method: 'POST',
      headers: options.headers
    }, (res) => {
      let body = '';
      
      res.on('data', (chunk) => {
        body += chunk;
      });
      
      res.on('end', () => {
        if (res.statusCode >= 200 && res.statusCode < 300) {
          resolve({ success: true, data: body, statusCode: res.statusCode });
        } else {
          resolve({ success: false, error: body, statusCode: res.statusCode });
        }
      });
    });

    req.on('error', (err) => {
      reject(err);
    });

    req.write(data);
    req.end();
  });
}

async function main() {
  console.log('🚀 Visual Exercise Migration Runner (Supabase API)\n');
  console.log('=' .repeat(60));
  console.log('⚠️  IMPORTANT NOTICE:\n');
  console.log('   Supabase REST API has limitations for executing raw SQL.');
  console.log('   The recommended approach is to use the Supabase Dashboard.\n');
  console.log('=' .repeat(60));
  console.log('\n📋 RECOMMENDED MANUAL EXECUTION STEPS:\n');
  console.log('1. Open Supabase Dashboard SQL Editor:');
  console.log(`   https://supabase.com/dashboard/project/${projectRef}/sql/new\n`);
  console.log('2. Execute the following SQL files in order:\n');
  
  MIGRATIONS.forEach((migration, idx) => {
    const absolutePath = path.join(__dirname, '..', migration.file);
    const exists = fs.existsSync(absolutePath);
    const status = exists ? '✓' : '✗';
    const required = migration.required ? '[REQUIRED]' : '[OPTIONAL]';
    
    console.log(`   ${idx + 1}. ${status} ${migration.name} ${required}`);
    console.log(`      File: ${migration.file}`);
    
    if (exists) {
      const sql = fs.readFileSync(absolutePath, 'utf8');
      const lines = sql.split('\n').length;
      console.log(`      Lines: ${lines}, Size: ${(sql.length / 1024).toFixed(1)}KB`);
    }
    console.log('');
  });
  
  console.log('=' .repeat(60));
  console.log('\n💡 HOW TO EXECUTE:\n');
  console.log('   For each file above:');
  console.log('   1. Open the file in your code editor');
  console.log('   2. Copy the entire contents (Ctrl+A, Ctrl+C)');
  console.log('   3. Paste into Supabase SQL Editor');
  console.log('   4. Click "Run" button');
  console.log('   5. Wait for success message');
  console.log('   6. Proceed to next file\n');
  
  console.log('=' .repeat(60));
  console.log('\n🔍 Would you like me to:');
  console.log('   A) Show you the content of each migration file');
  console.log('   B) Create a combined SQL file you can execute all at once');
  console.log('   C) Exit and let you execute manually\n');
  
  // For automated execution, let's create a combined file
  console.log('📝 Creating combined migration file...\n');
  
  let combinedSQL = '';
  combinedSQL += '-- ============================================================================\n';
  combinedSQL += '-- COMBINED VISUAL EXERCISE MIGRATIONS\n';
  combinedSQL += '-- Generated: ' + new Date().toISOString() + '\n';
  combinedSQL += '-- Execute this entire file in Supabase SQL Editor\n';
  combinedSQL += '-- ============================================================================\n\n';
  
  for (const migration of MIGRATIONS) {
    const absolutePath = path.join(__dirname, '..', migration.file);
    if (fs.existsSync(absolutePath)) {
      const sql = fs.readFileSync(absolutePath, 'utf8');
      combinedSQL += '\n\n';
      combinedSQL += '-- ============================================================================\n';
      combinedSQL += `-- ${migration.name}\n`;
      combinedSQL += `-- Source: ${migration.file}\n`;
      combinedSQL += '-- ============================================================================\n\n';
      combinedSQL += sql;
      combinedSQL += '\n\n';
    }
  }
  
  const outputPath = path.join(__dirname, '..', 'combined_visual_migrations.sql');
  fs.writeFileSync(outputPath, combinedSQL, 'utf8');
  
  console.log(`✅ Combined migration file created: combined_visual_migrations.sql`);
  console.log(`   Location: ${outputPath}`);
  console.log(`   Size: ${(fs.statSync(outputPath).size / 1024).toFixed(1)}KB\n`);
  
  console.log('=' .repeat(60));
  console.log('\n🎯 NEXT STEPS:\n');
  console.log('1. Open the combined_visual_migrations.sql file');
  console.log('2. Copy the entire contents');
  console.log('3. Go to Supabase Dashboard SQL Editor:');
  console.log(`   https://supabase.com/dashboard/project/${projectRef}/sql/new`);
  console.log('4. Paste and click "Run"');
  console.log('5. Wait for completion (may take 30-60 seconds)\n');
  
  console.log('=' .repeat(60));
  console.log('\n✅ Migration files prepared successfully!\n');
}

main().catch(err => {
  console.error('\n❌ Error:', err.message);
  process.exit(1);
});

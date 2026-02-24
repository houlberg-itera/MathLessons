/**
 * Master Seed Script for New Curriculum Exercises
 * Runs all seed scripts for the new exercise types
 */

const { execSync } = require('child_process');

const scripts = [
  { name: 'Measurement Comparisons', file: 'seed-measurement-exercises.js' },
  { name: 'Simple Data Graphs', file: 'seed-datagraph-exercises.js' },
  { name: 'Decimal Number Lines', file: 'seed-decimal-exercises.js' },
  { name: 'Percentage Visuals', file: 'seed-percentage-exercises.js' },
  { name: 'Data Analysis', file: 'seed-dataanalysis-exercises.js' },
];

console.log('🚀 Starting comprehensive curriculum seeding...\n');

let successCount = 0;
let failureCount = 0;

for (const script of scripts) {
  try {
    console.log(`📚 Running: ${script.name}...`);
    execSync(`node scripts/${script.file}`, { stdio: 'inherit' });
    successCount++;
    console.log('\n');
  } catch (error) {
    console.error(`❌ Failed to run ${script.name}`);
    console.error(error.message);
    failureCount++;
    console.log('\n');
  }
}

console.log('═'.repeat(60));
console.log('📊 Seeding Summary:');
console.log(`   ✅ Successful: ${successCount}`);
console.log(`   ❌ Failed: ${failureCount}`);
console.log(`   📈 Total Scripts: ${scripts.length}`);
console.log('═'.repeat(60));

if (successCount === scripts.length) {
  console.log('\n🎉 All exercises seeded successfully!');
  console.log('\n📚 New Curriculum Coverage:');
  console.log('   ✅ Measurement Comparisons (Grades 1-3) - 8 exercises');
  console.log('   ✅ Simple Data Graphs (Grades 2-3) - 8 exercises');
  console.log('   ✅ Decimal Number Lines (Grades 4-6) - 10 exercises');
  console.log('   ✅ Percentage Visuals (Grades 5-6) - 10 exercises');
  console.log('   ✅ Data Analysis (Grade 6) - 10 exercises');
  console.log('\n   📝 Total: 46 new exercises');
} else {
  console.log('\n⚠️  Some seed scripts failed. Please check the errors above.');
  process.exit(1);
}

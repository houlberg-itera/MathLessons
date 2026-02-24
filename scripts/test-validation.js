/**
 * Test visual exercise answer validation
 */

// Simulate the validation logic
function validateVisual(question, answer, correctAnswer) {
  const expectedValue = 'value' in correctAnswer ? correctAnswer.value : correctAnswer.data;
  const actualValue = answer.data;
  
  if (typeof expectedValue === 'number' || typeof expectedValue === 'string') {
    return actualValue === expectedValue;
  }
  
  return JSON.stringify(expectedValue) === JSON.stringify(actualValue);
}

// Test cases matching our actual data
const tests = [
  {
    name: 'Visual Math: 2 + 1 = 3',
    question: { interactionType: 'visual_math_notation' },
    answer: { data: 3, interactionType: 'visual_math_notation' },
    correctAnswer: { value: 3 },
    expected: true
  },
  {
    name: 'Visual Math: Wrong answer',
    question: { interactionType: 'visual_math_notation' },
    answer: { data: 4, interactionType: 'visual_math_notation' },
    correctAnswer: { value: 3 },
    expected: false
  },
  {
    name: 'Emoji Math: 🍎🍎🍎 + 🍎🍎 = 5',
    question: { interactionType: 'emoji_math' },
    answer: { data: 5, interactionType: 'emoji_math' },
    correctAnswer: { value: 5 },
    expected: true
  },
  {
    name: 'Clock: String answer',
    question: { interactionType: 'clock_time' },
    answer: { data: '12:00', interactionType: 'clock_time' },
    correctAnswer: { value: '12:00' },
    expected: true
  }
];

console.log('Testing Visual Exercise Validation:\n');

let passed = 0;
let failed = 0;

tests.forEach(test => {
  const result = validateVisual(test.question, test.answer, test.correctAnswer);
  const success = result === test.expected;
  
  if (success) {
    console.log('✅', test.name);
    passed++;
  } else {
    console.log('❌', test.name, '- Expected:', test.expected, 'Got:', result);
    failed++;
  }
});

console.log(`\n${passed} passed, ${failed} failed`);

if (failed === 0) {
  console.log('\n🎉 All validation tests passed!');
}

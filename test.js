import { processData } from './utils/dataProcessor.js';
import { validateInput } from './utils/validator.js';

// Test cases based on the examples provided
const testCases = [
  {
    name: 'Example A',
    input: ["a", "1", "334", "4", "R", "$"],
    expected: {
      odd_numbers: ["1"],
      even_numbers: ["334", "4"],
      alphabets: ["A", "R"],
      special_characters: ["$"],
      sum: "339",
      concat_string: "Ra"
    }
  },
  {
    name: 'Example B',
    input: ["2", "a", "y", "4", "&", "-", "*", "5", "92", "b"],
    expected: {
      odd_numbers: ["5"],
      even_numbers: ["2", "4", "92"],
      alphabets: ["A", "Y", "B"],
      special_characters: ["&", "-", "*"],
      sum: "103",
      concat_string: "ByA"
    }
  },
  {
    name: 'Example C',
    input: ["A", "ABcD", "DOE"],
    expected: {
      odd_numbers: [],
      even_numbers: [],
      alphabets: ["A", "ABCD", "DOE"],
      special_characters: [],
      sum: "0",
      concat_string: "EoDdCbAa"
    }
  }
];

function runTests() {
  console.log('🧪 Running tests...\n');
  
  let passed = 0;
  let failed = 0;

  testCases.forEach((testCase, index) => {
    console.log(`Test ${index + 1}: ${testCase.name}`);
    console.log('Input:', testCase.input);
    
    try {
      const result = processData(testCase.input);
      
      // Check each expected field
      let testPassed = true;
      const errors = [];
      
      Object.keys(testCase.expected).forEach(key => {
        if (JSON.stringify(result[key]) !== JSON.stringify(testCase.expected[key])) {
          testPassed = false;
          errors.push(`${key}: expected ${JSON.stringify(testCase.expected[key])}, got ${JSON.stringify(result[key])}`);
        }
      });
      
      if (testPassed) {
        console.log('✅ PASSED\n');
        passed++;
      } else {
        console.log('❌ FAILED');
        errors.forEach(error => console.log(`   ${error}`));
        console.log('');
        failed++;
      }
    } catch (error) {
      console.log('❌ ERROR:', error.message);
      console.log('');
      failed++;
    }
  });

  // Test validation
  console.log('Testing input validation...');
  
  const validationTests = [
    { input: { data: ["a", "1"] }, shouldPass: true },
    { input: {}, shouldPass: false },
    { input: { data: "not an array" }, shouldPass: false },
    { input: { data: [] }, shouldPass: false },
  ];

  validationTests.forEach((test, index) => {
    const validation = validateInput(test.input);
    const testPassed = validation.isValid === test.shouldPass;
    
    if (testPassed) {
      console.log(`✅ Validation test ${index + 1} passed`);
      passed++;
    } else {
      console.log(`❌ Validation test ${index + 1} failed`);
      failed++;
    }
  });

  console.log(`\n📊 Test Results: ${passed} passed, ${failed} failed`);
  
  if (failed === 0) {
    console.log('🎉 All tests passed!');
  }
}

runTests();
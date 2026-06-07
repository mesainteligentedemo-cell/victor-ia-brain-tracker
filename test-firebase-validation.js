/**
 * Test suite for Firebase token validation in /api/chat.js
 * Run this locally to verify token validation works correctly
 *
 * REQUIREMENTS:
 * - Node.js 16+
 * - Valid Firebase project credentials
 * - Environment variables set (OPENROUTER_API_KEY)
 *
 * USAGE:
 * node test-firebase-validation.js [test-name]
 */

const crypto = require('crypto');
const https = require('https');

// Configuration
const API_URL = 'https://victor-ia-brain-tracker.vercel.app/api/chat';
const LOCAL_API_URL = 'http://localhost:3000/api/chat'; // For local testing

// Test data
const TEST_CASES = {
  // Test 1: No token provided
  'no-token': {
    name: 'Request without token',
    headers: {
      'Content-Type': 'application/json'
      // No x-firebase-token
    },
    body: {
      messages: [{ role: 'user', content: 'test' }],
      model: 'claude-sonnet-4-6'
    },
    expectedStatus: 401,
    expectedError: 'token required'
  },

  // Test 2: Invalid token format
  'invalid-format': {
    name: 'Request with invalid token format',
    headers: {
      'Content-Type': 'application/json',
      'x-firebase-token': 'not-a-jwt-token'
    },
    body: {
      messages: [{ role: 'user', content: 'test' }],
      model: 'claude-sonnet-4-6'
    },
    expectedStatus: 401,
    expectedError: 'Invalid token format'
  },

  // Test 3: Empty token
  'empty-token': {
    name: 'Request with empty token',
    headers: {
      'Content-Type': 'application/json',
      'x-firebase-token': '   '
    },
    body: {
      messages: [{ role: 'user', content: 'test' }]
    },
    expectedStatus: 401,
    expectedError: 'No token provided'
  },

  // Test 4: Malformed JWT (2 parts instead of 3)
  'malformed-jwt': {
    name: 'Malformed JWT (2 parts)',
    headers: {
      'Content-Type': 'application/json',
      'x-firebase-token': 'eyJhbGciOiJSUzI1NiJ9.eyJ1aWQiOiJ1c2VyX3Rlc3QifQ'
    },
    body: {
      messages: [{ role: 'user', content: 'test' }]
    },
    expectedStatus: 401,
    expectedError: 'Invalid token format'
  },

  // Test 5: Fake JWT with wrong signature
  'wrong-signature': {
    name: 'JWT with wrong signature',
    headers: {
      'Content-Type': 'application/json',
      'x-firebase-token': 'eyJhbGciOiJSUzI1NiIsImtpZCI6IjEifQ.eyJ1aWQiOiJ1c2VyX3Rlc3QiLCJpc3MiOiJodHRwczovL3NlY3VyZXRva2VuLmdvb2dsZS5jb20vdmljdG9yLWlhLXRyYWNrZXIiLCJhdWQiOiJ2aWN0b3ItaWEtdHJhY2tlciIsImV4cCI6OTk5OTk5OTk5OSwiaWF0IjoxNTAwMDAwMDAwfQ.ZmFrZXNpZ25hdHVyZWhyZWhlcmVmYWtl'
    },
    body: {
      messages: [{ role: 'user', content: 'test' }]
    },
    expectedStatus: 401,
    expectedError: 'signature'
  },

  // Test 6: Token with mismatched uid header
  'uid-mismatch': {
    name: 'Token with mismatched x-user-uid header',
    headers: {
      'Content-Type': 'application/json',
      'x-firebase-token': 'valid-token-here', // Would be valid if real
      'x-user-uid': 'different-uid-123' // Doesn't match token
    },
    body: {
      messages: [{ role: 'user', content: 'test' }]
    },
    expectedStatus: 401,
    expectedError: null // Will fail on token validation, not uid match
  }
};

/**
 * Make HTTP request
 */
function makeRequest(url, method = 'POST', headers = {}, body = null) {
  return new Promise((resolve, reject) => {
    const options = {
      method,
      headers: {
        ...headers,
        'User-Agent': 'Firebase-Validation-Test/1.0'
      }
    };

    const urlObj = new URL(url);
    const protocol = urlObj.protocol === 'https:' ? https : require('http');

    const req = protocol.request(url, options, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        resolve({
          status: res.statusCode,
          headers: res.headers,
          body: data ? JSON.parse(data).catch(() => data) : null
        });
      });
    });

    req.on('error', reject);

    if (body) {
      req.write(JSON.stringify(body));
    }
    req.end();
  });
}

/**
 * Run a single test case
 */
async function runTest(testName, testCase, useLocal = false) {
  const url = useLocal ? LOCAL_API_URL : API_URL;

  console.log(`\n${'='.repeat(60)}`);
  console.log(`TEST: ${testCase.name}`);
  console.log(`URL: ${url}`);
  console.log(`${'='.repeat(60)}`);

  try {
    const result = await makeRequest(url, 'POST', testCase.headers, testCase.body);

    const passed = result.status === testCase.expectedStatus;
    const statusEmoji = passed ? '✅' : '❌';

    console.log(`${statusEmoji} Status: ${result.status} (expected: ${testCase.expectedStatus})`);

    if (testCase.expectedError && result.body) {
      const hasError = JSON.stringify(result.body).includes(testCase.expectedError);
      const errorEmoji = hasError ? '✅' : '❌';
      console.log(`${errorEmoji} Error message contains "${testCase.expectedError}"`);

      if (!hasError) {
        console.log(`   Actual: ${JSON.stringify(result.body)}`);
      }
    }

    if (result.headers) {
      console.log(`\nResponse headers:`, Object.entries(result.headers)
        .filter(([k]) => k.includes('content-type') || k.includes('cache'))
        .reduce((a, [k, v]) => ({...a, [k]: v}), {})
      );
    }

    console.log(`\nResponse body:`, JSON.stringify(result.body, null, 2));

    return {
      name: testName,
      passed,
      status: result.status,
      body: result.body
    };
  } catch (error) {
    console.log(`❌ Request failed: ${error.message}`);
    return {
      name: testName,
      passed: false,
      error: error.message
    };
  }
}

/**
 * Run all tests or specific test
 */
async function main() {
  const testArg = process.argv[2];
  const useLocal = process.argv.includes('--local');
  const url = useLocal ? 'localhost:3000' : 'victor-ia-brain-tracker.vercel.app';

  console.log('\n');
  console.log('╔═══════════════════════════════════════════════════════════╗');
  console.log('║  Firebase Token Validation Test Suite                     ║');
  console.log('║  Testing: /api/chat.js security                          ║');
  console.log(`║  Target: ${url.padEnd(50)}║`);
  console.log('╚═══════════════════════════════════════════════════════════╝');

  const results = [];

  if (testArg && TEST_CASES[testArg]) {
    // Run specific test
    const result = await runTest(testArg, TEST_CASES[testArg], useLocal);
    results.push(result);
  } else if (!testArg) {
    // Run all tests
    for (const [testName, testCase] of Object.entries(TEST_CASES)) {
      const result = await runTest(testName, testCase, useLocal);
      results.push(result);
    }
  } else {
    console.log(`\n❌ Unknown test: ${testArg}`);
    console.log(`Available tests: ${Object.keys(TEST_CASES).join(', ')}`);
    process.exit(1);
  }

  // Summary
  const passed = results.filter(r => r.passed).length;
  const total = results.length;

  console.log(`\n${'='.repeat(60)}`);
  console.log(`SUMMARY: ${passed}/${total} tests passed`);
  console.log(`${'='.repeat(60)}\n`);

  process.exit(passed === total ? 0 : 1);
}

// Export for use as module
module.exports = { runTest, TEST_CASES, makeRequest };

// Run if called directly
if (require.main === module) {
  main().catch(console.error);
}

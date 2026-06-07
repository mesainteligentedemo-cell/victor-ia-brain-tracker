/**
 * Initialize Baseline for Lighthouse CI
 * Generates the initial baseline.json used for regression detection
 */

const fs = require('fs');
const path = require('path');

const BASELINE_TEMPLATE = {
  timestamp: new Date().toISOString(),
  url: 'http://localhost:3000',
  version: '1.0.0',
  scores: {
    performance: 0,
    accessibility: 0,
    'best-practices': 0,
    seo: 0,
  },
  thresholds: {
    performance: 85,
    accessibility: 95,
    'best-practices': 90,
    seo: 90,
  },
  notes: [
    'Initial baseline — run `npm run audit` to establish actual scores',
    'This baseline is used for regression detection in CI/CD pipelines',
    'Update only after successful optimization and team approval',
  ],
};

const reportDir = path.join(__dirname, '../../reports');

function initBaseline() {
  console.log('\n📊 Initializing Lighthouse Baseline\n');

  // Create reports directory if it doesn't exist
  if (!fs.existsSync(reportDir)) {
    fs.mkdirSync(reportDir, { recursive: true });
    console.log(`✅ Created reports directory: ${reportDir}`);
  }

  const baselineFile = path.join(reportDir, 'baseline.json');

  // Check if baseline already exists
  if (fs.existsSync(baselineFile)) {
    console.log(`⚠️  Baseline already exists at ${baselineFile}`);
    console.log('   To reset, delete the file and run again');
    process.exit(0);
  }

  // Create baseline
  fs.writeFileSync(baselineFile, JSON.stringify(BASELINE_TEMPLATE, null, 2));
  console.log(`✅ Baseline created: ${baselineFile}`);

  console.log('\n📝 Next steps:\n');
  console.log('1. Start your app:');
  console.log('   npm start\n');
  console.log('2. Run initial audit:');
  console.log('   npm run audit\n');
  console.log('3. Review the generated HTML report:\n');
  console.log(`   open ${reportDir}/audit-*.html\n`);
  console.log('4. After confirming scores are acceptable, update baseline:');
  console.log(`   cp ${reportDir}/audit-*.json ${baselineFile}\n`);
  console.log('5. Commit baseline:');
  console.log('   git add reports/baseline.json');
  console.log('   git commit -m "perf: Initialize Lighthouse baseline"\n');
}

initBaseline();

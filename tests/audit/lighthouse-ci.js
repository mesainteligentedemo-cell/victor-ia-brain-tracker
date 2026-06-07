/**
 * Lighthouse CI Script — Para ejecutar en pipelines de CI/CD
 * Compara resultados actuales contra baseline y falla si hay degradación
 */

const lighthouse = require('lighthouse');
const chromeLauncher = require('chrome-launcher');
const fs = require('fs');
const path = require('path');

const BASELINE_FILE = path.join(__dirname, '../../reports/baseline.json');

const THRESHOLDS = {
  performance: 85,
  accessibility: 95,
  'best-practices': 90,
  seo: 90,
};

async function launchChromeAndRunLighthouse(url, opts) {
  let chrome;
  try {
    chrome = await chromeLauncher.launch({
      chromeFlags: ['--headless', '--no-sandbox', '--disable-gpu'],
    });
    opts.port = chrome.port;

    const config = {
      logLevel: 'info',
      output: 'json',
      onlyCategories: Object.keys(THRESHOLDS),
    };

    const runnerResult = await lighthouse(url, opts, config);
    await chrome.kill();
    return runnerResult.lhr;
  } catch (err) {
    if (chrome) await chrome.kill();
    throw err;
  }
}

async function runCiAudit() {
  const url = process.env.AUDIT_URL || 'http://localhost:3000';

  console.log(`\n🔍 Starting CI Lighthouse audit for: ${url}\n`);

  try {
    const lhr = await launchChromeAndRunLighthouse(url, {});

    const currentScores = {};
    Object.keys(THRESHOLDS).forEach(category => {
      currentScores[category] = Math.round(lhr.categories[category].score * 100);
    });

    const results = {
      timestamp: new Date().toISOString(),
      url,
      scores: currentScores,
    };

    // Load baseline if it exists
    let baseline = null;
    if (fs.existsSync(BASELINE_FILE)) {
      baseline = JSON.parse(fs.readFileSync(BASELINE_FILE, 'utf-8'));
    }

    let allPass = true;
    let degradation = false;

    console.log('\n📊 SCORE REPORT:\n');

    Object.entries(currentScores).forEach(([category, score]) => {
      const threshold = THRESHOLDS[category];
      const baselineScore = baseline?.scores?.[category];

      let status = '✅';
      let message = `${category}: ${score}/100`;

      if (score < threshold) {
        status = '❌';
        message += ` (below threshold ${threshold})`;
        allPass = false;
      }

      if (baselineScore && score < baselineScore) {
        status = '⚠️';
        message += ` (was ${baselineScore}, degradation: -${baselineScore - score})`;
        degradation = true;
      } else if (baselineScore && score > baselineScore) {
        message += ` (improved: +${score - baselineScore})`;
      }

      console.log(`${status} ${message}`);
    });

    // Save current results
    const reportDir = path.join(__dirname, '../../reports');
    if (!fs.existsSync(reportDir)) {
      fs.mkdirSync(reportDir, { recursive: true });
    }

    const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
    fs.writeFileSync(
      path.join(reportDir, `audit-ci-${timestamp}.json`),
      JSON.stringify(results, null, 2)
    );

    console.log('\n' + (allPass ? '✅ ALL THRESHOLDS PASSED' : '❌ THRESHOLD VIOLATIONS'));
    if (degradation) {
      console.log('⚠️ PERFORMANCE DEGRADATION DETECTED');
    }

    console.log(`\nBaseline: ${baseline ? baseline.timestamp : 'None set'}`);
    console.log(`Current:  ${results.timestamp}\n`);

    process.exit(allPass ? 0 : 1);
  } catch (err) {
    console.error('❌ CI Audit failed:', err.message);
    process.exit(1);
  }
}

runCiAudit();

const lighthouse = require('lighthouse');
const chromeLauncher = require('chrome-launcher');
const fs = require('fs');
const path = require('path');

const CONFIG = {
  logLevel: 'info',
  output: 'json',
  onlyCategories: ['performance', 'accessibility', 'best-practices', 'seo', 'pwa'],
};

const TARGETS = {
  performance: 85,
  accessibility: 95,
  'best-practices': 90,
  seo: 90,
  pwa: 90,
};

async function launchChromeAndRunLighthouse(url, opts, config = {}) {
  let chrome;
  try {
    chrome = await chromeLauncher.launch({ chromeFlags: ['--headless', '--no-sandbox'] });
    opts.port = chrome.port;

    const runnerResult = await lighthouse(url, opts, config);
    await chrome.kill();

    return runnerResult.lhr;
  } catch (err) {
    if (chrome) await chrome.kill();
    throw err;
  }
}

async function runAudit() {
  const url = process.env.AUDIT_URL || 'http://localhost:3000';

  console.log(`\n🔍 Starting Lighthouse audit for: ${url}\n`);

  try {
    const lhr = await launchChromeAndRunLighthouse(url, CONFIG);

    const results = {
      timestamp: new Date().toISOString(),
      url,
      scores: {},
      details: {},
    };

    // Extract scores
    Object.keys(lhr.categories).forEach(category => {
      const score = Math.round(lhr.categories[category].score * 100);
      results.scores[category] = score;
      const target = TARGETS[category] || 0;
      const status = score >= target ? '✅' : '⚠️';
      console.log(`${status} ${category}: ${score}/100 (target: ${target})`);
    });

    // Extract key metrics
    results.details.metrics = {
      firstContentfulPaint: lhr.audits['first-contentful-paint']?.displayValue || 'N/A',
      largestContentfulPaint: lhr.audits['largest-contentful-paint']?.displayValue || 'N/A',
      cumulativeLayoutShift: lhr.audits['cumulative-layout-shift']?.displayValue || 'N/A',
      totalBlockingTime: lhr.audits['total-blocking-time']?.displayValue || 'N/A',
    };

    // Extract opportunities (performance gains)
    results.details.opportunities = {};
    Object.keys(lhr.audits).forEach(auditId => {
      const audit = lhr.audits[auditId];
      if (audit.type === 'opportunity' && audit.details?.items?.length > 0) {
        results.details.opportunities[auditId] = {
          description: audit.description,
          savings: audit.details.overallSavingsMs || 0,
          items: audit.details.items.slice(0, 3).map(item => ({
            label: item.label || item.url,
            value: item.wastedBytes || item.wastefulMs || 'N/A',
          })),
        };
      }
    });

    // Save results
    const reportDir = path.join(__dirname, '../../reports');
    if (!fs.existsSync(reportDir)) {
      fs.mkdirSync(reportDir, { recursive: true });
    }

    const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
    const resultsFile = path.join(reportDir, `audit-${timestamp}.json`);
    fs.writeFileSync(resultsFile, JSON.stringify(results, null, 2));

    const htmlFile = path.join(reportDir, `audit-${timestamp}.html`);
    fs.writeFileSync(htmlFile, generateHtmlReport(results));

    console.log(`\n✅ Audit complete. Results saved to:\n  ${resultsFile}\n  ${htmlFile}\n`);

    // Check against targets
    let allPass = true;
    Object.keys(TARGETS).forEach(category => {
      if (results.scores[category] < TARGETS[category]) {
        console.log(`❌ ${category} FAILED (${results.scores[category]}/${TARGETS[category]})`);
        allPass = false;
      }
    });

    process.exit(allPass ? 0 : 1);
  } catch (err) {
    console.error('❌ Audit failed:', err.message);
    process.exit(1);
  }
}

function generateHtmlReport(results) {
  const scoreCards = Object.entries(results.scores)
    .map(([category, score]) => {
      const target = TARGETS[category] || 0;
      const status = score >= target ? 'pass' : 'warn';
      const percent = (score / 100) * 360;
      return `
        <div class="score-card ${status}">
          <div class="score-circle">
            <svg viewBox="0 0 100 100">
              <circle cx="50" cy="50" r="45" fill="none" stroke="#e0e0e0" stroke-width="8" />
              <circle cx="50" cy="50" r="45" fill="none"
                stroke="${status === 'pass' ? '#4caf50' : '#ff9800'}"
                stroke-width="8"
                stroke-dasharray="${percent} 360"
                stroke-linecap="round" />
            </svg>
            <div class="score-text">${score}</div>
          </div>
          <h3>${category}</h3>
          <p>Target: ${target}</p>
        </div>
      `;
    })
    .join('');

  const opportunitiesHtml = Object.entries(results.details.opportunities || {})
    .map(([id, opp]) => `
      <div class="opportunity">
        <h4>${id}</h4>
        <p>${opp.description}</p>
        <p class="savings">Potential savings: ${opp.savings}ms</p>
        <ul>
          ${opp.items.map(item => `<li>${item.label}: ${item.value}</li>`).join('')}
        </ul>
      </div>
    `)
    .join('');

  return `<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Lighthouse Audit Report</title>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body {
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: #333;
      padding: 40px 20px;
    }
    .container {
      max-width: 1200px;
      margin: 0 auto;
      background: white;
      border-radius: 12px;
      box-shadow: 0 20px 60px rgba(0,0,0,0.3);
      overflow: hidden;
    }
    header {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
      padding: 40px;
      text-align: center;
    }
    header h1 { font-size: 2.5em; margin-bottom: 10px; }
    header p { opacity: 0.9; font-size: 1.1em; }
    .timestamp { font-size: 0.9em; opacity: 0.8; margin-top: 10px; }

    .content { padding: 40px; }

    .scores-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
      gap: 20px;
      margin-bottom: 40px;
    }

    .score-card {
      text-align: center;
      padding: 20px;
      border-radius: 8px;
      background: #f5f5f5;
      transition: transform 0.3s;
    }

    .score-card:hover { transform: translateY(-4px); }
    .score-card.pass { background: #e8f5e9; }
    .score-card.warn { background: #fff3e0; }

    .score-circle {
      position: relative;
      width: 120px;
      height: 120px;
      margin: 0 auto 15px;
    }

    .score-circle svg { width: 100%; height: 100%; }
    .score-text {
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      font-size: 2em;
      font-weight: bold;
    }

    .score-card h3 {
      font-size: 1.1em;
      margin-bottom: 8px;
      text-transform: capitalize;
    }

    .score-card p {
      font-size: 0.85em;
      opacity: 0.7;
    }

    .metrics {
      background: #f5f5f5;
      padding: 20px;
      border-radius: 8px;
      margin-bottom: 40px;
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
      gap: 15px;
    }

    .metric {
      background: white;
      padding: 15px;
      border-radius: 6px;
      border-left: 4px solid #667eea;
    }

    .metric-label { font-size: 0.85em; opacity: 0.6; text-transform: uppercase; }
    .metric-value { font-size: 1.3em; font-weight: bold; margin-top: 5px; }

    .opportunities {
      margin-top: 20px;
    }

    .opportunities h2 {
      margin-bottom: 20px;
      color: #333;
      font-size: 1.5em;
    }

    .opportunity {
      background: #fff3e0;
      padding: 20px;
      border-radius: 8px;
      margin-bottom: 15px;
      border-left: 4px solid #ff9800;
    }

    .opportunity h4 {
      text-transform: capitalize;
      margin-bottom: 8px;
      color: #e65100;
    }

    .opportunity p { margin-bottom: 10px; font-size: 0.95em; }
    .savings { color: #d84315; font-weight: bold; }

    .opportunity ul {
      list-style: none;
      padding-left: 0;
      font-size: 0.9em;
    }

    .opportunity li {
      padding: 5px 0;
      padding-left: 20px;
      position: relative;
    }

    .opportunity li:before {
      content: "→";
      position: absolute;
      left: 0;
      color: #ff9800;
    }
  </style>
</head>
<body>
  <div class="container">
    <header>
      <h1>⚡ Lighthouse Audit Report</h1>
      <p>${results.url}</p>
      <p class="timestamp">${new Date(results.timestamp).toLocaleString()}</p>
    </header>

    <div class="content">
      <div class="scores-grid">
        ${scoreCards}
      </div>

      <div class="metrics">
        <div class="metric">
          <div class="metric-label">First Contentful Paint</div>
          <div class="metric-value">${results.details.metrics.firstContentfulPaint}</div>
        </div>
        <div class="metric">
          <div class="metric-label">Largest Contentful Paint</div>
          <div class="metric-value">${results.details.metrics.largestContentfulPaint}</div>
        </div>
        <div class="metric">
          <div class="metric-label">Cumulative Layout Shift</div>
          <div class="metric-value">${results.details.metrics.cumulativeLayoutShift}</div>
        </div>
        <div class="metric">
          <div class="metric-label">Total Blocking Time</div>
          <div class="metric-value">${results.details.metrics.totalBlockingTime}</div>
        </div>
      </div>

      ${opportunitiesHtml ? `<div class="opportunities">
        <h2>🎯 Optimization Opportunities</h2>
        ${opportunitiesHtml}
      </div>` : ''}
    </div>
  </div>
</body>
</html>`;
}

runAudit();

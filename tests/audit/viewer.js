/**
 * Lighthouse Report Viewer
 * Display audit results in the terminal with nice formatting
 */

const fs = require('fs');
const path = require('path');

const COLORS = {
  reset: '\x1b[0m',
  bright: '\x1b[1m',
  dim: '\x1b[2m',
  red: '\x1b[31m',
  green: '\x1b[32m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
  magenta: '\x1b[35m',
  cyan: '\x1b[36m',
};

const THRESHOLDS = {
  performance: 85,
  accessibility: 95,
  'best-practices': 90,
  seo: 90,
};

function getScoreColor(score, threshold) {
  if (score >= threshold) return COLORS.green;
  if (score >= threshold - 10) return COLORS.yellow;
  return COLORS.red;
}

function getScoreGauge(score) {
  const width = 30;
  const filled = Math.round((score / 100) * width);
  const empty = width - filled;
  return '[' + '█'.repeat(filled) + '░'.repeat(empty) + ']';
}

function formatNumber(num) {
  return Math.round(num * 100) / 100;
}

function viewReport(reportPath) {
  if (!fs.existsSync(reportPath)) {
    console.error(`❌ Report not found: ${reportPath}`);
    process.exit(1);
  }

  const report = JSON.parse(fs.readFileSync(reportPath, 'utf-8'));

  console.clear();
  console.log(`${COLORS.cyan}${COLORS.bright}⚡ LIGHTHOUSE AUDIT REPORT${COLORS.reset}\n`);

  // Header
  console.log(`URL: ${COLORS.blue}${report.url}${COLORS.reset}`);
  console.log(`Time: ${COLORS.dim}${new Date(report.timestamp).toLocaleString()}${COLORS.reset}\n`);

  // Scores
  console.log(`${COLORS.bright}SCORES${COLORS.reset}`);
  console.log('─'.repeat(60));

  Object.entries(report.scores).forEach(([category, score]) => {
    const threshold = THRESHOLDS[category];
    const color = getScoreColor(score, threshold);
    const gauge = getScoreGauge(score);
    const status = score >= threshold ? '✅' : '⚠️';

    console.log(
      `${status} ${category.padEnd(18)} ${color}${score.toString().padStart(3)}/100${COLORS.reset} ${gauge} ${COLORS.dim}(target: ${threshold})${COLORS.reset}`
    );
  });

  console.log('─'.repeat(60) + '\n');

  // Metrics
  if (report.details?.metrics) {
    console.log(`${COLORS.bright}CORE METRICS${COLORS.reset}`);
    console.log('─'.repeat(60));

    const metrics = {
      'First Contentful Paint': report.details.metrics.firstContentfulPaint,
      'Largest Contentful Paint': report.details.metrics.largestContentfulPaint,
      'Cumulative Layout Shift': report.details.metrics.cumulativeLayoutShift,
      'Total Blocking Time': report.details.metrics.totalBlockingTime,
    };

    Object.entries(metrics).forEach(([name, value]) => {
      console.log(`  ${name.padEnd(30)} ${COLORS.cyan}${value}${COLORS.reset}`);
    });

    console.log('─'.repeat(60) + '\n');
  }

  // Opportunities
  if (report.details?.opportunities && Object.keys(report.details.opportunities).length > 0) {
    console.log(`${COLORS.bright}OPTIMIZATION OPPORTUNITIES${COLORS.reset}`);
    console.log('─'.repeat(60));

    Object.entries(report.details.opportunities).forEach(([id, opp], idx) => {
      if (idx < 5) {
        // Show top 5 opportunities
        console.log(`\n${COLORS.yellow}${idx + 1}. ${id}${COLORS.reset}`);
        console.log(`   ${opp.description}`);
        if (opp.savings > 0) {
          console.log(`   💰 Potential savings: ${COLORS.green}${opp.savings}ms${COLORS.reset}`);
        }
      }
    });

    console.log('\n' + '─'.repeat(60) + '\n');
  }

  // Summary
  const allPass = Object.entries(report.scores).every(
    ([cat, score]) => score >= THRESHOLDS[cat]
  );

  if (allPass) {
    console.log(`${COLORS.green}${COLORS.bright}✅ ALL THRESHOLDS PASSED${COLORS.reset}\n`);
  } else {
    console.log(`${COLORS.red}${COLORS.bright}⚠️ THRESHOLD VIOLATIONS DETECTED${COLORS.reset}\n`);
  }
}

function listReports() {
  const reportDir = path.join(__dirname, '../../reports');

  if (!fs.existsSync(reportDir)) {
    console.log('No reports directory found');
    process.exit(1);
  }

  const files = fs.readdirSync(reportDir)
    .filter(f => f.startsWith('audit-') && f.endsWith('.json'))
    .sort()
    .reverse();

  if (files.length === 0) {
    console.log('No audit reports found');
    process.exit(0);
  }

  console.log(`${COLORS.cyan}${COLORS.bright}Available Reports:${COLORS.reset}\n`);

  files.forEach((file, idx) => {
    const filePath = path.join(reportDir, file);
    const stats = fs.statSync(filePath);
    const report = JSON.parse(fs.readFileSync(filePath, 'utf-8'));

    console.log(`${idx + 1}. ${COLORS.blue}${file}${COLORS.reset}`);
    console.log(`   Time: ${stats.mtime.toLocaleString()}`);
    console.log(`   Performance: ${report.scores.performance}/100\n`);
  });
}

// Main
const args = process.argv.slice(2);

if (args.length === 0 || args[0] === 'list') {
  listReports();
} else {
  const reportPath = path.join(__dirname, '../../reports', args[0]);
  viewReport(reportPath);
}

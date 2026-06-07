# Lighthouse Audit System

Automated performance, accessibility, and best-practices auditing for Brain Tracker.

## Quick Commands

```bash
# Initialize baseline (first time only)
node tests/audit/init-baseline.js

# Run manual audit
npm run audit

# Run CI audit (with baseline comparison)
npm run audit:ci
```

## How It Works

### 1. **Manual Audit** (`lighthouse.js`)
- Connects to the app via Puppeteer + Chrome
- Runs Lighthouse against all 5 categories
- Generates JSON + HTML reports in `reports/`
- Shows pass/fail against targets

**Usage:**
```bash
AUDIT_URL=http://localhost:3000 npm run audit
# or against production
AUDIT_URL=https://brain-tracker.victor-ia.app npm run audit
```

### 2. **CI Audit** (`lighthouse-ci.js`)
- Compares current scores against `reports/baseline.json`
- Detects performance regressions
- Fails if thresholds not met
- Perfect for pull request checks

**Usage:**
```bash
npm run audit:ci
```

### 3. **Baseline Setup** (`init-baseline.js`)
- Creates initial `baseline.json`
- Used for regression detection
- Must be updated after optimizations

**Usage:**
```bash
node tests/audit/init-baseline.js
cp reports/audit-*.json reports/baseline.json
git add reports/baseline.json
git commit -m "perf: Update baseline after optimizations"
```

## Report Formats

### JSON Reports (`audit-YYYY-MM-DD...json`)
Machine-readable results perfect for CI/CD:
```json
{
  "timestamp": "2026-06-07T...",
  "url": "http://localhost:3000",
  "scores": {
    "performance": 85,
    "accessibility": 95,
    "best-practices": 90,
    "seo": 90
  },
  "details": {
    "metrics": {
      "firstContentfulPaint": "1.2s",
      "largestContentfulPaint": "2.1s",
      "cumulativeLayoutShift": "0.05"
    },
    "opportunities": {
      "unused-css": {
        "description": "Unused CSS rules",
        "savings": 1200
      }
    }
  }
}
```

### HTML Reports (`audit-YYYY-MM-DD...html`)
Visual dashboard for team review:
- SVG gauge charts for each category
- Core Web Vitals metrics
- Optimization opportunities with savings
- Responsive design

## Configuration

### Target Scores (`lighthouse.js`)
```javascript
const TARGETS = {
  performance: 85,
  accessibility: 95,
  'best-practices': 90,
  seo: 90,
};
```

Edit these values to adjust acceptable thresholds.

### Chrome Flags
```javascript
chromeFlags: [
  '--headless',      // Run without visible window
  '--no-sandbox',    // Required in some CI environments
  '--disable-gpu'    // Disable GPU for consistency
]
```

## Common Issues

### Chrome not found
```bash
# Puppeteer will download Chromium automatically
npm install --save-dev puppeteer
```

### Connection refused (ECONNREFUSED)
App not running. Start it first:
```bash
npm start
# Wait 5 seconds, then
AUDIT_URL=http://localhost:3000 npm run audit
```

### Timeout errors
Increase timeout in `lighthouse.js`:
```javascript
const CONFIG = {
  logLevel: 'info',
  output: 'json',
  timeout: 120000,  // 2 minutes instead of default
};
```

### Chrome crashes in CI
Add no-sandbox flag:
```javascript
chromeFlags: ['--headless', '--no-sandbox', '--disable-gpu']
```

## Integration with CI/CD

### GitHub Actions
```yaml
- name: Run Lighthouse audit
  run: npm run audit:ci
  env:
    AUDIT_URL: https://staging.example.com
```

### Vercel Deployment Hooks
Set up automatic audits after each deploy:
```bash
curl -X POST \
  https://api.vercel.com/v1/deployments/hook?token=$VERCEL_TOKEN \
  -d "{ \"audit\": true }"
```

## Optimization Workflow

1. **Establish Baseline**
   ```bash
   npm run audit
   cp reports/audit-*.json reports/baseline.json
   git add reports/baseline.json
   git commit -m "perf: Initial Lighthouse baseline"
   ```

2. **Identify Opportunities**
   - Review HTML report in `reports/`
   - Note top opportunities for gains

3. **Optimize**
   - Image optimization, lazy loading
   - Code splitting, remove unused CSS
   - Reduce JS bundle size
   - Optimize critical path

4. **Re-audit & Compare**
   ```bash
   npm run audit
   npm run audit:ci  # Check for regressions
   ```

5. **Update Baseline**
   - After successful optimizations
   - Team approval required
   ```bash
   cp reports/audit-*.json reports/baseline.json
   git commit -m "perf: Update baseline (+15 points)"
   ```

## Monitoring

### Weekly Audits
Set up cron job to audit production weekly:
```bash
# In GitHub Actions
schedule:
  - cron: '0 8 * * MON'  # Every Monday at 8am UTC
```

### PR Checks
Run audit on every pull request that modifies:
```yaml
on:
  pull_request:
    paths:
      - 'src/**'
      - 'public/**'
      - 'package.json'
```

## Files

```
tests/audit/
├── lighthouse.js        — Main audit script
├── lighthouse-ci.js     — CI version with baseline comparison
├── init-baseline.js     — Bootstrap baseline.json
└── README.md           — This file

reports/
├── baseline.json       — Reference scores (auto-generated)
└── audit-*.json/.html  — Individual audit results
```

## Resources

- [Lighthouse Docs](https://developers.google.com/web/tools/lighthouse)
- [Core Web Vitals](https://web.dev/vitals/)
- [Performance Best Practices](https://web.dev/performance/)
- [Accessibility Guide](https://www.a11y-101.com/)
- [Puppeteer API](https://pptr.dev/)

---

**Last Updated:** 2026-06-07  
**System:** Lighthouse 11.4 + Puppeteer 22.0  
**Status:** Ready for use

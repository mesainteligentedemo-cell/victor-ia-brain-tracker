# Lighthouse Audit — Brain Tracker Performance Baseline

## Overview

Automated performance auditing for Victor IA Brain Tracker using **Lighthouse 11.4** with **Puppeteer** automation.

All audits run against the hosted application and measure:
- **Performance** — Loading speed, Core Web Vitals (LCP, FID, CLS)
- **Accessibility** — WCAG compliance, keyboard navigation, screen reader support
- **Best Practices** — Security, modern APIs, code quality
- **SEO** — Meta tags, structured data, mobile-friendliness
- **PWA** — Progressive Web App readiness

---

## 🎯 Performance Targets

| Category | Target | Status | Notes |
|---|---|---|---|
| **Performance** | 85+ | Baseline pending | Covers LCP, CLS, TBT, FCP |
| **Accessibility** | 95+ | Baseline pending | Exceeds WCAG AA standard |
| **Best Practices** | 90+ | Baseline pending | Modern APIs, security headers |
| **SEO** | 90+ | Baseline pending | Mobile, meta, structured data |
| **PWA** | 90+ | Baseline pending | Service worker, manifest, icons |

---

## 📋 Quick Start

### Run Manual Audit

```bash
# Local audit (requires app running on http://localhost:3000)
AUDIT_URL=http://localhost:3000 npm run audit

# Against staging
AUDIT_URL=https://staging.victor-ia.xyz npm run audit

# Against production
AUDIT_URL=https://brain-tracker.victor-ia.app npm run audit
```

### Run CI Audit (with baseline comparison)

```bash
AUDIT_URL=https://staging.victor-ia.xyz npm run audit:ci
```

### Output

Each audit generates:
1. **JSON report** — `reports/audit-[timestamp].json`
   - All scores, metrics, opportunities
   - Machine-readable format for CI/CD integration
   - Baseline comparisons

2. **HTML report** — `reports/audit-[timestamp].html`
   - Visual score cards (SVG gauge charts)
   - Core Web Vitals metrics
   - Optimization opportunities with savings estimates
   - Browser-friendly for sharing with team

---

## 🔍 Key Metrics

### Core Web Vitals (CWV)
- **LCP (Largest Contentful Paint):** Target < 2.5s
  - Time until largest content element is visible
  - Measures perceived loading performance

- **FID (First Input Delay):** Target < 100ms
  - Time from user input to browser response
  - Measures interactivity

- **CLS (Cumulative Layout Shift):** Target < 0.1
  - Unexpected layout shifts during load
  - Measures visual stability

### Additional Metrics
- **FCP (First Contentful Paint):** Target < 1.8s
- **TBT (Total Blocking Time):** Target < 200ms
- **Speed Index:** Target < 3.4s

---

## 📊 Baseline Establishment

### First Run (Set Baseline)

```bash
# Run initial audit to establish baseline
AUDIT_URL=https://staging.victor-ia.xyz npm run audit

# Copy the generated report as baseline
cp reports/audit-*.json reports/baseline.json
```

The baseline represents the "ideal" state. Future audits will:
- ✅ Pass if they meet thresholds
- ⚠️ Warn if performance degraded vs baseline
- ❌ Fail if below minimum thresholds

### Updating Baseline

Only update baseline after:
1. ✅ All performance optimizations completed
2. ✅ Code reviewed and approved
3. ✅ Production deployment successful
4. ✅ Team consensus on new targets

```bash
# After successful optimization
cp reports/audit-latest.json reports/baseline.json
git add reports/baseline.json
git commit -m "perf: Update Lighthouse baseline"
```

---

## 🚀 Integration with CI/CD

### GitHub Actions Example

```yaml
name: Lighthouse Audit

on:
  pull_request:
    paths: ['src/**', 'public/**']
  schedule:
    - cron: '0 8 * * MON'  # Weekly on Monday

jobs:
  audit:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      
      - name: Install dependencies
        run: npm ci
      
      - name: Build
        run: npm run build
      
      - name: Start app
        run: npm start &
        env:
          CI: true
      
      - name: Wait for app
        run: sleep 10
      
      - name: Run Lighthouse audit
        run: npm run audit:ci
        env:
          AUDIT_URL: http://localhost:3000
      
      - name: Upload results
        uses: actions/upload-artifact@v3
        if: always()
        with:
          name: lighthouse-reports
          path: reports/
```

### Vercel Integration

Add `vercel.json`:

```json
{
  "buildCommand": "npm run build",
  "outputDirectory": "dist",
  "env": {
    "AUDIT_ENABLED": "true"
  },
  "headers": [
    {
      "source": "/",
      "headers": [
        {
          "key": "Cache-Control",
          "value": "public, max-age=3600"
        }
      ]
    }
  ]
}
```

---

## 🐛 Common Issues & Solutions

### Issue: "Chrome not found"
```bash
# Install Chrome/Chromium
npm install --save-dev puppeteer
```

### Issue: "ECONNREFUSED" (connection refused)
App not running. Ensure:
```bash
npm start  # Start app first
# Wait 5 seconds for startup
AUDIT_URL=http://localhost:3000 npm run audit
```

### Issue: Timeout
Increase timeout in `lighthouse.js`:
```javascript
const CONFIG = {
  timeout: 120000,  // 2 minutes
  // ...
};
```

### Issue: "Chrome crashed"
Try without sandbox:
```bash
# Edit lighthouse.js
chromeFlags: ['--headless', '--no-sandbox', '--disable-gpu']
```

---

## 📈 Performance Optimization Roadmap

### Phase 1: Baseline (Current)
- [ ] Establish baseline scores
- [ ] Document current state
- [ ] Identify top opportunities

### Phase 2: Quick Wins (1-2 days)
- [ ] Image optimization (WebP, lazy loading)
- [ ] Remove unused CSS/JS
- [ ] Enable gzip compression
- [ ] Target: +10 points per category

### Phase 3: Core Metrics (3-5 days)
- [ ] Reduce LCP (optimize critical path)
- [ ] Minimize CLS (prevent layout shifts)
- [ ] Reduce TBT (defer non-critical JS)
- [ ] Target: +20 points

### Phase 4: Advanced (1-2 weeks)
- [ ] Code splitting
- [ ] Service worker optimization
- [ ] Advanced caching strategies
- [ ] Target: 95+ all categories

---

## 📁 File Structure

```
victor-ia-brain-tracker/
├── tests/audit/
│   ├── lighthouse.js           ← Main audit script
│   ├── lighthouse-ci.js        ← CI/CD version with baseline comparison
│   └── config.js               ← Shared configuration
├── reports/
│   ├── baseline.json           ← Reference scores
│   ├── audit-[timestamp].json  ← Individual audit results
│   └── audit-[timestamp].html  ← Visual reports
├── AUDIT.md                    ← This file
└── package.json
```

---

## 🔗 Useful Links

- [Lighthouse Docs](https://developers.google.com/web/tools/lighthouse)
- [Web Vitals](https://web.dev/vitals/)
- [Puppeteer API](https://pptr.dev/)
- [Performance Optimizations](https://web.dev/performance/)
- [Accessibility Guide](https://www.a11y-101.com/)

---

## 📝 Audit History

| Date | URL | Performance | Accessibility | Best Practices | SEO | Status |
|---|---|---|---|---|---|---|
| Pending | — | — | — | — | — | Baseline not yet established |

*(History will be updated after each major audit run)*

---

## 💡 Next Steps

1. ✅ Run initial audit: `AUDIT_URL=http://localhost:3000 npm run audit`
2. ✅ Review generated HTML report in `reports/`
3. ✅ Establish baseline: `cp reports/audit-*.json reports/baseline.json`
4. ✅ Integrate with CI/CD pipeline
5. ✅ Plan optimization phases based on opportunities
6. ✅ Re-audit weekly to track progress

---

**Last Updated:** 2026-06-07  
**Baseline Status:** Pending Initial Run  
**Target Framework:** Next.js + React (Vercel Deployment)

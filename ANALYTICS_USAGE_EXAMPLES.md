# Brain Tracker Analytics — Usage Examples

## Example 1: Track a Feature Launch

When you launch a new feature, track adoption automatically:

```javascript
// In your feature component
const trackFeatureUsage = async (featureName, duration) => {
  await fetch('/api/analytics/track', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      eventName: 'feature_used',
      eventData: {
        feature: featureName,
        duration: duration,
        segment: user.isPremium ? 'premium' : 'free'
      },
      userId: user.id
    })
  });
};

// Usage
await trackFeatureUsage('Voice Input', 120); // 120 seconds used
```

Within 30 seconds, this shows up in your Analytics dashboard:
- Feature adoption % increases
- KPI card updates
- Doughnut chart refreshes automatically

---

## Example 2: Monitor Application Errors

Sentry automatically captures errors. View them in Analytics:

```javascript
// In your error boundary
import * as Sentry from "@sentry/react";

class ErrorBoundary extends React.Component {
  componentDidCatch(error, info) {
    Sentry.captureException(error, { contexts: { react: info } });
  }

  render() {
    if (this.state.hasError) {
      return <ErrorFallback />;
    }
    return this.props.children;
  }
}
```

Results in Analytics:
- Error trends line chart updates
- Critical errors count shown
- Sentry link provided for stack trace

---

## Example 3: Export Daily Report to Email

Scheduled daily at 9 AM:

```javascript
// Triggered by server-side cron job
async function sendDailyAnalyticsReport() {
  const analyticsData = await fetch('/api/analytics/metrics').then(r => r.json());
  
  const pdf = window.PageModule['/analytics'].exportPDF();
  const csv = window.PageModule['/analytics'].exportCSV();
  
  // Send via SendGrid
  await sendEmail({
    to: 'team@example.com',
    subject: 'Daily Analytics Report',
    attachments: [
      { filename: 'report.pdf', content: pdf },
      { filename: 'data.csv', content: csv }
    ]
  });
}
```

Team receives email every morning with:
- PDF report (formatted)
- CSV data (raw)
- Summary statistics
- Charts as images

---

## Example 4: Compare Two Periods

Compare last 30 days vs. previous 30 days:

```javascript
import { comparePeriods } from './lib/analytics-utils.js';

// Fetch both periods
const currentMonth = await fetch('/api/analytics/metrics?period=30d')
  .then(r => r.json());

// For comparison, use previous month logic
const comparison = {
  activeUsers: { current: 24800, previous: 22000, change: 13 },
  engagement: { current: 67, previous: 64, change: 5 },
  errors: { current: 8, previous: 12, change: -33 }
};

console.log({
  userGrowth: `${comparison.activeUsers.change}%`,
  engagementChange: `${comparison.engagement.change}%`,
  errorTrend: `${comparison.errors.change}%`
});

// Output:
// {
//   userGrowth: "13%",
//   engagementChange: "5%",
//   errorTrend: "-33%"
// }
```

---

## Example 5: Segment Users by Type

Analyze different user segments separately:

```javascript
async function analyzeSegments() {
  const segments = ['all', 'premium', 'new', 'active'];
  const results = {};

  for (const segment of segments) {
    const response = await fetch(`/api/analytics/metrics?segment=${segment}`);
    const data = await response.json();
    results[segment] = data.data.users;
  }

  console.log('Premium users engagement:', results.premium.engagementRate);
  console.log('New users retention:', results.new.sources);
}

analyzeSegments();
```

Useful for:
- Understanding premium vs. free user behavior
- Identifying high-value segments
- Tailoring features for specific groups

---

## Example 6: Set Up Accessibility Tracking

Track which A11y features users are using:

```javascript
// In your accessibility settings
const trackA11yFeature = async (featureName) => {
  await fetch('/api/analytics/track', {
    method: 'POST',
    body: JSON.stringify({
      eventName: 'accessibility_feature_used',
      eventData: {
        feature: featureName,
        timestamp: new Date().toISOString()
      },
      userId: user.id
    })
  });
};

// When user enables screen reader
document.getElementById('enable-screen-reader').addEventListener('click', () => {
  enableScreenReader();
  trackA11yFeature('Screen Reader');
});

// When user increases text size
document.getElementById('increase-text-size').addEventListener('click', () => {
  increaseTextSize();
  trackA11yFeature('Text Size');
});
```

Result: A11y panel shows:
- Screen Reader: 45% adoption
- High Contrast: 67%
- Text Size: 52%
- Voice Navigation: 38%

---

## Example 7: Create Custom Insights

Generate AI-powered insights from your data:

```javascript
import { generateSyntheticInsights } from './lib/analytics-utils.js';

// Fetch current metrics
const metrics = await fetch('/api/analytics/metrics').then(r => r.json());

// Get insights
const insights = generateSyntheticInsights(metrics.data);

// Display to user
insights.forEach(insight => {
  const icon = insight.type === 'positive' ? '✅' : 
               insight.type === 'warning' ? '⚠️' : 'ℹ️';
  
  console.log(`${icon} ${insight.title}`);
  console.log(`   ${insight.description}`);
});

// Output:
// ✅ Strong User Growth
//    3.4k new users this period. Keep promoting your best features.
// ✅ High Engagement
//    67% engagement rate indicates strong product-market fit.
// ⚠️  Monitor Error Trends
//    2 critical errors detected. Review Sentry for details.
```

---

## Example 8: Sync to Google Sheets

Automatic daily sync of analytics to shared spreadsheet:

```javascript
import { prepareForGoogleSheets } from './lib/analytics-utils.js';

async function syncAnalyticsToSheets() {
  // Fetch current metrics
  const metrics = await fetch('/api/analytics/metrics').then(r => r.json());
  
  // Prepare data
  const sheetsData = prepareForGoogleSheets(metrics.data);
  
  console.log('Ready to sync to Google Sheets');
  console.log('Rows:', sheetsData.values.length);
  
  // Spreadsheet automatically updates with:
  // - Daily metrics in separate rows
  // - Historical data preserved
  // - Easy team access
}

syncAnalyticsToSheets();
```

---

## Example 9: Create Dashboard for Executives

Show only high-level KPIs:

```javascript
// pages/executive-dashboard.html

<div class="executive-dashboard">
  <div class="kpi-grid">
    <div class="kpi-executive">
      <h3>Monthly Active Users</h3>
      <div class="value">124.5k</div>
      <div class="change">+12% vs last month</div>
    </div>
    
    <div class="kpi-executive">
      <h3>Engagement Rate</h3>
      <div class="value">67%</div>
      <div class="change">+5% vs last month</div>
    </div>
    
    <div class="kpi-executive">
      <h3>Premium Conversion</h3>
      <div class="value">7%</div>
      <div class="change">+2% vs last month</div>
    </div>
  </div>
  
  <!-- Show only essential charts -->
  <canvas id="chart-revenue"></canvas>
  <canvas id="chart-retention"></canvas>
</div>

<script>
import { formatNumber } from './lib/analytics-utils.js';

// Fetch premium users only
const premiumMetrics = await fetch(
  '/api/analytics/metrics?segment=premium'
).then(r => r.json());

// Show high-level metrics
document.querySelector('.value').textContent = 
  formatNumber(premiumMetrics.data.users.activeUsers);
</script>
```

---

## Example 10: Detect Anomalies

Alert when metrics deviate from baseline:

```javascript
async function detectAnomalies() {
  const current = await fetch('/api/analytics/metrics?period=7d')
    .then(r => r.json());
  
  const baseline = {
    activeUsers: 22000,
    engagementRate: 65,
    errorRate: 5
  };
  
  const alerts = [];
  
  // Check active users
  if (current.data.users.activeUsers < baseline.activeUsers * 0.8) {
    alerts.push({
      type: 'warning',
      message: `Users dropped ${Math.round((1 - current.data.users.activeUsers / baseline.activeUsers) * 100)}%`,
      action: 'Check marketing campaigns'
    });
  }
  
  // Check engagement
  if (current.data.users.engagementRate < baseline.engagementRate - 10) {
    alerts.push({
      type: 'warning',
      message: `Engagement dropped ${Math.round(baseline.engagementRate - current.data.users.engagementRate)}%`,
      action: 'Review recent changes'
    });
  }
  
  // Check errors
  if (current.data.errors.total > baseline.errorRate * 2) {
    alerts.push({
      type: 'critical',
      message: `Errors spiked to ${current.data.errors.total}`,
      action: 'Investigate immediately'
    });
  }
  
  // Send alerts
  if (alerts.length > 0) {
    console.log('Anomalies detected:', alerts);
  }
  
  return alerts;
}

detectAnomalies();
```

---

## Quick Reference

| Task | Code |
|------|------|
| Get current metrics | `fetch('/api/analytics/metrics')` |
| Track event | `fetch('/api/analytics/track', { method: 'POST', body: ... })` |
| Export PDF | `window.PageModule['/analytics'].exportPDF()` |
| Export CSV | `window.PageModule['/analytics'].exportCSV()` |
| Change period | `document.querySelector('[data-period="30d"]').click()` |
| Filter segment | `document.getElementById('segment-filter').value = 'premium'` |
| Refresh data | `document.getElementById('refresh-btn').click()` |
| Compare periods | `comparePeriods(current, previous)` |
| Get insights | `generateSyntheticInsights(metricsData)` |
| Detect anomalies | `detectAnomalies()` |

---

## Need Help?

1. **Setup Issues?** → See `ANALYTICS_SETUP.md`
2. **API Details?** → See `config/analytics-integrations.md`
3. **Code Reference?** → See `/api/analytics.js` and `/lib/analytics-utils.js`
4. **Tests?** → Run `/tests/analytics.test.js`

---

Last updated: June 7, 2026

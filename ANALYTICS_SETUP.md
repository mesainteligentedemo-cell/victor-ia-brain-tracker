# Brain Tracker Advanced Analytics Dashboard

## What's Included

✅ **Real-time Analytics Dashboard** - 6 interactive charts with live data  
✅ **Multi-source Integration** - GA4, Sentry, Firestore, LogRocket  
✅ **Export & Reporting** - PDF, CSV, Google Sheets sync  
✅ **Advanced Metrics** - User retention cohorts, feature adoption, error tracking  
✅ **Performance Monitoring** - Regional uptime, latency, user experience  
✅ **Accessibility Insights** - A11y feature usage tracking  

---

## Quick Start

### 1. Install Dependencies

```bash
npm install chart.js jspdf jspdf-autotable date-fns axios
```

### 2. Configure Environment Variables

Create or update `.env.local`:

```bash
# Google Analytics 4
GOOGLE_APPLICATION_CREDENTIALS=/path/to/service-account-key.json
GA4_PROPERTY_ID=your_ga4_property_id

# Sentry Error Tracking
SENTRY_AUTH_TOKEN=sntrys_xxxx
SENTRY_ORG=your-org-slug
SENTRY_PROJECT=your-project-slug
SENTRY_DSN=https://xxx@xxx.ingest.sentry.io/xxx

# Firebase
FIREBASE_PROJECT_ID=your-project-id
FIREBASE_PRIVATE_KEY=-----BEGIN PRIVATE KEY-----...
FIREBASE_CLIENT_EMAIL=firebase-adminsdk-xxx@xxx.iam.gserviceaccount.com

# LogRocket
LOGROCKET_APP_ID=your-app-id

# Google Sheets (for auto-export)
ANALYTICS_SHEET_ID=1rmoA61km6UvDYxEJdV_UhNZrKZDYjmudzpXUImPVMhM

# Email Reports
SENDGRID_API_KEY=SG.xxxx
REPORT_FROM_EMAIL=analytics@braintracker.ai
```

### 3. Set Up API Routes

The following endpoints are available:

```javascript
// In your Next.js pages/api/ directory:
GET  /api/analytics/metrics
POST /api/analytics/track
POST /api/analytics/schedule-report
```

All are already configured in `/api/analytics.js`

### 4. Add Real-time Updates to Frontend

The dashboard automatically:
- Fetches fresh data every 30 seconds
- Updates charts without page reload
- Caches data locally for offline access
- Syncs with multiple APIs in parallel

---

## Dashboard Features

### KPI Cards
- **Active Users** - Real-time count with sparkline
- **Engagement Rate** - User interaction percentage
- **A11y Features Used** - Accessibility adoption
- **Active Errors** - Critical + warning count

### Charts (6 Total)

1. **User Timeline** (Line Chart)
   - 7-day rolling active users
   - Color: Blue gradient
   - Interactive tooltips

2. **Feature Adoption** (Doughnut Chart)
   - Chat AI, Voice, Export, APIs, etc.
   - Adoption % per feature
   - Click-to-drill-down

3. **Accessibility Usage** (Bar Chart)
   - Screen readers, High contrast, Voice, etc.
   - Horizontal layout for readability
   - % adoption per feature

4. **Error Trends** (Multi-line Chart)
   - Critical errors (red)
   - Warnings (orange)
   - 5-day trend view

5. **User Journey Funnel** (Inverted Bar Chart)
   - Visitors → Sign-up → Premium → Conversion
   - Drop-off rates visible
   - User count per stage

6. **Regional Performance** (Radar Chart)
   - US-EAST, EU, APAC, LATAM
   - Uptime % per region
   - 360° view of global performance

### Filters & Controls

- **Date Range:** 7d, 30d, 90d, 365d (or custom)
- **User Segment:** All, Premium, New (7d), Active (24h)
- **Auto-refresh:** Manual button or 30-sec automatic
- **Export Options:** PDF, CSV, Google Sheets

### Retention Cohort Table

Shows week-over-week retention:
- Cohort start date
- Week 1-4 retention rates
- Color-coded (green = good retention)

---

## Data Sources

### GA4 (Google Analytics 4)
Provides:
- Active user count
- Sessions
- Engagement metrics
- Source/medium breakdown
- User acquisition

**Fallback:** If GA4 is unavailable, dashboard uses cached data or mock data

### Sentry
Provides:
- Error counts by severity
- Error trends
- Affected users
- Stack traces (in Sentry UI)

### Firestore
Provides:
- Custom event tracking
- Feature usage counts
- Performance metrics by region
- Real-time data

### LogRocket
Provides:
- Session replays
- Frontend performance
- User behavior insights
- Rage clicks detection

---

## Export Functionality

### PDF Report
```javascript
// Includes:
- Executive summary
- KPI metrics
- Source breakdown table
- Feature adoption rates
- Error summary
// Generated with jsPDF + autoTable
```

### CSV Export
```csv
Metric,Value
Active Users,24800
Engagement Rate,67%
Sessions,45200
...
```

### Google Sheets Auto-Sync
- Updates at 9 AM daily (configurable)
- Append mode (keeps history)
- 5 tabs: Summary, Traffic, Features, Errors, Retention

---

## Real-time Features

### WebSocket Connection (Optional)
For true real-time updates, you can enable WebSocket:

```javascript
// In pages/analytics.html, add:
const ws = new WebSocket('wss://api.braintracker.ai/analytics/live');
ws.onmessage = (event) => {
  const data = JSON.parse(event.data);
  updateCharts(data);
};
```

### API Polling
Default: Fetches every 30 seconds via fetch()

---

## Security Considerations

- All API keys stored in `.env.local`
- Service accounts have minimal required permissions
- Firestore rules restrict to authenticated users
- PII is NOT stored in analytics collections
- GDPR compliance: User data deletion on request

---

## Troubleshooting

### Charts Not Displaying

1. Check browser console for errors
2. Verify Chart.js is loaded: `window.Chart`
3. Ensure data API endpoint returns valid JSON

```bash
curl http://localhost:3000/api/analytics/metrics
```

### Data Not Updating

1. Check `.env.local` has all required variables
2. Verify API keys have correct permissions
3. Look at Network tab in DevTools for failed requests
4. Check server logs: `tail -f .vercel/output.log`

### Export Buttons Not Working

1. PDF: Ensure jsPDF is loaded
   ```bash
   npm list jspdf
   ```

2. CSV: Browser may need permission for file download
   - Check browser download settings

3. Google Sheets: Requires valid API key and sheet ID
   ```bash
   echo $ANALYTICS_SHEET_ID
   ```

---

## Performance Tips

1. **Caching**
   - Data cached for 1-5 minutes by region
   - Local storage caches on client
   - Clear with "Refresh" button if needed

2. **Database Indexes**
   - Firestore: Add index on (timestamp, segment)
   - Speeds up historical queries

3. **Batch Requests**
   - All API calls run in parallel
   - Reduces total load time

4. **Chart Rendering**
   - Charts load one at a time
   - Lazy-loaded on scroll

---

## API Reference

### GET /api/analytics/metrics

**Query Parameters:**
- `period`: '7d' | '30d' | '90d' | '365d' (default: '7d')
- `segment`: 'all' | 'premium' | 'new' | 'active' (default: 'all')

**Response:**
```json
{
  "period": "7d",
  "segment": "all",
  "timestamp": "2026-06-07T14:30:00Z",
  "data": {
    "users": {
      "activeUsers": 24800,
      "engagement": 67,
      "sources": {
        "organic": { "users": 11160, "change": 12 },
        ...
      }
    },
    "features": {
      "Chat AI": 85,
      ...
    },
    "errors": {
      "critical": 2,
      "warning": 4,
      "total": 8
    }
  }
}
```

### POST /api/analytics/track

**Body:**
```json
{
  "eventName": "feature_used",
  "eventData": {
    "feature": "Chat AI",
    "duration": 120,
    "segment": "premium"
  },
  "userId": "user_123"
}
```

---

## Next Steps

1. ✅ Deploy to Vercel (auto-redeploy from git)
2. ✅ Monitor error rates in Sentry
3. ✅ Set up email alerts for anomalies
4. ✅ Create custom dashboards for different teams
5. ✅ Integrate with Slack for daily summaries

---

## File Structure

```
victor-ia-brain-tracker/
├── pages/
│   └── analytics.html          ← Dashboard UI (6 charts + KPIs)
├── api/
│   ├── analytics.js            ← Real-time API endpoints
│   └── v2/
│       └── analytics-*         ← Additional analytics endpoints
├── lib/
│   └── analytics-utils.js      ← Export, PDF, CSV functions
├── config/
│   └── analytics-integrations.md
└── ANALYTICS_SETUP.md          ← This file
```

---

## Support

- **GitHub Issues:** report bugs with dashboard
- **Sentry:** view error details
- **Google Analytics:** deep dive into traffic
- **Documentation:** `/config/analytics-integrations.md`

---

## License

Brain Tracker © 2026. All rights reserved.

---

## Changelog

### v1.0.0 (2026-06-07)
- ✅ Initial release
- ✅ 6 interactive charts
- ✅ Multi-source integration
- ✅ PDF/CSV export
- ✅ Google Sheets sync
- ✅ Retention cohorts
- ✅ Real-time KPI cards
- ✅ Error tracking
- ✅ Feature adoption metrics
- ✅ Accessibility insights

---

**Last Updated:** June 7, 2026  
**Status:** Production Ready

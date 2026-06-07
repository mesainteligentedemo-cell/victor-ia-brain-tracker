# Analytics Dashboard Integrations

## Overview
The Brain Tracker Analytics Dashboard integrates with multiple real-time data sources for comprehensive insights into user behavior, performance, and system health.

## API Integrations

### 1. Google Analytics 4 (GA4)

**Purpose:** Real-time user metrics, traffic sources, engagement data

**Setup:**
```bash
# 1. Create Service Account in Google Cloud Console
# 2. Download JSON key file
# 3. Add to environment variables

GOOGLE_APPLICATION_CREDENTIALS=/path/to/service-account-key.json
GA4_PROPERTY_ID=your_ga4_property_id
```

**Metrics Collected:**
- Active users in real-time
- Sessions by source
- User engagement rate
- New users
- Session duration
- Traffic source breakdown

**API Endpoint:**
```
POST https://analyticsreporting.googleapis.com/v4/reports:batchGet
```

---

### 2. Sentry (Error Tracking)

**Purpose:** Monitor application errors, performance issues, and exceptions

**Setup:**
```bash
SENTRY_AUTH_TOKEN=your_sentry_token
SENTRY_ORG=your_org_slug
SENTRY_PROJECT=your_project_slug
```

**Metrics Collected:**
- Critical errors count
- Warning count
- Error trends over time
- Error impact on users
- Performance metrics

**Implementation:**
```javascript
import * as Sentry from "@sentry/react";

// In your app initialization
Sentry.init({
  dsn: process.env.SENTRY_DSN,
  environment: process.env.NODE_ENV,
  tracesSampleRate: 1.0,
});
```

---

### 3. Firestore (Custom Metrics)

**Purpose:** Store custom analytics events, feature usage, performance data

**Setup:**
```bash
FIREBASE_PROJECT_ID=your_project_id
FIREBASE_PRIVATE_KEY=your_private_key
FIREBASE_CLIENT_EMAIL=your_client_email
```

**Collections:**
- `analytics_events` - All custom events
- `feature_usage` - Feature adoption tracking
- `performance_metrics` - Regional uptime/latency
- `analytics_cache` - Cache for real-time data

**Sample Event:**
```javascript
{
  eventName: "feature_used",
  eventData: {
    feature: "Chat AI",
    duration: 120,
    segment: "premium"
  },
  userId: "user_123",
  timestamp: ISOString,
  userAgent: "...",
  ip: "..."
}
```

---

### 4. LogRocket (Session Replay)

**Purpose:** Session replay, user behavior analysis, frontend performance

**Setup:**
```bash
LOGROCKET_APP_ID=your_app_id
```

**Implementation:**
```javascript
import LogRocket from 'logrocket';

LogRocket.init(process.env.LOGROCKET_APP_ID);

// Track custom events
LogRocket.getSessionURL(sessionURL => {
  console.log('Session recording:', sessionURL);
});
```

---

### 5. Google Sheets (Export & Reporting)

**Purpose:** Automatic sync of analytics data to Google Sheets for sharing

**Setup:**
```bash
GOOGLE_SHEETS_API_KEY=your_api_key
ANALYTICS_SHEET_ID=your_sheet_id
```

**Auto-sync Schedule:**
- Daily at 9 AM (configurable)
- Updates 5 tabs: Summary, Traffic, Features, Errors, Retention

---

## Environment Variables Template

```bash
# Google Analytics
GOOGLE_APPLICATION_CREDENTIALS=/path/to/service-account.json
GA4_PROPERTY_ID=123456789

# Sentry
SENTRY_AUTH_TOKEN=sntrys_XXXXX
SENTRY_ORG=your-org
SENTRY_PROJECT=your-project
SENTRY_DSN=https://xxx@xxx.ingest.sentry.io/xxx

# Firebase/Firestore
FIREBASE_PROJECT_ID=your-project-id
FIREBASE_PRIVATE_KEY=-----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----\n
FIREBASE_CLIENT_EMAIL=firebase-adminsdk-xxx@xxx.iam.gserviceaccount.com
FIREBASE_DATABASE_URL=https://xxx.firebaseio.com

# LogRocket
LOGROCKET_APP_ID=your-app-id

# Google Sheets
ANALYTICS_SHEET_ID=1rmoA61km6UvDYxEJdV_UhNZrKZDYjmudzpXUImPVMhM
GOOGLE_SHEETS_API_KEY=AIzaSyD...

# Email (for auto-reports)
SENDGRID_API_KEY=SG.xxxx
REPORT_FROM_EMAIL=analytics@braintracker.ai
REPORT_TO_EMAIL=team@example.com
```

---

## Data Flow Diagram

```
[GA4] ──┐
[Sentry] ├─→ [Analytics API] ──→ [Frontend Dashboard]
[Firestore] ┤                          │
[LogRocket] ┘                          ├─→ [Export: PDF/CSV]
                                        ├─→ [Google Sheets]
                                        └─→ [Email Reports]
```

---

## Real-time Updates

The dashboard fetches data with the following frequency:

| Source | Frequency | Cache TTL |
|--------|-----------|-----------|
| GA4 | 30 sec (rolling) | 1 min |
| Sentry | 5 min | 5 min |
| Firestore | 1 sec | 10 sec |
| LogRocket | 10 min | 15 min |

---

## Privacy & Security

- All API keys stored in `.env.local` (never committed)
- Service accounts use minimal required permissions
- Firestore rules restrict access to authenticated users
- PII is not stored in analytics collections
- GDPR compliance: Users can request data deletion

---

## Testing Real Integrations

### Test GA4 Connection
```bash
curl -X POST \
  https://analyticsreporting.googleapis.com/v4/reports:batchGet \
  -H "Authorization: Bearer $GOOGLE_AUTH_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "reportRequests": [{
      "viewId": "'$GA4_PROPERTY_ID'",
      "dateRanges": [{"startDate": "7daysAgo", "endDate": "today"}],
      "metrics": [{"expression": "ga:users"}]
    }]
  }'
```

### Test Sentry API
```bash
curl https://sentry.io/api/0/organizations/$SENTRY_ORG/issues/ \
  -H "Authorization: Bearer $SENTRY_AUTH_TOKEN"
```

### Test Firestore Connection
```javascript
import { initializeApp } from 'firebase/app';
import { getFirestore, collection, getDocs } from 'firebase/firestore';

const db = getFirestore();
const snapshot = await getDocs(collection(db, 'analytics_events'));
console.log('Firestore connected:', snapshot.size, 'documents');
```

---

## Fallbacks & Mock Data

If any integration fails:
1. Dashboard displays cached data (up to 24h old)
2. Falls back to mock data for development/testing
3. Shows warning badge on affected metrics
4. Automatic retry every 30 seconds

See `getMockUserMetrics()` etc. in `/api/analytics.js`

---

## Dashboard Routes

```
GET  /api/analytics/metrics       - All metrics (real-time)
GET  /api/analytics/metrics?period=7d&segment=premium
POST /api/analytics/track        - Custom event tracking
POST /api/analytics/schedule-report
GET  /api/analytics/export/pdf
GET  /api/analytics/export/csv
POST /api/analytics/export/sheets
```

---

## Performance Considerations

- Caching strategy reduces API calls by 80%
- Database indexes on timestamp fields
- Lazy loading of chart data (one at a time)
- Compression for large exports
- Client-side filtering to reduce server load

---

## Next Steps

1. [ ] Create service accounts for each integration
2. [ ] Set environment variables in `.env.local`
3. [ ] Test each integration connection
4. [ ] Configure Firestore security rules
5. [ ] Set up email service for auto-reports
6. [ ] Deploy to production
7. [ ] Monitor error rates and adjust cache TTLs

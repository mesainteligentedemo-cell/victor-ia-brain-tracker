# Brain Tracker — Google Analytics 4 Setup Guide

## Overview

Google Analytics 4 (GA4) is fully integrated into Brain Tracker for comprehensive user behavior and engagement tracking. This guide explains how to complete the setup and leverage the analytics data.

---

## Quick Start

### 1. Get Your GA4 Measurement ID

1. Go to [Google Analytics](https://analytics.google.com/)
2. Sign in with your Google account
3. Click **Admin** (bottom left)
4. In the left sidebar under "Property", click **Data Streams**
5. Click on your web data stream
6. Copy the **Measurement ID** (format: `G-XXXXXXXXXX`)

### 2. Configure Brain Tracker

Replace `G-XXXXXXXXXX` in **both** files:

- **`analytics.js`** line 5:
  ```javascript
  const GA4_ID = 'G-YOUR-ID-HERE';
  ```

- **`ga4.config.js`** line 10:
  ```javascript
  measurementId: 'G-YOUR-ID-HERE',
  ```

### 3. Install Dependencies

```bash
npm install @react-google-analytics/core
```

### 4. Deploy

Push changes to production. GA4 will start tracking automatically.

---

## Events Being Tracked

### Core Events

| Event | Trigger | Data Points |
|---|---|---|
| **Page View** | User navigates to a route | page_path, page_title, timestamp |
| **Voice Control** | User toggles voice commands | command, success, timestamp |
| **Chat Message** | User sends a message | message_type, message_length, timestamp |
| **Project Interaction** | User opens/hovers/interacts with project | project_name, action, timestamp |
| **Settings Change** | User toggles a setting | setting_name, new_value, timestamp |
| **Integration Connected** | User connects a tool (Slack, GitHub, etc) | integration_name, success, timestamp |

### Accessibility Events

| Event | Trigger | Data Points |
|---|---|---|
| **Accessibility Panel Toggle** | User enables/disables accessibility panel | panel_enabled, colorblind_filter, timestamp |
| **Accessibility Feature Usage** | User activates feature (voice, keyboard nav, etc) | feature_name, action, timestamp |

### Export/Analytics Events

| Event | Trigger | Data Points |
|---|---|---|
| **Analytics Export** | User exports data | export_format, data_type, timestamp |
| **Time Entry Logged** | User logs time spent | duration_minutes, project, activity_type, timestamp |

---

## Custom Dashboard Setup (Google Analytics)

After 24-48 hours of data collection, create custom dashboards to monitor:

### Dashboard 1: Accessibility Adoption

**Metric**: % of users with accessibility panel enabled

**Card Types**:
- Scorecard: Adoption percentage
- Line chart: Adoption trend over 30 days
- Table: Most-used colorblind filters

**Segments**:
- Users with accessibility enabled vs. disabled
- Colorblind filter types (protanopia, deuteranopia, tritanopia)

### Dashboard 2: Feature Adoption

**Metric**: % of active users using each feature

**Card Types**:
- Scorecards: Voice control usage, Chat usage, Export usage
- Bar chart: Feature adoption rates ranked
- Pie chart: Time tracking vs. other activities

### Dashboard 3: Performance

**Metric**: System health and performance

**Card Types**:
- Scorecard: Page load time (avg)
- Line chart: Performance over time
- Table: Page performance by route

### Dashboard 4: Engagement Funnel

**Metric**: User conversion and retention

**Card Types**:
- Funnel: Dashboard → Projects → Analytics (e.g., completion rate)
- Cohort: User retention by signup date
- Line chart: DAU/MAU trends

---

## API Reference

All tracking functions are in **`analytics.js`**:

### Initialization
```javascript
import { initGA4 } from './analytics.js';

useEffect(() => {
  initGA4(); // Call once on app mount
}, []);
```

### Page Tracking
```javascript
import { trackPageView } from './analytics.js';

trackPageView('/projects', 'Projects Page');
```

### Voice Control
```javascript
import { trackVoiceControl } from './analytics.js';

trackVoiceControl('create_task', true); // success = true
```

### Chat Messages
```javascript
import { trackChatMessage } from './analytics.js';

trackChatMessage('user_message', inputValue.length);
```

### Project Interactions
```javascript
import { trackProjectInteraction } from './analytics.js';

trackProjectInteraction('Victor IA Website', 'opened');
trackProjectInteraction('Victor IA Website', 'hovered');
```

### Accessibility Features
```javascript
import { trackAccessibilityFeature } from './analytics.js';

trackAccessibilityFeature('voice_control', 'activated');
trackAccessibilityFeature('colorblind_filter', 'protanopia');
```

### Settings Changes
```javascript
import { trackSettingsChange } from './analytics.js';

trackSettingsChange('dark_mode', true);
trackSettingsChange('notifications', false);
```

### Integration Connections
```javascript
import { trackIntegrationConnection } from './analytics.js';

trackIntegrationConnection('Slack', true);
trackIntegrationConnection('GitHub', false);
```

### Custom Metrics
```javascript
import { trackAccessibilityAdoptionRate } from './analytics.js';

// After calculating adoption %
trackAccessibilityAdoptionRate(45.5); // 45.5%
```

---

## Real-Time Monitoring

After 24 hours of setup, monitor real-time events:

1. Go to **Google Analytics → Reports**
2. Click **Realtime**
3. Watch events stream in as users interact with Brain Tracker

---

## Viewing Reports

### Standard Reports (Auto-Generated by GA4)

- **User → Overview**: Daily Active Users, Session count
- **User → Demographics**: Age, Gender, Location (if consented)
- **User → Tech**: Browser, Device, OS
- **Events**: All custom events with event count, unique users, avg. value

### Custom Reports

Create custom reports in **Google Analytics → Reports → Create Report**:

**Example Report: Voice Control Adoption**
- Dimension: Date
- Metric: Event Count (voice_command_used)
- Filter: Event Name = voice_command_used

---

## Best Practices

### 1. Privacy & Consent

- GA4 respects Google Analytics consent mode
- If using cookie consent banner, sync with GA4 signals
- No sensitive user data is tracked

### 2. Data Quality

- Verify events appear in Real-Time view within 1 minute
- Check event parameters in **GA4 → Events**
- Use DebugView mode during development: set `debug_mode: true` in ga4.config.js

### 3. Custom Dimensions

To add custom properties (e.g., user_type, plan_level):

Edit **`analytics.js`** in `initGA4()`:
```javascript
window.gtag('config', GA4_ID, {
  user_type: userType, // 'free', 'premium', 'trial'
  plan_level: planLevel,
});
```

---

## Troubleshooting

### Events not appearing in GA4

- [ ] GA4 ID is correct (check ga4.config.js)
- [ ] 24-48 hours have passed since setup
- [ ] No Ad Blocker blocking Google Analytics
- [ ] Check Browser Console for errors

**Debug**: Add to browser console:
```javascript
window.dataLayer.push({event: 'test_event'});
```

### Custom Dashboard not showing data

- [ ] Check that events have been triggered (Real-Time view)
- [ ] Ensure dimension/metric names match event parameter names
- [ ] Try refreshing the dashboard after 1-2 hours

### Missing events in reports

- [ ] Verify event name in analytics.js matches GA4 settings
- [ ] Check event parameter spelling (case-sensitive)
- [ ] Ensure function is imported and called in component

---

## Next Steps

1. **Day 1**: Set up GA4 ID and verify Real-Time events
2. **Day 2**: Deploy to production
3. **Day 3**: Check first reports in Google Analytics
4. **Week 1**: Create custom dashboards
5. **Week 2**: Analyze user behavior and iterate

---

## References

- [Google Analytics 4 Docs](https://support.google.com/analytics/answer/10089681)
- [Event Tracking Best Practices](https://support.google.com/analytics/answer/9964632)
- [Custom Dimensions & Metrics](https://support.google.com/analytics/answer/10075209)

---

**Last Updated**: June 7, 2026  
**Brain Tracker Version**: 1.0.0  
**GA4 Setup**: Complete

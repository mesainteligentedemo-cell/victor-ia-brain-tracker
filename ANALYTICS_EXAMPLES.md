# Brain Tracker — Analytics Usage Examples

## Integration Points

This document shows exactly where and how analytics are integrated into Brain Tracker components.

---

## 1. Page Navigation Tracking

**File**: `app.jsx` — Sidebar Component

**When**: User clicks on a navigation item

```javascript
onClick={() => {
  onNavigate(item.path);
  trackPageView(item.path, item.label); // Track navigation
}}
```

**Events Generated**:
- `page_view` when user navigates to `/projects`
- `page_view` when user navigates to `/analytics`
- `page_view` when user navigates to `/settings`

**GA4 Data Points**:
```
page_path: "/projects"
page_title: "Proyectos"
timestamp: "2026-06-07T14:30:45.123Z"
```

---

## 2. Voice Control Tracking

**File**: `app.jsx` — Header Component

**When**: User toggles voice control button

```javascript
const handleVoiceCommand = () => {
  const newState = !voiceActive;
  setVoiceActive(newState);
  trackAccessibilityFeature('voice_control', newState ? 'activated' : 'deactivated');
  trackVoiceControl('voice_toggle', true);
};
```

**Events Generated**:
- `accessibility_feature_usage` with feature="voice_control"
- `voice_command_used` with command="voice_toggle"

**GA4 Data Points**:
```
feature: "voice_control"
action: "activated" | "deactivated"
success: true
timestamp: "2026-06-07T14:30:45.123Z"
```

**Use Case**: Monitor what % of users enable voice control (adoption rate).

---

## 3. Chat Message Tracking

**File**: `app.jsx` — ChatComponent

**When**: User sends a message to the AI assistant

```javascript
const sendMessage = async (e) => {
  e.preventDefault();
  if (!inputValue.trim()) return;

  // Track message sent
  trackChatMessage('user_message', inputValue.length);

  const userMessage = {
    id: Date.now(),
    text: inputValue,
    sender: 'user',
    timestamp: new Date().toISOString(),
  };

  await saveMessage(userMessage);
  // ... rest of logic
};
```

**Events Generated**:
- `chat_message_sent` for each message

**GA4 Data Points**:
```
message_type: "user_message"
message_length: 156 (character count)
timestamp: "2026-06-07T14:30:45.123Z"
```

**Use Case**: 
- Measure chat engagement (daily messages sent)
- Detect power users (high message frequency)
- Analyze message length patterns (quick commands vs. detailed queries)

---

## 4. Project Interaction Tracking

**File**: `app.jsx` — ProjectsPage Component

**When**: User hovers over or clicks on a project

```javascript
onClick={() => trackProjectInteraction(proj, 'opened')}
onMouseEnter={() => {
  setHoveredProj(proj);
  trackProjectInteraction(proj, 'hovered');
}}
```

**Events Generated**:
- `project_interaction` with action="hovered" (hover trigger)
- `project_interaction` with action="opened" (click trigger)

**GA4 Data Points**:
```
project_name: "Victor IA Website"
action: "hovered" | "opened"
timestamp: "2026-06-07T14:30:45.123Z"
```

**Use Case**:
- Identify most popular projects
- Track project engagement funnel (hover → click → open)
- See which projects are accessed most frequently

---

## 5. Settings Change Tracking

**File**: `app.jsx` — SettingsPage Component

**When**: User toggles a setting checkbox

```javascript
const handleSettingChange = (settingName) => {
  const newValue = !settings[settingName];
  setSettings({ ...settings, [settingName]: newValue });
  
  // Track the setting change to GA4
  trackAccessibilityFeature(`setting_${settingName}`, newValue ? 'enabled' : 'disabled');
};

// Called when checkbox is toggled
<input
  type="checkbox"
  checked={value}
  onChange={() => handleSettingChange(setting)}
/>
```

**Events Generated**:
- `accessibility_feature_usage` for each setting change

**GA4 Data Points**:
```
feature: "setting_Notificaciones"
action: "enabled" | "disabled"
timestamp: "2026-06-07T14:30:45.123Z"
```

**Use Case**:
- Measure adoption of each setting (which settings do users enable?)
- Identify accessibility needs (high enabling of certain accessibility features)
- A/B test setting defaults

---

## 6. Integration Connection Tracking

**File**: `app.jsx` — IntegrationsPage Component

**When**: User clicks "Conectar" button for Slack, GitHub, Figma, etc.

```javascript
const handleIntegrationConnect = (integration) => {
  const isConnecting = !connectedIntegrations[integration];
  setConnectedIntegrations({ ...connectedIntegrations, [integration]: isConnecting });
  
  // Track connection attempt
  trackAccessibilityFeature(`integration_${integration}`, isConnecting ? 'connected' : 'disconnected');
};

// Button behavior
<button
  onClick={() => handleIntegrationConnect(integration)}
  style={{
    background: connectedIntegrations[integration] ? DESIGN_TOKENS.colors.success : DESIGN_TOKENS.colors.amber,
  }}
>
  {connectedIntegrations[integration] ? 'Conectado' : 'Conectar'}
</button>
```

**Events Generated**:
- `accessibility_feature_usage` with feature="integration_Slack", etc.

**GA4 Data Points**:
```
feature: "integration_Slack"
action: "connected" | "disconnected"
timestamp: "2026-06-07T14:30:45.123Z"
```

**Use Case**:
- Track integration adoption rates
- Identify which integrations are most popular
- Understand user workflow integrations

---

## 7. Custom Dashboard Metrics

These are aggregate metrics you can calculate and send to GA4:

### Example: Accessibility Panel Adoption Rate

```javascript
// Calculate adoption rate from your backend or localStorage
const totalUsers = 1000;
const usersWithPanelEnabled = 450;
const adoptionRate = (usersWithPanelEnabled / totalUsers) * 100;

// Send to GA4
trackAccessibilityAdoptionRate(45); // 45%
```

**Used For**: Monitor overall adoption of accessibility features over time.

### Example: Colorblind Filter Usage

```javascript
const filterUsage = {
  'protanopia': 156,
  'deuteranopia': 203,
  'tritanopia': 89,
};

for (const [filter, count] of Object.entries(filterUsage)) {
  trackColorblindFilterUsage(filter, count);
}
```

**Used For**: Understand which accessibility filters users need most.

---

## 8. Real-Time Monitoring Dashboard

**In Google Analytics**, you can view real-time events:

1. Go to **Google Analytics → Reports → Realtime**
2. See events as they happen:
   - User navigates to `/analytics` → `page_view` appears
   - User clicks a project → `project_interaction` appears
   - User sends a message → `chat_message_sent` appears

---

## Complete Integration Checklist

- [x] GA4 module created (`analytics.js`)
- [x] GA4 config file created (`ga4.config.js`)
- [x] Page navigation tracking in Sidebar
- [x] Voice control tracking in Header
- [x] Chat message tracking in ChatComponent
- [x] Project interaction tracking in ProjectsPage
- [x] Settings change tracking in SettingsPage
- [x] Integration connection tracking in IntegrationsPage
- [x] GA4 initialized on app mount (BrainTrackerApp)
- [x] Setup documentation (GA4_SETUP.md)
- [ ] Deploy to production
- [ ] Verify events in GA4 Real-Time view (after deployment)
- [ ] Create custom dashboards (after 24-48 hours of data)

---

## Testing Locally (Optional)

To test GA4 without sending to production:

1. **Install GA4 Debugger Chrome extension**
2. Open DevTools → DebugView
3. Enable debug mode in `analytics.js`:
   ```javascript
   window.gtag('config', GA4_ID, {
     debug_mode: true, // Add this line
   });
   ```
4. Click around app and see events logged to console

---

## Key Metrics to Monitor (First 30 Days)

| Metric | Target | Benchmark |
|---|---|---|
| Page Views | 5,000+ | Industry avg: 3-10K |
| Chat Messages | 1,000+ | Engagement metric |
| Voice Control Adoption | 10-30% | Accessibility adoption |
| Project Clicks | 500+ | Feature usage |
| Settings Changes | 200+ | User customization |
| Integration Connections | 50+ | Workflow adoption |

---

## Next Steps

1. Replace `G-XXXXXXXXXX` with your actual GA4 ID
2. Run `npm install @react-google-analytics/core`
3. Deploy to production
4. Wait 24-48 hours for data collection
5. Create custom dashboards in Google Analytics
6. Monitor real-time events and set up alerts


# Brain Tracker — User Guide

Complete guide for end-users of the Brain Tracker app.

## Table of Contents
1. Getting Started
2. Dashboard Overview
3. Projects
4. Chats & Conversations
5. Analytics & Insights
6. Settings & Preferences
7. Mobile App Guide
8. Troubleshooting

---

## 1. Getting Started

### First Login
1. Visit [victor-ia-brain-tracker.vercel.app](https://victor-ia-brain-tracker.vercel.app)
2. Click **Sign In with Google**
3. Select your Google account
4. Grant permissions (profile, email)
5. You're in! Your dashboard loads automatically

### First Time Setup
On first login, you'll see:
- Welcome screen with onboarding tour
- Prompt to create your first project
- Tour of the dashboard (skip or complete)
- Mobile app download link

---

## 2. Dashboard Overview

### Main Navigation
```
┌─────────────────────────────────────────┐
│ Brain Tracker    [Search] [Theme] [Menu] │
├─────────────────────────────────────────┤
│ Workspace                                 │
│ ├─ Projects (pinned + recent)            │
│ ├─ Chats (last 10)                       │
│ ├─ Insights (notifications)              │
│ └─ Team (if organization account)        │
└─────────────────────────────────────────┘
```

### Key Metrics
On the main dashboard, you see:
- **Total Projects:** Number of active projects
- **Active Chats:** Conversations in progress
- **This Week's Activity:** Messages sent, insights gained
- **Team Insights:** If you're on a team account

### Dark Mode / Light Mode
- Toggle in header (sun/moon icon)
- Colorblind-safe palettes available in Settings
- Mobile auto-detects system preference

---

## 3. Projects

### Create a Project

1. Click **+ New Project** button
2. Fill in:
   - **Name:** e.g., "Q2 Marketing Strategy"
   - **Description:** Optional context
   - **Icon/Emoji:** Visual identifier
3. Click **Create**
4. Project appears in sidebar + dashboard

### Project Details Page

Each project shows:
- **Title & Description**
- **Chat History:** All conversations in this project
- **Collaborators:** Who has access (if team account)
- **Created Date & Size:** Storage usage
- **Quick Stats:** Total messages, insights

### Manage Projects

**Rename:** Click project name → edit → Save  
**Archive:** Right-click → Archive (hides from list)  
**Delete:** Right-click → Delete (permanent, no recovery)  
**Share:** (Team/Pro accounts) Click "Share" → add email  
**Export:** Right-click → Export as JSON  

---

## 4. Chats & Conversations

### Create a Chat

1. Inside a project, click **+ New Chat**
2. Name it (or leave default "Chat #X")
3. Optionally add initial message for context
4. Chat opens and ready to use

### Using the Chat

```
┌──────────────────────────────┐
│  Chat Title          [Options]│
├──────────────────────────────┤
│  [Avatar] Me:                 │
│  "What should we focus on?"   │
│                               │
│  [Avatar] Brain:              │
│  "Based on your data..."      │
│  [⭐ Helpful] [👎]            │
├──────────────────────────────┤
│ [Type message...] [Send] [+]  │
└──────────────────────────────┘
```

### Features

**React to messages:** Click emoji icon → pick reaction  
**Mark helpful:** Click ⭐ to save to Insights  
**Copy text:** Hover over message → copy icon  
**Regenerate response:** Click 🔄 icon  
**Delete message:** Click ⋯ → Delete  
**Context window:** System shows ~10 previous messages for AI context  

### Chat History

Each chat keeps full message history. You can:
- **Search within chat:** Ctrl+F or Cmd+F
- **Export chat:** Click ⋯ → Export as PDF/JSON
- **Share chat:** Click ⋯ → Copy link (generates shareable URL)
- **Archive chat:** Right-click on chat name → Archive

---

## 5. Analytics & Insights

### Insights Panel

Located in sidebar under "Insights" — shows:
- **Most helpful messages** (marked with ⭐)
- **Action items** (mentioned in chats)
- **Key findings** (extracted from conversations)
- **Engagement metrics** (weekly, monthly)

### Analytics Dashboard

Go to **Settings → Analytics** to see:

#### Activity Graph
- Messages per day (last 30 days)
- Response time trends
- Peak activity hours

#### Project Breakdown
- Messages per project
- Most active projects
- Idle projects

#### Chat Metrics
- Total chats created
- Average chat length
- Longest ongoing conversations

#### Insights Generated
- Total insights extracted
- Most common topics
- Actionable recommendations

### Exporting Data

1. Go to **Settings → Data & Privacy**
2. Click **Export All Data**
3. Choose format: JSON or CSV
4. Email sent with download link (valid 7 days)

---

## 6. Settings & Preferences

### Profile Settings

**Settings → Profile**
- Change name / avatar
- Update email
- Delete account (irreversible)

### Notifications

**Settings → Notifications**
- Email when new insights
- Digests (daily/weekly)
- Disable all notifications

### Display

**Settings → Display**
- Theme (dark/light/system)
- Colorblind mode (Deuteranopia, Protanopia, Tritanopia)
- Font size
- Compact/relaxed layout

### Privacy & Security

**Settings → Privacy & Security**
- Manage connected apps
- Sessions (active devices)
- Two-factor authentication (coming soon)
- Data retention policy (currently 1 year, then archived)

### Billing (Pro Plans)

**Settings → Billing**
- Current plan
- Usage stats vs. limits
- Upgrade / downgrade
- Payment method
- Invoice history

---

## 7. Mobile App Guide

### Download

- **iOS:** [TestFlight link during beta](https://testflight.apple.com/) → [App Store when released]
- **Android:** [Google Play Store](https://play.google.com/store/)

### First Launch

1. Open app
2. Tap **Sign In**
3. Select "Google" or "Email"
4. Grant permissions (camera, notifications)
5. Onboarding tour (skip or complete)

### Main Features

#### Home Tab
- Recent projects (swipe to refresh)
- Quick-start chat button
- Notifications badge

#### Projects Tab
- List of all projects
- Pull-to-refresh
- Search by name
- Tap to open project

#### Chats Tab
- Latest chats across all projects
- Sorted by recency
- Swipe left to delete
- Long-press to pin

#### Insights Tab
- All saved insights
- Filter by tag / date
- Search insights
- Share individual insights

#### Settings Tab
- Profile (name, avatar)
- Notifications
- Display (dark/light)
- About version

### Offline Mode

- Chat list available offline
- Can view past messages
- Cannot send messages until online
- Queues messages automatically when reconnected

### Push Notifications

**Enable in app settings:**
- New insights generated
- Collaborator activity (team accounts)
- Weekly digests (optional)
- System alerts

---

## 8. Troubleshooting

### "Can't Sign In"
- Check internet connection
- Clear browser cookies: Settings → Privacy → Clear browsing data
- Try incognito/private window
- Try different browser
- Reset Google password if needed

### "Messages Not Sending"
- Check internet (Wi-Fi or mobile data)
- Wait 5 seconds (may be queued)
- Refresh page (Ctrl+R / Cmd+R)
- Log out and back in
- Check rate limits: max 30 messages/minute per chat

### "Can't Find My Project"
- Use search bar (Ctrl+K / Cmd+K)
- Check "Archived Projects" toggle
- Project might be deleted
- Sign in with correct Google account

### "Insights Not Updating"
- Insights update every 10 minutes
- Manually refresh: pull-down gesture (mobile) or F5 (web)
- Check Settings → Notifications (might be disabled)
- Need at least 3 messages for AI to extract insights

### "Can't Export Data"
- Wait for email (may take 2-5 minutes)
- Check spam folder
- Try smaller export (single project)
- Contact support@victor-ia.com

### "Mobile App Crashes"
- Restart app
- Restart phone
- Update app to latest version
- Clear app cache (Settings → Apps → Brain Tracker → Storage → Clear Cache)
- Reinstall if problem persists

### "Colorblind Mode Looks Wrong"
- Available modes: Deuteranopia, Protanopia, Tritanopia, Monochromacy
- Try different mode in Settings → Display
- Report issues: support@victor-ia.com with screenshot

---

## FAQ

**Q: How long are my projects stored?**  
A: Indefinitely (until you delete). We back up daily. No automatic deletion.

**Q: Can I download my data?**  
A: Yes! Settings → Data & Privacy → Export All Data

**Q: Can I use Brain Tracker with my team?**  
A: Yes, on Pro+ plans. Invite via Settings → Team → Add member

**Q: How much does it cost?**  
A: Free tier (limited), Pro ($10/mo), Team ($50/mo, 10 users)

**Q: Is my data private?**  
A: Yes. Data encrypted in transit and at rest. See Privacy Policy.

**Q: Can I delete my account?**  
A: Yes, Settings → Profile → Delete Account (permanent)

**Q: Do you store my conversations with the AI?**  
A: Yes, encrypted on our servers. You can export or delete anytime.

**Q: How do I report a bug?**  
A: Click Help (?) in footer → Report issue, or email support@victor-ia.com

---

**Last updated:** 2026-06-07  
**Version:** 2.0  
**Support:** support@victor-ia.com

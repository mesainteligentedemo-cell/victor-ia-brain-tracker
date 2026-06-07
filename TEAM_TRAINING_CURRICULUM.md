# Brain Tracker — Team Training Curriculum

**Duration:** 5 hours (1h per session) + labs + Q&A  
**Audience:** Operations, DevOps, Backend, Frontend, QA  
**Certification:** Operator, Developer, Release Manager  
**Last Updated:** 2026-06-07

---

## 📋 Pre-Training Requirements

- GitHub access to brain-tracker repo
- Vercel dashboard access
- Firebase Console access
- Sentry account access
- Google Analytics 4 access
- Laptop/desktop for labs

**Pre-work:** Read `ARCHITECTURE.md` (30 min)

---

## Session 1: System Architecture (1 hour)

**Learning Outcomes:**
- [ ] Understand Brain Tracker tech stack
- [ ] Explain data flow (frontend → backend → DB)
- [ ] Map mobile app architecture
- [ ] Know deployment infrastructure

### 1.1 Tech Stack Overview (15 min)

**Frontend:**
- React 18 + TypeScript
- Next.js 14 (SSR/static export)
- Tailwind CSS + Headless UI
- Zustand (state management)
- TanStack Query (server cache)

**Backend:**
- Node.js + Express
- PostgreSQL (primary)
- Redis (cache)
- Bull (job queue)

**Mobile:**
- React Native 0.73
- Expo (dev / EAS for builds)
- Redux (state)
- React Query (server sync)

**DevOps:**
- Vercel (frontend)
- Heroku/Railway (backend)
- AWS RDS (database)
- Cloudinary (media)

### 1.2 Data Flow Diagram (10 min)

```
User Device (mobile/web)
    ↓
Frontend (React / Next.js)
    ├─ TanStack Query
    └─ Zustand store
    ↓
API Gateway (v2 REST + GraphQL)
    ├─ Auth middleware
    ├─ Rate limiter
    └─ Error handler
    ↓
Backend (Express + Bull)
    ├─ Controller → Service → DB
    ├─ Job queue (async tasks)
    └─ Webhook handler
    ↓
Database (PostgreSQL + Redis)
    ├─ User profiles
    ├─ Goals / metrics
    └─ Activity logs
```

### 1.3 Mobile App Architecture (15 min)

**Development:**
- Local dev: `expo start`
- TestFlight (iOS) / Google Play Internal Testing (Android)
- EAS builds (cloud compilation)
- Crash reporting (Crashlytics)

**Distribution:**
- App Store (iOS)
- Google Play (Android)
- Version management (Firebase Remote Config)

**Key files:**
- `app.json` — app metadata
- `eas.json` — build config
- `src/screens/` — screen components
- `src/api/` — API client

### 1.4 Infrastructure & Deployment (20 min)

**Frontend (Vercel):**
- Automatic deploys on `main` push
- Preview deployments on PR
- Environment variables via `.env.local`
- Redeployments on secrets rotate

**Backend (Railway/Heroku):**
- Docker container
- GitHub integration (auto-redeploy on push)
- Environment variables via dashboard
- Log streaming via `railway logs`

**Database (AWS RDS):**
- Automated backups (daily)
- Read replicas (for scaling)
- Connection pooling (PgBouncer)
- Failover (Multi-AZ)

**Monitoring Infrastructure:**
- Sentry (error tracking)
- Google Analytics 4 (user behavior)
- Firebase Crashlytics (mobile crashes)
- Custom dashboards (DataBox / Grafana)

---

## Session 2: Monitoring & Alerting (1 hour)

**Learning Outcomes:**
- [ ] Navigate Sentry dashboard
- [ ] Interpret GA4 events
- [ ] Configure alert rules
- [ ] Execute emergency response

### 2.1 Sentry Setup & Navigation (15 min)

**Access:** https://sentry.io/organizations/victor-ia/

**Key pages:**
- Issues → sorted by frequency & recency
- Performance → transaction speeds
- Release tracking → connect to GitHub releases
- Team & alerts → configure who gets notified

**Common issues to watch:**
- API 500 errors → check backend logs
- Network timeouts → check API performance
- Mobile crashes → Crashlytics tab
- Database connection pool exhausted → scale backend

### 2.2 GA4 Insights & Interpretation (15 min)

**Access:** https://analytics.google.com/

**Key metrics:**
- Daily Active Users (DAU)
- Session duration
- Conversion funnel (signup → onboarding → first goal)
- Retention (Day 1, Day 7, Day 30)

**Reports to check weekly:**
- User acquisition (where they came from)
- Feature adoption (which features are used most)
- Funnel drops (where users abandon the flow)

**Sample query (BigQuery):**
```sql
SELECT
  user_pseudo_id,
  COUNT(DISTINCT session_id) as sessions,
  SUM(engagement_time_msec) / 1000 as time_sec
FROM `analytics_XX.events_*`
WHERE event_name = 'screen_view'
  AND _TABLE_SUFFIX BETWEEN
    FORMAT_DATE('%Y%m%d', DATE_SUB(CURRENT_DATE(), INTERVAL 7 DAY))
    AND FORMAT_DATE('%Y%m%d', CURRENT_DATE())
GROUP BY user_pseudo_id
ORDER BY time_sec DESC
LIMIT 10;
```

### 2.3 Alert Rules & On-Call (15 min)

**Sentry Alert Rules:**
- Error rate > 5% → Slack #incidents
- P95 response time > 2s → Slack #performance
- Database CPU > 80% → Slack #infrastructure

**On-call schedule:** PagerDuty (rotates weekly)

**Severity levels:**
- P1 (Critical): Service down, data loss → immediate
- P2 (High): Degradation, 1-5% users affected → 15 min
- P3 (Medium): New issue, <1% users → 1 hour
- P4 (Low): Warnings only → next business day

### 2.4 Emergency Response Playbook (15 min)

**Steps:**
1. Page on-call engineer via PagerDuty
2. Create Slack channel `#incident-YYYY-MM-DD-HH`
3. Declare incident severity (P1/P2/P3)
4. Assign incident commander
5. Check Sentry / logs for root cause
6. Implement fix (or rollback)
7. Deploy and verify
8. Post-mortem within 24h

**Rollback procedure:**
```bash
# If deployed 30 min ago and causing issues:
git revert -m 1 HEAD
git push origin main
# Vercel will auto-deploy previous version
```

---

## Session 3: Feature Rollout & A/B Testing (1 hour)

**Learning Outcomes:**
- [ ] Deploy with feature flags
- [ ] Set up A/B test
- [ ] Analyze results
- [ ] Execute rollback

### 3.1 Firebase Remote Config (15 min)

**Access:** Firebase Console → Remote Config

**Key flags currently deployed:**
- `enable_new_dashboard` (bool) — 0% (disabled)
- `new_ui_variant` (string) — "control"
- `ai_suggestions_enabled` (bool) — 100% (everyone)

**Workflow:**
1. Create flag in Firebase Console
2. Set condition (target users, segment, percentage)
3. Click "Publish"
4. App fetches config on startup + every 12h
5. Monitor adoption via GA4

**Code example:**
```javascript
import { getRemoteConfig, getValue } from 'firebase/remote-config';

const remoteConfig = getRemoteConfig();
const newDashboardEnabled = getValue(remoteConfig, 'enable_new_dashboard').asBoolean();

if (newDashboardEnabled) {
  return <NewDashboard />;
} else {
  return <OldDashboard />;
}
```

### 3.2 Rollout Stages (10 min)

**Safe rollout pattern:**
1. **0%** — Disabled (feature code is deployed but not visible)
2. **10%** — Early adopters (internal team + beta users)
3. **25%** — Early users (50% of active users at this point)
4. **50%** — Wider rollout
5. **100%** — Everyone

**Metrics to watch between stages:**
- Crash rate
- Error rate
- Feature-specific GA4 events
- Performance (load time, memory)

### 3.3 A/B Testing Setup (15 min)

**Use Google Optimize or Firebase A/B Testing:**

**Example: New onboarding flow**

1. Create variant in Firebase Console
   - Audience: New users only (via GA4 segment)
   - Variant A (control): Old flow
   - Variant B (treatment): New flow
   - Percentage: 50/50 split

2. Deploy in code:
```javascript
const isNewOnboarding = await getABTestVariant('onboarding_v2');
return isNewOnboarding ? <NewOnboarding /> : <OldOnboarding />;
```

3. Track success metrics in GA4:
   - Conversion rate
   - Time to complete
   - Error rate

4. Run for 2 weeks (or until N=10k users)

5. Analyze results → decide winner

### 3.4 Results Analysis & Rollback (20 min)

**Analysis checklist:**
- [ ] Minimum sample size met (N > 5k per variant)
- [ ] Statistically significant difference (p < 0.05)
- [ ] Primary metric improved
- [ ] Secondary metrics didn't degrade
- [ ] No new crash spikes
- [ ] Mobile & web both improved

**Sample results table:**
| Metric | Control | Variant | Winner |
|--------|---------|---------|--------|
| Conversion | 18.5% | 21.3% | Variant ✅ |
| Avg time | 5m 20s | 4m 10s | Variant ✅ |
| Errors | 2.1% | 2.0% | Variant ✅ |
| Crashes | 0.3% | 0.31% | Control (tie) |

**Decision rules:**
- 3+ wins → ship the variant
- Mixed results → investigate why
- Variant loses → revert and iterate

**Rollback:**
```bash
# Variant lost → turn off immediately
firebase deploy --only remoteconfig
# Set `onboarding_v2` to 0%
```

---

## Session 4: Mobile App Operations (1 hour)

**Learning Outcomes:**
- [ ] Build mobile app via EAS
- [ ] Deploy to TestFlight / Google Play
- [ ] Triage crashes
- [ ] Execute hotfix

### 4.1 TestFlight & Google Play Console (15 min)

**TestFlight (iOS):**
- App Store Connect → TestFlight → Builds
- Click "Add Build"
- Select from EAS Builds
- Add test notes (what changed)
- Send beta link to testers
- Review results in "Feedback" tab

**Google Play Console (Android):**
- All Apps → Brain Tracker → Release
- Internal testing → Upload APK/AAB
- Add release notes
- Invite testers via email
- Monitor crash rates

**Pre-flight checks:**
- [ ] Version number bumped
- [ ] Changelog written
- [ ] All critical bugs fixed
- [ ] Performance tested
- [ ] Accessibility tested

### 4.2 Build & Deployment Process (15 min)

**Automated (recommended):**
```bash
# Bump version
npm version patch  # 1.0.0 → 1.0.1
git push origin main

# EAS automatically triggers build
# Check status: eas build:list
eas build:list --platform ios
```

**Manual:**
```bash
# Create build
eas build --platform ios --local

# Test on simulator
eas build --platform ios --profile preview

# Deploy to TestFlight
eas build --platform ios --profile production

# Check status
eas build:list
```

**Build profiles (in eas.json):**
- `preview` — for internal testing on device
- `production` — for TestFlight / Play Console

### 4.3 Bug Triage & Hotfix (15 min)

**Crash categories:**
1. **Critical (P1)** — Blocks all users
   - Fix immediately
   - Cherry-pick to release branch
   - Deploy hotfix

2. **High (P2)** — Blocks feature for some users
   - Fix in next release
   - Bundle with other P2 fixes

3. **Low (P3)** — Rare, doesn't block usage
   - Fix next quarter

**Hotfix procedure:**
```bash
# Current release: v1.5.0
git checkout -b hotfix/crash-fix v1.5.0

# Apply fix
git add .
git commit -m "fix: Prevent null ref in goal reducer"

# Create tag
git tag v1.5.1

# Trigger build
eas build --platform ios --auto-submit

# Monitor via Firebase Crashlytics
```

### 4.4 Crash Handling (Crashlytics) (15 min)

**Access:** Firebase Console → Crashlytics

**Key metrics:**
- Crash-free users %
- Top crashing issues
- Affected users per issue

**Workflow:**
1. Issue appears in Crashlytics
2. Click to see stack trace
3. Assign to developer
4. Developer fixes & tags PR with "Fixes #123"
5. Merge to main
6. Build & deploy
7. Mark as "Closed" in Crashlytics

**Sample crash investigation:**
```
Crash: NullPointerException: Cannot read property 'goals' of undefined
File: GoalReducer.js:45
Affected: 347 users (0.8% of daily active)

Root cause: API returns null instead of []
Fix: Add default value in reducer
  state.goals = action.payload.goals || []
```

---

## Session 5: API & Integrations (1 hour)

**Learning Outcomes:**
- [ ] Navigate API v2 endpoints
- [ ] Debug API issues
- [ ] Manage n8n workflows
- [ ] Create custom webhook

### 5.1 API v2 Endpoints (15 min)

**Base URL:** `https://api.brain-tracker.io/v2`

**Authentication:**
```bash
curl -H "Authorization: Bearer $API_TOKEN" \
  https://api.brain-tracker.io/v2/goals
```

**Core endpoints:**

| Method | Endpoint | Purpose |
|--------|----------|---------|
| GET | `/users/:id` | Fetch user profile |
| GET | `/goals` | List user's goals |
| POST | `/goals` | Create goal |
| PATCH | `/goals/:id` | Update goal |
| DELETE | `/goals/:id` | Delete goal |
| GET | `/metrics/:goalId` | Get metrics for goal |
| POST | `/metrics/:goalId` | Log metric entry |
| GET | `/integrations` | List connected integrations |

**Example: Create goal**
```bash
curl -X POST https://api.brain-tracker.io/v2/goals \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Lose 10 lbs",
    "category": "health",
    "target": 10,
    "unit": "lbs",
    "deadline": "2026-12-31"
  }'
```

**Documentation:** [API_v2_COMPLETE_GUIDE.md](docs/API_v2_COMPLETE_GUIDE.md)

### 5.2 Debugging API Issues (15 min)

**Tools:**
- Postman (for testing endpoints)
- curl (for quick tests)
- Browser DevTools (Network tab)
- Backend logs (`railway logs`)

**Common issues:**

1. **401 Unauthorized**
   - Check token is valid: `jwt.io` (paste token)
   - Verify env var `API_TOKEN` is set
   - Token may have expired (regenerate)

2. **429 Rate Limited**
   - Rate limit: 100 req/min per user
   - Queue requests or add backoff
   - Contact ops for whitelist if needed

3. **500 Internal Server Error**
   - Check Sentry for stack trace
   - Check backend logs: `railway logs --follow`
   - Check database status: check AWS RDS console

**Testing query (to verify API is up):**
```bash
curl https://api.brain-tracker.io/v2/health
# Returns: {"status":"ok","timestamp":"2026-06-07T..."}
```

### 5.3 n8n Workflows (15 min)

**Access:** https://n8n.brain-tracker.io/

**Active workflows:**
- `daily-email-digest` — sends summary email every evening
- `slack-notifications` — posts goal completions to Slack
- `data-export` — exports user data on request
- `webhook-processor` — handles incoming webhooks

**Typical workflow structure:**
1. Trigger (schedule / webhook / manual)
2. Fetch data (API call)
3. Transform data (JS code node)
4. Conditional logic (IF/THEN)
5. Send output (email / Slack / DB update)

**Example: Daily digest email**
```
Trigger: Every day at 6 AM
  ↓
Fetch user data (API call to /users/:id)
  ↓
Fetch goals (API call to /goals)
  ↓
Generate summary (JS code)
  ↓
Send email (Gmail integration)
```

**To edit workflow:**
1. Click workflow name
2. Edit nodes
3. Click "Save" → deploys immediately
4. Test with "Execute workflow"

### 5.4 Custom Webhooks (15 min)

**Incoming webhook:** REST API that triggers n8n workflow

**Setup:**
1. In n8n, add "Webhook" trigger node
2. Note the webhook URL
3. Add authentication (webhook token)
4. Configure which fields to accept

**Example: Slack notification on goal completion**

n8n webhook config:
```
URL: https://n8n.brain-tracker.io/webhook/goal-completed
Method: POST
Auth: Bearer token_XYZ
Body: {
  "userId": "123",
  "goalId": "456",
  "completedAt": "2026-06-07T10:30:00Z"
}
```

Backend code (Node.js):
```javascript
app.post('/api/goals/:id/complete', async (req, res) => {
  const goal = await Goal.findByIdAndUpdate(req.params.id, { completed: true });
  
  // Trigger n8n webhook
  await fetch('https://n8n.brain-tracker.io/webhook/goal-completed', {
    method: 'POST',
    headers: { 'Authorization': 'Bearer token_XYZ' },
    body: JSON.stringify({
      userId: goal.userId,
      goalId: goal.id,
      completedAt: new Date(),
    }),
  });
  
  res.json({ success: true });
});
```

---

## Training Timeline

| Session | Topic | Duration | Date |
|---------|-------|----------|------|
| 1 | System Architecture | 1h | Week 1, Mon 10 AM |
| 2 | Monitoring & Alerting | 1h | Week 1, Tue 10 AM |
| 3 | Feature Rollout & A/B Testing | 1h | Week 1, Wed 10 AM |
| 4 | Mobile App Operations | 1h | Week 2, Mon 10 AM |
| 5 | API & Integrations | 1h | Week 2, Tue 10 AM |
| — | Hands-on Labs | 2h | Week 2, Wed 2 PM |
| — | Q&A + Emergency Drill | 1h | Week 2, Thu 10 AM |

---

## Next Document

→ See [TEAM_TRAINING_LABS.md](TEAM_TRAINING_LABS.md) for hands-on exercises  
→ See [TEAM_TRAINING_CERTIFICATION.md](TEAM_TRAINING_CERTIFICATION.md) for certification requirements

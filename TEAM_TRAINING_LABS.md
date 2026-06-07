# Brain Tracker — Hands-On Labs

**Duration:** ~2 hours (5 labs × 20 min each)  
**Audience:** All participants post-training  
**Format:** Pair programming (buddy system)  
**Last Updated:** 2026-06-07

---

## Lab Overview

| Lab | Task | Outcome | Time |
|-----|------|---------|------|
| Lab 1 | Deploy feature flag | 10% → 25% rollout | 25 min |
| Lab 2 | Create A/B test | Variant lives in Firebase | 25 min |
| Lab 3 | Analyze Sentry errors | Triage & assign 2 crashes | 25 min |
| Lab 4 | Build n8n workflow | Create webhook → Slack | 25 min |
| Lab 5 | Run load test | Benchmark: baseline vs stress | 20 min |

**Prerequisites:**
- All participants completed Sessions 1-5
- Firebase, Sentry, n8n access verified
- GitHub repo cloned locally

---

## Lab 1: Deploy Feature Flag (25 min)

**Objective:** Safely roll out a feature to increasing % of users

**Scenario:**
You're launching a new "AI Suggestions" feature for goal recommendations. Currently it's at 0% (disabled). You need to:
1. Enable for 10% (internal team + beta users)
2. Monitor for 24h
3. Expand to 25% if stable

### Step 1: Set up feature flag in Firebase (5 min)

**In Firebase Console:**
1. Go to Remote Config
2. Click "Add Parameter"
3. Name: `ai_suggestions_enabled` (if not exists)
4. Value type: Boolean
5. Default value: `false`
6. Click "Save"

### Step 2: Create targeting condition (5 min)

**Create new version:**
1. Click "New version" (if prompted)
2. Find `ai_suggestions_enabled` parameter
3. Click "Add another value"
4. Set condition:
   - Type: "User property"
   - Property: `is_beta_tester`
   - Matches any of: `true`
   - Value: `true`
5. Set percentage: `100%` of beta testers

### Step 3: Monitor rollout (5 min)

**In Google Analytics:**
1. Go to Events
2. Filter: `event_name = 'ai_suggestion_shown'`
3. Check volume (should be ~10% of daily active users)
4. Note: take screenshot of event count

### Step 4: Expand rollout (5 min)

**Back to Firebase Remote Config:**
1. Create new version
2. Find parameter
3. Click condition again
4. Change percentage: `100%` → affects 25% of all users
5. Click "Publish"

**Success:** You've safely rolled out a feature using staged percentages.

---

## Lab 2: Create A/B Test (25 min)

**Objective:** Set up an A/B test to compare two onboarding flows

**Scenario:**
Product wants to test a new "Quick Onboarding" (3 steps) vs old (7 steps). You'll set up the test and measure which converts better.

### Step 1: Create Firebase A/B Test (8 min)

**In Firebase Console:**
1. Go to A/B Testing
2. Click "Create experiment"
3. Fill in:
   - Experiment name: `onboarding_quick_vs_standard`
   - Objective metric: `user_sign_up` (primary success metric)
4. Click "Create"

### Step 2: Define experiment variants (8 min)

**Control (keep existing):**
- Name: `standard_onboarding`
- Remote Config parameter: `onboarding_variant = "standard"`

**Variant:**
- Name: `quick_onboarding`
- Remote Config parameter: `onboarding_variant = "quick"`

### Step 3: Target audience (5 min)

**Set experiment rules:**
- Audience: New users only (exclude returning)
- Percentage split: 50% / 50%
- Start date: Today
- Duration: 14 days

### Step 4: Monitor results (4 min)

**After publishing:**
1. GA4 will split traffic
2. Check Results tab after 48h for initial data
3. Look at:
   - Conversion rate per variant
   - Sample size
   - Statistical significance

**Success:** Your A/B test is live and collecting data.

---

## Lab 3: Analyze Sentry Errors (25 min)

**Objective:** Triage crashes and assign to developers

**Scenario:**
Your team shipped v1.4.0 2 hours ago. Three new crashes appeared in Sentry. You need to prioritize & assign them.

### Step 1: Access Sentry Issues (3 min)

1. Open https://sentry.io/organizations/victor-ia/
2. Go to **Issues**
3. Filter by:
   - Environment: `production`
   - Release: `v1.4.0`
   - Status: `Unresolved`

### Step 2: Triage first crash (8 min)

**Example crash:** `TypeError: Cannot read property 'goals' of undefined`

For the top crash:
1. Click to open
2. Read the stack trace
3. Find file/line number
4. Note affected user count
5. Check if it's from v1.4.0 (regression)
6. Write a summary:

```
CRASH TRIAGE — TypeError in GoalCard.tsx

File: src/screens/GoalCard.tsx, line 45
Error: Cannot read property 'goals' of undefined
Affected: 127 users (0.3% of daily)
First seen: 2026-06-07 14:23 UTC
Frequency: 15 errors/min

ROOT CAUSE:
API returns {goals: null} instead of {goals: []}
GoalCard tries to map goals without checking

FIX:
In reducer: state.goals = action.payload.goals || []

SEVERITY: P2 (High)
ASSIGN TO: Frontend team lead
```

### Step 3: Assign to developer (5 min)

1. In Sentry issue view
2. Click "Assign to..." dropdown
3. Select team member
4. Add comment with summary (paste above)
5. Click "Assign"

### Step 4: Create GitHub issue (4 min)

**For each crash:**
1. Open GitHub repo
2. Create new Issue with:
   - Title: `[Crash] Cannot read property 'goals' of undefined`
   - Body: (paste Sentry summary)
   - Label: `bug` + `critical`
   - Assign to developer

### Step 5: Track fix (5 min)

**Once developer creates PR:**
1. In Sentry, link the commit hash
2. Monitor crash rate in real-time
3. Once fix is deployed, close Sentry issue

**Success:** You've triaged 2-3 crashes and created a process.

---

## Lab 4: Build n8n Workflow (25 min)

**Objective:** Create a workflow that sends Slack notifications for completed goals

**Scenario:**
Every time a user completes a goal, the backend sends a webhook to n8n. Your workflow should:
1. Receive webhook
2. Fetch user details
3. Format message
4. Send to Slack channel

### Step 1: Set up webhook trigger (5 min)

**In n8n (https://n8n.brain-tracker.io/):**
1. Create new workflow
2. Click "Add first step"
3. Search "Webhook"
4. Select "Webhook" trigger
5. Configure:
   - HTTP Method: POST
   - Note the webhook URL (copy it)
6. Save draft

**Webhook URL format:**
```
https://n8n.brain-tracker.io/webhook/goal-completed
```

### Step 2: Add API call node (5 min)

1. Click "+" to add step
2. Search "HTTP Request"
3. Configure:
   - Method: GET
   - URL: `https://api.brain-tracker.io/v2/users/{{ $json.userId }}`
   - Headers: `Authorization: Bearer {{ env.API_TOKEN }}`
4. Save

### Step 3: Format Slack message (5 min)

1. Add step: "Function"
2. Write JavaScript:
```javascript
return [{
  text: `🎉 Goal completed!\n${body.userName} just completed "${body.goalName}"`,
  userId: body.userId
}];
```

### Step 4: Send to Slack (5 min)

1. Add step: "Slack"
2. Connect Slack workspace (authorize if needed)
3. Configure:
   - Channel: `#achievements`
   - Message: Use the formatted text from step 3
4. Click "Save"

### Step 5: Test workflow (5 min)

1. Click "Execute workflow"
2. Paste sample data:
```json
{
  "userId": "123",
  "goalName": "Run 5K",
  "userName": "Alice"
}
```

3. Check that Slack message appears in `#achievements`

**Success:** Your workflow is live and processing goal completions.

---

## Lab 5: Run Load Test (20 min)

**Objective:** Benchmark API performance under load

**Scenario:**
You want to know: how many concurrent users can the API handle? Current baseline is stable at 100 req/s. You'll test against 500 req/s to see if it degrades.

### Step 1: Set up Artillery test (5 min)

**Create file: `load-test.yml`**

```yaml
config:
  target: "https://api.brain-tracker.io/v2"
  phases:
    - duration: 60
      arrivalRate: 100
      name: "Baseline load"
    - duration: 60
      arrivalRate: 250
      name: "Ramp up"
    - duration: 60
      arrivalRate: 500
      name: "Peak load"

scenarios:
  - name: "Typical user flow"
    flow:
      - get:
          url: "/goals"
          headers:
            Authorization: "Bearer {{ env.API_TOKEN }}"
      - post:
          url: "/metrics/{{ goalId }}"
          headers:
            Authorization: "Bearer {{ env.API_TOKEN }}"
          json:
            value: 10
            unit: "lbs"
            timestamp: "{{ now }}"
```

### Step 2: Install Artillery (2 min)

```bash
npm install -g artillery
```

### Step 3: Run test (8 min)

```bash
artillery run load-test.yml --output report.json
```

**Monitor during test:**
- Open Sentry → Performance
- Watch request latency
- Check database CPU (AWS RDS console)

### Step 4: Analyze results (5 min)

After test completes:

```bash
artillery report report.json
```

This generates an HTML report showing:
- Response time distribution
- Error rate
- Throughput (requests/sec)
- 95th percentile latency

**Success criteria:**
- P95 latency < 2s
- Error rate < 1%
- Throughput: target 500 req/s achieved

**Results table example:**
| Metric | Baseline | Peak Load | Status |
|--------|----------|-----------|--------|
| P50 latency | 180ms | 210ms | ✅ OK |
| P95 latency | 890ms | 1.2s | ✅ OK |
| P99 latency | 2.1s | 4.5s | ⚠️ Degraded |
| Error rate | 0.1% | 0.8% | ✅ OK |

**If P99 > 5s or errors > 5%:**
- Database might be bottleneck
- Check AWS RDS for connection pool exhaustion
- Contact DevOps to scale backend or DB

---

## Lab Completion Checklist

By end of labs, team should have:

- [ ] Lab 1: Feature flag deployed (visible in GA4)
- [ ] Lab 2: A/B test running (collecting data)
- [ ] Lab 3: Sentry crashes triaged (2-3 GitHub issues created)
- [ ] Lab 4: n8n workflow processing webhooks (test message in Slack)
- [ ] Lab 5: Load test report generated (saved for reference)

---

## Next Step

→ Complete [TEAM_TRAINING_CERTIFICATION.md](TEAM_TRAINING_CERTIFICATION.md) for role-based certification

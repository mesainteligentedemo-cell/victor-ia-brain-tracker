# Brain Tracker — Operational Runbooks

**Purpose:** Step-by-step guides for common operations  
**Audience:** On-call engineers, operations team  
**Last Updated:** 2026-06-07

---

## Quick Reference Card

Print this & keep at desk:

```
EMERGENCY CONTACTS:
- On-Call: PagerDuty app
- Tech Lead: @name in Slack
- VP Eng: VP-name@company.com

CRITICAL LINKS:
- Sentry: https://sentry.io/organizations/victor-ia/
- GA4: https://analytics.google.com/ (Brain Tracker property)
- Firebase: https://console.firebase.google.com/
- Vercel: https://vercel.com/victor-ia/
- Status page: https://status.brain-tracker.io/

CRITICAL METRICS:
- Error rate: target < 0.5%
- P95 latency: target < 2s
- Crash-free users: target > 99.5%
- Uptime: target 99.9%

ESCALATION MATRIX:
P1 (down):         Page on-call immediately
P2 (degradation):  Slack #incidents + page in 15 min
P3 (small issue):  Create GitHub issue + monitor
```

---

## Runbook 1: Incident Response (P1 — Service Down)

**Severity:** Service is completely down or unusable  
**Examples:** API down, login broken, app crashes on open  
**Target response time:** < 5 minutes

### Step 1: Declare Incident (1 min)

```bash
# 1. Page on-call engineer
# Open PagerDuty app → Incident → Acknowledge

# 2. Create Slack channel
#slack-incident-2026-06-07-14
/create-incident P1 "Login broken for all users"

# 3. Post summary
```

**Template Slack message:**
```
🚨 P1 INCIDENT: Login Broken
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Severity: P1 (all users)
Detected: 2026-06-07 14:32 UTC
Impact: 100% of users cannot login
Status: INVESTIGATING

Incident Commander: @name
```

### Step 2: Investigate (2-3 min)

**Checklist:**
- [ ] Is it API-wide or feature-specific?
- [ ] When did it start? (Check Sentry timeline)
- [ ] What changed in last 30 min? (git log)
- [ ] Is database responding? (Check AWS RDS console)
- [ ] Are external services up? (Check status pages)

**Investigation command:**
```bash
# Check latest deploy
git log --oneline -10

# Check error rate spike
# Go to Sentry → Issues → filter by Release

# Check database
# AWS Console → RDS → Check CPU/connections
```

**In Sentry:**
1. Go to Issues
2. Sort by "Frequency"
3. Click top issue
4. Note the stack trace
5. Check if it appeared after recent commit

### Step 3: Decide: Fix or Rollback? (2 min)

**Rollback if:**
- ✅ Issue started < 1 hour ago
- ✅ You're unsure of root cause
- ✅ Any P1 after deployment
- ✅ Hotfix would take > 15 min

**Fix if:**
- ✅ Issue is clearly identified
- ✅ Fix is simple (1-2 lines)
- ✅ Tests can verify it works

### Step 4a: Rollback Procedure (3 min)

```bash
# 1. Identify bad commit
git log --oneline -5
# Output:
# abc123 fix: Login race condition
# def456 feat: Add new dashboard
# ghi789 refactor: API cleanup

# 2. Revert the bad commit
git revert -m 1 abc123

# 3. Verify revert commit
git log --oneline -3

# 4. Push to main (triggers auto-deploy)
git push origin main

# 5. Monitor Vercel/Railway deploy
# Sentry → check error rate dropping
# GA4 → check logins resuming
```

**Vercel deploy status:**
- Go to https://vercel.com/victor-ia/
- Watch "Deployments" tab
- Should show new deployment in progress

**In Sentry:**
- Error rate should drop to near-zero within 3-5 min
- Go to Release page & confirm old version is no longer live

### Step 4b: Hotfix Procedure (5-10 min)

```bash
# 1. Identify root cause from stack trace
# Example: Auth middleware not handling null tokens

# 2. Create hotfix branch
git checkout -b hotfix/auth-null-check

# 3. Apply minimal fix
# In src/middleware/auth.js:
# Change: const userId = token.sub
# To: const userId = token?.sub || null

# 4. Test locally
npm test -- auth.test.js

# 5. Commit
git add src/middleware/auth.js
git commit -m "fix: Handle null tokens in auth middleware"

# 6. Push & merge to main
git push origin hotfix/auth-null-check
# Then create PR, get 1 approval (fast-track), merge

# 7. Monitor
# Sentry error rate
# GA4 logins
# Check every 30 sec for 3 min
```

### Step 5: Communicate Status (ongoing)

**Every 5 minutes, post in Slack:**
```
✅ UPDATE (14:35 UTC)
Status: ROLLBACK IN PROGRESS
Action: Reverted commit abc123
ETA: 3 minutes
```

Once fixed:
```
✅ RESOLVED (14:39 UTC)
Root Cause: Auth middleware not handling null tokens
Fix: Reverted bad commit
Impact: 0 data loss, no customer follow-up needed
Post-mortem: Wed 10 AM
```

### Step 6: Post-Mortem (within 24h)

**Schedule meeting:** 30-60 min

**Agenda:**
1. Timeline: What happened & when
2. Root cause: Why it happened
3. Impact: How many users, how long
4. How we detected it
5. What we fixed
6. How we prevent next time

**Output:** Slack thread + action items

---

## Runbook 2: High Error Rate (P2 — Degradation)

**Severity:** API or feature is slow/erroring for some users  
**Examples:** Database slow, API timeout, feature broken  
**Target response time:** 15 minutes

### Diagnosis (5 min)

**In Sentry:**
1. Go to Issues
2. Sort by "Frequency"
3. Look for errors that ramped up suddenly
4. Read stack trace
5. Check affected user count (% of DAU)

**Questions to ask:**
- Is it a regression (new issue)?
- Is it affecting all users or specific group?
- Is it API, frontend, or mobile?
- When did it start exactly?

### Investigation (10 min)

**If it's API errors:**
```bash
# Check backend logs
railway logs --tail 50

# Look for error patterns:
# - Database connection timeouts
# - Third-party API down
# - Memory/CPU spike
```

**If it's slow responses:**
```bash
# Check database performance
# AWS Console → RDS → Performance Insights
# Look for: CPU > 80%, connections maxed, slow queries

# Check API performance in Sentry
# Sentry → Performance tab
# Sort by P95 latency
```

**If it's frontend issue:**
```bash
# Check Vercel logs
vercel logs --tail

# Check browser console (GA4 errors)
# GA4 → Events → filter by error_type
```

### Triage (5 min)

**Assign severity:**
- **P2a** (High): > 5% of users affected OR critical path broken
  - Example: Checkout broken = revenue impact
  - Action: Escalate to CTO, consider hotfix

- **P2b** (Medium): 1-5% users OR non-critical path
  - Example: Dashboard slow = poor UX but not broken
  - Action: Monitor closely, fix in next release

- **P3** (Low): < 1% users OR rare condition
  - Example: Old iOS version has issue
  - Action: Monitor, add to backlog

### Action

**For P2a:** Can you fix in 15 min?
- YES → Implement hotfix (see Runbook 1 step 4b)
- NO → Consider rollback if recent deploy

**For P2b:** Implement monitoring & proceed
- Set alert to page on-call if error rate > 10%
- Schedule fix for next sprint
- Monitor GA4 impact

**For P3:** Log and move on
- Create GitHub issue
- Don't page on-call
- Prioritize for later

---

## Runbook 3: Database Performance (P1/P2)

**Symptom:** API latency high, timeouts, connection pool exhausted  
**Target diagnosis time:** 5 minutes

### Quick Checks (2 min)

```bash
# 1. Is database responding?
# AWS Console → RDS Instances → Brain Tracker → Status
# Should show "Available" (green)

# 2. Connection pool status?
# AWS → RDS → Parameter Groups → pg_max_connections
# Active connections: SELECT count(*) FROM pg_stat_activity
# If near max, you're bottlenecked

# 3. CPU & memory?
# AWS → RDS → Performance Insights
# CPU > 80% = investigate queries
# Memory > 90% = scale up instance
```

### Is Database Slow? (3 min)

**In Sentry → Performance:**
1. Click slowest transaction
2. Look at "Database" span
3. If > 500ms, database is slow

**Slow query investigation:**
```sql
-- AWS RDS → Query Editor
-- Find slowest queries
SELECT
  pid,
  now() - pg_stat_statements.query_start AS query_duration,
  query
FROM pg_stat_statements
ORDER BY query_duration DESC
LIMIT 10;
```

### Common Issues & Fixes

**Issue 1: Connection Pool Exhausted**
```
Error: "ECONNREFUSED: connect ECONNREFUSED"
Cause: Too many open connections (reached pg_max_connections limit)
Fix: Restart database (AWS Console → Reboot)
     Then verify: SELECT count(*) FROM pg_stat_activity (should be ~20-30, not 200)
```

**Issue 2: Slow Queries**
```
Error: Query taking > 5 seconds
Cause: Missing index or N+1 query
Fix: Check query plan: EXPLAIN ANALYZE [your_query]
     Create index if needed
```

**Issue 3: Memory Pressure**
```
Error: Database becomes slow, then times out
Cause: Instance size too small for load
Fix: Scale up: AWS RDS → Modify → db.m5.large → db.m6i.xlarge
     Takes ~5 min, causes brief connection drop
```

### Escalation

**If connection pool issue persists after restart:**
- Slack: @devops "Database connection pool issue"
- Page on-call backend lead
- May need to scale RDS instance

**If slow queries after investigation:**
- Create GitHub issue with slow query
- Assign to backend lead
- Add to next sprint

---

## Runbook 4: Mobile Crash Spike

**Symptom:** Firebase Crashlytics shows 10x spike in crash rate  
**Target diagnosis time:** 10 minutes

### Step 1: Identify Crash Type (2 min)

**In Firebase Console → Crashlytics:**
1. Click "Crashes" tab
2. Look at "Crash rate" chart
3. Click the spike to see details
4. Note: Which OS (iOS/Android)?
5. Note: What's the crash?

**Example crash:**
```
NullPointerException: Attempt to invoke virtual method
'java.util.List com.victor.model.Goal.getMetrics()' on null object
```

### Step 2: Correlate with Release (3 min)

**Is it a regression from recent release?**

```bash
# Check app versions in Crashlytics
# Firebase → Crashlytics → Click crash
# Look at "Affected app versions"

# If affects only v1.4.0 (just released):
# → Likely a regression
# Action: Consider hotfix or rollback
```

**If affects all versions:**
- Likely not a code issue
- Could be: API change, third-party SDK, device OS update
- Action: Investigate backend/third-party integrations

### Step 3: Triage Severity (2 min)

**Critical (P1) if:**
- Crash on app open (blocks all users)
- Crash on main flow (signup, login, create goal)
- Affects > 1% of DAU

**High (P2) if:**
- Crash on feature (e.g., analytics tab)
- Affects 0.1-1% of DAU
- Only affects specific device/OS

**Medium (P3) if:**
- Rare crash (< 0.1% of users)
- Edge case scenario
- Doesn't block main flow

### Step 4: Action

**For P1 crash:**
```
1. If affects only latest release:
   → Prepare hotfix or rollback
   → Build new version immediately
   → Deploy to TestFlight/Play for 24h monitoring

2. If affects all versions:
   → Likely backend issue
   → Check API response for breaking change
   → Communicate with backend team
```

**For P2/P3 crash:**
```
1. Create GitHub issue
2. Add to next sprint
3. Monitor trend
4. If crash rate keeps rising → escalate to P1
```

### Step 5: Communicate

**Template Slack message:**
```
⚠️  MOBILE CRASH SPIKE
━━━━━━━━━━━━━━━━━━━━━━
App: iOS v1.4.0
Crash: NullPointerException in GoalCard
Rate: 2.1% of sessions (was 0.2%)
Affected: ~5,000 users
Timeline: Started 14:00 UTC

Status: INVESTIGATING
Next update: 5 min
```

---

## Runbook 5: Sentry Alert Rules

**These rules are pre-configured. If alert fires, follow the runbook above.**

### Alert 1: Error Rate > 5%

**Triggers:** When error rate exceeds 5% in 5-minute window

**What to do:**
1. Go to Sentry → Issues
2. Look at newest issues
3. Follow Runbook 1 (P1 if widespread, P2 if scoped)

### Alert 2: P95 Latency > 2s

**Triggers:** When API response time P95 > 2 seconds

**What to do:**
1. Sentry → Performance
2. Find slowest transaction
3. Check if database or API code
4. Follow Runbook 3 if database issue

### Alert 3: Crash-Free Rate < 99%

**Triggers:** When mobile app crash-free users drop below 99%

**What to do:**
1. Firebase → Crashlytics
2. Identify top crash
3. Follow Runbook 4

---

## Runbook 6: Deployment Issues

**Symptom:** Deploy succeeded but app broken in production

### Vercel Deploy Issues

```bash
# 1. Check deploy logs
vercel logs --follow

# 2. Look for errors like:
# - Build failed (Node modules)
# - Runtime error (missing env var)
# - Deployment timeout

# 3. If build failed:
git log --oneline -1
# Check if package.json changed
npm install
npm run build  # Test locally

# 4. If env var issue:
# Vercel Console → Settings → Environment Variables
# Verify all required vars are set

# 5. If all else fails:
vercel rollback  # Go back to previous version
```

### Railway Backend Deploy Issues

```bash
# 1. Check build logs
railway logs --service=api --tail 100

# 2. Look for errors like:
# - npm install failed
# - Database migration failed
# - Port conflict (usually 3000)

# 3. If migration failed:
# Manually revert migration:
railway db -- "rollback" 

# 4. Check environment
railway variables  # List all env vars

# 5. If container won't start:
# Restart service: railway service restart api
```

---

## Severity Definitions

| Severity | Definition | Response Time | Page On-Call? |
|----------|-----------|---|---|
| **P1** | Service down, all users affected | 5 min | YES (immediately) |
| **P2** | Feature broken or major degradation | 15 min | YES (after 5 min if not improving) |
| **P3** | Minor issue, workaround exists | 1 hour | NO (log & monitor) |
| **P4** | Low priority, cosmetic | Next business day | NO |

---

## On-Call Shift Checklist

**Start of shift (30 min):**
- [ ] Check Sentry for open issues
- [ ] Check GA4 for metric anomalies
- [ ] Check Firebase Crashlytics
- [ ] Read last 2 days of Slack #incidents
- [ ] Verify you have access to all critical tools
- [ ] Set Slack status: "On-call until [time]"

**During shift (ongoing):**
- [ ] Monitor Sentry alerts
- [ ] Respond to PagerDuty incidents
- [ ] Update status in team Slack channel
- [ ] Document any issues encountered

**End of shift (30 min):**
- [ ] Handoff to next on-call engineer
- [ ] Summary of what happened (what's stable, what's at risk)
- [ ] Any followup needed (post-mortem, investigation, etc.)

---

## Escalation Contacts

| Role | Name | Slack | Phone |
|------|------|-------|-------|
| CTO / VP Eng | [Name] | @vp-eng | (555) 123-4567 |
| Tech Lead | [Name] | @tech-lead | (555) 234-5678 |
| Backend Lead | [Name] | @backend-lead | (555) 345-6789 |
| DevOps Lead | [Name] | @devops-lead | (555) 456-7890 |

---

## Tools Access Checklist

Before going on-call, verify you have:

- [ ] Sentry account + access to victor-ia org
- [ ] Firebase Console access (Brain Tracker project)
- [ ] Google Analytics 4 access (Brain Tracker property)
- [ ] Vercel access (victor-ia team)
- [ ] Railway access (api project)
- [ ] AWS Console access (RDS + CloudWatch)
- [ ] GitHub access (victor-ia-brain-tracker repo)
- [ ] PagerDuty access (on-call schedule)
- [ ] Slack: Can post in #incidents & tag people

**If missing any access:** Slack @devops-lead BEFORE shift starts

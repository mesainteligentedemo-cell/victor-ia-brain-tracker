# Brain Tracker — Incident Response Plan

Framework for responding to incidents with clear roles, communication, and recovery procedures.

## Incident Classification

### Severity Definitions

| Severity | Response Time | SLA | Examples |
|----------|---------------|----|----------|
| **P1 (Critical)** | 5 min | 99.99% uptime | Complete app down, data loss, security breach |
| **P2 (Major)** | 15 min | 99.9% uptime | Core feature broken (chats), error rate > 5% |
| **P3 (Minor)** | 1 hour | 99.5% uptime | Non-critical feature broken, error rate 0.1-1% |
| **P4 (Trivial)** | Business hours | No SLA | Cosmetic issues, documentation typos |

---

## Incident Roles

### Incident Commander (IC)
- **Responsibility:** Lead the incident response
- **First responder (who receives alert)
- **Duties:**
  - Declare severity
  - Assemble team
  - Communicate updates every 10 minutes
  - Make decisions (rollback vs. fix)
  - Schedule post-mortem

### Technical Lead (TL)
- **Responsibility:** Hands-on troubleshooting
- **Who:** Engineer most familiar with affected system
- **Duties:**
  - Root cause analysis
  - Execute fixes
  - Monitor metrics
  - Report status to IC

### Communications Lead (CL)
- **Responsibility:** Keep everyone informed
- **Who:** Product or ops person
- **Duties:**
  - Post updates to incident channel
  - Notify customers if needed
  - Update status page
  - Collect incident details for post-mortem

### Subject Matter Expert (SME) — As Needed
- **Database expert** (if DB issue)
- **Frontend expert** (if UI issue)
- **DevOps expert** (if infrastructure)
- **Security expert** (if security incident)

---

## Response Procedure

### Phase 1: Alert & Initial Response (0-5 minutes)

**RECEIVE ALERT**
```
You see a critical alert in Slack / PagerDuty
├─ Alert example: "Error rate: 8% (threshold: 1%)"
├─ Or: "App response time: 5 seconds (threshold: 200ms)"
└─ Or: "Database connections: 100/100 (FULL)"
```

**IMMEDIATE ACTIONS**
```bash
# 1. Acknowledge the alert
# In Slack/PagerDuty: Click "Acknowledge"

# 2. Declare incident
npm run incident:create --severity=P1 --title="High error rate after deploy"

# This creates:
# - Slack channel: #incident-2026-06-07-1
# - Assigns IC (you)
# - Alerts on-call team
# - Starts incident clock

# 3. Post initial status
# In incident channel:
"🚨 INCIDENT DECLARED: High error rate
Severity: P1
IC: @your-name
TL: [to be assigned]
Time: 14:32 UTC
Status: Investigating

Details: Error rate spiked from 0.1% to 8% at 14:30 UTC
Recent change: v2.0.0 deployed 14:20 UTC
Next update: 14:42 UTC"

# 4. Assemble team (mention on Slack)
"@alice (TL) @bob (SME database) @charlie (DevOps)"
```

### Phase 2: Triage & Diagnosis (5-15 minutes)

**TECHNICAL LEAD ACTS**
```bash
# 1. Quickly assess severity
# - Is it getting worse?
# - How many users affected?
# - Is data being lost?

# 2. Check recent changes
npm run deploy:history | head -1
# If v2.0.0 deployed 10 min ago → high correlation

# 3. Initial decision: Rollback or Fix?
if (deployed_recently) {
  // Likely culprit
  Rollback();  // Takes 2 min
} else {
  // Investigation needed
  Investigate();  // Takes 5-30 min
}
```

**COMMUNICATIONS LEAD ACTS**
```
# 1. Post to incident channel every 5-10 minutes
"Status Update (14:37 UTC):
- TL investigating error logs
- Database performance: Normal
- CPU usage: 45% (normal)
- Most errors: 500 from /api/v2/chats endpoint
- Likely cause: Recent code change in chat handler
- Next update: 14:45 UTC"

# 2. Check if users are complaining
# Search Twitter, Support email, Slack

# 3. Prepare status page update (hold it for now)
```

### Phase 3: Mitigation (15-30 minutes)

**Option A: Immediate Rollback**
```bash
# Fastest solution (2 min)
npm run rollback

# IC posts:
"ROLLBACK INITIATED: Reverting to v1.9.8
Expected resolution: 2 minutes
Will monitor for 5 minutes post-rollback"

# Monitor metrics (error rate should drop in 30 sec)
npm run alerts:status

# Once green:
"Rollback successful. Error rate: 0.1% (normal).
Keeping incident open to verify stability for 5 minutes."

# After 5 min with no issues:
npm run incident:resolve
```

**Option B: Implement Hotfix**
```bash
# If rollback doesn't fix or wasn't the issue
# TL creates hotfix

git checkout -b hotfix/chat-error-fix
# ... make fix based on error logs ...
npm run build && npm run test
git commit -m "fix: Handle null error in chat message processing"
git tag hotfix/v2.0.1
git push origin hotfix/v2.0.1

# IC posts:
"HOTFIX DEPLOYED: v2.0.1
Changes: Null check in chat handler
Deploying to canary (1% traffic)...
ETA: 5 minutes to canary confirmation"

# Monitor errors from canary for 5 min
# If no new errors:
"Canary successful. Deploying to 100% traffic..."
npm run deploy:prod --version=2.0.1
```

**Option C: Feature Degrade**
```bash
# If can't fix immediately
# Disable broken feature, keep rest working

// src/app/api/v2/chats/route.ts
if (feature === 'create_chat' && isUnderIncident) {
  return NextResponse.json(
    { error: 'Chat creation temporarily unavailable during maintenance' },
    { status: 503 }
  );
}

# Notify users in-app:
npm run banner:create --message="Chat creation temporarily unavailable. We're investigating."

# IC posts:
"FEATURE DEGRADATION: Chat creation disabled to prevent cascading errors.
Users can still view/read existing chats.
ETA to full recovery: 30 minutes"

# Work on fix while service degraded
```

### Phase 4: Recovery & Stabilization (30-60 minutes)

**MONITOR CLOSELY**
```bash
# Set up continuous monitoring
watch -n 10 'npm run alerts:status'

# Metrics to watch:
# - Error rate (should be < 0.1%)
# - Response time (should be < 200ms)
# - Database connections (should be normal)
# - User signups (should resume)

# Communications lead posts updates:
"Recovery Status (14:55 UTC):
- Error rate: 0.05% ✓ (normal)
- Response time: 150ms ✓ (normal)
- Database health: Good ✓
- Stability: Monitoring for 10 more minutes..."
```

**VERIFY RECOVERY**
```bash
# Check no data was lost/corrupted
npm run db:integrity-check

# Verify no cascading issues
# E.g., if chats broken, check insights still work

# Confirm users can complete workflows
# Manual test: Create project → Chat → Export

# Check monitoring dashboards
# Sentry: Error count should be < normal
# Analytics: User activity resuming
```

**DECLARE RECOVERY**
```bash
# Once stable for 15 minutes:
npm run incident:resolve

# IC posts:
"✅ INCIDENT RESOLVED
Summary: Error rate spike after v2.0.0 deployment
Root cause: Null reference in chat message handler
Fix: Hotfix v2.0.1 with null check
Impact: < 5 minutes (0.1% data loss possible)
Post-mortem: Scheduled for 2026-06-08 10 AM UTC
Thank you team!"
```

### Phase 5: Post-Incident (Next Business Day)

**POST-MORTEM MEETING** (Within 48 hours)
```
Attendees: IC, TL, SME, Leadership
Duration: 45 minutes
Format: Blameless — focus on process, not person

Agenda:
1. Timeline: When did each event occur?
2. Root cause: Why did it happen?
3. Impact: How many users? Data loss? Revenue loss?
4. Response quality: Did we respond quickly?
5. Prevention: How do we prevent this?
6. Action items: Who owns what fix?
```

**DOCUMENT INCIDENT**
```markdown
# Incident Report: Chat API Error Rate Spike

**Date:** 2026-06-07  
**Duration:** 8 minutes  
**Severity:** P1 Critical  
**Impact:** 50,000 users, ~1% requests failed  

## Timeline
14:20 UTC - v2.0.0 deployed to production
14:30 UTC - Error rate alarm triggered (5%)
14:32 UTC - Incident declared
14:35 UTC - Root cause identified: null reference
14:37 UTC - Hotfix v2.0.1 deployed
14:45 UTC - Error rate normalized to 0.1%
14:50 UTC - Incident resolved

## Root Cause
Introduced in v2.0.0: Missing null check in `chatHandler.processMessage()`
When a chat had no metadata, it crashed the handler

## Prevention
1. Add linting rule: no unchecked property access
2. Increase test coverage for edge cases
3. Pre-deployment review focus on null safety
4. Deploy with feature flags (easier rollback)

## Action Items
- [ ] Add null safety linting rule (@alice by 2026-06-08)
- [ ] Increase test coverage to 90% (@bob by 2026-06-15)
- [ ] Implement feature flags (@charlie by 2026-06-22)
- [ ] Post-mortem discussion notes link
```

---

## Communication Templates

### Initial Alert

```
🚨 INCIDENT DECLARED

Severity: [P1/P2/P3/P4]
Title: [Brief description]
IC: @[name]
Started: [Time UTC]
Status: Investigating

Details:
- What's broken: [Specific feature/endpoint]
- Who's affected: [% of users / specific users]
- Root cause: [If known, else "investigating"]

Next update: [Time + 10 min]
```

### Status Update (Every 10 minutes)

```
⏱️ STATUS UPDATE [14:45 UTC]

Current status: [Investigating / Mitigating / Recovering]
Error rate: [0.1%] (threshold: 1%) ← trending
Response time: [250ms] (normal: 150ms)
Database: [Healthy / Warning / Critical]

Actions taken:
- [Action 1]
- [Action 2]

Next steps:
- [Step 1]
- [Step 2]

ETA to recovery: [15 minutes]
```

### Resolution

```
✅ INCIDENT RESOLVED

Root cause: [Specific issue]
Duration: [X minutes]
Impact: [X users, ~Y% of requests]
Fix applied: [Rollback to v1.9.8 / Hotfix v2.0.1]

Timeline:
- 14:30 UTC - Issue detected
- 14:35 UTC - Root cause found
- 14:37 UTC - Fix deployed
- 14:45 UTC - Stable for > 5 min
- 14:45 UTC - Resolved

Post-mortem: 2026-06-08 10 AM UTC
```

### Customer Notification (If Needed)

```
Subject: Brief service disruption - Now resolved

Hi [Customer],

We experienced a brief service disruption today from 14:30-14:45 UTC.

What happened:
A bug in our chat service caused errors for ~5% of requests.

What we did:
We identified the issue within 5 minutes and deployed a fix.
Service fully recovered by 14:45 UTC.

Impact:
- If you were active during this time, some chat messages may not have been sent
- Any affected chats have been preserved and are available now
- No data was lost

Next steps:
- If you experienced issues, please contact us
- We're implementing safeguards to prevent this in future
- Full incident analysis will be published tomorrow

Thank you for your patience.
```

---

## Incident Severity Decision Tree

```
Is app completely down?
├─ YES → P1 (Critical)
│   └─ Respond in 5 minutes
├─ NO → Next question

Is error rate > 5%?
├─ YES → P2 (Major)
│   └─ Respond in 15 minutes
├─ NO → Next question

Is error rate > 0.5%?
├─ YES → P3 (Minor)
│   └─ Respond in 1 hour
├─ NO → Next question

Is data being lost?
├─ YES → P1 (Critical immediately)
├─ NO → P4 (Trivial)
│   └─ Handle during business hours
```

---

## Quick Command Reference

```bash
# Declare incident
npm run incident:create --severity=P1 --title="Issue description"

# Check incident status
npm run incident:status

# Resolve incident
npm run incident:resolve

# View incident history
npm run incident:list

# Create post-mortem task
npm run incident:postmortem --incident-id=INC_123

# Deploy hotfix
git tag hotfix/v2.0.1 && git push origin hotfix/v2.0.1

# Rollback
npm run rollback

# Check health
npm run health:check
npm run db:health
npm run services:status
```

---

## Key Principles

1. **Speed over perfection** — Fix fast, iterate later
2. **Communicate constantly** — Updates every 10 minutes
3. **Escalate early** — Don't waste time on stuck problems
4. **Preserve evidence** — Save logs, metrics, state for post-mortem
5. **Blameless** — Focus on process failures, not person
6. **Iterate** — Each incident should improve our systems

---

**Last updated:** 2026-06-07  
**Version:** 2.0  
**Owner:** Infrastructure Team

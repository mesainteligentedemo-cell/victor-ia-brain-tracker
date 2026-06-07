# Brain Tracker — Operations Guide

Complete operational procedures for deployment, monitoring, and maintenance.

## Table of Contents
1. Deployment Pipeline
2. Monitoring & Alerts
3. Incident Response
4. Scaling & Performance
5. Backup & Disaster Recovery
6. Database Operations
7. Security Procedures
8. Team Rotation & On-Call

---

## 1. Deployment Pipeline

### Environments

```
┌─────────┐    ┌─────────┐    ┌──────────┐    ┌─────────┐
│ Local   │───>│ Staging │───>│  Canary  │───>│  Prod   │
│ (Dev)   │    │ (QA)    │    │ (1% UA)  │    │ (100%)  │
└─────────┘    └─────────┘    └──────────┘    └─────────┘
   ↓              ↓               ↓              ↓
   Main           Next            Beta        Stable
   Latest         Testing         Validated   Approved
```

### Deploy to Staging

```bash
# Automated on every push to main branch
# GitHub Actions workflow: .github/workflows/deploy-staging.yml

# Manual trigger (if needed)
npm run deploy:staging
```

**What happens:**
1. Tests run (npm run test)
2. Build created (npm run build)
3. Deployed to staging.victor-ia-brain-tracker.vercel.app
4. Database migrations auto-run
5. Health checks performed
6. Slack notification sent

### Deploy to Canary (1% Users)

```bash
# Manual approval required
git tag release/v2.0.0
git push origin release/v2.0.0

# GitHub Actions detects tag, deploys to canary
# Or manual:
npm run deploy:canary --version=2.0.0
```

**What happens:**
1. Tests run (must pass)
2. Build created
3. Deployed to 1% of production traffic
4. Monitoring increases for 1 hour
5. Metrics compared vs. baseline
6. Alert team on any anomaly

### Deploy to Production (100%)

```bash
# Only after canary succeeds for 1 hour
# Automated if canary metrics are green

# Manual approval also possible
npm run deploy:prod --version=2.0.0
```

**What happens:**
1. 100% traffic switch
2. Database migrations (if any)
3. Cache cleared
4. CDN updated
5. Slack + email notification
6. Monitoring intensified for 2 hours

### Rollback

```bash
# Instant rollback (revert to last version)
npm run rollback

# Or specific version
npm run rollback --to=1.9.8

# Triggers Slack notification
```

**What happens:**
1. Traffic switched to previous version instantly
2. Database rollback migrations run (if reversible)
3. Cache cleared
4. Incident created in Incident Tracker
5. Post-mortem scheduled

### Deployment Status

```bash
# Check current deployment
npm run deploy:status

# Check deployment history (last 10)
npm run deploy:history

# View detailed logs for specific deployment
npm run deploy:logs --id=deploy_123
```

---

## 2. Monitoring & Alerts

### Key Metrics

#### Application Health
```
✓ Uptime: Target 99.9% (9 hours downtime/month allowed)
✓ Response time: < 200ms (p95)
✓ Error rate: < 0.1%
✓ CPU usage: < 70%
✓ Memory usage: < 80%
✓ Database connections: < 80 active
```

#### User Experience
```
✓ Page load time: < 2s (p95)
✓ Time to first byte (TTFB): < 600ms
✓ Cumulative Layout Shift (CLS): < 0.1
✓ Largest Contentful Paint (LCP): < 2.5s
```

### Monitoring Stack

**Sentry (Error Tracking)**
- All errors captured automatically
- Grouped by type + stack trace
- Integrates with Slack (critical errors)
- Daily digest email

**Google Analytics 4 (User Analytics)**
- Session tracking
- Feature usage
- Funnels (signup → first chat → insight)
- Custom events (message sent, export created)

**LogRocket (Session Replay)**
- Records user sessions
- Helpful for debugging UX issues
- Integrated with Sentry errors

**Vercel Analytics**
- Build performance
- Deployment history
- Web Vitals dashboard
- Function execution time

### Alert Rules

| Metric | Threshold | Action |
|--------|-----------|--------|
| Error rate > 1% | 5 min | Slack + email |
| Response time > 1s | 10 min | Slack + page refresh |
| CPU > 90% | 5 min | Auto-scale up |
| Database connections > 90 | Immediate | Kill idle connections |
| Storage > 80% | 1 hour | Archive old data |
| Disk space < 10% | Immediate | PagerDuty escalation |

### Access Dashboards

1. **Vercel Dashboard:** [vercel.com/projects](https://vercel.com/projects)
   - Filter by "brain-tracker"
   - View deployments, errors, analytics

2. **Sentry Dashboard:** [sentry.io/organizations](https://sentry.io/organizations)
   - Project: "Brain Tracker"
   - Real-time error stream

3. **Google Analytics:** [analytics.google.com](https://analytics.google.com)
   - Property: "Brain Tracker Production"
   - Custom dashboard for daily standup

4. **LogRocket:** [logrocket.com/app](https://logrocket.com/app)
   - Session dashboard
   - Filter by user, error type, page

---

## 3. Incident Response

### Severity Levels

```
SEV 1 (CRITICAL)
├─ Entire app down (0% uptime)
├─ Complete data loss / corruption
├─ Security breach (data exposed)
├─ Response time > 5s
└─ Impact: All users, revenue loss

SEV 2 (MAJOR)
├─ Core feature broken (chats, insights)
├─ Error rate > 5%
├─ Response time > 1s
├─ ~50% users affected
└─ Impact: Significant, requires urgent fix

SEV 3 (MINOR)
├─ Non-critical feature broken
├─ Error rate 0.1% - 1%
├─ Response time 200-1000ms
├─ < 10% users affected
└─ Impact: Low, can be scheduled

SEV 4 (TRIVIAL)
├─ Cosmetic issues, typos
├─ Error rate < 0.1%
├─ No user impact
└─ Impact: Minimal, backlog
```

### Incident Response Runbook

**STEP 1: ALERT (Received)**
```
When you see a critical alert:
1. Open Slack notification
2. Click link → jump to dashboard
3. Assess severity (SEV 1-4 above)
4. If SEV 1/2: Trigger incident page (see below)
```

**STEP 2: DECLARE INCIDENT (SEV 1/2 only)**
```bash
# Use incident management tool
npm run incident:create --severity=SEV1 --title="Chat API returning 500"

# Or manually in Slack: @incident declare

# This:
# - Starts Slack incident channel
# - Notifies on-call team
# - Starts incident clock
# - Creates paper trail
```

**STEP 3: TRIAGE (First 5 minutes)**
```
Commander (first responder):
1. Review error dashboard (Sentry)
2. Check recent deployments
3. Review monitoring graphs (CPU, DB, errors)
4. Determine if rollback or fix needed

Examples:
┌─ Error in /api/v2/chats → Code issue → Fix + redeploy
├─ CPU spike → Database slow → Scale up
├─ Recent deploy broke feature → Rollback immediately
└─ External API down → Degraded mode + notify users
```

**STEP 4: RESPOND**

**Option A: Immediate Rollback**
```bash
# If recent deployment broke production
npm run rollback

# Or to specific version
npm run rollback --to=1.9.8

# Takes ~2 minutes
# Notify incident channel: "Rolled back to v1.9.8"
```

**Option B: Quick Fix + Redeploy**
```bash
# If error is obvious and fix < 30 min
git checkout -b hotfix/chat-api-500
# ... make fix ...
git commit -m "fix: Handle null response in chat API"
git push origin hotfix/chat-api-500
git tag hotfix/v2.0.1
git push origin hotfix/v2.0.1

# GitHub Actions auto-deploys tagged hotfix
# Monitor for 5 minutes in staging before canary
```

**Option C: Degrade Service**
```bash
# If can't fix immediately, reduce impact
# Hide feature / put in read-only mode

// Example: Kill chat creation
if (isMaintenanceMode) {
  return NextResponse.json(
    { error: 'Chat service temporarily unavailable. We are working on it.' },
    { status: 503 }
  );
}
```

**STEP 5: COMMUNICATE**
```
Every 10-15 minutes until resolved:
1. Post in incident channel with status update
2. Share metrics (error rate, response time)
3. ETA to resolution
4. What users should expect

Example:
"🚨 SEV 1: Chat API errors
Status: Investigating database slow queries
Error rate: Down from 45% → 8% (scaling helped)
ETA: 20 minutes
Update: We're adding read replicas"
```

**STEP 6: RESOLVE**
```bash
# Once metrics are green:
npm run incident:resolve

# This:
# - Stops incident clock
# - Starts post-mortem process
# - Creates ticket for root cause analysis
```

**STEP 7: POST-MORTEM** (Next business day)
```
1. Scheduled in #incident-postmortems
2. Attendees: On-call, engineering lead, product
3. Discuss:
   - What happened
   - Why did it happen
   - How do we prevent it
   - Action items (tickets created)
4. Document in: incidents/2026-06-07-chat-api-500.md
```

---

## 4. Scaling & Performance

### Auto-Scaling Policies

**Vercel (Web App)**
```
- CPU > 70%: Spawn 1 additional instance
- CPU > 85%: Spawn 2 additional instances
- Memory > 80%: Spawn 1 additional instance
- Max instances: 10
- Cool-down: 5 minutes (no more scaling)
```

**Database**
```
- Connections > 80: Warn in Slack
- Connections > 95: Kill idle connections
- If still > 95: Alert for manual scaling
- Read replicas: Auto-enabled if QPS > 100/sec
```

### Performance Tuning

**Database Query Optimization**
```sql
-- Analyze slow queries
EXPLAIN ANALYZE SELECT * FROM chats WHERE user_id = $1;

-- Create missing indexes
CREATE INDEX idx_chats_user_created ON chats(user_id, created_at);
CREATE INDEX idx_messages_chat_created ON messages(chat_id, created_at);
```

**Caching**
```typescript
// Cache API responses (1 hour)
export const revalidate = 3600;

// Cache static assets (1 year)
// maxAge = 31536000

// Invalidate cache on deployment
npm run cache:clear
```

**CDN**
```bash
# Verify CDN is serving assets
curl -i https://victor-ia-brain-tracker.vercel.app/logo.png
# Check header: x-cache: HIT

# Purge CDN cache if needed
npm run cdn:purge
```

### Load Testing

```bash
# Run load test (1000 requests, 10 concurrent)
npm run load-test -- --requests=1000 --concurrency=10

# Results saved to: reports/load-test-2026-06-07.json
```

---

## 5. Backup & Disaster Recovery

### Backup Strategy

```
┌─ Backups run every 6 hours
├─ Kept for 30 days
├─ Stored in 3 geographic regions
└─ RPO (Recovery Point Objective): 6 hours
    RTO (Recovery Time Objective): 1 hour
```

### Manual Backup

```bash
# Create on-demand backup
npm run db:backup

# List recent backups
npm run db:backup:list

# Expected output:
# 2026-06-07-18-00-backup.sql (Latest)
# 2026-06-07-12-00-backup.sql
# 2026-06-07-06-00-backup.sql
```

### Restore from Backup

```bash
# Restore from most recent backup
npm run db:restore

# Restore from specific backup
npm run db:restore --backup=2026-06-07-12-00-backup.sql

# This:
# - Stops all connections
# - Restores database state
# - Runs migrations if needed
# - Resets sequences
# - Takes ~30 minutes for full restore
```

### Disaster Recovery Plan

**Scenario: Complete data loss**
```
1. Declare SEV 1 incident
2. Stop all writes: npm run maintenance:on
3. Restore from latest backup: npm run db:restore
4. Verify data integrity: npm run db:verify
5. Re-enable writes: npm run maintenance:off
6. Notify users via status page
7. Schedule post-mortem
```

**Scenario: Corrupted database**
```
1. Identify corruption window (query logs)
2. Find last good backup before corruption
3. Restore to that point
4. Replay transactions after that point (if logged)
5. Or notify users of data loss from that window
```

---

## 6. Database Operations

### Migrations in Production

```bash
# View pending migrations
npm run db:migrate:status

# Run migrations
npm run db:migrate:up

# This happens AUTOMATICALLY on deployment
# But can be run manually if needed
```

**Important:** Migrations run BEFORE app starts, avoiding race conditions.

### Connection Pool Management

```bash
# Check active connections
npm run db:connections:status

# Kill idle connections (if stuck)
npm run db:connections:kill-idle --timeout=300

# View connection growth over time
npm run db:connections:history
```

### Maintenance Windows

For major operations (schema changes, large data migrations):

```bash
# Schedule maintenance (users see 503 page)
npm run maintenance:schedule --start="2026-06-15T02:00:00Z" --duration="1h"

# Notify users
npm run status:update --message="Database maintenance 2-3 AM UTC"

# When maintenance starts
npm run maintenance:on

# Do work
npm run db:migrate:up
npm run data:cleanup

# Re-enable
npm run maintenance:off
```

---

## 7. Security Procedures

### Secrets Management

```bash
# Secrets stored in Vercel environment variables
# Never commit to git

# View active secrets
npm run secrets:list

# Rotate API keys (monthly)
npm run secrets:rotate --key=FIREBASE_KEY
npm run secrets:rotate --key=ANTHROPIC_KEY

# This triggers redeploy
```

### SSL/TLS Certificates

- Managed automatically by Vercel
- Auto-renew 30 days before expiry
- Supports TLS 1.2+
- Hsts header enabled (max-age=31536000)

### Security Audit

```bash
# Weekly security check
npm run audit

# Check dependencies for vulnerabilities
npm audit

# Fix vulnerabilities
npm audit fix

# Review and commit
git diff
git commit -m "chore: Fix security vulnerabilities"
```

---

## 8. Team Rotation & On-Call

### On-Call Rotation

```
Week 1 (June 2-8):   Alice (Primary)   Bob (Secondary)
Week 2 (June 9-15):  Charlie (Primary) Alice (Secondary)
Week 3 (June 16-22): David (Primary)   Charlie (Secondary)
```

**Primary:** Responds to all critical alerts, owns incident response  
**Secondary:** Backs up primary, responds if primary unavailable  

### On-Call Handoff

Every Monday 9 AM:
```
Outgoing primary:
1. Review incidents from past week
2. Explain current hot issues
3. Review deployment queue
4. Transfer pagerduty oncall
5. 15 min call with incoming primary

Incoming primary:
1. Review current state of system
2. Check recent deployments
3. Review monitoring dashboards
4. Confirm pagerduty notifications working
5. Confirm phone + Slack notifications enabled
```

### Escalation Path

```
1. Alert fires → On-call receives notification (Slack + SMS)
2. On-call responds within 5 minutes
   - If P1/P2 within 10 min: Handle
   - If P1/P2 within 30 min: Escalate to Lead
3. Lead confirms incident severity
4. If unable to resolve in 30 min: Page engineering director
5. If unable to resolve in 1 hour: Page VP Engineering
```

### Alert Fatigue Prevention

**Weekly review:**
```bash
# Analyze false positives
npm run alerts:analyze

# Results show:
# - Alerts that fired but no action needed
# - Alerts that should have fired but didn't
# - Recommendations for tuning

# Adjust thresholds if needed
npm run alerts:update --metric=response_time --threshold=300ms
```

---

## Quick Reference

### Critical Commands

```bash
npm run deploy:staging      # Deploy to staging
npm run deploy:canary       # Deploy to 1% users
npm run deploy:prod         # Deploy to all users
npm run rollback            # Instant rollback
npm run incident:create     # Create incident
npm run incident:resolve    # Resolve incident
npm run maintenance:on      # Maintenance mode
npm run db:backup           # Backup database
npm run db:restore          # Restore database
npm run alerts:analyze      # Analyze alert performance
```

### Slack Commands

```
@incident declare       # Create new incident
@incident status        # Get incident status
@incident resolve       # Resolve incident
@incident page          # Page on-call engineer
@deploybot deploy-prod  # Deploy to production
@status update          # Update status page
```

---

## Contacts & Resources

**Engineering Lead:** victor@victor-ia.com (or Slack: @victor)  
**Infrastructure:** infrastructure@victor-ia.com  
**On-Call Schedule:** [pagerduty.com/schedules](https://pagerduty.com/schedules)  
**Status Page:** [status.victor-ia.com](https://status.victor-ia.com)  
**Incident Tracker:** [github.com/victor-ia/incidents](https://github.com/victor-ia/incidents)  

---

**Last updated:** 2026-06-07  
**Version:** 2.0  
**Maintained by:** Infrastructure Team

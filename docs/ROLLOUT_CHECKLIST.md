# Brain Tracker — 100% Rollout Checklist

Complete verification checklist before rolling out to 100% of users.

## Pre-Rollout (48 hours before)

### Code Quality
- [ ] All tests passing: `npm run test` (coverage > 80%)
- [ ] TypeScript strict: `npm run type-check` (zero errors)
- [ ] Linting clean: `npm run lint` (zero warnings)
- [ ] No security vulnerabilities: `npm audit` (no critical)
- [ ] Performance acceptable: `npm run analyze` (bundle < 500KB)
- [ ] Accessibility compliant: `npm run a11y` (WCAG AA)

### Staging Verification
- [ ] Build complete on staging: `npm run build`
- [ ] All endpoints responding: `npm run health:check`
- [ ] Database migrations passed: `npm run db:migrate:status`
- [ ] Monitoring alerts functional
- [ ] Logging functional (Sentry + LogRocket)

### Documentation
- [ ] CHANGELOG updated with new features
- [ ] API docs updated for new endpoints
- [ ] Release notes written (for users)
- [ ] Known issues documented
- [ ] Migration guide written (if breaking changes)

### Browser/Device Testing
- [ ] Desktop: Chrome ✓
- [ ] Desktop: Firefox ✓
- [ ] Desktop: Safari ✓
- [ ] Mobile: iOS 14+ ✓
- [ ] Mobile: Android 9+ ✓
- [ ] Tablet: iPad + Android tablet ✓

### Feature Testing
- [ ] Create project → works
- [ ] Create chat → works
- [ ] Send message → works
- [ ] Export → works
- [ ] Analytics → works
- [ ] Offline mode → works
- [ ] Dark mode → works
- [ ] Colorblind mode → works
- [ ] Mobile app → works

---

## Pre-Canary (24 hours before)

### Team Readiness
- [ ] On-call engineer assigned & trained
- [ ] Incident commander briefed
- [ ] Communications lead available
- [ ] Support team notified of rollout time
- [ ] Leadership approval obtained

### Monitoring Setup
- [ ] Sentry alerts configured (error rate > 1%)
- [ ] Response time alerts configured (p95 > 1s)
- [ ] Database alerts configured (connections > 80)
- [ ] Storage alerts configured (> 80% used)
- [ ] Analytics tracking verified

### Stakeholder Communication
- [ ] Users notified: "New features coming tomorrow"
- [ ] Status page ready for updates
- [ ] Support docs updated
- [ ] Blog post ready (optional)
- [ ] Social media post ready (optional)

### Backup & Disaster Recovery
- [ ] Database backup taken: `npm run db:backup`
- [ ] Backup verified (can restore)
- [ ] Previous version tagged & accessible
- [ ] Rollback procedure tested
- [ ] Incident response plan reviewed

---

## Canary Rollout (1% of traffic)

### Deploy to Canary

```bash
# Tag release
git tag release/v2.0.0
git push origin release/v2.0.0

# GitHub Actions triggers canary deployment
# Deploys to 1% of users for testing

# OR manual deployment
npm run deploy:canary --version=2.0.0
```

### Canary Monitoring (1 hour)

Check every 5 minutes for first 30 minutes, then every 15 minutes:

```bash
npm run alerts:status
```

**Checklist during canary:**

- [ ] Canary deployment successful (no 500 errors)
- [ ] Error rate < 0.5% (normal is < 0.1%)
- [ ] Response time < 300ms p95 (normal is < 200ms)
- [ ] No database connection issues
- [ ] No spike in Sentry errors
- [ ] Feature flags working correctly
- [ ] Analytics tracking events
- [ ] No user complaints in support
- [ ] No abnormal traffic patterns

### Canary Metrics

| Metric | Threshold | Action |
|--------|-----------|--------|
| Error rate | > 1% | Abort canary, investigate |
| Response time | > 500ms | Investigate, may proceed |
| CPU usage | > 85% | May auto-scale, proceed if scales |
| Memory usage | > 85% | May auto-scale, proceed if scales |
| DB connections | > 90 | Investigate before proceeding |

### Canary Decision

**After 1 hour, decide:**

**PASS (continue to 5%)**
```
✓ All metrics green
✓ No critical errors
✓ Users not complaining
→ Proceed to 5% rollout

npm run deploy:prod --version=2.0.0 --percentage=5
```

**PAUSE (investigate)**
```
? Minor issues detected
? Error rate 0.5-1%
? Some user complaints
→ Keep on 1% while investigating

# Check Sentry for specific errors
# May take 30-60 min to investigate
# Then decide: continue or rollback
```

**ROLLBACK (abort)**
```
✗ Critical error (> 1% error rate)
✗ Data loss detected
✗ Feature completely broken
→ Rollback immediately

npm run rollback
npm run incident:create --severity=P1
```

---

## Progressive Rollout (if approved)

### Rollout Schedule

**Timeline:**
```
Hour 0-1:   Canary (1%) ← You are here
Hour 1-2:   5% rollout
Hour 2-4:   25% rollout (if 5% OK)
Hour 4-6:   50% rollout (if 25% OK)
Hour 6-8:   100% rollout (if 50% OK)
```

**Each phase:**
1. Deploy
2. Wait 15 minutes for metrics to stabilize
3. Check all metrics (error rate, response time, etc.)
4. If OK, proceed to next phase
5. If problem, pause and investigate

### 5% Rollout

```bash
npm run deploy:prod --version=2.0.0 --percentage=5

# Monitor for 30 minutes
watch -n 10 'npm run alerts:status'

# Check metrics:
npm run mobile:metrics  # If mobile affected
npm run analytics:realtime  # User activity

# Checklist:
- [ ] Error rate < 0.5%
- [ ] Response time OK
- [ ] Database healthy
- [ ] No new Sentry errors
- [ ] Users can complete workflows
```

### 25% Rollout

```bash
npm run deploy:prod --version=2.0.0 --percentage=25

# Monitor for 30 minutes
# Same checklist as 5% phase
```

### 50% Rollout

```bash
npm run deploy:prod --version=2.0.0 --percentage=50

# Monitor for 45 minutes
# More users now, watch closer for issues
```

### 100% Rollout

```bash
npm run deploy:prod --version=2.0.0 --percentage=100

# Monitor for 2 hours minimum
# Watch all critical metrics
# Be ready to rollback instantly

# Checklist:
- [ ] Error rate < 0.1%
- [ ] Response time < 200ms p95
- [ ] Database healthy
- [ ] All features working
- [ ] No user complaints
- [ ] Analytics show expected uptick
- [ ] Support team handling normally
```

---

## Post-Rollout (24 hours after 100%)

### Immediate (0-1 hour)
- [ ] All metrics green
- [ ] No critical Sentry errors
- [ ] No user complaints
- [ ] Feature flags verified
- [ ] Notification system working

### Short-term (1-6 hours)
- [ ] Error rate stable (< 0.1%)
- [ ] Response time stable (< 200ms p95)
- [ ] Database performance normal
- [ ] Memory/CPU usage normal
- [ ] Analytics tracking correctly

### Medium-term (6-24 hours)
- [ ] All features working as expected
- [ ] No new issues emerged
- [ ] User engagement normal
- [ ] Support tickets normal (no spike)
- [ ] Performance metrics stable

### Declare Success

Once 24 hours passed with all metrics green:

```bash
npm run rollout:complete

# Post announcement:
"✅ Rollout Complete: v2.0.0 now 100% live
Metrics: All green ✓
Features: Working normally ✓
Performance: Improved from v1.9.8 ✓

Thank you for your patience!"
```

---

## Rollback Scenarios

### Scenario 1: High Error Rate (> 1%)

```bash
npm run rollback

# On-call posts:
"Aborting rollout due to high error rate
Rolled back to v1.9.8
Estimated restoration: 2 minutes
We're investigating the cause"

# Incident created automatically
# Post-mortem scheduled
```

### Scenario 2: Data Loss Detected

```bash
npm run rollback --immediate
npm run db:restore --backup=latest
npm run incident:create --severity=P1 --title="Data loss in v2.0.0"

# Notify affected users
# Full investigation required
```

### Scenario 3: Security Issue Found

```bash
npm run rollback
npm run security:incident

# Preserve evidence
# Do not delete logs
# Security team investigation required
```

### Scenario 4: Rollback Fails

```bash
# If rollback doesn't work

# Option 1: Kill traffic
npm run maintenance:on --message="Critical issue, maintenance in progress"

# Option 2: Escalate
# Page VP Engineering
# Page infrastructure team
# Declare SEV 1 incident

# Option 3: Fix in place (if faster than rollback)
# Create hotfix to v2.0.0
# Address the issue
# Redeploy
```

---

## Communication Checklist

### Pre-Rollout (24h before)

- [ ] Slack announcement: "Rollout starting tomorrow at [TIME] UTC"
- [ ] Status page: "Scheduled maintenance window"
- [ ] User email (if breaking changes): "Important update coming"
- [ ] Support chat: "Ready for user questions"

### During Rollout

- [ ] Update status page every 30 minutes
- [ ] Post in #engineering Slack channel
- [ ] Share metrics with team
- [ ] Respond to user questions
- [ ] Handle support escalations

### Post-Rollout Success

- [ ] Announcement: "v2.0.0 now live for all users"
- [ ] Blog post (optional): "What's new in v2.0.0"
- [ ] Email to users: "Thank you for using Brain Tracker"
- [ ] Social media post (optional)

### Post-Rollout Failure (if rollback)

- [ ] Instant announcement: "We found an issue, rolling back"
- [ ] Status page: "Restoring previous version"
- [ ] Email to affected users: "We're sorry, investigating"
- [ ] Post-mortem ticket created

---

## Troubleshooting During Rollout

### Problem: Metrics look OK but users complaining

```bash
# Check LogRocket / Sentry for specific errors
# Search for user's session
# Reproduce locally if possible
# Check if issue is widespread or isolated

# Decision:
# - If isolated: Continue rollout, fix after
# - If widespread: Pause and investigate
```

### Problem: Partial rollout stuck

```bash
# If deployment doesn't progress past 5%

npm run deploy:status

# Check:
# - Deployment logs: npm run deploy:logs
# - Server health: npm run health:check
# - Database: npm run db:health

# If stuck > 30 min: Rollback
npm run rollback
```

### Problem: Can't roll back

```bash
# If rollback command fails

# Manual rollback:
npm run rollback --manual
npm run rollback --version=1.9.8
npm run server:restart

# If still failing: Escalate
# Contact infrastructure team
```

---

## Sign-Off

Before 100% rollout, get approval from:

- [ ] **Engineering Lead:** Metrics and code quality
- [ ] **Product Lead:** Feature complete and working
- [ ] **Operations Lead:** Infrastructure ready
- [ ] **VP Engineering:** Overall approval (for major releases)

```bash
# Request sign-off
npm run rollout:approve --version=2.0.0

# Approvers receive request in Slack
# They review and approve in Slack reaction (✓)
# Only after all 4 approvals can proceed
```

---

## Metrics Dashboard

**Create dedicated dashboard for rollout:**

```bash
npm run create-rollout-dashboard

# Shows real-time:
# ├─ Percentage rolled out
# ├─ Error rate trend
# ├─ Response time trend
# ├─ Active users
# ├─ Feature usage
# └─ Critical errors (if any)

# Shared with entire team during rollout
```

---

**Last updated:** 2026-06-07  
**Version:** 2.0  
**Owner:** Release Manager

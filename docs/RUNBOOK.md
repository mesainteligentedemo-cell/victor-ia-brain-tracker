# Brain Tracker — Emergency Runbook

Step-by-step procedures for critical emergency situations.

## Quick Decision Tree

```
⚠️  Alert received

  ├─ App completely down? → GO TO: SECTION 1 (App Down)
  ├─ High error rate (> 5%)? → GO TO: SECTION 2 (High Errors)
  ├─ Slow response (> 1s)? → GO TO: SECTION 3 (Performance)
  ├─ Database issues? → GO TO: SECTION 4 (Database)
  ├─ Out of memory/disk? → GO TO: SECTION 5 (Resources)
  ├─ Security breach? → GO TO: SECTION 6 (Security)
  └─ Can't figure it out? → SECTION 7 (Debugging)
```

---

## SECTION 1: App Completely Down

**Symptoms:** 
- Homepage returns 502/503
- All endpoints timing out
- Sentry shows zero events (no data flowing)

**IMMEDIATE ACTIONS (First 1 minute):**

```bash
# 1. Confirm app is actually down
curl -i https://victor-ia-brain-tracker.vercel.app/api/v2/health

# Expected: {"status": "ok", ...}
# Got: 502 Bad Gateway? → Continue

# 2. Check if recent deployment broke things
npm run deploy:history | head -5

# 3. If deployed in last 30 min → ROLLBACK IMMEDIATELY
npm run rollback

# 4. Verify rollback worked
curl https://victor-ia-brain-tracker.vercel.app/api/v2/health
# Wait 30 seconds for DNS propagation

# 5. Declare incident
# Post in Slack: "SEV 1: App down, rolled back to v1.9.8"
```

**IF ROLLBACK DOESN'T FIX IT:**

```bash
# Check if it's Vercel infrastructure issue
# Visit: https://www.vercel.com/status

# If Vercel is up:

# 6. Check recent code changes that deployed
npm run deploy:logs --id=$(npm run deploy:history --json | jq -r '.[0].id')

# 7. Look for:
#    - Node.js crashes (out of memory)
#    - Database connection failures
#    - Third-party API dependency failure
#    - Environment variable missing

# 8. Check app logs
npm run logs:app --last=50  # Last 50 lines

# 9. If clear error → Create hotfix
git checkout -b hotfix/critical-bug
# ... fix the issue ...
npm run build  # Test locally
npm run test   # Ensure tests pass
git commit -m "fix: Critical issue causing app crash"
git tag hotfix/v2.0.1
git push origin hotfix/v2.0.1

# 10. Monitor deployment
npm run deploy:watch  # Watch deploy progress

# 11. Once deployed, verify
curl https://victor-ia-brain-tracker.vercel.app/api/v2/health
# Should return {"status": "ok"}

# 12. Resolve incident
npm run incident:resolve
```

**ESCALATION (If no solution in 10 minutes):**
```
1. Page engineering lead: @victor-ia-lead
2. Message: "Critical: App down, unsure why. Need help."
3. Share logs: npm run logs:app | slack paste
```

---

## SECTION 2: High Error Rate (> 5%)

**Symptoms:**
- 5%+ of requests return errors
- Sentry shows error stream
- User complaints in support channel
- Analytics show drop in completion rate

**STEP 1: Identify Error Type (2 minutes)**

```bash
# Open Sentry dashboard
# Filter by: last 5 minutes, sorted by frequency

# Common patterns:
# - 500 errors → Code bug (wrong query, null reference)
# - 400 errors → Client bug (invalid request)
# - Database errors → Connection pool exhausted
# - Timeout errors → Slow query or external API hang
```

**STEP 2: Check Recent Deployments (1 minute)**

```bash
npm run deploy:history | head -3

# If deployed < 30 min ago:
# There's 80% chance this deployment caused it
# → ROLLBACK
npm run rollback

# Then skip to STEP 5
```

**STEP 3: Analyze Specific Error (3 minutes)**

In Sentry:
1. Click most common error
2. Check stack trace
3. Identify file + line number
4. Check if code looks wrong

**Examples:**

```javascript
// ❌ Error: Cannot read property 'id' of null
// Cause: Missing null check
const chat = chats[0];  // What if chats is empty?
const id = chat.id;     // BOOM

// ✅ Fix:
const chat = chats[0];
if (!chat) {
  return NextResponse.json({ error: 'No chats found' }, { status: 404 });
}
const id = chat.id;
```

**STEP 4: Quick Fix (If obvious, < 30 min)**

```bash
git checkout -b hotfix/high-error-rate
# ... apply fix from step 3 ...
npm run test      # Ensure fix doesn't break tests
npm run build     # Build locally
npm run start     # Quick manual test
git commit -m "fix: Fix null reference in chat API"
git tag hotfix/v2.0.1
git push origin hotfix/v2.0.1

# Monitoring will watch deployment
# Wait 5 minutes, check error rate dropping
```

**STEP 5: If Can't Fix Quickly**

```bash
# Degrade service (hide broken feature)
# Edit: src/middleware.ts

if (request.nextUrl.pathname.startsWith('/api/v2/chats') && 
    request.method === 'POST') {
  // Chat creation temporarily disabled
  return NextResponse.json(
    { error: 'Chat service temporarily unavailable' },
    { status: 503 }
  );
}

# This allows users to still view existing chats
# But prevents new ones (which are failing)

git commit -m "maint: Disable chat creation during incident"
git tag hotfix/v2.0.1-degraded
git push origin hotfix/v2.0.1-degraded

# Notify users in app: "Feature temporarily unavailable"
npm run status:update --message="Chat creation temporarily disabled while we fix an issue"
```

**STEP 6: Verify Recovery (5 minutes)**

```bash
# Check error rate is dropping
npm run alerts:status | grep error_rate

# Expected: 5% → 3% → 1% → < 0.1%

# Once < 0.1%, resolve incident
npm run incident:resolve
```

---

## SECTION 3: Slow Response Times (> 1s)

**Symptoms:**
- TTFB (Time To First Byte) > 1s
- Response time p95 > 1s
- Users complain "app is sluggish"
- Analytics show drop in engagement

**STEP 1: Determine If Global or Specific (2 minutes)**

```bash
# Check uptime/status page
curl -s https://victor-ia-brain-tracker.vercel.app/api/v2/health

# If slow to respond (> 1s) → Could be:
# 1. App slow
# 2. Database slow
# 3. Network issue
# 4. Geographic issue (one region slower)

# Check from different location
# Use uptime monitor: https://uptimerobot.com/
# View response time by region
```

**STEP 2: Check Database (2 minutes)**

```bash
# 1. Query performance
npm run db:performance

# Shows:
# - Slowest queries (look for ones > 500ms)
# - Most frequent queries
# - Database connection pool status

# Example output:
# SELECT * FROM chats - 2.5s (1000 calls) ← SLOW!
# SELECT * FROM users - 50ms (100 calls) ← OK

# 2. If a query is slow:
npm run db:analyze --query="SELECT * FROM chats"

# Output: EXPLAIN PLAN showing where time is spent
```

**STEP 3: Optimize Query or Scale DB (5-30 minutes)**

**Option A: Add Index (if missing)**
```sql
-- Check if index exists
SELECT * FROM pg_indexes WHERE tablename='chats';

-- If not, create it
CREATE INDEX idx_chats_user_created ON chats(user_id, created_at);

-- This makes queries 10-100x faster
```

**Option B: Scale Database**
```bash
# If too many queries (high QPS)
npm run db:scale --tier=advanced

# This:
# - Adds read replicas
# - Increases connection pool
# - Takes ~5 minutes
# - Verify: npm run db:connections:status
```

**Option C: Add Caching**
```typescript
// Cache frequent queries in Redis
export const revalidate = 300; // Cache 5 minutes

// On next request, returns cached data
// Reduces database load by 90%
```

**STEP 4: Check App Server Resources (2 minutes)**

```bash
# Check CPU / Memory usage
npm run server:metrics

# Output:
# CPU: 45% (OK)
# Memory: 82% (HIGH)
# Connections: 95/100 (FULL)

# If memory high:
# - Kill idle connections: npm run db:connections:kill-idle
# - Restart app (graceful): npm run server:restart
```

**STEP 5: Check External Dependencies (3 minutes)**

```bash
# If app + DB both fast, might be external:
npm run external-apis:health

# Checks:
# - Firebase auth latency
# - OpenAI API latency
# - Anthropic API latency
# - Any third-party services

# If any > 1s, there's your problem
# May need to add timeout + fallback
```

**STEP 6: Verify Recovery (5 minutes)**

```bash
# Monitor response time
npm run alerts:status | grep response_time

# Expected: > 1000ms → < 200ms

# Once < 200ms:
npm run incident:resolve
```

---

## SECTION 4: Database Issues

**Symptoms:**
- "Connection timeout" errors
- "Too many connections" errors
- Queries taking > 10 seconds
- Database completely unavailable

**STEP 1: Check Connection Pool (1 minute)**

```bash
npm run db:connections:status

# Output:
# Active: 95
# Max: 100
# Idle: 5
# Status: FULL ← Problem!
```

**STEP 2: Kill Idle Connections**

```bash
npm run db:connections:kill-idle --timeout=300

# This kills connections idle > 5 minutes
# Frees up space for new queries
# Wait 30 seconds, check again

npm run db:connections:status
# Should show: Active: 30, Idle: 70
```

**STEP 3: If Still Full, Restart DB Connection Pool**

```bash
# Graceful restart (minimal downtime)
npm run db:pool:restart

# This:
# - Closes idle connections
# - Drains queue
# - Reopens connections
# - Takes ~1 minute
```

**STEP 4: Check Database Health**

```bash
npm run db:health

# Output: 
# Status: HEALTHY
# Disk: 45% used
# Memory: 60% used
# Last backup: 2 hours ago
# Replication lag: < 100ms
```

**STEP 5: If Database Corrupted**

```bash
# 1. Check integrity
npm run db:verify

# If errors, need to restore

# 2. Stop all connections
npm run db:pool:stop

# 3. Restore from backup
npm run db:restore --backup=latest

# 4. Restart connections
npm run db:pool:start

# 5. Verify
npm run db:health
npm run db:verify
```

**STEP 6: Scale Database (If High Load)**

```bash
npm run db:scale --tier=advanced

# Adds read replicas, increases resources
# Takes ~5 minutes
# Verify: npm run db:connections:status
```

---

## SECTION 5: Out of Memory / Disk Space

**Symptoms:**
- "JavaScript out of memory" errors
- "No space left on device" errors
- App crashes suddenly
- Build fails: "Disk full"

**STEP 1: Check Storage (1 minute)**

```bash
# Check current usage
npm run storage:usage

# Output:
# Database: 45 GB (OK)
# Backups: 120 GB (HIGH!)
# Logs: 30 GB (OK)
# Total: 195/200 GB (97% FULL!)
```

**STEP 2: Free Up Disk Space**

```bash
# 1. Delete old backups (keep last 7)
npm run db:backup:cleanup --keep=7

# This frees ~80 GB

# 2. Delete old logs (keep last 7 days)
npm run logs:cleanup --days=7

# This frees ~20 GB

# 3. Verify
npm run storage:usage
# Should now show: 40/200 GB
```

**STEP 3: Increase Disk (If Needed)**

```bash
# If storage keeps filling up
npm run infra:scale-disk --size=500GB

# This increases disk allocation
# Takes ~30 minutes
# Application continues running
```

**STEP 4: Check Memory Usage**

```bash
npm run server:metrics | grep memory

# Output: Memory: 4.2 GB / 8 GB (52%)

# If > 80%, might have memory leak
npm run logs:app | grep -i leak
```

**STEP 5: If Memory Leak Detected**

```bash
# Take heap snapshot
npm run server:heap-snapshot

# Analyze in Chrome DevTools
# Look for retained objects growing over time

# Temporary fix: Restart app
npm run server:restart

# Permanent fix: Find and patch the leak
git checkout -b hotfix/memory-leak
# ... fix code that's leaking memory ...
git commit -m "fix: Fix memory leak in chat message handler"
git push origin hotfix/memory-leak
```

---

## SECTION 6: Security Breach

**Symptoms:**
- Suspicious login attempts
- Unauthorized data access
- Malware/XSS attacks detected
- Credentials leaked

**STEP 1: LOCK DOWN IMMEDIATELY (1 minute)**

```bash
# 1. Enable maintenance mode (blocks all traffic)
npm run maintenance:on --message="Security maintenance in progress"

# 2. Notify team
# Post in #security-incidents: "🚨 SECURITY BREACH - lockdown enabled"

# 3. Page security lead + VP Engineering
# @security-lead @vp-engineering
```

**STEP 2: Assess Breach (5 minutes)**

```bash
# 1. Check security logs
npm run security:logs | grep -i unauthorized

# 2. Check for data exfiltration
npm run security:data-access --last-hour

# 3. Identify:
#    - When breach started
#    - What data was accessed
#    - Who had access
#    - If data left the system
```

**STEP 3: Contain the Breach (10 minutes)**

```bash
# 1. If credentials leaked:
npm run secrets:rotate --all

# This:
# - Rotates all API keys
# - Invalidates all tokens
# - Requires users to re-login
# - Takes ~5 minutes

# 2. If user data compromised:
npm run audit:compliance --check-encryption

# 3. Revoke suspicious sessions
npm run sessions:revoke --user=compromised-user@email.com
```

**STEP 4: Notify Affected Users (15 minutes)**

```bash
# 1. Create security advisory
npm run advisory:create --severity=critical \
  --message="We detected unauthorized access to your account. Please reset your password immediately."

# 2. Send email to all users
npm run email:send-all --template=security-advisory \
  --subject="URGENT: Reset your password"

# 3. Post on status page
npm run status:update --message="Security incident under investigation"
```

**STEP 5: Investigation (Ongoing)**

```bash
# 1. Preserve evidence
npm run logs:archive --output=security-incident-2026-06-07.tar.gz

# 2. Notify legal/compliance if needed
# Email: legal@victor-ia.com

# 3. File incident report
# Location: incidents/2026-06-07-security-breach.md
```

**STEP 6: Recovery (1-2 hours)**

```bash
# Once breach contained:

# 1. Re-enable app
npm run maintenance:off

# 2. Monitor for further suspicious activity
npm run security:monitor --alert-threshold=3

# 3. Schedule security audit
# Date: Within 48 hours

# 4. Implement fixes
# E.g., add rate limiting, improve auth, etc.

# 5. Deploy patched version
npm run deploy:prod --version=2.0.1-security
```

---

## SECTION 7: Debugging Unknown Issues

**When you don't know what's wrong:**

**STEP 1: Gather Signals (5 minutes)**

```bash
# 1. Check overall health
npm run health:check

# 2. Check all services
npm run services:status

# 3. Check recent changes
npm run deploy:history | head -5

# 4. Check error dashboard
# Open Sentry: https://sentry.io/

# 5. Check monitoring
npm run alerts:recent
```

**STEP 2: Correlate Time (2 minutes)**

```bash
# When did problem start?
# What changed around that time?

# Example timeline:
# 14:30 - User reports issue
# 14:25 - Deploy happened (v2.0.0)
# 14:20 - No errors in logs
# Conclusion: Deploy likely caused it

# If no recent deploy:
# Check database changes, traffic spikes, etc.
```

**STEP 3: Check Logs (5 minutes)**

```bash
# Get last 100 log lines
npm run logs:app --last=100

# Search for keywords:
npm run logs:app | grep -E "(error|Error|ERROR|FAIL|fail)"

# Filter by time
npm run logs:app --since="14:20" --until="14:40"

# Look for:
# - Exceptions / stack traces
# - Database errors
# - Timeout errors
# - Permission denied errors
```

**STEP 4: Check Metrics (3 minutes)**

```bash
# CPU / Memory / Disk / Network
npm run server:metrics

# Database load
npm run db:performance

# Response times
npm run alerts:status | grep response_time

# Error rate
npm run alerts:status | grep error_rate
```

**STEP 5: Reach Out For Help**

```bash
# If still stuck after 15 minutes:

# 1. Summarize findings
Findings:
- Problem started at 14:30 UTC
- Error rate: 2-5%
- No recent deployment
- Database performance normal
- CPU usage normal
- Specific errors in Sentry: [link]

# 2. Share logs
npm run logs:app --last=100 | slack-paste

# 3. Page someone
@alice "Need help debugging unknown issue. See findings above."

# 4. Escalate if needed
# Contact: infrastructure@victor-ia.com
```

---

## Emergency Contacts

**Engineering Lead:** victor@victor-ia.com | Slack: @victor  
**On-Call:** See pagerduty.com  
**Infrastructure:** infrastructure@victor-ia.com  
**Security:** security@victor-ia.com  

**Escalation:**
- First incident: Engineering lead
- No response (15 min): Page on-call + manager
- Critical (app down): Page director + CTO

---

**Last updated:** 2026-06-07  
**Version:** 2.0  
**Created by:** Infrastructure Team

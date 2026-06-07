# Brain Tracker — Emergency Drill Scenarios

**Purpose:** Simulate real incidents to test team readiness  
**Duration:** 30 min (4 scenarios × 5-10 min each)  
**Audience:** Full operations & backend team  
**Facilitator:** Training lead or VP Eng  
**Last Updated:** 2026-06-07

---

## Pre-Drill Briefing (5 min)

**Goal:** Practice incident response without real damage

**Rules:**
- Treat simulated incident as REAL
- Follow actual runbooks (this is the test)
- Facilitate will provide "status updates" but not help
- Document what worked & what didn't
- Post-drill debrief: what did we learn?

**Channels:**
- Slack: `#emergency-drill-2026-06-07`
- Real incidents still: `#incidents` + PagerDuty

**Setup:**
- All team members have Slack + Sentry open
- Facilitator has watch + timer
- 1 person volunteers as "Incident Commander" per scenario

---

## Scenario 1: Login Service Down (P1)

**Difficulty:** Easy | **Time:** 7 min | **Learning:** Incident declaration & rollback

### Scenario Brief

**Time:** 2026-06-07 14:32 UTC  
**Report:** "Users can't login to app or web"

**Visible evidence:**
- Sentry shows: `AuthenticationError: token_missing` (100+ errors/min)
- GA4 shows: Session starts dropped 95%
- Slack: `#general` has 5+ complaints
- Vercel: Last deploy was 30 min ago (commit: `abc123 - feat: Add OAuth2 flow`)

### Facilitator Actions

**T+0:** Post in Slack
```
🚨 INCIDENT REPORT
━━━━━━━━━━━━━━━━━━
Users reporting: "Can't login"
Affects: All platforms
Reported: 14:32 UTC
```

**T+2:** "Sentry shows auth token errors spiking"

**T+4:** "GA4 shows 95% drop in new sessions"

### Team Response (Expected)

**Good response:**
1. ✅ Someone declares Slack channel `#incident-2026-06-07-14`
2. ✅ Someone pages on-call engineer (types in Slack: "Paging @on-call")
3. ✅ Someone identifies: recent deploy added OAuth2
4. ✅ Decision: Rollback (safest option)
5. ✅ Someone runs: `git revert -m 1 abc123 && git push`
6. ✅ Team monitors error rate dropping
7. ✅ Status update: "RESOLVED 14:39 UTC"

**Poor response (anti-patterns to avoid):**
- ❌ "Let's wait and see" (passive, costs time)
- ❌ Trying to fix instead of rollback (slower)
- ❌ No incident commander (chaos)
- ❌ Only 1 person involved (bottleneck)

### Debrief Questions

1. How fast did we declare the incident? (target: < 2 min)
2. Was incident commander clear? (one person directing)
3. Did we consider rollback early? (should be first option)
4. What slowed us down?

---

## Scenario 2: Database Connection Pool Exhausted (P2)

**Difficulty:** Medium | **Time:** 8 min | **Learning:** Database diagnostics

### Scenario Brief

**Time:** 2026-06-07 15:45 UTC  
**Report:** "API requests timing out"

**Visible evidence:**
- Sentry shows: `Error: connect ECONNREFUSED (wait, not a normal connection error)`
- Sentry: API requests spiking to 5000 req/min (up from 500)
- Error: `connect ETIMEDOUT` from backend
- AWS RDS: Connection count = 200 (max is 200, pool exhausted)
- Git log: No recent deploy (so not a code change)

### Facilitator Actions

**T+0:** Post in Slack
```
⚠️  API DEGRADATION
━━━━━━━━━━━━━━━━━━
Users reporting: "App is slow / not loading"
Error rate: 50%
Started: 15:45 UTC
```

**T+2:** "Sentry shows connection timeout errors"

**T+4:** "Database connections maxed out at 200/200"

**T+6:** "No recent code deploy, this isn't a regression"

### Team Response (Expected)

**Good response:**
1. ✅ Someone checks: "Why are we getting 5000 req/min?" (might be DDoS or bug)
2. ✅ Someone checks: AWS RDS console → sees connections = 200
3. ✅ Decision: Restart database (safest fix for connection pool issue)
4. ✅ Someone executes: AWS RDS → Reboot
5. ✅ Monitor: connections should drop to 20-30
6. ✅ Verify: API requests normalize, error rate drops

**Learning points:**
- Connection pool issues need database investigation
- Restart is safe (temporary connection drop, then recovery)
- Not all issues are code (sometimes infrastructure)

### Debrief Questions

1. How did we diagnose this wasn't a code issue?
2. What was the root cause? (DB connection pool exhaustion)
3. Was restart the right call? (yes, only way to clear connections)
4. How would we prevent this? (connection pooling, better limits)

---

## Scenario 3: Mobile Crash Spike (P2)

**Difficulty:** Medium | **Time:** 8 min | **Learning:** Mobile crash triage

### Scenario Brief

**Time:** 2026-06-07 16:30 UTC  
**Report:** "iOS users reporting app crashes on open"

**Visible evidence:**
- Firebase Crashlytics: Crash rate = 5.2% (was 0.3%)
- Stack trace: `NullPointerException: Cannot read property 'goals' of undefined`
- Affected: iOS v1.4.0 only
- Android: Unaffected (crash rate = 0.2%)
- Latest release: v1.4.0 deployed to TestFlight 2h ago
- Code: Reducer missing null check on API response

### Facilitator Actions

**T+0:** Post in Slack
```
🚨 MOBILE CRASH SPIKE
━━━━━━━━━━━━━━━━━━
iOS users: App crashing on open
Crash rate: 5% (was 0.3%)
Affected: v1.4.0 only
Started: 16:30 UTC
```

**T+2:** "Firebase shows crash: NullPointerException on iOS v1.4.0"

**T+4:** "No crashes on Android v1.4.0 — suggests API response difference by platform"

**T+6:** "Root cause appears to be missing null check in reducer"

### Team Response (Expected)

**Good response:**
1. ✅ Someone opens Crashlytics & identifies crash type
2. ✅ Someone checks: "Is this only in v1.4.0?" (yes)
3. ✅ Someone checks: "Android OK?" (yes → suggests API platform difference)
4. ✅ Decision: Hotfix (small code change, faster than rollback)
5. ✅ Create: `hotfix/null-check-goals`
6. ✅ Fix: `state.goals = payload.goals || []`
7. ✅ Build: `eas build --platform ios --auto-submit`
8. ✅ Monitor: Crash rate dropping as users update app

**Alternative (also acceptable):**
- Rollback to v1.3.9 (if hotfix seems risky)
- Users would auto-downgrade
- Faster resolution but more disruptive

### Debrief Questions

1. How did we narrow down the problem quickly? (Firebase → crash type → affected version)
2. Why does iOS crash but Android doesn't? (API response difference by platform)
3. Was hotfix appropriate? (yes, low-risk change)
4. How long until fixed? (hotfix ready in 5 min, iOS App Store review: 24-48h)

---

## Scenario 4: Complex Multi-Component Failure (P1+P2)

**Difficulty:** Hard | **Time:** 10 min | **Learning:** Multi-team coordination

### Scenario Brief

**Time:** 2026-06-07 17:00 UTC  
**Report:** (Multiple simultaneous issues)

**Issue A — Backend API timeout:**
- API P95 latency = 8 seconds (target: 2s)
- Sentry: Database query timeout errors
- AWS RDS: CPU = 95%, queries > 30 seconds

**Issue B — Frontend deploy glitch:**
- Vercel deploy succeeded but app blank screen
- Browser console: `Cannot GET /api/v2/goals`
- Frontend trying to call old API endpoint

**Issue C — Mobile notification backlog:**
- Firebase Crashlytics: Increasing crashes as push notifications fail
- Notifications not being sent (n8n workflow broken)
- Queue backing up: 50k pending notifications

### Facilitator Actions

**T+0:** Post in Slack
```
🚨🚨 MULTI-COMPONENT FAILURE 🚨🚨
━━━━━━━━━━━━━━━━━━━━━━━━━
Issue A: API timeout (P1)
Issue B: Frontend broken (P1)
Issue C: Notifications backing up (P2)
```

**T+2:** "Sentry: Database queries taking 30+ seconds"

**T+4:** "Vercel: Frontend deploy successful but blank screen"

**T+6:** "Firebase: Crashes spiking due to broken notifications"

**T+8:** "n8n: Notification workflow error — [show error message]"

### Team Response (Expected)

**Requires multi-team coordination:**

**Team A — Backend:**
1. ✅ Identify: Database slow due to large table scan
2. ✅ Action: Kill long-running queries: `SELECT pg_terminate_backend(...)`
3. ✅ Monitor: CPU drops, latency normalizes
4. ✅ Investigation: Which query? Need to add index

**Team B — Frontend:**
1. ✅ Identify: Recent commit changed API endpoint path
2. ✅ Decision: Rollback vs. fix?
3. ✅ Action: `git log` shows commit from 30 min ago
4. ✅ Rollback: `git revert -m 1 HEAD && git push`
5. ✅ Verify: App loads again

**Team C — Operations:**
1. ✅ Identify: n8n workflow has error
2. ✅ Action: Fix workflow in n8n console
3. ✅ Re-run: Process backed-up notifications
4. ✅ Monitor: Crash rate dropping as notifications deliver

**Incident Commander orchestrates:**
- ✅ Keep 3 teams focused on their issue
- ✅ Identify: Which issue is P1? (API timeout + frontend both blocking)
- ✅ Prioritize: Fix frontend first (visible to users), then API
- ✅ Update: Post status every 2 min to #incident channel

### Expected Timeline

```
T+0: Incident declared (multiple issues visible)
T+2: Incident Commander creates #incident-multi
T+3: Team A investigating API, Team B investigating frontend, Team C investigating notifications
T+5: Team B identifies rollback needed, starts revert
T+7: Team B deploy complete, frontend works again
T+8: Team A identifies database issue, kills long queries
T+9: API latency normalizing
T+10: Team C fixes n8n workflow, restarts job
T+12: All issues resolved, status: RESOLVED
T+13: Begin post-mortem
```

### Debrief Questions

1. Did incident commander stay in control? (was one person directing?)
2. How did we handle 3 simultaneous issues? (parallel investigation)
3. What was the critical path? (which issue to fix first?)
4. What was the root cause of each issue?
5. Could we have prevented these issues? (code review, testing, monitoring)

---

## Grading Rubric

**For each scenario:**

### Execution (40 points)
- [ ] Incident declared correctly (10 pts)
- [ ] Severity assigned correctly (10 pts)
- [ ] Correct action taken (fix/rollback/investigate) (15 pts)
- [ ] Documentation & updates (5 pts)

### Communication (30 points)
- [ ] Regular Slack updates (10 pts)
- [ ] Clear incident commander (10 pts)
- [ ] Team coordination (10 pts)

### Technical Skill (20 points)
- [ ] Correct tools used (Sentry, GA4, AWS, etc.) (10 pts)
- [ ] Root cause identified (10 pts)

### Speed (10 points)
- [ ] P1: Resolved within 10 min (10 pts)
- [ ] P2: Resolved within 15 min (7 pts)
- [ ] If exceeded: 0 pts

**Total: 100 points**  
**Passing: 75+ points**

---

## Post-Drill Debrief (10 min)

**Facilitator leads:**

1. **What went well?**
   - Celebrate successes
   - Identify best practices to repeat

2. **What was slow?**
   - Diagnosis time?
   - Decision making?
   - Execution?

3. **What was missed?**
   - Any steps skipped?
   - Communication gaps?
   - Tool access issues?

4. **Action items for next time:**
   - Document in GitHub issue
   - Update runbooks if needed
   - Training gaps to address

**Example output:**
```
DRILL DEBRIEF — 2026-06-07
━━━━━━━━━━━━━━━━━━━━━━━━━

WELL:
✅ Incident declared in < 2 min
✅ Incident commander clear (Alice led response)
✅ Rollback executed correctly

SLOW:
⚠️  Database diagnostics took 4 min (target: 2 min)
⚠️  New team member unsure of Sentry
⚠️  AWS console access took 30 sec to load

MISSED:
❌ Forgot to update GA4 metrics (not critical, but routine)
❌ No post-mortem scheduled (shouldn't assume)

ACTION ITEMS:
1. Add "AWS RDS quick check" to runbook (copy-paste commands)
2. Schedule Sentry training for new team members
3. Practice AWS console navigation weekly
4. Add "Schedule post-mortem" to incident checklist
```

---

## Drill Frequency

- **Monthly:** One scenario per month
- **Quarterly:** Full 4-scenario drill (30 min)
- **New team member:** Private scenario before on-call shift
- **After real incident:** Debrief becomes training

---

## Next Step

→ Complete [TEAM_TRAINING_SIGNOFF.md](TEAM_TRAINING_SIGNOFF.md) for final team readiness sign-off

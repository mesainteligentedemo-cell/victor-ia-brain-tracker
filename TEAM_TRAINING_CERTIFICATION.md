# Brain Tracker — Team Certification Program

**Roles:** Operator, Developer, Release Manager  
**Duration:** 2 hours (exam) + 1 week (practical)  
**Passing Score:** 80%  
**Last Updated:** 2026-06-07

---

## Certification Levels

### 1. Brain Tracker Operator (Monitoring & Response)

**Role:** On-call monitor, incident responder  
**Prerequisites:** Sessions 2, Labs 3 + 5  
**Exam Duration:** 30 min  
**Practical:** 1 week on-call rotation

**Responsibilities:**
- Monitor Sentry, GA4, Crashlytics
- Respond to alerts (P1/P2/P3)
- Triage issues & assign to developers
- Maintain runbooks & playbooks

**Exam Content:**

**Section 1: Sentry (10 questions, 7 min)**
1. Where do you find crash frequency?
2. How to filter issues by release?
3. What does P95 latency mean?
4. How to reopen a closed issue?
5. When should you escalate P1 vs P2?
6. How to check if issue is a regression?
7. What's the first action on production error?
8. How to link GitHub PR to Sentry issue?
9. What alert threshold triggers your team?
10. How to check if issue affects iOS or Android?

**Section 2: Incident Response (8 questions, 8 min)**
1. What's the first step of incident response?
2. How to declare incident severity?
3. How to create incident Slack channel?
4. When to escalate to management?
5. What info goes in incident summary?
6. How to locate root cause?
7. When to rollback vs. hotfix?
8. What goes in post-mortem?

**Section 3: Practical Scenario (5 min)**

**Scenario:** 
It's 3 AM. Sentry alert: "500 Error spike on login endpoint — 15% error rate".
- GA4 shows 50% drop in sessions
- Crashlytics: 2,000 new crashes
- Latest deploy was 30 min ago

**What do you do? (in order)**

Answer sheet:
```
1. Page on-call engineer (PagerDuty)
2. Create Slack #incident-2026-06-07-03
3. Declare P1 (service down)
4. Check git log → find v1.4.5 (30 min ago)
5. Check Sentry stack trace → Auth middleware added
6. Confirm: Auth changes broke login
7. Decision: Rollback (faster than fix)
   git revert -m 1 HEAD && git push
8. Monitor: Error rate drops to <1% in 3 min ✅
9. Notify team in #incidents with timeline
10. Schedule post-mortem for 24h later
```

---

### 2. Brain Tracker Developer (Feature Shipping)

**Role:** Backend/Frontend engineer shipping features  
**Prerequisites:** Sessions 1, 3, 5 + Labs 1, 2, 4  
**Exam Duration:** 45 min  
**Practical:** Ship 2 features with flags + A/B test

**Responsibilities:**
- Implement features with feature flags
- Set up A/B tests
- Deploy to staging/production
- Monitor metrics post-launch

**Exam Content:**

**Section 1: Feature Flags (10 questions, 10 min)**
1. How to add Firebase Remote Config to React component?
2. What's the safest rollout percentage starting point?
3. How to track flag adoption in GA4?
4. When should you use user property vs. percentage?
5. How to set up flag for mobile app?
6. What's the difference between flag and A/B test?
7. How to verify flag is live in production?
8. When to remove flag from codebase?
9. What metrics indicate flag should be 100%?
10. How to rollback a flag to 0%?

**Section 2: A/B Testing (8 questions, 10 min)**
1. What's the minimum sample size (N) for significance?
2. How to set up even 50/50 split?
3. What does p-value < 0.05 mean?
4. When should you stop an experiment?
5. How to handle tie results?
6. How to avoid false positives?
7. What's a good "days to run" for typical test?
8. How to communicate results to product team?

**Section 3: Code Review (15 min, 5 questions)**

**Code snippet 1:** Feature flag implementation
```javascript
const isNewDashboard = getValue(remoteConfig, 'enable_new_dashboard').asBoolean();

return isNewDashboard ? (
  <NewDashboard goals={goals} />
) : (
  <OldDashboard goals={goals} />
);
```

Question: Is this safe? What's missing?  
Answer: Need error boundary + loading state for flag fetch

**Code snippet 2:** A/B test tracking
```javascript
const variantId = getABTestVariant('onboarding_v2');
trackEvent('onboarding_started', { variant: variantId });
```

Question: What GA4 dimension would you use?  
Answer: `experiment_id` (custom dimension)

(3 more code review questions)

**Section 4: Practical Scenario (5 min)**

**Scenario:** You're shipping "AI Suggestions for goals"

Your plan:
1. Deploy feature flag `ai_suggestions` set to 0%
2. Enable 10% (internal team) → monitor 24h
3. If crash rate stays < 0.3%, go to 50%
4. If all metrics good after 48h, go to 100%

Questions:
- What metric would cause you to roll back?
- How would you track adoption?
- What's the GA4 event name?
- When would you remove the feature flag?

---

### 3. Brain Tracker Release Manager (Deployment & QA)

**Role:** Manages releases, QA, production deployments  
**Prerequisites:** All sessions + All labs  
**Exam Duration:** 45 min  
**Practical:** Manage 2 production releases

**Responsibilities:**
- Build release candidates
- Run QA tests
- Coordinate production deployments
- Monitor rollouts
- Execute rollbacks if needed

**Exam Content:**

**Section 1: Release Process (10 questions, 10 min)**
1. What version number indicates breaking changes? (Semantic versioning)
2. How to create release branch in GitHub?
3. What goes in release notes?
4. How to trigger EAS build via CLI?
5. How to check TestFlight build status?
6. What's the diff between preview and production builds?
7. How to handle hotfix after release?
8. When to revert commit vs. revert merge?
9. How to tag release in git?
10. What metrics to check before App Store submission?

**Section 2: Mobile App Release (10 questions, 10 min)**
1. What's the typical App Store review time? (24-48h)
2. How to increment version in eas.json?
3. What's required before TestFlight submission?
4. How to handle rejected App Store submission?
5. What info to include in release notes for users?
6. How to monitor crash rate post-launch?
7. When to trigger hotfix build?
8. How to handle Crashlytics data pre/post-release?
9. What's the difference between minor and patch release?
10. How to coordinate web + mobile releases?

**Section 3: Release Checklist Review (10 min)**

Given checklist, identify what's missing:

```
[ ] Increment version in eas.json
[ ] Update CHANGELOG.md
[ ] Create release branch
[ ] Run test suite (npm test)
[ ] Update API version if needed
[ ] Tag release
[ ] Create GitHub release notes
[ ] Build iOS version (eas build)
[ ] Build Android version (eas build)
[ ] Submit to TestFlight
[ ] Notify beta testers
[ ] Monitor for crashes 24h
[ ] Get product sign-off
[ ] Submit to App Store / Google Play
```

Questions:
- What's missing? (Answer: Lint check, Accessibility audit, Performance profile)
- In what order should these happen?
- Who approves each step?

**Section 4: Incident Management (10 min, 3 scenarios)**

**Scenario 1:** v1.5.0 shipped. 2h later: 10% crash spike on Android.
- Decision: Rollback
- Process: Tag v1.5.1, revert commit, rebuild, resubmit

**Scenario 2:** User reports feature broken on iOS only. Android OK.
- Decision: Hotfix
- Process: Cherry-pick fix to release branch, increment patch, rebuild iOS

**Scenario 3:** Minor cosmetic bug reported after release. No crashes.
- Decision: Bundle in next release
- Process: Create task, add to backlog

---

## Exam Format

### Multiple Choice (30 questions, 45 min)

- 1 point per question
- 80% = 24/30 required
- Single best answer
- No time limit per question but 45 min total

### Practical Assessment (1 week)

After passing exam, candidate completes practical:

**For Operator:**
- [ ] 3 incident responses (actual or simulated)
- [ ] 5 issue triages in Sentry
- [ ] 1 full on-call shift
- [ ] Post-mortem writeup (1 incident)

**For Developer:**
- [ ] Ship 1 feature with feature flag (0% → 100% rollout)
- [ ] Set up 1 A/B test (collect data for 48h+)
- [ ] Code review from senior (passes)
- [ ] Document feature launch in wiki

**For Release Manager:**
- [ ] Manage 1 mobile release (iOS + Android)
- [ ] Manage 1 backend release
- [ ] Execute 1 rollback successfully
- [ ] Lead 1 post-mortem

---

## Certification Sign-Off

**Before certification is granted:**

1. **Exam score:** ≥ 80%
2. **Practical items:** All checked off
3. **Code review:** Senior engineer approves
4. **Manager sign-off:** Reports to leadership

**Certificate:**
```
====================================
  BRAIN TRACKER CERTIFICATION
====================================

Name: ________________
Role: Brain Tracker Operator
Date: 2026-06-07
Expires: 2027-06-07 (annual renewal)

Certified to:
✅ Monitor production systems
✅ Respond to incidents (P1/P2/P3)
✅ Triage crashes & errors
✅ Maintain on-call rotation

Trainer: [Name]
Manager: [Name]
====================================
```

---

## Renewal Requirements

Certifications expire after 1 year. To renew:

1. **Attend refresher session** (2h, annual)
   - Latest architecture changes
   - New tools / integrations
   - Case studies from past incidents

2. **Complete new practical** (1 week)
   - Different scenarios than initial cert
   - Higher complexity (edge cases)

3. **Pass mini-exam** (15 questions, 15 min)
   - 80% passing score
   - Focus on changes since last cert

---

## Exam Study Guide

**Recommended prep time:** 20 hours

### Week 1: Study Sessions 1-2
- [ ] Watch session recordings
- [ ] Read ARCHITECTURE.md
- [ ] Read ANALYTICS_SETUP.md
- [ ] Practice Sentry navigation

### Week 2: Study Sessions 3-5
- [ ] Read API_v2_COMPLETE_GUIDE.md
- [ ] Watch feature flag demo
- [ ] Read n8n workflow guide
- [ ] Set up Firebase Remote Config

### Week 3: Labs & Review
- [ ] Complete all 5 labs
- [ ] Review exam study questions
- [ ] Practice with mock incidents
- [ ] Review release checklist

### Day Before Exam
- [ ] Review key definitions
- [ ] Go through scenario questions
- [ ] Get good sleep!

---

## Sample Exam Questions

**Question 1 (Operator):**
You see Sentry alert: "TypeError: undefined is not an object" affecting 0.2% of iOS users. What's your first action?

A) Comment on GitHub issue  
B) Page on-call developer  
C) Click issue in Sentry & read stack trace  
D) Roll back immediately  

**Answer:** C (investigate first, then decide action)

---

**Question 2 (Developer):**
You're rolling out a feature flag. You set it to 10%, but error rate jumps from 0.1% to 2%. What do you do?

A) Increase to 25% (more data)  
B) Decrease to 5% (fewer users)  
C) Set to 0% immediately (rollback)  
D) Wait 1 hour for data to stabilize  

**Answer:** C (safety first, investigate later)

---

**Question 3 (Release Manager):**
You're releasing v1.6.0. Version in eas.json should change from 1.5.0 to:

A) 1.6.0 (patch)  
B) 1.6.0 (minor)  
C) 1.6.0 (major)  
D) Not needed (auto-detected)  

**Answer:** B (no breaking changes = minor bump) [1.5.0 → 1.6.0]

---

## Pass Rate & Targets

**Target pass rates (first attempt):**
- Operator: 85% pass rate
- Developer: 80% pass rate
- Release Manager: 75% pass rate

If pass rate < target, review training content + adjust difficulty.

---

## Questions?

Contact: [Training Lead]  
Slack: #brain-tracker-training  
Docs: https://docs.brain-tracker.io/

# Brain Tracker — Team Training Complete Index

**Master reference for all team training materials**  
**Last Updated:** 2026-06-07  
**Duration:** ~15 hours total (5 sessions + labs + certification)  

---

## Quick Start (Start Here!)

### For New Team Member (First Time)
1. Read: [TEAM_TRAINING_CURRICULUM.md](TEAM_TRAINING_CURRICULUM.md) — Overview of what you'll learn
2. Attend: Sessions 1-5 (1h each, scheduled by manager)
3. Complete: Labs 1-5 (2h total, hands-on practice)
4. Take: Role-specific exam
5. Do: Practical period (1-2 weeks supervised)
6. Sign-off: [TEAM_TRAINING_SIGNOFF.md](TEAM_TRAINING_SIGNOFF.md)

### For Existing Team Member (Refresher)
1. Read: [TEAM_TRAINING_RUNBOOKS.md](TEAM_TRAINING_RUNBOOKS.md) — Your operational playbook
2. Attend: Monthly refresher sessions (1st Friday, 10 AM, 30 min)
3. Recertify: Annual (June 2027)

### For On-Call Engineer (Before Your Shift)
1. Print: Quick Reference Card from [TEAM_TRAINING_RUNBOOKS.md](TEAM_TRAINING_RUNBOOKS.md)
2. Review: Scenarios in [TEAM_TRAINING_EMERGENCY_DRILL.md](TEAM_TRAINING_EMERGENCY_DRILL.md)
3. Check: Tool access in [TEAM_TRAINING_RUNBOOKS.md](TEAM_TRAINING_RUNBOOKS.md) (On-Call Shift Checklist)
4. Go-live: Confident & prepared

---

## Training Materials Map

### 📚 Core Curriculum (1h each)

| Session | Topic | File | Best For |
|---------|-------|------|----------|
| 1 | **System Architecture** | [TEAM_TRAINING_CURRICULUM.md](TEAM_TRAINING_CURRICULUM.md#session-1-system-architecture-1-hour) | Everyone (understand how system works) |
| 2 | **Monitoring & Alerting** | [TEAM_TRAINING_CURRICULUM.md](TEAM_TRAINING_CURRICULUM.md#session-2-monitoring--alerting-1-hour) | Operators, on-call |
| 3 | **Feature Rollout & A/B Testing** | [TEAM_TRAINING_CURRICULUM.md](TEAM_TRAINING_CURRICULUM.md#session-3-feature-rollout--ab-testing-1-hour) | Developers, product |
| 4 | **Mobile App Operations** | [TEAM_TRAINING_CURRICULUM.md](TEAM_TRAINING_CURRICULUM.md#session-4-mobile-app-operations-1-hour) | Release managers, mobile devs |
| 5 | **API & Integrations** | [TEAM_TRAINING_CURRICULUM.md](TEAM_TRAINING_CURRICULUM.md#session-5-api--integrations-1-hour) | Backend devs, integrations |

**Total curriculum time:** 5 hours (attend all sessions)

### 🧪 Hands-On Labs (2h total)

| Lab | Task | File | Duration | Skills Tested |
|-----|------|------|----------|---|
| 1 | Deploy feature flag (0% → 25%) | [TEAM_TRAINING_LABS.md](TEAM_TRAINING_LABS.md#lab-1-deploy-feature-flag-25-min) | 25 min | Firebase config, GA4 monitoring |
| 2 | Create A/B test | [TEAM_TRAINING_LABS.md](TEAM_TRAINING_LABS.md#lab-2-create-ab-test-25-min) | 25 min | Experimentation, statistics |
| 3 | Analyze Sentry errors | [TEAM_TRAINING_LABS.md](TEAM_TRAINING_LABS.md#lab-3-analyze-sentry-errors-25-min) | 25 min | Error triage, GitHub |
| 4 | Build n8n workflow | [TEAM_TRAINING_LABS.md](TEAM_TRAINING_LABS.md#lab-4-build-n8n-workflow-25-min) | 25 min | Workflow automation, integrations |
| 5 | Run load test | [TEAM_TRAINING_LABS.md](TEAM_TRAINING_LABS.md#lab-5-run-load-test-20-min) | 20 min | Performance testing, analysis |

**Total lab time:** ~2 hours (hands-on in pairs)

### 🎓 Certification (2-3 hours)

| Certification | File | Duration | Content |
|---|---|---|---|
| **Operator** | [TEAM_TRAINING_CERTIFICATION.md](TEAM_TRAINING_CERTIFICATION.md#1-brain-tracker-operator-monitoring--response) | 45 min exam + 2 week practical | Sentry, incident response, monitoring |
| **Developer** | [TEAM_TRAINING_CERTIFICATION.md](TEAM_TRAINING_CERTIFICATION.md#2-brain-tracker-developer-feature-shipping) | 45 min exam + 1-2 week practical | Feature flags, A/B testing, deployment |
| **Release Manager** | [TEAM_TRAINING_CERTIFICATION.md](TEAM_TRAINING_CERTIFICATION.md#3-brain-tracker-release-manager-deployment--qa) | 45 min exam + 2 week practical | Versioning, mobile builds, rollbacks |

**Total certification time:** 2-3 hours (exam) + 1-2 weeks (supervised practical)

### 📖 Operational Runbooks (Reference)

| Runbook | File | Severity | Use When |
|---------|------|----------|----------|
| **Incident Response** | [TEAM_TRAINING_RUNBOOKS.md](TEAM_TRAINING_RUNBOOKS.md#runbook-1-incident-response-p1--service-down) | P1 | Service down, all users affected |
| **Error Rate Degradation** | [TEAM_TRAINING_RUNBOOKS.md](TEAM_TRAINING_RUNBOOKS.md#runbook-2-high-error-rate-p2--degradation) | P2 | API error spike, timeout issues |
| **Database Performance** | [TEAM_TRAINING_RUNBOOKS.md](TEAM_TRAINING_RUNBOOKS.md#runbook-3-database-performance-p1p2) | P1/P2 | Slow queries, connection exhaustion |
| **Mobile Crash Spike** | [TEAM_TRAINING_RUNBOOKS.md](TEAM_TRAINING_RUNBOOKS.md#runbook-4-mobile-crash-spike) | P2 | App crashes, Crashlytics spike |
| **Deployment Issues** | [TEAM_TRAINING_RUNBOOKS.md](TEAM_TRAINING_RUNBOOKS.md#runbook-6-deployment-issues) | P2 | Build failed, deploy broken |
| **Quick Ref Card** | [TEAM_TRAINING_RUNBOOKS.md](TEAM_TRAINING_RUNBOOKS.md#quick-reference-card) | Reference | Print & keep at desk |

### 🚨 Emergency Drills (Practice)

| Scenario | File | Difficulty | Time | Learning |
|----------|------|---|------|---------|
| Scenario 1 | [TEAM_TRAINING_EMERGENCY_DRILL.md](TEAM_TRAINING_EMERGENCY_DRILL.md#scenario-1-login-service-down-p1) | Easy | 7 min | Incident declaration, rollback |
| Scenario 2 | [TEAM_TRAINING_EMERGENCY_DRILL.md](TEAM_TRAINING_EMERGENCY_DRILL.md#scenario-2-database-connection-pool-exhausted-p2) | Medium | 8 min | Database diagnostics |
| Scenario 3 | [TEAM_TRAINING_EMERGENCY_DRILL.md](TEAM_TRAINING_EMERGENCY_DRILL.md#scenario-3-mobile-crash-spike-p2) | Medium | 8 min | Mobile crash triage |
| Scenario 4 | [TEAM_TRAINING_EMERGENCY_DRILL.md](TEAM_TRAINING_EMERGENCY_DRILL.md#scenario-4-complex-multi-component-failure-p1p2) | Hard | 10 min | Multi-team coordination |

**Total drill time:** ~30 min (full team, simulated incidents)

### ✅ Sign-Off & Completion

| Document | File | Purpose |
|----------|------|---------|
| Team Readiness | [TEAM_TRAINING_SIGNOFF.md](TEAM_TRAINING_SIGNOFF.md) | Verify all trained, issue certificates |
| Completion Tracker | [TEAM_TRAINING_SIGNOFF.md](TEAM_TRAINING_SIGNOFF.md#training-completion-tracker) | Track who's certified in which role |
| Post-Training Support | [TEAM_TRAINING_SIGNOFF.md](TEAM_TRAINING_SIGNOFF.md#post-training-support) | Ongoing help after training |

---

## Training Timeline (Recommended)

### Week 1: Sessions 1-3
```
Mon 10 AM:  Session 1 — System Architecture (1h)
Tue 10 AM:  Session 2 — Monitoring & Alerting (1h)
Wed 10 AM:  Session 3 — Feature Rollout & A/B Testing (1h)
Wed 2 PM:   Begin reading labs (self-paced)
```

### Week 2: Sessions 4-5 + Labs
```
Mon 10 AM:  Session 4 — Mobile App Operations (1h)
Tue 10 AM:  Session 5 — API & Integrations (1h)
Wed 2 PM:   Labs 1-5 (hands-on, 2h total, buddy pairs)
Thu 10 AM:  Q&A (30 min) + Emergency Drill (30 min)
```

### Week 3+: Exams & Practicals
```
Mon-Tue:    Role-specific exams (30-45 min per person)
Wed-Fri:    1-on-1 coaching for anyone who needs it
Following 2 weeks: Supervised practical period
```

### Week 5: Sign-Off & Go-Live
```
Fri 4 PM:   Graduation ceremony (all attendees)
Mon:        First certified on-call shift (with mentor)
```

---

## By Role: What You Need

### Operations / On-Call (Operator)
**Must read:**
1. Session 2: Monitoring & Alerting
2. Session 5: API & Integrations (basics)
3. Lab 3: Analyze Sentry errors
4. Lab 5: Run load test
5. All 6 runbooks
6. Scenarios 1-2 in emergency drill

**Exam topics:** Sentry navigation, incident declaration, severity assessment, rollback procedures

**On-call kit:**
- Print quick reference card from runbooks
- Bookmark Sentry, GA4, Firebase
- Have PagerDuty on phone
- Know contact list (VP Eng, Tech Lead, CTO)

---

### Backend Developer (Developer)
**Must read:**
1. Session 1: System Architecture
2. Session 3: Feature Rollout & A/B Testing
3. Session 5: API & Integrations
4. Lab 1: Deploy feature flag
5. Lab 2: Create A/B test
6. Lab 4: Build n8n workflow

**Exam topics:** Feature flags, A/B testing, API endpoints, n8n workflows

**Dev kit:**
- Save Firebase config snippets
- Know GA4 event names
- API v2 endpoint reference
- n8n workflow template

---

### Release Manager (Release Manager)
**Must read:**
1. Session 1: System Architecture
2. Session 4: Mobile App Operations
3. Lab 1: Deploy feature flag (rollout mechanics)
4. Lab 5: Run load test (deployment validation)
5. All 6 runbooks (especially Deployment Issues)
6. All scenarios in emergency drill

**Exam topics:** Semantic versioning, EAS builds, TestFlight submission, rollback procedures

**Release kit:**
- Version bumping checklist
- TestFlight submission checklist
- Release notes template
- Rollback procedure

---

### Frontend Developer (Developer)
**Must read:**
1. Session 1: System Architecture
2. Session 3: Feature Rollout & A/B Testing
3. Lab 1: Deploy feature flag
4. Lab 2: Create A/B test
5. Runbook 6: Deployment Issues
6. Scenario 4 (multi-component failure)

**Exam topics:** Feature flags in React, A/B testing, Vercel deployments, error handling

**Dev kit:**
- Firebase Remote Config code snippet
- GA4 event tracking template
- Vercel deploy checklist

---

### QA / Tester (Operator)
**Must read:**
1. Session 2: Monitoring & Alerting
2. Session 3: Feature Rollout & A/B Testing
3. Lab 2: Create A/B test (understanding results)
4. Lab 3: Analyze Sentry errors
5. Lab 5: Run load test
6. Runbook 4: Mobile Crash Spike
7. Scenarios 3-4 in emergency drill

**Exam topics:** Bug triage, GA4 monitoring, Sentry analysis, test prioritization

**QA kit:**
- Bug severity criteria
- Test checklist before rollout
- GA4 event monitor dashboard
- GitHub issue template

---

## FAQ (Frequently Asked Questions)

### Q: Do I have to attend all 5 sessions live?
**A:** Strongly recommended. Sessions are interactive (Q&A, questions encouraged). If you miss one:
- Watch recording (same week)
- 1-on-1 with supervisor to catch up
- Still required to pass exam

### Q: Can I skip labs if I'm experienced?
**A:** No. Labs are how we verify hands-on skills. Even experts often learn the specific tools (Sentry config, n8n, etc).

### Q: When do I go on-call?
**A:** After:
1. ✅ Passing your role-specific exam (80%+)
2. ✅ Completing practical period (1-2 weeks)
3. ✅ Manager sign-off
4. First shift: **shadowing** senior engineer (1 week)
5. Then: **solo** on-call (with escalation available)

### Q: What if I fail the exam?
**A:** 1-2 weeks coaching on weak topics + retake. Most people pass second attempt.

### Q: How do I study for the exam?
**A:** 
- Review: Session notes + labs + practice questions
- Study: 15-20 hours before exam
- Quiz yourself: Sample questions in certification doc

### Q: What happens after training ends?
**A:** Monthly refreshers + annual recertification. Training never really ends — you'll learn on the job too.

### Q: Who do I ask if I get stuck during on-call?
**A:** 
1. Check runbook first (most answers there)
2. Ask Slack: `#brain-tracker-training` or `#incidents`
3. Escalate: Page supervisor/on-call lead if needed
4. Review post-mortem: Learn from incident afterward

---

## Key Takeaways

After training, you should be able to:

**Everyone:**
- ✅ Explain how Brain Tracker's system works (architecture)
- ✅ Navigate Sentry, GA4, Firebase dashboards
- ✅ Know when to rollback vs hotfix
- ✅ Respond to P1/P2/P3 incidents appropriately

**Operators:**
- ✅ Lead incident response (declare, investigate, decide)
- ✅ Triage issues by severity
- ✅ Execute rollbacks safely
- ✅ Post-mortem the incident after

**Developers:**
- ✅ Deploy features safely with feature flags
- ✅ Set up and analyze A/B tests
- ✅ Use integrations (n8n, webhooks)
- ✅ Monitor metrics post-deploy

**Release Managers:**
- ✅ Version bump correctly (semantic versioning)
- ✅ Build and release mobile apps
- ✅ Handle release coordination (iOS/Android sync)
- ✅ Execute rollbacks and hotfixes

---

## Training Documents at a Glance

```
TEAM_TRAINING_INDEX.md               ← You are here
TEAM_TRAINING_CURRICULUM.md          ← 5 sessions, what you'll learn
TEAM_TRAINING_LABS.md                ← 5 hands-on labs, practice skills
TEAM_TRAINING_CERTIFICATION.md       ← Exams, practical requirements, sign-off
TEAM_TRAINING_RUNBOOKS.md            ← Operational playbooks (print me!)
TEAM_TRAINING_EMERGENCY_DRILL.md     ← Simulated incidents (practice together)
TEAM_TRAINING_SIGNOFF.md             ← Final checklist, sign-off tracker
```

---

## Next Steps

1. **Manager:** Schedule sessions 1-5 (1h each, starting Monday)
2. **Team member:** Read this index, then read [TEAM_TRAINING_CURRICULUM.md](TEAM_TRAINING_CURRICULUM.md) overview
3. **Supervisor:** Set 1-on-1 to discuss role-specific training path
4. **All:** Show up ready to learn!

---

## Contact & Support

**Questions during training?**
- Slack: `#brain-tracker-training`
- Training lead: [@name]
- Supervisor: [Your assigned mentor]

**Feedback on training?**
- Google form: [Survey link]
- Slack thread: #brain-tracker-training pinned message

**Keep updated:**
- Monthly refresher: 1st Friday, 10 AM
- Updates: Slack `#brain-tracker-news`

---

**Last updated:** 2026-06-07  
**Next review:** 2026-12-07 (6 months)  
**Version:** 1.0

# Brain Tracker — Team Training Sign-Off

**Purpose:** Verify all team members are trained and ready  
**Date:** 2026-06-07  
**Facilitator:** [Training Lead Name]  
**Duration:** Final Q&A (30 min) + Emergency Drill (30 min)  

---

## Training Completion Tracker

| Team Member | Role | Cert Target | Sessions 1-5 | Labs 1-5 | Exam | Practical | Drill | Status |
|---|---|---|---|---|---|---|---|---|
| Alice | Operations | Operator | ✅ | ✅ | ⏳ | ⏳ | ⏳ | IN PROGRESS |
| Bob | Backend | Developer | ✅ | ✅ | ⏳ | ⏳ | ⏳ | IN PROGRESS |
| Carol | DevOps | Release Manager | ✅ | ✅ | ⏳ | ⏳ | ⏳ | IN PROGRESS |
| David | Frontend | Developer | ✅ | ✅ | ⏳ | ⏳ | ⏳ | IN PROGRESS |
| Eve | QA | Operator | ✅ | ✅ | ⏳ | ⏳ | ⏳ | IN PROGRESS |

**Legend:**
- ✅ Completed
- ⏳ In progress
- ❌ Failed / Needs retake
- — Not applicable

---

## Final Q&A Session (30 min)

### Format: Open Question Round

**Facilitator asks:**
1. "What's the most important thing you learned this week?"
2. "What topic are you least confident about?"
3. "Do you have access to all tools you need?"
4. "Are you ready for on-call duty?"

**Sample answers (what we're looking for):**

**Alice (Operations):**
- "I learned how to triage crashes in Sentry quickly"
- "P1 response: declare → investigate → rollback or fix"
- "Confident about: incident response; Less confident: database diagnostics"
- "I have access to Sentry, GA4, Firebase. Ready to go on-call."

**Bob (Backend):**
- "Feature flags are the key to safe deployment"
- "Always start with 0% → 10% → 25% → 50% → 100%"
- "Confident about: API debugging; Less confident: n8n workflows"
- "Need write access to n8n dashboard before on-call"

### Facilitator Notes

**🟢 GREEN — Ready:**
- Answers show good understanding
- Confident about their role
- Have tool access

**🟡 YELLOW — Needs help:**
- Still unclear on 1-2 topics
- Not ready for on-call yet
- One more session needed

**🔴 RED — Not ready:**
- Fundamentals unclear
- Failing exams / labs
- Cannot go on-call yet

**Action:** If YELLOW/RED → Schedule 1-on-1 coaching before on-call

---

## Readiness Checklist (Per Person)

### Operations Team

**Alice (On-call Operator)**

Core skills:
- [ ] Can navigate Sentry and filter by severity
- [ ] Can identify P1 vs P2 vs P3
- [ ] Knows when to rollback vs hotfix
- [ ] Can create incident Slack channel with correct format
- [ ] Knows how to contact VP Eng / CTO
- [ ] Familiar with on-call schedule (PagerDuty)

Tool access:
- [ ] Sentry account + victor-ia org
- [ ] Google Analytics 4
- [ ] Firebase Console
- [ ] Slack (can create channels, tag people)
- [ ] PagerDuty (on-call schedule)

**Knowledge check:**
- [ ] What does "5% error rate" mean? (5 out of 100 requests fail)
- [ ] First action on P1? (Declare incident, don't investigate alone)
- [ ] How to check if issue is regression? (git log, Sentry release page)

---

### Backend Team

**Bob (Backend Developer)**

Core skills:
- [ ] Can add/modify feature flags in Firebase
- [ ] Can set up A/B test (50/50 split)
- [ ] Can read API logs and stack traces
- [ ] Can implement rollout stages (0% → 10% → 25% → 50% → 100%)
- [ ] Can write code that checks feature flag safely
- [ ] Knows n8n workflow basics

Tool access:
- [ ] Firebase Remote Config (edit)
- [ ] GitHub repo (push to main)
- [ ] Sentry (read issues, link commits)
- [ ] Postman or curl (API testing)
- [ ] n8n dashboard (view workflows)

**Knowledge check:**
- [ ] What's the safest feature flag start? (0% — disabled)
- [ ] How to prevent null pointer on API response? (null coalescing: `goals || []`)
- [ ] How long to run A/B test? (2+ weeks, or until N > 5k per variant)

---

### DevOps Team

**Carol (Release Manager)**

Core skills:
- [ ] Can bump version in eas.json (semantic versioning)
- [ ] Can build iOS + Android via EAS
- [ ] Can submit to TestFlight / Google Play
- [ ] Can execute rollback (git revert + push)
- [ ] Can handle hotfix vs full release decision
- [ ] Knows post-release monitoring metrics

Tool access:
- [ ] GitHub repo (push, create tags)
- [ ] EAS CLI (eas build, eas build:list)
- [ ] Vercel (deploy frontend)
- [ ] Railway (deploy backend)
- [ ] AWS RDS (database status)
- [ ] Firebase Console (build tracking)

**Knowledge check:**
- [ ] What does semantic versioning mean? (major.minor.patch = breaking.feature.bugfix)
- [ ] If new feature, what version bump? (minor: 1.0 → 1.1, not 1.0 → 2.0)
- [ ] What's the App Store review time? (24-48 hours)

---

### Frontend Team

**David (Frontend Developer)**

Core skills:
- [ ] Can implement feature flags in React code
- [ ] Can set up A/B test variant
- [ ] Can read browser console errors
- [ ] Can test locally before deploy
- [ ] Can check if feature flag is live
- [ ] Knows Vercel deploy process

Tool access:
- [ ] GitHub repo (push to main/branch)
- [ ] Vercel (view deployments, logs)
- [ ] Firebase Remote Config (read flags)
- [ ] Browser DevTools (Network, Console)
- [ ] Sentry (see frontend errors)

**Knowledge check:**
- [ ] How to read Firebase flag in React? (`getValue(remoteConfig, 'flag_name').asBoolean()`)
- [ ] What happens if flag fetch times out? (Default value used)
- [ ] How to verify flag is live? (Check GA4 events or Sentry breadcrumbs)

---

### QA Team

**Eve (QA Operator)**

Core skills:
- [ ] Can test feature flags in staging
- [ ] Can triage bugs (P1 → P3)
- [ ] Can create clear GitHub issues
- [ ] Can monitor GA4 for regression
- [ ] Can verify hotfix / rollback works
- [ ] Can check if build passed tests

Tool access:
- [ ] GitHub repo (create issues)
- [ ] Vercel preview deploys (test staging)
- [ ] Firebase Test Lab (mobile testing)
- [ ] Google Analytics 4 (event tracking)
- [ ] Sentry (see errors)

**Knowledge check:**
- [ ] What should you test before 10% rollout? (Crash rate, error rate, primary metric)
- [ ] If you find bug during rollout, what do you do? (Report immediately with GA4 event count affected)
- [ ] How to verify test passed? (CI/CD green check on GitHub)

---

## Training Completion Timeline

### Week of 2026-06-07 (Sessions 1-5)

| Day | Time | Session | Attendees |
|-----|------|---------|-----------|
| Mon 10 AM | 1h | System Architecture | All |
| Tue 10 AM | 1h | Monitoring & Alerting | All |
| Wed 10 AM | 1h | Feature Rollout & A/B Testing | All |
| Thu (skip) | — | (no training) | — |

### Week of 2026-06-14 (Sessions 4-5 + Labs + Drill)

| Day | Time | Activity | Attendees |
|-----|------|----------|-----------|
| Mon 10 AM | 1h | Session 4: Mobile App Operations | All |
| Tue 10 AM | 1h | Session 5: API & Integrations | All |
| Wed 2 PM | 2h | Labs 1-5 (hands-on) | All |
| Thu 10 AM | 1.5h | Q&A + Emergency Drill | All |
| Fri | (flexible) | Exams + Practicals | Per role |

---

## Exam Schedule (Week of 2026-06-21)

**Each person takes role-specific exam (30-45 min):**

| Date | Time | Person | Role | Exam Type |
|------|------|--------|------|-----------|
| Mon 2 PM | 30 min | Alice | Operator | 30 question MC |
| Mon 3 PM | 45 min | Bob | Developer | MC + code review |
| Tue 10 AM | 45 min | Carol | Release Manager | MC + checklist |
| Tue 2 PM | 30 min | David | Developer | MC + code review |
| Wed 10 AM | 30 min | Eve | Operator | 30 question MC |

**Passing score:** 80% (24/30 for MC, or equivalent)

**Retake policy:** If failed, 1 week coaching + retake

---

## Practical Period (Week of 2026-06-28 through 2026-07-12)

### Operator Practical (Alice & Eve)

- [ ] Respond to 3 simulated incidents
- [ ] Triage 5 issues in Sentry
- [ ] Carry 1 full on-call shift
- [ ] Write post-mortem (1 real incident)
- **Supervisor:** VP Eng or Tech Lead
- **Duration:** 2 weeks

### Developer Practical (Bob & David)

- [ ] Deploy feature flag (0% → 100%)
- [ ] Set up A/B test (run 48h+)
- [ ] Pass code review (senior engineer)
- [ ] Update documentation (feature launch wiki)
- **Supervisor:** Tech Lead or Backend Lead
- **Duration:** 1-2 weeks

### Release Manager Practical (Carol)

- [ ] Manage mobile release (iOS + Android)
- [ ] Manage backend release (1 version)
- [ ] Execute 1 rollback
- [ ] Lead post-mortem
- **Supervisor:** VP Eng or DevOps Lead
- **Duration:** 2 weeks

---

## Sign-Off Checklist

### Facilitator Responsibilities

- [ ] Distribute curriculum to all participants (Wed before week 1)
- [ ] Record all 5 session videos for future reference
- [ ] Create practice exam questions
- [ ] Schedule exam dates
- [ ] Assign supervisors for practical periods
- [ ] Schedule 1-on-1 coaching for RED/YELLOW flags

### Team Member Responsibilities

- [ ] Attend all 5 sessions (live or watch recording)
- [ ] Complete all 5 labs with buddy
- [ ] Take role-specific exam
- [ ] Complete practical period
- [ ] Pass emergency drill (≥75 points)
- [ ] Get manager + supervisor sign-off

### Manager Sign-Off (Once per team member)

Manager confirms:
```
✅ [Name] completed all training
✅ [Name] passed exam (score: 84%)
✅ [Name] completed practical items
✅ [Name] is ready for [Role] responsibilities
✅ [Name] can go on-call starting [Date]

Signed: ________________________  Date: __________
```

---

## Post-Training Support

**If stuck on something:**
1. Check runbook: [TEAM_TRAINING_RUNBOOKS.md](TEAM_TRAINING_RUNBOOKS.md)
2. Ask Slack: `#brain-tracker-training`
3. 1-on-1 with supervisor
4. Group refresher session (if many people stuck)

**Monthly refreshers (optional but recommended):**
- 1st Friday of each month, 10 AM
- Topic rotates: recent incidents, new features, lessons learned
- 30 min, Zoom, async-friendly (recording available)

**Annual recertification:**
- Renew every 12 months (June 2027)
- Attend 1 refresher session (2h)
- Take mini-exam (15 questions)
- Pass new practical (edge cases)

---

## Success Metrics

**How will we know training worked?**

**Month 1:**
- [ ] All team members certified in their role
- [ ] Mean time to triage (MTTRIAGE) < 10 min for P1/P2
- [ ] Zero critical failures during incidents
- [ ] All on-call shifts covered (no cancellations)

**Month 2-3:**
- [ ] Incident response time < 15 min
- [ ] Post-mortem within 24h of every incident
- [ ] Team proactively identifies risks
- [ ] Fewer repeated incidents (learning from post-mortems)

**Long-term (Quarter 2-4):**
- [ ] Team leaders can mentor new employees
- [ ] Runbooks updated with lessons learned
- [ ] No critical incidents due to operator error
- [ ] Industry-standard SLO: 99.9% uptime achieved

---

## Graduation Ceremony 🎓

**Date:** Friday 2026-06-14, 4 PM  
**Duration:** 15 min  
**Location:** All-hands Slack / Zoom

**Agenda:**
1. Congratulate all who completed training
2. Recognize best performance (highest exam scores)
3. Review key learnings as a group
4. Take team photo (Slack emojis in #achievements!)
5. Announce on-call schedule starting [Date]

**Message to send:**
```
🎓 BRAIN TRACKER TEAM CERTIFIED 🎓
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Congratulations to Alice, Bob, Carol, David, and Eve!
✅ 5 sessions completed
✅ 5 labs hands-on
✅ Exams passed
✅ Emergency drills passed

You are now certified Brain Tracker Operators & Developers!

On-call schedule starts: [Date]

Thank you to all supervisors and participants.

Next: Monthly refreshers on 1st Friday, 10 AM.

Let's ship amazing software! 🚀
```

---

## Appendix: Contact Info for Troubleshooting

| Issue | Contact | Response Time |
|-------|---------|---|
| Can't access Sentry | @devops-lead | 30 min |
| Firebase questions | @backend-lead | 1 hour |
| Vercel/Railway deploy help | @devops-lead | 30 min |
| Incident response question | @cto or @tech-lead | 15 min |
| Training content question | @[Training Lead] | 1 hour |
| Exam/practical question | @[Training Lead] | 1 hour |

---

## Closing Notes

**You're ready for production.**

The training you completed covers everything you need to operate Brain Tracker safely:
- Monitoring & alerting
- Incident response
- Feature deployments
- A/B testing
- Mobile releases
- Emergency procedures

**What comes next:**
1. You'll start on-call rotation (mentored by senior engineer first week)
2. You'll deploy real features using what you learned
3. You'll handle real incidents and learn from post-mortems
4. You'll mentor the next cohort of team members

**The three rules of production:**
1. **Safety first** — Always consider impact before acting
2. **Ship fast, learn faster** — Deploy with confidence, iterate on feedback
3. **Take care of the team** — On-call is a rotation, protect everyone's rest

Welcome to the Brain Tracker operations family. Let's build something great.

---

**Training Lead:** [Name]  
**Date:** 2026-06-07  
**Next revision:** 2026-12-07 (6 months)

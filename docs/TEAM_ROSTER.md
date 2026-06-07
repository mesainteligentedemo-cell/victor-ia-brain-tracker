# Brain Tracker — Team Roster & On-Call Rotation

Team contacts, expertise areas, and on-call schedule.

## Core Team

### Engineering

| Name | Role | Expertise | Email | Slack | Phone |
|------|------|-----------|-------|-------|-------|
| Victor | Engineering Lead | Full-stack, DevOps | victor@victor-ia.com | @victor | +1-555-0100 |
| Alice | Senior Frontend | React, UX, CSS | alice@victor-ia.com | @alice | +1-555-0101 |
| Bob | Backend/Database | Node.js, Postgres, APIs | bob@victor-ia.com | @bob | +1-555-0102 |
| Charlie | DevOps/Infrastructure | Vercel, Docker, K8s | charlie@victor-ia.com | @charlie | +1-555-0103 |
| David | Mobile | React Native, iOS, Android | david@victor-ia.com | @david | +1-555-0104 |
| Emma | QA/Testing | E2E, performance testing | emma@victor-ia.com | @emma | +1-555-0105 |

### Product & Operations

| Name | Role | Email | Slack | Phone |
|------|------|-------|-------|-------|
| Frank | Product Manager | frank@victor-ia.com | @frank | +1-555-0106 |
| Grace | Operations Lead | grace@victor-ia.com | @grace | +1-555-0107 |
| Henry | Support Lead | henry@victor-ia.com | @henry | +1-555-0108 |

### Leadership

| Name | Role | Email | Slack | Phone |
|------|------|-------|-------|-------|
| Iris | VP Engineering | iris@victor-ia.com | @iris | +1-555-0109 |
| Jack | CTO | jack@victor-ia.com | @jack | +1-555-0110 |

---

## Expertise Matrix

### By Area

**Frontend (React, UX, CSS)**
```
Primary:   Alice
Secondary: Victor
Tertiary:  David (mobile)
```

**Backend (Node.js, APIs)**
```
Primary:   Bob
Secondary: Victor
Tertiary:  Charlie (DevOps)
```

**Database (Postgres, Optimization)**
```
Primary:   Bob
Secondary: Charlie
Tertiary:  Victor
```

**DevOps (Deployment, Infrastructure)**
```
Primary:   Charlie
Secondary: Victor
Tertiary:  Bob (database)
```

**Mobile (React Native, iOS, Android)**
```
Primary:   David
Secondary: Alice (React)
Tertiary:  Victor (architecture)
```

**Quality (Testing, Performance)**
```
Primary:   Emma
Secondary: Alice (frontend)
Tertiary:  Bob (backend)
```

### By Component

| Component | Primary | Secondary | On-Call |
|-----------|---------|-----------|---------|
| Web API | Bob | Victor | Weekly rotation |
| React Frontend | Alice | Victor | Weekly rotation |
| Database | Bob | Charlie | Bob (always) |
| DevOps/Infra | Charlie | Victor | Charlie (always) |
| Mobile App | David | Alice | David (releases only) |
| Auth (Firebase) | Victor | Bob | Victor (always) |
| CDN/Edge | Charlie | Victor | Charlie (always) |
| Analytics | Victor | Alice | Victor (always) |

---

## On-Call Rotation

### Weekly Schedule

```
Week of June 2:   Alice (Primary)   Bob (Secondary)
Week of June 9:   Charlie (Primary) David (Secondary)
Week of June 16:  Emma (Primary)    Victor (Secondary)
Week of June 23:  Bob (Primary)     Alice (Secondary)
```

**On-Call Duties:**
- 24/7 availability (Monday 9 AM → Friday 5 PM is "business hours", 5 PM → 9 AM is "on-call")
- Sleep device by bed (phone or watch)
- Respond to alerts within 5 minutes (critical)
- Declare incidents & lead response
- Document incidents for post-mortem
- Handoff to next on-call Monday 9 AM

### Database Team (Always On-Call)

**Bob:** Primary database responder (always on-call)  
**Charlie:** Secondary (if Bob unavailable)  
**Victor:** Tertiary (if both unavailable)  

Database on-call duties are separate from primary rotation.

### Getting On-Call

**Sign up:**
```bash
# View open slots
npm run oncall:schedule --view

# Claim a week
npm run oncall:schedule --claim --week=2026-06-30

# Update in PagerDuty manually:
https://pagerduty.com/schedules/
```

**Before your week:**
1. Review recent incidents (last month)
2. Test alert notifications on your phone
3. Verify you have access to all systems
4. Review runbooks (RUNBOOK.md, INCIDENT_RESPONSE.md)
5. Meet with outgoing on-call for handoff

---

## Escalation Procedure

### Incident Escalation

```
Alert fires
  ↓
On-call (5 min response)
  ├─ Can resolve? → Fix & document
  └─ Can't resolve (> 15 min debugging)? → Escalate
        ↓
    Engineering Lead (Victor)
      ├─ Can resolve? → Take over, fix
      └─ Still unsure (> 30 min total)? → Escalate
            ↓
        VP Engineering (Iris)
          └─ Critical issue → Coordinate all hands
```

### Who to Contact by Issue Type

**API/Backend issues:** Bob (primary)  
→ Escalate to: Victor (engineering lead)  

**Frontend/UX issues:** Alice (primary)  
→ Escalate to: Victor  

**Infrastructure/DevOps:** Charlie (primary)  
→ Escalate to: Victor  

**Database issues:** Bob (always on-call)  
→ Escalate to: Charlie  

**Mobile app issues:** David (primary)  
→ Escalate to: Alice  

**After hours (nights/weekends):**  
1. Page on-call engineer (PagerDuty)
2. If no response (10 min): Page engineering lead
3. If critical & no response: Page VP Engineering

---

## Communication Channels

### Slack Channels

```
#engineering          - Daily standup, PRs, deploys
#incidents           - Active incidents only
#on-call             - On-call rotation updates
#infrastructure      - Deployments, infrastructure changes
#mobile              - Mobile app development
#database            - Database-specific issues
#alerts              - Automated alerts (high volume)
#analytics           - Analytics & metrics discussions
```

### Email Lists

```
engineering@victor-ia.com       - All engineers
infrastructure@victor-ia.com    - DevOps team
oncall@victor-ia.com            - Current on-call
leadership@victor-ia.com        - Iris, Jack
```

### External Contacts

```
Firebase Support:     support@firebase.google.com
Vercel Support:       support@vercel.com
PagerDuty:           https://victor-ia.pagerduty.com
Sentry:              https://sentry.io/organizations/victor-ia/
```

---

## Meetings & Syncs

### Daily

**9 AM UTC — Engineering Standup** (15 min)
- Slack thread #engineering
- Status updates (5 words max each)
- Blockers & help needed

**4 PM UTC — On-Call Sync** (10 min)
- Slack thread #on-call
- Incidents since yesterday
- Lessons learned

### Weekly

**Monday 10 AM UTC — All Hands Engineering** (45 min)
- Review metrics from last week
- Discuss incidents / post-mortems
- Upcoming releases
- Team announcements
- Zoom: [meeting link]

**Monday 9 AM UTC — On-Call Handoff** (30 min)
- Outgoing on-call reviews week
- Incoming on-call gets briefed
- Q&A about current state
- Zoom: [meeting link]

**Friday 4 PM UTC — Release Planning** (30 min)
- What shipped this week
- What's planned for next week
- Blockers for upcoming releases
- Zoom: [meeting link]

### Monthly

**First Monday of month — Retrospective** (1 hour)
- Review KPIs
- Review incidents
- Process improvements
- Action items for next month
- In-person or Zoom

**Third Wednesday — Platform Planning** (1 hour)
- Capacity planning (team & infrastructure)
- Technical debt review
- Upcoming large projects
- Resource allocation

---

## Training & Development

### New Team Member Onboarding

**Week 1:**
- [ ] Setup dev environment (DEVELOPER_GUIDE.md)
- [ ] Read ARCHITECTURE.md
- [ ] Read API_v2_COMPLETE_GUIDE.md
- [ ] Run local tests: `npm run test`
- [ ] Deploy to staging (with help)

**Week 2:**
- [ ] Deploy to canary (supervised)
- [ ] Fix a small bug (good first issue)
- [ ] Review 2 PRs from others
- [ ] Attend all meetings

**Week 3:**
- [ ] Take on-call rotation (if ready)
- [ ] Fix a medium bug
- [ ] Review 5 PRs
- [ ] Lead a small feature

**Week 4:**
- [ ] Retrospective on learning
- [ ] Ready for regular responsibilities

### Expertise Training

**For those wanting to expand expertise:**

```
Frontend specialist (Alice)      → Attend Remix/Next.js conf
Backend specialist (Bob)         → PostgreSQL advanced course
DevOps specialist (Charlie)      → Kubernetes certification
Mobile specialist (David)        → Advanced React Native workshop
QA specialist (Emma)             → Test automation framework training
```

Budget: $5k per person per year for conferences/training.

---

## Responsibilities & Accountability

### Service Owner Responsibilities

Each person owns specific services:

**Victor (Lead):** Overall system, architecture, Firebase  
**Alice:** Frontend, UX, CSS, design system  
**Bob:** Backend APIs, database, performance  
**Charlie:** Infrastructure, deployments, scaling  
**David:** Mobile app, native integrations  
**Emma:** Quality, testing, performance, security

**Responsible for:**
1. Monitoring service health 24/7
2. Responding to incidents
3. Keeping service documentation up-to-date
4. Planning improvements
5. Mentoring team on their service

### SLA Accountability

If service owner's component fails SLA:
- First time: Team discussion, learning session
- Second time: Written improvement plan
- Third time: Consider role change

---

## Off-Boarding

When someone leaves:

1. **Hand off knowledge (1 week before)**
   - Document your expertise areas
   - Meet with replacement 3+ times
   - Pair on critical systems
   - Write runbooks for your area

2. **Transfer access (last day)**
   - Revoke GitHub access
   - Revoke AWS/Vercel access
   - Update password in shared vault
   - Remove from PagerDuty
   - Remove from Slack

3. **Post-departure**
   - Archive personal Slack channel
   - Archive Google Drive
   - Schedule 30-day review of handoff

---

## Contact in Emergency

**Critical incidents requiring immediate human:**

```
On-call engineer (Slack + SMS via PagerDuty)
  ↓ No response in 10 min?
Victor (text + call)
  ↓ No response in 15 min?
Iris (text + call)
  ↓ No response in 10 min?
Jack (call)
```

**After-hours emergency contact:** [Listed in company emergency contacts]

---

## Resources

- **PagerDuty:** https://victor-ia.pagerduty.com (on-call schedules)
- **Slack Directory:** #engineering → Browse members
- **Org Chart:** Google Drive / Notion (shared with team)
- **Emergency Contacts:** Google Drive (private, locked)

---

**Last updated:** 2026-06-07  
**Version:** 2.0  
**Owner:** Engineering Lead (Victor)

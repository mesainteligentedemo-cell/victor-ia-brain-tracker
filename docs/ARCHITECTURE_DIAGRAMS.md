# Brain Tracker — Architecture Diagrams

Visual representations of system architecture, data flow, and deployment pipeline.

## 1. System Architecture

```
┌─────────────────────────────────────────────────────────────────────┐
│                        BRAIN TRACKER SYSTEM                         │
├─────────────────────────────────────────────────────────────────────┤
│                                                                       │
│  ┌──────────────────┐  ┌──────────────────┐  ┌──────────────────┐  │
│  │   WEB CLIENT     │  │  MOBILE APP      │  │   API CLIENT     │  │
│  │  (React.js)      │  │ (React Native)   │  │  (3rd party)     │  │
│  │                  │  │                  │  │                  │  │
│  │ • Dashboard      │  │ • iOS            │  │ • Postman        │  │
│  │ • Projects       │  │ • Android        │  │ • CLI tools      │  │
│  │ • Chats          │  │ • Offline sync   │  │ • n8n flows      │  │
│  │ • Analytics      │  │                  │  │                  │  │
│  └────────┬─────────┘  └────────┬─────────┘  └────────┬─────────┘  │
│           │                     │                     │             │
│           └─────────────────────┼─────────────────────┘             │
│                                 │                                   │
│                    ┌────────────▼─────────────┐                     │
│                    │      FIREBASE AUTH       │                     │
│                    │  (Google, Email/Password)│                     │
│                    └────────────┬─────────────┘                     │
│                                 │                                   │
│                    ┌────────────▼─────────────┐                     │
│                    │    VERCEL CDN / EDGE     │                     │
│                    │  (Global distribution)   │                     │
│                    └────────────┬─────────────┘                     │
│                                 │                                   │
│        ┌────────────────────────┼────────────────────────┐          │
│        │                        │                        │          │
│   ┌────▼──────────┐      ┌──────▼──────────┐      ┌─────▼──────┐   │
│   │  WEB API v2    │      │  REALTIME (?)  │      │  STATIC    │   │
│   │  (Next.js)     │      │   (WebSocket)  │      │   SITE     │   │
│   │                │      │                │      │            │   │
│   │ • /api/v2/*    │      │ • Chat updates │      │ • Assets   │   │
│   │ • SSR routes   │      │ • Notifications        │ • Images   │   │
│   │ • Auth checks  │      │                │      │ • Fonts    │   │
│   │ • Rate limits  │      └────────┬───────┘      └────────────┘   │
│   └────┬──────────┘               │                                │
│        │                          │                                │
│        └──────────────┬───────────┘                                │
│                       │                                             │
│        ┌──────────────▼────────────────┐                           │
│        │     SUPABASE / POSTGRES DB    │                           │
│        │                               │                           │
│        │ • Users table                 │                           │
│        │ • Projects table              │                           │
│        │ • Chats table                 │                           │
│        │ • Messages table              │                           │
│        │ • Insights table              │                           │
│        │ • Analytics events            │                           │
│        │                               │                           │
│        └───────────────┬───────────────┘                           │
│                        │                                            │
│        ┌───────────────┼───────────────┐                           │
│        │               │               │                           │
│   ┌────▼────────┐  ┌───▼────────┐  ┌──▼──────────┐                │
│   │   SENTRY    │  │   LOGR.    │  │  GA4        │                │
│   │  (Errors)   │  │  (Sessions)│  │ (Analytics) │                │
│   │             │  │            │  │             │                │
│   │ • Errors    │  │ • Replays  │  │ • Events    │                │
│   │ • Crashes   │  │ • Logs     │  │ • Funnels   │                │
│   │ • Alerts    │  │ • Debugging│  │ • Dashboards│                │
│   └─────────────┘  └────────────┘  └─────────────┘                │
│                                                                     │
└─────────────────────────────────────────────────────────────────────┘
```

## 2. Data Flow: User Message → AI Response

```
┌─────────────────────────────────────────────────────────────────────┐
│                      MESSAGE PROCESSING FLOW                        │
├─────────────────────────────────────────────────────────────────────┤
│                                                                       │
│  1. USER SENDS MESSAGE (Frontend)                                    │
│     ┌──────────────────────────────────────────────────────────┐    │
│     │ const message = "What should we focus on?"              │    │
│     │ await api.sendMessage(chatId, message)                 │    │
│     └────────────────────┬─────────────────────────────────────┘    │
│                          │                                           │
│  2. API REQUEST (Vercel Edge)                                        │
│     ┌────────────────────▼──────────────────────────────────────┐   │
│     │ POST /api/v2/chats/:id/message                           │   │
│     │ Headers: X-Firebase-Token: [token]                       │   │
│     │ Body: { role: 'user', content: '...' }                   │   │
│     └────────────────────┬──────────────────────────────────────┘   │
│                          │                                           │
│  3. AUTHENTICATION (Firebase)                                        │
│     ┌────────────────────▼──────────────────────────────────────┐   │
│     │ Verify Firebase token                                    │   │
│     │ Extract user ID                                          │   │
│     │ Check if user owns this chat                             │   │
│     └────────────────────┬──────────────────────────────────────┘   │
│                          │                                           │
│  4. DATABASE WRITE (Postgres)                                        │
│     ┌────────────────────▼──────────────────────────────────────┐   │
│     │ INSERT INTO messages (                                   │   │
│     │   chat_id, user_id, role, content, created_at           │   │
│     │ ) VALUES (...)                                          │   │
│     │                                                         │   │
│     │ Return message object: { id, role, content, ... }       │   │
│     └────────────────────┬──────────────────────────────────────┘   │
│                          │                                           │
│  5. AI PROCESSING (Claude)                                           │
│     ┌────────────────────▼──────────────────────────────────────┐   │
│     │ GET previous messages from DB (context)                  │   │
│     │ Call Claude API with chat history                        │   │
│     │ {                                                        │   │
│     │   model: 'claude-3-5-sonnet',                            │   │
│     │   messages: [                                            │   │
│     │     { role: 'user', content: 'Previous...' },           │   │
│     │     { role: 'assistant', content: 'I suggested...' },   │   │
│     │     { role: 'user', content: 'New message' }            │   │
│     │   ]                                                      │   │
│     │ }                                                        │   │
│     └────────────────────┬──────────────────────────────────────┘   │
│                          │                                           │
│  6. AI RESPONSE                                                      │
│     ┌────────────────────▼──────────────────────────────────────┐   │
│     │ Claude response: "Based on your data..."                 │   │
│     └────────────────────┬──────────────────────────────────────┘   │
│                          │                                           │
│  7. DATABASE WRITE (Assistant Message)                               │
│     ┌────────────────────▼──────────────────────────────────────┐   │
│     │ INSERT INTO messages (                                   │   │
│     │   chat_id, role: 'assistant', content: '...'             │   │
│     │ ) VALUES (...)                                          │   │
│     └────────────────────┬──────────────────────────────────────┘   │
│                          │                                           │
│  8. ANALYTICS EVENT (GA4)                                            │
│     ┌────────────────────▼──────────────────────────────────────┐   │
│     │ Event: 'message_sent'                                    │   │
│     │ Properties:                                              │   │
│     │   - chat_id                                              │   │
│     │   - message_type: 'user'                                 │   │
│     │   - content_length                                       │   │
│     │   - tokens_used (if tracked)                             │   │
│     └────────────────────┬──────────────────────────────────────┘   │
│                          │                                           │
│  9. RESPONSE TO CLIENT                                               │
│     ┌────────────────────▼──────────────────────────────────────┐   │
│     │ {                                                        │   │
│     │   status: 'success',                                     │   │
│     │   data: {                                                │   │
│     │     id: 'msg_789',                                       │   │
│     │     role: 'assistant',                                   │   │
│     │     content: '...',                                      │   │
│     │     created_at: '2026-06-07T12:00:00Z'                   │   │
│     │   }                                                      │   │
│     │ }                                                        │   │
│     └────────────────────┬──────────────────────────────────────┘   │
│                          │                                           │
│  10. FRONTEND UPDATE                                                 │
│      ┌──────────────────▼───────────────────────────────────────┐   │
│      │ Update chat UI with new messages                         │   │
│      │ Show assistant message                                   │   │
│      │ Store in state / cache                                   │   │
│      │ Mark message as delivered                                │   │
│      └──────────────────────────────────────────────────────────┘   │
│                                                                      │
└──────────────────────────────────────────────────────────────────────┘
```

## 3. Deployment Pipeline

```
┌────────────────────────────────────────────────────────────────────┐
│                      DEPLOYMENT PIPELINE                           │
├────────────────────────────────────────────────────────────────────┤
│                                                                     │
│  DEVELOPMENT BRANCH                                                 │
│  ┌────────────────────────────────────────────────────────────┐   │
│  │ Developer pushes code to feature branch                    │   │
│  │ git push origin feature/my-feature                         │   │
│  └────────────────────┬─────────────────────────────────────────┘   │
│                       │                                             │
│  GITHUB ACTIONS: LINT & TEST                                        │
│  ┌────────────────────▼──────────────────────────────────────┐    │
│  │ ✓ Run tests (npm run test)                                │    │
│  │ ✓ Run linter (npm run lint)                               │    │
│  │ ✓ TypeScript check (npm run type-check)                   │    │
│  │ ✓ Bundle analysis (npm run analyze)                       │    │
│  │                                                            │    │
│  │ If any fail → PR blocked                                  │    │
│  └────────────────────┬─────────────────────────────────────┘    │
│                       │                                             │
│  CODE REVIEW & MERGE                                                │
│  ┌────────────────────▼──────────────────────────────────────┐    │
│  │ Peer review (github.com/victor-ia/brain-tracker/pulls)   │    │
│  │ At least 1 approval required                              │    │
│  │ All CI checks must pass                                   │    │
│  │ Git merge to main branch                                  │    │
│  └────────────────────┬─────────────────────────────────────┘    │
│                       │                                             │
│  AUTO DEPLOY TO STAGING                                             │
│  ┌────────────────────▼──────────────────────────────────────┐    │
│  │ Trigger: Push to main branch                              │    │
│  │ Workflow: .github/workflows/deploy-staging.yml            │    │
│  │                                                            │    │
│  │ Steps:                                                     │    │
│  │ 1. npm run build                                          │    │
│  │ 2. npm run test                                           │    │
│  │ 3. Deploy to staging.victor-ia-brain-tracker.vercel.app   │    │
│  │ 4. Run smoke tests                                        │    │
│  │ 5. Health checks pass                                     │    │
│  │ 6. Notify Slack #engineering                              │    │
│  │                                                            │    │
│  │ Staging URL: staging.victor-ia-brain-tracker.vercel.app   │    │
│  └────────────────────┬─────────────────────────────────────┘    │
│                       │                                             │
│  MANUAL PROMOTE TO CANARY (1% traffic)                              │
│  ┌────────────────────▼──────────────────────────────────────┐    │
│  │ Release manager approves (via GitHub UI)                  │    │
│  │                                                            │    │
│  │ Tag release: git tag release/v2.0.0                       │    │
│  │ Push tag: git push origin release/v2.0.0                  │    │
│  │                                                            │    │
│  │ GitHub Actions:                                           │    │
│  │ 1. Build with version 2.0.0                               │    │
│  │ 2. Deploy to Vercel (1% rollout)                          │    │
│  │ 3. Monitor for 1 hour                                     │    │
│  │ 4. Check error rate, response time                        │    │
│  │                                                            │    │
│  │ Monitoring:                                               │    │
│  │ - Sentry error rate                                       │    │
│  │ - Response time (p95, p99)                                │    │
│  │ - Database performance                                    │    │
│  └────────────────────┬─────────────────────────────────────┘    │
│                       │                                             │
│  CANARY DECISION                                                    │
│  ┌────────────────────▼──────────────────────────────────────┐    │
│  │ Metrics OK? (< 0.5% error rate, response time normal)     │    │
│  │                                                            │    │
│  │ YES → Proceed to 5%                                       │    │
│  │ NO  → Investigate / Rollback                              │    │
│  └────────────────────┬─────────────────────────────────────┘    │
│                       │                                             │
│  PROGRESSIVE ROLLOUT                                                │
│  ┌────────────────────▼──────────────────────────────────────┐    │
│  │ Phase 1: 5% of traffic (30 min)                            │    │
│  │ Phase 2: 25% of traffic (30 min)                           │    │
│  │ Phase 3: 50% of traffic (45 min)                           │    │
│  │ Phase 4: 100% of traffic (COMPLETE)                        │    │
│  │                                                            │    │
│  │ Each phase:                                               │    │
│  │ - Check metrics every 5 minutes                            │    │
│  │ - Alert if error rate > 1%                                │    │
│  │ - Auto-rollback if critical                               │    │
│  └────────────────────┬─────────────────────────────────────┘    │
│                       │                                             │
│  PRODUCTION (100%)                                                  │
│  ┌────────────────────▼──────────────────────────────────────┐    │
│  │ Live to all users                                         │    │
│  │ https://victor-ia-brain-tracker.vercel.app                │    │
│  │                                                            │    │
│  │ Monitor for 2 hours:                                      │    │
│  │ ✓ Error rate < 0.1%                                       │    │
│  │ ✓ Response time < 200ms p95                               │    │
│  │ ✓ Database healthy                                        │    │
│  │ ✓ No user complaints                                      │    │
│  │ ✓ Analytics showing expected activity                     │    │
│  │                                                            │    │
│  │ Post-deployment:                                          │    │
│  │ ✓ Update status page                                      │    │
│  │ ✓ Send release email                                      │    │
│  │ ✓ Announce on social media                                │    │
│  │ ✓ Update documentation                                    │    │
│  └────────────────────┬─────────────────────────────────────┘    │
│                       │                                             │
│  MONITORING (Ongoing)                                               │
│  ┌────────────────────▼──────────────────────────────────────┐    │
│  │ Sentry: Real-time error monitoring                        │    │
│  │ LogRocket: Session replay & performance                   │    │
│  │ GA4: User analytics                                       │    │
│  │ Vercel: Deployment & performance metrics                  │    │
│  │                                                            │    │
│  │ If issues:                                                │    │
│  │ → Declare incident                                        │    │
│  │ → Investigate                                             │    │
│  │ → Create hotfix                                           │    │
│  │ → Repeat deployment process                               │    │
│  └────────────────────────────────────────────────────────────┘    │
│                                                                     │
└────────────────────────────────────────────────────────────────────┘
```

## 4. Database Schema (Simplified)

```
┌────────────────────────────────────────────────────────────────┐
│                    DATABASE TABLES                             │
├────────────────────────────────────────────────────────────────┤
│                                                                 │
│  ┌─────────────────────┐                                       │
│  │       USERS         │                                       │
│  ├─────────────────────┤                                       │
│  │ id (PK)             │                                       │
│  │ email               │                                       │
│  │ name                │                                       │
│  │ avatar_url          │                                       │
│  │ created_at          │                                       │
│  │ updated_at          │                                       │
│  └────────┬────────────┘                                       │
│           │                                                    │
│           │ (1:N)                                              │
│           │                                                    │
│  ┌────────▼────────────┐                                       │
│  │     PROJECTS        │                                       │
│  ├─────────────────────┤                                       │
│  │ id (PK)             │                                       │
│  │ user_id (FK)        │                                       │
│  │ name                │                                       │
│  │ description         │                                       │
│  │ icon                │                                       │
│  │ created_at          │                                       │
│  └────────┬────────────┘                                       │
│           │                                                    │
│           │ (1:N)                                              │
│           │                                                    │
│  ┌────────▼────────────┐                                       │
│  │       CHATS         │                                       │
│  ├─────────────────────┤                                       │
│  │ id (PK)             │                                       │
│  │ project_id (FK)     │                                       │
│  │ title               │                                       │
│  │ archived            │                                       │
│  │ created_at          │                                       │
│  └────────┬────────────┘                                       │
│           │                                                    │
│           │ (1:N)                                              │
│           │                                                    │
│  ┌────────▼────────────┐                                       │
│  │     MESSAGES        │                                       │
│  ├─────────────────────┤                                       │
│  │ id (PK)             │                                       │
│  │ chat_id (FK)        │                                       │
│  │ role                │                                       │
│  │ content             │                                       │
│  │ created_at          │                                       │
│  │ helpful (boolean)   │                                       │
│  └─────────────────────┘                                       │
│                                                                 │
│  ┌─────────────────────┐                                       │
│  │     INSIGHTS        │                                       │
│  ├─────────────────────┤                                       │
│  │ id (PK)             │                                       │
│  │ chat_id (FK)        │                                       │
│  │ type                │                                       │
│  │ content             │                                       │
│  │ source_message_id   │                                       │
│  │ created_at          │                                       │
│  └─────────────────────┘                                       │
│                                                                 │
│  ┌─────────────────────┐                                       │
│  │ ANALYTICS_EVENTS    │                                       │
│  ├─────────────────────┤                                       │
│  │ id (PK)             │                                       │
│  │ user_id (FK)        │                                       │
│  │ event_type          │                                       │
│  │ properties (JSON)   │                                       │
│  │ timestamp           │                                       │
│  └─────────────────────┘                                       │
│                                                                 │
└────────────────────────────────────────────────────────────────┘

KEY RELATIONSHIPS:
- Users (1) → (N) Projects
- Users (1) → (N) Analytics Events
- Projects (1) → (N) Chats
- Chats (1) → (N) Messages
- Chats (1) → (N) Insights
- Messages (can be marked as helpful / saved as insights)
```

## 5. Monitoring Stack

```
┌────────────────────────────────────────────────────────┐
│             MONITORING & OBSERVABILITY                │
├────────────────────────────────────────────────────────┤
│                                                        │
│  APPLICATION ERRORS                                   │
│  ┌─────────────────────────────────────────────────┐  │
│  │  Sentry (sentry.io)                             │  │
│  │  • Captures all errors / exceptions             │  │
│  │  • Groups by type + stack trace                 │  │
│  │  • Alerts for new / recurring errors            │  │
│  │  • Integration: Slack (#alerts)                 │  │
│  └─────────────────────────────────────────────────┘  │
│                                                        │
│  USER SESSIONS & REPLAY                               │
│  ┌─────────────────────────────────────────────────┐  │
│  │  LogRocket (logrocket.com)                      │  │
│  │  • Records user sessions (video-like)           │  │
│  │  • Shows what user did when error occurred      │  │
│  │  • Performance metrics (LCP, FID, CLS)          │  │
│  │  • Console logs + network requests              │  │
│  └─────────────────────────────────────────────────┘  │
│                                                        │
│  USER ANALYTICS                                        │
│  ┌─────────────────────────────────────────────────┐  │
│  │  Google Analytics 4 (analytics.google.com)      │  │
│  │  • User behavior (signup, chat creation, etc)   │  │
│  │  • Funnels (how many users drop off)            │  │
│  │  • Cohort analysis                              │  │
│  │  • Custom events tracked                        │  │
│  │  • Dashboard updated daily                      │  │
│  └─────────────────────────────────────────────────┘  │
│                                                        │
│  APPLICATION PERFORMANCE                              │
│  ┌─────────────────────────────────────────────────┐  │
│  │  Vercel Analytics (vercel.com)                  │  │
│  │  • Web Vitals: LCP, FID, CLS, TTFB             │  │
│  │  • Function execution time                      │  │
│  │  • Edge location performance                    │  │
│  │  • Deployment history                           │  │
│  └─────────────────────────────────────────────────┘  │
│                                                        │
│  INFRASTRUCTURE                                        │
│  ┌─────────────────────────────────────────────────┐  │
│  │  Custom Monitoring                              │  │
│  │  • API response times (p50, p95, p99)           │  │
│  │  • Error rate (%)                               │  │
│  │  • Throughput (requests/sec)                    │  │
│  │  • Database connection pool                     │  │
│  │  • CPU / Memory / Disk usage                    │  │
│  │  • Uptime SLA tracking                          │  │
│  └─────────────────────────────────────────────────┘  │
│                                                        │
│  ALERT ROUTING                                         │
│  ┌─────────────────────────────────────────────────┐  │
│  │  Slack                                          │  │
│  │  • #engineering: Deployments, releases          │  │
│  │  • #alerts: Automated alerts (high volume)      │  │
│  │  • #incidents: Active incidents                 │  │
│  │                                                 │  │
│  │  PagerDuty                                      │  │
│  │  • On-call schedules                            │  │
│  │  • P1/P2 incident escalation                    │  │
│  │  • SMS/phone notifications                      │  │
│  │                                                 │  │
│  │  Email                                          │  │
│  │  • Daily summary (metrics)                      │  │
│  │  • Weekly post-mortem digest                    │  │
│  └─────────────────────────────────────────────────┘  │
│                                                        │
└────────────────────────────────────────────────────────┘
```

---

**Last updated:** 2026-06-07
**Version:** 2.0

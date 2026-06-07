# Brain Tracker — Performance Targets & SLO/SLI

Service Level Objectives and Key Performance Indicators for Brain Tracker.

## SLOs (Service Level Objectives)

### Overall System Uptime

```
Target: 99.9% uptime (monthly)
Error budget: ~43 minutes downtime/month

Per quarter:
Allowed: 129 minutes downtime
Rolling year: 516 minutes (8.6 hours)
```

### Availability by Component

| Component | Target | Status Page | Escalation |
|-----------|--------|-------------|------------|
| Web API | 99.95% | critical.victor-ia.com | Page on-call |
| Database | 99.95% | critical.victor-ia.com | Page lead |
| Auth (Firebase) | 99.9% | Firebase status | Monitor |
| CDN | 99.99% | cdn.victor-ia.com | Monitor |
| Email delivery | 99.0% | N/A | Monitor |

---

## SLIs (Service Level Indicators)

### Web API Performance

**Latency (Response Time)**
```
Target: 200ms (p95), 500ms (p99)
Measured: API request → response time
Calculated: Every 5 minutes, rolling 10-minute window

Alert if:
- p95 > 500ms for 5+ minutes
- p99 > 1000ms for 5+ minutes

Dashboard: Vercel Analytics > Web Vitals > TTFB
```

**Error Rate**
```
Target: < 0.1%
Definition: 500/502/503 errors / total requests
Measured: Every minute

Alert if:
- Error rate > 1% for 5+ minutes
- Error rate > 5% for 1+ minute (immediate page)

Dashboard: Sentry > Issues > Weekly Graph
```

**Throughput (Requests/sec)**
```
Target: 1,000 RPS (requests per second)
Max tested: 5,000 RPS
Headroom: 5x

Alert if:
- RPS > 4,000 (approaching capacity)
- Auto-scaling triggered

Dashboard: Vercel Analytics > Functions > Requests/sec
```

### Frontend Performance (Core Web Vitals)

**Largest Contentful Paint (LCP)**
```
Target: < 2.5s (good)
Warning: 2.5-4s (needs improvement)
Poor: > 4s (needs fix)

Measured: Every page view
Dashboard: Vercel Analytics > Web Vitals
Alert if: > 4s for > 5% of users
```

**First Input Delay (FID) / Interaction to Next Paint (INP)**
```
Target: < 100ms (good)
Warning: 100-500ms (needs improvement)
Poor: > 500ms (needs fix)

Measured: Real user interactions
Dashboard: Vercel Analytics > Web Vitals
Alert if: > 500ms for > 5% of users
```

**Cumulative Layout Shift (CLS)**
```
Target: < 0.1 (good)
Warning: 0.1-0.25 (needs improvement)
Poor: > 0.25 (needs fix)

Measured: Visual stability during page load
Dashboard: Vercel Analytics > Web Vitals
Alert if: > 0.25 for > 5% of users
```

**Time to First Byte (TTFB)**
```
Target: < 600ms
Measured: Time to receive first byte from server
Dashboard: Vercel Analytics > Web Vitals > TTFB
Alert if: > 1000ms
```

### Database Performance

**Query Latency**
```
Target: < 50ms (p95)
Measured: SELECT query time
Dashboard: Database logs

Top slow queries tracked:
├─ SELECT * FROM chats - target: 20ms
├─ SELECT * FROM messages - target: 10ms
├─ SELECT * FROM projects - target: 15ms
└─ SELECT * FROM insights - target: 30ms

Alert if: Any query > 500ms
```

**Connection Pool Health**
```
Target: < 50% utilization
Measured: Active connections / max connections
Dashboard: Database metrics

Parameters:
├─ Max connections: 100
├─ Alert at: 80 connections
├─ Critical at: 95 connections

Alert if: > 80 connections for > 2 minutes
```

**Replication Lag**
```
Target: < 100ms
Measured: Time behind primary database
Alert if: > 1000ms
```

---

## Uptime SLA by Severity

```
Severity | Response Time | Fix Time | SLA
---------|---------------|----------|------
P1       | 5 min         | 1 hour   | 99.9%
P2       | 15 min        | 4 hours  | 99.5%
P3       | 1 hour        | 1 day    | 99.0%
P4       | 8 hours       | 1 week   | N/A
```

---

## Real-time Monitoring Targets

### Acceptable Performance Ranges

```json
{
  "api_response_time": {
    "p50": "< 100ms",
    "p95": "< 200ms",
    "p99": "< 500ms"
  },
  "error_rate": {
    "target": "< 0.1%",
    "warning": "> 0.5%",
    "critical": "> 1%"
  },
  "throughput": {
    "target": "1000 req/s",
    "warning": "> 4000 req/s",
    "critical": "> 4500 req/s"
  },
  "database": {
    "query_latency_p95": "< 50ms",
    "connections_active": "< 50%",
    "replication_lag": "< 100ms"
  },
  "frontend": {
    "LCP": "< 2.5s",
    "FID": "< 100ms",
    "CLS": "< 0.1",
    "TTFB": "< 600ms"
  }
}
```

---

## Key Performance Metrics (KPIs)

### User Experience

```
Metric: Session Duration
Target: > 5 minutes average
Current: 4.2 minutes
Trend: ↑ (improving)
Action: Continue monitoring

Metric: Feature Completion Rate
Target: 80%+ users create chat
Current: 78%
Trend: → (stable)
Action: Improve onboarding

Metric: 30-Day Retention
Target: 40%+
Current: 35%
Trend: ↓ (declining)
Action: Add new features to increase stickiness
```

### System Health

```
Metric: Error Rate
Target: < 0.1%
Current: 0.08%
Trend: ↓ (improving)
Status: ✓ Healthy

Metric: Response Time (p95)
Target: < 200ms
Current: 145ms
Trend: → (stable)
Status: ✓ Healthy

Metric: Uptime
Target: 99.9%
Current: 99.94%
Trend: ↑ (improving)
Status: ✓ Exceeding SLO
```

### Capacity

```
Metric: Database Size
Target: < 50GB
Current: 12GB
Trend: ↑ (growing 0.5GB/month)
Action: Projected to hit 50GB in 76 months ✓

Metric: Daily API Calls
Target: < 50M
Current: 8M
Trend: ↑ (growing 15%/month)
Action: Will hit 50M in ~12 months, plan ahead

Metric: Active Users
Target: 100k+
Current: 42k
Trend: ↑ (growing 20%/month)
Action: Growth on track
```

---

## Alert Rules

### Automated Alert Thresholds

| Metric | Threshold | Duration | Action |
|--------|-----------|----------|--------|
| Error rate > 1% | 1 error / min | 5 min | Slack + email |
| Response time > 1s | p95 latency | 10 min | Slack |
| CPU > 90% | System CPU | 5 min | Auto-scale + Slack |
| Memory > 85% | Heap memory | 5 min | Auto-scale + Slack |
| DB connections > 80 | Active conns | Immediate | Slack + alert |
| Disk usage > 80% | Storage % | 1 hour | Slack + alert |
| Replication lag > 500ms | DB lag | 5 min | Slack |
| Uptime < 99.5% (daily) | Availability | Daily | Weekly review |

### Alert Channels

```
Critical (P1): Slack + SMS + PagerDuty + Email
Major (P2):    Slack + Email
Minor (P3):    Slack only
Trivial (P4):  Slack (silent)
```

---

## Targets by Feature

### Chats

```
Create chat: < 200ms
Send message: < 500ms (includes AI processing)
List chats: < 100ms
Export chat: < 1000ms (includes PDF generation)
```

### Projects

```
List projects: < 100ms
Create project: < 200ms
Update project: < 200ms
Delete project: < 1000ms (cleans up chats)
```

### Analytics

```
Load analytics dashboard: < 2s
Generate report: < 5s
Export data: < 10s
Real-time metrics update: 5s refresh
```

### Auth

```
Google sign-in: < 2s
Email sign-up: < 2s
Token refresh: < 200ms
Session validation: < 100ms
```

---

## Budget Tracking

### Error Budget (Monthly)

```
Total uptime goal: 99.9%
Monthly seconds: 2,592,000
Allowed downtime: 2,592 seconds (43.2 minutes)

Usage:
├─ June 1-7: Used 5 min (incident on June 7)
├─ Remaining: 38.2 minutes
└─ Status: On track ✓

If error budget exhausted:
→ Stop all deployments
→ Focus on stability only
→ No new features
→ Post-mortem all incidents
```

### Performance Budget (Bundle Size)

```
Target: < 500KB gzipped
Current: 380KB
Budget remaining: 120KB

Breakdown:
├─ React: 120KB
├─ Next.js: 80KB
├─ UI Components: 60KB
├─ App code: 40KB
├─ Dependencies: 80KB
└─ Total: 380KB

If approaching limit:
→ Code-split larger features
→ Tree-shake unused code
→ Compress assets
→ Remove unused dependencies
```

---

## Quarterly Reviews

### Q2 2026 (Actual vs Target)

| Metric | Target | Actual | Status | Notes |
|--------|--------|--------|--------|-------|
| Uptime | 99.9% | 99.94% | ✓ | Exceeding |
| Error rate | < 0.1% | 0.08% | ✓ | Healthy |
| Response time | < 200ms | 145ms p95 | ✓ | Good |
| LCP | < 2.5s | 2.1s | ✓ | Good |
| FID | < 100ms | 65ms | ✓ | Excellent |
| CLS | < 0.1 | 0.05 | ✓ | Good |
| Daily active users | 30k+ | 42k | ✓ | Exceeding |
| Retention (30d) | 40% | 35% | ✗ | Below target |
| Session duration | 5min | 4.2min | ✗ | Below target |

### Action Items from Q2

- [ ] Investigate why retention is declining (43 days remaining)
- [ ] Add new features to increase session length
- [ ] Consider A/B testing onboarding flow
- [ ] Continue performance optimization (good trend)

---

## Annual Targets (2026)

```
Uptime:        99.95% (43 hours downtime/year)
Error rate:    < 0.05%
Response time: < 150ms p95
Active users:  500k+
New features:  24 (2 per month)
Bug fixes:     100+ (weekly)

Revenue impact:
- Every 1% uptime loss → ~$10k revenue loss
- Every 100ms slower → 1% drop in engagement
- Every new feature → 3-5% increase in retention
```

---

## Escalation Path for Breaches

```
If metric exceeds threshold for duration:

< 1 min:    Log event, no action needed
1-5 min:    Slack notification sent
5-30 min:   Page on-call engineer
30-60 min:  Page engineering lead + manager
> 1 hour:   Page VP Engineering + CTO

If SLO breached (4+ hours downtime in month):
→ Post-mortem required
→ Action items assigned
→ Focus on stability next sprint
```

---

## Monitoring Dashboard

Access at: https://dashboard.victor-ia.com/brain-tracker

**Real-time display:**
- Uptime graph (last 24h)
- Error rate (current)
- Response time (p95, p99)
- Throughput (RPS)
- Active users (live)
- Top errors (last hour)
- Database health
- Feature usage

**Updated every 30 seconds**

---

**Last updated:** 2026-06-07  
**Owner:** Platform Engineering  
**Review interval:** Quarterly

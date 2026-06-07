# Brain Tracker API v2 — Architecture

## System Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                         CLIENT LAYER                             │
├─────────────────────────────────────────────────────────────────┤
│                                                                   │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐           │
│  │   Browser    │  │   Desktop    │  │    Mobile    │           │
│  │   (React)    │  │   (Electron) │  │   (RN/Web)   │           │
│  └──────┬───────┘  └──────┬───────┘  └──────┬───────┘           │
│         │                 │                 │                    │
│         └─────────────────┼─────────────────┘                    │
│                           │                                      │
│         ┌─────────────────▼─────────────────┐                    │
│         │   Firebase Authentication        │                    │
│         │  (Google, Email, etc.)           │                    │
│         │   ↓ getIdToken(user) ↓           │                    │
│         │   X-Firebase-Token Header        │                    │
│         └─────────────────┬─────────────────┘                    │
│                           │                                      │
└───────────────────────────┼──────────────────────────────────────┘
                            │
                    HTTPS (TLS 1.3)
                            │
┌───────────────────────────▼──────────────────────────────────────┐
│                    VERCEL EDGE NETWORK                            │
├───────────────────────────────────────────────────────────────────┤
│                                                                    │
│  ┌─────────────────────────────────────────────────────────────┐ │
│  │  Route: /api/v2/[...route]                                  │ │
│  │  Function: [...route].js → index.js                         │ │
│  └─────────────────────────────────────────────────────────────┘ │
│                             │                                     │
└─────────────────────────────┼─────────────────────────────────────┘
                              │
┌─────────────────────────────▼─────────────────────────────────────┐
│                   API REQUEST PIPELINE                             │
├───────────────────────────────────────────────────────────────────┤
│                                                                    │
│  1. ┌─────────────────────────────────────────────────────────┐  │
│     │ CORS & Security Headers                                │  │
│     │  • Access-Control-Allow-Origin                         │  │
│     │  • Allow-Methods: GET, POST, PUT, DELETE               │  │
│     │  • Content-Type: application/json                      │  │
│     └─────────────────────────────────────────────────────────┘  │
│                             │                                     │
│  2. ┌─────────────────────────────────────────────────────────┐  │
│     │ Authentication (middleware/auth.js)                    │  │
│     │  • Extract: X-Firebase-Token header                    │  │
│     │  • Validate: Firebase JWT signature (RSA-SHA256)       │  │
│     │  • Check: Token expiration, issuer, audience           │  │
│     │  • Cache: Google public certs (1 hour TTL)             │  │
│     └─────────────────────────────────────────────────────────┘  │
│                             │                                     │
│  3. ┌─────────────────────────────────────────────────────────┐  │
│     │ Rate Limiting (middleware/auth.js)                     │  │
│     │  • Counter: 100 requests per minute per uid            │  │
│     │  • Headers: X-RateLimit-*, X-RateLimit-Reset          │  │
│     │  • Response: 429 if limit exceeded                     │  │
│     └─────────────────────────────────────────────────────────┘  │
│                             │                                     │
│  4. ┌─────────────────────────────────────────────────────────┐  │
│     │ Path Routing (index.js)                                │  │
│     │  • Parse: /api/v2/[resource]/[id]/[action]            │  │
│     │  • Route to correct controller:                        │  │
│     │    - projects.js                                       │  │
│     │    - chats.js                                          │  │
│     │    - analytics                                         │  │
│     │    - users                                             │  │
│     └─────────────────────────────────────────────────────────┘  │
│                             │                                     │
│  5. ┌─────────────────────────────────────────────────────────┐  │
│     │ Controller Logic (routes/*.js)                         │  │
│     │  • Validate request body/params                        │  │
│     │  • Check permissions (owner_id == uid)                 │  │
│     │  • Execute business logic                              │  │
│     │  • Update data store                                   │  │
│     │  • Prepare response                                    │  │
│     └─────────────────────────────────────────────────────────┘  │
│                             │                                     │
│  6. ┌─────────────────────────────────────────────────────────┐  │
│     │ Response Formatting (middleware/auth.js)               │  │
│     │  • normalizeResponse() for success                     │  │
│     │  • errorResponse() for errors                          │  │
│     │  • Add: status, data, meta (version, timestamp)        │  │
│     └─────────────────────────────────────────────────────────┘  │
│                             │                                     │
└─────────────────────────────┼─────────────────────────────────────┘
                              │
                    JSON Response (HTTPS)
                              │
┌─────────────────────────────▼─────────────────────────────────────┐
│                   CLIENT RECEIVES RESPONSE                        │
└───────────────────────────────────────────────────────────────────┘
```

---

## File Organization

```
api/v2/
│
├── [...route].js
│   └── Vercel catch-all handler
│       Matches: /api/v2/*
│       → Exports main handler from index.js
│
├── index.js  (290 lines)
│   ├── config: maxDuration = 60s
│   ├── handler(req, res)
│   │   ├── CORS headers
│   │   ├── OPTIONS handling
│   │   ├── Health check
│   │   ├── Parse pathname
│   │   ├── Route to controllers:
│   │   │   ├── /projects → projects.js
│   │   │   ├── /chats → chats.js
│   │   │   ├── /analytics → inline (future: split out)
│   │   │   └── /users → inline (future: split out)
│   │   └── Error handling
│   │
│   └── Inline Controllers:
│       ├── Analytics endpoints
│       └── Users endpoints
│
├── middleware/auth.js  (180 lines)
│   ├── validateFirebaseToken()
│   │   ├── Parse JWT
│   │   ├── Decode header & payload
│   │   ├── Validate claims (iss, aud, exp)
│   │   ├── Fetch Google certs (with cache)
│   │   ├── Verify RSA-SHA256 signature
│   │   └── Return { valid, uid, email, claims }
│   │
│   ├── normalizeResponse()
│   │   └── { status, data, meta }
│   │
│   ├── errorResponse()
│   │   └── { status: "error", error: {code, message, details}, meta }
│   │
│   └── rateLimit()
│       ├── Track requests per uid per minute
│       ├── Set X-RateLimit-* headers
│       └── Return 429 if exceeded
│
└── routes/
    │
    ├── projects.js  (215 lines)
    │   ├── listProjects(req, res)
    │   │   ├── Validate token
    │   │   ├── Parse query params (page, limit, sort, order)
    │   │   ├── Filter by owner_id
    │   │   ├── Sort & paginate
    │   │   └── Return { items, pagination }
    │   │
    │   ├── createProject(req, res)
    │   │   ├── Validate token
    │   │   ├── Validate body (name required, max 100 chars)
    │   │   ├── Create { id, owner_id, created_at, stats }
    │   │   └── Return created project (201)
    │   │
    │   ├── getProject(req, res)
    │   │   ├── Validate token
    │   │   ├── Check ownership
    │   │   └── Return project
    │   │
    │   ├── updateProject(req, res)
    │   │   ├── Validate token
    │   │   ├── Check ownership
    │   │   ├── Partial update (only provided fields)
    │   │   ├── Update timestamp
    │   │   └── Return updated project
    │   │
    │   └── deleteProject(req, res)
    │       ├── Validate token
    │       ├── Check ownership
    │       ├── Delete from store
    │       └── Return { id, deleted: true }
    │
    └── chats.js  (270 lines)
        ├── listChats(req, res)
        │   ├── Validate token
        │   ├── Parse query (page, limit, project_id, sort, order)
        │   ├── Filter by owner_id & optional project_id
        │   ├── Sort & paginate
        │   └── Return { items, pagination }
        │
        ├── createChat(req, res)
        │   ├── Validate token
        │   ├── Validate body (project_id required)
        │   ├── Create chat { id, owner_id, project_id }
        │   ├── Initialize message store
        │   ├── If initial_message, add first message
        │   └── Return created chat (201)
        │
        ├── getChat(req, res)
        │   ├── Validate token
        │   ├── Check ownership
        │   ├── If include_messages=true, add messages array
        │   └── Return chat
        │
        ├── updateChat(req, res)
        │   ├── Validate token
        │   ├── Check ownership
        │   ├── Update title
        │   └── Return updated chat
        │
        ├── deleteChat(req, res)
        │   ├── Validate token
        │   ├── Check ownership
        │   ├── Delete chat & messages
        │   └── Return { id, deleted: true }
        │
        └── sendMessage(req, res)
            ├── Validate token
            ├── Check ownership
            ├── Validate role (user|assistant)
            ├── Validate content (not empty)
            ├── Create message { id, role, content, tokens }
            ├── Update chat (message_count, tokens_used, updated_at)
            └── Return created message (201)
```

---

## Data Flow Examples

### Create Chat → Send Message

```
┌─ Client ─┐
│          │
│ 1. Create Chat
│    POST /api/v2/chats
│    { project_id: "proj_1", title: "..." }
│    ↓
└──────────────────────────────┐
                               │
┌──────────────────────────────▼─┐
│ Server: createChat()           │
│  1. Validate token             │
│  2. Create chat { id, ... }    │
│  3. Initialize messages = []   │
│  4. Return chat_42             │
└──────────────────────────────┬─┘
                               │
                               │ ← response { id: "chat_42" }
                               │
┌──────────────────────────────▼─┐
│ Client receives chat_42        │
│                                │
│ 2. Send Message                │
│    POST /api/v2/chats/chat_42/message
│    { role: "user", content: "..." }
│    ↓
└──────────────────────────────┐
                               │
┌──────────────────────────────▼──────────┐
│ Server: sendMessage(chat_42)            │
│  1. Validate token                      │
│  2. Check ownership                     │
│  3. Validate content                    │
│  4. Create message { id, role, content }│
│  5. Append to messages[chat_42]         │
│  6. Update chat:                        │
│     - message_count += 1                │
│     - tokens_used += token_count        │
│     - updated_at = now                  │
│  7. Return message                      │
└──────────────────────────────┬──────────┘
                               │
                               │ ← response { id: "msg_101", ... }
                               │
┌──────────────────────────────▼─┐
│ Client receives msg_101        │
│ Updates UI with new message    │
└────────────────────────────────┘
```

---

## Data Structures

### Project
```javascript
{
  id: "proj_1",                          // Unique identifier
  owner_id: "user_123",                  // Firebase UID
  name: "Q2 Marketing",                  // Required, max 100 chars
  description: "Marketing automation",   // Optional
  color: "#6366f1",                      // Hex color (optional)
  icon: "📊",                             // Emoji (optional)
  created_at: "2026-06-07T12:00:00Z",   // ISO 8601
  updated_at: "2026-06-07T12:00:00Z",   // ISO 8601
  stats: {
    total_chats: 5,                      // Count of chats
    total_tokens_used: 125000,           // Sum of message tokens
    last_activity: "2026-06-07T11:30Z"  // Latest message time
  }
}
```

### Chat
```javascript
{
  id: "chat_42",                         // Unique identifier
  owner_id: "user_123",                  // Firebase UID
  project_id: "proj_1",                  // Parent project
  title: "Q2 Strategy",                  // Chat title
  created_at: "2026-06-07T12:00:00Z",   // ISO 8601
  updated_at: "2026-06-07T12:00:00Z",   // Latest activity
  message_count: 2,                      // Number of messages
  tokens_used: 45,                       // Sum of message tokens
  messages: [                            // Optional (lazy-loaded)
    { id, chat_id, role, content, created_at, tokens },
    { id, chat_id, role, content, created_at, tokens }
  ]
}
```

### Message
```javascript
{
  id: "msg_101",                         // Unique identifier
  chat_id: "chat_42",                    // Parent chat
  role: "user",                          // "user" or "assistant"
  content: "What are top 3 priorities?", // Message text
  created_at: "2026-06-07T12:00:00Z",   // ISO 8601
  tokens: 12                             // Estimated token count
}
```

---

## Error Handling Flow

```
Request → Validation ──► Error?
                         │
                         ├─ YES ──► Error Response (4xx)
                         │          { status: "error", error: {...}, meta: {...} }
                         │
                         └─ NO ──► Process Request
                                   │
                                   ├─ Success ──► Success Response (2xx)
                                   │              { status: "success", data: {...}, meta: {...} }
                                   │
                                   └─ Error ──► Error Response (5xx)
                                                { status: "error", error: {...}, meta: {...} }
```

### Error Codes
| Code | HTTP | Meaning |
|------|------|---------|
| UNAUTHORIZED | 401 | Missing/invalid token |
| FORBIDDEN | 403 | Owner check failed |
| INVALID_REQUEST | 400 | Validation failed |
| NOT_FOUND | 404 | Resource not found |
| RATE_LIMITED | 429 | >100 req/min |
| METHOD_NOT_ALLOWED | 405 | HTTP method not allowed |
| INTERNAL_ERROR | 500 | Server error |

---

## Deployment & Scaling

### Current (Vercel Serverless)
```
Client → Vercel Edge → /api/v2/[...route].js → Handler
         ├─ Auto-scaling
         ├─ Cold start: ~100ms
         ├─ Warm start: ~10ms
         ├─ Max duration: 60s
         └─ Max payload: 4.5 MB
```

### Future (Database Integration)
```
Client → Vercel Edge → Handler → Middleware → Routes → Database
                                                       ├─ Firestore
                                                       ├─ PostgreSQL
                                                       └─ MongoDB
```

---

## Security Model

```
┌─────────────────────────────────────────┐
│  Client Request                         │
│  Headers: { X-Firebase-Token: "..." }   │
└────────────────┬────────────────────────┘
                 │
┌────────────────▼────────────────────────┐
│  1. HTTPS Transport                     │
│  ✓ TLS 1.3 required                     │
│  ✓ Certificate validation               │
└────────────────┬────────────────────────┘
                 │
┌────────────────▼────────────────────────┐
│  2. Extract Token from Header           │
│  ✓ X-Firebase-Token (not Authorization) │
│  ✓ No token in body/query               │
└────────────────┬────────────────────────┘
                 │
┌────────────────▼────────────────────────┐
│  3. Token Validation                    │
│  ✓ JWT structure (3 parts)              │
│  ✓ Base64 decode payload                │
│  ✓ Check claims (iss, aud, exp)         │
│  ✓ Verify RSA-SHA256 signature          │
└────────────────┬────────────────────────┘
                 │
┌────────────────▼────────────────────────┐
│  4. Extract & Return UID                │
│  ✓ uid from claims                      │
│  ✓ Never trust headers (no x-user-uid)  │
└────────────────┬────────────────────────┘
                 │
┌────────────────▼────────────────────────┐
│  5. Ownership Check                     │
│  ✓ owner_id == uid (from token)         │
│  ✓ 403 if mismatch                      │
└─────────────────────────────────────────┘
```

---

## Performance Considerations

### Request Latency
```
HTTPS handshake:     ~50ms
Token validation:    ~5ms (cached certs) / ~20ms (fresh certs)
Route matching:      <1ms
Controller logic:    ~10-50ms (data operations)
Response encoding:   <1ms
─────────────────
Total (median):      ~70ms
```

### Caching Strategy
- **Google Certs:** 1 hour TTL (refreshed automatically)
- **Rate Limit State:** In-memory (per request, reset every 60s)
- **Data Store:** In-memory (development) → Replace with DB

### Scalability
- **Current:** Vercel auto-scaling (0-∞ concurrent)
- **Bottleneck:** In-memory data store (dev only)
- **Solution:** Migrate to Firestore/PostgreSQL

---

## Testing Strategy

```
┌─ Unit Tests ─────────────────┐
│ validateFirebaseToken()      │
│ normalizeResponse()          │
│ errorResponse()              │
│ rateLimit()                  │
└──────────────────────────────┘

┌─ Integration Tests ──────────┐
│ POST /projects (auth + logic)│
│ PUT /projects/:id (owner)    │
│ POST /chats/:id/message      │
│ GET /analytics/summary       │
└──────────────────────────────┘

┌─ E2E Tests ──────────────────┐
│ Create project               │
│  → Create chat               │
│  → Send messages             │
│  → Verify analytics          │
└──────────────────────────────┘

┌─ Error Scenarios ────────────┐
│ Missing token                │
│ Expired token                │
│ Invalid project_id           │
│ Rate limit exceeded          │
│ Wrong HTTP method            │
└──────────────────────────────┘
```

See [tests/api-v2.test.js](../tests/api-v2.test.js) for implementation.

---

## Next Steps

1. **Database Integration**
   - Replace in-memory store with Firestore/PostgreSQL
   - Add indexes for faster queries

2. **Real-time Features**
   - WebSocket for live messages
   - Server-Sent Events for notifications

3. **Advanced Features**
   - File uploads
   - Webhooks
   - GraphQL endpoint
   - Batch operations

4. **Monitoring & Observability**
   - Request logging (Vercel logs)
   - Error tracking (Sentry)
   - Performance metrics (Datadog)

---

For more details, see [API_v2_COMPLETE_GUIDE.md](./API_v2_COMPLETE_GUIDE.md).

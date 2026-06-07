# API v2 — Brain Tracker REST API

Production-ready REST API for the Victor IA Brain Tracker, built on Firebase authentication and Vercel serverless functions.

## Quick Start

### 1. Get a Firebase Token

```javascript
import { getAuth, signInWithGoogle, getIdToken } from 'firebase/auth';

const auth = getAuth();
const user = await signInWithGoogle();
const token = await getIdToken(user);
```

### 2. Make Your First Request

```bash
curl -H "X-Firebase-Token: YOUR_TOKEN" \
  https://victor-ia-brain-tracker.vercel.app/api/v2/projects
```

### 3. View Full Documentation

See [API_v2_COMPLETE_GUIDE.md](../docs/API_v2_COMPLETE_GUIDE.md) for comprehensive documentation.

## Endpoints Overview

### Projects
- `GET /projects` — List all projects (paginated)
- `POST /projects` — Create new project
- `GET /projects/:id` — Get single project
- `PUT /projects/:id` — Update project
- `DELETE /projects/:id` — Delete project

### Chats
- `GET /chats` — List all chats
- `POST /chats` — Create new chat
- `GET /chats/:id` — Get chat with messages
- `PUT /chats/:id` — Update chat
- `DELETE /chats/:id` — Delete chat
- `POST /chats/:id/message` — Send message

### Analytics
- `GET /analytics/summary` — Usage summary
- `GET /analytics/events` — Event timeline

### Users
- `GET /users/me` — Current user profile
- `PUT /users/me/preferences` — Update preferences

## Architecture

```
api/v2/
├── [...route].js           # Vercel router (catch-all)
├── index.js                # Main request handler & routing
├── middleware/
│   └── auth.js             # Firebase validation, rate limiting
└── routes/
    ├── projects.js         # Projects endpoints
    └── chats.js            # Chats endpoints
```

## Authentication

All endpoints (except `/health`) require a Firebase ID token:

```bash
curl -H "X-Firebase-Token: YOUR_TOKEN" https://.../api/v2/projects
```

Token is validated using:
- Firebase public certificates (cached 1 hour)
- JWT signature verification (RSA-SHA256)
- Claims validation (issuer, audience, expiration)

## Response Format

**Success:**
```json
{
  "status": "success",
  "data": { /* endpoint-specific */ },
  "meta": {
    "timestamp": "2026-06-07T12:00:00Z",
    "version": "2.0"
  }
}
```

**Error:**
```json
{
  "status": "error",
  "error": {
    "code": "INVALID_REQUEST",
    "message": "Project name is required",
    "details": {}
  },
  "meta": {
    "timestamp": "2026-06-07T12:00:00Z",
    "version": "2.0"
  }
}
```

## Rate Limiting

100 requests per minute per user (authenticated endpoints).

Response headers:
```
X-RateLimit-Limit: 100
X-RateLimit-Remaining: 87
X-RateLimit-Reset: 1686146400
```

## Examples

### Create a Project

```bash
curl -X POST https://victor-ia-brain-tracker.vercel.app/api/v2/projects \
  -H "X-Firebase-Token: YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Product Launch",
    "description": "Q3 planning",
    "color": "#10b981",
    "icon": "🚀"
  }'
```

### Create a Chat

```bash
curl -X POST https://victor-ia-brain-tracker.vercel.app/api/v2/chats \
  -H "X-Firebase-Token: YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "project_id": "proj_1",
    "title": "Strategy Discussion",
    "initial_message": "What are our top priorities?"
  }'
```

### Send a Message

```bash
curl -X POST https://victor-ia-brain-tracker.vercel.app/api/v2/chats/chat_42/message \
  -H "X-Firebase-Token: YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "role": "user",
    "content": "Can you elaborate on the first point?"
  }'
```

## Testing

### Postman Collection

Import [POSTMAN_COLLECTION.json](../docs/POSTMAN_COLLECTION.json) into Postman:
1. Open Postman
2. Click "Import"
3. Select the JSON file
4. Set `firebase_token` variable

### cURL Scripts

```bash
# Health check
curl https://victor-ia-brain-tracker.vercel.app/api/v2/health

# List projects
curl -H "X-Firebase-Token: YOUR_TOKEN" \
  https://victor-ia-brain-tracker.vercel.app/api/v2/projects

# Create project
curl -X POST https://victor-ia-brain-tracker.vercel.app/api/v2/projects \
  -H "X-Firebase-Token: YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"name":"Test","icon":"📊"}'
```

## OpenAPI/Swagger

Full OpenAPI 3.0 specification: [openapi.yaml](../docs/openapi.yaml)

View in Swagger UI:
1. Go to https://editor.swagger.io
2. File → Import URL
3. Enter: `https://raw.githubusercontent.com/.../openapi.yaml`

## Error Codes

| Code | HTTP | Meaning |
|------|------|---------|
| UNAUTHORIZED | 401 | Missing/invalid token |
| FORBIDDEN | 403 | No access to resource |
| INVALID_REQUEST | 400 | Bad request data |
| NOT_FOUND | 404 | Resource not found |
| RATE_LIMITED | 429 | Too many requests |
| METHOD_NOT_ALLOWED | 405 | HTTP method not allowed |
| INTERNAL_ERROR | 500 | Server error |

## Implementation Examples

### JavaScript/TypeScript

```javascript
const api = new BrainTrackerAPI({ token: firebaseToken });

// List projects
const projects = await api.listProjects();

// Create project
const project = await api.createProject('My Project', 'Description');

// Create chat
const chat = await api.createChat(project.id, 'My Chat');

// Send message
await api.sendMessage(chat.id, 'Hello!');
```

See [API_v2_EXAMPLES.md](../docs/API_v2_EXAMPLES.md) for more examples.

## Future Enhancements

- [ ] Real-time message streaming (Server-Sent Events)
- [ ] Batch operations (POST multiple items)
- [ ] File uploads (images, documents)
- [ ] Webhooks for events
- [ ] GraphQL endpoint
- [ ] API keys for server-to-server auth
- [ ] Advanced filtering and search
- [ ] Data export (CSV, JSON)

## File Structure

```
victor-ia-brain-tracker/
├── api/v2/
│   ├── [...route].js          # Vercel catch-all router
│   ├── index.js               # Main handler
│   ├── middleware/auth.js     # Auth, validation, rate limit
│   ├── routes/
│   │   ├── projects.js
│   │   └── chats.js
│   └── README.md              # This file
├── docs/
│   ├── openapi.yaml
│   ├── API_v2_COMPLETE_GUIDE.md
│   ├── API_v2_EXAMPLES.md
│   ├── POSTMAN_COLLECTION.json
│   └── API_v2_README.md
└── tests/
    └── api-v2.test.js
```

## Support

For issues or questions:
- **Email:** support@victor-ia.com
- **Docs:** [API_v2_COMPLETE_GUIDE.md](../docs/API_v2_COMPLETE_GUIDE.md)
- **Examples:** [API_v2_EXAMPLES.md](../docs/API_v2_EXAMPLES.md)

## License

MIT

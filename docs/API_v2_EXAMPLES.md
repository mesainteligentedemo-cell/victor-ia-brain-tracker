# Brain Tracker API v2 — Usage Examples

## Base URL
```
https://victor-ia-brain-tracker.vercel.app/api/v2
```

## Authentication
All endpoints (except `/health`) require the `X-Firebase-Token` header with a valid Firebase ID token:

```bash
curl -H "X-Firebase-Token: your_firebase_token" \
  https://victor-ia-brain-tracker.vercel.app/api/v2/projects
```

## Health Check

```bash
curl -X GET https://victor-ia-brain-tracker.vercel.app/api/v2/health
```

Response:
```json
{
  "status": "success",
  "data": {
    "status": "ok",
    "timestamp": "2026-06-07T12:00:00Z",
    "version": "2.0"
  },
  "meta": {
    "timestamp": "2026-06-07T12:00:00Z",
    "version": "2.0"
  }
}
```

## Projects

### List Projects

```bash
curl -X GET 'https://victor-ia-brain-tracker.vercel.app/api/v2/projects?page=1&limit=10&sort=created_at&order=desc' \
  -H "X-Firebase-Token: YOUR_TOKEN"
```

Response:
```json
{
  "status": "success",
  "data": {
    "items": [
      {
        "id": "proj_1",
        "owner_id": "user_123",
        "name": "Q2 Marketing",
        "description": "Marketing automation",
        "color": "#6366f1",
        "icon": "📊",
        "created_at": "2026-05-01T10:00:00Z",
        "updated_at": "2026-06-07T12:00:00Z",
        "stats": {
          "total_chats": 5,
          "total_tokens_used": 125000,
          "last_activity": "2026-06-07T11:30:00Z"
        }
      }
    ],
    "pagination": {
      "page": 1,
      "limit": 10,
      "total": 5,
      "total_pages": 1
    }
  },
  "meta": {
    "timestamp": "2026-06-07T12:00:00Z",
    "version": "2.0"
  }
}
```

### Create Project

```bash
curl -X POST https://victor-ia-brain-tracker.vercel.app/api/v2/projects \
  -H "X-Firebase-Token: YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Product Launch",
    "description": "Planning for Q3 product launch",
    "color": "#10b981",
    "icon": "🚀"
  }'
```

Response:
```json
{
  "status": "success",
  "data": {
    "id": "proj_2",
    "owner_id": "user_123",
    "name": "Product Launch",
    "description": "Planning for Q3 product launch",
    "color": "#10b981",
    "icon": "🚀",
    "created_at": "2026-06-07T12:00:00Z",
    "updated_at": "2026-06-07T12:00:00Z",
    "stats": {
      "total_chats": 0,
      "total_tokens_used": 0,
      "last_activity": null
    }
  },
  "meta": {
    "timestamp": "2026-06-07T12:00:00Z",
    "version": "2.0"
  }
}
```

### Get Project

```bash
curl -X GET https://victor-ia-brain-tracker.vercel.app/api/v2/projects/proj_1 \
  -H "X-Firebase-Token: YOUR_TOKEN"
```

### Update Project

```bash
curl -X PUT https://victor-ia-brain-tracker.vercel.app/api/v2/projects/proj_1 \
  -H "X-Firebase-Token: YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Q2 Marketing Updated",
    "color": "#f59e0b"
  }'
```

### Delete Project

```bash
curl -X DELETE https://victor-ia-brain-tracker.vercel.app/api/v2/projects/proj_1 \
  -H "X-Firebase-Token: YOUR_TOKEN"
```

## Chats

### List Chats

```bash
curl -X GET 'https://victor-ia-brain-tracker.vercel.app/api/v2/chats?page=1&limit=20&project_id=proj_1&sort=updated_at&order=desc' \
  -H "X-Firebase-Token: YOUR_TOKEN"
```

### Create Chat

```bash
curl -X POST https://victor-ia-brain-tracker.vercel.app/api/v2/chats \
  -H "X-Firebase-Token: YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "project_id": "proj_1",
    "title": "Q2 Strategy Discussion",
    "initial_message": "What are our top 3 priorities for Q2?"
  }'
```

Response:
```json
{
  "status": "success",
  "data": {
    "id": "chat_42",
    "owner_id": "user_123",
    "project_id": "proj_1",
    "title": "Q2 Strategy Discussion",
    "created_at": "2026-06-07T12:00:00Z",
    "updated_at": "2026-06-07T12:00:00Z",
    "message_count": 1,
    "tokens_used": 10
  },
  "meta": {
    "timestamp": "2026-06-07T12:00:00Z",
    "version": "2.0"
  }
}
```

### Get Chat with Messages

```bash
curl -X GET 'https://victor-ia-brain-tracker.vercel.app/api/v2/chats/chat_42?include_messages=true' \
  -H "X-Firebase-Token: YOUR_TOKEN"
```

Response:
```json
{
  "status": "success",
  "data": {
    "id": "chat_42",
    "owner_id": "user_123",
    "project_id": "proj_1",
    "title": "Q2 Strategy Discussion",
    "created_at": "2026-06-07T12:00:00Z",
    "updated_at": "2026-06-07T12:00:00Z",
    "message_count": 2,
    "tokens_used": 45,
    "messages": [
      {
        "id": "msg_101",
        "chat_id": "chat_42",
        "role": "user",
        "content": "What are our top 3 priorities for Q2?",
        "created_at": "2026-06-07T12:00:00Z",
        "tokens": 10
      },
      {
        "id": "msg_102",
        "chat_id": "chat_42",
        "role": "assistant",
        "content": "Based on current market trends, the top 3 priorities should be...",
        "created_at": "2026-06-07T12:00:05Z",
        "tokens": 35
      }
    ]
  },
  "meta": {
    "timestamp": "2026-06-07T12:00:00Z",
    "version": "2.0"
  }
}
```

### Send Message

```bash
curl -X POST https://victor-ia-brain-tracker.vercel.app/api/v2/chats/chat_42/message \
  -H "X-Firebase-Token: YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "role": "user",
    "content": "Can you elaborate on the first priority?"
  }'
```

Response:
```json
{
  "status": "success",
  "data": {
    "id": "msg_103",
    "chat_id": "chat_42",
    "role": "user",
    "content": "Can you elaborate on the first priority?",
    "created_at": "2026-06-07T12:00:10Z",
    "tokens": 12
  },
  "meta": {
    "timestamp": "2026-06-07T12:00:10Z",
    "version": "2.0"
  }
}
```

### Update Chat

```bash
curl -X PUT https://victor-ia-brain-tracker.vercel.app/api/v2/chats/chat_42 \
  -H "X-Firebase-Token: YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Q2 Strategic Planning"
  }'
```

### Delete Chat

```bash
curl -X DELETE https://victor-ia-brain-tracker.vercel.app/api/v2/chats/chat_42 \
  -H "X-Firebase-Token: YOUR_TOKEN"
```

## Analytics

### Analytics Summary

```bash
curl -X GET https://victor-ia-brain-tracker.vercel.app/api/v2/analytics/summary \
  -H "X-Firebase-Token: YOUR_TOKEN"
```

Response:
```json
{
  "status": "success",
  "data": {
    "total_projects": 5,
    "total_chats": 42,
    "total_tokens_used": 125000,
    "current_period": "June 2026",
    "token_limit": 1000000,
    "usage_percentage": 12.5
  },
  "meta": {
    "timestamp": "2026-06-07T12:00:00Z",
    "version": "2.0"
  }
}
```

### Analytics Events

```bash
curl -X GET 'https://victor-ia-brain-tracker.vercel.app/api/v2/analytics/events?days=7' \
  -H "X-Firebase-Token: YOUR_TOKEN"
```

## Users

### Get Current User Profile

```bash
curl -X GET https://victor-ia-brain-tracker.vercel.app/api/v2/users/me \
  -H "X-Firebase-Token: YOUR_TOKEN"
```

Response:
```json
{
  "status": "success",
  "data": {
    "uid": "user_123",
    "email": "user@example.com",
    "display_name": "John Doe",
    "photo_url": "https://...",
    "auth_provider": "google.com",
    "created_at": "2025-01-01T00:00:00Z"
  },
  "meta": {
    "timestamp": "2026-06-07T12:00:00Z",
    "version": "2.0"
  }
}
```

### Update User Preferences

```bash
curl -X PUT https://victor-ia-brain-tracker.vercel.app/api/v2/users/me/preferences \
  -H "X-Firebase-Token: YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "theme": "light",
    "notifications_enabled": true,
    "language": "es"
  }'
```

## Error Handling

All errors follow a consistent format:

```json
{
  "status": "error",
  "error": {
    "code": "INVALID_REQUEST",
    "message": "Project name is required",
    "details": null
  },
  "meta": {
    "timestamp": "2026-06-07T12:00:00Z",
    "version": "2.0"
  }
}
```

### Common Error Codes

| Code | HTTP | Meaning |
|------|------|---------|
| UNAUTHORIZED | 401 | Missing or invalid token |
| FORBIDDEN | 403 | User doesn't have access |
| INVALID_REQUEST | 400 | Invalid request body/params |
| NOT_FOUND | 404 | Resource doesn't exist |
| RATE_LIMITED | 429 | Too many requests (>100/min) |
| METHOD_NOT_ALLOWED | 405 | HTTP method not allowed |
| INTERNAL_ERROR | 500 | Server error |

## Rate Limiting

All endpoints are rate limited to 100 requests per minute per user.

Response headers:
```
X-RateLimit-Limit: 100
X-RateLimit-Remaining: 87
X-RateLimit-Reset: 1686146400
```

## JavaScript SDK Example

```javascript
class BrainTrackerAPI {
  constructor(token) {
    this.token = token;
    this.baseURL = 'https://victor-ia-brain-tracker.vercel.app/api/v2';
  }

  async request(method, path, body = null) {
    const options = {
      method,
      headers: {
        'X-Firebase-Token': this.token,
        'Content-Type': 'application/json'
      }
    };

    if (body) {
      options.body = JSON.stringify(body);
    }

    const res = await fetch(`${this.baseURL}${path}`, options);
    return res.json();
  }

  async listProjects(page = 1, limit = 10) {
    return this.request('GET', `/projects?page=${page}&limit=${limit}`);
  }

  async createProject(name, description) {
    return this.request('POST', '/projects', { name, description });
  }

  async listChats(projectId) {
    return this.request('GET', `/chats?project_id=${projectId}`);
  }

  async createChat(projectId, title) {
    return this.request('POST', '/chats', { project_id: projectId, title });
  }

  async sendMessage(chatId, content) {
    return this.request('POST', `/chats/${chatId}/message`, { role: 'user', content });
  }
}

// Usage
const api = new BrainTrackerAPI('your_firebase_token');
const projects = await api.listProjects();
console.log(projects.data.items);
```

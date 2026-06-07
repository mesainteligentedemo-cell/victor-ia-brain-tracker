# Brain Tracker API v2 — Complete Integration Guide

## Overview

The Brain Tracker API v2 is a modern RESTful API for managing AI projects, chat conversations, and usage analytics. Built on Firebase authentication and Vercel serverless functions.

**Base URL:** `https://victor-ia-brain-tracker.vercel.app/api/v2`

**API Version:** 2.0  
**Status:** Production Ready  
**Last Updated:** June 7, 2026

## Table of Contents

1. [Authentication](#authentication)
2. [Response Format](#response-format)
3. [Error Handling](#error-handling)
4. [Rate Limiting](#rate-limiting)
5. [Projects API](#projects-api)
6. [Chats API](#chats-api)
7. [Analytics API](#analytics-api)
8. [Users API](#users-api)
9. [Implementation Guide](#implementation-guide)
10. [Best Practices](#best-practices)

---

## Authentication

### Overview

All endpoints (except `/health`) require Firebase ID token authentication via the `X-Firebase-Token` header.

```bash
curl -H "X-Firebase-Token: YOUR_TOKEN" \
  https://victor-ia-brain-tracker.vercel.app/api/v2/projects
```

### Getting a Firebase Token

The client application handles this automatically:

```javascript
// Using Firebase JS SDK
import { getAuth, signInWithGoogle, getIdToken } from 'firebase/auth';

const auth = getAuth();
const user = await signInWithGoogle();
const token = await getIdToken(user);

// Use in API calls
const res = await fetch('/api/v2/projects', {
  headers: {
    'X-Firebase-Token': token
  }
});
```

### Token Validation

Tokens are validated server-side using:
- Firebase public certificates (cached 1 hour)
- JWT signature verification (RSA-SHA256)
- Claims validation (issuer, audience, expiration)

---

## Response Format

### Success Response

```json
{
  "status": "success",
  "data": {
    // Endpoint-specific data
  },
  "meta": {
    "timestamp": "2026-06-07T12:00:00Z",
    "version": "2.0"
  }
}
```

### Error Response

```json
{
  "status": "error",
  "error": {
    "code": "INVALID_REQUEST",
    "message": "Project name is required",
    "details": {
      "field": "name",
      "reason": "empty"
    }
  },
  "meta": {
    "timestamp": "2026-06-07T12:00:00Z",
    "version": "2.0"
  }
}
```

### Response Headers

```
Content-Type: application/json
X-RateLimit-Limit: 100
X-RateLimit-Remaining: 87
X-RateLimit-Reset: 1686146400
```

---

## Error Handling

### Error Codes

| Code | HTTP | Description |
|------|------|---|
| UNAUTHORIZED | 401 | Missing or invalid token |
| FORBIDDEN | 403 | User lacks permission |
| INVALID_REQUEST | 400 | Invalid request data |
| NOT_FOUND | 404 | Resource not found |
| RATE_LIMITED | 429 | Too many requests |
| METHOD_NOT_ALLOWED | 405 | HTTP method not supported |
| INTERNAL_ERROR | 500 | Server error |

### Example Error Response

```json
{
  "status": "error",
  "error": {
    "code": "FORBIDDEN",
    "message": "You do not have access to this project",
    "details": {
      "required_role": "owner",
      "your_role": "viewer"
    }
  },
  "meta": {
    "timestamp": "2026-06-07T12:00:00Z",
    "version": "2.0"
  }
}
```

---

## Rate Limiting

All authenticated endpoints are rate limited to **100 requests per minute** per user.

### Response Headers

```
X-RateLimit-Limit: 100        # Total requests per minute
X-RateLimit-Remaining: 87     # Requests left
X-RateLimit-Reset: 1686146400 # Unix timestamp (seconds)
```

### Example: Rate Limited Response

```bash
HTTP/1.1 429 Too Many Requests

{
  "status": "error",
  "error": {
    "code": "RATE_LIMITED",
    "message": "Too many requests. Max 100 per minute.",
    "details": {
      "reset_at": "2026-06-07T12:01:00Z"
    }
  }
}
```

---

## Projects API

### List Projects

```http
GET /projects
```

**Query Parameters:**
- `page` (int, default: 1) — Page number for pagination
- `limit` (int, default: 10, max: 100) — Items per page
- `sort` (string, default: created_at) — Sort by: `created_at`, `updated_at`, `name`
- `order` (string, default: desc) — Order: `asc` or `desc`

**Example Request:**
```bash
curl -X GET 'https://victor-ia-brain-tracker.vercel.app/api/v2/projects?page=1&limit=10' \
  -H "X-Firebase-Token: YOUR_TOKEN"
```

**Example Response:**
```json
{
  "status": "success",
  "data": {
    "items": [
      {
        "id": "proj_1",
        "owner_id": "user_123",
        "name": "Q2 Marketing",
        "description": "Marketing automation project",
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

```http
POST /projects
```

**Request Body:**
```json
{
  "name": "My Project",           // Required, max 100 chars
  "description": "Description",   // Optional
  "color": "#6366f1",            // Optional, default: #6366f1
  "icon": "📊"                     // Optional, default: 📊
}
```

**Example Request:**
```bash
curl -X POST https://victor-ia-brain-tracker.vercel.app/api/v2/projects \
  -H "X-Firebase-Token: YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Product Launch",
    "description": "Q3 product launch planning",
    "color": "#10b981",
    "icon": "🚀"
  }'
```

### Get Project

```http
GET /projects/{id}
```

### Update Project

```http
PUT /projects/{id}
```

**Request Body:**
```json
{
  "name": "Updated Name",
  "description": "Updated description",
  "color": "#f59e0b",
  "icon": "🎯"
}
```

All fields are optional; only provided fields are updated.

### Delete Project

```http
DELETE /projects/{id}
```

Returns `{ "id": "proj_1", "deleted": true }`

---

## Chats API

### List Chats

```http
GET /chats
```

**Query Parameters:**
- `page` (int, default: 1)
- `limit` (int, default: 20, max: 100)
- `project_id` (string) — Filter by project
- `sort` (string, default: updated_at)
- `order` (string, default: desc)

### Create Chat

```http
POST /chats
```

**Request Body:**
```json
{
  "project_id": "proj_1",              // Required
  "title": "Chat Title",               // Optional
  "initial_message": "First message"   // Optional
}
```

### Get Chat with Messages

```http
GET /chats/{id}
```

**Query Parameters:**
- `include_messages` (boolean, default: true) — Include message array

**Example Response:**
```json
{
  "status": "success",
  "data": {
    "id": "chat_42",
    "owner_id": "user_123",
    "project_id": "proj_1",
    "title": "Q2 Strategy",
    "created_at": "2026-06-07T12:00:00Z",
    "updated_at": "2026-06-07T12:00:00Z",
    "message_count": 2,
    "tokens_used": 45,
    "messages": [
      {
        "id": "msg_101",
        "chat_id": "chat_42",
        "role": "user",
        "content": "What are top 3 priorities?",
        "created_at": "2026-06-07T12:00:00Z",
        "tokens": 10
      },
      {
        "id": "msg_102",
        "chat_id": "chat_42",
        "role": "assistant",
        "content": "Based on market analysis...",
        "created_at": "2026-06-07T12:00:05Z",
        "tokens": 35
      }
    ]
  }
}
```

### Send Message

```http
POST /chats/{id}/message
```

**Request Body:**
```json
{
  "role": "user",                     // Required: "user" or "assistant"
  "content": "Your message here"       // Required
}
```

**Example Request:**
```bash
curl -X POST https://victor-ia-brain-tracker.vercel.app/api/v2/chats/chat_42/message \
  -H "X-Firebase-Token: YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "role": "user",
    "content": "Can you elaborate on the first point?"
  }'
```

### Update Chat

```http
PUT /chats/{id}
```

**Request Body:**
```json
{
  "title": "New Title"
}
```

### Delete Chat

```http
DELETE /chats/{id}
```

---

## Analytics API

### Get Analytics Summary

```http
GET /analytics/summary
```

**Response:**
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
  }
}
```

### Get Analytics Events

```http
GET /analytics/events
```

**Query Parameters:**
- `days` (int, default: 7) — Number of days to include

**Response:**
```json
{
  "status": "success",
  "data": {
    "period_days": 7,
    "events": [
      {
        "date": "2026-06-07",
        "project_id": "proj_1",
        "event": "chat_created",
        "count": 3
      },
      {
        "date": "2026-06-06",
        "project_id": "proj_1",
        "event": "message_sent",
        "count": 12
      }
    ]
  }
}
```

---

## Users API

### Get Current User

```http
GET /users/me
```

**Response:**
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
  }
}
```

### Update User Preferences

```http
PUT /users/me/preferences
```

**Request Body:**
```json
{
  "theme": "dark",                  // "light" or "dark"
  "notifications_enabled": true,    // boolean
  "language": "en"                  // ISO language code
}
```

---

## Implementation Guide

### JavaScript/TypeScript Example

```typescript
interface BrainTrackerConfig {
  token: string;
  baseURL?: string;
}

class BrainTrackerAPI {
  private token: string;
  private baseURL: string;

  constructor(config: BrainTrackerConfig) {
    this.token = config.token;
    this.baseURL = config.baseURL || 'https://victor-ia-brain-tracker.vercel.app/api/v2';
  }

  private async request<T>(method: string, path: string, body?: any): Promise<T> {
    const options: RequestInit = {
      method,
      headers: {
        'X-Firebase-Token': this.token,
        'Content-Type': 'application/json'
      }
    };

    if (body) {
      options.body = JSON.stringify(body);
    }

    const response = await fetch(`${this.baseURL}${path}`, options);

    if (!response.ok) {
      const error = await response.json();
      throw new Error(`${error.error.code}: ${error.error.message}`);
    }

    return response.json();
  }

  // Projects
  async listProjects(page = 1, limit = 10) {
    return this.request(`/projects?page=${page}&limit=${limit}`);
  }

  async createProject(name: string, description?: string) {
    return this.request('POST', '/projects', { name, description });
  }

  async getProject(id: string) {
    return this.request(`GET`, `/projects/${id}`);
  }

  async updateProject(id: string, data: any) {
    return this.request('PUT', `/projects/${id}`, data);
  }

  async deleteProject(id: string) {
    return this.request('DELETE', `/projects/${id}`);
  }

  // Chats
  async listChats(projectId?: string) {
    const params = new URLSearchParams();
    if (projectId) params.append('project_id', projectId);
    return this.request('GET', `/chats?${params.toString()}`);
  }

  async createChat(projectId: string, title?: string) {
    return this.request('POST', '/chats', { project_id: projectId, title });
  }

  async getChat(id: string, includeMessages = true) {
    return this.request('GET', `/chats/${id}?include_messages=${includeMessages}`);
  }

  async sendMessage(chatId: string, content: string, role = 'user') {
    return this.request('POST', `/chats/${chatId}/message`, { role, content });
  }

  // Analytics
  async getAnalyticsSummary() {
    return this.request('GET', '/analytics/summary');
  }

  async getAnalyticsEvents(days = 7) {
    return this.request('GET', `/analytics/events?days=${days}`);
  }

  // User
  async getCurrentUser() {
    return this.request('GET', '/users/me');
  }

  async updatePreferences(theme: 'light' | 'dark', notifications: boolean) {
    return this.request('PUT', '/users/me/preferences', {
      theme,
      notifications_enabled: notifications
    });
  }
}

// Usage
const api = new BrainTrackerAPI({ token: firebaseToken });
const projects = await api.listProjects();
const newChat = await api.createChat('proj_1', 'My Chat');
await api.sendMessage(newChat.data.id, 'Hello!');
```

### React Hook Example

```typescript
import { useCallback, useState } from 'react';
import { BrainTrackerAPI } from './api';

export function useBrainTracker(token: string) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const api = new BrainTrackerAPI({ token });

  const listProjects = useCallback(async () => {
    try {
      setLoading(true);
      const res = await api.listProjects();
      return res.data.items;
    } catch (err) {
      setError((err as Error).message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, [api]);

  const createProject = useCallback(async (name: string, description?: string) => {
    try {
      setLoading(true);
      const res = await api.createProject(name, description);
      return res.data;
    } catch (err) {
      setError((err as Error).message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, [api]);

  return { listProjects, createProject, loading, error };
}
```

---

## Best Practices

### 1. Token Management

```javascript
// Good: Cache token and refresh before expiration
let token = null;
let tokenExpiry = 0;

async function getToken() {
  const now = Date.now();
  if (token && now < tokenExpiry) {
    return token;
  }

  const user = await getAuth().currentUser;
  token = await user.getIdToken(true); // Force refresh
  tokenExpiry = now + 3600000; // 1 hour

  return token;
}
```

### 2. Error Handling

```javascript
// Good: Check error code
try {
  await api.createProject('New Project');
} catch (err) {
  const response = err.response?.data;

  if (response?.error.code === 'UNAUTHORIZED') {
    // Token expired, refresh
  } else if (response?.error.code === 'RATE_LIMITED') {
    // Wait and retry
  } else {
    // Other error
  }
}
```

### 3. Pagination

```javascript
// Good: Use page-based pagination
async function getAllProjects() {
  const projects = [];
  let page = 1;
  let hasMore = true;

  while (hasMore) {
    const res = await api.listProjects(page, 50);
    projects.push(...res.data.items);

    page++;
    hasMore = page <= res.data.pagination.total_pages;
  }

  return projects;
}
```

### 4. Message Streaming (Future Enhancement)

```javascript
// Future: Server-sent events for real-time messages
async function subscribeToChat(chatId) {
  const eventSource = new EventSource(
    `/api/v2/chats/${chatId}/stream?token=${token}`
  );

  eventSource.onmessage = (event) => {
    const message = JSON.parse(event.data);
    console.log('New message:', message);
  };

  return () => eventSource.close();
}
```

---

## Appendix: File Structure

```
victor-ia-brain-tracker/
├── api/
│   ├── v2/
│   │   ├── [...route].js          # Vercel router
│   │   ├── index.js               # Main handler
│   │   ├── middleware/
│   │   │   └── auth.js            # Auth, validation, rate limit
│   │   └── routes/
│   │       ├── projects.js
│   │       └── chats.js
│   └── [existing endpoints]
├── docs/
│   ├── openapi.yaml               # OpenAPI 3.0 spec
│   ├── API_v2_EXAMPLES.md         # Usage examples
│   ├── API_v2_COMPLETE_GUIDE.md   # This file
│   └── POSTMAN_COLLECTION.json    # Postman collection
└── tests/
    └── api-v2.test.js             # API tests
```

---

## Support

For questions or issues:
- Email: support@victor-ia.com
- GitHub Issues: [Link]
- Slack: #api-support

## Version History

| Version | Date | Changes |
|---------|------|---------|
| 2.0 | 2026-06-07 | Initial release: Projects, Chats, Analytics, Users |
| 1.0 | 2026-05-01 | Legacy API (deprecated) |

# Brain Tracker API v2 — Quick Start Guide

Get up and running with the API in 5 minutes.

## 1. Get Your Firebase Token

```javascript
import { getAuth, signInWithGoogle, getIdToken } from 'firebase/auth';

const auth = getAuth();
await signInWithGoogle();
const user = auth.currentUser;
const token = await getIdToken(user);
console.log('Token:', token);
```

## 2. Test with cURL

### Health Check (No Auth Required)
```bash
curl https://victor-ia-brain-tracker.vercel.app/api/v2/health
```

### List Projects
```bash
TOKEN="your_firebase_token_here"

curl -H "X-Firebase-Token: $TOKEN" \
  https://victor-ia-brain-tracker.vercel.app/api/v2/projects
```

## 3. Create Your First Project

```bash
TOKEN="your_firebase_token_here"

curl -X POST https://victor-ia-brain-tracker.vercel.app/api/v2/projects \
  -H "X-Firebase-Token: $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "My First Project",
    "description": "Testing the API",
    "icon": "🚀"
  }'
```

Response:
```json
{
  "status": "success",
  "data": {
    "id": "proj_1",
    "name": "My First Project",
    "description": "Testing the API",
    "icon": "🚀",
    "created_at": "2026-06-07T12:00:00Z",
    ...
  },
  "meta": { ... }
}
```

## 4. Create a Chat

```bash
TOKEN="your_firebase_token_here"
PROJECT_ID="proj_1"  # From previous response

curl -X POST https://victor-ia-brain-tracker.vercel.app/api/v2/chats \
  -H "X-Firebase-Token: $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "project_id": "'$PROJECT_ID'",
    "title": "My First Chat",
    "initial_message": "Hello, what are your suggestions?"
  }'
```

## 5. Send a Message

```bash
TOKEN="your_firebase_token_here"
CHAT_ID="chat_42"  # From previous response

curl -X POST https://victor-ia-brain-tracker.vercel.app/api/v2/chats/$CHAT_ID/message \
  -H "X-Firebase-Token: $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "role": "user",
    "content": "Can you help me with strategy?"
  }'
```

## 6. Use with JavaScript

```javascript
// Step 1: Get token
const auth = getAuth();
await signInWithGoogle();
const token = await getIdToken(auth.currentUser);

// Step 2: Create API instance
class BrainTrackerAPI {
  constructor(token) {
    this.token = token;
    this.base = 'https://victor-ia-brain-tracker.vercel.app/api/v2';
  }

  async request(method, path, body = null) {
    const options = {
      method,
      headers: {
        'X-Firebase-Token': this.token,
        'Content-Type': 'application/json'
      }
    };
    if (body) options.body = JSON.stringify(body);

    const res = await fetch(`${this.base}${path}`, options);
    return res.json();
  }

  async createProject(name, description) {
    return this.request('POST', '/projects', { name, description });
  }

  async createChat(projectId, title) {
    return this.request('POST', '/chats', { project_id: projectId, title });
  }

  async sendMessage(chatId, content) {
    return this.request('POST', `/chats/${chatId}/message`, { role: 'user', content });
  }
}

// Step 3: Use API
const api = new BrainTrackerAPI(token);

const project = await api.createProject('My Project', 'Description');
console.log('Project created:', project.data.id);

const chat = await api.createChat(project.data.id, 'Chat Title');
console.log('Chat created:', chat.data.id);

await api.sendMessage(chat.data.id, 'Hello!');
console.log('Message sent');
```

## 7. Use with React

```jsx
import { useEffect, useState } from 'react';
import { getAuth, signInWithGoogle, getIdToken } from 'firebase/auth';

export function BrainTracker() {
  const [token, setToken] = useState(null);
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // Get Firebase token
    const auth = getAuth();
    signInWithGoogle().then(async () => {
      const t = await getIdToken(auth.currentUser);
      setToken(t);
    });
  }, []);

  const loadProjects = async () => {
    setLoading(true);
    const res = await fetch(
      'https://victor-ia-brain-tracker.vercel.app/api/v2/projects',
      {
        headers: { 'X-Firebase-Token': token }
      }
    );
    const data = await res.json();
    setProjects(data.data.items);
    setLoading(false);
  };

  const createProject = async (name) => {
    const res = await fetch(
      'https://victor-ia-brain-tracker.vercel.app/api/v2/projects',
      {
        method: 'POST',
        headers: {
          'X-Firebase-Token': token,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ name })
      }
    );
    const data = await res.json();
    setProjects([...projects, data.data]);
  };

  if (!token) return <div>Loading...</div>;

  return (
    <div>
      <h1>Brain Tracker</h1>
      <button onClick={loadProjects} disabled={loading}>
        {loading ? 'Loading...' : 'Load Projects'}
      </button>
      <button onClick={() => createProject('New Project')}>
        Create Project
      </button>
      <ul>
        {projects.map(p => (
          <li key={p.id}>{p.name} ({p.total_chats} chats)</li>
        ))}
      </ul>
    </div>
  );
}
```

## 8. Import Postman Collection

1. Download [POSTMAN_COLLECTION.json](./POSTMAN_COLLECTION.json)
2. Open Postman
3. Click **Import** → Select the file
4. Set the `firebase_token` variable in Postman
5. Start making requests!

## Next Steps

- Read [API_v2_COMPLETE_GUIDE.md](./API_v2_COMPLETE_GUIDE.md) for all endpoints
- View [API_v2_EXAMPLES.md](./API_v2_EXAMPLES.md) for more code examples
- Check [openapi.yaml](./openapi.yaml) for full API specification

## Common Endpoints

### Projects
- `GET /projects` — List all
- `POST /projects` — Create
- `GET /projects/:id` — Get one
- `PUT /projects/:id` — Update
- `DELETE /projects/:id` — Delete

### Chats
- `GET /chats` — List all
- `POST /chats` — Create
- `GET /chats/:id` — Get with messages
- `POST /chats/:id/message` — Send message
- `DELETE /chats/:id` — Delete

### Analytics
- `GET /analytics/summary` — Usage stats
- `GET /analytics/events` — Event timeline

### Users
- `GET /users/me` — Current user
- `PUT /users/me/preferences` — Update settings

## Troubleshooting

### 401 Unauthorized
- Make sure token is valid: `await getIdToken(true)` (force refresh)
- Check header is `X-Firebase-Token` (not `Authorization`)

### 404 Not Found
- Verify the endpoint path is correct
- Use `/health` endpoint to test connectivity

### 429 Rate Limited
- You have 100 requests per minute
- Wait for reset time in response header

### CORS Error
- This is normal if calling from browser in development
- Use proxy during development or configure CORS in browser extension

## Support

- Docs: [API_v2_COMPLETE_GUIDE.md](./API_v2_COMPLETE_GUIDE.md)
- Examples: [API_v2_EXAMPLES.md](./API_v2_EXAMPLES.md)
- Email: support@victor-ia.com

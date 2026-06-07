# Brain Tracker — Code Examples

Practical examples for common integration tasks.

## Table of Contents
1. API Client Examples (cURL, Node, Python)
2. Feature Flag Usage
3. Mobile App Setup
4. n8n Workflow Integration
5. Error Handling
6. Authentication Flows

---

## API Client Examples

### cURL (Command Line)

**Get Firebase Token**
```bash
# From a browser console or Firebase SDK
TOKEN="your_firebase_token_here"

# Export for use in curl
export FIREBASE_TOKEN=$TOKEN
```

**Create Project**
```bash
curl -X POST \
  https://victor-ia-brain-tracker.vercel.app/api/v2/projects \
  -H "X-Firebase-Token: $FIREBASE_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "My First Project",
    "description": "A test project",
    "icon": "🚀"
  }'

# Response:
# {
#   "status": "success",
#   "data": {
#     "id": "proj_123abc",
#     "name": "My First Project",
#     "created_at": "2026-06-07T12:00:00Z"
#   }
# }
```

**Create Chat**
```bash
PROJECT_ID="proj_123abc"

curl -X POST \
  https://victor-ia-brain-tracker.vercel.app/api/v2/chats \
  -H "X-Firebase-Token: $FIREBASE_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "project_id": "'$PROJECT_ID'",
    "title": "Strategy Discussion"
  }'
```

**Send Message**
```bash
CHAT_ID="chat_456def"

curl -X POST \
  https://victor-ia-brain-tracker.vercel.app/api/v2/chats/$CHAT_ID/message \
  -H "X-Firebase-Token: $FIREBASE_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "role": "user",
    "content": "What features should we prioritize?"
  }'
```

**Get Chat with Messages**
```bash
curl -H "X-Firebase-Token: $FIREBASE_TOKEN" \
  https://victor-ia-brain-tracker.vercel.app/api/v2/chats/$CHAT_ID
```

### Node.js / JavaScript

**Basic Setup**
```javascript
import { getAuth, signInWithGoogle, getIdToken } from 'firebase/auth';

class BrainTrackerAPI {
  constructor(token) {
    this.token = token;
    this.baseUrl = 'https://victor-ia-brain-tracker.vercel.app/api/v2';
  }

  async request(method, endpoint, body = null) {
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

    const res = await fetch(`${this.baseUrl}${endpoint}`, options);
    
    if (!res.ok) {
      const error = await res.json();
      throw new Error(`API Error: ${error.error} (${res.status})`);
    }

    return res.json();
  }

  // Projects
  async createProject(name, description) {
    return this.request('POST', '/projects', { name, description });
  }

  async listProjects() {
    return this.request('GET', '/projects');
  }

  async getProject(projectId) {
    return this.request('GET', `/projects/${projectId}`);
  }

  async updateProject(projectId, updates) {
    return this.request('PUT', `/projects/${projectId}`, updates);
  }

  async deleteProject(projectId) {
    return this.request('DELETE', `/projects/${projectId}`);
  }

  // Chats
  async createChat(projectId, title, description = '') {
    return this.request('POST', '/chats', {
      project_id: projectId,
      title,
      description
    });
  }

  async listChats(projectId) {
    return this.request('GET', `/chats?project_id=${projectId}`);
  }

  async getChat(chatId) {
    return this.request('GET', `/chats/${chatId}`);
  }

  async sendMessage(chatId, content) {
    return this.request('POST', `/chats/${chatId}/message`, {
      role: 'user',
      content
    });
  }

  async deleteChat(chatId) {
    return this.request('DELETE', `/chats/${chatId}`);
  }

  // Analytics
  async getAnalytics() {
    return this.request('GET', '/analytics/summary');
  }

  // User
  async getCurrentUser() {
    return this.request('GET', '/users/me');
  }

  async updatePreferences(preferences) {
    return this.request('PUT', '/users/me/preferences', preferences);
  }
}

// Usage
async function main() {
  // Step 1: Get Firebase token
  const auth = getAuth();
  await signInWithGoogle();
  const token = await getIdToken(auth.currentUser);

  // Step 2: Create API instance
  const api = new BrainTrackerAPI(token);

  // Step 3: Use API
  try {
    // Create project
    const projectRes = await api.createProject(
      'Q2 Planning',
      'Strategic planning for Q2 2026'
    );
    const projectId = projectRes.data.id;
    console.log('Project created:', projectId);

    // Create chat
    const chatRes = await api.createChat(
      projectId,
      'Initial Strategy'
    );
    const chatId = chatRes.data.id;
    console.log('Chat created:', chatId);

    // Send message
    const msgRes = await api.sendMessage(
      chatId,
      'What should be our top priority this quarter?'
    );
    console.log('Message sent:', msgRes.data.id);

    // Get updated chat
    const chat = await api.getChat(chatId);
    console.log('Chat messages:', chat.data.messages.length);

  } catch (error) {
    console.error('API Error:', error.message);
  }
}

main();
```

**React Hook**
```javascript
import { useEffect, useState } from 'react';
import { getAuth, signInWithGoogle, getIdToken } from 'firebase/auth';

export function useBrainTrackerAPI() {
  const [api, setApi] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const initAPI = async () => {
      try {
        const auth = getAuth();
        await signInWithGoogle();
        const token = await getIdToken(auth.currentUser);
        setApi(new BrainTrackerAPI(token));
      } catch (err) {
        setError(err);
      } finally {
        setLoading(false);
      }
    };

    initAPI();
  }, []);

  return { api, loading, error };
}

// Usage in component
function ProjectList() {
  const { api, loading, error } = useBrainTrackerAPI();
  const [projects, setProjects] = useState([]);

  useEffect(() => {
    if (!api) return;

    api.listProjects()
      .then(res => setProjects(res.data.items))
      .catch(err => console.error(err));
  }, [api]);

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error.message}</div>;

  return (
    <ul>
      {projects.map(p => (
        <li key={p.id}>{p.name} ({p.total_chats} chats)</li>
      ))}
    </ul>
  );
}
```

### Python

```python
import requests
import json
from typing import Optional, Dict, Any

class BrainTrackerAPI:
    def __init__(self, firebase_token: str):
        self.token = firebase_token
        self.base_url = "https://victor-ia-brain-tracker.vercel.app/api/v2"
        self.session = requests.Session()
        self.session.headers.update({
            "X-Firebase-Token": firebase_token,
            "Content-Type": "application/json"
        })

    def _request(self, method: str, endpoint: str, data: Optional[Dict] = None) -> Dict[str, Any]:
        url = f"{self.base_url}{endpoint}"
        
        try:
            if method == "GET":
                response = self.session.get(url)
            elif method == "POST":
                response = self.session.post(url, json=data)
            elif method == "PUT":
                response = self.session.put(url, json=data)
            elif method == "DELETE":
                response = self.session.delete(url)
            else:
                raise ValueError(f"Unsupported method: {method}")
            
            response.raise_for_status()
            return response.json()
        
        except requests.exceptions.RequestException as e:
            raise Exception(f"API Error: {str(e)}")

    # Projects
    def create_project(self, name: str, description: str = "") -> Dict:
        return self._request("POST", "/projects", {
            "name": name,
            "description": description
        })

    def list_projects(self) -> Dict:
        return self._request("GET", "/projects")

    def get_project(self, project_id: str) -> Dict:
        return self._request("GET", f"/projects/{project_id}")

    def update_project(self, project_id: str, **updates) -> Dict:
        return self._request("PUT", f"/projects/{project_id}", updates)

    def delete_project(self, project_id: str) -> Dict:
        return self._request("DELETE", f"/projects/{project_id}")

    # Chats
    def create_chat(self, project_id: str, title: str, description: str = "") -> Dict:
        return self._request("POST", "/chats", {
            "project_id": project_id,
            "title": title,
            "description": description
        })

    def list_chats(self, project_id: str) -> Dict:
        return self._request("GET", f"/chats?project_id={project_id}")

    def get_chat(self, chat_id: str) -> Dict:
        return self._request("GET", f"/chats/{chat_id}")

    def send_message(self, chat_id: str, content: str) -> Dict:
        return self._request("POST", f"/chats/{chat_id}/message", {
            "role": "user",
            "content": content
        })

    def delete_chat(self, chat_id: str) -> Dict:
        return self._request("DELETE", f"/chats/{chat_id}")

    # Analytics
    def get_analytics(self) -> Dict:
        return self._request("GET", "/analytics/summary")

    # Users
    def get_current_user(self) -> Dict:
        return self._request("GET", "/users/me")

    def update_preferences(self, **prefs) -> Dict:
        return self._request("PUT", "/users/me/preferences", prefs)


# Usage
if __name__ == "__main__":
    # Note: You need a valid Firebase token
    # Get it from: firebase.auth().currentUser.getIdToken()
    token = "your_firebase_token_here"
    
    api = BrainTrackerAPI(token)
    
    try:
        # Create project
        project = api.create_project("Python Test", "Testing API from Python")
        project_id = project["data"]["id"]
        print(f"Created project: {project_id}")
        
        # Create chat
        chat = api.create_chat(project_id, "Python Chat")
        chat_id = chat["data"]["id"]
        print(f"Created chat: {chat_id}")
        
        # Send message
        msg = api.send_message(chat_id, "Hello from Python!")
        print(f"Sent message: {msg['data']['id']}")
        
        # List projects
        projects = api.list_projects()
        print(f"Total projects: {len(projects['data']['items'])}")
        
    except Exception as e:
        print(f"Error: {e}")
```

---

## Feature Flags Usage

**Flag Configuration (environment variables)**
```env
NEXT_PUBLIC_FEATURE_DARK_MODE=true
NEXT_PUBLIC_FEATURE_EXPORT_PDF=true
NEXT_PUBLIC_FEATURE_TEAM_COLLAB=false (coming soon)
NEXT_PUBLIC_FEATURE_VOICE_CHAT=false (experimental)
```

**Usage in React**
```typescript
// lib/featureFlags.ts
export const FEATURES = {
  darkMode: process.env.NEXT_PUBLIC_FEATURE_DARK_MODE === 'true',
  exportPDF: process.env.NEXT_PUBLIC_FEATURE_EXPORT_PDF === 'true',
  teamCollab: process.env.NEXT_PUBLIC_FEATURE_TEAM_COLLAB === 'true',
  voiceChat: process.env.NEXT_PUBLIC_FEATURE_VOICE_CHAT === 'true',
};

// Component
import { FEATURES } from '@/lib/featureFlags';

export function ChatExportButton() {
  if (!FEATURES.exportPDF) {
    return null; // Hidden if feature disabled
  }

  return (
    <button onClick={handleExport}>
      Export to PDF
    </button>
  );
}

// With user-level rollout
interface User {
  id: string;
  features: string[]; // User-specific features
}

export function isFeatureEnabled(user: User, feature: string): boolean {
  return user.features.includes(feature);
}

// Usage
if (isFeatureEnabled(currentUser, 'voiceChat')) {
  // Show voice chat UI
}
```

---

## Mobile App Setup

**Firebase Configuration (React Native)**
```typescript
// config/firebase.ts
import { initializeApp } from 'firebase/app';
import { getAuth, initializeAuth, getReactNativePersistence } from 'firebase/auth';
import ReactNativeAsyncStorage from '@react-native-async-storage/async-storage';

const firebaseConfig = {
  apiKey: process.env.EXPO_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.EXPO_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.EXPO_PUBLIC_FIREBASE_APP_ID,
};

const app = initializeApp(firebaseConfig);

// Initialize auth with AsyncStorage for persistence
export const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(ReactNativeAsyncStorage)
});
```

**Offline Mode**
```typescript
// services/offlineSync.ts
import AsyncStorage from '@react-native-async-storage/async-storage';
import NetInfo from '@react-native-community/netinfo';

interface OfflineQueue {
  id: string;
  action: 'createProject' | 'createChat' | 'sendMessage';
  payload: any;
  timestamp: number;
}

class OfflineManager {
  private queue: OfflineQueue[] = [];

  async addToQueue(action: string, payload: any) {
    const item: OfflineQueue = {
      id: Date.now().toString(),
      action: action as any,
      payload,
      timestamp: Date.now()
    };
    
    this.queue.push(item);
    await AsyncStorage.setItem('offlineQueue', JSON.stringify(this.queue));
  }

  async syncQueue() {
    const isConnected = (await NetInfo.fetch()).isConnected;
    if (!isConnected) return;

    const queue = await AsyncStorage.getItem('offlineQueue');
    if (!queue) return;

    const items: OfflineQueue[] = JSON.parse(queue);
    
    for (const item of items) {
      try {
        const api = new BrainTrackerAPI(await getToken());
        
        if (item.action === 'sendMessage') {
          await api.sendMessage(item.payload.chatId, item.payload.content);
        } else if (item.action === 'createChat') {
          await api.createChat(item.payload.projectId, item.payload.title);
        }
        // ... handle other actions
        
        // Remove from queue
        const remaining = items.filter(i => i.id !== item.id);
        await AsyncStorage.setItem('offlineQueue', JSON.stringify(remaining));
      } catch (error) {
        console.error(`Failed to sync ${item.action}:`, error);
        // Keep in queue, retry on next sync
      }
    }
  }
}

export const offlineManager = new OfflineManager();

// Setup sync on app start and when connection restores
NetInfo.addEventListener(state => {
  if (state.isConnected) {
    offlineManager.syncQueue();
  }
});
```

---

## n8n Workflow Integration

**Create Chat on Webhook**
```json
{
  "name": "Create Brain Tracker Chat from Webhook",
  "nodes": [
    {
      "parameters": {
        "path": "/brain-tracker-webhook",
        "responseMode": "onReceived",
        "method": "POST"
      },
      "name": "Webhook",
      "type": "n8n-nodes-base.webhook",
      "typeVersion": 1,
      "position": [250, 300]
    },
    {
      "parameters": {
        "method": "POST",
        "url": "https://victor-ia-brain-tracker.vercel.app/api/v2/chats",
        "authentication": "predefinedCredentialType",
        "nodeCredentialType": "httpHeaderAuth",
        "specifyHeaders": "json",
        "headerParameters": {
          "entries": [
            {
              "name": "X-Firebase-Token",
              "value": "={{$node['Webhook'].json.firebase_token}}"
            }
          ]
        },
        "sendBody": true,
        "bodyParameters": {
          "entries": [
            {
              "name": "project_id",
              "value": "={{$node['Webhook'].json.project_id}}"
            },
            {
              "name": "title",
              "value": "={{$node['Webhook'].json.title}}"
            }
          ]
        }
      },
      "name": "Create Chat",
      "type": "n8n-nodes-base.httpRequest",
      "typeVersion": 4.1,
      "position": [500, 300]
    }
  ],
  "connections": {
    "Webhook": {
      "main": [[{"node": "Create Chat", "branch": 0, "pin": "main"}]]
    }
  }
}
```

**Send Message on Schedule**
```json
{
  "nodes": [
    {
      "parameters": {
        "rule": {
          "interval": [{"recurrence": "days", "value": 1}]
        }
      },
      "name": "Scheduled Message",
      "type": "n8n-nodes-base.cron",
      "typeVersion": 1,
      "position": [250, 300]
    },
    {
      "parameters": {
        "url": "https://victor-ia-brain-tracker.vercel.app/api/v2/chats",
        "method": "GET",
        "authentication": "httpHeaderAuth",
        "headerParameters": {
          "entries": [
            {
              "name": "X-Firebase-Token",
              "value": "={{$env['BRAIN_TRACKER_TOKEN']}}"
            }
          ]
        }
      },
      "name": "Get Recent Chats",
      "type": "n8n-nodes-base.httpRequest",
      "typeVersion": 4.1,
      "position": [500, 300]
    }
  ]
}
```

---

## Error Handling

**Comprehensive Error Handler**
```typescript
// lib/errorHandler.ts
export class APIError extends Error {
  constructor(
    public status: number,
    public code: string,
    message: string,
    public details?: any
  ) {
    super(message);
    this.name = 'APIError';
  }
}

export async function handleAPIError(response: Response) {
  try {
    const data = await response.json();
    throw new APIError(
      response.status,
      data.code || 'UNKNOWN_ERROR',
      data.error || response.statusText,
      data.details
    );
  } catch (e) {
    if (e instanceof APIError) throw e;
    throw new APIError(
      response.status,
      'PARSE_ERROR',
      'Failed to parse error response'
    );
  }
}

export function getErrorMessage(error: any): string {
  if (error instanceof APIError) {
    switch (error.code) {
      case 'UNAUTHORIZED':
        return 'You are not authenticated. Please sign in.';
      case 'FORBIDDEN':
        return 'You do not have permission to access this resource.';
      case 'NOT_FOUND':
        return 'The resource was not found.';
      case 'VALIDATION_ERROR':
        return `Invalid input: ${error.details?.field}`;
      case 'RATE_LIMIT':
        return 'Too many requests. Please wait before trying again.';
      case 'SERVER_ERROR':
        return 'Server error. Please try again later.';
      default:
        return error.message;
    }
  }
  return 'An unexpected error occurred.';
}

// Usage
try {
  const res = await fetch(url);
  if (!res.ok) {
    await handleAPIError(res);
  }
  const data = await res.json();
  // ... use data
} catch (error) {
  const message = getErrorMessage(error);
  showUserNotification(message, 'error');
  logError(error); // Sentry
}
```

---

## Authentication Flows

**Sign In with Google**
```typescript
import { getAuth, signInWithPopup, GoogleAuthProvider, getIdToken } from 'firebase/auth';

export async function signInWithGoogle() {
  const auth = getAuth();
  const provider = new GoogleAuthProvider();
  
  try {
    const result = await signInWithPopup(auth, provider);
    const token = await getIdToken(result.user);
    return { user: result.user, token };
  } catch (error) {
    console.error('Sign in failed:', error);
    throw error;
  }
}
```

**Sign Up with Email**
```typescript
import { getAuth, createUserWithEmailAndPassword, updateProfile } from 'firebase/auth';

export async function signUpWithEmail(email: string, password: string, name: string) {
  const auth = getAuth();
  
  try {
    const result = await createUserWithEmailAndPassword(auth, email, password);
    await updateProfile(result.user, { displayName: name });
    return result.user;
  } catch (error) {
    console.error('Sign up failed:', error);
    throw error;
  }
}
```

---

**Last updated:** 2026-06-07  
**Version:** 2.0

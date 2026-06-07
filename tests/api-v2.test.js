/**
 * API v2 Test Suite
 * Tests for all endpoints: projects, chats, analytics, users
 *
 * Run: npm test
 * Coverage: HTTP status codes, error handling, validation
 */

// Mock data
const VALID_TOKEN = 'eyJhbGciOiJSUzI1NiIsImtpZCI6IjEifQ.eyJ1aWQiOiJ1c2VyXzEyMyIsImVtYWlsIjoidGVzdEB0ZXN0LmNvbSIsImlzcyI6Imh0dHBzOi8vc2VjdXJldG9rZW4uZ29vZ2xlLmNvbS92aWN0b3ItaWEtdHJhY2tlciIsImF1ZCI6InZpY3Rvci1pYS10cmFja2VyIiwiaWF0IjoxNjg2MDAwMDAwLCJleHAiOjE2ODYwMDM2MDB9';
const INVALID_TOKEN = 'invalid.token.here';
const BASE_URL = 'https://victor-ia-brain-tracker.vercel.app/api/v2';

// Test utilities
class TestClient {
  constructor(token) {
    this.token = token;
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

    const response = await fetch(`${BASE_URL}${path}`, options);
    const data = await response.json();

    return {
      status: response.status,
      data,
      headers: Object.fromEntries(response.headers)
    };
  }
}

// Tests
describe('Brain Tracker API v2', () => {
  describe('Health Check', () => {
    test('GET /health should return 200', async () => {
      const response = await fetch(`${BASE_URL}/health`);
      const data = await response.json();

      expect(response.status).toBe(200);
      expect(data.status).toBe('success');
      expect(data.meta.version).toBe('2.0');
    });
  });

  describe('Authentication', () => {
    test('Missing token should return 401', async () => {
      const response = await fetch(`${BASE_URL}/projects`);
      const data = await response.json();

      expect(response.status).toBe(401);
      expect(data.status).toBe('error');
      expect(data.error.code).toBe('UNAUTHORIZED');
    });

    test('Invalid token should return 401', async () => {
      const client = new TestClient(INVALID_TOKEN);
      const result = await client.request('GET', '/projects');

      expect(result.status).toBe(401);
      expect(result.data.error.code).toBe('UNAUTHORIZED');
    });
  });

  describe('Projects API', () => {
    const client = new TestClient(VALID_TOKEN);

    describe('GET /projects', () => {
      test('should return list of projects', async () => {
        const result = await client.request('GET', '/projects');

        expect(result.status).toBe(200);
        expect(result.data.status).toBe('success');
        expect(result.data.data.items).toBeInstanceOf(Array);
        expect(result.data.data.pagination).toBeDefined();
        expect(result.data.data.pagination.page).toBe(1);
        expect(result.data.data.pagination.limit).toBe(10);
      });

      test('should support pagination', async () => {
        const result = await client.request('GET', '/projects?page=2&limit=5');

        expect(result.status).toBe(200);
        expect(result.data.data.pagination.page).toBe(2);
        expect(result.data.data.pagination.limit).toBe(5);
      });

      test('should support sorting', async () => {
        const result = await client.request('GET', '/projects?sort=name&order=asc');

        expect(result.status).toBe(200);
        // Verify items are sorted by name in ascending order
        const items = result.data.data.items;
        for (let i = 1; i < items.length; i++) {
          expect(items[i].name >= items[i - 1].name).toBe(true);
        }
      });

      test('should enforce rate limiting', async () => {
        const result = await client.request('GET', '/projects');

        expect(result.headers['x-ratelimit-limit']).toBe('100');
        expect(result.headers['x-ratelimit-remaining']).toBeDefined();
        expect(result.headers['x-ratelimit-reset']).toBeDefined();
      });
    });

    describe('POST /projects', () => {
      test('should create project with required fields', async () => {
        const result = await client.request('POST', '/projects', {
          name: 'Test Project'
        });

        expect(result.status).toBe(201);
        expect(result.data.status).toBe('success');
        expect(result.data.data.id).toMatch(/^proj_/);
        expect(result.data.data.name).toBe('Test Project');
        expect(result.data.data.icon).toBe('📊');
      });

      test('should create project with all fields', async () => {
        const result = await client.request('POST', '/projects', {
          name: 'Advanced Project',
          description: 'Test description',
          color: '#ff0000',
          icon: '🚀'
        });

        expect(result.status).toBe(201);
        expect(result.data.data.name).toBe('Advanced Project');
        expect(result.data.data.description).toBe('Test description');
        expect(result.data.data.color).toBe('#ff0000');
        expect(result.data.data.icon).toBe('🚀');
      });

      test('should reject empty name', async () => {
        const result = await client.request('POST', '/projects', {
          name: ''
        });

        expect(result.status).toBe(400);
        expect(result.data.error.code).toBe('INVALID_REQUEST');
        expect(result.data.error.message).toContain('name');
      });

      test('should reject missing name', async () => {
        const result = await client.request('POST', '/projects', {
          description: 'No name'
        });

        expect(result.status).toBe(400);
        expect(result.data.error.code).toBe('INVALID_REQUEST');
      });

      test('should reject name > 100 chars', async () => {
        const result = await client.request('POST', '/projects', {
          name: 'x'.repeat(101)
        });

        expect(result.status).toBe(400);
        expect(result.data.error.message).toContain('100');
      });
    });

    describe('GET /projects/:id', () => {
      test('should return single project', async () => {
        const result = await client.request('GET', '/projects/proj_1');

        expect(result.status).toBe(200);
        expect(result.data.status).toBe('success');
        expect(result.data.data.id).toBe('proj_1');
      });

      test('should return 404 for nonexistent project', async () => {
        const result = await client.request('GET', '/projects/nonexistent');

        expect(result.status).toBe(404);
        expect(result.data.error.code).toBe('NOT_FOUND');
      });
    });

    describe('PUT /projects/:id', () => {
      test('should update project name', async () => {
        const result = await client.request('PUT', '/projects/proj_1', {
          name: 'Updated Name'
        });

        expect(result.status).toBe(200);
        expect(result.data.data.name).toBe('Updated Name');
      });

      test('should update multiple fields', async () => {
        const result = await client.request('PUT', '/projects/proj_1', {
          name: 'New Name',
          color: '#0000ff',
          description: 'New description'
        });

        expect(result.status).toBe(200);
        expect(result.data.data.name).toBe('New Name');
        expect(result.data.data.color).toBe('#0000ff');
        expect(result.data.data.description).toBe('New description');
      });

      test('should update timestamp', async () => {
        const result = await client.request('PUT', '/projects/proj_1', {
          name: 'Updated'
        });

        expect(result.status).toBe(200);
        expect(result.data.data.updated_at).toBeDefined();
        expect(new Date(result.data.data.updated_at).getTime()).toBeGreaterThan(0);
      });
    });

    describe('DELETE /projects/:id', () => {
      test('should delete project', async () => {
        const result = await client.request('DELETE', '/projects/proj_to_delete');

        expect(result.status).toBe(200);
        expect(result.data.data.deleted).toBe(true);
      });
    });
  });

  describe('Chats API', () => {
    const client = new TestClient(VALID_TOKEN);

    describe('POST /chats', () => {
      test('should create chat with project_id', async () => {
        const result = await client.request('POST', '/chats', {
          project_id: 'proj_1'
        });

        expect(result.status).toBe(201);
        expect(result.data.data.id).toMatch(/^chat_/);
        expect(result.data.data.project_id).toBe('proj_1');
        expect(result.data.data.message_count).toBe(0);
      });

      test('should create chat with initial message', async () => {
        const result = await client.request('POST', '/chats', {
          project_id: 'proj_1',
          title: 'My Chat',
          initial_message: 'Hello!'
        });

        expect(result.status).toBe(201);
        expect(result.data.data.title).toBe('My Chat');
        expect(result.data.data.message_count).toBe(1);
        expect(result.data.data.tokens_used).toBeGreaterThan(0);
      });

      test('should reject missing project_id', async () => {
        const result = await client.request('POST', '/chats', {
          title: 'No project'
        });

        expect(result.status).toBe(400);
        expect(result.data.error.code).toBe('INVALID_REQUEST');
      });
    });

    describe('GET /chats/:id', () => {
      test('should return chat with messages', async () => {
        const result = await client.request('GET', '/chats/chat_42?include_messages=true');

        expect(result.status).toBe(200);
        expect(result.data.data.messages).toBeInstanceOf(Array);
      });

      test('should return chat without messages', async () => {
        const result = await client.request('GET', '/chats/chat_42?include_messages=false');

        expect(result.status).toBe(200);
        expect(result.data.data.messages).toBeUndefined();
      });
    });

    describe('POST /chats/:id/message', () => {
      test('should send user message', async () => {
        const result = await client.request('POST', '/chats/chat_42/message', {
          role: 'user',
          content: 'Test message'
        });

        expect(result.status).toBe(201);
        expect(result.data.data.role).toBe('user');
        expect(result.data.data.content).toBe('Test message');
        expect(result.data.data.tokens).toBeGreaterThan(0);
      });

      test('should send assistant message', async () => {
        const result = await client.request('POST', '/chats/chat_42/message', {
          role: 'assistant',
          content: 'Response'
        });

        expect(result.status).toBe(201);
        expect(result.data.data.role).toBe('assistant');
      });

      test('should reject empty content', async () => {
        const result = await client.request('POST', '/chats/chat_42/message', {
          role: 'user',
          content: ''
        });

        expect(result.status).toBe(400);
        expect(result.data.error.code).toBe('INVALID_REQUEST');
      });

      test('should reject invalid role', async () => {
        const result = await client.request('POST', '/chats/chat_42/message', {
          role: 'invalid',
          content: 'Test'
        });

        expect(result.status).toBe(400);
        expect(result.data.error.code).toBe('INVALID_REQUEST');
      });
    });
  });

  describe('Analytics API', () => {
    const client = new TestClient(VALID_TOKEN);

    describe('GET /analytics/summary', () => {
      test('should return analytics summary', async () => {
        const result = await client.request('GET', '/analytics/summary');

        expect(result.status).toBe(200);
        expect(result.data.data.total_projects).toBeDefined();
        expect(result.data.data.total_chats).toBeDefined();
        expect(result.data.data.total_tokens_used).toBeDefined();
        expect(result.data.data.usage_percentage).toBeDefined();
      });
    });

    describe('GET /analytics/events', () => {
      test('should return events', async () => {
        const result = await client.request('GET', '/analytics/events');

        expect(result.status).toBe(200);
        expect(result.data.data.period_days).toBe(7);
        expect(result.data.data.events).toBeInstanceOf(Array);
      });

      test('should support custom days parameter', async () => {
        const result = await client.request('GET', '/analytics/events?days=30');

        expect(result.status).toBe(200);
        expect(result.data.data.period_days).toBe(30);
      });
    });
  });

  describe('Users API', () => {
    const client = new TestClient(VALID_TOKEN);

    describe('GET /users/me', () => {
      test('should return current user', async () => {
        const result = await client.request('GET', '/users/me');

        expect(result.status).toBe(200);
        expect(result.data.data.uid).toBeDefined();
        expect(result.data.data.email).toBeDefined();
      });
    });

    describe('PUT /users/me/preferences', () => {
      test('should update preferences', async () => {
        const result = await client.request('PUT', '/users/me/preferences', {
          theme: 'light',
          notifications_enabled: false,
          language: 'es'
        });

        expect(result.status).toBe(200);
        expect(result.data.data.preferences.theme).toBe('light');
        expect(result.data.data.preferences.notifications_enabled).toBe(false);
        expect(result.data.data.preferences.language).toBe('es');
      });
    });
  });

  describe('Error Handling', () => {
    const client = new TestClient(VALID_TOKEN);

    test('should return 405 for unsupported method', async () => {
      const response = await fetch(`${BASE_URL}/projects`, {
        method: 'PATCH',
        headers: { 'X-Firebase-Token': VALID_TOKEN }
      });
      const data = await response.json();

      expect(response.status).toBe(405);
      expect(data.error.code).toBe('METHOD_NOT_ALLOWED');
    });

    test('should return 404 for invalid endpoint', async () => {
      const response = await fetch(`${BASE_URL}/invalid/endpoint`, {
        headers: { 'X-Firebase-Token': VALID_TOKEN }
      });
      const data = await response.json();

      expect(response.status).toBe(404);
      expect(data.error.code).toBe('NOT_FOUND');
    });

    test('error response should have correct format', async () => {
      const result = await client.request('GET', '/projects/invalid');

      expect(result.data.status).toBe('error');
      expect(result.data.error.code).toBeDefined();
      expect(result.data.error.message).toBeDefined();
      expect(result.data.meta.timestamp).toBeDefined();
      expect(result.data.meta.version).toBe('2.0');
    });
  });

  describe('Response Format', () => {
    const client = new TestClient(VALID_TOKEN);

    test('success response should have correct format', async () => {
      const result = await client.request('GET', '/projects');

      expect(result.data.status).toBe('success');
      expect(result.data.data).toBeDefined();
      expect(result.data.meta).toBeDefined();
      expect(result.data.meta.timestamp).toBeDefined();
      expect(result.data.meta.version).toBe('2.0');
    });

    test('timestamp should be valid ISO 8601', async () => {
      const result = await client.request('GET', '/projects');
      const timestamp = new Date(result.data.meta.timestamp);

      expect(timestamp.getTime()).toBeGreaterThan(0);
    });
  });
});

// Test runner
if (typeof describe === 'undefined') {
  console.log('Run tests with Jest:');
  console.log('  npm test');
  console.log('  npm test -- --coverage');
  console.log('  npm test -- --watch');
}

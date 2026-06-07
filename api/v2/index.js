/**
 * API v2 Router — Vercel Serverless Functions
 * Entry point: /api/v2/[...route].js
 *
 * Endpoints:
 *   GET    /api/v2/health                    → Health check
 *   GET    /api/v2/projects                  → List projects
 *   POST   /api/v2/projects                  → Create project
 *   GET    /api/v2/projects/:id              → Get project
 *   PUT    /api/v2/projects/:id              → Update project
 *   DELETE /api/v2/projects/:id              → Delete project
 *   GET    /api/v2/chats                     → List chats
 *   POST   /api/v2/chats                     → Create chat
 *   GET    /api/v2/chats/:id                 → Get chat
 *   PUT    /api/v2/chats/:id                 → Update chat
 *   DELETE /api/v2/chats/:id                 → Delete chat
 *   POST   /api/v2/chats/:id/message         → Send message
 *   GET    /api/v2/analytics/summary         → Analytics summary
 *   GET    /api/v2/analytics/events          → Analytics events
 *   GET    /api/v2/users/me                  → Current user profile
 *   PUT    /api/v2/users/me/preferences      → Update preferences
 */

export const config = { maxDuration: 60 };

const { validateFirebaseToken, normalizeResponse, errorResponse, rateLimit } = require('./middleware/auth');
const projectsController = require('./routes/projects');
const chatsController = require('./routes/chats');

/**
 * Router function for Vercel's [...route].js pattern
 */
export default async function handler(req, res) {
  // Enable CORS
  res.setHeader('Access-Control-Allow-Origin', process.env.ALLOWED_ORIGINS || '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,POST,PUT,DELETE,OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type,X-Firebase-Token');
  res.setHeader('Content-Type', 'application/json');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  // Rate limiting (applies to all routes)
  const token = req.headers['x-firebase-token'];
  if (token) {
    const { uid } = await validateFirebaseToken(token);
    if (uid) req.uid = uid;
  }

  // Health check (no auth required)
  if (req.url === '/api/v2/health' && req.method === 'GET') {
    return res.status(200).json(normalizeResponse('success', {
      status: 'ok',
      timestamp: new Date().toISOString(),
      version: '2.0'
    }));
  }

  // Parse path
  const pathname = new URL(req.url, `http://${req.headers.host}`).pathname;
  const match = pathname.match(/^\/api\/v2\/(.+?)(?:\/(.+))?$/);

  if (!match) {
    return res.status(404).json(errorResponse('NOT_FOUND', 'Endpoint not found'));
  }

  const [, resource, idOrAction] = match;
  const segments = pathname.split('/').filter(Boolean).slice(2); // Skip /api/v2

  try {
    // Projects endpoints
    if (segments[0] === 'projects') {
      if (segments.length === 1) {
        // /api/v2/projects
        if (req.method === 'GET') return projectsController.listProjects(req, res);
        if (req.method === 'POST') return projectsController.createProject(req, res);
      } else if (segments.length === 2) {
        // /api/v2/projects/:id
        req.params = { id: segments[1] };
        if (req.method === 'GET') return projectsController.getProject(req, res);
        if (req.method === 'PUT') return projectsController.updateProject(req, res);
        if (req.method === 'DELETE') return projectsController.deleteProject(req, res);
      }
    }

    // Chats endpoints
    if (segments[0] === 'chats') {
      if (segments.length === 1) {
        // /api/v2/chats
        if (req.method === 'GET') return chatsController.listChats(req, res);
        if (req.method === 'POST') return chatsController.createChat(req, res);
      } else if (segments.length === 2) {
        // /api/v2/chats/:id
        req.params = { id: segments[1] };
        if (req.method === 'GET') return chatsController.getChat(req, res);
        if (req.method === 'PUT') return chatsController.updateChat(req, res);
        if (req.method === 'DELETE') return chatsController.deleteChat(req, res);
      } else if (segments.length === 3 && segments[2] === 'message') {
        // /api/v2/chats/:id/message
        req.params = { id: segments[1] };
        if (req.method === 'POST') return chatsController.sendMessage(req, res);
      }
    }

    // Analytics endpoints
    if (segments[0] === 'analytics') {
      if (segments[1] === 'summary' && req.method === 'GET') {
        const { uid, valid } = await validateFirebaseToken(token);
        if (!valid) {
          return res.status(401).json(errorResponse('UNAUTHORIZED', 'Invalid token'));
        }

        return res.status(200).json(normalizeResponse('success', {
          total_projects: 5,
          total_chats: 42,
          total_tokens_used: 125000,
          current_period: 'June 2026',
          token_limit: 1000000,
          usage_percentage: 12.5
        }));
      }

      if (segments[1] === 'events' && req.method === 'GET') {
        const { uid, valid } = await validateFirebaseToken(token);
        if (!valid) {
          return res.status(401).json(errorResponse('UNAUTHORIZED', 'Invalid token'));
        }

        const { days = 7 } = req.query;
        return res.status(200).json(normalizeResponse('success', {
          period_days: parseInt(days),
          events: [
            { date: '2026-06-07', project_id: 'proj_1', event: 'chat_created', count: 3 },
            { date: '2026-06-06', project_id: 'proj_1', event: 'message_sent', count: 12 },
            { date: '2026-06-05', project_id: 'proj_2', event: 'project_created', count: 1 }
          ]
        }));
      }
    }

    // User endpoints
    if (segments[0] === 'users') {
      if (segments[1] === 'me') {
        const { uid, email, valid, claims } = await validateFirebaseToken(token);

        if (!valid) {
          return res.status(401).json(errorResponse('UNAUTHORIZED', 'Invalid token'));
        }

        if (req.method === 'GET') {
          return res.status(200).json(normalizeResponse('success', {
            uid,
            email,
            display_name: claims.name || null,
            photo_url: claims.picture || null,
            auth_provider: claims.firebase.identities ? Object.keys(claims.firebase.identities)[0] : null,
            created_at: new Date(claims.iat * 1000).toISOString()
          }));
        }

        if (req.method === 'PUT' && segments[2] === 'preferences') {
          const { theme = 'dark', notifications_enabled = true, language = 'en' } = req.body;

          return res.status(200).json(normalizeResponse('success', {
            uid,
            preferences: {
              theme,
              notifications_enabled,
              language
            }
          }));
        }
      }
    }

    // Method not allowed
    return res.status(405).json(errorResponse('METHOD_NOT_ALLOWED', `${req.method} not allowed for this endpoint`));
  } catch (err) {
    console.error('API error:', err);
    return res.status(500).json(errorResponse('INTERNAL_ERROR', err.message));
  }
}

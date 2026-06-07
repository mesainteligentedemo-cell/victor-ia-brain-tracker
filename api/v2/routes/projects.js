/**
 * API v2 — Projects Endpoints
 * GET  /api/v2/projects       — List all projects (paginated)
 * POST /api/v2/projects       — Create new project
 * GET  /api/v2/projects/:id   — Get single project
 * PUT  /api/v2/projects/:id   — Update project
 * DELETE /api/v2/projects/:id — Delete project
 */

const { validateFirebaseToken, normalizeResponse, errorResponse } = require('../middleware/auth');

const projects = new Map(); // In-memory store (replace with DB)
let projectIdCounter = 1;

/**
 * List all projects (GET /api/v2/projects)
 * Query params:
 *   - page: number (default: 1)
 *   - limit: number (default: 10, max: 100)
 *   - sort: created_at | updated_at | name
 *   - order: asc | desc
 */
async function listProjects(req, res) {
  try {
    const token = req.headers['x-firebase-token'];
    const { uid, valid, error } = await validateFirebaseToken(token);

    if (!valid) {
      return res.status(401).json(errorResponse('UNAUTHORIZED', error));
    }

    const { page = 1, limit = 10, sort = 'created_at', order = 'desc' } = req.query;
    const pageNum = Math.max(1, parseInt(page) || 1);
    const limitNum = Math.min(100, Math.max(1, parseInt(limit) || 10));
    const offset = (pageNum - 1) * limitNum;

    // Filter projects by owner (uid)
    const userProjects = Array.from(projects.values()).filter(p => p.owner_id === uid);

    // Sort
    userProjects.sort((a, b) => {
      const aVal = a[sort] || 0;
      const bVal = b[sort] || 0;
      const direction = order === 'asc' ? 1 : -1;
      return (aVal > bVal ? 1 : -1) * direction;
    });

    // Paginate
    const total = userProjects.length;
    const items = userProjects.slice(offset, offset + limitNum);
    const totalPages = Math.ceil(total / limitNum);

    return res.status(200).json(normalizeResponse('success', {
      items,
      pagination: {
        page: pageNum,
        limit: limitNum,
        total,
        total_pages: totalPages
      }
    }));
  } catch (err) {
    return res.status(500).json(errorResponse('INTERNAL_ERROR', err.message));
  }
}

/**
 * Create project (POST /api/v2/projects)
 * Body: { name, description?, color?, icon? }
 */
async function createProject(req, res) {
  try {
    const token = req.headers['x-firebase-token'];
    const { uid, valid, error } = await validateFirebaseToken(token);

    if (!valid) {
      return res.status(401).json(errorResponse('UNAUTHORIZED', error));
    }

    const { name, description = '', color = '#6366f1', icon = '📊' } = req.body;

    if (!name || name.trim().length === 0) {
      return res.status(400).json(errorResponse('INVALID_REQUEST', 'Project name is required'));
    }

    if (name.length > 100) {
      return res.status(400).json(errorResponse('INVALID_REQUEST', 'Project name must be <= 100 chars'));
    }

    const projectId = `proj_${projectIdCounter++}`;
    const now = new Date().toISOString();

    const newProject = {
      id: projectId,
      owner_id: uid,
      name: name.trim(),
      description: description.trim(),
      color,
      icon,
      created_at: now,
      updated_at: now,
      stats: {
        total_chats: 0,
        total_tokens_used: 0,
        last_activity: null
      }
    };

    projects.set(projectId, newProject);

    return res.status(201).json(normalizeResponse('success', newProject));
  } catch (err) {
    return res.status(500).json(errorResponse('INTERNAL_ERROR', err.message));
  }
}

/**
 * Get single project (GET /api/v2/projects/:id)
 */
async function getProject(req, res) {
  try {
    const token = req.headers['x-firebase-token'];
    const { uid, valid, error } = await validateFirebaseToken(token);

    if (!valid) {
      return res.status(401).json(errorResponse('UNAUTHORIZED', error));
    }

    const { id } = req.params;
    const project = projects.get(id);

    if (!project) {
      return res.status(404).json(errorResponse('NOT_FOUND', 'Project not found'));
    }

    if (project.owner_id !== uid) {
      return res.status(403).json(errorResponse('FORBIDDEN', 'You do not have access to this project'));
    }

    return res.status(200).json(normalizeResponse('success', project));
  } catch (err) {
    return res.status(500).json(errorResponse('INTERNAL_ERROR', err.message));
  }
}

/**
 * Update project (PUT /api/v2/projects/:id)
 * Body: { name?, description?, color?, icon? }
 */
async function updateProject(req, res) {
  try {
    const token = req.headers['x-firebase-token'];
    const { uid, valid, error } = await validateFirebaseToken(token);

    if (!valid) {
      return res.status(401).json(errorResponse('UNAUTHORIZED', error));
    }

    const { id } = req.params;
    const project = projects.get(id);

    if (!project) {
      return res.status(404).json(errorResponse('NOT_FOUND', 'Project not found'));
    }

    if (project.owner_id !== uid) {
      return res.status(403).json(errorResponse('FORBIDDEN', 'You do not have access to this project'));
    }

    const { name, description, color, icon } = req.body;

    if (name !== undefined) {
      if (name.trim().length === 0 || name.length > 100) {
        return res.status(400).json(errorResponse('INVALID_REQUEST', 'Invalid project name'));
      }
      project.name = name.trim();
    }

    if (description !== undefined) project.description = description.trim();
    if (color !== undefined) project.color = color;
    if (icon !== undefined) project.icon = icon;

    project.updated_at = new Date().toISOString();
    projects.set(id, project);

    return res.status(200).json(normalizeResponse('success', project));
  } catch (err) {
    return res.status(500).json(errorResponse('INTERNAL_ERROR', err.message));
  }
}

/**
 * Delete project (DELETE /api/v2/projects/:id)
 */
async function deleteProject(req, res) {
  try {
    const token = req.headers['x-firebase-token'];
    const { uid, valid, error } = await validateFirebaseToken(token);

    if (!valid) {
      return res.status(401).json(errorResponse('UNAUTHORIZED', error));
    }

    const { id } = req.params;
    const project = projects.get(id);

    if (!project) {
      return res.status(404).json(errorResponse('NOT_FOUND', 'Project not found'));
    }

    if (project.owner_id !== uid) {
      return res.status(403).json(errorResponse('FORBIDDEN', 'You do not have access to this project'));
    }

    projects.delete(id);

    return res.status(200).json(normalizeResponse('success', { id, deleted: true }));
  } catch (err) {
    return res.status(500).json(errorResponse('INTERNAL_ERROR', err.message));
  }
}

module.exports = {
  listProjects,
  createProject,
  getProject,
  updateProject,
  deleteProject
};

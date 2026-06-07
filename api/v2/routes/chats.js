/**
 * API v2 — Chats Endpoints
 * GET  /api/v2/chats           — List all chats (paginated, filterable)
 * POST /api/v2/chats           — Create new chat
 * GET  /api/v2/chats/:id       — Get single chat with messages
 * PUT  /api/v2/chats/:id       — Update chat metadata
 * DELETE /api/v2/chats/:id     — Delete chat
 * POST /api/v2/chats/:id/message — Send message to chat
 */

const { validateFirebaseToken, normalizeResponse, errorResponse } = require('../middleware/auth');

const chats = new Map();
const messages = new Map();
let chatIdCounter = 1;
let messageIdCounter = 1;

/**
 * List chats (GET /api/v2/chats)
 * Query: page, limit, project_id, sort, order
 */
async function listChats(req, res) {
  try {
    const token = req.headers['x-firebase-token'];
    const { uid, valid, error } = await validateFirebaseToken(token);

    if (!valid) {
      return res.status(401).json(errorResponse('UNAUTHORIZED', error));
    }

    const { page = 1, limit = 20, project_id, sort = 'updated_at', order = 'desc' } = req.query;
    const pageNum = Math.max(1, parseInt(page) || 1);
    const limitNum = Math.min(100, Math.max(1, parseInt(limit) || 20));
    const offset = (pageNum - 1) * limitNum;

    let userChats = Array.from(chats.values()).filter(c => c.owner_id === uid);

    if (project_id) {
      userChats = userChats.filter(c => c.project_id === project_id);
    }

    userChats.sort((a, b) => {
      const aVal = a[sort] || 0;
      const bVal = b[sort] || 0;
      const direction = order === 'asc' ? 1 : -1;
      return (aVal > bVal ? 1 : -1) * direction;
    });

    const total = userChats.length;
    const items = userChats.slice(offset, offset + limitNum);

    return res.status(200).json(normalizeResponse('success', {
      items,
      pagination: {
        page: pageNum,
        limit: limitNum,
        total,
        total_pages: Math.ceil(total / limitNum)
      }
    }));
  } catch (err) {
    return res.status(500).json(errorResponse('INTERNAL_ERROR', err.message));
  }
}

/**
 * Create chat (POST /api/v2/chats)
 * Body: { project_id, title?, initial_message? }
 */
async function createChat(req, res) {
  try {
    const token = req.headers['x-firebase-token'];
    const { uid, valid, error } = await validateFirebaseToken(token);

    if (!valid) {
      return res.status(401).json(errorResponse('UNAUTHORIZED', error));
    }

    const { project_id, title, initial_message } = req.body;

    if (!project_id) {
      return res.status(400).json(errorResponse('INVALID_REQUEST', 'project_id is required'));
    }

    const chatId = `chat_${chatIdCounter++}`;
    const now = new Date().toISOString();

    const newChat = {
      id: chatId,
      owner_id: uid,
      project_id,
      title: title || `Chat ${chatId}`,
      created_at: now,
      updated_at: now,
      message_count: 0,
      tokens_used: 0
    };

    chats.set(chatId, newChat);

    // Initialize message store
    messages.set(chatId, []);

    // If initial message provided, add it
    if (initial_message && initial_message.trim()) {
      const msgId = `msg_${messageIdCounter++}`;
      const msg = {
        id: msgId,
        chat_id: chatId,
        role: 'user',
        content: initial_message.trim(),
        created_at: now,
        tokens: Math.ceil(initial_message.length / 4)
      };
      messages.get(chatId).push(msg);
      newChat.message_count = 1;
      newChat.tokens_used = msg.tokens;
    }

    chats.set(chatId, newChat);

    return res.status(201).json(normalizeResponse('success', newChat));
  } catch (err) {
    return res.status(500).json(errorResponse('INTERNAL_ERROR', err.message));
  }
}

/**
 * Get single chat with messages (GET /api/v2/chats/:id)
 * Query: include_messages=true|false
 */
async function getChat(req, res) {
  try {
    const token = req.headers['x-firebase-token'];
    const { uid, valid, error } = await validateFirebaseToken(token);

    if (!valid) {
      return res.status(401).json(errorResponse('UNAUTHORIZED', error));
    }

    const { id } = req.params;
    const { include_messages = 'true' } = req.query;
    const chat = chats.get(id);

    if (!chat) {
      return res.status(404).json(errorResponse('NOT_FOUND', 'Chat not found'));
    }

    if (chat.owner_id !== uid) {
      return res.status(403).json(errorResponse('FORBIDDEN', 'No access to this chat'));
    }

    const response = { ...chat };

    if (include_messages === 'true') {
      response.messages = messages.get(id) || [];
    }

    return res.status(200).json(normalizeResponse('success', response));
  } catch (err) {
    return res.status(500).json(errorResponse('INTERNAL_ERROR', err.message));
  }
}

/**
 * Update chat metadata (PUT /api/v2/chats/:id)
 * Body: { title? }
 */
async function updateChat(req, res) {
  try {
    const token = req.headers['x-firebase-token'];
    const { uid, valid, error } = await validateFirebaseToken(token);

    if (!valid) {
      return res.status(401).json(errorResponse('UNAUTHORIZED', error));
    }

    const { id } = req.params;
    const chat = chats.get(id);

    if (!chat) {
      return res.status(404).json(errorResponse('NOT_FOUND', 'Chat not found'));
    }

    if (chat.owner_id !== uid) {
      return res.status(403).json(errorResponse('FORBIDDEN', 'No access to this chat'));
    }

    const { title } = req.body;

    if (title !== undefined) {
      if (title.trim().length === 0) {
        return res.status(400).json(errorResponse('INVALID_REQUEST', 'Title cannot be empty'));
      }
      chat.title = title.trim();
    }

    chat.updated_at = new Date().toISOString();
    chats.set(id, chat);

    return res.status(200).json(normalizeResponse('success', chat));
  } catch (err) {
    return res.status(500).json(errorResponse('INTERNAL_ERROR', err.message));
  }
}

/**
 * Delete chat (DELETE /api/v2/chats/:id)
 */
async function deleteChat(req, res) {
  try {
    const token = req.headers['x-firebase-token'];
    const { uid, valid, error } = await validateFirebaseToken(token);

    if (!valid) {
      return res.status(401).json(errorResponse('UNAUTHORIZED', error));
    }

    const { id } = req.params;
    const chat = chats.get(id);

    if (!chat) {
      return res.status(404).json(errorResponse('NOT_FOUND', 'Chat not found'));
    }

    if (chat.owner_id !== uid) {
      return res.status(403).json(errorResponse('FORBIDDEN', 'No access to this chat'));
    }

    chats.delete(id);
    messages.delete(id);

    return res.status(200).json(normalizeResponse('success', { id, deleted: true }));
  } catch (err) {
    return res.status(500).json(errorResponse('INTERNAL_ERROR', err.message));
  }
}

/**
 * Send message to chat (POST /api/v2/chats/:id/message)
 * Body: { role: 'user'|'assistant', content }
 */
async function sendMessage(req, res) {
  try {
    const token = req.headers['x-firebase-token'];
    const { uid, valid, error } = await validateFirebaseToken(token);

    if (!valid) {
      return res.status(401).json(errorResponse('UNAUTHORIZED', error));
    }

    const { id } = req.params;
    const { role = 'user', content } = req.body;

    if (!content || content.trim().length === 0) {
      return res.status(400).json(errorResponse('INVALID_REQUEST', 'Content is required'));
    }

    if (!['user', 'assistant'].includes(role)) {
      return res.status(400).json(errorResponse('INVALID_REQUEST', 'Invalid role'));
    }

    const chat = chats.get(id);

    if (!chat) {
      return res.status(404).json(errorResponse('NOT_FOUND', 'Chat not found'));
    }

    if (chat.owner_id !== uid) {
      return res.status(403).json(errorResponse('FORBIDDEN', 'No access to this chat'));
    }

    const msgId = `msg_${messageIdCounter++}`;
    const now = new Date().toISOString();
    const tokenEstimate = Math.ceil(content.length / 4);

    const message = {
      id: msgId,
      chat_id: id,
      role,
      content: content.trim(),
      created_at: now,
      tokens: tokenEstimate
    };

    messages.get(id).push(message);
    chat.message_count++;
    chat.tokens_used += tokenEstimate;
    chat.updated_at = now;
    chats.set(id, chat);

    return res.status(201).json(normalizeResponse('success', message));
  } catch (err) {
    return res.status(500).json(errorResponse('INTERNAL_ERROR', err.message));
  }
}

module.exports = {
  listChats,
  createChat,
  getChat,
  updateChat,
  deleteChat,
  sendMessage
};

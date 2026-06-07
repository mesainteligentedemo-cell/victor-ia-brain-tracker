/**
 * Vercel Dynamic Routes Handler for API v2
 * This file handles all /api/v2/* requests
 *
 * Directory structure:
 * /api/v2/[...route].js → this file (router)
 * /api/v2/middleware/ → auth, logging, etc
 * /api/v2/routes/ → projects, chats, etc
 */

export const config = { maxDuration: 60 };

// Import the main API handler
import handler from './index.js';

// Vercel will call this for all /api/v2/* routes
export default handler;

/**
 * API v2 — Authentication & Response Middleware
 * - Firebase token validation
 * - Normalized response wrapper
 * - Error handling
 */

const crypto = require('crypto');

const FB_PROJECT_ID = 'victor-ia-tracker';
const certCache = new Map();
let certCacheTime = 0;
const CERT_CACHE_TTL = 3600000; // 1 hour

/**
 * Fetch and cache Google's public certificates
 */
async function getGoogleCerts() {
  const now = Date.now();
  if (certCache.size > 0 && now - certCacheTime < CERT_CACHE_TTL) {
    return Object.fromEntries(certCache);
  }

  try {
    const res = await fetch('https://www.googleapis.com/robot/v1/metadata/x509/securetoken@system.gserviceaccount.com');
    const certs = await res.json();

    certCache.clear();
    Object.entries(certs).forEach(([kid, cert]) => {
      certCache.set(kid, cert);
    });
    certCacheTime = now;

    return certs;
  } catch (err) {
    console.error('Failed to fetch Google certs:', err);
    if (certCache.size === 0) throw err;
    return Object.fromEntries(certCache);
  }
}

/**
 * Validates Firebase ID token
 * @param {string} idToken
 * @returns {Promise<{uid: string|null, email: string|null, valid: boolean, error?: string}>}
 */
async function validateFirebaseToken(idToken) {
  if (!idToken || typeof idToken !== 'string') {
    return { valid: false, error: 'No token provided', uid: null, email: null };
  }

  const parts = idToken.trim().split('.');
  if (parts.length !== 3) {
    return { valid: false, error: 'Invalid token format', uid: null, email: null };
  }

  try {
    // Decode WITHOUT verifying yet
    const header = JSON.parse(Buffer.from(parts[0], 'base64').toString());
    const payload = JSON.parse(Buffer.from(parts[1], 'base64').toString());

    // Validate claims BEFORE signature
    if (!payload.uid) {
      return { valid: false, error: 'Token missing uid', uid: null, email: null };
    }

    if (payload.iss !== `https://securetoken.google.com/${FB_PROJECT_ID}`) {
      return { valid: false, error: 'Invalid issuer', uid: null, email: null };
    }

    if (payload.aud !== FB_PROJECT_ID) {
      return { valid: false, error: 'Invalid audience', uid: null, email: null };
    }

    // Check expiration
    const now = Math.floor(Date.now() / 1000);
    if (payload.exp && payload.exp < now) {
      return { valid: false, error: 'Token expired', uid: null, email: null };
    }

    if (payload.iat && payload.iat > now + 60) {
      return { valid: false, error: 'Token issued in future', uid: null, email: null };
    }

    // Verify signature
    const certs = await getGoogleCerts();
    const keyId = header.kid;

    if (!keyId || !certs[keyId]) {
      return { valid: false, error: 'Signing key not found', uid: null, email: null };
    }

    const pubKey = certs[keyId];
    const message = parts.slice(0, 2).join('.');
    const signature = Buffer.from(parts[2], 'base64');

    const verify = crypto.createVerify('RSA-SHA256');
    verify.update(message);

    if (!verify.verify(pubKey, signature)) {
      return { valid: false, error: 'Signature verification failed', uid: null, email: null };
    }

    // All checks passed
    return {
      valid: true,
      uid: payload.uid,
      email: payload.email || null,
      claims: payload
    };
  } catch (err) {
    console.error('Token validation error:', err);
    return { valid: false, error: err.message, uid: null, email: null };
  }
}

/**
 * Normalize success response
 * {
 *   "status": "success",
 *   "data": {...},
 *   "meta": {
 *     "timestamp": "...",
 *     "version": "2.0"
 *   }
 * }
 */
function normalizeResponse(status, data) {
  return {
    status,
    data,
    meta: {
      timestamp: new Date().toISOString(),
      version: '2.0'
    }
  };
}

/**
 * Error response
 * {
 *   "status": "error",
 *   "error": {
 *     "code": "...",
 *     "message": "...",
 *     "details": {...}
 *   }
 * }
 */
function errorResponse(code, message, details = null) {
  return {
    status: 'error',
    error: {
      code,
      message,
      ...(details && { details })
    },
    meta: {
      timestamp: new Date().toISOString(),
      version: '2.0'
    }
  };
}

/**
 * Rate limiting middleware (100 req/min per user)
 */
const rateLimitStore = new Map();

function rateLimit(req, res, next) {
  const uid = req.uid || 'anonymous';
  const now = Date.now();
  const windowStart = now - 60000; // 1 minute

  let record = rateLimitStore.get(uid);
  if (!record) {
    record = { count: 0, resetAt: now + 60000 };
    rateLimitStore.set(uid, record);
  }

  // Reset if window expired
  if (now > record.resetAt) {
    record.count = 0;
    record.resetAt = now + 60000;
  }

  record.count++;

  res.set('X-RateLimit-Limit', '100');
  res.set('X-RateLimit-Remaining', Math.max(0, 100 - record.count));
  res.set('X-RateLimit-Reset', Math.ceil(record.resetAt / 1000));

  if (record.count > 100) {
    return res.status(429).json(errorResponse(
      'RATE_LIMITED',
      'Too many requests. Max 100 per minute.',
      { reset_at: new Date(record.resetAt).toISOString() }
    ));
  }

  next();
}

module.exports = {
  validateFirebaseToken,
  normalizeResponse,
  errorResponse,
  rateLimit
};

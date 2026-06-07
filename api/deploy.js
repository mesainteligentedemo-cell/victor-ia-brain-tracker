// Proxy: browser → Vercel → Vercel Deployments API
// Requires VERCEL_TOKEN env var set in Vercel project settings
// Firebase authentication enabled

import { initializeApp, cert } from 'firebase-admin/app';
import { getAuth } from 'firebase-admin/auth';

// Initialize Firebase Admin SDK (uses FIREBASE_SERVICE_ACCOUNT_KEY env var)
let firebaseApp;
try {
  if (!firebaseApp) {
    firebaseApp = initializeApp({
      credential: cert(JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT_KEY || '{}')),
    });
  }
} catch (e) {
  console.warn('Firebase not configured:', e.message);
}

/**
 * Verify Firebase ID token and return UID
 * @param {string} token - Firebase ID token from Authorization header
 * @returns {Promise<string|null>} User UID or null if invalid
 */
async function verifyFirebaseToken(token) {
  if (!token || !firebaseApp) return null;

  try {
    const decodedToken = await getAuth(firebaseApp).verifyIdToken(token);
    return decodedToken.uid;
  } catch (e) {
    console.warn('Firebase verification failed:', e.message);
    return null;
  }
}

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  // Extract and verify Firebase token from Authorization header
  const authHeader = req.headers.authorization || '';
  const token = authHeader.replace('Bearer ', '');
  const uid = await verifyFirebaseToken(token);

  if (!uid) {
    return res.status(401).json({
      error: 'Unauthorized - Invalid or missing Firebase token',
      hint: 'auth_failed'
    });
  }

  const vercelToken = process.env.VERCEL_TOKEN;
  if (!vercelToken) {
    return res.status(200).json({
      error: 'VERCEL_TOKEN no configurado en Vercel env vars. Ve a vercel.com/account/tokens para crear uno y luego: vercel env add VERCEL_TOKEN production',
      hint: 'token_missing'
    });
  }

  const { name, html } = req.body;
  if (!name || !html) return res.status(400).json({ error: 'Missing name or html' });

  const slug = name.toLowerCase().replace(/[^a-z0-9]/g, '-').replace(/-+/g, '-').slice(0, 30);

  try {
    const resp = await fetch('https://api.vercel.com/v13/deployments', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${vercelToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        name: slug,
        files: [
          {
            file: 'index.html',
            data: Buffer.from(html).toString('base64'),
            encoding: 'base64',
          }
        ],
        projectSettings: { framework: null },
        target: 'production',
      }),
    });

    const data = await resp.json();

    if (data.url) {
      return res.status(200).json({ success: true, url: 'https://' + data.url, name: slug });
    }
    return res.status(200).json({ error: data.error?.message || JSON.stringify(data).slice(0, 200) });
  } catch (e) {
    return res.status(500).json({ error: e.message });
  }
}

// Registra un sitio desplegado en Firestore → colección 'deployed-sites'
// Llamado automáticamente desde el frontend cuando deploy_html_site tiene éxito

const FB_URL = 'https://firestore.googleapis.com/v1/projects/victor-ia-tracker/databases/(default)/documents';

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  const { name, title, url, description, style, deployedAt } = req.body || {};
  if (!name || !url) return res.status(400).json({ error: 'name and url required' });

  // Auth via Firebase token if provided (optional — falls back to service without auth)
  const idToken = (req.headers['x-firebase-token'] || '').trim();
  const uid = (req.headers['x-user-uid'] || '').trim() || 'anonymous';

  const docId = name + '-' + Date.now();
  const docBody = {
    fields: {
      name: { stringValue: name },
      title: { stringValue: title || name },
      url: { stringValue: url },
      description: { stringValue: (description || '').slice(0, 500) },
      style: { stringValue: style || '' },
      deployedAt: { timestampValue: deployedAt || new Date().toISOString() },
      uid: { stringValue: uid },
      source: { stringValue: 'brain-tracker' },
    }
  };

  try {
    const authHeaders = idToken
      ? { 'Authorization': `Bearer ${idToken}`, 'Content-Type': 'application/json' }
      : { 'Content-Type': 'application/json' };

    // Try authenticated write first; if it fails (no token / rules), still return success
    // so frontend doesn't break — persistence is best-effort
    const r = await fetch(`${FB_URL}/deployed-sites/${docId}`, {
      method: 'PATCH',
      headers: authHeaders,
      body: JSON.stringify(docBody),
    });

    if (r.ok) {
      return res.status(200).json({ success: true, docId });
    }
    // Auth failed — write without token (requires Firestore rules allowing public write,
    // or accept graceful degradation)
    return res.status(200).json({ success: false, reason: 'firestore_auth_required', docId });
  } catch (e) {
    return res.status(200).json({ success: false, reason: e.message });
  }
}

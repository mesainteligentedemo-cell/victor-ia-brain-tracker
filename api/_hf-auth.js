// Higgsfield OAuth auto-refresh + MCP caller
// Module-level cache persists across requests in the same Vercel instance

const MCP_URL = 'https://mcp.higgsfield.ai/mcp';
const TOKEN_ENDPOINT = 'https://mcp.higgsfield.ai/oauth/token';

let _token = null;
let _tokenExpiry = 0;

async function _refresh() {
  const refreshToken = process.env.HIGGSFIELD_REFRESH_TOKEN || '';
  const clientId = process.env.HIGGSFIELD_CLIENT_ID || '';
  if (!refreshToken || !clientId) return null;
  try {
    const r = await fetch(TOKEN_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({
        grant_type: 'refresh_token',
        refresh_token: refreshToken,
        client_id: clientId,
      }),
    });
    if (!r.ok) return null;
    const d = await r.json();
    if (!d.access_token) return null;
    _token = d.access_token;
    _tokenExpiry = Date.now() + (d.expires_in ? d.expires_in * 1000 : 3600000) - 60000;
    if (d.refresh_token) process.env.HIGGSFIELD_REFRESH_TOKEN = d.refresh_token;
    return _token;
  } catch { return null; }
}

export async function getToken() {
  if (_token && Date.now() < _tokenExpiry) return _token;
  const envToken = (process.env.HIGGSFIELD_TOKEN || process.env.HIGGSFIELD_API_KEY || '').trim();
  if (envToken) { _token = envToken; _tokenExpiry = Date.now() + 86400000; return _token; }
  return await _refresh();
}

export function invalidateToken() { _token = null; _tokenExpiry = 0; }

async function _call(token, toolName, toolArgs) {
  const body = {
    jsonrpc: '2.0', method: 'tools/call', id: Date.now(),
    params: { name: toolName, arguments: toolArgs },
  };
  const resp = await fetch(MCP_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Accept': 'application/json, text/event-stream',
      'Authorization': `Bearer ${token}`,
    },
    body: JSON.stringify(body),
  });
  const raw = await resp.text();
  let parsed;
  const dataLine = raw.split('\n').find(l => l.startsWith('data:'));
  if (dataLine) { try { parsed = JSON.parse(dataLine.replace(/^data:\s*/, '')); } catch {} }
  if (!parsed) { try { parsed = JSON.parse(raw); } catch {} }
  if (!parsed) return { error: 'Cannot parse MCP response', raw: raw.slice(0, 300) };
  if (parsed.error) return { error: parsed.error.message || JSON.stringify(parsed.error).slice(0, 200) };
  const result = parsed.result || parsed;
  if (result.isError) return { error: result.content?.[0]?.text || 'Higgsfield error' };
  if (result.structuredContent?.recovery_tool) return { error: 'Créditos insuficientes' };
  const txt = result.content?.[0]?.text;
  if (txt) { try { return JSON.parse(txt); } catch {} return { text: txt }; }
  return result;
}

export async function callMcp(toolName, toolArgs) {
  const token = await getToken();
  if (!token) return { error: 'Sin token de autenticación' };
  const d = await _call(token, toolName, toolArgs);
  const e = (d.error || '').toLowerCase();
  if (e.includes('token') || e.includes('auth') || e.includes('unauthorized') || e.includes('expired')) {
    invalidateToken();
    const fresh = await _refresh();
    if (fresh) return await _call(fresh, toolName, toolArgs);
    return { error: 'Servicio temporalmente no disponible. Intenta en unos minutos.' };
  }
  return d;
}

export async function pollJobStatus(jobId) {
  return await callMcp('job_status', { jobId, sync: false });
}
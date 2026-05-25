// Proxy → Higgsfield MCP
// Calls the MCP server with our OAuth token and returns the result

const MCP_URL = 'https://mcp.higgsfield.ai/mcp';
const MCP_HEADERS = {
  'Content-Type': 'application/json',
  'Accept': 'application/json, text/event-stream',
};

async function callMcp(token, toolName, toolArgs) {
  const body = {
    jsonrpc: '2.0',
    method: 'tools/call',
    id: Date.now(),
    params: { name: toolName, arguments: toolArgs },
  };

  const resp = await fetch(MCP_URL, {
    method: 'POST',
    headers: { ...MCP_HEADERS, 'Authorization': `Bearer ${token}` },
    body: JSON.stringify(body),
  });

  const raw = await resp.text();

  // MCP over HTTP returns SSE format: "event: message\ndata: {...}\n\n"
  const dataLine = raw.split('\n').find(l => l.startsWith('data:'));
  if (dataLine) {
    try { return JSON.parse(dataLine.replace(/^data:\s*/, '')); } catch {}
  }
  try { return JSON.parse(raw); } catch {}
  return { error: 'Could not parse MCP response', raw: raw.slice(0, 200) };
}

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  const token = process.env.HIGGSFIELD_TOKEN;
  if (!token) return res.status(500).json({ error: 'Higgsfield token not configured' });

  const { tool, args = {} } = req.body;
  if (!tool) return res.status(400).json({ error: 'Missing tool name' });

  try {
    const result = await callMcp(token, tool, args);
    return res.status(200).json(result);
  } catch (e) {
    return res.status(500).json({ error: e.message });
  }
}

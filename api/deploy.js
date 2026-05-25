// Proxy: browser → Vercel → Vercel Deployments API
// Requires VERCEL_TOKEN env var set in Vercel project settings

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  const token = process.env.VERCEL_TOKEN;
  if (!token) {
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
        'Authorization': `Bearer ${token}`,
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

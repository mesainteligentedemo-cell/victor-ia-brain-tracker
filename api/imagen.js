// Google AI Image Generation — Nano Banana (Gemini) + Imagen 3 fallback
// Requires GEMINI_API_KEY env var

export const config = { maxDuration: 60 };

const BASE = 'https://generativelanguage.googleapis.com/v1beta';

// Nano Banana = Gemini image generation models (use generateContent endpoint)
const GEMINI_IMAGE_MODELS = {
  'nano-banana':      'gemini-3.1-flash-image-preview',  // Nano Banana 2 — latest
  'nano-banana-2':    'gemini-3.1-flash-image-preview',
  'nano-banana-pro':  'gemini-3-pro-image-preview',      // Nano Banana Pro
  'nano-banana-fast': 'gemini-2.5-flash-image',          // Nano Banana (fast)
};

// Imagen models (use predict endpoint)
const IMAGEN_MAP = {
  'imagen3':       'imagen-3.0-generate-002',
  'imagen3-fast':  'imagen-3.0-fast-generate-001',
  'imagen4':       'imagen-4.0-generate-001',
  'imagen4-ultra': 'imagen-4.0-ultra-generate-001',
  'imagen4-fast':  'imagen-4.0-fast-generate-001',
};

const SIZE_MAP = { '1K': '1024x1024', '2K': '2048x2048', '4K': '4096x4096' };

const CREDITS = {
  'nano-banana':     { '1K': 8,  '2K': 18, '4K': 35 },
  'nano-banana-2':   { '1K': 8,  '2K': 18, '4K': 35 },
  'nano-banana-pro': { '1K': 15, '2K': 30, '4K': 60 },
  'nano-banana-fast':{ '1K': 5,  '2K': 10, '4K': 20 },
  'imagen3':         { '1K': 12, '2K': 25, '4K': 50 },
  'imagen3-fast':    { '1K': 5,  '2K': 10, '4K': 20 },
};

async function callGeminiImage(prompt, modelId, key) {
  const r = await fetch(
    `${BASE}/models/${modelId}:generateContent?key=${key}`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: { responseModalities: ['TEXT', 'IMAGE'] },
      }),
    }
  );
  const data = await r.json();
  if (data.error) throw new Error(data.error.message || JSON.stringify(data.error));
  const parts = data.candidates?.[0]?.content?.parts || [];
  const imgPart = parts.find(p => p.inlineData);
  if (!imgPart) throw new Error('Sin imagen en respuesta Gemini: ' + JSON.stringify(data).slice(0, 200));
  return { image: imgPart.inlineData.data, mimeType: imgPart.inlineData.mimeType || 'image/png' };
}

async function callImagenPredict(prompt, modelId, aspectRatio, key) {
  const r = await fetch(`${BASE}/models/${modelId}:predict?key=${key}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      instances: [{ prompt }],
      parameters: {
        sampleCount: 1,
        aspectRatio: aspectRatio || '1:1',
        safetyFilterLevel: 'block_some',
        personGeneration: 'allow_adult',
        addWatermark: false,
      },
    }),
  });
  const data = await r.json();
  if (data.error) throw new Error(data.error.message || JSON.stringify(data.error));
  const pred = data.predictions?.[0];
  if (!pred?.bytesBase64Encoded) throw new Error('Sin imagen en respuesta Imagen: ' + JSON.stringify(data).slice(0, 200));
  return { image: pred.bytesBase64Encoded, mimeType: pred.mimeType || 'image/png' };
}

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  const key = process.env.GEMINI_API_KEY;
  if (!key) return res.status(500).json({ error: 'GEMINI_API_KEY no configurado' });

  let { prompt, model = 'nano-banana', quality = '1K', aspectRatio = '1:1', negativePrompt } = req.body;
  if (!prompt) return res.status(400).json({ error: 'prompt requerido' });

  // Quality hint injection
  if (quality === '2K') prompt += ', high resolution, highly detailed';
  if (quality === '4K') prompt += ', ultra detailed, 4K resolution, photorealistic, sharp';

  try {
    let result;

    // Imagen 3 path (predict endpoint)
    if (IMAGEN_MAP[model]) {
      result = await callImagenPredict(prompt, IMAGEN_MAP[model], aspectRatio, key);
    } else {
      // Nano Banana / Gemini path (generateContent endpoint)
      const modelId = GEMINI_IMAGE_MODELS[model] || GEMINI_IMAGE_MODELS['nano-banana'];
      result = await callGeminiImage(prompt, modelId, key);
    }

    return res.status(200).json({
      image: result.image,
      mimeType: result.mimeType,
      model,
      quality,
    });
  } catch (e) {
    return res.status(200).json({ error: e.message });
  }
}

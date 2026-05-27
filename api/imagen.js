// Google AI Image Generation — Nano Banana (Gemini) + Imagen 3 fallback
// Requires GEMINI_API_KEY from Google AI Studio (aistudio.google.com/app/apikey)

export const config = { maxDuration: 60 };

const BASE = 'https://generativelanguage.googleapis.com/v1beta';

const GEMINI_IMAGE_MODELS = {
  'nano-banana':      'gemini-3.1-flash-image-preview',
  'nano-banana-2':    'gemini-3.1-flash-image-preview',
  'nano-banana-pro':  'gemini-3.1-flash-image-preview',
  'nano-banana-fast': 'gemini-2.5-flash-image',
};

const IMAGEN_MAP = {
  'imagen3':       'imagen-3.0-generate-002',
  'imagen3-fast':  'imagen-3.0-fast-generate-001',
  'imagen4':       'imagen-3.0-generate-002',
  'imagen4-ultra': 'imagen-3.0-generate-002',
  'imagen4-fast':  'imagen-3.0-fast-generate-001',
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

  let { prompt, model = 'nano-banana', quality = '1K', aspectRatio = '1:1' } = req.body;
  if (!prompt) return res.status(400).json({ error: 'prompt requerido' });

  if (quality === '2K') prompt += ', high resolution, highly detailed';
  if (quality === '4K') prompt += ', ultra detailed, 4K resolution, photorealistic, sharp';

  try {
    let result;
    if (IMAGEN_MAP[model]) {
      result = await callImagenPredict(prompt, IMAGEN_MAP[model], aspectRatio, key);
    } else {
      const modelId = GEMINI_IMAGE_MODELS[model] || GEMINI_IMAGE_MODELS['nano-banana'];
      result = await callGeminiImage(prompt, modelId, key);
    }
    return res.status(200).json({ image: result.image, mimeType: result.mimeType, model, quality });
  } catch (e) {
    return res.status(200).json({ error: e.message });
  }
}
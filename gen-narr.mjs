import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const API_KEY = 'sk_87d5a7899d6c489c94232248c4880a0c4fe317adb3701e67';
const VOICE_ID = 'iDEmt5MnqUotdwCIVplo';
const MODEL_ID = 'eleven_multilingual_v2';
const OUTPUT_DIR = __dirname;

const VOICE_SETTINGS = {
  stability: 0.40,
  similarity_boost: 0.78,
  style: 0.30,
  use_speaker_boost: true
};

const SCRIPTS = [
  { id: '01', text: 'Victor IA Brain Tracker. El sistema nervioso central de tu agencia digital.' },
  { id: '02', text: 'Tu negocio genera ruido. Clientes sin seguimiento, proyectos que nadie controla, horas que nunca facturas, finanzas opacas, inteligencia artificial dispersa. Estás dejando dinero sobre la mesa. Todos. Los. Días.' },
  { id: '03', text: 'Brain Tracker es la solución: un solo lugar, todo centralizado, todo bajo control, siempre.' },
  { id: '04', text: 'Tu negocio de un vistazo. Siete clientes activos, doce proyectos, diez agentes de inteligencia artificial, cuarenta y siete horas trackeadas. Todo en tiempo real.' },
  { id: '05', text: 'Más de diez agentes especializados al instante: Director Creativo, CEO, Dirección de Marketing, y seis más, todos impulsados por Claude Sonnet.' },
  { id: '06', text: 'Del brief a la entrega sin perder el hilo. Seabird Ocean Resort, Influence IA Awards, Costa Negra. Cada proyecto en su lugar, con su estado y avance visible.' },
  { id: '07', text: 'De prospecto a cliente cerrado. CRM inteligente con tracking automático, alertas de seguimiento, y nunca más pierdes un negocio por falta de atención.' },
  { id: '08', text: 'Cada minuto cuenta. Veinticuatro horas registradas esta semana, sesenta y ocho mil quinientos pesos facturados. Tus horas de trabajo, siempre visibles.' },
  { id: '09', text: 'Studio creativo completo: web builder, voice studio, copy engine, video con inteligencia artificial, generación de código y presentaciones que cierran negocios. Todo en uno.' },
  { id: '10', text: 'Control financiero total. Veintisiete mil pesos por cobrar, doscientos ochenta y ocho mil en egresos. Claridad absoluta sobre tu dinero.' },
  { id: '11', text: 'Laser Preview: genera sitios web completos en tiempo real, frente a tu cliente, sin espera, con animaciones que impresionan desde el primer segundo.' },
  { id: '12', text: 'Siempre contigo. iOS, Android, macOS y Windows. Tu agencia en el bolsillo, donde quieras que estés.' },
  { id: '13', text: 'El futuro de las agencias digitales ya llegó. Brain Tracker: el sistema que te da ventaja. ¿Sigues esperando, o te unes ahora? Solicita tu acceso hoy.' }
];

async function generateNarration(slide) {
  const url = `https://api.elevenlabs.io/v1/text-to-speech/${VOICE_ID}`;
  const outputPath = path.join(OUTPUT_DIR, `narr-${slide.id}.mp3`);

  const response = await fetch(url, {
    method: 'POST',
    headers: {
      'xi-api-key': API_KEY,
      'Content-Type': 'application/json',
      'Accept': 'audio/mpeg'
    },
    body: JSON.stringify({
      model_id: MODEL_ID,
      text: slide.text,
      voice_settings: VOICE_SETTINGS
    })
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`narr-${slide.id}: HTTP ${response.status} — ${errorText}`);
  }

  const arrayBuffer = await response.arrayBuffer();
  const buffer = Buffer.from(arrayBuffer);
  fs.writeFileSync(outputPath, buffer);

  const stats = fs.statSync(outputPath);
  return { id: slide.id, path: outputPath, size: stats.size };
}

// Generate in batches to stay under the 10 concurrent requests limit
async function generateBatched(scripts, batchSize = 8) {
  const results = [];
  for (let i = 0; i < scripts.length; i += batchSize) {
    const batch = scripts.slice(i, i + batchSize);
    const batchResults = await Promise.allSettled(batch.map(slide => generateNarration(slide)));
    results.push(...batchResults);
    if (i + batchSize < scripts.length) {
      // Small pause between batches to be safe
      await new Promise(r => setTimeout(r, 500));
    }
  }
  return results;
}

async function main() {
  // Check which files already exist and skip them
  const pending = SCRIPTS.filter(slide => {
    const outputPath = path.join(OUTPUT_DIR, `narr-${slide.id}.mp3`);
    return !fs.existsSync(outputPath);
  });

  if (pending.length === 0) {
    console.log('All files already exist. Reporting sizes:');
  } else {
    console.log(`Generating ${pending.length} narration file(s) (batched, max 8 concurrent)...`);
    console.log(`Output directory: ${OUTPUT_DIR}\n`);
    await generateBatched(pending, 8);
  }

  console.log('\n--- FINAL FILE SIZES ---');
  let successCount = 0;
  let failCount = 0;

  for (const slide of SCRIPTS) {
    const filePath = path.join(OUTPUT_DIR, `narr-${slide.id}.mp3`);
    if (fs.existsSync(filePath)) {
      const stats = fs.statSync(filePath);
      const kb = (stats.size / 1024).toFixed(1);
      console.log(`narr-${slide.id}.mp3  ${kb} KB  (${stats.size} bytes)`);
      successCount++;
    } else {
      console.error(`MISSING: narr-${slide.id}.mp3`);
      failCount++;
    }
  }

  console.log(`\nDone: ${successCount} present, ${failCount} missing.`);
}

main().catch(err => {
  console.error('Fatal error:', err);
  process.exit(1);
});

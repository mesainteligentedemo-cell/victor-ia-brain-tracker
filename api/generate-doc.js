// Generates web4.0 quality HTML docs. Streams NDJSON progress events.
// Model chain: Claude Sonnet 4.6 → Claude 3.5 → Haiku → Gemini 2.5 Flash → Gemini 1.5
// Auth: Firebase token validation (middleware)

export const config = { maxDuration: 120 };

// Verify Firebase ID token and return UID
async function verifyFirebaseToken(authHeader) {
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return null;
  }

  const token = authHeader.slice(7);
  const FIREBASE_API_KEY = process.env.NEXT_PUBLIC_FIREBASE_API_KEY || process.env.FIREBASE_API_KEY;

  if (!FIREBASE_API_KEY) {
    console.warn('⚠️ FIREBASE_API_KEY not configured');
    return null;
  }

  try {
    const resp = await fetch(
      `https://identitytoolkit.googleapis.com/v1/accounts:lookup?key=${FIREBASE_API_KEY}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ idToken: token }),
      }
    );

    const data = await resp.json();

    if (data?.users?.[0]?.localId) {
      return data.users[0].localId;
    }

    return null;
  } catch (e) {
    console.error('Firebase verification error:', e.message);
    return null;
  }
}

const OR_URL = 'https://openrouter.ai/api/v1/chat/completions';
const CHUNK_SIZE = 8; // slides per API call — prevents output token overflow

// HTML generation IS code — gpt-5.3-codex leads (user confirmed on OpenRouter)
const MODELS = [
  'openai/gpt-5.3-codex',
  'anthropic/claude-sonnet-4.6',
  'anthropic/claude-3.5-sonnet-20241022',
  'anthropic/claude-haiku-4.5',
  'google/gemini-2.5-flash-preview',
  'google/gemini-flash-1.5',
];

const MODEL_LABELS = {
  'openai/gpt-5.3-codex':                 'Codex 5.3 ⚡',
  'anthropic/claude-sonnet-4.6':           'Claude Sonnet 4.6',
  'anthropic/claude-3.5-sonnet-20241022':  'Claude 3.5 Sonnet',
  'anthropic/claude-haiku-4.5':            'Claude Haiku 4.5',
  'google/gemini-2.5-flash-preview':       'Gemini 2.5 Flash',
  'google/gemini-flash-1.5':               'Gemini Flash 1.5',
};

function buildSlidePlan(type, slideCount) {
  const n = Math.max(1, Math.min(25, slideCount || 8));

  const pools = {
    propuesta: [
      'Portada','Quienes Somos','El Desafio','Nuestra Solucion',
      'Servicios y Entregables','Metodologia de Trabajo','Equipo Asignado','Cronograma',
      'Inversion y Precios','P&L Analisis de Retorno','Urgencia Oferta Especial',
      'Proximos Pasos','Contacto y CTA',
      'Casos de Exito','Testimoniales','Portfolio Relevante',
      'Garantias y Soporte','Tecnologia Utilizada','Preguntas Frecuentes',
      'Diferenciadores Clave','Alianzas Estrategicas','Reconocimientos',
      'Proceso Detallado','Soporte Post-entrega','Vision a Futuro',
    ],
    cotizacion: [
      'Portada','Resumen Ejecutivo','Alcance del Proyecto','Desglose de Servicios',
      'Cronograma de Entrega','Tabla de Inversion','Terminos y Condiciones',
      'P&L Analisis de Retorno','Urgencia Validez de Oferta','Contacto y CTA',
      'Casos de Exito','Garantias','Proceso de Trabajo','Equipo',
      'Metodologia','Tecnologia Utilizada','Diferenciadores',
      'Testimoniales','Portfolio','FAQ','Soporte','Alianzas',
      'Reconocimientos','Proximos Pasos','Vision',
    ],
    presupuesto: [
      'Portada','Resumen Ejecutivo','Alcance','Desglose de Costos',
      'Cronograma de Pagos','Entregables','Garantias','P&L Analisis de Retorno',
      'Vigencia y Condiciones','Terminos','Contacto y CTA',
      'Casos de Exito','Metodologia','Equipo','Proceso',
      'Tecnologia','Soporte','FAQ','Diferenciadores','Portfolio',
      'Testimoniales','Alianzas','Reconocimientos','Proximos Pasos','Vision',
    ],
    presentacion: [
      'Portada','Agenda','Contexto del Mercado','Objetivo Principal',
      'Estrategia','Plan de Accion','Metricas Clave','Casos de Exito',
      'Cronograma','Inversion','P&L y Proyecciones','Conclusiones','Proximos Pasos',
      'Equipo','Metodologia','Analisis FODA','Competencia',
      'Benchmarks','Tecnologia','Casos de Uso','Impacto Esperado',
      'Riesgos y Mitigacion','Alianzas','Vision a Futuro','Contacto',
    ],
    pitch: [
      'Portada','El Problema','La Solucion','Tamano de Mercado TAM SAM SOM',
      'Producto y Demo','Modelo de Negocio','Traccion y Validacion',
      'Equipo Fundador','Competencia','Proyecciones Financieras',
      'P&L Analisis de Retorno','El Ask La Inversion','Vision a 5 Anos',
      'Por Que Ahora','Roadmap del Producto','Canales de Distribucion',
      'Unit Economics','Clientes y Usuarios','Reconocimientos y Awards',
      'Partners Estrategicos','Tecnologia Propietaria','Barreras de Entrada',
      'Impacto Social','Exit Strategy','Contacto',
    ],
    reporte: [
      'Portada','Resumen Ejecutivo','Metodologia','Hallazgos Principales',
      'Analisis de Datos','Benchmarks del Sector','Oportunidades Identificadas',
      'Riesgos','Recomendaciones','P&L e Impacto Proyectado',
      'Plan de Accion','Conclusion','Proximos Pasos',
      'Metricas Detalladas','Comparativa Historica','Proyecciones',
      'Segmentacion','Tendencias del Mercado','Casos Comparativos',
      'KPIs por Area','Analisis de Competencia','Cronograma de Implementacion',
      'Equipo Responsable','Budget Requerido','Apendice',
    ],
    briefing: [
      'Portada','Contexto del Brief','Objetivo de Comunicacion','Target y Audiencia',
      'Mensajes Clave','Tono y Estilo','Presupuesto','Cronograma',
      'Entregables','Contacto y Aprobaciones',
      'Benchmarks Creativos','Referencias Visuales','Canales de Distribucion',
      'KPIs de la Campana','Restricciones y Mandatorios','Analisis de Competencia',
      'Insights del Target','Propuesta de Valor','Proceso de Revision',
      'Legales y Derechos','Equipo Creativo Asignado','Post-campana Medicion',
      'Aprendizajes Previos','Calendario Editorial','Flujo de Aprobaciones',
    ],
    contrato: [
      'Portada','Partes Involucradas','Definiciones','Alcance de Servicios',
      'Obligaciones del Contratante','Obligaciones del Contratado','Precios y Forma de Pago',
      'Calendario de Entregas','Propiedad Intelectual','Confidencialidad',
      'Limitacion de Responsabilidad','Terminacion del Contrato','Resolucion de Disputas',
      'Ley Aplicable y Jurisdiccion','Modificaciones al Contrato','Notificaciones',
      'Cesion de Derechos','Fuerza Mayor','Disposiciones Generales','Firmas',
      'Anexo A Servicios Detallados','Anexo B Tabla de Precios',
      'Anexo C Cronograma','Anexo D Entregables y Metricas','Anexo E SLA',
    ],
    auditoria: [
      'Portada','Resumen Ejecutivo','Metodologia de Auditoria','Estado Actual',
      'Hallazgos Criticos','Hallazgos de Mediano Impacto','Hallazgos de Bajo Impacto',
      'Analisis de Brechas','Priorizacion de Issues','Plan de Mejora',
      'P&L del Impacto','Cronograma de Implementacion','KPIs de Exito',
      'Quick Wins Accion Inmediata','Mejoras de Mediano Plazo','Mejoras de Largo Plazo',
      'Riesgos si No se Actua','Recursos Necesarios','Responsables',
      'Hitos Clave','Budget Estimado','ROI Esperado','Benchmarks del Sector',
      'Conclusiones','Proximos Pasos',
    ],
  };

  const pool = pools[type] || pools.presentacion;
  if (n >= pool.length) return pool;
  if (n === 1) return [pool[0]];

  const ALWAYS = new Set([0, pool.length - 1]);
  pool.forEach((s, i) => { if (/p&l|roi|urgencia|inversion|ask/i.test(s)) ALWAYS.add(i); });

  const alwaysArr = [...ALWAYS].sort((a, b) => a - b);
  const fill = pool.map((_, i) => i).filter(i => !ALWAYS.has(i));
  const needed = n - alwaysArr.length;
  const selected = new Set([...alwaysArr, ...fill.slice(0, Math.max(0, needed))]);

  return pool.filter((_, i) => selected.has(i)).slice(0, n);
}

function hexToRgb(hex) {
  const c = (hex || '').replace('#', '');
  if (c.length !== 6) return '59,130,246';
  return [parseInt(c.slice(0,2),16), parseInt(c.slice(2,4),16), parseInt(c.slice(4,6),16)].join(',');
}

async function safeFetch(url, options) {
  const { body, ...rest } = options;
  const bodyBytes = typeof body === 'string' ? new TextEncoder().encode(body) : body;
  return fetch(url, { ...rest, body: bodyBytes });
}

// Try every model. Returns { content, model }. Throws on hard failure.
async function callModel(messages, key) {
  let lastErr = 'Sin respuesta del servidor';
  for (const model of MODELS) {
    try {
      const maxTok = model.includes('codex') ? 32000
        : (model.includes('haiku') || model.includes('flash')) ? 8192
        : 16000;
      const r = await safeFetch(OR_URL, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${key}`,
          'Content-Type': 'application/json',
          'HTTP-Referer': 'https://victor-ia-brain-tracker.vercel.app',
          'X-Title': 'Victor IA DocGen',
        },
        body: JSON.stringify({ model, max_tokens: maxTok, messages }),
      });

      let d;
      try { d = await r.json(); } catch (_) { lastErr = `HTTP ${r.status} no JSON`; continue; }

      if (d?.error) {
        const msg = typeof d.error === 'string' ? d.error : (d.error?.message || JSON.stringify(d.error).slice(0, 200));
        lastErr = msg;
        if (/unauthorized|invalid.*api.*key|api.*key.*invalid/i.test(msg)) throw new Error('AUTH:' + msg);
        continue;
      }

      if (!r.ok) { lastErr = `HTTP ${r.status}`; continue; }

      const content = d?.choices?.[0]?.message?.content;
      if (!content) { lastErr = 'Respuesta vacia: ' + model; continue; }

      return { content, model };
    } catch (e) {
      if (e.message?.startsWith('AUTH:')) throw e;
      lastErr = e.message || String(e);
      if (/ENOTFOUND|ECONNREFUSED|ETIMEDOUT/i.test(lastErr)) throw e;
    }
  }
  throw new Error(lastErr);
}

function cleanHtml(raw) {
  return raw
    .replace(/^```html\s*/i, '')
    .replace(/^```\s*/, '')
    .replace(/\s*```$/, '')
    .trim();
}

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  // ── Firebase authentication ──
  const uid = await verifyFirebaseToken(req.headers.authorization);
  if (!uid) {
    return res.status(401).json({ error: 'Unauthorized: invalid or missing Firebase token' });
  }

  const {
    type        = 'documento',
    title       = 'Documento',
    subtitle    = '',
    description = '',
    client      = '',
    brand_color = '#3B82F6',
    style       = 'luxury_dark',
    format      = 'a4_landscape',
    lang        = 'es_mx',
    fx          = ['hover', 'fade'],
    slide_count = 8,
    references  = [],
  } = req.body || {};

  const key = process.env.OPENROUTER_API_KEY || process.env.ANTHROPIC_API_KEY;
  if (!key) return res.status(500).json({ error: 'No API key configured' });

  // ── Start streaming response (writeHead forces immediate flush on Vercel) ──
  res.writeHead(200, {
    'Content-Type':      'application/x-ndjson; charset=utf-8',
    'Cache-Control':     'no-cache, no-transform',
    'Transfer-Encoding': 'chunked',
    'X-Accel-Buffering': 'no',
    'Connection':        'keep-alive',
  });

  function emit(obj) {
    try { res.write(JSON.stringify(obj) + '\n'); } catch (_) {}
  }

  const today      = new Date();
  const expDate    = new Date(today); expDate.setDate(today.getDate() + 30);
  const urgDate    = new Date(today.getTime() + 7 * 86400000);
  const fmtDate    = d => `${d.getDate()}/${d.getMonth()+1}/${d.getFullYear()}`;
  const todayStr   = fmtDate(today);
  const expiryStr  = fmtDate(expDate);
  const urgencyStr = fmtDate(urgDate);

  const isProposal = /cotizacion|propuesta|presupuesto|precio|tarifa|quote|budget/i.test(type + description);
  const n = Math.max(1, Math.min(25, Number(slide_count) || 8));

  const slidePlan = buildSlidePlan(type, n);

  const styleMap = {
    luxury_dark:  { bg:'#080808', bg2:'#0E0E0E', t1:'#F8F7F5', t2:'rgba(248,247,245,0.65)', b:'rgba(255,255,255,0.08)', mode:'dark'  },
    luxury_light: { bg:'#FAFAFA', bg2:'#FFFFFF',  t1:'#111111', t2:'rgba(17,17,17,0.65)',     b:'rgba(0,0,0,0.08)',        mode:'light' },
    corporate:    { bg:'#FFFFFF', bg2:'#F8FAFC',  t1:'#1E293B', t2:'#475569',                 b:'#CBD5E1',                 mode:'light' },
    tech:         { bg:'#0D1117', bg2:'#161B22',  t1:'#E6EDF3', t2:'#8B949E',                 b:'#30363D',                 mode:'dark'  },
    colorful:     { bg:'#FFFFFF', bg2:'#FAFAFA',  t1:'#111827', t2:'#374151',                 b:'#E5E7EB',                 mode:'light' },
    personalizado:{ bg:'#080808', bg2:'#0E0E0E',  t1:'#F8F7F5', t2:'rgba(248,247,245,0.65)', b:'rgba(255,255,255,0.08)', mode:'dark'  },
  };
  const si = styleMap[style] || styleMap.luxury_dark;

  const fmtNote = {
    a4_landscape: 'A4 landscape horizontal (297x210mm). @page { size: A4 landscape; margin: 0; }',
    a4_portrait:  'A4 portrait vertical (210x297mm). @page { size: A4 portrait; margin: 0; }',
    web:          'Web full-page, sin limite de altura, scroll sections.',
    mobile:       'Mobile-first max-width 420px, botones grandes, nav sticky.',
  }[format] || 'A4 landscape.';

  const langNote = {
    es_mx:    'Espanol mexicano. Moneda: $MXN.',
    es_es:    'Espanol de Espana. Moneda: euros.',
    en:       'English. Currency: USD.',
    bilingual:'Headings in English, body in Spanish MX.',
  }[lang] || 'Espanol mexicano.';

  const fxList = (Array.isArray(fx) ? fx : []).filter(Boolean);
  const hasFx  = (id) => fxList.includes(id);

  const imgRefs = (Array.isArray(references) ? references : []).filter(r => r?.type === 'image' && r.data);
  const urlRefs = (Array.isArray(references) ? references : []).filter(r => r?.type === 'url'   && r.url);
  const txtRefs = (Array.isArray(references) ? references : []).filter(r => r?.type === 'text'  && r.description);

  const typeLabels = {
    cotizacion:'cotizacion comercial premium', propuesta:'propuesta de proyecto de alto valor',
    presupuesto:'presupuesto ejecutivo',        presentacion:'presentacion ejecutiva de lujo',
    reporte:'reporte ejecutivo con metricas',   pitch:'pitch deck de inversion',
    briefing:'briefing creativo ejecutivo',     contrato:'contrato de servicios profesional',
    auditoria:'auditoria ejecutiva',            default:'documento profesional de lujo',
  };
  const docType = typeLabels[type] || typeLabels.default;

  const cssVars = [
    `:root {`,
    `  --bg: ${si.bg}; --bg2: ${si.bg2}; --t1: ${si.t1}; --t2: ${si.t2}; --b: ${si.b};`,
    `  --accent: ${brand_color}; --accent-glow: rgba(${hexToRgb(brand_color)},0.15);`,
    `}`,
  ].join('\n');

  const slideChunks = [];
  for (let i = 0; i < slidePlan.length; i += CHUNK_SIZE) slideChunks.push(slidePlan.slice(i, i + CHUNK_SIZE));
  const needsChunking = slideChunks.length > 1;

  function buildMainPrompt(chunkSlides) {
    const slideListTxt = chunkSlides.map((s, i) => `  Slide ${String(i+1).padStart(2,'0')}: ${s}`).join('\n');
    const totalPad = String(n).padStart(2,'0');

    return [
      `Eres el mejor disenador web del mundo. Genera un documento HTML tipo "${docType}".`,
      needsChunking
        ? `El documento tiene ${n} slides en total. En esta llamada genera SOLO los slides 1-${chunkSlides.length}. Los slides restantes se agregaran automaticamente al HTML.`
        : `Genera EXACTAMENTE ${n} slides.`,
      '',
      '=== DATOS ===',
      `TITULO: ${title}`,
      subtitle ? `SUBTITULO: ${subtitle}` : '',
      `CLIENTE: ${client || 'Victor IA'}`,
      `COLOR: ${brand_color}`,
      `FECHA: ${todayStr}`,
      `CONTEXTO: ${description || title}`,
      '',
      `=== SLIDES DE ESTE BLOQUE (${chunkSlides.length} de ${n} total) ===`,
      slideListTxt,
      '',
      `Genera estas ${chunkSlides.length} secciones en orden con contenido real para "${client||title}". Sin lorem ipsum.`,
      '',
      isProposal ? [
        '=== URGENCIA (en slide correspondiente) ===',
        `Banner: "Oferta valida hasta ${expiryStr}"`,
        `Incentivo: firma antes del ${urgencyStr} -> onboarding gratis ($5,000 MXN)`,
        `Boton CTA con background:${brand_color}`,
        '',
      ].join('\n') : '',
      '=== P&L (en slide correspondiente) ===',
      'Cards: Inversion Total | Retorno Proyectado | ROI Estimado | Tiempo de Recuperacion',
      isProposal ? 'Escenarios: Minimo / Esperado / Optimo' : 'Impacto financiero, proyecciones 12 meses',
      `ROI en tipografia display grande con color ${brand_color}`,
      hasFx('charts') ? 'Chart.js CDN con grafico de proyeccion mensual' : '',
      '',
      '=== SISTEMA DE DISENO ===',
      `Estilo: ${style} modo ${si.mode}`,
      cssVars,
      `body { background:${si.bg}; color:${si.t1}; font-family:'Inter',sans-serif; margin:0; }`,
      style === 'colorful' ? 'Gradientes vibrantes: linear-gradient(135deg,#FF006E,#8338EC). Cards con border-top colorido.' : '',
      '',
      `Formato: ${fmtNote}`,
      `Idioma: ${langNote}`,
      '',
      '=== EFECTOS ===',
      hasFx('hover')    ? 'Hover cards: transform:scale(1.02) 0.2s, glow box-shadow.' : '',
      hasFx('fade')     ? '@keyframes fadeUp{from{opacity:0;transform:translateY(20px)}to{opacity:1;transform:none}} delay escalonado 0.1s.' : '',
      hasFx('parallax') ? 'Parallax: background-attachment:fixed en hero.' : '',
      hasFx('gsap')     ? 'GSAP CDN https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js + ScrollTrigger stagger 0.15.' : '',
      hasFx('particles')? 'Three.js CDN. Particulas en hero color accent, count:60.' : '',
      !fxList.length    ? 'Hover sutil + fade basico.' : '',
      '',
      '=== ESTRUCTURA SLIDE ===',
      'Cada slide: <section class="slide" id="slide-N">',
      `.slide { position:relative; width:100%; ${format==='mobile'?'min-height:auto;':'min-height:100vh;'} padding:clamp(40px,6vw,80px) clamp(24px,8vw,96px); box-sizing:border-box; display:flex; flex-direction:column; justify-content:center; overflow:hidden; }`,
      `.slide + .slide { border-top:1px solid var(--b); }`,
      `@media print { ${fmtNote.includes('A4')?'@page { size: A4 landscape; margin:0; }':'@page { margin:1cm; }'} .slide { page-break-after:always; height:100vh; overflow:hidden; } .no-print { display:none !important; } }`,
      `.slide-num { position:absolute; top:20px; right:28px; font-size:11px; font-weight:600; color:var(--t2); font-family:'Space Grotesk',sans-serif; }`,
      `Indicador en cada slide: <div class="slide-num no-print">NN / ${totalPad}</div>`,
      '',
      '=== REGLAS ===',
      '1. HTML completo standalone: <!DOCTYPE html> hasta </html>',
      '2. Google Fonts en <head>: Inter (300,400,600,700,800) + Space Grotesk (400,500,600)',
      '3. Todo CSS en <style> en el <head>.',
      `4. Portada: SVG logo "Victor IA" top-left, titulo font-weight:800 clamp(40px,6vw,80px), cliente "${client||'Victor IA'}", fecha ${todayStr}.`,
      `5. Copy 100% real para "${client||title}": cifras, fechas, nombres. Cero lorem ipsum.`,
      `6. Boton flotante "Descargar PDF": fixed bottom-right, background:${brand_color}, color:#fff, z-index:999, onclick:window.print(), class:no-print.`,
      '7. Responsive: @media(max-width:768px) columnas a 1 col, padding reducido.',
      '8. Border radius: 14px cards, 20px cards grandes.',
      '9. Inter para cuerpo, Space Grotesk para headings.',
      `10. Footer ultimo slide: "Victor IA - victor-ia.com.mx | ${todayStr}", font-size:12px, color:var(--t2).`,
      (format==='web'||format==='mobile') ? '11. Nav dots: fixed right:20px top:50%, circles 8px, scrollIntoView.' : '',
      '',
      urlRefs.length || txtRefs.length || imgRefs.length ? [
        '=== REFERENCIAS DE ESTILO ===',
        imgRefs.length ? `${imgRefs.length} imagen(es) de referencia adjuntas: replica paleta, tipografia, espaciado.` : '',
        ...urlRefs.map(r => `URL de referencia: ${r.url}`),
        ...txtRefs.map(r => `Descripcion: "${r.description}"`),
      ].filter(Boolean).join('\n') : '',
      '',
      'Nivel visual: aura.build, linear.app, vercel.com — tipografia bold espaciosa, jerarquia perfecta.',
      '=== CALIDAD $5M — NIVEL AURA.BUILD / LINEAR.APP / VERCEL.COM ===',
      '-- GRID 8pt OBLIGATORIO: todo espacio multiplo de 8 (8|16|24|32|40|48|64|80|96|128px). Nunca 5,13,17px. --',
      'Sections: padding clamp(64px,10vw,128px) vertical / clamp(24px,8vw,96px) horizontal.',
      '',
      '-- TIPOGRAFIA PREMIUM --',
      "Portada/Display: clamp(56px,7vw,96px) fw:800 ls:-0.04em lh:1.0 font-family:'Space Grotesk'.",
      'H2: clamp(36px,4vw,64px) fw:700 ls:-0.03em lh:1.1. H3: clamp(20px,2.5vw,28px) fw:600 ls:-0.02em.',
      'Body:16px/1.65. Labels:13px fw:500. Captions:11px fw:700 ls:0.06em uppercase.',
      'Heading principal: gradient text — background:linear-gradient(135deg,var(--t1),var(--accent)); -webkit-background-clip:text; -webkit-text-fill-color:transparent; background-clip:text;',
      '',
      '-- CARDS NIVEL VERCEL/LINEAR --',
      'background:var(--bg2); border:1px solid var(--b); border-radius:20px; padding:32px; backdrop-filter:blur(12px);',
      'box-shadow:0 1px 2px rgba(0,0,0,0.06),0 4px 16px rgba(0,0,0,0.08),0 0 0 0.5px var(--b);',
      'hover: transform:translateY(-3px) scale(1.005); box-shadow:0 8px 32px rgba(0,0,0,0.15),0 0 40px var(--accent-glow); transition:all 0.25s cubic-bezier(0.16,1,0.3,1);',
      '',
      '-- HERO/PORTADA $5M --',
      `Fondo hero: radial-gradient(ellipse 80% 60% at 20% 50%,rgba(${hexToRgb(brand_color)},0.18) 0%,transparent 60%).`,
      'Badge tipo doc: border:1px solid rgba(255,255,255,0.15); background:rgba(255,255,255,0.06); border-radius:100px; padding:6px 16px; font-size:11px; fw:700; ls:0.08em; text-transform:uppercase; margin-bottom:24px.',
      `CTA hero: background:var(--accent); border-radius:100px; padding:18px 40px; font-size:15px; fw:700; box-shadow:0 8px 32px rgba(${hexToRgb(brand_color)},0.4);`,
      '',
      '-- ICONOS SVG INLINE (Heroicons 1.5) --',
      'Todo icono: SVG 24x24 viewBox=0 0 24 24 stroke=currentColor fill=none stroke-width=1.5 stroke-linecap=round stroke-linejoin=round.',
      'Usar en: check logros, arrow-right CTA, chart-bar metricas, users equipo, clock cronograma, star testimoniales, shield garantias.',
      '',
      '-- ELEMENTOS PREMIUM OBLIGATORIOS --',
      `KPIs: numero clamp(40px,5vw,72px) fw:900 color:var(--accent). Label 11px uppercase ls:0.1em. Delta +XX% #22c55e / -XX% #ef4444.`,
      'Contador animado en numeros grandes: IntersectionObserver + requestAnimationFrame 0 a valor en 1.5s easeOut.',
      `Badges: background:rgba(${hexToRgb(brand_color)},0.1); color:var(--accent); border-radius:100px; padding:4px 12px; font-size:11px; fw:700; uppercase.`,
      'Timeline/Proceso: linea vertical 2px var(--b) + puntos 12px var(--accent) border-radius 50%. NO tablas.',
      'Card precio destacado: border:2px solid var(--accent) + badge RECOMENDADO absolute top:-14px.',
      'Testimoniales: font-size:clamp(18px,2.5vw,28px) italic fw:300 + borde izq 3px var(--accent) + autor negrita.',
      'Numeros: font-variant-numeric:tabular-nums en todos los numeros.',
      '',
      '-- ANIMACIONES ENTRADA --',
      '@keyframes slideUp{from{opacity:0;transform:translateY(24px)}to{opacity:1;transform:none}}',
      'IntersectionObserver por .slide: al entrar → hijos animan slideUp 0.6s cubic-bezier(0.16,1,0.3,1) both con delay escalonado 0s,0.08s,0.16s,0.24s.',
      '',

      '',
      '=== SEO GEO + RESPONSIVE OBLIGATORIO (NO OPCIONAL) ===',
      '--- <head> SEO COMPLETO ---',
      `<meta charset="UTF-8">`,
      `<meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=5.0">`,
      `<meta name="description" content="[descripcion real del documento — 150 chars max]">`,
      `<meta name="keywords" content="[keywords relevantes separados por coma]">`,
      `<meta name="author" content="Victor IA — victor-ia.com.mx">`,
      `<meta name="robots" content="index, follow">`,
      `<meta property="og:type" content="website">`,
      `<meta property="og:title" content="${title}">`,
      `<meta property="og:description" content="[descripcion real]">`,
      `<meta property="og:site_name" content="Victor IA">`,
      `<meta property="og:locale" content="${lang === 'en' ? 'en_US' : lang === 'es_es' ? 'es_ES' : 'es_MX'}">`,
      `<meta name="twitter:card" content="summary_large_image">`,
      `<meta name="twitter:title" content="${title}">`,
      `<meta name="geo.region" content="${lang === 'en' ? 'US' : lang === 'es_es' ? 'ES' : 'MX'}">`,
      `<meta name="geo.placename" content="${lang === 'en' ? 'United States' : lang === 'es_es' ? 'España' : 'México'}">`,
      `<link rel="canonical" href="https://victor-ia.com.mx/">`,
      `JSON-LD schema en <script type="application/ld+json">: Organization con name:"${client||'Victor IA'}", url:"https://victor-ia.com.mx", @type:"Organization" + WebPage @type con name:"${title}", description.`,
      '',
      '--- RESPONSIVE PERFECTO (TODOS LOS DISPOSITIVOS) ---',
      'breakpoints OBLIGATORIOS con @media:',
      '  @media(max-width:1280px) — desktop reducido',
      '  @media(max-width:1024px) — tablet landscape',
      '  @media(max-width:768px)  — tablet portrait: columnas a 1 col, padding reducido',
      '  @media(max-width:480px)  — mobile: font-size reducido, stacks verticales',
      '  @media(max-width:360px)  — mobile pequeño: mínimo padding 16px',
      'Touch targets MINIMO 44px height/width en todos los botones y links.',
      'Tipografia fluid: font-size:clamp(MIN,VW,MAX) en TODOS los headings y cuerpo.',
      'Imagenes/SVG: max-width:100%, height:auto siempre.',
      'No overflow-x en ninguna pantalla — probar con 320px de ancho minimo.',
      'Botones CTA: width:100% en mobile, padding vertical minimo 14px.',
      '',
      '--- CALIDAD TECNICA CERO ERRORES ---',
      'HTML5 semantico valido: usar <main>, <section>, <article>, <header>, <footer>, <nav> donde aplique.',
      'ARIA labels en botones sin texto visible: aria-label="descripcion".',
      'Colores con contraste WCAG AA minimo (ratio 4.5:1 texto normal, 3:1 texto grande).',
      'No usar !important salvo casos extremos.',
      'CSS custom properties (--variables) para todos los colores — ya definidos arriba.',
      'Animaciones con prefers-reduced-motion: @media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}',
      `lang="${lang === 'en' ? 'en' : lang === 'es_es' ? 'es' : 'es-MX'}" en <html>.`,
      '',
      needsChunking
        ? `IMPORTANTE: Termina el HTML con </body></html>. Los ${n - chunkSlides.length} slides restantes se insertaran antes de </body> automaticamente.`
        : '',
      '',

      '=== CALIBRACION iOS / iPAD — APPLE DEVICE PERFECT ===',
      '<meta name=viewport content=width=device-width,initial-scale=1.0,viewport-fit=cover> (viewport-fit:cover para safe-area)',
      '<meta name=apple-mobile-web-app-capable content=yes>',
      '<meta name=apple-mobile-web-app-status-bar-style content=black-translucent>',
      `<meta name="theme-color" content="${brand_color}">`,
      '',
      '-- CSS BASE iOS GLOBAL --',
      '* { -webkit-font-smoothing:antialiased; -moz-osx-font-smoothing:grayscale; text-rendering:optimizeLegibility; -webkit-tap-highlight-color:transparent; }',
      'body { -webkit-text-size-adjust:100%; overscroll-behavior:none; }',
      'a,button { touch-action:manipulation; -webkit-touch-callout:none; }',
      '',
      '-- SAFE AREA (iPhone notch + home bar) --',
      'Boton PDF flotante y nav: bottom:calc(24px + env(safe-area-inset-bottom)); right:calc(24px + env(safe-area-inset-right));',
      'Footer/ultimo slide: padding-bottom:calc(32px + env(safe-area-inset-bottom));',
      '',
      '-- 100SVH FIX (Safari iOS no cuenta barra browser) --',
      '.slide { min-height:100svh; }',
      'Fallback en <script>: document.documentElement.style.setProperty("--vh",window.innerHeight*0.01+"px"); window.addEventListener("resize",()=>document.documentElement.style.setProperty("--vh",window.innerHeight*0.01+"px"));',
      'CSS fallback: min-height:calc(var(--vh,1vh)*100);',
      '',
      '-- BREAKPOINTS APPLE EXACTOS --',
      '@media(max-width:430px) { /* iPhone 14 Pro Max */ padding:16px; font-size reducido }',
      '@media(max-width:390px) { /* iPhone 14/15 */ layout ajuste }',
      '@media(max-width:375px) { /* iPhone SE / 13 mini */ body font-size min 15px }',
      '@media(min-width:768px) and (max-width:820px) { /* iPad mini / iPad 9th */ 2 columnas }',
      '@media(min-width:820px) and (max-width:1024px) { /* iPad Air / Pro 11 */ 2-3 columnas }',
      '@media(min-width:1024px) and (max-width:1366px) { /* iPad Pro 12.9 */ layout desktop completo }',
      '@media(orientation:landscape) and (max-height:500px) { /* iPhone landscape */ .slide min-height:auto; padding 24px }',
      '',
      '-- INPUTS (sin zoom iOS) --',
      'Todo input, textarea, select: font-size:16px !important (menos de 16px causa autozoom en iOS Safari)',
      '',
      '-- PARALLAX iOS: background-attachment:fixed NO FUNCIONA en iOS Safari --',
      'Usar pseudo-elemento ::before position:fixed o scroll listener JS en lugar de parallax CSS.',
      '',
      '-- SCROLL TOUCH --',
      'Overflow scroll: -webkit-overflow-scrolling:touch; scroll-behavior:smooth; overscroll-behavior:contain;',
      'Touch targets minimo 44px (Apple HIG). Gap minimo 8px entre elementos tocables.',
      '',
      '-- RETINA / HiDPI --',
      'Todo icono/logo como SVG inline — nunca PNG rasterizado.',
      'font-weight minimo 300 (pesos menores se ven pixelados en pantallas Retina).',
      '',
      'ENTREGA: SOLO el HTML completo listo para browser. Sin explicaciones. Sin markdown. Sin texto antes del DOCTYPE.',
    ].filter(s => s !== '').join('\n');
  }

  function buildContinuationPrompt(chunkSlides, offset) {
    const slideListTxt = chunkSlides.map((s, i) => {
      const num = offset + i + 1;
      return `  Slide ${String(num).padStart(2,'0')}: ${s}`;
    }).join('\n');
    const totalPad = String(n).padStart(2,'0');

    return [
      `Genera UNICAMENTE los elementos <section class="slide"> para los slides ${offset+1} al ${offset+chunkSlides.length} (de ${n} total).`,
      'SIN DOCTYPE, SIN <html>, SIN <head>, SIN <style>, SIN <script>. SOLO etiquetas <section>.',
      '',
      '=== SLIDES A GENERAR ===',
      slideListTxt,
      '',
      `Documento: "${docType}" | Cliente: "${client||title}" | Idioma: ${langNote}`,
      `Estilo: ${style} modo ${si.mode} | Color accent: ${brand_color}`,
      '',
      'Variables CSS ya definidas en el documento (usa exactamente estos nombres):',
      `--bg:${si.bg} | --bg2:${si.bg2} | --t1:${si.t1} | --t2:${si.t2} | --b:${si.b}`,
      `--accent:${brand_color} | --accent-glow:rgba(${hexToRgb(brand_color)},0.15)`,
      'Fuentes ya cargadas: Inter, Space Grotesk',
      '',
      'Estructura de cada slide:',
      '<section class="slide" id="slide-N">',
      '  <div class="slide-num no-print">NN / ' + totalPad + '</div>',
      '  ... contenido ...',
      '</section>',
      '',
      'El CSS de .slide ya existe: min-height:100vh, padding clamp, flex, overflow:hidden.',
      hasFx('hover')    ? 'CSS hover ya definido en doc: .card:hover { transform:scale(1.02); box-shadow:0 0 24px var(--accent-glow); }' : '',
      hasFx('fade')     ? 'CSS fadeUp ya definido: usa clase fade-up en elementos.' : '',
      '',
      chunkSlides.some(s => /p&l|retorno|roi/i.test(s)) ? [
        'En slide P&L: cards Inversion | Retorno | ROI | Tiempo. ROI en display grande con color ' + brand_color + '.',
        isProposal ? 'Escenarios: Minimo / Esperado / Optimo.' : '',
      ].filter(Boolean).join('\n') : '',
      chunkSlides.some(s => /urgencia|oferta|vigencia/i.test(s)) ? [
        `En slide Urgencia: banner "Oferta valida hasta ${expiryStr}", boton CTA background:${brand_color}.`,
      ].join('\n') : '',
      '',
      `Contenido 100% real para "${client||title}". Cifras, nombres, fechas concretos. CERO lorem ipsum.`,
      '',
      'RESPONSIVE en cada slide: columnas a 1 col en mobile, touch targets 44px, clamp() en tipografia.',
      'Contraste WCAG AA en todos los textos. HTML semantico. No overflow-x.',
      '',
      'Output: UNICAMENTE las etiquetas <section>...</section>. Sin texto adicional.',
    ].filter(s => s !== '').join('\n');
  }

  // ─── GENERATE ALL CHUNKS with streaming progress ───
  let finalHtml = '';

  for (let ci = 0; ci < slideChunks.length; ci++) {
    const chunk  = slideChunks[ci];
    const offset = ci * CHUNK_SIZE;
    const pctStart = Math.round((ci / slideChunks.length) * 92);

    // Emit: about to start this chunk
    emit({
      type:        'progress',
      chunk:       ci + 1,
      total:       slideChunks.length,
      pct:         pctStart,
      slide_start: offset + 1,
      slide_end:   Math.min(offset + chunk.length, n),
      slides:      chunk,
      model:       null,
    });

    const isFirst    = ci === 0;
    const promptText = isFirst ? buildMainPrompt(chunk) : buildContinuationPrompt(chunk, offset);

    const msgs = [{
      role: 'user',
      content: (isFirst && imgRefs.length > 0)
        ? [
            ...imgRefs.slice(0, 4).map(img => ({
              type: 'image_url',
              image_url: { url: `data:${img.mimeType||'image/jpeg'};base64,${img.data}` },
            })),
            { type: 'text', text: promptText },
          ]
        : promptText,
    }];

    let raw, usedModel;
    try {
      const result = await callModel(msgs, key);
      raw       = result.content;
      usedModel = result.model;
    } catch (e) {
      if (e.message?.startsWith('AUTH:')) {
        emit({ type: 'error', error: 'Autenticacion: ' + e.message.slice(5) });
        return res.end();
      }
      emit({ type: 'error', error: `Error en bloque ${ci+1}/${slideChunks.length}: ${e.message}` });
      return res.end();
    }

    const content = cleanHtml(raw);

    if (isFirst) {
      let html = content;
      if (!html.toLowerCase().startsWith('<!doctype') && !html.toLowerCase().startsWith('<html')) {
        const m = html.match(/<!DOCTYPE html[\s\S]*<\/html>/i) || html.match(/<html[\s\S]*<\/html>/i);
        if (m) html = m[0];
      }
      if (!html || html.length < 300) {
        emit({ type: 'error', error: 'El modelo no genero HTML valido. Intenta de nuevo.' });
        return res.end();
      }
      finalHtml = html;
    } else {
      const sections = content.match(/<section[\s\S]*?<\/section>/gi) || [];
      const inject   = sections.length ? sections.join('\n') : content;
      if (finalHtml.includes('</body>')) {
        finalHtml = finalHtml.replace(/<\/body>/i, '\n' + inject + '\n</body>');
      } else {
        finalHtml += '\n' + inject;
      }
    }

    // Emit: chunk done
    emit({
      type:        'chunk_done',
      chunk:       ci + 1,
      total:       slideChunks.length,
      pct:         Math.round(((ci + 1) / slideChunks.length) * 92),
      model:       usedModel,
      model_label: MODEL_LABELS[usedModel] || usedModel,
    });
  }

  try {
    const slug = title
      .toLowerCase()
      .normalize('NFD').replace(/[̀-ͯ]/g, '')
      .replace(/[^a-z0-9\s]/g, '')
      .trim()
      .replace(/\s+/g, '-')
      .replace(/-+/g, '-')
      .slice(0, 32) + '-doc';

    emit({ type: 'done', html: finalHtml, slug, slide_count: n, slides: slidePlan });
    return res.end();
  } catch (e) {
    emit({ type: 'error', error: 'Error procesando respuesta: ' + (e.message || e) });
    return res.end();
  }
}

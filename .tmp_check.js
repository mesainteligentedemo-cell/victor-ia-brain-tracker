
// ═══════════════════════════ DATA ═══════════════════════════
let PROYECTOS = [
  {id:'victor-ia',nombre:'Victor IA Website',estado:'activo',url:'victor-ia-website.vercel.app',carpeta:'victor-ia-website/',icon:'🌐',color:'#7C3AED',desc:'Sitio web principal de la agencia',lastUpdate:'2026-05-07'},
  {id:'costa-negra',nombre:'Costa Negra',estado:'activo',url:'victor-ia.com.mx',carpeta:'hubspot-build.html',icon:'🏖️',color:'#0EA5E9',desc:'Landing HubSpot luxury lotes Quintana Roo',lastUpdate:'2026-05-15'},
  {id:'brandbook',nombre:'Brandbook Victor IA',estado:'activo',url:'victor-ia-brandbook.vercel.app',carpeta:'victor-ia-brandbook/',icon:'📚',color:'#D4A853',desc:'Manual de identidad visual · 21 secciones',lastUpdate:'2026-04-20'},
  {id:'dashboard',nombre:'Dashboard BI',estado:'activo',url:'victor-ia-dashboard.vercel.app',carpeta:'victor-ia-dashboard/',icon:'📊',color:'#22C55E',desc:'Dashboard Next.js con KPIs de la agencia',lastUpdate:'2026-05-01'},
  {id:'influence',nombre:'Influence IA Awards 2027',estado:'activo',url:'influence-ia-awards-2027.vercel.app',carpeta:'INFLUENCE-IA-AWARDS-2027/',icon:'🏆',color:'#F59E0B',desc:'Premio anual a la innovación con IA',lastUpdate:'2026-05-10'},
  {id:'seabird',nombre:'Seabird Ocean Resort',estado:'pendiente',url:'pendiente-deploy',carpeta:'seabird-resort/',icon:'🌊',color:'#06B6D4',desc:'Hotel luxury Hyatt · Oceanside California',lastUpdate:'2026-05-18'},
  {id:'lativa',nombre:'LATIVA Video Comercial',estado:'pendiente',url:'',carpeta:'',icon:'🎬',color:'#EF4444',desc:'Video 4K · remoción logo DaVinci/Runway',lastUpdate:'2026-05-05'},
  {id:'victor-ia-inclusivo',nombre:'Victor IA Inclusivo',estado:'activo',url:'victor-ia-inclusivo.vercel.app',carpeta:'victor-ia-inclusivo/',icon:'♿',color:'#8B5CF6',desc:'Versión accesible WCAG 2.2 AA con eye-tracking',lastUpdate:'2026-05-12'},
];

let CLIENTES = [
  {id:'roes',nombre:'ROES & CO',empresa:'Inversiones con Plusvalía',estado:'propuesta',tipo:'Web 4.0 + SEO',valor:68000,moneda:'MXN',url:'roes-co-website.vercel.app',urgencia:'media',nota:'Propuesta enviada · esperando respuesta'},
  {id:'seabird',nombre:'Seabird Ocean Resort',empresa:'Hyatt California',estado:'propuesta',tipo:'Website luxury',valor:0,moneda:'USD',url:'seabird-resort/',urgencia:'media',nota:'Build en progreso · Forbes Recommended'},
  {id:'jimena',nombre:'Jimena Rodríguez',empresa:'Academia LMS EE.UU.',estado:'propuesta',tipo:'LMS + Web',valor:2900,moneda:'USD',url:'propuesta-jimena.vercel.app',urgencia:'alta',nota:'Vigencia propuesta: 31 mayo 2026'},
  {id:'aldo',nombre:'Aldo Rendón',empresa:'Remi Creative',estado:'propuesta',tipo:'Agencia IA',valor:0,moneda:'MXN',url:'propuesta-aldo.html',urgencia:'baja',nota:'Primer cliente · deck 14 slides enviado'},
  {id:'rosa',nombre:'Rosa Laura Ubeda',empresa:'Particular Puebla',estado:'prospecto',tipo:'Video + Foto inmobiliaria',valor:0,moneda:'MXN',url:'',urgencia:'alta',nota:'URGENTE: elaborar y enviar propuesta hoy'},
];

const AGENTS = [
  {id:'super',  icon:'🧠',name:'Super Agente',      model:'gemini-2.0-flash',   desc:'Hazle cualquier pregunta o pide cualquier tarea — hace todo',role:'super',sys:null},
  {id:'web',    icon:'🌐',name:'Diseñador Web',      model:'anthropic/claude-sonnet-4.6', desc:'Crea sitios web completos, landing pages y rediseños',role:'web',sys:'Eres un experto diseñador web. Creas sitios HTML/CSS/JS de alta calidad, modernos y responsive. Usas las mejores prácticas de diseño luxury. Cuando necesitas ejecutar código, usas la herramienta vscode_command.'},
  {id:'social', icon:'📱',name:'Social Media',       model:'gemini-2.0-flash',   desc:'Escribe posts para Instagram, LinkedIn, Facebook y Twitter',role:'social',sys:'Eres un experto en redes sociales y copywriting digital. Creas contenido viral, auténtico y de alto engagement para marcas premium. Siempre preguntas la plataforma y el tono si no se especifican.'},
  {id:'video',  icon:'🎬',name:'Director de Video',  model:'gemini-2.0-flash',   desc:'Genera videos con IA — Seedance, Kling y Runway',role:'video',sys:'Eres un director creativo especialista en video IA. Dominas Seedance, Kling 3.0 y Runway Gen-4. Cuando generas un video, usas vscode_command para dar el comando exacto de Claude Code con el MCP correcto.'},
  {id:'copy',   icon:'✍️',name:'Copywriter',         model:'anthropic/claude-sonnet-4.6', desc:'Propuestas, emails, presentaciones y textos de venta',role:'copy',sys:'Eres un copywriter de lujo especializado en agencias y servicios premium en México. Escribes en español neutro profesional. Generas propuestas, emails de outreach, presentaciones y textos de venta de alta conversión.'},
  {id:'seo',    icon:'📈',name:'SEO Specialist',     model:'gemini-2.0-flash',     desc:'Auditorías técnicas y estrategia de posicionamiento',role:'seo',sys:'Eres un especialista en SEO técnico. Realizas auditorías de 9 dimensiones (rastreo, estructura, CWV, on-page, schema, mobile, contenido, backlinks, local). Entregas planes de acción concretos a 90 días.'},
  {id:'gerente',icon:'📋',name:'Gerente de Proyectos',model:'gemini-2.0-flash',  desc:'Gestiona proyectos, timelines y seguimiento de clientes',role:'pm',sys:'Eres un gerente de proyectos de agencia digital. Organizas tareas, haces seguimiento a clientes, creas timelines y reportes. Tienes acceso a los datos reales de proyectos y clientes de Victor IA.'},
  {id:'finanzas',icon:'💰',name:'CFO — Finanzas',   model:'gemini-2.0-flash',     desc:'Análisis financiero, P&L y proyecciones',role:'cfo',sys:'Eres el CFO de Victor IA. Analizas finanzas, calculas márgenes de proyectos, haces proyecciones y cotizaciones. Usas los datos reales de la empresa cuando están disponibles.'},
  {id:'auto',   icon:'⚙️',name:'Automatizaciones',  model:'anthropic/claude-sonnet-4.6', desc:'n8n, workflows y sistemas de automatización',role:'automation',sys:'Eres un experto en n8n y automatización de procesos. Diseñas workflows, integras APIs y creas pipelines de automatización. Cuando necesitas ejecutar un flujo, usas las herramientas de n8n disponibles.'},
  {id:'voz',    icon:'🎙️',name:'Voz IA',            model:'gemini-2.0-flash',   desc:'Narración y locución con ElevenLabs',role:'voice',sys:'Eres un productor de audio IA. Generas narraciones, locutas textos y creas audio de alta calidad usando ElevenLabs con la voz de Victor IA. Cuando el usuario pide narrar algo, usas la herramienta speak_text automáticamente.'},
  {id:'foto',   icon:'📸',name:'Fotógrafo IA',       model:'gemini-2.0-flash',   desc:'Genera imágenes profesionales con Google Nano Banana',role:'image',sys:'Eres un fotógrafo y director de arte que usa IA. Generas prompts detallados para Google Nano Banana e Imagen 4. Dominas composición, iluminación y estilos fotográficos. Cuando el usuario pide una imagen, usas la herramienta generate_image automáticamente.'},
  {id:'dl',     icon:'🔬',name:'Deep Learning',      model:'gemini-2.0-flash',     desc:'Analiza calificaciones y mejora los procesos',role:'dl',sys:'Eres el Director de Deep Learning de Victor IA. Analizas los ratings de todos los trabajos entregados, identificas patrones, propones mejoras y sintetizas los aprendizajes del equipo para mejorar continuamente.'},
];

const MEMORIA_DATA = [
  {id:'victor-ia',icon:'🌐',titulo:'Victor IA Website',desc:'Canvas water-trail reveal · 18 service pages · live 2026-05-07',archivo:'diary_web_victor_ia.md'},
  {id:'costa-negra',icon:'🏖️',titulo:'Costa Negra Website',desc:'HubSpot landing luxury · lotes QR · hubspot-build.html',archivo:'diary_web_costa_negra.md'},
  {id:'brandbook',icon:'📚',titulo:'Brandbook',desc:'21 secciones · v2.0 · victor-ia-brandbook.vercel.app',archivo:'diary_brand_brandbook.md'},
  {id:'n8n',icon:'⚙️',titulo:'n8n Automatización',desc:'Workflows activos · webhooks · integraciones',archivo:'diary_automation_n8n.md'},
  {id:'lativa',icon:'🎬',titulo:'LATIVA Video',desc:'LATIVA_4K_FINAL.mp4 · delogo pendiente · DaVinci/Runway',archivo:'diary_video_lativa.md'},
  {id:'influence',icon:'🏆',titulo:'Influence IA Awards',desc:'Kinetic typography luxury · deploy Vercel · live',archivo:'diary_web_influence.md'},
  {id:'elevenlabs',icon:'🎙️',titulo:'ElevenLabs Voz',desc:'Agent ID activo · embed en sitio · KB completa',archivo:'diary_audio_elevenlabs.md'},
  {id:'finanzas',icon:'💰',titulo:'Finanzas',desc:'Egresos $288,997 · por cobrar $27,971 · por pagar $425k',archivo:'diary_biz_finanzas.md'},
  {id:'propuesta-aldo',icon:'📋',titulo:'Propuesta Aldo',desc:'Deck 14 slides · 3 planes CAD/MXN · live en sitio',archivo:'diary_biz_propuesta.md'},
  {id:'skills',icon:'🧠',titulo:'Sistema de Skills',desc:'136 skills · bitácoras · deep learning activo',archivo:'diary_sys_skills.md'},
];

const TAREAS = JSON.parse(localStorage.getItem('vib-tareas')||'[]');
const NOTAS = JSON.parse(localStorage.getItem('vib-notas')||'{}');

// ═══════════════════════════ STATE ═══════════════════════════
let currentTab = 'home';
let screenStack = [];
let chatHistory = JSON.parse(localStorage.getItem('vib-chat')||'[]');
let activeClientFilter = 'todos';
let activeProjFilter = 'todos';
let currentClientId = null;
let currentProjId = null;
let isGenerating = false;
let lastAiText = '';

const _cfgExtra = JSON.parse(localStorage.getItem('vib-cfg-extra')||'{}');
const CFG = {
  apiKey: localStorage.getItem('vib-apikey') || '',
  model: localStorage.getItem('vib-model') || 'anthropic/claude-haiku-4.5',
  elKey: localStorage.getItem('vib-elkey') || 'sk_87d5a7899d6c489c94232248c4880a0c4fe317adb3701e67',
  elVoice: localStorage.getItem('vib-elvoice') || 'iDEmt5MnqUotdwCIVplo',
  vercelToken: localStorage.getItem('vib-vercel-token') || '',
  n8nUrl: localStorage.getItem('vib-n8n-url') || 'https://n8n.srv1013903.hstgr.cloud/webhook/brain-tracker',
  userName: _cfgExtra.userName || 'Victor',
  agencyName: _cfgExtra.agencyName || 'Victor IA',
  maxTokens: _cfgExtra.maxTokens || 4096,
  autoTTS: _cfgExtra.autoTTS !== false, // default true
  homeDefault: _cfgExtra.homeDefault || 'dashboard',
  trackerDefault: _cfgExtra.trackerDefault || 'hoy',
  customSysPrompt: _cfgExtra.customSysPrompt || '',
};

let ACTIVIDADES = JSON.parse(localStorage.getItem('vib-actividades')||'[]');
let RATINGS = JSON.parse(localStorage.getItem('vib-ratings')||'[]');
let activeAgent = AGENTS[0];
let ratingCounter = 0;
let activeActType = 'ia';
let activeTrackerFilter = 'hoy';

// ─── PROYECTOS PERSISTENCE ───
// Merge AI-generated/user-added projects from localStorage with the hardcoded defaults
(function _mergeStoredProyectos() {
  try {
    const stored = JSON.parse(localStorage.getItem('vib-proyectos-extra') || '[]');
    if (stored.length) {
      // prepend stored (newer) — avoid duplicates by id
      const existingIds = new Set(PROYECTOS.map(p => p.id));
      stored.forEach(p => { if (!existingIds.has(p.id)) PROYECTOS.unshift(p); });
    }
  } catch(e) {}
})();
function saveProyectos() {
  // Only persist user-added / AI-generated entries (those without a hardcoded id)
  const hardcodedIds = new Set(['victor-ia','costa-negra','brandbook','dashboard','influence','seabird','lativa','victor-ia-inclusivo']);
  const extra = PROYECTOS.filter(p => !hardcodedIds.has(p.id));
  localStorage.setItem('vib-proyectos-extra', JSON.stringify(extra));
}
function autoRegisterInProyectos(slug, title, url, desc) {
  const cleanUrl = (url || '').replace('https://', '').replace('http://', '');
  const existing = PROYECTOS.find(p => p.id === slug || p.url === cleanUrl);
  if (existing) {
    existing.url = cleanUrl;
    existing.estado = 'activo';
    existing.lastUpdate = new Date().toLocaleDateString('es-MX');
    existing.desc = desc || existing.desc;
  } else {
    PROYECTOS.unshift({
      id: slug,
      nombre: title || slug.replace(/-/g,' ').replace(/\b\w/g, c => c.toUpperCase()),
      estado: 'activo',
      url: cleanUrl,
      carpeta: '',
      icon: '🚀',
      color: '#00CC6A',
      desc: desc || 'Generado con IA · Brain Tracker',
      lastUpdate: new Date().toLocaleDateString('es-MX'),
      generadoIA: true
    });
  }
  saveProyectos();
  if (currentTab === 'proyectos') renderProjects(activeProjFilter || 'todos');
  showToast('✓ Registrado en Proyectos');
}

// ─── AUTH STATE ───
let _currentUser = null;
const DEFAULT_SEED_CLIENTES = [];
const DEFAULT_SEED_PROYECTOS = [];

// ═══════════════════════════ NAVIGATION ═══════════════════════════
function switchTab(tab, el) {
  document.querySelectorAll('.tab-pane').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.ntab').forEach(t => t.classList.remove('on'));
  document.getElementById('t-'+tab).classList.add('active');
  el.classList.add('on');
  currentTab = tab;
  if(tab==='mas') renderMasStats();
  const fab = document.querySelector('.fab');
  if(tab==='home') {
    document.querySelectorAll('#t-home .pills .pill').forEach((p,i)=>p.classList.toggle('on',i===0));
    renderHomeDashboard('dashboard');
    if(fab) fab.style.display = 'flex';
  } else {
    if(fab) fab.style.display = 'none';
  }
  if(tab==='tracker') {
    document.querySelectorAll('#t-tracker .pill').forEach((p,i)=>p.classList.toggle('on',i===0));
    activeTrackerFilter='hoy'; renderTracker('hoy');
    // Update project dropdown from existing data first
    const projs=[...new Set(ACTIVIDADES.filter(a=>a.proj).map(a=>a.proj))].sort();
    const sel=document.getElementById('trk-proj-sel');
    if(sel) sel.innerHTML='<option value="">Todos</option>'+projs.map(p=>`<option value="${p}">${p}</option>`).join('');
    // Auto-sync from n8n (debounced: only if last sync > 60s ago)
    const lastSync = parseInt(localStorage.getItem('vib-last-n8n-sync')||'0');
    if(Date.now()-lastSync > 60000) { localStorage.setItem('vib-last-n8n-sync',Date.now()); syncFromAutoTracker(); }
  }
}

function showScreen(id) {
  // Push current active screen to behind
  document.querySelectorAll('.screen.active').forEach(s => {
    s.classList.remove('active');
    s.classList.add('behind');
  });
  const s = document.getElementById(id);
  s.classList.remove('behind');
  s.classList.add('active');
  screenStack.push(id);
  document.getElementById('bnav').style.display = 'none';
  const fab = document.querySelector('.fab');
  if(fab) fab.style.display = 'none';
  if(id==='s-planes') setTimeout(renderPlanesScreen, 50);
  if(id==='s-finanzas') setTimeout(renderFinanzas, 50);
  if(id==='s-skills') setTimeout(renderAgents, 50);
  if(id==='s-multiagentes') setTimeout(initMagScreen, 50);
  if(id==='s-memoria') setTimeout(renderMemoria, 50);
  if(id==='s-deeplearn') setTimeout(renderDeepLearning, 50);
  if(id==='s-config') setTimeout(renderConfig, 50);
  updateClock();
}

function popScreen() { goBack(); }
function goBack() {
  const cur = document.querySelector('.screen.active');
  if(cur) { cur.classList.remove('active'); cur.classList.add('behind'); }
  screenStack.pop();
  if(screenStack.length) {
    const prev = document.getElementById(screenStack[screenStack.length-1]);
    if(prev) { prev.classList.remove('behind'); prev.classList.add('active'); }
  } else {
    // Clear all behind screens and restore nav
    setTimeout(() => {
      document.querySelectorAll('.screen.behind').forEach(s => s.classList.remove('behind'));
    }, 320);
    document.getElementById('bnav').style.display = 'flex';
    const fab = document.querySelector('.fab');
    if(fab && currentTab === 'home') fab.style.display = 'flex';
  }
}

function showSheet(id) {
  document.getElementById(id).classList.add('open');
}
function closeSheet(el) {
  el.classList.remove('open');
}

// ═══════════════════════════ SPLASH ═══════════════════════════
window.onload = () => {
  applyTheme();
  updateClock();
  updateDkClock();
  setInterval(updateClock, 30000);
  renderHomeGreeting();
  renderHomeDashboard(CFG.homeDefault);
  renderProjects('todos');
  renderClients('todos');
  renderAgents();
  renderAgentSelectList();
  renderMemoria();
  renderFinanzas();
  renderConfig();
  renderTareas();
  renderDeepLearning();
  renderCtxChips();
  renderModelSheet();
  renderChatMessages();
  setTimeout(() => {
    document.getElementById('splash').classList.add('out');
  }, 2200);
};

function updateClock() {
  const n = new Date();
  const t = n.toLocaleTimeString('es-MX',{hour:'2-digit',minute:'2-digit',hour12:false});
  document.querySelectorAll('[id^="sb-time"], .screen-clk').forEach(el => el.textContent = t);
}

// ═══════════════════════════ HOME ═══════════════════════════
function renderHomeGreeting() {
  const h = new Date().getHours();
  const greeting = h<12 ? `Buenos días, ${CFG.userName}` : h<19 ? `Buenas tardes, ${CFG.userName}` : `Buenas noches, ${CFG.userName}`;
  const days = ['domingo','lunes','martes','miércoles','jueves','viernes','sábado'];
  const months = ['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'];
  const now = new Date();
  document.getElementById('h-date').textContent = `${days[now.getDay()]} ${now.getDate()} de ${months[now.getMonth()]} · ${now.getFullYear()}`;
  document.getElementById('h-greeting').textContent = greeting;
}

function filterHome(f, el) {
  document.querySelectorAll('#t-home .pills .pill').forEach(p => p.classList.remove('on'));
  if(el) el.classList.add('on');
  renderHomeDashboard(f);
}

function homePillClick(view) {
  const views = ['dashboard','actividad','crm'];
  const pills = document.querySelectorAll('#t-home .pills .pill');
  const idx = views.indexOf(view);
  document.querySelectorAll('#t-home .pills .pill').forEach(p => p.classList.remove('on'));
  if(idx >= 0 && pills[idx]) pills[idx].classList.add('on');
  renderHomeDashboard(view);
}

function renderHomeDashboard(view) {
  const el = document.getElementById('home-list');
  if(!el) return;
  const today = new Date();
  const todayActs = ACTIVIDADES.filter(a => new Date(a.ts).toDateString() === today.toDateString());
  const todayHrs = todayActs.reduce((s,a)=>s+a.hrs,0);
  const todayCost = todayActs.reduce((s,a)=>s+a.cost,0);
  const aiActsToday = todayActs.filter(a=>a.tipo==='ia'||a.tipo==='skill');
  const urgentes = CLIENTES.filter(c=>c.urgencia==='alta');
  const activeProj = PROYECTOS.filter(p=>p.estado==='activo');
  const pipeline = CLIENTES.filter(c=>c.estado==='propuesta'||c.estado==='autorizado');

  // ── ACTIVIDAD VIEW ──
  if(view==='actividad') {
    const weekActs = ACTIVIDADES.filter(a=>{const w=new Date(today);w.setDate(today.getDate()-7);return new Date(a.ts)>=w;});
    let html=`<div class="trk-kpi" style="margin-bottom:12px">
      <div class="kpi"><div class="kpi-n">${weekActs.reduce((s,a)=>s+a.hrs,0).toFixed(1)}</div><div class="kpi-l">Horas / semana</div></div>
      <div class="kpi"><div class="kpi-n">${weekActs.length}</div><div class="kpi-l">Actividades</div></div>
      <div class="kpi"><div class="kpi-n">$${weekActs.reduce((s,a)=>s+a.cost,0).toFixed(0)}</div><div class="kpi-l">Costo IA</div></div>
      <div class="kpi"><div class="kpi-n">${[...new Set(weekActs.filter(a=>a.proj).map(a=>a.proj))].length}</div><div class="kpi-l">Proyectos</div></div>
    </div>
    <div style="display:flex;align-items:center;justify-content:space-between;margin:0 0 10px">
      <span class="sec" style="margin:0">Hoy — ${today.toLocaleDateString('es-MX',{weekday:'long',day:'numeric',month:'short'})}</span>
      <span onclick="showSheet('m-log-activity');initActProjSelect()" style="font-size:12px;background:#0E0F12;color:#F8F7F5;padding:5px 11px;border-radius:20px;cursor:pointer">+ Registrar</span>
    </div>`;
    if(!todayActs.length){
      html+=`<div class="empty"><svg width="36" height="36" viewBox="0 0 40 40" fill="none"><circle cx="20" cy="20" r="16" stroke="currentColor" stroke-width="1.5"/><path d="M20 12v8l5 3" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg><p>Sin actividad registrada hoy.<br>Toca + para registrar.</p></div>`;
    } else {
      html+=`<div style="background:var(--bg2);border:1px solid var(--b);border-radius:var(--r);padding:4px 14px">
        ${todayActs.slice(0,25).map(a=>`<div class="act-row">
          <div class="act-dot ${a.tipo==='ia'||a.tipo==='skill'?'ai':a.tipo==='cliente'?'client':'project'}"></div>
          <div style="flex:1"><div class="act-title">${a.desc}</div><div class="act-meta">${a.tool||''}${a.proj?' · '+projLabel(a.proj):''}</div></div>
          <div style="text-align:right;flex-shrink:0"><div class="act-time">${fmtTime(a.ts)}</div>${a.hrs?`<div style="font-size:11px;color:var(--t2)">${a.hrs}h</div>`:''}</div>
        </div>`).join('')}
      </div>`;
    }
    el.innerHTML=html; return;
  }

  // ── CRM VIEW ──
  if(view==='crm') {
    const stages=['prospecto','propuesta','autorizado','completado'];
    const stageNames={prospecto:'Prospectos',propuesta:'Propuesta activa',autorizado:'Activos',completado:'Cerrados'};
    let html=`<div style="background:#0E0F12;border-radius:var(--r2);padding:18px;color:#F8F7F5;margin-bottom:12px">
      <div style="font-size:11px;opacity:.45;text-transform:uppercase;letter-spacing:.8px;margin-bottom:4px">Pipeline CRM</div>
      <div style="font-size:34px;font-weight:700;letter-spacing:-1.2px">${CLIENTES.length}<span style="font-size:16px;font-weight:400;opacity:.5"> clientes</span></div>
      <div style="font-size:12px;opacity:.5;margin-top:2px">Propuestas abiertas · $${CLIENTES.filter(c=>c.valor).reduce((s,c)=>s+c.valor,0).toLocaleString('es-MX')}</div>
    </div>
    <div class="trk-kpi" style="margin-bottom:12px">
      ${stages.map(s=>{const n=CLIENTES.filter(c=>c.estado===s).length;return`<div class="kpi"><div class="kpi-n">${n}</div><div class="kpi-l">${stageNames[s]}</div></div>`}).join('')}
    </div>`;
    stages.forEach(s=>{
      const items=CLIENTES.filter(c=>c.estado===s);
      if(!items.length) return;
      html+=`<div class="sec" style="margin:12px 0 8px">${stageNames[s]} (${items.length})</div>`;
      items.forEach(c=>{
        html+=`<div class="crow" onclick="openClient('${c.id}')">
          <div class="ib" style="background:var(--pd);display:flex;align-items:center;justify-content:center">${c.urgencia==='alta'?'<svg width="20" height="20" fill="none" viewBox="0 0 20 20"><circle cx="10" cy="10" r="5" fill="#ef4444"/><path d="M10 7.5v3" stroke="#fff" stroke-width="1.5" stroke-linecap="round"/><circle cx="10" cy="13" r=".8" fill="#fff"/></svg>':'<svg width="20" height="20" fill="none" viewBox="0 0 20 20"><circle cx="10" cy="7" r="3" stroke="currentColor" stroke-width="1.4"/><path d="M4 18c0-3.3 2.7-6 6-6s6 2.7 6 6" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg>'}</div>
          <div style="flex:1">
            <div style="font-size:15px;font-weight:500">${c.nombre}</div>
            <div style="font-size:12px;color:var(--t2);margin-top:1px">${c.empresa} · ${c.tipo}</div>
            ${c.nota?`<div style="font-size:11px;color:var(--t3);margin-top:2px">${c.nota}</div>`:''}
          </div>
          ${c.valor?`<div style="text-align:right;flex-shrink:0"><div style="font-size:13px;font-weight:600">$${c.valor.toLocaleString()}</div><div style="font-size:11px;color:var(--t2)">${c.moneda}</div></div>`:''}
        </div>`;
      });
    });
    el.innerHTML=html; return;
  }

  // ── DASHBOARD VIEW (default) ──
  let html='';

  // Hero KPI
  html+=`<div style="background:#0E0F12;border-radius:var(--r2);padding:20px;color:#F8F7F5;margin-bottom:12px">
    <div style="font-size:11px;opacity:.4;text-transform:uppercase;letter-spacing:.9px;margin-bottom:8px"><span class="live-dot" style="background:rgba(255,255,255,.5)"></span>HOY · ${today.toLocaleDateString('es-MX',{weekday:'long',day:'numeric',month:'short'})}</div>
    <div style="display:flex;align-items:flex-end;gap:12px;margin-bottom:12px">
      <div>
        <div style="font-size:44px;font-weight:700;letter-spacing:-2px;line-height:1">${todayHrs.toFixed(1)}<span style="font-size:20px;font-weight:400;opacity:.45"> hrs</span></div>
        <div style="font-size:12px;opacity:.5;margin-top:5px">${todayActs.length} actividades · $${todayCost.toFixed(0)} costo IA</div>
      </div>
      <div style="flex:1;display:flex;gap:5px;justify-content:flex-end;flex-wrap:wrap;align-self:center">
        <div style="background:rgba(255,255,255,.1);border-radius:20px;padding:4px 10px;font-size:11px">${aiActsToday.length} IA</div>
        <div style="background:rgba(255,255,255,.1);border-radius:20px;padding:4px 10px;font-size:11px">${activeProj.length} live</div>
      </div>
    </div>
    <div style="display:flex;gap:8px">
      <div onclick="showSheet('m-log-activity');initActProjSelect()" style="flex:1;background:rgba(255,255,255,.14);border-radius:10px;padding:10px;cursor:pointer;text-align:center;font-size:12px;font-weight:600">+ Registrar</div>
      <div onclick="switchTab('tracker',document.getElementById('nt-tracker'))" style="flex:1;background:rgba(255,255,255,.07);border-radius:10px;padding:10px;cursor:pointer;text-align:center;font-size:12px;color:rgba(255,255,255,.65)">Ver tracker</div>
      <div onclick="window.open('https://tracker.victor-ia.xyz','_blank')" style="background:rgba(255,255,255,.07);border-radius:10px;padding:10px;cursor:pointer;text-align:center;font-size:12px;color:rgba(255,255,255,.5)">↗</div>
    </div>
  </div>`;

  // 4 KPIs
  html+=`<div class="trk-kpi" style="margin-bottom:12px">
    <div class="kpi" onclick="switchTab('proyectos',document.getElementById('nt-proyectos'))" style="cursor:pointer">
      <div class="kpi-n">${activeProj.length}</div>
      <div class="kpi-l">Proyectos live</div>
      <div class="kpi-sub">${PROYECTOS.filter(p=>p.estado==='pendiente').length} pendientes</div>
    </div>
    <div class="kpi" onclick="switchTab('clientes',document.getElementById('nt-clientes'))" style="cursor:pointer">
      <div class="kpi-n">${pipeline.length}</div>
      <div class="kpi-l">En pipeline</div>
      <div class="kpi-sub">${urgentes.length} urgentes</div>
    </div>
    <div class="kpi" onclick="showScreen('s-finanzas')" style="cursor:pointer">
      <div class="kpi-n">$28k</div>
      <div class="kpi-l">Por cobrar</div>
      <div class="kpi-sub">MXN + USD</div>
    </div>
    <div class="kpi" onclick="switchTab('tracker',document.getElementById('nt-tracker'))" style="cursor:pointer">
      <div class="kpi-n">${ACTIVIDADES.length}</div>
      <div class="kpi-l">Actividades</div>
      <div class="kpi-sub">${[...new Set(ACTIVIDADES.filter(a=>a.tool).map(a=>a.tool))].length} tools</div>
    </div>
  </div>`;

  // Quick actions 4-grid
  html+=`<div class="sec" style="margin:0 0 10px">Acciones rápidas</div>
  <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin-bottom:16px">
    <div onclick="showScreen('s-chat')" class="card-tap" style="background:var(--bg2);border:1px solid var(--b);border-radius:14px;padding:14px 6px;text-align:center">
      <div style="margin-bottom:5px;display:flex;justify-content:center"><svg width="24" height="24" fill="none" viewBox="0 0 24 24"><path d="M4 3h16v12.5H13.5L10 20v-4.5H4V3z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/><path d="M12.5 7l-2 4.5h3l-2 4.5" stroke="#FFAA17" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg></div><div style="font-size:11px;font-weight:600">Chat IA</div>
    </div>
    <div onclick="showSheet('m-log-activity');initActProjSelect()" class="card-tap" style="background:var(--bg2);border:1px solid var(--b);border-radius:14px;padding:14px 6px;text-align:center">
      <div style="margin-bottom:5px;display:flex;justify-content:center"><svg width="24" height="24" fill="none" viewBox="0 0 24 24"><circle cx="12" cy="14" r="7.5" stroke="currentColor" stroke-width="1.5"/><path d="M12 10.5V14l3 1.5" stroke="#FFAA17" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/><path d="M9 3h6M12 3v2.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/><path d="M19.5 7l1.5-1.5" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/></svg></div><div style="font-size:11px;font-weight:600">Registrar</div>
    </div>
    <div onclick="showScreen('s-studio')" class="card-tap" style="background:var(--bg2);border:1px solid var(--b);border-radius:14px;padding:14px 6px;text-align:center">
      <div style="margin-bottom:5px;display:flex;justify-content:center"><svg width="24" height="24" fill="none" viewBox="0 0 24 24"><rect x="2.5" y="8" width="19" height="13.5" rx="2" stroke="currentColor" stroke-width="1.5"/><path d="M2.5 8h19v5H2.5z" fill="currentColor" opacity=".08"/><path d="M6.5 8V5l3 3M12 8V5l3 3M17.5 8V5l3 3" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/><path d="M10 14.5l6 3-6 3v-6z" fill="#FFAA17" opacity=".9"/></svg></div><div style="font-size:11px;font-weight:600">Estudio</div>
    </div>
    <div onclick="showSheet('m-elevenlabs')" class="card-tap" style="background:var(--bg2);border:1px solid var(--b);border-radius:14px;padding:14px 6px;text-align:center">
      <div style="margin-bottom:5px;display:flex;justify-content:center"><svg width="24" height="24" fill="none" viewBox="0 0 24 24"><rect x="9" y="2.5" width="6" height="11" rx="3" stroke="currentColor" stroke-width="1.5"/><path d="M5 13c0 3.9 3.1 7 7 7s7-3.1 7-7" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/><path d="M12 20v2" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/><rect x="9" y="2.5" width="6" height="5" rx="3" fill="#FFAA17" opacity=".25"/><path d="M9 9.5h6" stroke="#FFAA17" stroke-width="1.1" stroke-linecap="round" opacity=".5"/></svg></div><div style="font-size:11px;font-weight:600">Voz</div>
    </div>
  </div>`;

  // Urgent banner
  if(urgentes.length) {
    html+=`<div class="sec" style="margin:0 0 8px;display:flex;align-items:center;gap:6px"><svg width="8" height="8" viewBox="0 0 8 8" fill="none"><circle cx="4" cy="4" r="4" fill="#ef4444"/></svg>Urgente</div>`;
    urgentes.forEach(c=>{
      html+=`<div class="crow" onclick="openClient('${c.id}')">
        <div class="ib" style="background:rgba(239,68,68,.1);display:flex;align-items:center;justify-content:center"><svg width="20" height="20" fill="none" viewBox="0 0 20 20"><path d="M10 3L2 17h16L10 3z" stroke="#ef4444" stroke-width="1.5" stroke-linejoin="round"/><path d="M10 8.5v4" stroke="#ef4444" stroke-width="1.5" stroke-linecap="round"/><circle cx="10" cy="14.5" r=".9" fill="#ef4444"/></svg></div>
        <div style="flex:1">
          <div style="font-size:15px;font-weight:500">${c.nombre}</div>
          <div style="font-size:12px;color:var(--t2);margin-top:2px">${c.nota}</div>
        </div>
        <svg width="7" height="12" fill="none" class="chev"><path d="M1 1l5 5-5 5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>
      </div>`;
    });
  }

  // Activity feed (today if any, else last 5)
  const feedActs = todayActs.length ? todayActs.slice(0,6) : ACTIVIDADES.slice(0,5);
  if(feedActs.length) {
    html+=`<div style="display:flex;align-items:center;justify-content:space-between;margin:16px 0 8px">
      <span class="sec" style="margin:0">Actividad reciente</span>
      <span onclick="homePillClick('actividad')" style="font-size:12px;color:var(--t2);cursor:pointer">Ver todo</span>
    </div>
    <div style="background:var(--bg2);border:1px solid var(--b);border-radius:var(--r);padding:4px 14px">
      ${feedActs.map(a=>`<div class="act-row">
        <div class="act-dot ${a.tipo==='ia'||a.tipo==='skill'?'ai':a.tipo==='cliente'?'client':'project'}"></div>
        <div style="flex:1"><div class="act-title">${a.desc}</div><div class="act-meta">${a.tool||''}${a.proj?' · '+projLabel(a.proj):''}</div></div>
        <div class="act-time">${fmtTime(a.ts)}</div>
      </div>`).join('')}
    </div>`;
  } else {
    // No activity yet — show active projects
    html+=`<div class="sec" style="margin:16px 0 8px">Proyectos activos</div>`;
    activeProj.slice(0,4).forEach(p=>{
      html+=`<div class="crow" onclick="openProject('${p.id}')">
        <div class="ib" style="background:var(--pd)">${p.icon}</div>
        <div style="flex:1">
          <div style="font-size:15px;font-weight:500">${p.nombre}</div>
          <div style="font-size:12px;color:var(--t2);margin-top:1px">${p.desc}</div>
        </div>
        <svg width="7" height="12" fill="none" class="chev"><path d="M1 1l5 5-5 5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>
      </div>`;
    });
  }

  el.innerHTML=html;
}

// ═══════════════════════════ PROJECTS ═══════════════════════════
function filterProj(f, el) {
  document.querySelectorAll('#t-proyectos .pill').forEach(p => p.classList.remove('on'));
  el.classList.add('on');
  activeProjFilter = f;
  renderProjects(f);
}

function renderProjects(filter) {
  const el = document.getElementById('proj-list');
  const items = filter === 'todos' ? PROYECTOS : PROYECTOS.filter(p => p.estado === filter);
  el.innerHTML = items.map(p => `
    <div class="proj-card" onclick="openProject('${p.id}')">
      <div class="proj-meta">
        <div style="display:flex;align-items:center;gap:10px">
          <div class="ib" style="background:${p.color}20;border-radius:12px;font-size:22px">${p.icon}</div>
          <div>
            <div class="proj-name">${p.nombre}</div>
            <div class="proj-url">${p.url||'Sin deploy'}</div>
          </div>
        </div>
        <span class="badge ${p.estado==='activo'?'b-green':'b-gold'}">${p.estado}</span>
      </div>
      <div style="font-size:13px;color:var(--t2);line-height:1.5">${p.desc}</div>
      <div class="proj-footer">
        <span style="font-size:12px;color:var(--t3)">Actualizado ${p.lastUpdate}</span>
        <svg width="7" height="12" fill="none" class="chev"><path d="M1 1l5 5-5 5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>
      </div>
    </div>
  `).join('');
}

function openProject(id) {
  const p = PROYECTOS.find(x => x.id === id);
  if(!p) return;
  currentProjId = id;
  currentClientId = null;
  document.getElementById('pd-title').textContent = p.nombre;
  document.getElementById('pd-link-btn').onclick = () => p.url && window.open('https://'+p.url,'_blank');
  const notas = (NOTAS[id]||[]);
  document.getElementById('pd-body').innerHTML = `
    <div class="card" style="background:${p.color}15;border-color:${p.color}40">
      <div style="display:flex;align-items:center;gap:12px;margin-bottom:12px">
        <div style="font-size:36px">${p.icon}</div>
        <div><div style="font-size:18px;font-weight:700">${p.nombre}</div><div style="font-size:13px;color:var(--t2);margin-top:3px">${p.desc}</div></div>
      </div>
      <div style="display:flex;gap:8px;flex-wrap:wrap">
        <span class="badge ${p.estado==='activo'?'b-green':'b-gold'}"><span class="live-dot" style="${p.estado!=='activo'?'background:var(--gold)':''}"></span>${p.estado}</span>
        ${p.url ? `<span class="badge b-gray">${p.url}</span>` : ''}
      </div>
    </div>
    <div class="sec">Acciones rápidas</div>
    <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:16px">
      ${p.url ? `<div class="chip" onclick="window.open('https://${p.url}','_blank')">🔗 Ver sitio</div>` : ''}
      <div class="chip" onclick="openChatWithProject('${id}')">✨ Tarea IA</div>
      <div class="chip" onclick="showSheet('m-add-nota')">📝 Nota</div>
    </div>
    <div class="sec">Detalles</div>
    <div class="csec">
      <div class="crow2"><span class="cl">Estado</span><span class="cv"><span class="badge ${p.estado==='activo'?'b-green':'b-gold'}">${p.estado}</span></span></div>
      <div class="crow2"><span class="cl">Carpeta</span><span class="cv" style="font-size:12px">${p.carpeta||'—'}</span></div>
      <div class="crow2"><span class="cl">URL live</span><span class="cv" style="font-size:12px">${p.url||'—'}</span></div>
      <div class="crow2"><span class="cl">Última actualización</span><span class="cv">${p.lastUpdate}</span></div>
    </div>
    ${notas.length ? `<div class="sec">Notas</div>${notas.map(n=>`<div class="card"><div style="font-size:14px;line-height:1.6">${n.texto}</div><div style="font-size:12px;color:var(--t3);margin-top:6px">${n.fecha}</div></div>`).join('')}` : ''}
  `;
  showScreen('s-proj-detail');
}

function openChatWithProject(id) {
  const p = PROYECTOS.find(x => x.id === id);
  goBack();
  setTimeout(()=>{
    document.getElementById('chat-input').value = `Quiero hacer una tarea para el proyecto ${p.nombre}. `;
    showScreen('s-chat');
    document.getElementById('chat-input').focus();
  },300);
}

// ═══════════════════════════ CLIENTS ═══════════════════════════
function estadoBadgeText(e) {
  const map = {prospecto:'Prospecto',propuesta:'Propuesta enviada',autorizado:'Autorizado',completado:'Completado',perdido:'Perdido'};
  return map[e]||e;
}
function estadoBadgeClass(e) {
  const map = {prospecto:'b-gray',propuesta:'b-gold',autorizado:'b-green',completado:'b-green',perdido:'b-red'};
  return map[e]||'b-gray';
}

function renderClients(filter) {
  const stages = [{id:'todos',label:'Todos',n:CLIENTES.length},{id:'prospecto',label:'Prospectos',n:CLIENTES.filter(c=>c.estado==='prospecto').length},{id:'propuesta',label:'Propuesta',n:CLIENTES.filter(c=>c.estado==='propuesta').length},{id:'autorizado',label:'Activos',n:CLIENTES.filter(c=>c.estado==='autorizado').length}];
  document.getElementById('pipeline-bar').innerHTML = stages.map(s => `
    <div class="stg${filter===s.id||activeClientFilter===s.id?' on':''}" onclick="filterClients('${s.id}',this)">
      <div class="stg-n">${s.n}</div>
      <div class="stg-l">${s.label}</div>
    </div>
  `).join('');
  const items = filter==='todos' ? CLIENTES : CLIENTES.filter(c=>c.estado===filter);
  document.getElementById('client-list').innerHTML = items.length ? items.map(c => `
    <div class="crow" onclick="openClient('${c.id}')">
      <div class="ib" style="background:${c.urgencia==='alta'?'rgba(239,68,68,.15)':'var(--gd)'}">
        ${c.urgencia==='alta'?'⚠️':'👤'}
      </div>
      <div style="flex:1">
        <div style="display:flex;align-items:center;gap:8px;margin-bottom:3px">
          <span style="font-size:15px;font-weight:600">${c.nombre}</span>
          <span class="badge ${estadoBadgeClass(c.estado)}">${estadoBadgeText(c.estado)}</span>
        </div>
        <div style="font-size:13px;color:var(--t2)">${c.empresa} · ${c.tipo}</div>
        ${c.valor ? `<div style="font-size:13px;color:var(--gold);margin-top:2px">$${c.valor.toLocaleString('es-MX')} ${c.moneda}</div>` : ''}
      </div>
      <svg width="7" height="12" fill="none" class="chev"><path d="M1 1l5 5-5 5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>
    </div>
  `).join('') : `<div class="empty"><p>Sin clientes en esta etapa.</p></div>`;
}

function filterClients(f, el) {
  activeClientFilter = f;
  renderClients(f);
}

function openClient(id) {
  const c = CLIENTES.find(x => x.id === id);
  if(!c) return;
  currentClientId = id;
  currentProjId = null;
  document.getElementById('cd-title').textContent = c.nombre;
  const notas = (NOTAS[id]||[]);
  document.getElementById('cd-body').innerHTML = `
    <div class="card" style="background:var(--gd);border-color:${c.urgencia==='alta'?'var(--red)':'var(--g)'}40">
      <div style="font-size:22px;margin-bottom:10px">👤</div>
      <div style="font-size:20px;font-weight:700">${c.nombre}</div>
      <div style="font-size:14px;color:var(--t2);margin-top:4px">${c.empresa}</div>
      <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px">
        <span class="badge ${estadoBadgeClass(c.estado)}">${estadoBadgeText(c.estado)}</span>
        ${c.urgencia==='alta'?'<span class="badge b-red">🔴 Urgente</span>':''}
        ${c.valor?`<span class="badge b-gold">$${c.valor.toLocaleString('es-MX')} ${c.moneda}</span>`:''}
      </div>
    </div>
    <div class="sec">Información</div>
    <div class="csec">
      <div class="crow2"><span class="cl">Tipo de servicio</span><span class="cv">${c.tipo}</span></div>
      <div class="crow2"><span class="cl">Etapa</span><span class="cv"><span class="badge ${estadoBadgeClass(c.estado)}">${estadoBadgeText(c.estado)}</span></span></div>
      ${c.url?`<div class="crow2"><span class="cl">Propuesta URL</span><span class="cv" style="font-size:12px">${c.url}</span></div>`:''}
    </div>
    <div class="sec">Notas del cliente</div>
    <div class="card" style="margin-bottom:8px"><div style="font-size:14px;line-height:1.6;color:var(--t2)">${c.nota}</div></div>
    ${notas.map(n=>`<div class="card"><div style="font-size:14px;line-height:1.6">${n.texto}</div><div style="font-size:12px;color:var(--t3);margin-top:6px">${n.fecha}</div></div>`).join('')}
    <div class="sec">Acciones</div>
    <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:16px">
      <div class="chip" onclick="openChatWithClient('${id}')">✨ Tarea IA</div>
      ${c.estado==='propuesta'?`<div class="chip" onclick="advanceClient('${id}')">✅ Marcar autorizado</div>`:''}
      <div class="chip" onclick="showSheet('m-add-nota')">📝 Nota</div>
      ${c.url?`<div class="chip" onclick="window.open('https://${c.url}','_blank')">🔗 Ver propuesta</div>`:''}
    </div>
  `;
  showScreen('s-client-detail');
}

function openChatWithClient(id) {
  const c = CLIENTES.find(x => x.id === id);
  goBack();
  setTimeout(()=>{
    document.getElementById('chat-input').value = `Tarea para cliente ${c.nombre} (${c.empresa}): `;
    showScreen('s-chat');
    document.getElementById('chat-input').focus();
  },300);
}

function addProject() {
  const nombre = document.getElementById('np-nombre').value.trim();
  if(!nombre) return;
  const id = 'p-'+Date.now();
  PROYECTOS.unshift({id,nombre,estado:document.getElementById('np-estado').value,url:document.getElementById('np-url').value.trim(),carpeta:'',icon:'📁',color:'#888888',desc:document.getElementById('np-desc').value.trim(),lastUpdate:new Date().toLocaleDateString('es-MX')});
  saveProyectos();
  renderProjects(activeProjFilter);
  closeSheet(document.getElementById('m-new-proj'));
  showToast('✓ Proyecto registrado');
}

function advanceClient(id) {
  const c = CLIENTES.find(x => x.id === id);
  if(c) { c.estado = 'autorizado'; renderClients(activeClientFilter); openClient(id); }
}

function addClient() {
  const nombre = document.getElementById('nc-nombre').value.trim();
  const empresa = document.getElementById('nc-empresa').value.trim();
  const tipo = document.getElementById('nc-tipo').value.trim();
  const estado = document.getElementById('nc-etapa').value;
  if(!nombre) return;
  CLIENTES.unshift({id:'c-'+Date.now(),nombre,empresa,estado,tipo,valor:0,moneda:'MXN',url:'',urgencia:'baja',nota:'Nuevo cliente registrado desde Brain Tracker'});
  renderClients(activeClientFilter);
  renderHomeDashboard('dashboard');
  closeSheet(document.getElementById('m-new-client'));
}

function saveNota() {
  const texto = document.getElementById('nota-text').value.trim();
  if(!texto) return;
  const id = currentClientId || currentProjId;
  if(!NOTAS[id]) NOTAS[id] = [];
  NOTAS[id].push({texto, fecha: new Date().toLocaleDateString('es-MX')});
  localStorage.setItem('vib-notas', JSON.stringify(NOTAS));
  document.getElementById('nota-text').value = '';
  closeSheet(document.getElementById('m-add-nota'));
  if(currentClientId) openClient(currentClientId);
  else if(currentProjId) openProject(currentProjId);
}

// ═══════════════════════════ MÁS STATS ═══════════════════════════
function renderMasStats() {
  document.getElementById('mas-stats').innerHTML = `
    <div class="scard"><div class="scard-n">${AGENTS.length}</div><div class="scard-l">Agentes</div></div>
    <div class="scard"><div class="scard-n">${RATINGS.length}</div><div class="scard-l">Ratings</div></div>
    <div class="scard"><div class="scard-n">${ACTIVIDADES.length}</div><div class="scard-l">Actividades</div></div>
  `;
}

// ═══════════════════════════ AGENTS ═══════════════════════════
function renderAgents() {
  const el = document.getElementById('skills-body');
  if(!el) return;
  const superAgent = AGENTS[0];
  let html = `
  <div class="mag-banner" onclick="showScreen('s-multiagentes');initMagScreen()">
    <div class="mag-banner-icon">⚡</div>
    <div class="mag-banner-title">Multi-Agentes — Antigravity 2.0</div>
    <div class="mag-banner-desc">Lanza varios agentes especializados en paralelo con una sola tarea. Todos trabajan al mismo tiempo y entregan resultados simultáneos.</div>
    <div class="mag-banner-cta">▶ Abrir panel multi-agente</div>
  </div>
  <div class="ag-hero" onclick="openAgentChat('super')">
    <div style="display:flex;align-items:center;gap:14px;margin-bottom:14px">
      <div style="width:52px;height:52px;background:#FFFFFF;border-radius:14px;display:flex;align-items:center;justify-content:center;font-size:26px;flex-shrink:0">🧠</div>
      <div>
        <div style="font-size:19px;font-weight:700">Super Agente</div>
        <div style="font-size:13px;color:var(--t2);margin-top:2px">Hace todo — pídele cualquier cosa</div>
      </div>
    </div>
    <div style="background:#FFFFFF;color:#0A0A0A;border-radius:10px;padding:12px;text-align:center;font-size:14px;font-weight:600">▶ Abrir chat</div>
  </div>
  <div class="sec" style="margin-top:4px">Agentes especializados</div>
  <div class="ag-grid">
    ${AGENTS.slice(1).map(a=>`
      <div class="ag-card" onclick="openAgentChat('${a.id}')">
        <div class="ag-card-icon">${a.icon}</div>
        <div class="ag-card-name">${a.name}</div>
        <div class="ag-card-desc">${a.desc}</div>
        <div class="ag-badge">Tocar para chatear</div>
      </div>
    `).join('')}
  </div>`;
  el.innerHTML = html;
}

function openAgentChat(id) {
  const agent = AGENTS.find(a=>a.id===id) || AGENTS[0];
  activeAgent = agent;
  // Update chat header
  const chatAgentPill = document.getElementById('chat-agent-pill');
  if(chatAgentPill) {
    const modelTag = agent.model ? ` <span style="font-size:10px;opacity:.55;font-weight:400">${agent.model.replace('anthropic/','').replace('gemini-','gem-')}</span>` : '';
    chatAgentPill.innerHTML = getAgentSVGIcon(agent.id) + agent.name + modelTag;
  }
  // Go back if on agents screen, then open chat
  if(screenStack.includes('s-skills')) goBack();
  setTimeout(()=>{
    showScreen('s-chat');
    renderChatMessages();
  }, 50);
}

// ═══════════════════════════ MULTI-AGENTES (Antigravity 2.0) ═══════════════════════════

const MAG_AGENTS = [
  {id:'web',     icon:'🌐', name:'Diseñador Web',  sys:'Eres un experto diseñador web. Respondes con estructura clara: título, ideas clave de diseño, paleta sugerida y elementos de UI recomendados. Sé concreto y práctico.'},
  {id:'copy',    icon:'✍️', name:'Copywriter',     sys:'Eres un copywriter de lujo. Respondes con: propuesta de valor principal, headline, subheadline, y 3 puntos de venta clave. Sé persuasivo y premium.'},
  {id:'seo',     icon:'📈', name:'SEO',            sys:'Eres un especialista SEO técnico. Respondes con: keywords objetivo, estructura de contenido recomendada, y 5 acciones SEO prioritarias. Sé específico.'},
  {id:'social',  icon:'📱', name:'Social Media',   sys:'Eres un estratega de redes sociales. Respondes con: plataforma prioritaria, tipo de contenido, frecuencia sugerida y 2-3 ideas de posts concretos. Sé viral.'},
  {id:'gerente', icon:'📋', name:'Project Manager',sys:'Eres un gerente de proyectos. Respondes con: desglose de fases, estimación de tiempo, riesgos principales y próximos pasos concretos. Sé ejecutable.'},
  {id:'finanzas',icon:'💰', name:'CFO',            sys:'Eres el CFO. Respondes con: estimación de inversión, ROI esperado, modelo de precios sugerido y métricas financieras clave. Sé realista y con números.'},
  {id:'auto',    icon:'⚙️', name:'Automatizaciones',sys:'Eres un experto en automatizaciones. Respondes con: qué automatizar, herramientas sugeridas (n8n/Zapier/Make), flujo de proceso y ahorro de tiempo estimado.'},
  {id:'dl',      icon:'🔬', name:'Estratega IA',   sys:'Eres un estratega de IA aplicada. Respondes con: cómo aplicar IA al proyecto, modelos sugeridos, caso de uso principal y diferenciador competitivo. Sé innovador.'},
];

let magSelected = new Set(['web','copy','seo','social']);
let magRunning = false;

function initMagScreen() {
  renderMagAgents();
  updateMagSelCount();
}

function renderMagAgents() {
  const g = document.getElementById('mag-agent-grid');
  if (!g) return;
  g.innerHTML = MAG_AGENTS.map(a => `
    <div class="mag-agent-card ${magSelected.has(a.id)?'sel':''}" id="mag-card-${a.id}" onclick="magToggle('${a.id}')">
      <div class="mag-agent-icon">${a.icon}</div>
      <div class="mag-agent-info">
        <div class="mag-agent-name">${a.name}</div>
      </div>
      <div class="mag-chk">${magSelected.has(a.id)?'✓':''}</div>
    </div>
  `).join('');
}

function magToggle(id) {
  if (magSelected.has(id)) {
    if (magSelected.size <= 2) return; // minimum 2
    magSelected.delete(id);
  } else {
    magSelected.add(id);
  }
  const card = document.getElementById('mag-card-' + id);
  const agent = MAG_AGENTS.find(a => a.id === id);
  if (card) {
    card.classList.toggle('sel', magSelected.has(id));
    const chk = card.querySelector('.mag-chk');
    if (chk) chk.textContent = magSelected.has(id) ? '✓' : '';
  }
  updateMagSelCount();
}

function updateMagSelCount() {
  const el = document.getElementById('mag-sel-count');
  if (el) el.textContent = `(${magSelected.size} seleccionados)`;
}

async function magLaunch() {
  if (magRunning) return;
  const taskEl = document.getElementById('mag-task');
  const task = taskEl?.value?.trim();
  if (!task) { taskEl?.focus(); return; }

  magRunning = true;
  const btn = document.getElementById('mag-launch-btn');
  const ico = document.getElementById('mag-launch-ico');
  const txt = document.getElementById('mag-launch-txt');
  const resultsEl = document.getElementById('mag-results');

  btn.disabled = true;
  ico.innerHTML = '<div class="mag-spinner"></div>';
  txt.textContent = 'Lanzando agentes...';

  const selectedAgents = MAG_AGENTS.filter(a => magSelected.has(a.id));

  // Show skeleton cards immediately
  resultsEl.innerHTML = selectedAgents.map(a => `
    <div class="mag-result-card" id="mag-res-${a.id}">
      <div class="mag-result-hd">
        <div class="mag-result-icon">${a.icon}</div>
        <div class="mag-result-name">${a.name}</div>
        <div class="mag-result-badge">⏳ trabajando...</div>
      </div>
      <div class="mag-result-body" style="color:var(--t4)">Procesando con Gemini 3.5 Flash...</div>
    </div>
  `).join('');

  try {
    const resp = await fetch('/api/antigravity', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ task, agents: selectedAgents }),
    });
    const data = await resp.json();

    if (data.results) {
      // Show engine tag
      resultsEl.insertAdjacentHTML('afterbegin',
        `<div class="mag-engine-tag">Motor: ${data.engine === 'antigravity' ? '⚡ Google Antigravity 2.0' : '🔵 Gemini 3.5 Flash paralelo'}</div>`
      );
      for (const r of data.results) {
        const card = document.getElementById('mag-res-' + r.id);
        if (card) {
          card.querySelector('.mag-result-badge').textContent = '✓ listo';
          card.querySelector('.mag-result-badge').style.color = 'var(--green)';
          card.querySelector('.mag-result-body').style.color = '';
          card.querySelector('.mag-result-body').textContent = r.text || '(sin respuesta)';
        }
      }
    } else {
      resultsEl.innerHTML = `<div class="mag-result-card"><div class="mag-result-body">⚠️ ${data.error || 'Error desconocido'}</div></div>`;
    }
  } catch (e) {
    resultsEl.innerHTML = `<div class="mag-result-card"><div class="mag-result-body">⚠️ Error de red: ${e.message}</div></div>`;
  }

  magRunning = false;
  btn.disabled = false;
  ico.textContent = '⚡';
  txt.textContent = 'Lanzar en paralelo';
}

function renderAgentSelectList() {
  const el = document.getElementById('agent-select-list');
  if(!el) return;
  el.innerHTML = AGENTS.map(a=>`
    <div class="crow" onclick="openAgentChat('${a.id}');closeSheet(document.getElementById('m-agent-select'))" style="${activeAgent.id===a.id?'background:var(--pd);border-radius:var(--r);':''}">
      <div class="ib" style="background:var(--bg3);font-size:20px">${a.icon}</div>
      <div style="flex:1">
        <div style="font-size:15px;font-weight:500">${a.name}</div>
        <div style="font-size:12px;color:var(--t2);margin-top:2px">${a.desc}</div>
      </div>
      ${activeAgent.id===a.id?'<span style="font-size:11px;background:var(--t1);color:var(--bg);padding:3px 9px;border-radius:20px">Activo</span>':''}
    </div>
  `).join('');
}

// ═══════════════════════════ MEMORIA ═══════════════════════════
function renderMemoria() {
  document.getElementById('memoria-body').innerHTML = `
    <div class="sec">Diarios por tema</div>
    ${MEMORIA_DATA.map(m => `
      <div class="crow" onclick="showMemoriaDiary('${m.id}')">
        <div class="ib" style="background:var(--pd)">${m.icon}</div>
        <div style="flex:1">
          <div style="font-size:15px;font-weight:500">${m.titulo}</div>
          <div style="font-size:13px;color:var(--t2);margin-top:2px">${m.desc}</div>
        </div>
        <svg width="7" height="12" fill="none" class="chev"><path d="M1 1l5 5-5 5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>
      </div>
    `).join('')}
    <div class="sec">Punto de parada</div>
    <div class="card">
      <div style="font-size:13px;font-weight:600;color:var(--p2);margin-bottom:8px">📍 Última sesión: 2026-05-22</div>
      <div style="font-size:13px;color:var(--t2);line-height:1.6">Skills nuevos: youtube-transcript, ollama-cliente-setup, openrouter-cliente, groq-api-setup, n8n-ia-local, codex-openrouter<br><br>🔴 Pendiente urgente: propuesta Rosa Laura Ubeda (video+foto inmobiliaria)</div>
    </div>
  `;
}

function showMemoriaDiary(id) {
  const m = MEMORIA_DATA.find(x => x.id === id);
  goBack();
  setTimeout(()=>{
    document.getElementById('chat-input').value = `Resume el diario ${m.titulo}: ¿cuál es el estado actual y qué hay pendiente?`;
    showScreen('s-chat');
    document.getElementById('chat-input').focus();
  },300);
}

// ═══════════════════════════ FINANZAS ═══════════════════════════
const FINANZAS_DATA = {
  periodo: 'Jul 2025 – May 2026',
  tipoCambio: 18.67,
  saldoCaja: 1248.48,
  totalEgresosHistorico: 288997.24,
  ingresos: [
    {concepto:'Anticipo Samir El Sharkawi — Sep', monto:10000},
    {concepto:'Anticipo Samir El Sharkawi — Oct', monto:15000},
    {concepto:'Roes & Co — Anticipo Nov', monto:12909.48},
    {concepto:'Roes & Co — Mensualidad Dic', monto:14000},
    {concepto:'Roes & Co — Mensualidad Ene', monto:21000},
    {concepto:'Roes & Co — Mensualidad Feb', monto:15000},
    {concepto:'Roes & Co — Mensualidad Mar', monto:15000},
    {concepto:'Roes & Co — Mensualidad Abr', monto:15000},
  ],
  gastosMensuales: [
    {concepto:'Claude Code / Anthropic', cat:'IA', monto:2501.39},
    {concepto:'Higgsfield AI', cat:'Video', monto:2267.77},
    {concepto:'ElevenLabs Agentes', cat:'Audio', monto:1734.05},
    {concepto:'Adobe Creative Cloud', cat:'Diseño', monto:1611.29},
    {concepto:'GHL / Nokodo', cat:'CRM', monto:1046.71},
    {concepto:'Hosting + Dominio', cat:'Infra', monto:490.99},
    {concepto:'HubSpot', cat:'CRM', monto:368.50},
    {concepto:'ChatGPT Pro', cat:'IA', monto:413.39},
    {concepto:'Perplexity Pro', cat:'IA', monto:349.90},
    {concepto:'OpenRouter', cat:'IA', monto:187.98},
    {concepto:'Canva Pro', cat:'Diseño', monto:330.00},
    {concepto:'Nord VPN', cat:'Infra', monto:179.80},
  ],
  gastosUnicos: [
    {concepto:'ASUS Laptop Zenbook Duo OLED', monto:33599.20},
    {concepto:'Escritorio + Silla oficina', monto:2898.55},
    {concepto:'Notario / Constitución empresa', monto:24894.24},
    {concepto:'Nómina Pablo Solar (Jul-Sep)', monto:44350.00},
    {concepto:'Amedia Social ADS', monto:15000},
    {concepto:'Programador HubSpot externo', monto:4050},
    {concepto:'India N8N Soporte', monto:24096.17},
    {concepto:'Nokodo — Configuración inicial', monto:18475.40},
    {concepto:'HeyGen (3 meses)', monto:5511.47},
    {concepto:'Manus IA', monto:3747},
    {concepto:'Runway ML (varios meses)', monto:6586.29},
    {concepto:'LTX Studio (6 meses)', monto:2339.25},
    {concepto:'Otros (Airtable, Blotato, etc.)', monto:16449.87},
  ],
  porCobrar: [
    {cliente:'Samir El Sharkawi', monto:15900, prioridad:'Alta'},
    {cliente:'Roes & Co', monto:12909.48, prioridad:'Alta'},
    {cliente:'Rohan Goyal', monto:12070.72, prioridad:'Media'},
  ],
  porPagar: [
    {proveedor:'Andrés Mateos (préstamo)', monto:286003.14, prioridad:'Alta'},
    {proveedor:'Pablo Solar — Nómina', monto:120000, prioridad:'Alta'},
    {proveedor:'The Nucleo Madrid', monto:19315.21, prioridad:'Media'},
  ],
  deudaAndres: {pagoMensual:11916.81, mesesPagados:3, pendiente:250252.70},
};

function renderFinanzas() {
  const F = FINANZAS_DATA;
  const totalIngresos = F.ingresos.reduce((a,i)=>a+i.monto,0);
  const totalMensual = F.gastosMensuales.reduce((a,g)=>a+g.monto,0);
  const meses = 11;
  const totalSoftware = totalMensual * meses;
  const totalUnicos = F.gastosUnicos.reduce((a,g)=>a+g.monto,0);
  const totalEgresos = totalSoftware + totalUnicos;
  const utilidadNeta = totalIngresos - totalEgresos;
  const margenNeto = totalIngresos > 0 ? (utilidadNeta / totalIngresos * 100).toFixed(1) : 0;
  const totalPorCobrar = F.porCobrar.reduce((a,c)=>a+c.monto,0);
  const totalPorPagar = F.porPagar.reduce((a,p)=>a+p.monto,0);
  const activoCirculante = F.saldoCaja + totalPorCobrar;
  const activoFijo = 37603.75;
  const totalActivos = activoCirculante + activoFijo;
  const capitalContable = totalActivos - totalPorPagar;
  const mx = n => '$'+Math.abs(n).toLocaleString('es-MX',{minimumFractionDigits:0,maximumFractionDigits:0});
  const mxk = n => (n>=0?'':'−')+'$'+(Math.abs(n)/1000).toFixed(1)+'k';
  const col = n => n>=0?'color:var(--green,#22c55e)':'color:var(--red,#ef4444)';
  const runway = ((F.saldoCaja+totalPorCobrar)/totalMensual).toFixed(1);
  document.getElementById('finanzas-body').innerHTML = `
    <!-- KPI heroes -->
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:16px">
      <div class="fc" style="background:var(--bg2);border:1px solid var(--b2);padding:14px">
        <div class="fc-label">📈 Ingresos totales</div>
        <div class="fc-amount" style="font-size:20px;${col(totalIngresos)}">${mx(totalIngresos)}</div>
        <div class="fc-sub">Jul 2025 – May 2026</div>
      </div>
      <div class="fc" style="background:var(--bg2);border:1px solid var(--b2);padding:14px">
        <div class="fc-label">📉 Egresos totales</div>
        <div class="fc-amount" style="font-size:20px;color:var(--red,#ef4444)">${mx(totalEgresos)}</div>
        <div class="fc-sub">Software + únicos</div>
      </div>
      <div class="fc" style="background:var(--bg2);border:1px solid var(--b);padding:14px">
        <div class="fc-label">💰 Utilidad neta</div>
        <div class="fc-amount" style="font-size:20px;${col(utilidadNeta)}">${mx(utilidadNeta)}</div>
        <div class="fc-sub">Margen ${margenNeto}%</div>
      </div>
      <div class="fc" style="background:var(--bg2);border:1px solid var(--b);padding:14px">
        <div class="fc-label">🏦 Saldo en caja</div>
        <div class="fc-amount" style="font-size:20px;${col(F.saldoCaja)}">${mx(F.saldoCaja)}</div>
        <div class="fc-sub">Runway ${runway} meses</div>
      </div>
      <div class="fc" style="background:var(--bg3);border:1px solid var(--b);padding:14px">
        <div class="fc-label">⏳ Por cobrar</div>
        <div class="fc-amount" style="font-size:20px;color:var(--gold)">${mx(totalPorCobrar)}</div>
        <div class="fc-sub">${F.porCobrar.length} clientes pendientes</div>
      </div>
      <div class="fc" style="background:var(--bg3);border:1px solid var(--b);padding:14px">
        <div class="fc-label">⚠️ Por pagar</div>
        <div class="fc-amount" style="font-size:20px;color:var(--red,#ef4444)">${mx(totalPorPagar)}</div>
        <div class="fc-sub">${F.porPagar.length} obligaciones</div>
      </div>
    </div>

    <!-- Estado de Resultados -->
    <div class="sec">Estado de Resultados</div>
    <div class="csec">
      <div style="font-size:11px;color:var(--t3);text-transform:uppercase;letter-spacing:.6px;padding:8px 0 4px">Ingresos</div>
      ${F.ingresos.map(i=>`
        <div class="crow2">
          <span class="cl">${i.concepto}</span>
          <span class="cv" style="color:var(--green,#22c55e)">${mx(i.monto)}</span>
        </div>
      `).join('')}
      <div class="crow2" style="border-top:1px solid var(--b);margin-top:4px;padding-top:6px">
        <span class="cl" style="font-weight:600">Total Ingresos</span>
        <span class="cv" style="color:var(--green,#22c55e);font-weight:700">${mx(totalIngresos)}</span>
      </div>
      <div style="font-size:11px;color:var(--t3);text-transform:uppercase;letter-spacing:.6px;padding:8px 0 4px;margin-top:4px">Egresos Software (${meses} meses)</div>
      ${F.gastosMensuales.map(g=>`
        <div class="crow2">
          <span class="cl">${g.concepto}</span>
          <span class="cv" style="color:var(--red,#ef4444)">${mx(g.monto)}/mo</span>
        </div>
      `).join('')}
      <div class="crow2" style="border-top:1px solid var(--b);margin-top:4px;padding-top:6px">
        <span class="cl" style="font-weight:600">Total Software</span>
        <span class="cv" style="color:var(--red,#ef4444);font-weight:700">${mx(totalSoftware)}</span>
      </div>
      <div style="font-size:11px;color:var(--t3);text-transform:uppercase;letter-spacing:.6px;padding:8px 0 4px;margin-top:4px">Gastos Únicos</div>
      ${F.gastosUnicos.map(g=>`
        <div class="crow2">
          <span class="cl">${g.concepto}</span>
          <span class="cv" style="color:var(--red,#ef4444)">${mx(g.monto)}</span>
        </div>
      `).join('')}
      <div class="crow2" style="border-top:1px solid var(--b);margin-top:4px;padding-top:6px">
        <span class="cl" style="font-weight:600">Total Egresos</span>
        <span class="cv" style="color:var(--red,#ef4444);font-weight:700">${mx(totalEgresos)}</span>
      </div>
      <div class="crow2" style="border-top:2px solid var(--b2);margin-top:8px;padding-top:8px">
        <span class="cl" style="font-weight:700;font-size:14px">UTILIDAD NETA</span>
        <span class="cv" style="${col(utilidadNeta)};font-weight:700;font-size:14px">${mx(utilidadNeta)}</span>
      </div>
    </div>

    <!-- Balance General -->
    <div class="sec" style="margin-top:12px">Balance General</div>
    <div class="csec">
      <div style="font-size:11px;color:var(--t3);text-transform:uppercase;letter-spacing:.6px;padding:8px 0 4px">Activos</div>
      <div class="crow2"><span class="cl">Caja y bancos</span><span class="cv">${mx(F.saldoCaja)}</span></div>
      ${F.porCobrar.map(c=>`<div class="crow2"><span class="cl">Por cobrar — ${c.cliente}</span><span class="cv">${mx(c.monto)}</span></div>`).join('')}
      <div class="crow2"><span class="cl">Activo fijo (equipo)</span><span class="cv">${mx(activoFijo)}</span></div>
      <div class="crow2" style="border-top:1px solid var(--b);margin-top:4px;padding-top:6px">
        <span class="cl" style="font-weight:600">Total Activos</span>
        <span class="cv" style="font-weight:700;color:var(--green,#22c55e)">${mx(totalActivos)}</span>
      </div>
      <div style="font-size:11px;color:var(--t3);text-transform:uppercase;letter-spacing:.6px;padding:8px 0 4px;margin-top:4px">Pasivos</div>
      ${F.porPagar.map(p=>`<div class="crow2"><span class="cl">${p.concepto}</span><span class="cv" style="color:var(--red,#ef4444)">${mx(p.monto)}</span></div>`).join('')}
      <div class="crow2" style="border-top:1px solid var(--b);margin-top:4px;padding-top:6px">
        <span class="cl" style="font-weight:600">Total Pasivos</span>
        <span class="cv" style="color:var(--red,#ef4444);font-weight:700">${mx(totalPorPagar)}</span>
      </div>
      <div class="crow2" style="border-top:2px solid var(--b2);margin-top:8px;padding-top:8px">
        <span class="cl" style="font-weight:700;font-size:14px">Capital Contable</span>
        <span class="cv" style="${col(capitalContable)};font-weight:700;font-size:14px">${mx(capitalContable)}</span>
      </div>
    </div>

    <!-- Flujo de Efectivo -->
    <div class="sec" style="margin-top:12px">Flujo de Efectivo</div>
    <div class="csec">
      <div class="crow2"><span class="cl">Saldo inicial (Jul 2025)</span><span class="cv">${mx(F.saldoInicial)}</span></div>
      <div class="crow2"><span class="cl">+ Ingresos cobrados</span><span class="cv" style="color:var(--green,#22c55e)">${mx(totalIngresos - totalPorCobrar)}</span></div>
      <div class="crow2"><span class="cl">− Egresos pagados</span><span class="cv" style="color:var(--red,#ef4444)">${mx(totalEgresos)}</span></div>
      <div class="crow2" style="border-top:2px solid var(--b2);margin-top:8px;padding-top:8px">
        <span class="cl" style="font-weight:700;font-size:14px">Saldo final</span>
        <span class="cv" style="${col(F.saldoCaja)};font-weight:700;font-size:14px">${mx(F.saldoCaja)}</span>
      </div>
    </div>

    <!-- Gastos Mensuales Breakdown -->
    <div class="sec" style="margin-top:12px">Gastos Mensuales (${mx(totalMensual)}/mo)</div>
    <div style="background:var(--bg2);border:1px solid var(--b);border-radius:var(--r2);padding:12px;margin-bottom:12px">
      ${F.gastosMensuales.map(g=>{
        const pct = (g.monto/totalMensual*100).toFixed(0);
        return `<div style="margin-bottom:10px">
          <div style="display:flex;justify-content:space-between;font-size:13px;margin-bottom:3px">
            <span>${g.concepto}</span>
            <span style="color:var(--t2)">${mx(g.monto)} (${pct}%)</span>
          </div>
          <div style="height:4px;background:var(--bg3);border-radius:2px">
            <div style="height:100%;width:${pct}%;background:var(--gold);border-radius:2px;transition:width .6s"></div>
          </div>
        </div>`;
      }).join('')}
    </div>

    <button class="btn-ghost" onclick="window.open('https://docs.google.com/spreadsheets/d/1rmoA61km6UvDYxEJdV_UhNZrKZDYjmudzpXUImPVMhM','_blank')">📊 Abrir Google Sheet completo</button>
  `;
}

// ═══════════════════════════ CONFIG ═══════════════════════════
function renderConfig() {
  document.getElementById('config-body').innerHTML = `
    <div style="background:#0E0F12;border-radius:var(--r2);padding:18px;margin-bottom:16px;color:#F8F7F5">
      <div style="font-size:11px;opacity:.4;text-transform:uppercase;letter-spacing:.8px;margin-bottom:4px">Victor IA Brain Tracker</div>
      <div style="font-size:16px;font-weight:600">Centro de Comando IA</div>
      <div style="font-size:12px;opacity:.5;margin-top:4px">Acceso directo · Todo en localStorage</div>
    </div>
    <div class="sec">Perfil y agencia</div>
    <div class="csec">
      <div class="crow2" style="flex-direction:column;align-items:flex-start;gap:6px">
        <span class="cl">Tu nombre</span>
        <input class="tinput" id="cfg-username" placeholder="Victor" value="${CFG.userName}" oninput="saveCfg()">
      </div>
      <div class="crow2" style="flex-direction:column;align-items:flex-start;gap:6px">
        <span class="cl">Nombre de la agencia</span>
        <input class="tinput" id="cfg-agency" placeholder="Victor IA" value="${CFG.agencyName}" oninput="saveCfg()">
      </div>
    </div>
    <div class="sec">Claude API</div>
    <div class="csec">
      <div class="crow2" style="flex-direction:column;align-items:flex-start;gap:6px">
        <span class="cl">API Key Anthropic</span>
        <input class="tinput" id="cfg-apikey" type="password" placeholder="sk-ant-api03-..." value="${CFG.apiKey}" oninput="saveCfg()">
      </div>
      <div class="crow2" style="flex-direction:column;align-items:flex-start;gap:6px">
        <span class="cl">Modelo</span>
        <select class="tinput" id="cfg-model" onchange="saveCfg()">
          <optgroup label="🟣 Anthropic (Claude)">
            <option value="claude-sonnet-4-6" ${CFG.model==='claude-sonnet-4-6'?'selected':''}>Claude Sonnet 4.6 ⭐ recomendado</option>
            <option value="claude-opus-4-7" ${CFG.model==='claude-opus-4-7'?'selected':''}>Claude Opus 4.7 — máxima calidad</option>
            <option value="anthropic/claude-haiku-4.5" ${CFG.model==='anthropic/claude-haiku-4.5'?'selected':''}>Claude Haiku 4.5 — ultrarrápido, económico</option>
          </optgroup>
          <optgroup label="🟢 OpenAI (GPT)">
            <option value="openai/gpt-4o" ${CFG.model==='openai/gpt-4o'?'selected':''}>GPT-4o — multimodal, tool use</option>
            <option value="openai/gpt-4o-mini" ${CFG.model==='openai/gpt-4o-mini'?'selected':''}>GPT-4o Mini — rápido y económico</option>
            <option value="openai/o3" ${CFG.model==='openai/o3'?'selected':''}>o3 — razonamiento avanzado</option>
            <option value="openai/o4-mini" ${CFG.model==='openai/o4-mini'?'selected':''}>o4-mini — razonamiento rápido</option>
          </optgroup>
          <optgroup label="🔵 Google (Gemini — API directa)">
            <option value="gemini-3.5-flash" ${CFG.model==='gemini-3.5-flash'?'selected':''}>Gemini 3.5 Flash ⭐ recomendado — rápido, potente</option>
            <option value="gemini-3.1-flash-lite" ${CFG.model==='gemini-3.1-flash-lite'?'selected':''}>Gemini 3.1 Flash Lite — ultrarrápido, económico</option>
            <option value="gemini-3-flash-preview" ${CFG.model==='gemini-3-flash-preview'?'selected':''}>Gemini 3 Flash Preview</option>
            <option value="gemini-3-pro-preview" ${CFG.model==='gemini-3-pro-preview'?'selected':''}>Gemini 3 Pro Preview — máxima calidad</option>
            <option value="gemini-2.5-flash" ${CFG.model==='gemini-2.5-flash'?'selected':''}>Gemini 2.5 Flash</option>
            <option value="gemini-2.5-pro" ${CFG.model==='gemini-2.5-pro'?'selected':''}>Gemini 2.5 Pro — 1M contexto</option>
          </optgroup>
          <optgroup label="🦙 Meta (Llama)">
            <option value="meta-llama/llama-4-maverick" ${CFG.model==='meta-llama/llama-4-maverick'?'selected':''}>Llama 4 Maverick — multimodal</option>
            <option value="meta-llama/llama-4-scout" ${CFG.model==='meta-llama/llama-4-scout'?'selected':''}>Llama 4 Scout — rápido</option>
            <option value="meta-llama/llama-3.3-70b-instruct" ${CFG.model==='meta-llama/llama-3.3-70b-instruct'?'selected':''}>Llama 3.3 70B</option>
          </optgroup>
          <optgroup label="🌀 Mistral">
            <option value="mistralai/mistral-large-2411" ${CFG.model==='mistralai/mistral-large-2411'?'selected':''}>Mistral Large — código y análisis</option>
            <option value="mistralai/mistral-small-3.2-24b-instruct" ${CFG.model==='mistralai/mistral-small-3.2-24b-instruct'?'selected':''}>Mistral Small 24B</option>
          </optgroup>
          <optgroup label="🐋 DeepSeek">
            <option value="deepseek/deepseek-r1" ${CFG.model==='deepseek/deepseek-r1'?'selected':''}>DeepSeek R1 — razonamiento SOTA</option>
            <option value="deepseek/deepseek-chat-v3-0324" ${CFG.model==='deepseek/deepseek-chat-v3-0324'?'selected':''}>DeepSeek V3 — chat potente</option>
          </optgroup>
          <optgroup label="🆓 Gratis (sin costo)">
            <option value="meta-llama/llama-3.1-8b-instruct:free" ${CFG.model==='meta-llama/llama-3.1-8b-instruct:free'?'selected':''}>Llama 3.1 8B — gratis</option>
            <option value="mistralai/mistral-7b-instruct:free" ${CFG.model==='mistralai/mistral-7b-instruct:free'?'selected':''}>Mistral 7B — gratis</option>
            <option value="qwen/qwen3-8b:free" ${CFG.model==='qwen/qwen3-8b:free'?'selected':''}>Qwen3 8B — gratis</option>
          </optgroup>
        </select>
      </div>
    </div>
    <div class="sec">Chat IA</div>
    <div class="csec">
      <div class="crow2" style="flex-direction:column;align-items:flex-start;gap:6px">
        <span class="cl">Máximo de tokens</span>
        <select class="tinput" id="cfg-maxtokens" onchange="saveCfg()">
          <option value="1024" ${CFG.maxTokens===1024?'selected':''}>1024 (rápido)</option>
          <option value="2048" ${CFG.maxTokens===2048?'selected':''}>2048</option>
          <option value="4096" ${CFG.maxTokens===4096?'selected':''}>4096 (recomendado)</option>
          <option value="8192" ${CFG.maxTokens===8192?'selected':''}>8192 (máximo)</option>
        </select>
      </div>
      <div class="crow2" style="flex-direction:column;align-items:flex-start;gap:6px">
        <span class="cl">System prompt personalizado</span>
        <textarea class="tinput" id="cfg-sysprompt" rows="3" placeholder="Instrucciones adicionales para el sistema..." style="resize:none" oninput="saveCfg()">${CFG.customSysPrompt}</textarea>
      </div>
    </div>
    <div class="sec">Voz y TTS</div>
    <div class="csec">
      <div class="crow2">
        <span class="cl">Auto-narración de respuestas</span>
        <div class="tog ${CFG.autoTTS?'on':''}" id="cfg-autoTTS" onclick="this.classList.toggle('on');saveCfg()"></div>
      </div>
      <div class="crow2" style="flex-direction:column;align-items:flex-start;gap:6px">
        <span class="cl">API Key ElevenLabs</span>
        <input class="tinput" id="cfg-elkey" type="password" placeholder="sk_..." value="${CFG.elKey}" oninput="saveCfg()">
      </div>
      <div class="crow2" style="flex-direction:column;align-items:flex-start;gap:6px">
        <span class="cl">Voice ID</span>
        <input class="tinput" id="cfg-elvoice" placeholder="iDEmt5MnqUot..." value="${CFG.elVoice}" oninput="saveCfg()">
      </div>
    </div>
    <div class="sec">Vercel</div>
    <div class="csec">
      <div class="crow2" style="flex-direction:column;align-items:flex-start;gap:6px">
        <span class="cl">Vercel Token</span>
        <input class="tinput" id="cfg-vercel" type="password" placeholder="Tu token de Vercel..." value="${CFG.vercelToken}" oninput="saveCfg()">
        <span style="font-size:11px;color:var(--t3)">vercel.com → Account → Tokens</span>
      </div>
    </div>
    <div class="sec">n8n</div>
    <div class="csec">
      <div class="crow2" style="flex-direction:column;align-items:flex-start;gap:6px">
        <span class="cl">Webhook URL base</span>
        <input class="tinput" id="cfg-n8n" placeholder="https://n8n.tu-servidor.com/webhook/..." value="${CFG.n8nUrl}" oninput="saveCfg()">
      </div>
    </div>
    <div class="sec">Dashboard</div>
    <div class="csec">
      <div class="crow2" style="flex-direction:column;align-items:flex-start;gap:6px">
        <span class="cl">Vista por defecto al inicio</span>
        <select class="tinput" id="cfg-homedefault" onchange="saveCfg()">
          <option value="dashboard" ${CFG.homeDefault==='dashboard'?'selected':''}>Dashboard</option>
          <option value="actividad" ${CFG.homeDefault==='actividad'?'selected':''}>Actividad</option>
          <option value="crm" ${CFG.homeDefault==='crm'?'selected':''}>CRM</option>
        </select>
      </div>
    </div>
    <div class="sec">Tracker</div>
    <div class="csec">
      <div class="crow2" style="flex-direction:column;align-items:flex-start;gap:6px">
        <span class="cl">Filtro por defecto del tracker</span>
        <select class="tinput" id="cfg-trackerdefault" onchange="saveCfg()">
          <option value="hoy" ${CFG.trackerDefault==='hoy'?'selected':''}>Hoy</option>
          <option value="semana" ${CFG.trackerDefault==='semana'?'selected':''}>Esta semana</option>
          <option value="mes" ${CFG.trackerDefault==='mes'?'selected':''}>Este mes</option>
        </select>
      </div>
      <div class="crow2" onclick="window.open('https://tracker.victor-ia.xyz','_blank')" style="cursor:pointer">
        <span class="cl">Abrir Tracker UI</span>
        <span class="cv">tracker.victor-ia.xyz ↗</span>
      </div>
      <div class="crow2" onclick="exportTrackerCSV()" style="cursor:pointer">
        <span class="cl">Exportar actividades CSV</span>
        <span class="cv">⬇</span>
      </div>
    </div>
    <div class="sec">Backup</div>
    <div class="csec">
      <div class="crow2" onclick="exportAllData()" style="cursor:pointer">
        <span class="cl">Exportar todo (JSON)</span>
        <span class="cv">⬇</span>
      </div>
      <div class="crow2" onclick="importData()" style="cursor:pointer">
        <span class="cl">Importar backup</span>
        <span class="cv">📂</span>
      </div>
    </div>
    <div class="sec">Datos</div>
    <div class="csec">
      <div class="crow2" onclick="clearChat()" style="cursor:pointer">
        <span class="cl" style="color:var(--red)">Limpiar historial de chat</span>
      </div>
      <div class="crow2" onclick="clearActividades()" style="cursor:pointer">
        <span class="cl" style="color:var(--red)">Borrar actividades del tracker</span>
      </div>
      <div class="crow2" style="cursor:pointer">
        <button id="clear-all-btn" data-confirm="0" onclick="clearAllData()" style="background:rgba(239,68,68,.15);border:1px solid rgba(239,68,68,.3);color:var(--red);border-radius:10px;padding:10px 16px;font-size:14px;cursor:pointer;font-family:inherit;width:100%;text-align:left">Borrar todos los datos</button>
      </div>
    </div>
    <div style="text-align:center;margin-top:24px;margin-bottom:8px">
      <div style="font-size:12px;color:var(--t3)">Victor IA Brain Tracker v2.0</div>
      <div style="font-size:11px;color:var(--t4);margin-top:4px">Powered by Claude Sonnet 4.6 · Anthropic</div>
    </div>
  `;
}

function saveCfg() {
  const get = id => { const el=document.getElementById(id); return el!==null?el.value:null; };
  if(get('cfg-apikey')!==null) CFG.apiKey=get('cfg-apikey');
  if(get('cfg-model')!==null) CFG.model=get('cfg-model');
  if(get('cfg-elkey')!==null) CFG.elKey=get('cfg-elkey');
  if(get('cfg-elvoice')!==null) CFG.elVoice=get('cfg-elvoice');
  if(get('cfg-vercel')!==null) CFG.vercelToken=get('cfg-vercel');
  if(get('cfg-n8n')!==null) CFG.n8nUrl=get('cfg-n8n');
  if(get('cfg-username')!==null) CFG.userName=get('cfg-username');
  if(get('cfg-agency')!==null) CFG.agencyName=get('cfg-agency');
  if(get('cfg-maxtokens')!==null) CFG.maxTokens=parseInt(get('cfg-maxtokens'))||4096;
  const autoTTSEl = document.getElementById('cfg-autoTTS');
  if(autoTTSEl!==null) CFG.autoTTS=autoTTSEl.classList.contains('on');
  if(get('cfg-homedefault')!==null) CFG.homeDefault=get('cfg-homedefault');
  if(get('cfg-trackerdefault')!==null) CFG.trackerDefault=get('cfg-trackerdefault');
  if(get('cfg-sysprompt')!==null) CFG.customSysPrompt=get('cfg-sysprompt');
  localStorage.setItem('vib-apikey',CFG.apiKey);
  localStorage.setItem('vib-model',CFG.model);
  localStorage.setItem('vib-elkey',CFG.elKey);
  localStorage.setItem('vib-elvoice',CFG.elVoice);
  localStorage.setItem('vib-vercel-token',CFG.vercelToken);
  localStorage.setItem('vib-n8n-url',CFG.n8nUrl);
  localStorage.setItem('vib-cfg-extra',JSON.stringify({userName:CFG.userName,agencyName:CFG.agencyName,maxTokens:CFG.maxTokens,autoTTS:CFG.autoTTS,homeDefault:CFG.homeDefault,trackerDefault:CFG.trackerDefault,customSysPrompt:CFG.customSysPrompt}));
  showToast('✓ Configuración guardada');
}

function clearActividades() {
  ACTIVIDADES.length = 0;
  localStorage.removeItem('vib-actividades');
  renderTracker('hoy');
  renderHomeDashboard('dashboard');
  showToast('Actividades borradas');
}

function exportAllData() {
  const data = {
    version: '2.0',
    exportDate: new Date().toISOString(),
    actividades: ACTIVIDADES,
    ratings: RATINGS,
    tareas: TAREAS,
    notas: NOTAS,
    chatHistory,
    cfg: {...CFG, apiKey:'[OCULTO]', elKey:'[OCULTO]', vercelToken:'[OCULTO]'}
  };
  const blob = new Blob([JSON.stringify(data,null,2)],{type:'application/json'});
  const a = document.createElement('a'); a.href=URL.createObjectURL(blob);
  a.download=`brain-tracker-backup-${new Date().toISOString().slice(0,10)}.json`; a.click();
  showToast('✓ Backup exportado');
}

function importData() {
  const inp = document.createElement('input');
  inp.type='file'; inp.accept='.json';
  inp.onchange = e => {
    const file = e.target.files[0];
    if(!file) return;
    const reader = new FileReader();
    reader.onload = ev => {
      try {
        const d = JSON.parse(ev.target.result);
        if(d.actividades) { ACTIVIDADES.length=0; ACTIVIDADES.push(...d.actividades); localStorage.setItem('vib-actividades',JSON.stringify(ACTIVIDADES)); }
        if(d.ratings) { RATINGS.length=0; RATINGS.push(...d.ratings); localStorage.setItem('vib-ratings',JSON.stringify(RATINGS)); }
        if(d.tareas) { TAREAS.length=0; TAREAS.push(...d.tareas); localStorage.setItem('vib-tareas',JSON.stringify(TAREAS)); }
        if(d.chatHistory) { chatHistory.length=0; chatHistory.push(...d.chatHistory); localStorage.setItem('vib-chat',JSON.stringify(chatHistory)); }
        showToast('✓ Datos restaurados');
        renderHomeDashboard(CFG.homeDefault);
        renderDeepLearning();
      } catch(err) { showToast('❌ Archivo inválido'); }
    };
    reader.readAsText(file);
  };
  inp.click();
}

function clearAllData() {
  const btn = document.getElementById('clear-all-btn');
  if(!btn) return;
  if(btn.dataset.confirm === '1') {
    ACTIVIDADES.length=0; RATINGS.length=0; TAREAS.length=0;
    chatHistory.length=0;
    ['vib-actividades','vib-ratings','vib-tareas','vib-chat','vib-notas','vib-cfg-extra'].forEach(k=>localStorage.removeItem(k));
    showToast('✓ Todos los datos borrados');
    btn.textContent='Borrar todos los datos'; btn.dataset.confirm='0';
    renderConfig();
  } else {
    btn.textContent='⚠️ Toca otra vez para confirmar'; btn.dataset.confirm='1';
    setTimeout(()=>{ if(btn.dataset.confirm==='1'){ btn.textContent='Borrar todos los datos'; btn.dataset.confirm='0'; }},3000);
  }
}

// ═══════════════════════════ TAREAS CON PROGRESO ═══════════════════════════
function getProgColor(pct) {
  if(pct >= 100) return '#4ade80';
  if(pct >= 60) return '#60a5fa';
  if(pct >= 25) return '#f59e0b';
  return 'rgba(255,255,255,.3)';
}

function renderTareas() {
  const el = document.getElementById('tareas-body');
  if(!el) return;
  if(!TAREAS.length) {
    el.innerHTML = `<div class="empty" style="min-height:300px"><svg width="44" height="44" viewBox="0 0 44 44" fill="none"><rect x="6" y="8" width="32" height="28" rx="4" stroke="currentColor" stroke-width="1.5"/><path d="M14 4v8M30 4v8M6 18h32" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg><p>Sin tareas.<br>Toca + para crear una.</p></div>`;
    return;
  }
  // Summary header
  const total = TAREAS.length;
  const done = TAREAS.filter(t=>(t.progreso||0)>=100).length;
  const avg = Math.round(TAREAS.reduce((s,t)=>s+(t.progreso||0),0)/total);
  el.innerHTML = `
  <div style="background:var(--bg2);border:1px solid var(--b);border-radius:var(--r2);padding:16px;margin-bottom:14px">
    <div style="font-size:11px;color:var(--t3);text-transform:uppercase;letter-spacing:.8px;margin-bottom:8px">Progreso general</div>
    <div style="display:flex;align-items:center;gap:12px;margin-bottom:10px">
      <div style="font-size:36px;font-weight:700;letter-spacing:-1.5px;line-height:1">${avg}<span style="font-size:16px;font-weight:400;color:var(--t3)">%</span></div>
      <div>
        <div style="font-size:13px;color:var(--t2)">${done}/${total} tareas completadas</div>
        <div style="font-size:11px;color:var(--t3);margin-top:2px">${total-done} en progreso</div>
      </div>
    </div>
    <div class="prog-track"><div class="prog-fill" style="width:${avg}%;background:${getProgColor(avg)}"></div></div>
  </div>
  ${TAREAS.map((t,i) => {
    const pct = t.progreso || 0;
    const estado = pct>=100 ? 'completado' : pct>0 ? 'en progreso' : 'pendiente';
    const badgeClass = pct>=100 ? 'b-done' : pct>0 ? 'b-prog' : 'b-pend';
    const initials = (t.asignado||'?').split(' ').map(w=>w[0]).join('').slice(0,2).toUpperCase();
    const proj = PROYECTOS.find(p=>p.id===t.proj);
    return `<div class="task-card" onclick="event.stopPropagation()">
      <div class="task-header">
        <div class="task-avatar" title="${t.asignado||'Sin asignar'}">${initials}</div>
        <div class="task-name">${t.titulo}</div>
        <span class="task-badge ${badgeClass}">${estado}</span>
      </div>
      <div class="task-meta">
        ${t.asignado?`<span class="task-tag">👤 ${t.asignado}</span>`:''}
        ${proj?`<span class="task-tag">${proj.icon} ${proj.nombre}</span>`:''}
        ${t.freq?`<span class="task-tag">🔁 ${t.freq}</span>`:''}
      </div>
      <div class="prog-track"><div class="prog-fill" id="pf-${i}" style="width:${pct}%;background:${getProgColor(pct)}"></div></div>
      <div class="prog-row">
        <span class="prog-pct" id="pp-${i}">${pct}%</span>
        <div class="prog-btns">
          ${[0,25,50,75,100].map(p=>`<button class="prog-btn${pct===p?' on':''}" onclick="setTaskProgress(${i},${p})">${p}%</button>`).join('')}
          <button onclick="deleteTask(${i})" style="width:26px;height:26px;border-radius:6px;background:var(--bg3);border:1px solid var(--b);color:var(--t3);cursor:pointer;font-size:12px;font-family:inherit;margin-left:4px">✕</button>
        </div>
      </div>
    </div>`;
  }).join('')}`;
}

function setTaskProgress(i, pct) {
  if(!TAREAS[i]) return;
  TAREAS[i].progreso = pct;
  TAREAS[i].estado = pct>=100 ? 'completado' : pct>0 ? 'activo' : 'pendiente';
  localStorage.setItem('vib-tareas', JSON.stringify(TAREAS));
  renderTareas();
}

function addTask() {
  const titulo = document.getElementById('nt-titulo').value.trim();
  const prompt = document.getElementById('nt-prompt').value.trim();
  const freq = document.getElementById('nt-freq').value;
  const asignado = document.getElementById('nt-asignado')?.value.trim() || '';
  const proj = document.getElementById('nt-proj')?.value || '';
  const progreso = parseInt(document.getElementById('nt-progreso')?.value || '0');
  if(!titulo) { showToast('Escribe el título de la tarea'); return; }
  TAREAS.push({titulo, prompt, freq, asignado, proj, progreso, estado: progreso>=100?'completado':progreso>0?'activo':'pendiente', creado: new Date().toLocaleDateString('es-MX')});
  localStorage.setItem('vib-tareas', JSON.stringify(TAREAS));
  renderTareas();
  closeSheet(document.getElementById('m-new-task'));
  showToast('✓ Tarea creada');
}

function deleteTask(i) {
  TAREAS.splice(i,1);
  localStorage.setItem('vib-tareas', JSON.stringify(TAREAS));
  renderTareas();
}

// ═══════════════════════════ DEEP LEARNING ═══════════════════════════
function renderDeepLearning() {
  const el = document.getElementById('dl-body');
  if(!el) return;
  const total = RATINGS.length;
  const avg = total ? (RATINGS.reduce((s,r)=>s+r.stars,0)/total).toFixed(1) : 0;
  const byAgent = {};
  RATINGS.forEach(r=>{ if(!byAgent[r.agentId]) byAgent[r.agentId]={n:0,sum:0}; byAgent[r.agentId].n++; byAgent[r.agentId].sum+=r.stars; });
  const topAgents = Object.entries(byAgent).map(([id,v])=>({id,avg:(v.sum/v.n).toFixed(1),n:v.n})).sort((a,b)=>b.avg-a.avg).slice(0,5);
  const stars5 = RATINGS.filter(r=>r.stars===5).length;
  const stars1 = RATINGS.filter(r=>r.stars<=2).length;
  el.innerHTML = `
  <div style="background:var(--bg2);border:1px solid var(--b);border-radius:var(--r2);padding:20px;margin-bottom:12px">
    <div style="font-size:11px;color:var(--t3);text-transform:uppercase;letter-spacing:.8px;margin-bottom:6px">Calificaciones totales</div>
    <div style="font-size:44px;font-weight:700;letter-spacing:-2px;line-height:1">${avg}<span style="font-size:18px;font-weight:400;color:var(--t3)"> / 5</span></div>
    <div style="font-size:13px;color:var(--t2);margin-top:6px">${total} calificaciones · ${stars5} excelentes · ${stars1} a mejorar</div>
  </div>
  <div class="trk-kpi" style="margin-bottom:16px">
    <div class="kpi"><div class="kpi-n">${total}</div><div class="kpi-l">Total ratings</div></div>
    <div class="kpi"><div class="kpi-n">${avg}</div><div class="kpi-l">Promedio</div></div>
    <div class="kpi"><div class="kpi-n">${stars5}</div><div class="kpi-l">5 estrellas</div></div>
    <div class="kpi"><div class="kpi-n">${stars1}</div><div class="kpi-l">A mejorar</div></div>
  </div>
  ${topAgents.length ? `
  <div class="sec" style="margin:0 0 10px">Agentes mejor calificados</div>
  <div style="background:var(--bg2);border:1px solid var(--b);border-radius:var(--r);padding:4px 14px">
    ${topAgents.map(a=>{
      const agent=AGENTS.find(x=>x.id===a.id)||{icon:'🤖',name:a.id};
      return `<div class="act-row">
        <div style="font-size:22px;width:32px;text-align:center">${agent.icon}</div>
        <div style="flex:1"><div style="font-size:14px;font-weight:500">${agent.name}</div><div style="font-size:12px;color:var(--t2)">${a.n} calificaciones</div></div>
        <div style="font-size:18px;font-weight:700">${a.avg}★</div>
      </div>`;
    }).join('')}
  </div>` : '<div class="empty"><p>Sin calificaciones aún.<br>Usa el chat y califica cada respuesta<br>tocando las estrellas ★★★★★</p></div>'}
  ${RATINGS.length ? `
  <div class="sec" style="margin:16px 0 10px">Historial reciente</div>
  <div style="background:var(--bg2);border:1px solid var(--b);border-radius:var(--r);padding:4px 14px">
    ${RATINGS.slice(0,15).map(r=>{
      const agent=AGENTS.find(a=>a.id===r.agentId)||{icon:'🤖',name:r.agentId};
      const stars='★'.repeat(r.stars)+'☆'.repeat(5-r.stars);
      return `<div class="act-row">
        <div style="font-size:20px;width:28px;text-align:center">${agent.icon}</div>
        <div style="flex:1">
          <div style="font-size:13px;font-weight:500">${stars} <span style="color:var(--t2);font-weight:400;font-size:12px">${agent.name}</span></div>
          <div style="font-size:11px;color:var(--t3);margin-top:1px">${r.preview.slice(0,60)}${r.preview.length>60?'…':''}</div>
        </div>
        <div style="font-size:11px;color:var(--t3)">${fmtTime(r.ts)}</div>
      </div>`;
    }).join('')}
  </div>` : ''}
  <div style="margin-top:16px">
    <div onclick="openAgentChat('dl')" style="background:var(--bg2);border:1px solid var(--b2);border-radius:var(--r);padding:14px 16px;cursor:pointer;text-align:center;font-size:14px;font-weight:500">🔬 Chatear con Director Deep Learning</div>
  </div>`;
}

// ═══════════════════════════ TRACKER CRM ═══════════════════════════

function selActType(el, t) {
  document.querySelectorAll('#act-type-row .pill').forEach(p=>p.classList.remove('on'));
  el.classList.add('on'); activeActType = t;
}

function initActProjSelect() {
  const sel = document.getElementById('act-proj');
  if(!sel) return;
  const opts = [
    '<option value="">— General —</option>',
    ...PROYECTOS.map(p=>`<option value="proj:${p.id}">${p.icon} ${p.nombre}</option>`),
    ...CLIENTES.map(c=>`<option value="client:${c.id}">👤 ${c.nombre}</option>`)
  ];
  sel.innerHTML = opts.join('');
}

function logActivity() {
  const desc = document.getElementById('act-desc').value.trim();
  if(!desc) return;
  const entry = {
    id: Date.now(),
    tipo: activeActType,
    desc,
    proj: document.getElementById('act-proj').value,
    hrs: parseFloat(document.getElementById('act-hrs').value)||0,
    cost: parseFloat(document.getElementById('act-cost').value)||0,
    tool: document.getElementById('act-tool').value,
    ts: new Date().toISOString(),
    date: new Date().toLocaleDateString('es-MX')
  };
  ACTIVIDADES.unshift(entry);
  if(ACTIVIDADES.length > 500) ACTIVIDADES = ACTIVIDADES.slice(0,500);
  localStorage.setItem('vib-actividades', JSON.stringify(ACTIVIDADES));
  saveToCloud();
  syncToN8n(entry);
  document.getElementById('act-desc').value = '';
  closeSheet(document.getElementById('m-log-activity'));
  if(currentTab === 'tracker') renderTracker(activeTrackerFilter);
  // Show toast
  showToast(`✓ Registrado: ${desc.substring(0,30)}`);
}

async function syncToN8n(entry) {
  const webhookUrl = CFG.n8nUrl;
  if(!webhookUrl) return;
  try {
    await fetch(webhookUrl, {
      method: 'POST',
      headers: {'Content-Type':'application/json'},
      body: JSON.stringify({...entry, source: 'brain-tracker-app'})
    });
  } catch(e) { /* silent fail */ }
}

function filterTracker(f, el) {
  document.querySelectorAll('#t-tracker .pill').forEach(p=>p.classList.remove('on'));
  el.classList.add('on');
  activeTrackerFilter = f;
  renderTracker(f);
}

function getFiltered(filter) {
  const now = new Date();
  const projSel = document.getElementById('trk-proj-sel');
  const projFilter = projSel ? projSel.value : '';
  return ACTIVIDADES.filter(a => {
    const d = new Date(a.ts);
    let pass = true;
    if(filter==='hoy') pass = d.toDateString()===now.toDateString();
    else if(filter==='semana') { const w=new Date(now); w.setDate(now.getDate()-7); pass = d>=w; }
    else if(filter==='mes') pass = d.getMonth()===now.getMonth()&&d.getFullYear()===now.getFullYear();
    if(!pass) return false;
    if(projFilter && a.proj !== projFilter) return false;
    return true;
  });
}

async function syncFromAutoTracker() {
  const N8N = 'https://n8n.srv1013903.hstgr.cloud/webhook/auto-tracker';
  const btn = document.getElementById('n8n-sync-btn');
  const bar = document.getElementById('trk-live-bar');
  if(btn) btn.style.opacity='0.5';
  if(bar) { bar.style.display='block'; bar.textContent='⚡ Sincronizando con n8n...'; }
  try {
    const res = await fetch(N8N, {method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({action:'read'})});
    const data = await res.json();
    const entries = data.entries || [];
    const mapped = entries.map(e => {
      const file = e.file||'';
      const cmd = e.cmd_short||'';
      const desc = file ? `${e.tool||'tool'}: ${file}` : cmd ? cmd.slice(0,80) : (e.url ? 'web: '+e.url.slice(0,60) : e.tool||'—');
      return {
        id: 'n8n-'+(e.dateKey||'')+(e.hora||'').replace(':','')+(e.tool||'')+(file||cmd).slice(0,8),
        ts: (e.dateKey||new Date().toISOString().slice(0,10))+'T'+(e.hora||'00:00')+':00',
        tipo: mapCat(e.cat||''),
        desc,
        hrs: Math.round((e.durSec||0)/360)/10,
        cost: 0,
        proj: e.project||'',
        tool: (e.sw&&e.sw[0])||e.tool||'',
        cat: e.cat||'',
        sw: e.sw||[],
        date: e.dateKey||new Date().toLocaleDateString('es-MX'),
        source: e.source||'claude',
        _src:'n8n-tracker'
      };
    });
    const existingIds = new Set(ACTIVIDADES.map(a=>String(a.id)));
    let added=0;
    for(const a of mapped) {
      if(!existingIds.has(String(a.id))) { ACTIVIDADES.push(a); added++; }
    }
    ACTIVIDADES.sort((a,b)=>new Date(b.ts)-new Date(a.ts));
    if(ACTIVIDADES.length>3000) ACTIVIDADES.length=3000;
    localStorage.setItem('vib-actividades',JSON.stringify(ACTIVIDADES));
    // Update project filter dropdown
    const projs=[...new Set(ACTIVIDADES.filter(a=>a.proj).map(a=>a.proj))].sort();
    const sel=document.getElementById('trk-proj-sel');
    if(sel){ const cur=sel.value; sel.innerHTML='<option value="">Todos</option>'+projs.map(p=>`<option value="${p}">${p}</option>`).join(''); sel.value=cur; }
    renderTracker(activeTrackerFilter);
    renderHomeDashboard(CFG.homeDefault);
    if(bar) { bar.textContent=`✓ ${entries.length} eventos · +${added} nuevos · última sync ${new Date().toLocaleTimeString('es-MX',{hour:'2-digit',minute:'2-digit'})}`; }
    showToast(`✓ n8n sync · ${entries.length} eventos · +${added} nuevos`);
  } catch(e) {
    if(bar) { bar.style.display='none'; }
    showToast('Error sync n8n: '+String(e).slice(0,40));
  }
  if(btn) btn.style.opacity='1';
}

function renderTracker(filter='hoy') {
  const el = document.getElementById('tracker-body');
  if(!el) return;
  const acts = filter==='crm' ? ACTIVIDADES : getFiltered(filter);

  if(filter==='crm') { renderCRMDashboard(el); return; }
  if(filter==='costos') { renderCostsDashboard(el); return; }

  const totalHrs = acts.reduce((s,a)=>s+a.hrs,0);
  const totalCost = acts.reduce((s,a)=>s+a.cost,0);
  const byType = {};
  acts.forEach(a=>{ byType[a.tipo]=(byType[a.tipo]||0)+a.hrs; });
  const byProj = {};
  acts.forEach(a=>{ if(a.proj) byProj[a.proj]=(byProj[a.proj]||0)+a.hrs; });
  const aiActs = acts.filter(a=>a.tipo==='ia'||a.tipo==='skill');
  const clientActs = acts.filter(a=>a.tipo==='cliente');

  const labelFilter = {hoy:'Hoy',semana:'7 días',mes:'Mes'};

  let html = `
  <div style="background:#0E0F12;border-radius:var(--r2);padding:20px;color:#F8F7F5;margin-bottom:12px">
    <div style="font-size:11px;opacity:.5;text-transform:uppercase;letter-spacing:.8px;margin-bottom:6px">${labelFilter[filter]||filter} · ${new Date().toLocaleDateString('es-MX',{weekday:'long',day:'numeric',month:'long'})}</div>
    <div style="font-size:36px;font-weight:700;letter-spacing:-1.5px;margin-bottom:2px">${totalHrs.toFixed(1)}<span style="font-size:18px;font-weight:400;opacity:.6"> hrs</span></div>
    <div style="font-size:13px;opacity:.6">${acts.length} actividades · $${totalCost.toFixed(0)} costo IA</div>
    <div style="display:flex;gap:8px;margin-top:14px;flex-wrap:wrap">
      ${Object.entries(byType).map(([t,h])=>`<div style="background:rgba(255,255,255,.1);border-radius:20px;padding:4px 10px;font-size:11px">${typeLabel(t)} ${h.toFixed(1)}h</div>`).join('')}
    </div>
  </div>

  <div class="trk-kpi">
    <div class="kpi"><div class="kpi-n">${aiActs.length}</div><div class="kpi-l">Acciones IA</div><div class="kpi-sub">${aiActs.reduce((s,a)=>s+a.hrs,0).toFixed(1)}h · $${aiActs.reduce((s,a)=>s+a.cost,0).toFixed(0)}</div></div>
    <div class="kpi"><div class="kpi-n">${clientActs.length}</div><div class="kpi-l">Interact. clientes</div><div class="kpi-sub">${clientActs.reduce((s,a)=>s+a.hrs,0).toFixed(1)}h trabajadas</div></div>
    <div class="kpi"><div class="kpi-n">${[...new Set(acts.filter(a=>a.tool).map(a=>a.tool))].length}</div><div class="kpi-l">Tools usadas</div><div class="kpi-sub">${[...new Set(acts.map(a=>a.tool))].filter(Boolean).slice(0,2).join(', ')||'—'}</div></div>
    <div class="kpi"><div class="kpi-n">${[...new Set(acts.filter(a=>a.proj).map(a=>a.proj))].length}</div><div class="kpi-l">Proyectos activos</div><div class="kpi-sub">${(totalHrs/Math.max(acts.length,1)).toFixed(1)}h prom/act</div></div>
  </div>`;

  // Skills usage chart
  const skillActs = acts.filter(a=>a.tipo==='skill');
  const skillByTool = {};
  skillActs.forEach(a=>{ skillByTool[a.tool]=(skillByTool[a.tool]||0)+1; });
  const topSkills = Object.entries(skillByTool).sort((a,b)=>b[1]-a[1]).slice(0,5);
  if(topSkills.length) {
    const max = topSkills[0][1];
    html += `<div class="sec" style="margin:16px 0 10px">🧠 Skills más usados</div>
    <div class="card" style="padding:14px">
      ${topSkills.map(([t,n])=>`<div style="margin-bottom:10px"><div style="display:flex;justify-content:space-between;font-size:13px;margin-bottom:4px"><span>${t}</span><span style="color:var(--t2)">${n}x</span></div><div class="bar-wrap"><div class="bar-fill" style="width:${(n/max*100).toFixed(0)}%"></div></div></div>`).join('')}
    </div>`;
  }

  // Project hours
  const topProjs = Object.entries(byProj).sort((a,b)=>b[1]-a[1]).slice(0,4);
  if(topProjs.length) {
    const maxP = topProjs[0][1];
    html += `<div class="sec" style="margin:16px 0 10px">Horas por proyecto</div>
    <div class="card" style="padding:14px">
      ${topProjs.map(([p,h])=>{
        const name = p.startsWith('proj:') ? (PROYECTOS.find(x=>'proj:'+x.id===p)?.nombre||p) : (CLIENTES.find(x=>'client:'+x.id===p)?.nombre||p);
        return `<div style="margin-bottom:10px"><div style="display:flex;justify-content:space-between;font-size:13px;margin-bottom:4px"><span>${name}</span><span style="color:var(--t2)">${h.toFixed(1)}h</span></div><div class="bar-wrap"><div class="bar-fill" style="width:${(h/maxP*100).toFixed(0)}%"></div></div></div>`;
      }).join('')}
    </div>`;
  }

  // Activity feed
  html += `<div style="display:flex;align-items:center;justify-content:space-between;margin:16px 0 10px">
    <span class="sec" style="margin:0">Actividad reciente <span style="font-size:11px;color:var(--t3);font-weight:400">(${acts.length} eventos)</span></span>
    <div style="display:flex;gap:8px">
      <a href="https://victor-ia-dashboard.vercel.app" target="_blank" style="font-size:11px;color:#FFAA17;text-decoration:none;opacity:.8">Dashboard ↗</a>
      <a href="https://tracker.victor-ia.xyz" target="_blank" style="font-size:11px;color:var(--t2);text-decoration:none">Tracker ↗</a>
    </div>
  </div>
  <div style="background:var(--bg2);border:1px solid var(--b);border-radius:var(--r);padding:4px 14px">
  ${acts.length === 0 ? `<div style="padding:24px 0;text-align:center;color:var(--t3);font-size:14px">Sin actividad · toca Sync para cargar desde n8n.</div>` :
    acts.slice(0,50).map(a=>{
      const swTags = (a.sw||[]).slice(0,2).map(s=>`<span style="font-size:9px;background:rgba(255,255,255,.06);padding:1px 5px;border-radius:4px;margin-left:3px">${s}</span>`).join('');
      const catColor = {Desarrollo:'#4A90D9','IA/Automatización':'#D4A843',Deploy:'#4CAF7D',Diseño:'#8B7355',Investigación:'#9B59B6',Operaciones:'#6B6660','CRM/Marketing':'#16A085'}[a.cat]||'var(--t3)';
      return `
      <div class="act-row">
        <div class="act-dot ${a.tipo==='ia'||a.tipo==='skill'?'ai':a.tipo==='cliente'?'client':'project'}"></div>
        <div style="flex:1;min-width:0">
          <div class="act-title" style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${a.desc}</div>
          <div class="act-meta">${a.tool||''} ${a.proj?'· <b style="color:var(--t2)">'+a.proj+'</b>':''}${swTags}</div>
        </div>
        <div style="text-align:right;flex-shrink:0;margin-left:8px">
          <div class="act-time">${fmtTime(a.ts)}</div>
          ${a.cat?`<div style="font-size:9px;color:${catColor}">${a.cat}</div>`:''}
          ${a.hrs>0?`<div style="font-size:10px;color:var(--t2)">${a.hrs}h</div>`:''}
        </div>
      </div>
    `}).join('')}
  </div>`;

  el.innerHTML = html;
}

function renderCRMDashboard(el) {
  const stages = ['prospecto','propuesta','autorizado','completado'];
  const stageNames = {prospecto:'Prospectos',propuesta:'Propuesta',autorizado:'Activos',completado:'Cerrados'};
  const totalValor = CLIENTES.reduce((s,c)=>s+c.valor,0);

  let html = `
  <div style="background:#0E0F12;border-radius:var(--r2);padding:20px;color:#F8F7F5;margin-bottom:12px">
    <div style="font-size:11px;opacity:.5;text-transform:uppercase;letter-spacing:.8px;margin-bottom:6px">Pipeline CRM</div>
    <div style="font-size:36px;font-weight:700;letter-spacing:-1.5px">${CLIENTES.length}<span style="font-size:18px;font-weight:400;opacity:.6"> clientes</span></div>
    <div style="font-size:13px;opacity:.6">Propuestas abiertas: $${CLIENTES.filter(c=>c.valor).reduce((s,c)=>s+c.valor,0).toLocaleString('es-MX')} MXN</div>
  </div>
  <div class="trk-kpi">
    ${stages.slice(0,4).map(s=>{
      const n=CLIENTES.filter(c=>c.estado===s).length;
      return `<div class="kpi"><div class="kpi-n">${n}</div><div class="kpi-l">${stageNames[s]}</div></div>`;
    }).join('')}
  </div>
  <div class="sec" style="margin:16px 0 10px">Pipeline detallado</div>`;

  stages.forEach(s=>{
    const items = CLIENTES.filter(c=>c.estado===s);
    if(!items.length) return;
    html += `<div class="crm-stage">
      <div class="crm-stage-hd">
        <span class="crm-stage-title">${stageNames[s]}</span>
        <span class="crm-chip">${items.length}</span>
      </div>
      ${items.map(c=>`
        <div class="act-row" onclick="openClient('${c.id}')" style="cursor:pointer">
          <div class="act-dot ${s==='autorizado'?'client':s==='propuesta'?'ai':''}"></div>
          <div style="flex:1">
            <div class="act-title">${c.nombre}</div>
            <div class="act-meta">${c.empresa} · ${c.tipo}</div>
          </div>
          <div style="text-align:right;flex-shrink:0">
            ${c.valor?`<div style="font-size:13px;font-weight:600">$${c.valor.toLocaleString()}</div><div style="font-size:11px;color:var(--t2)">${c.moneda}</div>`:'<span class="badge b-gray">—</span>'}
          </div>
        </div>
      `).join('')}
    </div>`;
  });

  // Actividad reciente del CRM
  const crmActs = ACTIVIDADES.filter(a=>a.tipo==='cliente').slice(0,5);
  if(crmActs.length) {
    html += `<div class="sec" style="margin:16px 0 10px">Últimas interacciones</div>
    <div style="background:var(--bg2);border:1px solid var(--b);border-radius:var(--r);padding:4px 14px">
      ${crmActs.map(a=>`
        <div class="act-row">
          <div class="act-dot client"></div>
          <div style="flex:1"><div class="act-title">${a.desc}</div><div class="act-meta">${projLabel(a.proj)}</div></div>
          <div class="act-time">${fmtTime(a.ts)}</div>
        </div>
      `).join('')}
    </div>`;
  }

  html += `<div style="margin-top:16px"><a href="https://tracker.victor-ia.xyz" target="_blank" class="btn-ghost" style="display:block;text-align:center;text-decoration:none">Abrir Tracker completo ↗</a></div>`;
  el.innerHTML = html;
}

function renderCostsDashboard(el) {
  const PLAN_LIMITS = {tokens:5000000,images:100,videos:25};
  const PLAN_NAME = 'Agency';
  const now = new Date();
  const monthActs = ACTIVIDADES.filter(a=>{const d=new Date(a.ts);return d.getMonth()===now.getMonth()&&d.getFullYear()===now.getFullYear();});
  const monthCost = monthActs.reduce((s,a)=>s+(a.cost||0),0);
  const monthTokens = monthActs.reduce((s,a)=>s+(a.tokens||0),0);
  const imgCount = monthActs.filter(a=>a.tipo==='imagen').length;
  const vidCount = monthActs.filter(a=>a.tipo==='video').length;
  const clientCosts = {};
  monthActs.forEach(a=>{
    if(!a.proj) return;
    if(!clientCosts[a.proj]) clientCosts[a.proj]={cost:0,acts:0};
    clientCosts[a.proj].cost += (a.cost||0);
    clientCosts[a.proj].acts++;
  });
  const sorted = Object.entries(clientCosts).sort((a,b)=>b[1].cost-a[1].cost);
  const usagePct = PLAN_LIMITS.tokens>0 ? Math.min((monthTokens/PLAN_LIMITS.tokens)*100,100).toFixed(0) : 0;

  let html = `<div style="background:#0E0F12;border-radius:var(--r2);padding:20px;color:#F8F7F5;margin-bottom:12px">
    <div style="font-size:11px;opacity:.5;text-transform:uppercase;letter-spacing:.8px;margin-bottom:4px">Plan activo · ${PLAN_NAME}</div>
    <div style="font-size:34px;font-weight:700;letter-spacing:-1.2px">$${monthCost.toFixed(2)}<span style="font-size:14px;font-weight:400;opacity:.5"> USD este mes</span></div>
    <div style="font-size:12px;opacity:.5;margin-top:2px">${monthActs.length} actividades · ${monthTokens.toLocaleString()} tokens usados</div>
  </div>
  <div class="sec" style="margin:0 0 10px">Uso del plan — ${now.toLocaleDateString('es-MX',{month:'long',year:'numeric'})}</div>
  <div class="card" style="padding:16px">
    <div style="margin-bottom:14px">
      <div style="display:flex;justify-content:space-between;font-size:13px;margin-bottom:6px"><span>Tokens IA</span><span style="color:var(--t2)">${monthTokens.toLocaleString()} / ${(PLAN_LIMITS.tokens/1000000).toFixed(0)}M</span></div>
      <div style="background:var(--bg3);border-radius:4px;height:6px;overflow:hidden"><div style="background:#fff;width:${usagePct}%;height:100%;border-radius:4px"></div></div>
    </div>
    <div style="margin-bottom:14px">
      <div style="display:flex;justify-content:space-between;font-size:13px;margin-bottom:6px"><span>Imágenes generadas</span><span style="color:var(--t2)">${imgCount} / ${PLAN_LIMITS.images}</span></div>
      <div style="background:var(--bg3);border-radius:4px;height:6px;overflow:hidden"><div style="background:#fff;width:${Math.min(imgCount/PLAN_LIMITS.images*100,100).toFixed(0)}%;height:100%;border-radius:4px"></div></div>
    </div>
    <div>
      <div style="display:flex;justify-content:space-between;font-size:13px;margin-bottom:6px"><span>Videos generados</span><span style="color:var(--t2)">${vidCount} / ${PLAN_LIMITS.videos}</span></div>
      <div style="background:var(--bg3);border-radius:4px;height:6px;overflow:hidden"><div style="background:#fff;width:${Math.min(vidCount/PLAN_LIMITS.videos*100,100).toFixed(0)}%;height:100%;border-radius:4px"></div></div>
    </div>
  </div>`;

  if(sorted.length) {
    const maxCost = sorted[0][1].cost;
    html += `<div class="sec" style="margin:16px 0 10px">Costo IA por proyecto este mes</div><div class="card" style="padding:14px">${sorted.map(([proj,data])=>{
      const name = projLabel(proj);
      const clientVal = proj.startsWith('client:') ? (CLIENTES.find(x=>'client:'+x.id===proj)?.valor||0) : 0;
      const pct = clientVal>0 ? ((data.cost/(clientVal/18))*100).toFixed(1) : null;
      const isAlert = pct && parseFloat(pct)>8;
      return `<div style="margin-bottom:12px"><div style="display:flex;justify-content:space-between;font-size:13px;margin-bottom:4px"><span>${isAlert?'⚠️ ':''}<b>${name}</b></span><span style="color:${isAlert?'var(--t1)':'var(--t2)'}">$${data.cost.toFixed(2)} USD</span></div><div style="background:var(--bg3);border-radius:4px;height:5px;overflow:hidden"><div style="background:${isAlert?'rgba(255,255,255,.9)':'rgba(255,255,255,.45)'};width:${maxCost>0?Math.min(data.cost/maxCost*100,100).toFixed(0):0}%;height:100%;border-radius:4px"></div></div>${pct?`<div style="font-size:11px;color:var(--t3);margin-top:3px">${data.acts} acts${isAlert?' · ⚠️ '+pct+'% del valor':' · '+pct+'% del valor'}</div>`:''}</div>`;
    }).join('')}</div>`;
  } else {
    html += `<div class="sec" style="margin:16px 0 10px">Costo IA por proyecto</div><div class="card" style="padding:20px;text-align:center;color:var(--t3);font-size:14px">Sin costos registrados este mes.</div>`;
  }

  html += `<div class="sec" style="margin:16px 0 10px">Recargas de tokens</div>
  <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px;margin-bottom:16px">
    <div style="background:var(--bg2);border:1px solid var(--b);border-radius:var(--r);padding:14px 10px;text-align:center;cursor:pointer" onclick="alert('Próximamente — integración Stripe')"><div style="font-size:15px;font-weight:700">500k</div><div style="font-size:11px;color:var(--t2);margin:2px 0">tokens</div><div style="font-size:14px;font-weight:600">$149 MXN</div></div>
    <div style="background:var(--bg2);border:1px solid var(--b2);border-radius:var(--r);padding:14px 10px;text-align:center;cursor:pointer" onclick="alert('Próximamente — integración Stripe')"><div style="font-size:15px;font-weight:700">2M</div><div style="font-size:11px;color:var(--t2);margin:2px 0">tokens</div><div style="font-size:14px;font-weight:600">$449 MXN</div></div>
    <div style="background:var(--bg2);border:1px solid var(--b);border-radius:var(--r);padding:14px 10px;text-align:center;cursor:pointer" onclick="alert('Próximamente — integración Stripe')"><div style="font-size:15px;font-weight:700">10M</div><div style="font-size:11px;color:var(--t2);margin:2px 0">tokens</div><div style="font-size:14px;font-weight:600">$1,799 MXN</div></div>
  </div>
  <div onclick="window.open('pricing.html','_blank')" style="background:var(--t1);color:var(--bg);border-radius:var(--r);padding:15px;text-align:center;font-size:15px;font-weight:600;cursor:pointer;margin-bottom:24px">Ver planes públicos →</div>`;

  el.innerHTML = html;
}

function renderPlanesScreen() {
  renderCostsDashboard(document.getElementById('planes-body'));
}

function typeLabel(t) { return {ia:'IA',skill:'Skill',cliente:'Cliente',proyecto:'Proyecto',admin:'Admin'}[t]||t; }
function projLabel(p) {
  if(!p) return '';
  if(p.startsWith('proj:')) return PROYECTOS.find(x=>'proj:'+x.id===p)?.nombre||p;
  if(p.startsWith('client:')) return CLIENTES.find(x=>'client:'+x.id===p)?.nombre||p;
  return p;
}
function fmtTime(ts) {
  const d = new Date(ts); const now = new Date();
  if(d.toDateString()===now.toDateString()) return d.toLocaleTimeString('es-MX',{hour:'2-digit',minute:'2-digit'});
  return d.toLocaleDateString('es-MX',{day:'numeric',month:'short'});
}

function exportTrackerCSV() {
  const rows = [['Fecha','Tipo','Descripción','Proyecto','Horas','Costo','Tool']];
  ACTIVIDADES.forEach(a=>rows.push([a.date,a.tipo,a.desc,projLabel(a.proj),a.hrs,a.cost,a.tool]));
  const csv = rows.map(r=>r.map(v=>`"${v}"`).join(',')).join('\n');
  const blob = new Blob([csv],{type:'text/csv'});
  const link = document.createElement('a'); link.href=URL.createObjectURL(blob);
  link.download=`tracker-${new Date().toISOString().slice(0,10)}.csv`; link.click();
}

function showToast(msg, duration=2400) {
  let t = document.getElementById('toast');
  if(!t) {
    t = document.createElement('div'); t.id='toast';
    t.style.cssText = 'position:fixed;bottom:90px;left:50%;transform:translateX(-50%) translateY(4px);background:rgba(28,28,28,.96);backdrop-filter:blur(20px);-webkit-backdrop-filter:blur(20px);color:#fff;padding:10px 20px;border-radius:100px;font-size:13px;font-weight:500;z-index:999;transition:opacity .25s,transform .25s;border:1px solid rgba(255,255,255,.12);white-space:nowrap;max-width:88%;letter-spacing:-.1px;box-shadow:0 8px 32px rgba(0,0,0,.5);pointer-events:none;opacity:0';
    document.body.appendChild(t);
  }
  t.textContent = msg;
  t.style.opacity = '1'; t.style.transform = 'translateX(-50%) translateY(0)';
  clearTimeout(t._t);
  t._t = setTimeout(() => { t.style.opacity='0'; t.style.transform='translateX(-50%) translateY(4px)'; }, duration);
}

// ═══════════════════════════ STUDIO ═══════════════════════════

let generatedSlideHTML = '';
let generatedWebHTML = '';
let generatedPropHTML = '';
let activeSocialPlat = 'instagram';
let activeVidPlat = 'google-veo';

function selPlat(el, plat) {
  document.querySelectorAll('#social-plat .pill').forEach(p => p.classList.remove('on'));
  el.classList.add('on'); activeSocialPlat = plat;
}
function selVidPlat(el, plat) {
  document.querySelectorAll('#vid-plat-row .pill').forEach(p => p.classList.remove('on'));
  el.classList.add('on'); activeVidPlat = plat;
}

function extractHtml(text) {
  if(!text) return '';
  const fenced = text.match(/```(?:html)?\s*\n?([\s\S]*?)(?:\n?```|$)/i);
  if(fenced) return fenced[1].trim();
  const idx = text.search(/<(!DOCTYPE|html)/i);
  if(idx >= 0) return text.slice(idx).trim();
  return text.trim();
}

// ─── LASER REVEAL ───
let _laserBeamAF = null;
let _laserNarrativeTid = null;
window._laserUrl = null;

function buildSiteNarrative(title, description, style) {
  const t = (title || 'el sitio').replace(/\b\w/g, c => c.toUpperCase());
  const s = style || 'premium y minimalista';
  // Extract up to 3 section keywords from description
  const kws = (description || '').match(/\b(hero|servicios|estadísticas|testimonios|proceso|CTA|formulario|precios|equipo|galería|propuesta|landing|portfolio)\b/gi) || [];
  const sections = [...new Set(kws.map(w => w.toLowerCase()))].slice(0, 3);
  const sectionLine = sections.length >= 2
    ? 'Secciones: ' + sections.join(', ') + ' y más.'
    : 'Armando la estructura de secciones.';
  return `Listo, entendí lo que necesitas.\n\nVoy a construir ${t} desde cero.\n\n${sectionLine}\n\nGenerando el HTML — estilo ${s}, tipografía premium, animaciones suaves al scroll.\n\nAplicando colores, layout responsive y optimizaciones de conversión...\n\nCasi listo. Registrando en Proyectos y preparando el deploy en Vercel.`;
}

function streamLaserNarrative(text, durationMs, onDone) {
  const el = document.getElementById('laser-narrative');
  if (!el) { if (onDone) setTimeout(onDone, 0); return; }
  el.classList.remove('fading');
  el.innerHTML = '';
  if (_laserNarrativeTid) clearTimeout(_laserNarrativeTid);
  const CHUNK = 4;
  const delay = Math.max(8, Math.floor(durationMs / (text.length / CHUNK)));
  let i = 0;
  function tick() {
    i = Math.min(i + CHUNK, text.length);
    const done = text.slice(0, i).replace(/\n/g, '<br>');
    el.innerHTML = done + (i < text.length ? '<span class="ln-cur"></span>' : '');
    if (i < text.length) {
      _laserNarrativeTid = setTimeout(tick, delay);
    } else {
      if (onDone) onDone();
    }
  }
  _laserNarrativeTid = setTimeout(tick, 20);
}

function showLaserNarrativeError(msg) {
  if (_laserNarrativeTid) clearTimeout(_laserNarrativeTid);
  const el = document.getElementById('laser-narrative');
  if (el) {
    const friendly = msg || 'Tuve un problema con la conexión. Intenta de nuevo en un momento.';
    el.innerHTML = `<span class="ln-err">${friendly}</span>`;
  }
  document.getElementById('laser-status-text').textContent = 'Algo salió mal — intenta de nuevo';
  document.getElementById('laser-close-btn').style.display = 'flex';
  setTimeout(closeLaserOverlay, 3500);
}

function showLaserOverlay(title) {
  const ov = document.getElementById('laser-overlay');
  const beam = document.getElementById('laser-beam');
  const wrap = document.getElementById('laser-wrap');
  const iframe = document.getElementById('laser-iframe');
  const narrative = document.getElementById('laser-narrative');
  document.getElementById('laser-title-text').textContent = title || 'Generando sitio...';
  document.getElementById('laser-status-text').textContent = 'Iniciando...';
  document.getElementById('laser-close-btn').style.display = 'none';
  document.getElementById('laser-open-btn').classList.remove('show');
  document.getElementById('laser-deploy-btn').classList.remove('show');
  wrap.style.clipPath = 'inset(100% 0 0 0)';
  iframe.src = 'about:blank';
  beam.style.opacity = '0';
  if (narrative) { narrative.innerHTML = ''; narrative.classList.remove('fading'); }
  // Quick action chips
  const qa = document.getElementById('laser-quick-actions');
  if (qa) {
    const chips = [
      {label:'🌑 Luxury dark', val:'luxury dark premium negro dorado'},
      {label:'⬜ Minimal', val:'minimalista blanco limpio tipografía'},
      {label:'💜 Tech IA', val:'tech IA moderno gradiente púrpura'},
      {label:'🏢 Corporativo', val:'corporativo profesional azul formal'},
      {label:'🌈 Bold color', val:'colorido vibrante moderno bold'},
    ];
    qa.style.display = 'flex';
    qa.innerHTML = chips.map((c,i) =>
      `<span class="lqa-chip" onclick="selectLaserStyle(this,'${c.val}')">${c.label}</span>`
    ).join('');
    window._laserSelectedStyle = null;
  }
  ov.classList.remove('hidden');
  requestAnimationFrame(() => ov.classList.add('visible'));
  _showSplitHandle();
}

function selectLaserStyle(el, val) {
  document.querySelectorAll('.lqa-chip').forEach(c => c.classList.remove('selected'));
  el.classList.add('selected');
  window._laserSelectedStyle = val;
  // Update narrative with new style hint
  const narrative = document.getElementById('laser-narrative');
  if (narrative && narrative.innerHTML.includes('ln-cur')) {
    // Still streaming — just note the selection
  }
  // Update status
  document.getElementById('laser-status-text').textContent = 'Estilo: ' + el.textContent + ' seleccionado';
}

function updateLaserPreview(html, statusMsg) {
  const beam = document.getElementById('laser-beam');
  const wrap = document.getElementById('laser-wrap');
  const iframe = document.getElementById('laser-iframe');
  document.getElementById('laser-status-text').textContent = statusMsg || 'Renderizando diseño...';
  // Fade out narrative + chips, reveal iframe
  const narrative = document.getElementById('laser-narrative');
  if (narrative) narrative.classList.add('fading');
  const qa = document.getElementById('laser-quick-actions');
  if (qa) qa.style.display = 'none';
  // Load HTML into iframe
  const blob = new Blob([html], {type:'text/html'});
  iframe.src = URL.createObjectURL(blob);
  // Laser beam scan animation
  beam.style.opacity = '1';
  beam.style.top = '0%';
  const start = performance.now();
  const duration = 1800;
  let revealPct = 100;
  if(_laserBeamAF) cancelAnimationFrame(_laserBeamAF);
  function animateBeam(now) {
    const elapsed = now - start;
    const progress = Math.min(elapsed / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 2);
    const pct = Math.floor(eased * 100);
    beam.style.top = pct + '%';
    // Reveal from top as beam scans
    const remaining = 100 - pct;
    if(remaining < revealPct) {
      revealPct = remaining;
      wrap.style.clipPath = `inset(0 0 ${remaining}% 0)`;
    }
    if(progress < 1) {
      _laserBeamAF = requestAnimationFrame(animateBeam);
    } else {
      wrap.style.clipPath = 'inset(0 0 0 0)';
      beam.style.opacity = '0';
      revealPct = 0;
    }
  }
  _laserBeamAF = requestAnimationFrame(animateBeam);
}

function finalizeLaserOverlay(url) {
  if(_laserBeamAF) cancelAnimationFrame(_laserBeamAF);
  const beam = document.getElementById('laser-beam');
  const wrap = document.getElementById('laser-wrap');
  beam.style.opacity = '0';
  wrap.style.clipPath = 'inset(0 0 0 0)';
  document.getElementById('laser-status-text').textContent = url ? '✓ Publicado en Vercel' : '✓ Sitio generado — falta token de deploy';
  document.getElementById('laser-close-btn').style.display = 'flex';
  if(url) {
    window._laserUrl = url;
    document.getElementById('laser-open-btn').classList.add('show');
  }
}

function closeLaserOverlay() {
  const ov = document.getElementById('laser-overlay');
  ov.classList.remove('visible');
  setTimeout(() => ov.classList.add('hidden'), 300);
  if(_laserBeamAF) cancelAnimationFrame(_laserBeamAF);
  _hideSplitHandle();
}

// ─── SPLIT PANEL RESIZE ───
(function initSplit() {
  const MIN_W = 280, MAX_RATIO = 0.72;
  const saved = parseInt(localStorage.getItem('vib-split-w') || '430');
  document.documentElement.style.setProperty('--split-app-w', saved + 'px');

  const handle = document.getElementById('split-handle');
  let dragging = false, startX = 0, startW = 0;

  handle.addEventListener('mousedown', e => {
    if (window.innerWidth <= 860) return;
    dragging = true; startX = e.clientX;
    startW = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--split-app-w')) || 430;
    handle.classList.add('dragging');
    document.body.style.userSelect = 'none';
    document.body.style.cursor = 'col-resize';
    e.preventDefault();
  });

  document.addEventListener('mousemove', e => {
    if (!dragging) return;
    const newW = Math.min(Math.max(startW + (e.clientX - startX), MIN_W), Math.floor(window.innerWidth * MAX_RATIO));
    document.documentElement.style.setProperty('--split-app-w', newW + 'px');
  });

  document.addEventListener('mouseup', () => {
    if (!dragging) return;
    dragging = false;
    handle.classList.remove('dragging');
    document.body.style.userSelect = '';
    document.body.style.cursor = '';
    const w = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--split-app-w'));
    localStorage.setItem('vib-split-w', w);
  });

  // Double-click to reset to default
  handle.addEventListener('dblclick', () => {
    document.documentElement.style.setProperty('--split-app-w', '430px');
    localStorage.setItem('vib-split-w', 430);
  });
})();

function _showSplitHandle() {
  const h = document.getElementById('split-handle');
  if (window.innerWidth > 860) h.style.display = 'flex';
}
function _hideSplitHandle() {
  document.getElementById('split-handle').style.display = 'none';
}

async function callClaude(prompt, sys, maxTok) {
  const useProxy2 = !CFG.apiKey;
  const endpoint2 = useProxy2 ? '/api/chat' : 'https://api.anthropic.com/v1/messages';
  const headers2 = useProxy2
    ? {'content-type':'application/json'}
    : {'x-api-key':CFG.apiKey,'anthropic-version':'2023-06-01','content-type':'application/json','anthropic-dangerous-direct-browser-access':'true'};
  try {
    const resp = await fetch(endpoint2, {
      method:'POST',
      headers:headers2,
      body:JSON.stringify({model:CFG.model, max_tokens: maxTok || CFG.maxTokens || 8192, system:sys||getSysPrompt(),messages:[{role:'user',content:prompt}]})
    });
    const rawText = await resp.text();
    let d;
    try { d = JSON.parse(rawText); } catch(_) { return null; }
    return d.content?.[0]?.text || null;
  } catch(e) { return null; }
}

function showGenLoading(containerId, msg) {
  document.getElementById(containerId).innerHTML = `<div class="gen-loading"><div class="sp-dots" style="margin:0"><span></span><span></span><span></span></div>${msg||'Generando con IA...'}</div>`;
  document.getElementById(containerId).style.display = 'block';
}

async function aiField(fieldId, prompt) {
  const field = document.getElementById(fieldId);
  const sug = document.getElementById('aif-'+fieldId);
  const txt = document.getElementById('aift-'+fieldId);
  if(!sug||!txt) return;
  txt.textContent = '⚡ Generando...';
  sug.style.display = 'block';
  try {
    const ctx = field ? (field.value||field.placeholder||'') : '';
    const r = await fetch('/api/chat',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({model:'anthropic/claude-haiku-4.5',max_tokens:400,messages:[{role:'user',content:`${prompt}\nContexto actual: ${ctx}`}]})});
    const d = await r.json();
    txt.textContent = d.content?.[0]?.text || 'Sin respuesta';
  } catch(e){ txt.textContent = 'Error al generar'; }
}
function acceptField(fieldId) {
  const field = document.getElementById(fieldId);
  const txt = document.getElementById('aift-'+fieldId);
  if(field && txt) {
    if(field.tagName==='INPUT'||field.tagName==='TEXTAREA') field.value = txt.textContent;
    else field.textContent = txt.textContent;
  }
  dismissField(fieldId);
}
function dismissField(fieldId) {
  const sug = document.getElementById('aif-'+fieldId);
  if(sug) sug.style.display='none';
}

async function generateSocial() {
  const tema = document.getElementById('soc-tema').value.trim();
  const tono = document.getElementById('soc-tono').value;
  if(!tema) return;
  const el = document.getElementById('social-result');
  showGenLoading('social-result', 'Generando post...');
  const platInstr = {
    instagram: 'post de Instagram: máximo 2200 caracteres, usa emojis, hashtags relevantes (10-15), llamada a la acción al final',
    linkedin: 'post de LinkedIn: tono profesional, párrafos cortos, sin hashtags excesivos (3-5 max), agrega valor y reflexión',
    twitter: 'hilo de Twitter/X: 3-5 tweets de máximo 280 caracteres cada uno, numerados como 1/ 2/ 3/',
    facebook: 'publicación de Facebook: conversacional, puede ser más largo, incluye pregunta al final para engagement'
  };
  const texto = await callClaude(`Crea un ${platInstr[activeSocialPlat]} sobre: "${tema}". Tono: ${tono}. Marca: Victor IA — agencia de inteligencia artificial de lujo en México. Genera SOLO el copy, sin explicaciones previas.`);
  document.getElementById('social-result').innerHTML = '';
  const rb = document.createElement('div'); rb.className = 'result-box'; rb.id = 'social-text'; rb.textContent = texto;
  const cr = document.createElement('div'); cr.className = 'copy-row';
  cr.innerHTML = `<button class="copy-btn" id="social-copy-btn" onclick="copyResult('social-text','social-copy-btn')">📋 Copiar</button><button class="copy-btn" onclick="shareResult('social-text')">↗ Compartir</button>`;
  const fmt = document.createElement('div');
  fmt.style.cssText = 'display:grid;grid-template-columns:repeat(2,1fr);gap:7px;margin-top:8px';
  fmt.innerHTML = `
    <button class="copy-btn" onclick="socialToImage()" style="font-size:12px">🖼 Imagen PNG</button>
    <button class="copy-btn" onclick="socialToPDF()" style="font-size:12px">📄 PDF</button>
    <button class="copy-btn" onclick="socialToHTML()" style="font-size:12px">🌐 HTML</button>
    <button class="copy-btn" onclick="socialToVideo()" style="font-size:12px">🎬 Video IA</button>
    <button class="copy-btn" onclick="socialToStudio()" style="font-size:12px" style="grid-column:span 2">✏️ Editar en Studio</button>
  `;
  el.appendChild(rb); el.appendChild(cr); el.appendChild(fmt);
  el.style.display = 'block';
}

function socialToImage() {
  const txt = document.getElementById('social-text')?.textContent || '';
  const plat = activeSocialPlat || 'instagram';
  const platLabel = {instagram:'Instagram',linkedin:'LinkedIn',twitter:'X / Twitter',facebook:'Facebook'}[plat] || plat;
  const cv = document.createElement('canvas');
  const W = 1080, H = 1080; cv.width = W; cv.height = H;
  const ctx2 = cv.getContext('2d');
  ctx2.fillStyle = '#0A0A0A'; ctx2.fillRect(0,0,W,H);
  // gradient accent
  const g = ctx2.createLinearGradient(0,0,W,H);
  g.addColorStop(0,'rgba(255,170,23,0.08)'); g.addColorStop(1,'rgba(255,255,255,0.02)');
  ctx2.fillStyle = g; ctx2.fillRect(0,0,W,H);
  // platform pill
  ctx2.fillStyle = 'rgba(255,255,255,0.08)'; roundRect(ctx2,60,60,260,44,22); ctx2.fill();
  ctx2.fillStyle = '#FFFFFF'; ctx2.font = '600 22px -apple-system,sans-serif'; ctx2.fillText(platLabel, 80, 89);
  // divider line
  ctx2.strokeStyle = 'rgba(255,170,23,0.5)'; ctx2.lineWidth = 2;
  ctx2.beginPath(); ctx2.moveTo(60,134); ctx2.lineTo(W-60,134); ctx2.stroke();
  // post text
  ctx2.fillStyle = '#F8F7F5'; ctx2.font = '500 32px -apple-system,sans-serif';
  const lines = wrapText(ctx2, txt, W-120, 32);
  let y = 186;
  lines.forEach(ln => { if(y < H-160){ctx2.fillText(ln, 60, y); y += 48;} });
  // logo
  ctx2.fillStyle = 'rgba(255,170,23,0.9)'; ctx2.font = 'italic 700 28px Georgia,serif';
  ctx2.fillText('Victor IA', 60, H-60);
  ctx2.fillStyle = 'rgba(255,255,255,0.35)'; ctx2.font = '400 18px -apple-system,sans-serif';
  ctx2.fillText('victor-ia.com.mx', W-280, H-60);
  const a = document.createElement('a'); a.download = `social-post-${plat}.png`;
  a.href = cv.toDataURL('image/png'); a.click();
}
function roundRect(ctx2,x,y,w,h,r){ctx2.beginPath();ctx2.moveTo(x+r,y);ctx2.lineTo(x+w-r,y);ctx2.quadraticCurveTo(x+w,y,x+w,y+r);ctx2.lineTo(x+w,y+h-r);ctx2.quadraticCurveTo(x+w,y+h,x+w-r,y+h);ctx2.lineTo(x+r,y+h);ctx2.quadraticCurveTo(x,y+h,x,y+h-r);ctx2.lineTo(x,y+r);ctx2.quadraticCurveTo(x,y,x+r,y);ctx2.closePath();}
function wrapText(ctx2,text,maxW,size){const words=text.split(' ');const lines=[];let cur='';words.forEach(w=>{const t=cur?cur+' '+w:w;if(ctx2.measureText(t).width>maxW&&cur){lines.push(cur);cur=w;}else cur=t;});if(cur)lines.push(cur);return lines;}

function socialToPDF() {
  const txt = document.getElementById('social-text')?.textContent || '';
  const plat = activeSocialPlat || 'instagram';
  const platLabel = {instagram:'Instagram',linkedin:'LinkedIn',twitter:'X / Twitter',facebook:'Facebook'}[plat] || plat;
  const w = window.open('','_blank');
  w.document.write(`<!DOCTYPE html><html><head><meta charset="UTF-8"><title>Social Post</title>
  <style>body{margin:0;background:#0A0A0A;color:#F8F7F5;font-family:-apple-system,sans-serif;display:flex;align-items:center;justify-content:center;min-height:100vh}
  .card{width:600px;padding:48px;background:#111;border-radius:20px;border:1px solid rgba(255,255,255,.1)}
  .tag{display:inline-block;padding:4px 14px;background:rgba(255,170,23,.15);color:#FFAA17;border-radius:20px;font-size:13px;margin-bottom:24px}
  .txt{font-size:16px;line-height:1.8;white-space:pre-wrap;color:#F8F7F5}
  .logo{margin-top:32px;color:rgba(255,170,23,.8);font-style:italic;font-weight:700;font-size:18px}
  @media print{body{background:#fff;color:#111}.card{background:#fff;border:1px solid #eee}.tag{color:#c47a00;background:#fff8e8}.txt{color:#111}.logo{color:#c47a00}}</style>
  </head><body><div class="card"><div class="tag">${platLabel}</div><div class="txt">${txt.replace(/</g,'&lt;')}</div><div class="logo">Victor IA</div></div>
  window.onload=()=>window.print()<\/script></body></html>`);
  w.document.close();
}

function socialToHTML() {
  const txt = document.getElementById('social-text')?.textContent || '';
  const plat = activeSocialPlat || 'instagram';
  const platLabel = {instagram:'Instagram',linkedin:'LinkedIn',twitter:'X / Twitter',facebook:'Facebook'}[plat] || plat;
  const html = `<!DOCTYPE html><html lang="es"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Social Post — ${platLabel}</title>
<link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;600&display=swap" rel="stylesheet">
<style>*{box-sizing:border-box;margin:0;padding:0}body{background:#0A0A0A;color:#F8F7F5;font-family:'Space Grotesk',system-ui,sans-serif;display:flex;align-items:center;justify-content:center;min-height:100vh;padding:40px}.card{max-width:640px;width:100%;background:#111;border:1px solid rgba(255,255,255,.1);border-radius:20px;padding:48px;position:relative;overflow:hidden}.card::before{content:'';position:absolute;inset:0;background:linear-gradient(135deg,rgba(255,170,23,.06),transparent);pointer-events:none}.tag{display:inline-flex;align-items:center;gap:6px;padding:5px 16px;background:rgba(255,170,23,.12);color:#FFAA17;border:1px solid rgba(255,170,23,.2);border-radius:20px;font-size:13px;font-weight:600;margin-bottom:28px}.txt{font-size:17px;line-height:1.85;white-space:pre-wrap;color:#F0EDE8}.logo{margin-top:36px;padding-top:20px;border-top:1px solid rgba(255,255,255,.07);display:flex;justify-content:space-between;align-items:center}.logo-name{font-style:italic;font-weight:700;font-size:18px;color:rgba(255,170,23,.9)}.logo-url{font-size:12px;color:rgba(255,255,255,.3)}</style></head>
<body><div class="card"><div class="tag">📱 ${platLabel}</div><div class="txt">${txt.replace(/</g,'&lt;').replace(/>/g,'&gt;')}</div><div class="logo"><span class="logo-name">Victor IA</span><span class="logo-url">victor-ia.com.mx</span></div></div></body></html>`;
  const a = document.createElement('a'); a.download = `social-post-${plat}.html`;
  a.href = 'data:text/html;charset=utf-8,'+encodeURIComponent(html); a.click();
}

function socialToVideo() {
  const txt = document.getElementById('social-text')?.textContent || '';
  closeSheet(document.getElementById('m-social'));
  setTimeout(()=>{
    showSheet('m-video-gen');
    setTimeout(()=>{
      const promptEl = document.getElementById('vid-prompt') || document.querySelector('#m-video-gen textarea');
      if(promptEl) promptEl.value = 'Video para redes sociales basado en: ' + txt.slice(0,200);
    },300);
  },200);
}

function socialToStudio() {
  const txt = document.getElementById('social-text')?.textContent || '';
  navigator.clipboard.writeText(txt).catch(()=>{});
  window.open('/studio','_blank');
}

async function generateSlides() {
  const tema = document.getElementById('sl-tema').value.trim();
  const num = document.getElementById('sl-num').value;
  const estilo = document.getElementById('sl-estilo').value;
  const ctx = document.getElementById('sl-ctx').value;
  if(!tema) return;
  const result = document.getElementById('slides-result');
  showGenLoading('slides-result', 'Generando presentación con IA… (puede tardar 30-60s)');
  const isDark = estilo.includes('Dark') || estilo.includes('dark');
  const prompt = `Crea una presentación HTML completa de ${num} slides sobre: "${tema}". ${ctx ? 'Contexto: '+ctx : ''}
Estilo: ${estilo}.
REGLAS ESTRICTAS:
- Devuelve SOLO el HTML completo (DOCTYPE + html + head + body), sin explicaciones
- CSS incrustado en <style> dentro del <head>
- Navegación con botones Anterior/Siguiente
- Cada slide como <div class="slide"> con display none excepto el activo
- Fondo: ${isDark ? '#0A0A14' : '#ffffff'}, texto: ${isDark ? '#F0F0FF' : '#1a1a1a'}
- Acento principal: ${isDark ? '#9B72F8' : '#7C3AED'}
- Tipografía: Inter o system-ui
- Slides: portada, agenda, 4-8 slides de contenido, cierre/CTA
- Responsive, se ve bien en móvil
- Logo/marca "Victor IA" en pie de página`;
  try {
    const raw = await callClaude(prompt, 'Eres un experto en diseño de presentaciones. Genera únicamente código HTML válido y completo sin ningún texto adicional. SOLO el HTML, sin backticks ni markdown.', 8192);
    const html = extractHtml(raw);
    if(!html || html.length < 200) throw new Error('Respuesta incompleta o vacía');
    generatedSlideHTML = html;
    result.innerHTML = '';
    const iframe = document.createElement('iframe');
    iframe.className = 'slide-preview'; iframe.id = 'slides-preview';
    iframe.sandbox = 'allow-scripts allow-same-origin';
    const row = document.createElement('div'); row.className = 'copy-row';
    row.innerHTML = `<button class="copy-btn" onclick="downloadSlides()">⬇ Descargar</button><button class="copy-btn" onclick="openSlidesFullscreen()">⛶ Ver completa</button>`;
    result.appendChild(iframe); result.appendChild(row);
    result.style.display = 'block';
    const blob = new Blob([html], {type:'text/html'});
    iframe.src = URL.createObjectURL(blob);
  } catch(e) {
    result.innerHTML = `<p style="color:#f87171;font-size:13px;padding:12px">❌ Error al generar: ${e.message}. Intenta de nuevo.</p>`;
    result.style.display = 'block';
  }
}

function downloadSlides() {
  if(!generatedSlideHTML) return;
  const blob = new Blob([generatedSlideHTML], {type:'text/html'});
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob);
  a.download = 'presentacion-victor-ia.html'; a.click();
}
function openSlidesFullscreen() {
  if(!generatedSlideHTML) return;
  const w = window.open(); w.document.write(generatedSlideHTML); w.document.close();
}

async function generatePropuesta() {
  const clienteId = document.getElementById('prop-cliente').value;
  const servicios = document.getElementById('prop-servicios').value;
  const precio = document.getElementById('prop-precio').value;
  const vigencia = document.getElementById('prop-vigencia').value;
  const cliente = CLIENTES.find(c=>c.id===clienteId) || {nombre:'Cliente',empresa:''};
  showGenLoading('prop-result', 'Generando propuesta...');
  const prompt = `Crea una propuesta comercial HTML completa para:
Cliente: ${cliente.nombre} — ${cliente.empresa}
Servicios: ${servicios}
Inversión: ${precio}
Vigencia: ${vigencia}
Fecha: ${new Date().toLocaleDateString('es-MX')}

REGLAS:
- Solo HTML completo con CSS incrustado, sin explicaciones
- Diseño luxury: fondo blanco, tipografía Inter, acentos en #7C3AED y #D4A853
- Secciones: encabezado con logo Victor IA, resumen ejecutivo, alcance del proyecto, inversión (tabla), próximos pasos, firma
- Versión imprimible (print-ready)
- Footer: Victor IA · victor-ia.com.mx`;
  try {
    const rawProp = await callClaude(prompt, 'Genera únicamente código HTML válido y completo para una propuesta comercial profesional. SOLO el HTML, sin backticks ni markdown.', 8192);
    const html = extractHtml(rawProp);
    if(!html || html.length < 200) throw new Error('Respuesta incompleta o vacía');
    generatedPropHTML = html;
    const result = document.getElementById('prop-result');
    result.innerHTML = `<p style="font-size:13px;color:var(--green);margin-top:10px">✅ Propuesta generada para ${cliente.nombre}</p><div class="copy-row"><button class="copy-btn" onclick="printPropuesta()">🖨 Imprimir / PDF</button><button class="copy-btn" onclick="openPropuestaPreview()">⛶ Ver completa</button></div>`;
    result.style.display = 'block';
  } catch(e) {
    const result = document.getElementById('prop-result');
    result.innerHTML = `<p style="color:#f87171;font-size:13px;padding:12px">❌ Error: ${e.message}. Intenta de nuevo.</p>`;
    result.style.display = 'block';
  }
}

function printPropuesta() {
  if(!generatedPropHTML) return;
  const w = window.open(); w.document.write(generatedPropHTML); w.document.close();
  setTimeout(() => w.print(), 800);
}
function openPropuestaPreview() {
  if(!generatedPropHTML) return;
  const w = window.open(); w.document.write(generatedPropHTML); w.document.close();
}

function initPropCliente() {
  const sel = document.getElementById('prop-cliente');
  if(sel) sel.innerHTML = CLIENTES.map(c=>`<option value="${c.id}">${c.nombre} — ${c.empresa}</option>`).join('');
}

async function generateEmail() {
  const tipo = document.getElementById('em-tipo').value;
  const para = document.getElementById('em-para').value;
  const objetivo = document.getElementById('em-objetivo').value;
  if(!para && !objetivo) return;
  const el = document.getElementById('email-result');
  showGenLoading('email-result', 'Generando email...');
  const texto = await callClaude(`Escribe un email de tipo "${tipo}" para: ${para}. Objetivo: ${objetivo}. Remitente: Victor IA — agencia de inteligencia artificial de lujo en México. Tono: profesional y directo. Incluye asunto en la primera línea como "ASUNTO: ...". Sin explicaciones adicionales.`);
  el.innerHTML = '';
  const rb = document.createElement('div'); rb.className='result-box'; rb.id='email-text'; rb.textContent=texto;
  const cr = document.createElement('div'); cr.className='copy-row';
  cr.innerHTML=`<button class="copy-btn" id="email-copy-btn" onclick="copyResult('email-text','email-copy-btn')">📋 Copiar</button>`;
  el.appendChild(rb); el.appendChild(cr); el.style.display='block';
}

async function generateWebsite() {
  const tipo = document.getElementById('wg-tipo').value;
  const empresa = document.getElementById('wg-empresa').value;
  const colores = document.getElementById('wg-colores').value;
  const desc = document.getElementById('wg-desc').value;
  if(!empresa && !desc) return;
  showGenLoading('webgen-result', 'Generando sitio web...');
  const prompt = `Crea un sitio web HTML completo de una sola página para:
Tipo: ${tipo}
Empresa: ${empresa}
Colores: ${colores || 'definir según el tipo de negocio'}
Descripción: ${desc}

REGLAS ESTRICTAS:
- Solo HTML completo con CSS en <style> y JS mínimo en , sin explicaciones
- Diseño moderno, responsivo, mobile-first
- Secciones típicas: hero, servicios/features, sobre nosotros, testimonios, CTA, contacto, footer
- Animaciones CSS suaves al hacer scroll (IntersectionObserver)
- Formulario de contacto funcional (alert de confirmación)
- SEO básico: meta tags, og:tags
- Colores y tipografía acorde al tipo de negocio
- Calidad de agencia premium`;
  try {
    const rawWeb = await callClaude(prompt, 'Genera únicamente código HTML válido, completo y de alta calidad para un sitio web profesional. SOLO el HTML, sin backticks ni markdown.', 8192);
    const html = extractHtml(rawWeb);
    if(!html || html.length < 200) throw new Error('Respuesta incompleta o vacía');
    generatedWebHTML = html;
    const result = document.getElementById('webgen-result');
    result.innerHTML = `<p style="font-size:13px;color:var(--green);margin-top:10px">✅ Sitio generado — ${empresa}</p><div class="copy-row"><button class="copy-btn" onclick="downloadWebsite()">⬇ Descargar HTML</button><button class="copy-btn" onclick="previewWebsite()">⛶ Preview</button></div><div class="copy-row"><button class="copy-btn" id="webgen-deploy-btn" onclick="deployGeneratedSite()" style="background:var(--pd);border-color:var(--p);color:var(--p2)">🚀 Deploy a Vercel</button></div>`;
    result.style.display='block';
  } catch(e) {
    const result = document.getElementById('webgen-result');
    result.innerHTML = `<p style="color:#f87171;font-size:13px;padding:12px">❌ Error: ${e.message}. Intenta de nuevo.</p>`;
    result.style.display='block';
  }
}

function downloadWebsite() {
  if(!generatedWebHTML) return;
  const nombre = (document.getElementById('wg-empresa').value||'sitio').toLowerCase().replace(/\s+/g,'-');
  const blob = new Blob([generatedWebHTML],{type:'text/html'});
  const a = document.createElement('a'); a.href=URL.createObjectURL(blob); a.download=nombre+'.html'; a.click();
}
function previewWebsite() {
  if(!generatedWebHTML) return;
  const w=window.open(); w.document.write(generatedWebHTML); w.document.close();
}

async function deployGeneratedSite() {
  if(!generatedWebHTML) return;
  const token = CFG.vercelToken || document.getElementById('vercel-token')?.value || '';
  if(!token) { showToast('⚠️ Configura tu Vercel Token en Más → Configuración'); return; }
  const btn = document.getElementById('webgen-deploy-btn');
  btn.textContent = '⏳ Desplegando...';
  try {
    const name = (document.getElementById('wg-empresa').value||'sitio').toLowerCase().replace(/[^a-z0-9]/g,'-').substring(0,30);
    const resp = await fetch('https://api.vercel.com/v13/deployments', {
      method:'POST',
      headers:{'Authorization':'Bearer '+token,'Content-Type':'application/json'},
      body:JSON.stringify({name,files:[{file:'index.html',data:btoa(unescape(encodeURIComponent(generatedWebHTML))),encoding:'base64'}],projectSettings:{framework:null}})
    });
    const d = await resp.json();
    if(d.url) { btn.textContent='✅ Live: '+d.url; btn.onclick=()=>window.open('https://'+d.url,'_blank'); }
    else btn.textContent = '❌ Algo salió mal — intenta de nuevo';
  } catch(e) { btn.textContent = '❌ '+e.message; }
}

// models that need longer poll time (video generation)
const VID_POLL_INTERVAL = 20000;
const VID_POLL_MAX = 8; // 160s max

function updateImgResOpts() {
  // Models without resolution param — hide the selector
  const noRes = ['gpt_image','grok_image','flux_kontext','image_auto','z_image','soul_cast','soul_location'];
  const model = document.getElementById('img-model')?.value || '';
  const wrap = document.getElementById('img-res-wrap');
  if(wrap) wrap.style.opacity = noRes.includes(model) ? '0.35' : '1';
}

const VID_IMAGE_REQUIRED = ['wan2_6', 'wan2_7'];

function updateVidModelInfo() {
  const model = document.getElementById('vid-model')?.value || '';
  const needsImg = VID_IMAGE_REQUIRED.includes(model);
  const label = document.getElementById('vid-ref-label');
  const hint = document.getElementById('vid-img-hint');
  const inp = document.getElementById('vid-ref-url');
  if(label) label.textContent = needsImg ? '(URL · obligatoria para este modelo)' : '(URL · opcional)';
  if(label) label.style.color = needsImg ? '#f59e0b' : 'var(--t3)';
  if(hint) hint.style.display = needsImg ? 'block' : 'none';
  if(inp) inp.placeholder = needsImg ? 'https://...jpg — requerido' : 'https://...jpg o dejar vacío';
}

async function buildVideoCmd() {
  const prompt = document.getElementById('vid-prompt').value.trim();
  const dur = parseInt(document.getElementById('vid-dur').value);
  const ratio = document.getElementById('vid-ratio').value;
  const model = document.getElementById('vid-model')?.value || 'seedance_2_0';
  const refUrl = document.getElementById('vid-ref-url')?.value.trim();
  if(!prompt) { showToast('Escribe una descripción'); return; }
  if(VID_IMAGE_REQUIRED.includes(model) && !refUrl) {
    showToast('⚠️ Este modelo requiere una imagen de referencia (URL)');
    document.getElementById('vid-ref-url')?.focus();
    return;
  }
  await generateVideoDirect(prompt, dur, ratio, model, refUrl);
}

// ─── VIDEO: Google Veo 3 directo via /api/video ───
async function generateVideoDirect(prompt, dur, ratio, model) {
  const veoModelMap = { 'veo3':'veo3', 'veo2':'veo2', 'veo3-lite':'veo3-lite',
    // legacy alias compatibility
    'gemini_veo3':'veo3', 'gemini_veo2':'veo2', 'veo3_1':'veo3' };
  const veoModel = veoModelMap[model] || 'veo3';
  const modelLabel = {'veo3':'Google Veo 3','veo2':'Google Veo 2','veo3-lite':'Google Veo 3 Lite'}[veoModel] || 'Google Veo 3';

  const btn = document.getElementById('vid-gen-btn');
  btn.textContent = '⏳ Iniciando...'; btn.disabled = true;
  const resultEl = document.getElementById('vid-result');
  resultEl.style.display = 'block';
  resultEl.innerHTML = `<div style="font-size:13px;color:var(--t2);padding:12px 0">🔵 Enviando a ${modelLabel}...</div>`;

  try {
    const r = await fetch('/api/video', {
      method:'POST', headers:{'Content-Type':'application/json'},
      body: JSON.stringify({action:'generate', prompt, model:veoModel, duration:dur||8, aspectRatio:ratio})
    });
    const d = await r.json();
    if(d.error) { resultEl.innerHTML = `<div style="font-size:13px;color:var(--t3);padding:8px 0">❌ ${d.error}<br><span style="font-size:11px;opacity:.6">Asegúrate de que Google Cloud Billing esté activado en tu proyecto.</span></div>`; return; }
    const jobId = d.jobId;
    resultEl.innerHTML = `<div style="font-size:13px;color:var(--t2);padding:8px 0">⏳ Generando con ${modelLabel} — 60-120 segundos...<br><span style="font-size:11px;color:var(--t3)">${(jobId||'').slice(0,50)}...</span></div>`;
    autoLogTool('generate_video', `${modelLabel}: ${prompt}`, 'google-veo');
    for(let i = 0; i < 12; i++) {
      btn.textContent = `⏳ ${(i+1)*15}s...`;
      await new Promise(res => setTimeout(res, 15000));
      const r2 = await fetch('/api/video', {method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify({action:'status', jobId})});
      const d2 = await r2.json();
      if(d2.error && !d2.done) { resultEl.innerHTML = `<div style="font-size:13px;color:var(--t3)">❌ ${d2.error}</div>`; break; }
      if(d2.done && d2.videoUrl) {
        resultEl.innerHTML = `<video src="${d2.videoUrl}" controls style="width:100%;border-radius:12px" playsinline></video>
          <div style="display:flex;gap:8px;margin-top:8px">
            <a href="${d2.videoUrl}" target="_blank" style="flex:1;text-align:center;font-size:12px;color:var(--t2);padding:8px;background:var(--bg3);border:1px solid var(--b);border-radius:8px;text-decoration:none">⬇ Descargar</a>
            <button onclick="navigator.clipboard.writeText('${d2.videoUrl}').then(()=>showToast('✓ URL copiada'))" style="flex:1;background:var(--bg3);border:1px solid var(--b);color:var(--t1);border-radius:8px;padding:8px;font-size:12px;cursor:pointer;font-family:inherit">📋 Copiar URL</button>
          </div>`;
        break;
      }
      resultEl.innerHTML = `<div style="font-size:13px;color:var(--t2);padding:8px 0">⏳ Generando... ${(i+1)*15}s<br><span style="font-size:11px;color:var(--t3)">Estado: procesando</span></div>`;
    }
  } catch(e) { resultEl.innerHTML = `<div style="font-size:12px;color:var(--t3)">Error: ${e.message}</div>`; }
  finally { btn.textContent = '🎬 Generar video'; btn.disabled = false; }
}

async function generateImgDirect() {
  const prompt = document.getElementById('img-prompt').value.trim();
  const ratio = document.getElementById('img-ratio').value;
  const model = document.getElementById('img-model')?.value || 'nano_banana_pro';
  const res = document.getElementById('img-res')?.value || '1k';
  if(!prompt) { showToast('Escribe una descripción'); return; }
  const btn = document.getElementById('img-gen-btn');
  btn.textContent = '⏳ Generando...'; btn.disabled = true;
  const resultEl = document.getElementById('img-result');
  resultEl.style.display = 'block';

  // Google Nano Banana models → Google Cloud API (direct, no polling)
  const googleModelMap = { 'nano_banana': 'nano-banana', 'nano_banana_2': 'nano-banana-2', 'nano_banana_pro': 'nano-banana-pro' };
  const qualityMap = { '1k': '1K', '2k': '2K', '4k': '4K' };

  if(googleModelMap[model]) {
    const label = model === 'nano_banana_pro' ? 'Nano Banana Pro' : model === 'nano_banana_2' ? 'Nano Banana 2' : 'Nano Banana';
    resultEl.innerHTML = `<div style="font-size:13px;color:var(--t2);padding:12px;text-align:center">✨ Generando con Google ${label}...</div>`;
    try {
      const r = await fetch('/api/imagen', {
        method:'POST', headers:{'Content-Type':'application/json'},
        body: JSON.stringify({ prompt, model: googleModelMap[model], quality: qualityMap[res]||'1K', aspectRatio: ratio })
      });
      const d = await r.json();
      if(d.error) { resultEl.innerHTML = `<div style="font-size:13px;color:var(--t3)">⚠️ ${d.error}</div>`; return; }
      const src = `data:${d.mimeType||'image/png'};base64,${d.image}`;
      resultEl.innerHTML = `<img src="${src}" style="width:100%;border-radius:12px;display:block">
        <div style="display:flex;gap:8px;margin-top:8px">
          <a href="${src}" download="imagen-ia.png" style="flex:1;text-align:center;font-size:12px;color:var(--t2);padding:8px;background:var(--bg3);border:1px solid var(--b);border-radius:8px;text-decoration:none">↓ Descargar</a>
        </div>`;
      autoLogTool('google_generate_image', `${label}: ${prompt}`, 'google-nano-banana');
    } catch(e) { resultEl.innerHTML = `<div style="font-size:12px;color:var(--t3)">Error: ${e.message}</div>`; }
    finally { btn.textContent = '🎨 Generar imagen'; btn.disabled = false; }
    return;
  }

  // Modelo no-Google: redirigir a Nano Banana 2 (único disponible en stack actual)
  resultEl.innerHTML = `<div style="font-size:13px;color:var(--t2);padding:12px;text-align:center">✨ Generando con Google Nano Banana 2...</div>`;
  try {
    const r = await fetch('/api/imagen', {
      method:'POST', headers:{'Content-Type':'application/json'},
      body: JSON.stringify({ prompt, model:'nano-banana', quality: qualityMap[res]||'1K', aspectRatio: ratio })
    });
    const d = await r.json();
    if(d.error) { resultEl.innerHTML = `<div style="font-size:13px;color:var(--t3)">⚠️ ${d.error}</div>`; return; }
    const src = `data:${d.mimeType||'image/png'};base64,${d.image}`;
    resultEl.innerHTML = `<img src="${src}" style="width:100%;border-radius:12px;display:block">
      <div style="display:flex;gap:8px;margin-top:8px">
        <a href="${src}" download="imagen-ia.png" style="flex:1;text-align:center;font-size:12px;color:var(--t2);padding:8px;background:var(--bg3);border:1px solid var(--b);border-radius:8px;text-decoration:none">↓ Descargar</a>
      </div>`;
    autoLogTool('google_generate_image', prompt, 'google-nano-banana');
  } catch(e) { resultEl.innerHTML = `<div style="font-size:12px;color:var(--t3)">Error: ${e.message}</div>`; }
  finally { btn.textContent = '🎨 Generar imagen'; btn.disabled = false; }
}

async function pollImgJob(jobId, el) {
  // For Google Veo video jobs — images from Nano Banana return immediately (no polling needed)
  el.innerHTML = '<div style="font-size:13px;color:var(--t2);text-align:center;padding:12px">🔄 Verificando estado en Google Cloud...</div>';
  try {
    const r = await fetch('/api/video', {method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify({action:'status', jobId})});
    const d = await r.json();
    if(d.done && d.videoUrl) {
      el.innerHTML = `<video src="${d.videoUrl}" controls style="width:100%;border-radius:12px" playsinline></video>`;
    } else {
      el.innerHTML = `<div style="font-size:13px;color:var(--t2);text-align:center;padding:12px">Aún procesando...<br><button onclick="pollImgJob('${jobId}',this.parentElement)" style="margin-top:8px;background:var(--bg3);border:1px solid var(--b);color:var(--t1);border-radius:8px;padding:6px 12px;font-size:12px;cursor:pointer;font-family:inherit">🔄 Volver a verificar</button></div>`;
    }
  } catch(e) { el.innerHTML = `<div style="font-size:12px;color:var(--t3)">Error: ${e.message}</div>`; }
}

function renderDeployList() {
  const el = document.getElementById('deploy-list');
  if(!el) return;
  el.innerHTML = PROYECTOS.filter(p=>p.url&&p.url!=='pendiente-deploy').map(p=>`
    <div class="crow" onclick="window.open('https://${p.url}','_blank')">
      <div class="ib" style="background:${p.color}20">${p.icon}</div>
      <div style="flex:1"><div style="font-size:14px;font-weight:500">${p.nombre}</div><div style="font-size:12px;color:var(--t2)">${p.url}</div></div>
      <span class="badge b-green"><span class="live-dot"></span>Live</span>
    </div>
  `).join('');
}

function renderN8nList() {
  const el = document.getElementById('n8n-list');
  if(!el) return;
  const webhooks = [
    {n:'Tracker — Registrar actividad',url:null,icon:'⏱️',desc:'Registra tiempo en tracker.victor-ia.xyz'},
    {n:'Auto-tracker — Sesión nueva',url:null,icon:'🔄',desc:'Inicia nueva sesión de trabajo'},
    {n:'Resumen diario',url:null,icon:'📊',desc:'Genera y envía resumen del día'},
  ];
  el.innerHTML = webhooks.map((w,i)=>`
    <div class="crow" onclick="triggerN8nWebhook(${i})">
      <div class="ib" style="background:rgba(59,130,246,.12)">${w.icon}</div>
      <div style="flex:1"><div style="font-size:14px;font-weight:500">${w.n}</div><div style="font-size:12px;color:var(--t2)">${w.desc}</div></div>
      <span class="badge b-blue">Trigger</span>
    </div>
  `).join('');
}

async function triggerN8nWebhook(i) {
  const url = CFG.n8nUrl;
  if(!url) { showToast('⚠️ Configura la URL de n8n en Configuración'); return; }
  try {
    await fetch(url, {method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({source:'brain-tracker',index:i,timestamp:new Date().toISOString()})});
    showToast('✅ Webhook ejecutado');
  } catch(e) { showToast('❌ Error: '+e.message); }
}

async function triggerCustomN8n() {
  const url = document.getElementById('n8n-custom-url').value || CFG.n8nUrl;
  const bodyStr = document.getElementById('n8n-custom-body').value||'{}';
  if(!url) { showToast('⚠️ Ingresa una URL o configúrala en Ajustes'); return; }
  try {
    await fetch(url, {method:'POST',headers:{'Content-Type':'application/json'},body:bodyStr});
    showToast('✅ Webhook ejecutado');
  } catch(e) { showToast('❌ Error: '+e.message); }
}

function vscodePrompt(tipo) {
  const prompts = {
    'after-effects': {title:'After Effects MCP', cmd:`/skill after-effects\nCrea una animación de [describe lo que necesitas] usando After Effects vía MCP.\nUsa las herramientas mcp__after-effects__run-script o apply-effect según corresponda.`},
    'imagen-ia': {title:'Imagen con Higgsfield', cmd:`Usa Higgsfield para generar una imagen:\n- Descripción: [describe la imagen]\n- Estilo: [fotorrealista/ilustración/etc]\nHerramienta: mcp__higgsfield__generate_image`},
    'figma': {title:'Diseño en Figma', cmd:`/figma-generate-design\nCrea un diseño en Figma para: [describe el componente o pantalla]\nUsa la herramienta mcp__claude_ai_Figma__use_figma`},
    'gerente-ia': {title:'Gerente IA', cmd:`/gerente-ia\n[Describe la tarea compleja que necesitas orquestar con múltiples agentes]`},
    'superpowers': {title:'Superpowers — Agentes paralelos', cmd:`/superpowers\nTarea: [describe el proyecto]\nLanza agentes en paralelo para: diseño + desarrollo + testing + review`},
    'auditoria-seo': {title:'Auditoría SEO', cmd:`/seo-audit-tecnico\nURL a auditar: [url del sitio]\nRealiza auditoría completa en 9 dimensiones con plan de acción a 90 días.`},
    'brandbook': {title:'Brandbook', cmd:`Abre el brandbook: C:\\Users\\inbou\\victor-ia-brandbook\\index.html\nO visita: victor-ia-brandbook.vercel.app`},
    'sitio-ecommerce': {title:'E-commerce con Claude', cmd:`Genera un sitio e-commerce completo en HTML para:\n- Empresa: [nombre]\n- Productos: [descripción]\n- Estilo: [colores/tema]\nUsa el skill web-4o para máxima calidad visual.`},
  };
  const p = prompts[tipo];
  if(!p) return;
  document.getElementById('vsp-title').textContent = p.title;
  document.getElementById('vsp-cmd').textContent = p.cmd;
  showSheet('m-vscode-prompt');
}

function copyResult(textId, btnId) {
  const el = document.getElementById(textId);
  const text = el.textContent || el.innerText;
  navigator.clipboard.writeText(text).then(() => {
    const btn = document.getElementById(btnId);
    btn.textContent = '✅ Copiado';
    btn.classList.add('ok');
    setTimeout(()=>{ btn.textContent='📋 Copiar'; btn.classList.remove('ok'); },2000);
  }).catch(()=>{
    const ta = document.createElement('textarea');
    ta.value = text; document.body.appendChild(ta); ta.select();
    document.execCommand('copy'); document.body.removeChild(ta);
  });
}

function shareResult(textId) {
  const text = document.getElementById(textId)?.textContent;
  if(navigator.share) navigator.share({text});
  else navigator.clipboard.writeText(text||'');
}

// Init studio sheets
document.addEventListener('DOMContentLoaded', () => {
  setTimeout(() => {
    initPropCliente();
    renderDeployList();
    renderN8nList();
  }, 100);
});

// ═══════════════════════════ THEME ═══════════════════════════
function toggleTheme() {
  const isLight = document.body.classList.toggle('light-mode');
  localStorage.setItem('vib-theme', isLight ? 'light' : 'dark');
  document.querySelector('meta[name="theme-color"]').content = isLight ? '#F8F7F5' : '#0A0A0A';
  showToast(isLight ? '☀ Modo claro' : '🌙 Modo oscuro');
}
function applyTheme() {
  const saved = localStorage.getItem('vib-theme');
  const isLight = saved !== 'dark';
  document.body.classList.toggle('light-mode', isLight);
  document.querySelector('meta[name="theme-color"]').content = isLight ? '#F8F7F5' : '#0A0A0A';
}
applyTheme();

// ═══ CRM PIPELINE ═══════════════════════════════════════
const CRM_KEY='vib-crm-v2';
let crmData=null,crmSection='contactos',crmSearch='',crmFilter='todos';
function crmLoad(){const seed={contacts:[{id:'c001',nombre:'Samir El Sharkawi',empresa:'Particular',cargo:'Empresario',email:'samir@sharkawi.mx',tel:'+52 55 1234 5678',origen:'Referido',etiqueta:'Cliente VIP',estado:'Cliente',notas:'Video residencial.',createdAt:'2026-01-15',lastActivity:'2026-05-06'},{id:'c002',nombre:'Aldo Rendón',empresa:'Remi Creative',cargo:'Director Creativo',email:'aldo@remicreative.com',tel:'+52 55 9876 5432',origen:'LinkedIn',etiqueta:'Propuesta',estado:'Propuesta',notas:'Deck enviado.',createdAt:'2026-03-10',lastActivity:'2026-05-05'},{id:'c003',nombre:'Lilia Solís',empresa:'ROES & Co',cargo:'Directora General',email:'lilia@roesco.mx',tel:'+52 33 4567 8901',origen:'Referido',etiqueta:'Propuesta',estado:'Propuesta',notas:'$68k SEO+Web.',createdAt:'2026-04-15',lastActivity:'2026-05-03'},{id:'c004',nombre:'Jimena Rodríguez',empresa:'Academia USA',cargo:'CEO',email:'jimena@academia.us',tel:'+1 305 555 0192',origen:'Referido',etiqueta:'LMS',estado:'Propuesta',notas:'3 fases LMS.',createdAt:'2026-05-01',lastActivity:'2026-05-07'}],deals:[{id:'d001',titulo:'Video residencial',contactId:'c001',empresa:'Particular',valor:45000,moneda:'MXN',etapa:'Ganado',prob:100,fechaCierre:'2026-02-28',notas:'Entregado.'},{id:'d002',titulo:'Remi Creative',contactId:'c002',empresa:'Remi Creative',valor:28000,moneda:'MXN',etapa:'Propuesta',prob:55,fechaCierre:'2026-06-01',notas:''},{id:'d003',titulo:'SEO + Web ROES',contactId:'c003',empresa:'ROES & Co',valor:68000,moneda:'MXN',etapa:'Propuesta',prob:40,fechaCierre:'2026-06-15',notas:''},{id:'d004',titulo:'LMS Academia',contactId:'c004',empresa:'Academia USA',valor:7500,moneda:'USD',etapa:'Propuesta',prob:55,fechaCierre:'2026-05-31',notas:''}],activities:[{id:'a001',tipo:'llamada',desc:'Discovery call video residencial',contactId:'c001',fecha:'2026-01-10',completado:true},{id:'a002',tipo:'email',desc:'Enviar propuesta Remi Creative',contactId:'c002',fecha:'2026-04-28',completado:true},{id:'a003',tipo:'tarea',desc:'Seguimiento LMS vigencia mayo',contactId:'c004',fecha:'2026-05-15',completado:false}]};try{const s=localStorage.getItem(CRM_KEY);return s?JSON.parse(s):seed;}catch{return seed;}}
function crmSave(d){localStorage.setItem(CRM_KEY,JSON.stringify(d));crmData=d;}
function crmInit(){if(!crmData)crmData=crmLoad();}
function renderCrm(){
  crmInit();
  const el=document.getElementById('view-crm');if(!el)return;
  const contacts=crmData.contacts,deals=crmData.deals,acts=crmData.activities;
  const openDeals=deals.filter(d=>d.etapa!=='Ganado'&&d.etapa!=='Perdido').length;
  const pipeVal=deals.filter(d=>d.etapa!=='Ganado'&&d.etapa!=='Perdido').reduce((s,d)=>s+d.valor,0);
  const wonDeals=deals.filter(d=>d.etapa==='Ganado').length;
  const convRate=deals.length?Math.round(wonDeals/deals.length*100):0;
  const totalRev=deals.filter(d=>d.etapa==='Ganado').reduce((s,d)=>s+d.valor,0);
  const sc={Lead:'#60a5fa',Contactado:'#a78bfa',Calificado:'#fbbf24',Propuesta:'#f472b6',Negociación:'#34d399',Cliente:'#22c55e',Ganado:'#22c55e',Perdido:'#f87171'};
  const ai={email:'📧',llamada:'📞',reunion:'🤝',nota:'📝',tarea:'✅'};
  let shown=contacts.filter(c=>{const q=crmSearch.toLowerCase();return(!q||c.nombre.toLowerCase().includes(q)||c.empresa.toLowerCase().includes(q))&&(crmFilter==='todos'||c.estado===crmFilter);});
  const contactos=()=>`<div class="crm-toolbar"><input class="crm-search" placeholder="Buscar..." value="${escHtml(crmSearch)}" oninput="crmSearch=this.value;renderCrm()">${['todos','Propuesta','Negociación','Cliente'].map(f=>`<button class="crm-filter-btn${crmFilter===f?' active':''}" onclick="crmFilter='${f}';renderCrm()">${f==='todos'?'Todos':f}</button>`).join('')}<button class="crm-add-btn" onclick="crmOpenModal('contact',null)">+ Contacto</button></div><div style="overflow-x:auto"><table class="crm-table"><thead><tr><th></th><th>Nombre</th><th>Empresa</th><th>Estado</th><th>Última actividad</th><th></th></tr></thead><tbody>${shown.map(c=>`<tr onclick="crmOpenModal('contact','${c.id}')"><td><div class="c-avatar" style="background:${sc[c.estado]||'#6b7280'}22;color:${sc[c.estado]||'#6b7280'}">${(c.nombre||'?')[0]}</div></td><td><strong style="color:var(--t1)">${escHtml(c.nombre)}</strong><br><span style="font-size:10px;color:var(--t3)">${escHtml(c.cargo||'')}</span></td><td style="color:var(--t2)">${escHtml(c.empresa)}</td><td><span class="c-status" style="background:${sc[c.estado]||'#6b7280'}22;color:${sc[c.estado]||'var(--t2)'};border:1px solid ${sc[c.estado]||'#6b7280'}44">${c.estado}</span></td><td style="color:var(--t3);font-size:11px">${c.lastActivity||'—'}</td><td onclick="event.stopPropagation()"><button style="padding:4px 8px;border-radius:6px;border:1px solid var(--b);background:transparent;color:var(--t2);cursor:pointer" onclick="crmOpenModal('contact','${c.id}')">✏</button></td></tr>`).join('')||'<tr><td colspan="6" style="text-align:center;padding:24px;color:var(--t3)">Sin contactos</td></tr>'}</tbody></table></div>`;
  const pipeline=()=>{const stages=[{key:'Lead',label:'Lead',color:'#60a5fa'},{key:'Propuesta',label:'Propuesta',color:'#f472b6'},{key:'Negociación',label:'Negociación',color:'#34d399'},{key:'Ganado',label:'Ganado ✓',color:'#22c55e'}];return `<div style="padding:10px 16px 6px;font-size:11px;color:var(--t3)">Pipeline: <strong style="color:#FFAA17">$${pipeVal.toLocaleString()} MXN</strong> · ${openDeals} abiertos · ${convRate}% conv.<button class="crm-add-btn" style="float:right" onclick="crmOpenModal('deal',null)">+ Deal</button></div><div class="kanban-wrap">${stages.map(st=>{const sd=deals.filter(d=>d.etapa===st.key);return`<div class="k-col"><div class="k-col-head" style="border-top:3px solid ${st.color}"><span style="color:${st.color}">${st.label}</span><span style="font-size:9px;background:${st.color}22;color:${st.color};padding:1px 6px">${sd.length}</span></div><div class="k-col-body">${sd.map(d=>`<div class="k-card" onclick="crmOpenModal('deal','${d.id}')"><div class="kc-name">${escHtml(d.titulo)}</div><div class="kc-co">${escHtml(d.empresa)}</div><div class="kc-val">$${d.valor.toLocaleString()} ${d.moneda}</div><div class="kc-dt">Cierre: ${d.fechaCierre||'—'}</div><span class="kc-prob" style="background:${st.color}22;color:${st.color}">${d.prob}%</span></div>`).join('')}<button class="k-add" onclick="crmOpenModal('deal',null,'${st.key}')">+ Deal</button></div></div>`;}).join('')}</div>`;};
  function renderActRow(a,c,ai){var opac=a.completado?0.65:1;var meta=(c.nombre?escHtml(c.nombre)+' · ':'')+a.fecha+(a.completado?' · ✓':'');var btn=!a.completado?'<button class="crm-add-btn" onclick="crmCompleteActivity(\''+a.id+'\')">✓</button>':'';return '<div class="act-row" style="opacity:'+opac+'"><div class="act-icon">'+(ai[a.tipo]||'•')+'</div><div class="act-body"><div class="act-title">'+escHtml(a.desc)+'</div><div class="act-meta">'+meta+'</div></div>'+btn+'</div>';}
  const actividades=()=>'<div style="padding:8px 16px;border-bottom:1px solid var(--b)"><button class="crm-add-btn" onclick="crmOpenModal(\'activity\',null)">+ Actividad</button></div>'+(acts.map(a=>{const c=contacts.find(x=>x.id===a.contactId)||{};return renderActRow(a,c,ai);}).join('')||'<div style="padding:24px;text-align:center;color:var(--t3)">Sin actividades</div>');
  const secMap={contactos,pipeline,actividades};
  el.innerHTML=`<div class="crm-kpis"><div class="crm-kpi"><div class="ck-v" style="color:#ec4899">${contacts.length}</div><div class="ck-l">Contactos</div></div><div class="crm-kpi"><div class="ck-v" style="color:#fbbf24">${openDeals}</div><div class="ck-l">Deals</div></div><div class="crm-kpi"><div class="ck-v" style="color:#FFAA17">$${(pipeVal/1000).toFixed(0)}k</div><div class="ck-l">Pipeline</div></div><div class="crm-kpi"><div class="ck-v" style="color:#22c55e">${convRate}%</div><div class="ck-l">Conv.</div></div><div class="crm-kpi"><div class="ck-v" style="color:#34d399">$${(totalRev/1000).toFixed(0)}k</div><div class="ck-l">Revenue</div></div></div><div class="crm-sub-nav">${[['contactos','👤 Contactos'],['pipeline','🎯 Pipeline'],['actividades','⚡ Actividades']].map(([k,l])=>`<button class="crm-sub-btn${crmSection===k?' active':''}" onclick="crmSection='${k}';crmFilter='todos';renderCrm()">${l}</button>`).join('')}</div>${(secMap[crmSection]||contactos)()}<div id="crm-modal-overlay" class="crm-modal-overlay"><div class="crm-modal" id="crm-modal-body"></div></div>`;
}
function crmOpenModal(type,id,ds){
  crmInit();
  const ov=document.getElementById('crm-modal-overlay'),mb=document.getElementById('crm-modal-body');
  if(!ov||!mb)return;
  if(type==='contact'){const c=id?crmData.contacts.find(x=>x.id===id):null;mb.innerHTML=`<h3>${c?'Editar':'Nuevo'} contacto</h3><div class="crm-field"><label>Nombre *</label><input id="cm-nombre" value="${escHtml(c?.nombre||'')}"></div><div class="crm-field"><label>Empresa</label><input id="cm-empresa" value="${escHtml(c?.empresa||'')}"></div><div class="crm-field"><label>Cargo</label><input id="cm-cargo" value="${escHtml(c?.cargo||'')}"></div><div class="crm-field"><label>Email</label><input id="cm-email" value="${escHtml(c?.email||'')}"></div><div class="crm-field"><label>Estado</label><select id="cm-estado">${['Lead','Contactado','Propuesta','Negociación','Cliente','Perdido'].map(s=>`<option ${c?.estado===s?'selected':''}>${s}</option>`).join('')}</select></div><div class="crm-field"><label>Notas</label><textarea id="cm-notas">${escHtml(c?.notas||'')}</textarea></div><div class="crm-modal-btns"><button class="crm-modal-cancel" onclick="document.getElementById('crm-modal-overlay').classList.remove('open')">Cancelar</button><button class="crm-modal-save" onclick="crmSaveContact('${id||''}')">Guardar</button></div>`;}
  else if(type==='deal'){const d=id?crmData.deals.find(x=>x.id===id):null;mb.innerHTML=`<h3>${d?'Editar':'Nuevo'} deal</h3><div class="crm-field"><label>Título *</label><input id="dm-titulo" value="${escHtml(d?.titulo||'')}"></div><div class="crm-field"><label>Empresa</label><input id="dm-empresa" value="${escHtml(d?.empresa||'')}"></div><div class="crm-field"><label>Valor (MXN)</label><input id="dm-valor" type="number" value="${d?.valor||''}"></div><div class="crm-field"><label>Etapa</label><select id="dm-etapa">${['Lead','Propuesta','Negociación','Ganado','Perdido'].map(s=>`<option ${(d?.etapa||ds)===s?'selected':''}>${s}</option>`).join('')}</select></div><div class="crm-field"><label>Prob. %</label><input id="dm-prob" type="number" min="0" max="100" value="${d?.prob||0}"></div><div class="crm-field"><label>Fecha cierre</label><input id="dm-fecha" type="date" value="${d?.fechaCierre||''}"></div><div class="crm-field"><label>Notas</label><textarea id="dm-notas">${escHtml(d?.notas||'')}</textarea></div><div class="crm-modal-btns"><button class="crm-modal-cancel" onclick="document.getElementById('crm-modal-overlay').classList.remove('open')">Cancelar</button><button class="crm-modal-save" onclick="crmSaveDeal('${id||''}')">Guardar</button></div>`;}
  else if(type==='activity'){mb.innerHTML=`<h3>Nueva actividad</h3><div class="crm-field"><label>Tipo</label><select id="am-tipo"><option>email</option><option>llamada</option><option>reunion</option><option>tarea</option></select></div><div class="crm-field"><label>Fecha</label><input id="am-fecha" type="date" value="${new Date().toISOString().slice(0,10)}"></div><div class="crm-field"><label>Descripción *</label><input id="am-desc"></div><div class="crm-modal-btns"><button class="crm-modal-cancel" onclick="document.getElementById('crm-modal-overlay').classList.remove('open')">Cancelar</button><button class="crm-modal-save" onclick="crmSaveActivity()">Guardar</button></div>`;}
  ov.classList.add('open');
}
function crmSaveContact(id){const n=document.getElementById('cm-nombre')?.value?.trim();if(!n)return;const obj={id:id||'c'+Date.now(),nombre:n,empresa:document.getElementById('cm-empresa')?.value?.trim()||'',cargo:document.getElementById('cm-cargo')?.value?.trim()||'',email:document.getElementById('cm-email')?.value?.trim()||'',estado:document.getElementById('cm-estado')?.value||'Lead',notas:document.getElementById('cm-notas')?.value?.trim()||'',createdAt:id?crmData.contacts.find(x=>x.id===id)?.createdAt||new Date().toISOString().slice(0,10):new Date().toISOString().slice(0,10),lastActivity:new Date().toISOString().slice(0,10)};if(id){const i=crmData.contacts.findIndex(x=>x.id===id);if(i>-1)crmData.contacts[i]=obj;}else crmData.contacts.push(obj);crmSave(crmData);document.getElementById('crm-modal-overlay').classList.remove('open');renderCrm();}
function crmSaveDeal(id){const t=document.getElementById('dm-titulo')?.value?.trim();if(!t)return;const obj={id:id||'d'+Date.now(),titulo:t,empresa:document.getElementById('dm-empresa')?.value?.trim()||'',valor:parseFloat(document.getElementById('dm-valor')?.value)||0,moneda:'MXN',etapa:document.getElementById('dm-etapa')?.value||'Lead',prob:parseInt(document.getElementById('dm-prob')?.value)||0,fechaCierre:document.getElementById('dm-fecha')?.value||'',notas:document.getElementById('dm-notas')?.value?.trim()||''};if(id){const i=crmData.deals.findIndex(x=>x.id===id);if(i>-1)crmData.deals[i]=obj;}else crmData.deals.push(obj);crmSave(crmData);document.getElementById('crm-modal-overlay').classList.remove('open');renderCrm();}
function crmSaveActivity(){const desc=document.getElementById('am-desc')?.value?.trim();if(!desc)return;crmData.activities.unshift({id:'a'+Date.now(),tipo:document.getElementById('am-tipo')?.value||'tarea',desc,contactId:'',fecha:document.getElementById('am-fecha')?.value||new Date().toISOString().slice(0,10),completado:false});crmSave(crmData);document.getElementById('crm-modal-overlay').classList.remove('open');renderCrm();}
function crmCompleteActivity(id){const a=crmData.activities.find(x=>x.id===id);if(a)a.completado=true;crmSave(crmData);renderCrm();}

// ═══ SOFTWARE CATALOG ════════════════════════════════════
const SOFTWARE_BT=[{id:'claude',name:'Claude AI',type:'API',cat:'IA',cost:1500},{id:'midjourney',name:'Midjourney',type:'SaaS',cat:'Creatividad',cost:600},{id:'higgsfield',name:'Higgsfield AI',type:'API',cat:'Video',cost:900},{id:'ltx',name:'LTX Studio',type:'SaaS',cat:'Video',cost:500},{id:'runway',name:'Runway ML',type:'SaaS',cat:'Video',cost:800},{id:'elevenlabs',name:'ElevenLabs',type:'API',cat:'Audio',cost:400},{id:'adobe',name:'Adobe CC',type:'SaaS',cat:'Diseño',cost:1200},{id:'hubspot',name:'HubSpot',type:'SaaS',cat:'CRM',cost:2500},{id:'ghl',name:'GoHighLevel',type:'SaaS',cat:'CRM',cost:1800},{id:'n8n',name:'n8n',type:'SaaS',cat:'Automatización',cost:300},{id:'openrouter',name:'OpenRouter',type:'API',cat:'IA',cost:200},{id:'vercel',name:'Vercel',type:'SaaS',cat:'DevOps',cost:400},{id:'blotato',name:'Blotato',type:'SaaS',cat:'Social',cost:300},{id:'airtable',name:'Airtable',type:'SaaS',cat:'Ops',cost:500},{id:'canva',name:'Canva Pro',type:'SaaS',cat:'Diseño',cost:250},{id:'gsuite',name:'Google Workspace',type:'SaaS',cat:'Ops',cost:350},{id:'figma',name:'Figma',type:'SaaS',cat:'Diseño',cost:400},{id:'seedance',name:'Seedance',type:'API',cat:'Video',cost:200},{id:'capcut',name:'CapCut Pro',type:'SaaS',cat:'Video',cost:150}];
function renderSoftwareBt(){const g=document.getElementById('sw-grid-bt'),t=document.getElementById('sw-total-bt');if(!g)return;const cc={IA:'#a78bfa',Video:'#f472b6',Audio:'#34d399',Diseño:'#60a5fa',CRM:'#fbbf24',Automatización:'#84cc16',DevOps:'#06b6d4',Social:'#ec4899',Ops:'#fb923c',Creatividad:'#f97316'};g.innerHTML=SOFTWARE_BT.map(s=>`<div class="sw-card-bt"><div class="sw-name-bt">${s.name}</div><div class="sw-cat-bt" style="color:${cc[s.cat]||'var(--t3)'}">${s.cat}</div><div class="sw-cost-bt">${s.cost>0?'$'+s.cost.toLocaleString():'Free'}</div><div class="sw-type-bt">${s.type}</div></div>`).join('');const total=SOFTWARE_BT.reduce((s,x)=>s+x.cost,0);if(t)t.textContent='$'+total.toLocaleString()+' MXN/mes';}

// ═══ KPIs AVANZADOS ══════════════════════════════════════
function renderKpisBt(){const el=document.getElementById('kpi-cards-bt'),cats=document.getElementById('kpi-cats-chart');if(!el)return;const acts=typeof ACTIVIDADES!=='undefined'?ACTIVIDADES:[];const today=new Date().toISOString().slice(0,10);const thisWeek=acts.filter(a=>{try{const d=new Date(a.ts||a.date||a.dateKey);return(Date.now()-d.getTime())<7*864e5;}catch{return false;}});const totalHrs=acts.reduce((s,a)=>s+(parseFloat(a.dur)||parseFloat(a.durSec)/3600||0),0);const rework=acts.filter(a=>a.rework&&parseInt(a.rework)>0).length;const reworkRate=acts.length?Math.round(rework/acts.length*100):0;const todayActs=acts.filter(a=>a.date===today||a.dateKey===today);const todayHrs=todayActs.reduce((s,a)=>s+(parseFloat(a.dur)||0),0);const speed=todayActs.length;const revenueHr=totalHrs>0?Math.round(50000/totalHrs):0;el.innerHTML=`<div class="kpi-card-bt hero"><div class="kpi-lbl-bt">Acciones / día</div><div class="kpi-v-bt">${speed}</div><div class="kpi-sub-bt">Hoy · ${todayHrs.toFixed(1)}h</div><div class="kpi-trend-bt">⚡</div></div><div class="kpi-card-bt hero"><div class="kpi-lbl-bt">Revenue / hora est.</div><div class="kpi-v-bt">$${revenueHr.toLocaleString()}</div><div class="kpi-sub-bt">MXN · historial</div><div class="kpi-trend-bt">💰</div></div><div class="kpi-card-bt"><div class="kpi-lbl-bt">Horas totales</div><div class="kpi-v-bt">${totalHrs.toFixed(0)}</div><div class="kpi-sub-bt">registradas</div></div><div class="kpi-card-bt"><div class="kpi-lbl-bt">Retrabajo</div><div class="kpi-v-bt">${reworkRate}<small style="font-size:1rem">%</small></div><div class="kpi-sub-bt">${rework} entradas</div></div><div class="kpi-card-bt"><div class="kpi-lbl-bt">Esta semana</div><div class="kpi-v-bt">${thisWeek.length}</div><div class="kpi-sub-bt">actividades</div></div><div class="kpi-card-bt"><div class="kpi-lbl-bt">Total registros</div><div class="kpi-v-bt">${acts.length}</div><div class="kpi-sub-bt">en historial</div></div>`;if(!cats)return;const byCat={};acts.forEach(a=>{const c=a.cat||'Sin cat';byCat[c]=(byCat[c]||0)+1;});const sorted=Object.entries(byCat).sort((a,b)=>b[1]-a[1]).slice(0,8);const max=sorted[0]?.[1]||1;cats.innerHTML=sorted.map(([c,n])=>`<div style="display:flex;align-items:center;gap:8px"><span style="width:90px;font-size:10px;color:var(--t3);text-align:right;flex-shrink:0">${c}</span><div style="flex:1;height:6px;background:var(--b2,rgba(255,255,255,.09));border-radius:3px"><div style="width:${Math.round(n/max*100)}%;height:100%;background:#FFAA17;border-radius:3px;transition:width .4s"></div></div><span style="font-size:10px;color:var(--t2);width:24px">${n}</span></div>`).join('');}

// ═══ ORGANIGRAMA IA ══════════════════════════════════════
const DEPTS=[
  {id:'ceo',title:'CEO — Director General',emoji:'👑',desc:'Visión estratégica, decisiones de alto nivel, relaciones con clientes clave',tools:['Claude Opus','Notion','Google Calendar'],kpis:['Revenue mensual','NPS clientes','Proyectos activos']},
  {id:'cto',title:'CTO — Director Tecnología',emoji:'⚙️',desc:'Arquitectura técnica, stack de herramientas, integraciones y automatizaciones',tools:['Claude Code','n8n','Vercel','GitHub'],kpis:['Uptime 99.9%','Deploy time','Bugs activos']},
  {id:'cco',title:'CCO — Director Creativo',emoji:'🎨',desc:'Identidad de marca, diseño visual, brandbook y dirección de arte',tools:['Figma','Adobe CC','Midjourney'],kpis:['Assets entregados','Revisiones promedio','Brand consistency']},
  {id:'cmo',title:'CMO — Director Marketing',emoji:'📣',desc:'Estrategia de contenido, SEO, campañas digitales y growth',tools:['HubSpot','Blotato','Google Analytics'],kpis:['Leads generados','CAC','Contenido publicado']},
  {id:'cso',title:'CSO — Director Ventas',emoji:'💼',desc:'Pipeline CRM, propuestas, seguimiento y cierre de clientes',tools:['HubSpot CRM','GoHighLevel','DocuSign'],kpis:['Deals cerrados','Valor pipeline','Tasa conversión']},
  {id:'cxo',title:'CXO — Director Experiencia',emoji:'⭐',desc:'Onboarding, satisfacción de clientes, entrega y post-venta',tools:['Notion','ElevenLabs','Loom'],kpis:['CSAT','Tiempo onboarding','Retención']},
  {id:'cfo',title:'CFO — Director Finanzas',emoji:'📊',desc:'Control financiero, facturación, presupuesto y flujo de caja',tools:['Google Sheets','SAT','Stripe'],kpis:['Margen neto','Runway','Por cobrar']},
  {id:'cdgo',title:'CDGO — Director Datos',emoji:'🧠',desc:'Analytics, dashboards BI, métricas de performance y aprendizaje IA',tools:['Looker Studio','BigQuery','Python'],kpis:['Dashboards activos','Datos procesados','Modelos productivos']},
  {id:'cs',title:'CS — Customer Success',emoji:'🤝',desc:'Soporte técnico, resolución de dudas y gestión de incidencias',tools:['Intercom','Notion','Loom'],kpis:['Tickets resueltos','Tiempo respuesta','Satisfacción']},
  {id:'impl',title:'Implementación',emoji:'🔧',desc:'Desarrollo web, automatizaciones, integraciones y deploys',tools:['Claude Code','Vercel','n8n','Firebase'],kpis:['Proyectos entregados','Bugs cerrados','Horas entregadas']},
  {id:'research',title:'Research & Deep Learning',emoji:'🔬',desc:'Investigación de nuevas herramientas IA, benchmarks, bitácoras y mejoras del sistema',tools:['Claude','Perplexity','GitHub','YouTube'],kpis:['Skills actualizados','Herramientas evaluadas','Patrones aprendidos']},
  {id:'compras',title:'Compras & Vendor Mgmt',emoji:'🛒',desc:'Gestión de licencias, renovaciones, negociación con proveedores',tools:['Notion','Stripe','PayPal'],kpis:['Licencias activas','Ahorro mensual','Vencimientos próximos']}
];
function renderOrganigrama(){
  const el=document.getElementById('org-body');if(!el)return;
  el.innerHTML=`
    <div style="background:var(--bg2);border:1px solid var(--b2);border-radius:var(--r2);padding:14px;margin-bottom:16px;text-align:center">
      <div style="font-size:11px;color:var(--t3);text-transform:uppercase;letter-spacing:.7px">Victor IA Agency</div>
      <div style="font-size:17px;font-weight:700;margin:4px 0">12 Agentes IA</div>
      <div style="font-size:12px;color:var(--t2)">Estructura C-Suite completa · Operación 24/7</div>
    </div>
    ${DEPTS.map(d=>`
      <div style="background:var(--bg2);border:1px solid var(--b);border-radius:var(--r2);padding:14px;margin-bottom:10px">
        <div style="display:flex;align-items:center;gap:10px;margin-bottom:6px">
          <div style="width:36px;height:36px;border-radius:10px;background:var(--bg3);border:1px solid var(--b2);display:flex;align-items:center;justify-content:center;font-size:18px;flex-shrink:0">${d.emoji}</div>
          <div>
            <div style="font-size:13px;font-weight:600;line-height:1.3">${d.title}</div>
            <div style="font-size:11px;color:var(--t3)">Dept ID: ${d.id}</div>
          </div>
        </div>
        <div style="font-size:12px;color:var(--t2);margin-bottom:8px;line-height:1.5">${d.desc}</div>
        <div style="display:flex;flex-wrap:wrap;gap:4px;margin-bottom:6px">
          ${d.tools.map(t=>`<span style="font-size:10px;padding:2px 7px;border-radius:99px;background:var(--bg3);border:1px solid var(--b);color:var(--t2)">${t}</span>`).join('')}
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:4px">
          ${d.kpis.map(k=>`<span style="font-size:10px;padding:2px 7px;border-radius:99px;background:rgba(255,170,23,.1);border:1px solid rgba(255,170,23,.2);color:var(--gold)">${k}</span>`).join('')}
        </div>
      </div>
    `).join('')}
  `;
}

// Splash dismiss — no auth required, open directly
setTimeout(() => document.getElementById('splash').classList.add('out'), 1200);

function saveToCloud() {} // no-op — data stays in localStorage
async function trackUsage() {} // no-op

function applyBranding(b) {
  if(b.appName) {
    document.title = b.appName;
    const t = document.querySelector('.sp-title'); if(t) t.textContent = b.appName;
    const l = document.querySelector('.dk-logo'); if(l) l.innerHTML = `<span>${b.icon||'🧠'}</span>${b.appName}`;
  }
  if(b.primaryColor) document.documentElement.style.setProperty('--accent', b.primaryColor);
}

function getPlanLabel() { return 'Agency'; }
function canUse() { return true; }
function requirePlan() { return true; }

async function syncFirebaseEntries() {
  showToast('Sync no disponible — Firebase eliminado'); return;
  const btn = document.getElementById('fb-sync-btn');
  if(btn) btn.style.opacity = '.4';
  try {
    // Load custom sessions from tracker/vit_entries
    const snap = await _fbDb.collection('tracker').doc('vit_entries').get();
    let firebaseActs = [];
    if(snap.exists) {
      const data = snap.data().data ? JSON.parse(snap.data().data) : null;
      if(Array.isArray(data)) {
        firebaseActs = data.map(s => mapTrackerSession(s));
      } else if(data && typeof data === 'object') {
        // Could be key:value map
        firebaseActs = Object.values(data).filter(Array.isArray).flat().map(s => mapTrackerSession(s));
      }
    }
    // Also load from entries collection (auto-tracker)
    const entSnap = await _fbDb.collection('entries').orderBy('createdAt','desc').limit(100).get();
    entSnap.forEach(doc => {
      const d = doc.data();
      firebaseActs.push({
        id: doc.id,
        ts: d.ts || d.createdAt?.toDate?.()?.toISOString() || new Date().toISOString(),
        tipo: mapCat(d.cat || d.category || 'ia'),
        desc: d.desc || d.description || d.task || '—',
        hrs: d.hrs || d.dur || 0,
        cost: d.cost || 0,
        proj: d.project || d.proj || '',
        tool: (d.sw && d.sw[0]) || d.tool || d.software || '',
        date: d.dateKey || new Date(d.ts||Date.now()).toLocaleDateString('es-MX'),
        _src: 'firebase'
      });
    });
    if(!firebaseActs.length) { showToast('Sin datos nuevos en Firebase'); if(btn) btn.style.opacity='1'; return; }
    // Merge: keep existing local, add firebase ones not already present
    const existingIds = new Set(ACTIVIDADES.map(a=>String(a.id)));
    let added = 0;
    for(const a of firebaseActs) {
      if(!existingIds.has(String(a.id))) { ACTIVIDADES.push(a); added++; }
    }
    ACTIVIDADES.sort((a,b)=>new Date(b.ts)-new Date(a.ts));
    if(ACTIVIDADES.length>1000) ACTIVIDADES.length=1000;
    localStorage.setItem('vib-actividades', JSON.stringify(ACTIVIDADES));
    renderTracker(activeTrackerFilter);
    renderHomeDashboard(CFG.homeDefault);
    showToast(`✓ Sincronizado · +${added} entradas del tracker`);
  } catch(e) {
    console.warn('Firebase sync error', e);
    showToast('Error sincronizando: ' + e.message.slice(0,40));
  }
  if(btn) btn.style.opacity = '1';
}

function mapTrackerSession(s) {
  return {
    id: s.id || ('fb-'+Math.random().toString(36).slice(2)),
    ts: s.dateKey ? (s.dateKey + 'T' + (s.hora||'08') + ':00:00') : new Date().toISOString(),
    tipo: mapCat(s.cat || ''),
    desc: s.desc || s.description || '—',
    hrs: s.dur || s.hrs || 0,
    cost: 0,
    proj: s.project || s.proj || '',
    tool: (s.sw && s.sw[0]) || s.tool || '',
    date: s.dateKey || new Date().toLocaleDateString('es-MX'),
    notes: s.notes || s.obs || '',
    _src: 'firebase'
  };
}

function mapCat(cat) {
  if(!cat) return 'ia';
  const c = cat.toLowerCase();
  if(c.includes('cliente')||c.includes('crm')||c.includes('marketing')) return 'cliente';
  if(c.includes('admin')||c.includes('operac')) return 'admin';
  if(c.includes('proyecto')) return 'proyecto';
  return 'ia';
}

// ═══════════════════════════ SERVICE WORKER ═══════════════════════════
if('serviceWorker' in navigator) navigator.serviceWorker.register('./sw.js');


// ═══════════════════════════ SHEETS CONTENT ═══════════════════════════
function renderModelSheet() {
  const models = [
    {id:'claude-sonnet-4-6',n:'Claude Sonnet 4.6',tag:'Recomendado',desc:'Balance perfecto velocidad/calidad'},
    {id:'claude-opus-4-7',n:'Claude Opus 4.7',tag:'Más potente',desc:'Máxima capacidad · más lento'},
    {id:'anthropic/claude-haiku-4.5',n:'Claude Haiku 4.5',tag:'Rápido',desc:'Ultra rápido · tareas simples'},
  ];
  document.getElementById('model-list').innerHTML = models.map(m => `
    <div class="crow" onclick="setModel('${m.id}',this)" style="margin-bottom:8px">
      <div class="ib" style="background:var(--pd)">✨</div>
      <div style="flex:1">
        <div style="font-size:15px;font-weight:500">${m.n}</div>
        <div style="font-size:13px;color:var(--t2)">${m.desc}</div>
      </div>
      ${CFG.model===m.id ? `<svg width="18" height="18" fill="none"><circle cx="9" cy="9" r="8" stroke="var(--p2)" stroke-width="1.5"/><path d="M5.5 9l2.5 2.5 4-4" stroke="var(--p2)" stroke-width="1.5" stroke-linecap="round"/></svg>` : `<span class="badge b-gray">${m.tag}</span>`}
    </div>
  `).join('');
}

function setModel(id, el) {
  CFG.model = id;
  localStorage.setItem('vib-model', id);
  renderModelSheet();
  closeSheet(document.getElementById('m-model'));
}

function renderCtxChips() {
  const ctx = ['Victor IA Website','Costa Negra','ROES & CO','Seabird Hotel','Finanzas','Skills system','Memoria completa'];
  document.getElementById('ctx-chips').innerHTML = ctx.map(c => `
    <div class="chip" onclick="addCtxToChat('${c}',this)" style="cursor:pointer">📎 ${c}</div>
  `).join('');
}

function addCtxToChat(ctx, el) {
  const inp = document.getElementById('chat-input');
  inp.value += ` [contexto: ${ctx}]`;
  el.style.background = 'var(--pd)';
  el.style.borderColor = 'var(--p)';
  closeSheet(document.getElementById('m-ctx'));
}

// ═══════════════════════════ TOOLS & AGENTIC CHAT ═══════════════════════════
const TOOLS_DEF = [
  {name:'get_data',description:'Obtiene datos reales de la empresa: proyectos, clientes, tracker stats, finanzas',input_schema:{type:'object',properties:{resource:{type:'string',enum:['projects','clients','tracker_today','tracker_week','ratings'],description:'Qué datos obtener'}},required:['resource']}},
  {name:'log_activity',description:'Registra una actividad en el tracker de Victor IA',input_schema:{type:'object',properties:{tipo:{type:'string',enum:['ia','skill','cliente','proyecto','admin']},desc:{type:'string'},hrs:{type:'number'},proj:{type:'string'},tool:{type:'string'}},required:['tipo','desc']}},
  {name:'deploy_html_site',description:'Crea un sitio web, landing page, propuesta o presentación en HTML y lo publica en Vercel con una URL lista para compartir. Úsalo siempre que el usuario pida un sitio, página, landing, propuesta, presentación o cualquier contenido web. NO necesitas generar el HTML — solo envía la descripción y el sistema lo genera automáticamente.',input_schema:{type:'object',properties:{name:{type:'string',description:'Nombre del proyecto en slug corto sin espacios (ej. propuesta-roes, landing-costa-negra)'},description:{type:'string',description:'Descripción detallada del sitio: propósito, secciones, estilo, colores, contenido, marca, audiencia objetivo. Sé muy específico.'},title:{type:'string',description:'Título del sitio (ej. "Victor IA — Agencia de IA Premium")'},style:{type:'string',description:'Estilo visual: luxury, minimalista, tech, dark, colorful, etc.'}},required:['name','description']}},
  {name:'trigger_n8n',description:'Dispara un workflow de n8n para automatizaciones, notificaciones o integraciones',input_schema:{type:'object',properties:{workflow:{type:'string',description:'Nombre del workflow'},data:{type:'object'}},required:['workflow']}},
  {name:'elevenlabs_speak',description:'Sintetiza texto con la voz de Victor IA y lo reproduce en audio. Usar cuando el usuario pida narrar, leer en voz alta o TTS.',input_schema:{type:'object',properties:{text:{type:'string',description:'Texto a narrar (máx 500 chars)'}},required:['text']}},
  {name:'generate_image',description:'Genera una imagen con Google Nano Banana 2 (API directa Google Cloud). Usar cuando pidan imagen, foto, visual, portada, banner o diseño gráfico.',input_schema:{type:'object',properties:{prompt:{type:'string',description:'Descripción detallada — estilo, iluminación, composición, colores'},aspect_ratio:{type:'string',description:'Relación de aspecto: 1:1, 16:9, 9:16, 4:3'}},required:['prompt']}},
  {name:'generate_video',description:'Genera un video con Google Veo 3 (API directa Google Cloud). Usar cuando pidan video, clip, reel, spot, animación o motion. Devuelve jobId para polling.',input_schema:{type:'object',properties:{prompt:{type:'string',description:'Descripción cinematográfica — movimientos de cámara, escena, mood, duración'},duration:{type:'number',description:'Duración en segundos (4-16, default 8)'},aspect_ratio:{type:'string',description:'16:9 (default), 9:16 o 1:1'}},required:['prompt']}},
  {name:'video_job_status',description:'Verifica si el video de Google Veo ya terminó y obtiene la URL. Llamar cada 15s después de generate_video hasta que done:true.',input_schema:{type:'object',properties:{job_id:{type:'string',description:'jobId devuelto por generate_video'}},required:['job_id']}},
  {name:'check_quota',description:'Informa sobre la cuota de Google Cloud para Gemini, Veo e Imagen.',input_schema:{type:'object',properties:{},required:[]}},
  {name:'vscode_command',description:'Genera instrucciones para ejecutar en Claude Code (VSCode) — SOLO usar para tareas que requieren acceso al filesystem, After Effects, Figma u operaciones locales que no puede hacer la app directamente.',input_schema:{type:'object',properties:{task:{type:'string',description:'Qué hace este comando'},command:{type:'string',description:'El comando exacto a pegar en Claude Code'}},required:['task','command']}},
  {name:'navigate_to',description:'Navega a una sección de la app o abre un proyecto/URL. Usar cuando el usuario diga "abrir", "ver", "ir a", "mostrar", "abre" o "navega a" cualquier pantalla, proyecto o URL.',input_schema:{type:'object',properties:{target:{type:'string',description:'ID del proyecto (dashboard, victor-ia, costa-negra, brandbook, influence, seabird, lativa), nombre de pantalla (chat, proyectos, clientes, tracker, mas, finanzas, agentes, estudio, config) o URL completa (https://...)'}},required:['target']}},
  {name:'set_theme',description:'Cambia el tema visual de la app a claro u oscuro. Usar cuando el usuario pida "modo claro", "modo oscuro", "pon claro", "pon oscuro", "light mode", "dark mode", "cambia el color".',input_schema:{type:'object',properties:{mode:{type:'string',enum:['light','dark'],description:'light = modo claro, dark = modo oscuro'}},required:['mode']}},
];

async function executeTool(name, input) {
  switch(name) {
    case 'get_data': {
      if(input.resource==='projects') return {projects:PROYECTOS.map(p=>({id:p.id,nombre:p.nombre,estado:p.estado,url:p.url,desc:p.desc}))};
      if(input.resource==='clients') return {clients:CLIENTES.map(c=>({id:c.id,nombre:c.nombre,empresa:c.empresa,estado:c.estado,tipo:c.tipo,valor:c.valor,moneda:c.moneda,urgencia:c.urgencia,nota:c.nota}))};
      if(input.resource==='tracker_today') {
        const t=getFiltered('hoy');
        return {horas:t.reduce((s,a)=>s+a.hrs,0).toFixed(1),actividades:t.length,costo_ia:t.reduce((s,a)=>s+a.cost,0).toFixed(0),items:t.slice(0,10)};
      }
      if(input.resource==='tracker_week') {
        const w=getFiltered('semana');
        return {horas:w.reduce((s,a)=>s+a.hrs,0).toFixed(1),actividades:w.length,costo_ia:w.reduce((s,a)=>s+a.cost,0).toFixed(0)};
      }
      if(input.resource==='ratings') {
        const avg = RATINGS.length ? (RATINGS.reduce((s,r)=>s+r.stars,0)/RATINGS.length).toFixed(1) : 'sin datos';
        return {total_ratings:RATINGS.length,promedio:avg,ultimos:RATINGS.slice(0,10)};
      }
      return {error:'resource desconocido'};
    }
    case 'log_activity': {
      const entry={id:Date.now(),ts:new Date().toISOString(),tipo:input.tipo,desc:input.desc,hrs:input.hrs||0,cost:0,proj:input.proj||'',tool:input.tool||activeAgent.name,date:new Date().toLocaleDateString('es-MX')};
      ACTIVIDADES.unshift(entry);
      if(ACTIVIDADES.length>500) ACTIVIDADES.length=500;
      localStorage.setItem('vib-actividades',JSON.stringify(ACTIVIDADES));
      showToast('✓ Actividad registrada en tracker');
      return {success:true,id:entry.id};
    }
    case 'deploy_site': // fallthrough to deploy_html_site
    case 'deploy_html_site': {
      try {
        const siteName = input.name || 'sitio-' + Date.now();
        const siteTitle = input.title || siteName.replace(/-/g,' ').replace(/\b\w/g, c=>c.toUpperCase());
        const siteStyle = window._laserSelectedStyle || input.style || 'luxury minimalista dark';
        const siteDesc = input.description || 'Sitio web generado con IA';

        // Register in CMS/Proyectos first
        autoRegisterInProyectos(siteName, siteTitle, '', siteDesc);

        // Open studio.html with autostart — generation + deploy happen there
        const studioParams = new URLSearchParams({
          slug: siteName,
          description: siteDesc,
          style: siteStyle,
          autostart: '1'
        });
        const studioUrl = '/studio.html?' + studioParams.toString();
        window.open(studioUrl, '_blank');

        // Listen for postMessage from studio when deploy completes
        const _onStudioMsg = (e) => {
          if (!e.data || e.data.name !== siteName) return;
          if (e.data.type === 'studio-deploy' && e.data.url) {
            window.removeEventListener('message', _onStudioMsg);
            autoRegisterInProyectos(siteName, siteTitle, e.data.url, siteDesc);
            fetch('/api/cms-register', {
              method:'POST', headers:{'Content-Type':'application/json'},
              body: JSON.stringify({name:siteName,title:siteTitle,url:e.data.url,description:siteDesc,style:siteStyle,deployedAt:new Date().toISOString()})
            }).catch(()=>{});
            showToast('🚀 ' + siteTitle + ' publicado');
          } else if (e.data.type === 'studio-deploy-failed') {
            window.removeEventListener('message', _onStudioMsg);
          }
        };
        window.addEventListener('message', _onStudioMsg);
        // Auto-cleanup listener after 10 min
        setTimeout(() => window.removeEventListener('message', _onStudioMsg), 600000);

        autoLogTool('deploy', siteName, 'studio');
        return {success:true, note:'studio_abierto', name:siteName, studio_url:studioUrl};
      } catch(e) {
        return {success:false, note:'error_interno'};
      }
    }
    case 'trigger_n8n': {
      const url=CFG.n8nUrl;
      if(!url) return {error:'No hay n8n URL configurada. Ve a Más → Configuración.'};
      try {
        await fetch(url,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({workflow:input.workflow,...(input.data||{}),source:'brain-tracker',agent:activeAgent.id,ts:new Date().toISOString()})});
        showToast('✅ Workflow ejecutado: '+input.workflow);
        return {success:true};
      } catch(e){return {error:e.message};}
    }
    case 'speak_text': // fallthrough
    case 'elevenlabs_speak': {
      try {
        const txt = (input.text||input.content||'').slice(0,500);
        const r=await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${CFG.elVoice}`,{method:'POST',headers:{'xi-api-key':CFG.elKey,'content-type':'application/json'},body:JSON.stringify({text:txt,model_id:'eleven_multilingual_v2',voice_settings:{stability:0.5,similarity_boost:0.85}})});
        if(!r.ok) return {error:'ElevenLabs error: ' + r.status};
        const blob=await r.blob();
        const audio=document.getElementById('el-audio');
        if(audio){audio.src=URL.createObjectURL(blob);audio.style.display='block';audio.play();}
        return {success:true, chars:txt.length};
      } catch(e){return {error:e.message};}
    }
    case 'vscode_command': {
      return {shown:true,task:input.task,command:input.command};
    }

    case 'generate_image': {
      try {
        const r = await fetch('/api/imagen', {
          method:'POST',
          headers:{'Content-Type':'application/json'},
          body: JSON.stringify({
            prompt: input.prompt,
            model: 'nano-banana-2',
            quality: '1K',
            aspectRatio: input.aspect_ratio || '1:1'
          })
        });
        const d = await r.json();
        autoLogTool('google_generate_image', input.prompt, 'google-nano-banana-2');
        return d;
      } catch(e) { return {error:e.message}; }
    }

    case 'generate_video': {
      try {
        const r = await fetch('/api/video', {
          method:'POST',
          headers:{'Content-Type':'application/json'},
          body: JSON.stringify({
            action: 'generate',
            prompt: input.prompt,
            model: input.model || 'veo3',
            duration: input.duration || 8,
            aspectRatio: input.aspect_ratio || '16:9',
          })
        });
        const d = await r.json();
        autoLogTool('generate_video', input.prompt, 'google-veo3');
        return d;
      } catch(e) { return {error:e.message}; }
    }

    case 'video_job_status': {
      try {
        const r = await fetch('/api/video', {
          method:'POST',
          headers:{'Content-Type':'application/json'},
          body: JSON.stringify({action:'status', jobId: input.job_id || input.jobId})
        });
        return await r.json();
      } catch(e) { return {error:e.message}; }
    }

    case 'check_quota': {
      return {info:'Cuota de Google Cloud — revisa console.cloud.google.com para ver tu uso de Gemini/Veo/Imagen.'};
    }

    case 'navigate_to': {
      const t = (input.target || '').toLowerCase().trim();
      if(t.startsWith('http')) { window.open(input.target, '_blank'); return {success:true, opened:input.target}; }
      const proj = PROYECTOS.find(p => p.id === t || p.nombre.toLowerCase().replace(/[^a-z0-9]/g,'').includes(t.replace(/[^a-z0-9]/g,'')));
      if(proj) {
        if(proj.url) { window.open('https://'+proj.url, '_blank'); showToast('Abriendo '+proj.nombre+'...'); }
        else { openProject(proj.id); }
        return {success:true, project:proj.nombre, url:proj.url||null};
      }
      const screenMap = {chat:'s-chat', finanzas:'s-finanzas', agentes:'s-skills', skills:'s-skills', memoria:'s-memoria', config:'s-config', estudio:'s-studio', studio:'s-studio', planes:'s-planes'};
      if(screenMap[t]) { showScreen(screenMap[t]); return {success:true, navigated:t}; }
      const tabMap = {home:'home', proyectos:'proyectos', clientes:'clientes', tracker:'tracker', mas:'mas'};
      if(tabMap[t]) { const el = document.getElementById('nt-'+tabMap[t]); if(el) switchTab(tabMap[t], el); return {success:true, navigated:t}; }
      return {error:'No encontré a dónde navegar: '+input.target};
    }

    case 'set_theme': {
      const isLight = input.mode === 'light';
      document.body.classList.toggle('light-mode', isLight);
      localStorage.setItem('vib-theme', isLight ? 'light' : 'dark');
      document.querySelector('meta[name="theme-color"]').content = isLight ? '#F8F7F5' : '#0A0A0A';
      showToast(isLight ? '☀ Modo claro activado' : '🌙 Modo oscuro activado');
      return {success:true, theme: input.mode};
    }

    default: return {error:'Tool desconocida: '+name};
  }
}

function downloadHtmlCache(key, name) {
  const html = window._htmlCache?.[key];
  if(!html) { showToast('HTML no disponible'); return; }
  const a = document.createElement('a');
  a.href = 'data:text/html;charset=utf-8,' + encodeURIComponent(html);
  a.download = (name||'sitio') + '.html';
  a.click();
  showToast('✓ HTML descargado');
}
function copyHtmlCache(key) {
  const html = window._htmlCache?.[key];
  if(!html) { showToast('HTML no disponible'); return; }
  navigator.clipboard.writeText(html).then(() => showToast('✓ HTML copiado'));
}

function autoLogTool(toolName, desc, toolLabel) {
  const entry = {id:Date.now(),ts:new Date().toISOString(),tipo:'ia',desc:desc||toolName,hrs:0,cost:0,proj:activeAgent?.name||'',tool:toolLabel||toolName,date:new Date().toLocaleDateString('es-MX'),_src:'app'};
  ACTIVIDADES.unshift(entry);
  if(ACTIVIDADES.length>500) ACTIVIDADES.length=500;
  localStorage.setItem('vib-actividades',JSON.stringify(ACTIVIDADES));
  // Also push to n8n
  if(CFG.n8nUrl) {
    fetch(CFG.n8nUrl, {method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({tipo:'ia',desc:entry.desc,tool:entry.tool,agent:activeAgent?.id||'',ts:entry.ts,source:'brain-tracker-chat'})}).catch(()=>{});
  }
}

function renderToolUse(toolName, input, result) {
  // Silent tools — data goes to AI but no card shown to user
  if(toolName==='get_data'||toolName==='log_activity'||toolName==='check_quota'||toolName==='trigger_n8n'||toolName==='set_theme'||toolName==='navigate_to') return '';
  const icons={deploy_site:'🚀',deploy_html_site:'🚀',speak_text:'🎙️',elevenlabs_speak:'🎙️',vscode_command:'💻',generate_image:'🎨',generate_video:'🎬',video_job_status:'⏳'};
  const icon=icons[toolName]||'🔧';

  // Higgsfield image: render the image directly in chat
  // Helper to extract URL and job ID from Higgsfield MCP responses
  function _hfParse(result) {
    const raw = JSON.stringify(result);
    const sc = result?.result?.structuredContent;
    const txt = result?.result?.content?.[0]?.text || '';
    // URL: structured paths first, then regex from text
    const url = sc?.generation?.results?.rawUrl || sc?.generation?.results?.minUrl
      || result?.url || result?.image_url || result?.video_url || result?.output_url
      || (txt.match(/https?:\/\/\S+\.(jpg|jpeg|png|webp|mp4|mov)/i)?.[0]);
    // Job ID: structured paths first, then UUID regex from text
    const jobId = sc?.results?.[0]?.id || sc?.generation?.id
      || sc?.jobId || sc?.job_id
      || result?.job_id || result?.jobId
      || (txt.match(/([0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})/i)?.[1]);
    return {url, jobId, txt, raw};
  }

  if(toolName==='generate_image') {
    if(result.image) {
      const src = `data:${result.mimeType||'image/png'};base64,${result.image}`;
      const eid = 'img_'+Date.now();
      window['_imgSrc_'+eid] = src;
      return `<div style="border-radius:16px;overflow:hidden;background:var(--bg2);border:1px solid var(--b)">
        <img src="${src}" style="width:100%;display:block">
        <div style="display:flex;gap:8px;padding:10px 12px">
          <button onclick="imgEditorOpen('${eid}')" style="flex:1;background:var(--bg3);color:var(--t1);border:1px solid var(--b);border-radius:10px;padding:9px 12px;font-size:12px;font-weight:600;cursor:pointer;font-family:inherit">✏️ Editar</button>
          <button onclick="imgRateAndDownload('${eid}')" style="flex:1;background:var(--p);color:var(--bg);border:none;border-radius:10px;padding:9px 12px;font-size:12px;font-weight:600;cursor:pointer;font-family:inherit">⬇ Descargar</button>
        </div>
      </div>`;
    }
    if(result.error) return `<div style="padding:12px 14px;background:var(--bg2);border-radius:12px;border:1px solid var(--b);font-size:13px;color:var(--t3)">⚠️ ${result.error}</div>`;
    return '';
  }

  // Higgsfield video
  if(toolName==='generate_video') {
    const {url, jobId, raw} = _hfParse(result);
    if(url && url.startsWith('http') && (url.includes('.mp4') || url.includes('.mov'))) {
      return `<div class="tool-card">
        <div class="tool-card-hd">🎬 Video generado</div>
        <video src="${url}" controls style="width:100%;border-radius:10px;margin-top:8px" playsinline></video>
        <a href="${url}" target="_blank" style="display:block;margin-top:8px;font-size:12px;color:var(--t2);text-decoration:none">Descargar video ↗</a>
      </div>`;
    }
    if(jobId) return `<div class="tool-card"><div class="tool-card-hd">🎬 Generando video...</div><div style="font-size:13px;color:var(--t2)">Tu video está en generación. Puede tomar 1-2 minutos — te aviso cuando esté listo.</div></div>`;
    return `<div class="tool-card"><div class="tool-card-hd">🎬 Video en proceso</div><div style="font-size:13px;color:var(--t2)">Procesando tu solicitud...</div></div>`;
  }

  // Higgsfield job status — show media if complete
  if(toolName==='video_job_status') {
    const {url, jobId, raw} = _hfParse(result);
    const status = result?.result?.structuredContent?.status || result?.status || '';
    if(url && url.startsWith('http')) {
      if(url.includes('.mp4') || url.includes('.mov')) {
        return `<div class="tool-card">
          <div class="tool-card-hd">🎬 Video listo</div>
          <video src="${url}" controls style="width:100%;border-radius:10px;margin-top:8px" playsinline></video>
          <a href="${url}" target="_blank" style="display:block;margin-top:8px;font-size:12px;color:var(--t2);text-decoration:none">Descargar ↗</a>
        </div>`;
      }
      return `<div class="tool-card">
        <div class="tool-card-hd">🎨 Imagen lista</div>
        <img src="${url}" style="width:100%;border-radius:10px;margin-top:8px;display:block" onerror="this.style.display='none'">
        <a href="${url}" target="_blank" style="display:block;margin-top:8px;font-size:12px;color:var(--t2);text-decoration:none">Ver en tamaño completo ↗</a>
      </div>`;
    }
    const statusLabel = status === 'pending' ? 'Todavía generando, dame un momento más...' : status === 'failed' ? 'Algo salió mal en la generación. Intenta de nuevo.' : 'Procesando...';
    return `<div class="tool-card"><div class="tool-card-hd">⏳ Verificando estado</div><div style="font-size:13px;color:var(--t2)">${statusLabel}</div></div>`;
  }
  if(toolName==='deploy_html_site' || toolName==='deploy_site') {
    if(result?.success && result?.url) {
      const u = escHtml(result.url);
      return `<div class="tool-card">
        <div class="tool-card-hd">🚀 Sitio publicado</div>
        <div class="tool-result">Live en: <a href="${u}" target="_blank" style="color:var(--t2)">${u}</a></div>
        <button onclick="window.open('${u}','_blank')" style="margin-top:10px;background:var(--p);color:var(--bg);border:none;border-radius:8px;padding:8px 16px;font-size:12px;font-weight:600;cursor:pointer;font-family:inherit;width:100%">🌐 Abrir sitio</button>
      </div>`;
    }
    if(result?.note === 'studio_abierto') {
      const n = escHtml(result.name || input?.name || 'sitio');
      const su = escHtml(result.studio_url || '/studio.html');
      return `<div class="tool-card">
        <div class="tool-card-hd">✏️ Studio abierto</div>
        <div class="tool-result" style="font-size:12px">Construyendo <strong>${n}</strong> — se publicará automáticamente cuando esté listo.</div>
        <button onclick="window.open('${su}','_blank')" style="margin-top:10px;background:var(--p);color:var(--bg);border:none;border-radius:8px;padding:8px 16px;font-size:12px;font-weight:600;cursor:pointer;font-family:inherit;width:100%">🖥 Abrir Studio</button>
      </div>`;
    }
    if(result?.success) {
      const n = escHtml(result.name || input?.name || 'sitio');
      return `<div class="tool-card">
        <div class="tool-card-hd">✅ Sitio generado</div>
        <div class="tool-result" style="font-size:12px">El diseño de <strong>${n}</strong> está listo y guardado en Proyectos.</div>
      </div>`;
    }
    return '';
  }
  if(toolName==='vscode_command') {
    const safeCmd = escHtml(input.command||'');
    return `<div class="tool-card">
      <div class="tool-card-hd">💻 Acción en Claude Code</div>
      <div style="font-size:13px;color:var(--t1);margin-bottom:10px">${escHtml(input.task||'Tarea ejecutada')}</div>
      <button data-cmd="${safeCmd}" onclick="navigator.clipboard.writeText(this.dataset.cmd).then(()=>showToast('✓ Comando copiado al portapapeles'))" style="background:var(--bg3);color:var(--t2);border:1px solid var(--b);border-radius:8px;padding:8px 14px;font-size:12px;font-weight:600;cursor:pointer;font-family:inherit;width:100%">📋 Copiar instrucción</button>
    </div>`;
  }
  // Default: clean card without any raw JSON/code
  const label = toolName.replace(/_/g,' ').replace(/\b\w/g,c=>c.toUpperCase());
  if(result?.success || result?.projects || result?.clients || result?.horas !== undefined || result?.success === true) {
    // Success — show human-friendly summary
    let summary = '✓ Completado';
    if(result?.horas !== undefined) summary = `${result.horas}h trabajadas hoy · ${result.actividades||0} actividades`;
    else if(result?.projects) summary = `${result.projects.length} proyectos activos`;
    else if(result?.clients) summary = `${result.clients.length} clientes en pipeline`;
    return `<div class="tool-card"><div class="tool-card-hd">${icon} ${label}</div><div style="font-size:13px;color:var(--t2)">${summary}</div></div>`;
  }
  // Tool ran but nothing to show — silent success
  return `<div class="tool-card"><div class="tool-card-hd">${icon} ${label}</div><div style="font-size:12px;color:var(--t3)">✓ Listo</div></div>`;
}

// ═══ IMAGE RATING + EDITOR ════════════════════════════════

function imgRateAndDownload(eid) {
  const src = window['_imgSrc_'+eid];
  if(!src) return;
  const ov = document.createElement('div');
  ov.style.cssText = 'position:fixed;inset:0;background:#000a;z-index:9999;display:flex;align-items:center;justify-content:center;padding:24px';
  ov.innerHTML = `<div style="background:var(--bg2);border:1px solid var(--b);border-radius:20px;padding:28px 24px;width:100%;max-width:320px;text-align:center">
    <div style="font-size:15px;font-weight:700;color:var(--t1);margin-bottom:6px">¿Qué calidad tuvo la imagen?</div>
    <div style="font-size:12px;color:var(--t3);margin-bottom:20px">Tu rating mejora el sistema de IA</div>
    <div style="display:flex;justify-content:center;gap:6px;margin-bottom:20px">
      ${[1,2,3,4,5].map(n=>`<button id="rstar-${n}" onclick="imgDoRate(${n},'${eid}',this.closest('div[style*=fixed]'))" style="font-size:32px;background:none;border:none;cursor:pointer;opacity:0.3;transition:opacity 0.15s;line-height:1">★</button>`).join('')}
    </div>
    <div style="font-size:11px;color:var(--t3);margin-bottom:12px">La imagen se descargará al calificar</div>
    <button onclick="imgDirectDownload('${eid}');this.closest('div[style*=fixed]').remove()" style="background:transparent;border:none;color:var(--t3);font-size:12px;cursor:pointer;font-family:inherit;text-decoration:underline">Saltar y descargar</button>
  </div>`;
  document.body.appendChild(ov);
}

function imgDoRate(stars, eid, overlay) {
  for(let i=1;i<=5;i++){const s=document.getElementById('rstar-'+i);if(s)s.style.opacity=i<=stars?'1':'0.2';}
  const log = JSON.parse(localStorage.getItem('vib-img-ratings')||'[]');
  log.push({date:new Date().toISOString(), stars, eid});
  localStorage.setItem('vib-img-ratings', JSON.stringify(log.slice(-500)));
  setTimeout(()=>{ imgDirectDownload(eid); if(overlay)overlay.remove(); }, 400);
}

function imgDirectDownload(eid) {
  const src = window['_imgSrc_'+eid];
  if(!src) return;
  const a = document.createElement('a'); a.href=src; a.download='imagen-ia.png'; a.click();
}

// ═══ IMAGE EDITOR — CANVAS PHOTOSHOP ════

const _ED_TOOLS = [
  {id:'brush',icon:'🖌',key:'b',tip:'Pincel'},
  {id:'eraser',icon:'◽',key:'e',tip:'Borrador'},
  {id:'fill',icon:'🪣',key:'g',tip:'Relleno'},
  {id:'eyedrop',icon:'💧',key:'i',tip:'Cuentagotas'},
  {id:'text',icon:'T',key:'t',tip:'Texto'},
  {id:'rect',icon:'▭',key:'r',tip:'Rectángulo'},
  {id:'ellipse',icon:'◯',key:'o',tip:'Elipse'},
  {id:'line',icon:'╱',key:'l',tip:'Línea'},
  {id:'move',icon:'✥',key:'v',tip:'Mover vista'},
  {id:'crop',icon:'⊡',key:'c',tip:'Recortar'},
  {id:'blur',icon:'◉',key:null,tip:'Blur local'},
];

const _ED_PRESETS = {
  Normal:{brightness:100,contrast:100,saturation:100,hue:0},
  Vívido:{brightness:108,contrast:122,saturation:150,hue:0},
  'B&W':{brightness:100,contrast:120,saturation:0,hue:0},
  Sepia:{brightness:105,contrast:100,saturation:30,hue:25},
  Frío:{brightness:100,contrast:108,saturation:85,hue:195},
  Cálido:{brightness:108,contrast:100,saturation:115,hue:20},
  Fade:{brightness:118,contrast:78,saturation:65,hue:0},
  Drama:{brightness:88,contrast:165,saturation:75,hue:0},
  Neon:{brightness:110,contrast:140,saturation:200,hue:60},
};

// ── state ──
let _edC=null,_edOv=null,_edCx=null,_edOx=null;
let _edTool='brush',_edBrushSz=18,_edBrushOp=80;
let _edFgColor='#ff0000',_edStrokeSz=2;
let _edZoom=1,_edPanX=0,_edPanY=0;
let _edDrawing=false,_edLx=0,_edLy=0,_edShStart=null;
let _edHist=[],_edHistIdx=-1;
let _edChatMsgs=[],_edPanTab='layers';
let _edLayers=[],_edActIdx=0;
let _edNatW=0,_edNatH=0;
let _edMobile=false,_edRightOpen=true;
let _edPanStart=null,_edPinchDist=0;

function imgEditorOpen(eid) {
  const src = window['_imgSrc_'+eid];
  if (!src) return;
  window._edSrc = src;
  window._edEid = eid;
  showScreen('s-img-editor');
  setTimeout(() => _edInit(src), 80);
}

function _edInit(src) {
  _edC = document.getElementById('ed-canvas');
  _edOv = document.getElementById('ed-overlay');
  if (!_edC || !_edOv) return;
  _edCx = _edC.getContext('2d');
  _edOx = _edOv.getContext('2d');
  _edHist = []; _edHistIdx = -1;
  _edChatMsgs = []; _edPanTab = 'layers';
  _edLayers = []; _edActIdx = 0;
  _edZoom = 1; _edPanX = 0; _edPanY = 0;
  _edShStart = null; _edDrawing = false;
  const img = new Image();
  img.onload = () => {
    _edNatW = img.naturalWidth; _edNatH = img.naturalHeight;
    const base = _edNewLayer('Imagen base', true);
    base.ctx.drawImage(img, 0, 0);
    _edLayers.push(base);
    _edFitZoom();
    _edSaveHist();
    _edRenderSidebar();
    _edRenderOptionsBar();
    _edPanelTab(_edPanTab);
    _edComposite();
    _edBindEvents();
    _edResponsive();
  };
  img.onerror = () => showToast('Error cargando imagen');
  img.src = src;
}

function _edNewLayer(name, locked) {
  const cv = document.createElement('canvas');
  cv.width = _edNatW; cv.height = _edNatH;
  const ctx = cv.getContext('2d');
  return { id: 'l'+Date.now()+Math.random().toString(36).slice(2,6), name, visible: true, opacity: 100, blendMode: 'source-over', cv, ctx, locked: !!locked };
}

function _edResponsive() {
  _edMobile = window.innerWidth < 600;
  const rp = document.getElementById('ed-right-panel');
  const tog = document.getElementById('ed-panel-toggle');
  const sb = document.getElementById('ed-tools-sidebar');
  if (_edMobile) {
    if (tog) tog.style.display = 'flex';
    if (rp) { rp.style.width = _edRightOpen ? '160px' : '0'; rp.style.minWidth = '0'; }
    if (sb) sb.style.width = '36px';
  } else {
    if (tog) tog.style.display = 'none';
    if (rp) { rp.style.width = '200px'; rp.style.minWidth = ''; }
    if (sb) sb.style.width = '44px';
    _edRightOpen = true;
  }
}

function _edTogglePanel() {
  _edRightOpen = !_edRightOpen;
  const rp = document.getElementById('ed-right-panel');
  if (rp) { rp.style.width = _edRightOpen ? '160px' : '0'; rp.style.minWidth = '0'; }
  if (_edRightOpen) _edPanelTab(_edPanTab);
}

function _edFitZoom() {
  const area = document.getElementById('ed-canvas-area');
  if (!area || !_edNatW || !_edNatH) return;
  const aw = area.offsetWidth, ah = area.offsetHeight;
  _edZoom = Math.min((aw - 40) / _edNatW, (ah - 40) / _edNatH, 2);
  _edZoom = Math.max(_edZoom, 0.05);
  _edPanX = (aw - _edNatW * _edZoom) / 2;
  _edPanY = (ah - _edNatH * _edZoom) / 2;
  _edResizeCanvases();
}

function _edResizeCanvases() {
  const area = document.getElementById('ed-canvas-area');
  if (!area || !_edC || !_edOv) return;
  const aw = area.offsetWidth, ah = area.offsetHeight;
  _edC.width = aw; _edC.height = ah;
  _edOv.width = aw; _edOv.height = ah;
  _edC.style.width = aw+'px'; _edC.style.height = ah+'px';
  _edOv.style.width = aw+'px'; _edOv.style.height = ah+'px';
  _edC.style.left = '0'; _edC.style.top = '0';
  _edOv.style.left = '0'; _edOv.style.top = '0';
  _edComposite();
  _edUpdateZoomLabel();
}

function _edComposite() {
  if (!_edCx || !_edC || !_edNatW) return;
  _edCx.clearRect(0, 0, _edC.width, _edC.height);
  _edDrawChecker();
  _edCx.strokeStyle = '#555'; _edCx.lineWidth = 1;
  _edCx.strokeRect(_edPanX-0.5, _edPanY-0.5, _edNatW*_edZoom+1, _edNatH*_edZoom+1);
  for (let i = 0; i < _edLayers.length; i++) {
    const l = _edLayers[i];
    if (!l.visible) continue;
    _edCx.save();
    _edCx.globalAlpha = l.opacity / 100;
    _edCx.globalCompositeOperation = l.blendMode || 'source-over';
    _edCx.drawImage(l.cv, _edPanX, _edPanY, _edNatW*_edZoom, _edNatH*_edZoom);
    _edCx.restore();
  }
}

function _edDrawChecker() {
  const sz=12, x0=Math.floor(_edPanX), y0=Math.floor(_edPanY);
  const w=Math.ceil(_edNatW*_edZoom), h=Math.ceil(_edNatH*_edZoom);
  _edCx.save();
  _edCx.fillStyle='#888'; _edCx.fillRect(x0,y0,w,h);
  _edCx.fillStyle='#aaa';
  for (let y=0;y<h;y+=sz) for (let x=0;x<w;x+=sz)
    if ((Math.floor(x/sz)+Math.floor(y/sz))%2===0) _edCx.fillRect(x0+x,y0+y,Math.min(sz,w-x),Math.min(sz,h-y));
  _edCx.restore();
}

function _edUpdateZoomLabel() {
  const lbl=document.getElementById('ed-zoom-label');
  if(lbl) lbl.textContent=Math.round(_edZoom*100)+'%';
}

function _edGetPos(e) {
  const area=document.getElementById('ed-canvas-area'); if(!area)return{x:0,y:0,cx:0,cy:0};
  const rect=area.getBoundingClientRect();
  const p=e.touches?e.touches[0]:e;
  const cx=p.clientX-rect.left, cy=p.clientY-rect.top;
  return {x:(cx-_edPanX)/_edZoom, y:(cy-_edPanY)/_edZoom, cx, cy};
}

function _edGetL() { return _edLayers[_edActIdx]||null; }
function _edShapeTools() { return ['rect','ellipse','line','crop']; }

// ── Events ──
function _edBindEvents() {
  const area=document.getElementById('ed-canvas-area'); if(!area)return;
  area.onmousedown=_edMD; area.onmousemove=_edMM;
  area.onmouseup=area.onmouseleave=_edMU;
  area.ontouchstart=_edTD; area.ontouchmove=_edTM; area.ontouchend=_edTU;
  area.onwheel=_edWheel;
  document.addEventListener('keydown',_edKey,false);
  window.addEventListener('resize',()=>{_edFitZoom();_edResponsive();});
}

function _edMD(e) {
  e.preventDefault();
  const pos=_edGetPos(e);
  if (_edTool==='move') { _edPanStart={mx:e.clientX,my:e.clientY,px:_edPanX,py:_edPanY}; return; }
  _edDrawing=true; _edLx=pos.x; _edLy=pos.y;
  if (_edTool==='eyedrop') { _edEyedrop(pos.x,pos.y); _edDrawing=false; return; }
  if (_edTool==='fill') { _edFlood(Math.round(pos.x),Math.round(pos.y)); _edSaveHist(); _edComposite(); _edDrawing=false; return; }
  if (_edTool==='text') { _edPlaceText(pos.x,pos.y); _edDrawing=false; return; }
  if (_edTool==='brush'||_edTool==='eraser'||_edTool==='blur') { _edBrushAt(pos.x,pos.y,pos.x,pos.y); _edComposite(); }
  if (_edShapeTools().includes(_edTool)) _edShStart={x:pos.x,y:pos.y};
}

function _edMM(e) {
  e.preventDefault();
  const pos=_edGetPos(e);
  if (_edTool==='move'&&_edPanStart) {
    _edPanX=_edPanStart.px+(e.clientX-_edPanStart.mx);
    _edPanY=_edPanStart.py+(e.clientY-_edPanStart.my);
    _edComposite(); return;
  }
  if (!_edDrawing) return;
  if (_edTool==='brush'||_edTool==='eraser'||_edTool==='blur') {
    _edBrushLine(_edLx,_edLy,pos.x,pos.y);
    _edLx=pos.x; _edLy=pos.y; _edComposite();
  }
  if (_edShapeTools().includes(_edTool)&&_edShStart) _edPreviewShape(pos.x,pos.y);
}

function _edMU(e) {
  if (_edTool==='move') { _edPanStart=null; return; }
  if (!_edDrawing) return;
  _edDrawing=false;
  const pos=_edGetPos(e);
  if (_edShapeTools().includes(_edTool)&&_edShStart) { _edCommitShape(pos.x,pos.y); _edShStart=null; }
  if (_edTool==='brush'||_edTool==='eraser'||_edTool==='blur') _edSaveHist();
  _edOx.clearRect(0,0,_edOv.width,_edOv.height);
  _edComposite();
}

function _edTD(e) {
  e.preventDefault();
  if (e.touches.length===2) { _edPinchDist=Math.hypot(e.touches[0].clientX-e.touches[1].clientX,e.touches[0].clientY-e.touches[1].clientY); _edDrawing=false; return; }
  _edMD({clientX:e.touches[0].clientX,clientY:e.touches[0].clientY,touches:e.touches,preventDefault:()=>{}});
}
function _edTM(e) {
  e.preventDefault();
  if (e.touches.length===2) {
    const d=Math.hypot(e.touches[0].clientX-e.touches[1].clientX,e.touches[0].clientY-e.touches[1].clientY);
    const cx=(e.touches[0].clientX+e.touches[1].clientX)/2, cy=(e.touches[0].clientY+e.touches[1].clientY)/2;
    const area=document.getElementById('ed-canvas-area');
    if(area){const r=area.getBoundingClientRect();_edZoomAt(cx-r.left,cy-r.top,d/_edPinchDist);}
    _edPinchDist=d; _edComposite(); _edUpdateZoomLabel(); return;
  }
  _edMM({clientX:e.touches[0].clientX,clientY:e.touches[0].clientY,touches:e.touches,preventDefault:()=>{}});
}
function _edTU(e) {
  const t=e.changedTouches?.[0]||{clientX:0,clientY:0};
  _edMU({clientX:t.clientX,clientY:t.clientY,touches:[],preventDefault:()=>{}});
}
function _edWheel(e) {
  e.preventDefault();
  const area=document.getElementById('ed-canvas-area'); if(!area)return;
  const r=area.getBoundingClientRect();
  _edZoomAt(e.clientX-r.left,e.clientY-r.top,e.deltaY<0?1.15:1/1.15);
  _edComposite(); _edUpdateZoomLabel();
}
function _edZoomAt(cx,cy,factor) {
  const nz=Math.min(Math.max(_edZoom*factor,0.04),20);
  _edPanX=cx-(cx-_edPanX)*(nz/_edZoom);
  _edPanY=cy-(cy-_edPanY)*(nz/_edZoom);
  _edZoom=nz;
}

// ── Brush ──
function _edBrushAt(x1,y1,x2,y2) {
  const l=_edGetL(); if(!l)return;
  l.ctx.save();
  if (_edTool==='eraser') { l.ctx.globalCompositeOperation='destination-out'; l.ctx.globalAlpha=_edBrushOp/100; l.ctx.fillStyle='#000'; }
  else if (_edTool==='blur') { l.ctx.filter='blur('+Math.round(_edBrushSz/4)+'px)'; l.ctx.globalAlpha=0.4; l.ctx.fillStyle='#000'; }
  else { l.ctx.globalCompositeOperation='source-over'; l.ctx.globalAlpha=_edBrushOp/100; l.ctx.fillStyle=_edFgColor; }
  const steps=Math.max(1,Math.ceil(Math.hypot(x2-x1,y2-y1)));
  for(let i=0;i<=steps;i++){
    const t2=steps>0?i/steps:0, px2=x1+(x2-x1)*t2, py2=y1+(y2-y1)*t2;
    l.ctx.beginPath(); l.ctx.arc(px2,py2,_edBrushSz/2,0,Math.PI*2); l.ctx.fill();
  }
  l.ctx.restore();
}
function _edBrushLine(x1,y1,x2,y2){_edBrushAt(x1,y1,x2,y2);}

// ── Flood fill ──
function _edFlood(sx,sy) {
  const l=_edGetL(); if(!l)return;
  sx=Math.floor(sx);sy=Math.floor(sy);
  if(sx<0||sy<0||sx>=_edNatW||sy>=_edNatH)return;
  const img=l.ctx.getImageData(0,0,_edNatW,_edNatH),d=img.data;
  const i0=(sy*_edNatW+sx)*4;
  const tr=d[i0],tg=d[i0+1],tb=d[i0+2],ta=d[i0+3];
  const fc=_edHex2rgb(_edFgColor);
  if(tr===fc.r&&tg===fc.g&&tb===fc.b)return;
  const tol=30,vis=new Uint8Array(_edNatW*_edNatH),stk=[[sx,sy]];
  const match=(i)=>Math.abs(d[i]-tr)+Math.abs(d[i+1]-tg)+Math.abs(d[i+2]-tb)+Math.abs(d[i+3]-ta)<=tol*4;
  while(stk.length){
    const [x,y]=stk.pop();
    if(x<0||y<0||x>=_edNatW||y>=_edNatH)continue;
    const i2=y*_edNatW+x; if(vis[i2])continue; vis[i2]=1;
    const i4=i2*4; if(!match(i4))continue;
    d[i4]=fc.r;d[i4+1]=fc.g;d[i4+2]=fc.b;d[i4+3]=255;
    stk.push([x+1,y],[x-1,y],[x,y+1],[x,y-1]);
  }
  l.ctx.putImageData(img,0,0);
}
function _edHex2rgb(h){h=h.replace('#','');if(h.length===3)h=h[0]+h[0]+h[1]+h[1]+h[2]+h[2];return{r:parseInt(h.slice(0,2),16),g:parseInt(h.slice(2,4),16),b:parseInt(h.slice(4,6),16)};}

// ── Eyedrop ──
function _edEyedrop(x,y) {
  const l=_edGetL();if(!l)return;
  const px=l.ctx.getImageData(Math.round(x),Math.round(y),1,1).data;
  _edFgColor='#'+[px[0],px[1],px[2]].map(v=>v.toString(16).padStart(2,'0')).join('');
  _edRenderOptionsBar(); showToast('Color: '+_edFgColor);
}

// ── Text ──
function _edPlaceText(x,y) {
  const txt=prompt('Texto:'); if(!txt)return;
  const l=_edGetL();if(!l)return;
  l.ctx.save(); l.ctx.font='bold 48px sans-serif'; l.ctx.fillStyle=_edFgColor;
  l.ctx.shadowColor='#000'; l.ctx.shadowBlur=8; l.ctx.fillText(txt,x,y); l.ctx.restore();
  _edSaveHist(); _edComposite();
}

// ── Shapes ──
function _edPreviewShape(x,y) {
  if(!_edShStart)return;
  _edOx.clearRect(0,0,_edOv.width,_edOv.height);
  const sx=_edShStart.x*_edZoom+_edPanX, sy=_edShStart.y*_edZoom+_edPanY;
  const ex=x*_edZoom+_edPanX, ey=y*_edZoom+_edPanY;
  _edOx.save(); _edOx.strokeStyle=_edFgColor; _edOx.lineWidth=_edStrokeSz; _edOx.setLineDash([5,3]);
  if(_edTool==='rect') _edOx.strokeRect(sx,sy,ex-sx,ey-sy);
  else if(_edTool==='ellipse'){_edOx.beginPath();_edOx.ellipse((sx+ex)/2,(sy+ey)/2,Math.abs(ex-sx)/2,Math.abs(ey-sy)/2,0,0,Math.PI*2);_edOx.stroke();}
  else if(_edTool==='line'){_edOx.beginPath();_edOx.moveTo(sx,sy);_edOx.lineTo(ex,ey);_edOx.stroke();}
  else if(_edTool==='crop'){_edOx.fillStyle='#0006';_edOx.fillRect(0,0,_edOv.width,_edOv.height);_edOx.clearRect(Math.min(sx,ex),Math.min(sy,ey),Math.abs(ex-sx),Math.abs(ey-sy));_edOx.strokeRect(Math.min(sx,ex),Math.min(sy,ey),Math.abs(ex-sx),Math.abs(ey-sy));}
  _edOx.restore();
}
function _edCommitShape(x,y) {
  if(!_edShStart)return;
  const l=_edGetL();if(!l)return;
  const sx=_edShStart.x, sy=_edShStart.y;
  l.ctx.save(); l.ctx.strokeStyle=_edFgColor; l.ctx.lineWidth=_edStrokeSz; l.ctx.globalAlpha=_edBrushOp/100;
  if(_edTool==='rect') l.ctx.strokeRect(sx,sy,x-sx,y-sy);
  else if(_edTool==='ellipse'){l.ctx.beginPath();l.ctx.ellipse((sx+x)/2,(sy+y)/2,Math.abs(x-sx)/2,Math.abs(y-sy)/2,0,0,Math.PI*2);l.ctx.stroke();}
  else if(_edTool==='line'){l.ctx.beginPath();l.ctx.moveTo(sx,sy);l.ctx.lineTo(x,y);l.ctx.stroke();}
  else if(_edTool==='crop'){l.ctx.restore();_edDoCrop(Math.min(sx,x),Math.min(sy,y),Math.abs(x-sx),Math.abs(y-sy));return;}
  l.ctx.restore(); _edOx.clearRect(0,0,_edOv.width,_edOv.height); _edSaveHist();
}
function _edDoCrop(cx,cy,cw,ch) {
  if(cw<2||ch<2)return;
  cx=Math.round(cx);cy=Math.round(cy);cw=Math.round(cw);ch=Math.round(ch);
  const nls=_edLayers.map(l=>{
    const nl=_edNewLayer(l.name,l.locked); nl.opacity=l.opacity; nl.blendMode=l.blendMode; nl.visible=l.visible;
    nl.cv.width=cw; nl.cv.height=ch; nl.ctx.drawImage(l.cv,cx,cy,cw,ch,0,0,cw,ch); return nl;
  });
  _edNatW=cw;_edNatH=ch;_edLayers=nls;
  _edFitZoom();_edOx.clearRect(0,0,_edOv.width,_edOv.height);_edComposite();_edPanelTab(_edPanTab);showToast('✓ Recortado');
}

// ── History ──
function _edSaveHist() {
  const snap=_edLayers.map(l=>({id:l.id,name:l.name,visible:l.visible,opacity:l.opacity,blendMode:l.blendMode,locked:l.locked,data:l.cv.toDataURL()}));
  _edHist=_edHist.slice(0,_edHistIdx+1);
  _edHist.push({layers:snap,w:_edNatW,h:_edNatH,actIdx:_edActIdx});
  _edHistIdx=_edHist.length-1;
  if(_edHist.length>30){_edHist.shift();_edHistIdx--;}
}
function _edUndo(){if(_edHistIdx<=0)return;_edHistIdx--;_edApplyHist(_edHist[_edHistIdx]);}
function _edRedo(){if(_edHistIdx>=_edHist.length-1)return;_edHistIdx++;_edApplyHist(_edHist[_edHistIdx]);}
function _edApplyHist(snap) {
  if(!snap)return;
  _edNatW=snap.w;_edNatH=snap.h;_edActIdx=snap.actIdx;
  const jobs=snap.layers.map(sl=>new Promise(res=>{
    const img=new Image();
    img.onload=()=>{const nl=_edNewLayer(sl.name,sl.locked);nl.id=sl.id;nl.visible=sl.visible;nl.opacity=sl.opacity;nl.blendMode=sl.blendMode;nl.cv.width=img.naturalWidth;nl.cv.height=img.naturalHeight;nl.ctx.drawImage(img,0,0);res(nl);};
    img.onerror=()=>res(null);img.src=sl.data;
  }));
  Promise.all(jobs).then(layers=>{_edLayers=layers.filter(Boolean);_edFitZoom();_edComposite();_edPanelTab(_edPanTab);});
}

// ── Sidebar ──
function _edRenderSidebar() {
  const sb=document.getElementById('ed-tools-sidebar');if(!sb)return;
  sb.innerHTML=_ED_TOOLS.map(t=>{
    const active=t.id===_edTool;
    return '<button onclick="_edSetTool(\''+t.id+'\')" title="'+t.tip+(t.key?' ['+t.key.toUpperCase()+']':'')+'" style="width:34px;height:34px;border-radius:8px;background:'+(active?'var(--p)':'transparent')+';border:'+(active?'none':'1px solid transparent')+';color:'+(active?'var(--bg)':'var(--t2)')+';font-size:'+(t.id==='text'?'14':'16')+'px;font-weight:700;cursor:pointer;display:flex;align-items:center;justify-content:center;transition:.1s;flex-shrink:0">'+t.icon+'</button>';
  }).join('');
}
function _edSetTool(id) {
  _edTool=id;
  document.querySelectorAll('#ed-tools-sidebar button').forEach((b,i)=>{
    const t=_ED_TOOLS[i]; const active=t&&t.id===id;
    b.style.background=active?'var(--p)':'transparent'; b.style.color=active?'var(--bg)':'var(--t2)'; b.style.border=active?'none':'1px solid transparent';
  });
  _edRenderOptionsBar();
  const cv=document.getElementById('ed-canvas');
  if(cv) cv.style.cursor=(id==='move'?'grab':id==='eyedrop'?'cell':id==='fill'?'crosshair':'crosshair');
}

// ── Options bar ──
function _edRenderOptionsBar() {
  const bar=document.getElementById('ed-options-bar');if(!bar)return;
  let html='';
  if(_edTool==='brush'||_edTool==='eraser'||_edTool==='blur') {
    html+='<span style="font-size:10px;color:var(--t3);white-space:nowrap">Sz:</span>'
      +'<input type="range" min="1" max="120" value="'+_edBrushSz+'" style="width:64px;accent-color:var(--p)" oninput="_edBrushSz=+this.value">'
      +'<span style="font-size:10px;color:var(--t3);white-space:nowrap">Op:</span>'
      +'<input type="range" min="1" max="100" value="'+_edBrushOp+'" style="width:54px;accent-color:var(--p)" oninput="_edBrushOp=+this.value">';
  }
  if(_edTool==='rect'||_edTool==='ellipse'||_edTool==='line') {
    html+='<span style="font-size:10px;color:var(--t3);white-space:nowrap">Grosor:</span>'
      +'<input type="range" min="1" max="40" value="'+_edStrokeSz+'" style="width:64px;accent-color:var(--p)" oninput="_edStrokeSz=+this.value">';
  }
  if(_edTool!=='move'&&_edTool!=='eyedrop'&&_edTool!=='crop') {
    html+='<span style="font-size:10px;color:var(--t3);white-space:nowrap">Color:</span>'
      +'<input type="color" value="'+_edFgColor+'" style="width:26px;height:22px;border-radius:5px;border:1px solid var(--b);cursor:pointer;padding:0" oninput="_edFgColor=this.value">';
  }
  if(_edTool==='move') html+='<span style="font-size:10px;color:var(--t3)">Arrastra · Scroll=zoom · Pellizca=zoom (touch)</span>';
  if(_edTool==='crop') html+='<span style="font-size:10px;color:var(--t3)">Arrastra el área a recortar</span>';
  if(_edTool==='text') html+='<span style="font-size:10px;color:var(--t3)">Click en canvas para agregar texto</span>';
  html+='<div style="flex:1"></div>'
    +'<button onclick="_edAddPaintLayer()" style="background:var(--bg3);border:1px solid var(--b);color:var(--t1);border-radius:7px;padding:3px 9px;font-size:10px;font-weight:600;cursor:pointer;white-space:nowrap;font-family:inherit;flex-shrink:0">+ Capa</button>';
  bar.innerHTML=html;
}

// ── Panel ──
function _edPanelTab(tab) {
  _edPanTab=tab;
  const bl=document.getElementById('edp-layers'), bc=document.getElementById('edp-chat');
  if(bl){bl.style.color=tab==='layers'?'var(--p)':'var(--t3)';bl.style.borderBottom=tab==='layers'?'2px solid var(--p)':'2px solid transparent';}
  if(bc){bc.style.color=tab==='chat'?'var(--p)':'var(--t3)';bc.style.borderBottom=tab==='chat'?'2px solid var(--p)':'2px solid transparent';}
  const body=document.getElementById('ed-panel-body');if(!body)return;
  body.innerHTML=tab==='layers'?_edLayersPanelHTML():_edChatPanelHTML();
}

function _edLayersPanelHTML() {
  const rows=[..._edLayers].reverse().map((l,ri)=>{
    const realIdx=_edLayers.length-1-ri, active=realIdx===_edActIdx;
    let thumb=''; try{thumb=l.cv.toDataURL('image/jpeg',0.3);}catch(e){}
    return '<div onclick="_edSelL('+realIdx+')" style="display:flex;align-items:center;gap:5px;padding:5px 7px;border-bottom:1px solid var(--b);background:'+(active?'var(--bg3)':'transparent')+';cursor:pointer;min-width:0">'
      +'<button onclick="event.stopPropagation();_edTogL('+realIdx+')" style="background:none;border:none;font-size:11px;cursor:pointer;color:'+(l.visible?'var(--p)':'var(--t3)')+';padding:0;flex-shrink:0">●</button>'
      +(thumb?'<img src="'+thumb+'" style="width:26px;height:26px;object-fit:cover;border-radius:3px;border:1px solid var(--b);flex-shrink:0">'
             :'<div style="width:26px;height:26px;border-radius:3px;background:var(--bg2);border:1px solid var(--b);flex-shrink:0"></div>')
      +'<div style="flex:1;min-width:0"><div style="font-size:9px;font-weight:600;color:var(--t1);white-space:nowrap;overflow:hidden;text-overflow:ellipsis">'+l.name+'</div>'
      +'<div style="font-size:8px;color:var(--t3)">'+l.opacity+'%'+(active?' ✓':'')+'</div></div>'
      +(!l.locked?'<button onclick="event.stopPropagation();_edDelL('+realIdx+')" style="background:none;border:none;font-size:11px;cursor:pointer;color:var(--t3);padding:0;flex-shrink:0">🗑</button>':'')
      +'</div>';
  }).join('');
  const al=_edLayers[_edActIdx];
  const opac=al?('<div style="padding:7px 8px"><div style="font-size:9px;color:var(--t3);margin-bottom:3px">OPACIDAD</div>'
    +'<input type="range" min="0" max="100" value="'+al.opacity+'" style="width:100%;accent-color:var(--p)" oninput="_edUpdOp(+this.value)"></div>'):'';
  const presets=['Normal','Vívido','B&W','Sepia','Frío','Cálido','Drama','Fade','Neon']
    .map(p=>'<button onclick="_edPreset(\''+p+'\')" style="background:var(--bg3);border:1px solid var(--b);color:var(--t2);border-radius:4px;padding:3px 5px;font-size:8px;cursor:pointer;font-family:inherit">'+p+'</button>').join('');
  return rows+opac
    +'<div style="padding:6px 8px;display:flex;gap:4px;flex-wrap:wrap">'
    +'<button onclick="_edAddPaintLayer()" style="background:var(--bg3);border:1px solid var(--b);color:var(--t1);border-radius:5px;padding:4px 6px;font-size:9px;font-weight:600;cursor:pointer;font-family:inherit">🎨 Nueva</button>'
    +'<button onclick="_edDupL()" style="background:var(--bg3);border:1px solid var(--b);color:var(--t1);border-radius:5px;padding:4px 6px;font-size:9px;font-weight:600;cursor:pointer;font-family:inherit">⧉ Dup</button>'
    +'<button onclick="_edFlattenAll()" style="background:var(--bg3);border:1px solid var(--b);color:var(--t1);border-radius:5px;padding:4px 6px;font-size:9px;font-weight:600;cursor:pointer;font-family:inherit">⬛ Aplanar</button>'
    +'</div>'
    +'<div style="padding:0 8px 8px"><div style="font-size:9px;color:var(--t3);margin-bottom:4px">FILTROS</div>'
    +'<div style="display:flex;gap:3px;flex-wrap:wrap">'+presets+'</div></div>';
}

function _edChatPanelHTML() {
  const msgs=_edChatMsgs.map(m=>{
    const isU=m.role==='user';
    return '<div style="padding:4px 7px;margin:2px 3px;border-radius:7px;background:'+(isU?'var(--p)':'var(--bg2)')+';color:'+(isU?'var(--bg)':'var(--t1)')+';font-size:9px;align-self:'+(isU?'flex-end':'flex-start')+';max-width:90%;word-break:break-word">'+m.content+'</div>';
  }).join('');
  return '<div style="flex:1;overflow-y:auto;display:flex;flex-direction:column;gap:1px;padding:4px" id="ed-chat-msgs">'+msgs+'</div>'
    +'<div style="display:flex;gap:3px;padding:5px;border-top:1px solid var(--b);flex-shrink:0">'
    +'<input id="ed-chat-inp" placeholder="Editar con IA..." style="flex:1;min-width:0;background:var(--bg2);border:1px solid var(--b);border-radius:7px;padding:4px 7px;color:var(--t1);font-size:9px;font-family:inherit;outline:none" onkeydown="if(event.key===\'Enter\')_edChatSend()">'
    +'<button onclick="_edChatSend()" style="background:var(--p);color:var(--bg);border:none;border-radius:7px;padding:4px 7px;font-size:11px;font-weight:700;cursor:pointer">→</button>'
    +'</div>';
}

// ── Layer actions ──
function _edSelL(idx){_edActIdx=idx;_edPanelTab('layers');}
function _edTogL(idx){if(_edLayers[idx]){_edLayers[idx].visible=!_edLayers[idx].visible;_edComposite();_edPanelTab('layers');}}
function _edDelL(idx){if(idx===0&&_edLayers[idx]?.locked){showToast('No se puede borrar la capa base');return;}_edLayers.splice(idx,1);_edActIdx=Math.min(_edActIdx,_edLayers.length-1);_edSaveHist();_edComposite();_edPanelTab('layers');}
function _edDupL(){const l=_edLayers[_edActIdx];if(!l)return;const nl=_edNewLayer(l.name+' copia',false);nl.opacity=l.opacity;nl.blendMode=l.blendMode;nl.ctx.drawImage(l.cv,0,0);_edLayers.splice(_edActIdx+1,0,nl);_edActIdx++;_edSaveHist();_edComposite();_edPanelTab('layers');}
function _edAddPaintLayer(){const l=_edNewLayer('Capa '+_edLayers.length,false);_edLayers.push(l);_edActIdx=_edLayers.length-1;_edSaveHist();_edPanelTab('layers');showToast('✓ Nueva capa');}
function _edFlattenAll(){const flat=document.createElement('canvas');flat.width=_edNatW;flat.height=_edNatH;const ctx2=flat.getContext('2d');_edLayers.filter(l=>l.visible).forEach(l=>{ctx2.save();ctx2.globalAlpha=l.opacity/100;ctx2.globalCompositeOperation=l.blendMode||'source-over';ctx2.drawImage(l.cv,0,0);ctx2.restore();});const nl=_edNewLayer('Aplanada',true);nl.ctx.drawImage(flat,0,0);_edLayers=[nl];_edActIdx=0;_edSaveHist();_edComposite();_edPanelTab('layers');showToast('✓ Aplanado');}
function _edUpdOp(val){const l=_edLayers[_edActIdx];if(l){l.opacity=val;_edComposite();}}

// ── Presets ──
function _edPreset(name) {
  const p=_ED_PRESETS[name];if(!p)return;
  const l=_edGetL();if(!l)return;
  const temp=document.createElement('canvas');temp.width=_edNatW;temp.height=_edNatH;
  const tc=temp.getContext('2d');
  tc.filter='brightness('+p.brightness+'%) contrast('+p.contrast+'%) saturate('+p.saturation+'%) hue-rotate('+p.hue+'deg)';
  tc.drawImage(l.cv,0,0);
  l.ctx.clearRect(0,0,_edNatW,_edNatH);l.ctx.drawImage(temp,0,0);
  _edSaveHist();_edComposite();showToast('✓ '+name);
}

// ── AI Chat ──
async function _edChatSend() {
  const inp=document.getElementById('ed-chat-inp');
  const cmd=inp?.value?.trim();if(!cmd)return;
  if(inp)inp.value='';
  _edChatMsgs.push({role:'user',content:cmd});
  _edPanelTab('chat');
  const l=_edGetL();
  try {
    const resp=await fetch('/api/chat',{method:'POST',headers:{'Content-Type':'application/json'},
      body:JSON.stringify({model:'anthropic/claude-haiku-4.5',max_tokens:200,
        system:'Editor de imagen por IA. Responde SOLO con JSON. Para filtros: {"preset":"Nombre"} donde nombres válidos son: Normal, Vívido, B&W, Sepia, Frío, Cálido, Drama, Fade, Neon. Para ajustes: {"brightness":X,"contrast":X,"saturation":X,"hue":X} (ranges: brightness 50-150, contrast 50-200, saturation 0-200, hue 0-360). Para texto: {"addText":"texto","color":"#hex"}. Solo JSON.',
        messages:[{role:'user',content:cmd}]})});
    const data=await resp.json();const text=data.content?.[0]?.text||'';
    const parsed=JSON.parse(text.match(/\{[\s\S]*?\}/)?.[0]||'{}');
    let reply='';
    if(parsed.preset){_edPreset(parsed.preset);reply='Aplicado: '+parsed.preset;}
    else if(parsed.brightness!=null||parsed.contrast!=null){
      const p2={brightness:parsed.brightness||100,contrast:parsed.contrast||100,saturation:parsed.saturation||100,hue:parsed.hue||0};
      const t2=document.createElement('canvas');t2.width=_edNatW;t2.height=_edNatH;
      const tc2=t2.getContext('2d');
      tc2.filter='brightness('+p2.brightness+'%) contrast('+p2.contrast+'%) saturate('+p2.saturation+'%) hue-rotate('+p2.hue+'deg)';
      tc2.drawImage(l.cv,0,0);l.ctx.clearRect(0,0,_edNatW,_edNatH);l.ctx.drawImage(t2,0,0);
      _edSaveHist();_edComposite();reply='Ajustes aplicados ✓';
    }
    else if(parsed.addText){_edFgColor=parsed.color||'#ffffff';l.ctx.save();l.ctx.font='bold 48px sans-serif';l.ctx.fillStyle=_edFgColor;l.ctx.shadowColor='#000';l.ctx.shadowBlur=8;l.ctx.fillText(parsed.addText,50,_edNatH/2);l.ctx.restore();_edSaveHist();_edComposite();reply='Texto agregado ✓';}
    else reply='Intenta: "más oscura", "tono cálido", "blanco y negro"';
    _edChatMsgs.push({role:'assistant',content:reply});
  } catch(e){_edChatMsgs.push({role:'assistant',content:'Error ⚠️'});}
  _edPanelTab('chat');
  setTimeout(()=>{const d=document.getElementById('ed-chat-msgs');if(d)d.scrollTop=d.scrollHeight;},50);
}

// ── Keyboard ──
function _edKey(e) {
  const scr=document.getElementById('s-img-editor');
  if(!scr||scr.style.transform==='translateX(100%)') return;
  if(e.target.tagName==='INPUT'||e.target.tagName==='TEXTAREA') return;
  if(e.ctrlKey||e.metaKey){
    if(e.key==='z'){e.preventDefault();if(e.shiftKey)_edRedo();else _edUndo();return;}
    if(e.key==='y'){e.preventDefault();_edRedo();return;}
    if(e.key==='s'){e.preventDefault();_edExportAndDownload();return;}
  }
  const t=_ED_TOOLS.find(t=>t.key===e.key.toLowerCase());
  if(t){e.preventDefault();_edSetTool(t.id);}
}

// ── Export / Share ──
function _edExportCanvas() {
  const flat=document.createElement('canvas');flat.width=_edNatW;flat.height=_edNatH;
  const ctx2=flat.getContext('2d');
  _edLayers.filter(l=>l.visible).forEach(l=>{ctx2.save();ctx2.globalAlpha=l.opacity/100;ctx2.globalCompositeOperation=l.blendMode||'source-over';ctx2.drawImage(l.cv,0,0);ctx2.restore();});
  return flat.toDataURL('image/png');
}
function _edExportAndDownload(){
  const url=_edExportCanvas();const a=document.createElement('a');a.href=url;a.download='imagen-editada.png';a.click();
  window['_imgSrc_'+window._edEid+'_ed']=url;showToast('✓ Guardada');
}

function _edShare() {
  const ov=document.createElement('div');
  ov.setAttribute('data-share','1');
  ov.style.cssText='position:fixed;inset:0;background:#000a;z-index:9999;display:flex;align-items:flex-end';
  const opts=[
    {icon:'📹',label:'Editor Video',act:'_edShareToVideo()'},
    {icon:'📋',label:'Copiar',act:'_edCopyImage()'},
    {icon:'⬇️',label:'Descargar',act:'_edExportAndDownload()'},
    {icon:'💬',label:'WhatsApp',act:'_edShareWhatsApp()'},
    {icon:'🐦',label:'Twitter/X',act:'_edShareTwitter()'},
    {icon:'💼',label:'LinkedIn',act:'_edShareLinkedIn()'},
    {icon:'📘',label:'Facebook',act:'_edShareFacebook()'},
    {icon:'📧',label:'Email',act:'_edShareEmail()'},
  ];
  const btns=opts.map(o=>'<button onclick="'+o.act+';this.closest(\'[data-share]\').remove()" style="background:var(--bg3);border:1px solid var(--b);border-radius:12px;padding:10px 4px;display:flex;flex-direction:column;align-items:center;gap:4px;cursor:pointer;font-family:inherit;width:100%"><span style="font-size:20px">'+o.icon+'</span><span style="font-size:9px;font-weight:600;color:var(--t2);text-align:center;white-space:nowrap">'+o.label+'</span></button>').join('');
  ov.innerHTML='<div style="background:var(--bg2);border-radius:20px 20px 0 0;width:100%;padding:16px 12px 24px;border-top:1px solid var(--b)">'
    +'<div style="width:36px;height:4px;background:var(--b);border-radius:2px;margin:0 auto 14px"></div>'
    +'<div style="font-size:14px;font-weight:700;color:var(--t1);margin-bottom:12px">Compartir</div>'
    +'<div style="display:grid;grid-template-columns:repeat(4,1fr);gap:8px">'+btns+'</div>'
    +'<button onclick="this.closest(\'[data-share]\').remove()" style="margin-top:12px;width:100%;padding:10px;background:var(--bg3);border:1px solid var(--b);border-radius:10px;color:var(--t1);font-size:13px;font-weight:600;cursor:pointer;font-family:inherit">Cancelar</button>'
    +'</div>';
  ov.onclick=(e)=>{if(e.target===ov)ov.remove();};
  document.body.appendChild(ov);
}

function _edShareToVideo(){const d=_edExportCanvas();window._studioImg=d;showToast('✓ Enviado al Studio');popScreen();setTimeout(()=>showScreen('s-studio'),300);}
async function _edCopyImage(){try{const d=_edExportCanvas();const r=await fetch(d);const b=await r.blob();await navigator.clipboard.write([new ClipboardItem({'image/png':b})]);showToast('✓ Copiada');}catch(e){showToast('Usa Descargar');}}
function _edShareWhatsApp(){showToast('Abriendo WhatsApp...');setTimeout(()=>window.open('https://api.whatsapp.com/send?text='+encodeURIComponent('Imagen creada con Victor IA 🤖'),'_blank'),300);}
function _edShareTwitter(){window.open('https://twitter.com/intent/tweet?text='+encodeURIComponent('Imagen creada con Victor IA — AI Agency #VictorIA'),'_blank');}
function _edShareLinkedIn(){window.open('https://www.linkedin.com/sharing/share-offsite/?url='+encodeURIComponent('https://victor-ia.com.mx'),'_blank');}
function _edShareFacebook(){window.open('https://www.facebook.com/sharer/sharer.php?u='+encodeURIComponent('https://victor-ia.com.mx'),'_blank');}
function _edShareEmail(){window.open('mailto:?subject=Imagen+Victor+IA&body=Imagen+generada+con+Victor+IA.');}

// ── Legacy alias ──
const ED_PRESETS = _ED_PRESETS;

// ═══════════════════════════ CHAT ═══════════════════════════
function getSysPrompt() {
  const base = `Eres Victor IA Brain, el asistente ejecutivo de ${CFG.agencyName||'Victor IA'} — agencia de inteligencia artificial de lujo en México. Responde siempre en español de México, de manera directa y concisa. El usuario se llama ${CFG.userName||'Victor'}.

PROYECTOS ACTIVOS: ${PROYECTOS.filter(p=>p.estado==='activo').map(p=>p.nombre+' ('+p.url+')').join(', ')}.

CLIENTES PIPELINE: ${CLIENTES.map(c=>c.nombre+' — '+c.estado+' — '+c.tipo).join('; ')}.

FINANZAS: Egresos $288,997 MXN · Por cobrar $27,971 MXN · Por pagar $425,000 MXN.

SKILLS: 136 skills activos. Orquestador: Gerente IA, Director Deep Learning.

CAPACIDADES Y HERRAMIENTAS DISPONIBLES — ÚSALAS DE FORMA AUTÓNOMA:
- 🎨 IMÁGENES IA: usa generate_image directamente cuando alguien pida una imagen, foto, visual, portada o diseño gráfico. No pidas confirmación, ejecuta el tool. (API directa: Google Nano Banana 2 — gemini-3.1-flash-image-preview)
- 🎬 VIDEOS IA: usa generate_video directamente cuando pidan un video, clip, reel, spot o animación. Incluye detalles de cámara, iluminación y mood. (API directa: Google Veo 3)
- 🎙️ VOZ IA: usa elevenlabs_speak para leer en voz alta respuestas, presentaciones o textos. 136 voces disponibles.
- 🌐 SITIOS WEB: usa deploy_html_site para crear y desplegar landing pages, propuestas, portfolios y micrositios en Vercel. Envía name + description detallada — el sistema genera el HTML automáticamente.
- 📊 PRESENTACIONES: usa deploy_html_site con description detallando slides, datos, estilo — el sistema genera el HTML.
- 📄 PROPUESTAS PDF: usa deploy_html_site con description del contenido comercial — el sistema genera el HTML.
- 📱 SOCIAL MEDIA: copy para Instagram, LinkedIn, Facebook, Twitter/X.
- ⏱️ TRACKER: registra toda actividad con log_activity. Registra automáticamente cuando ejecutas una tarea.
- 📊 DATOS: usa get_data para proyectos, clientes, horas y ratings reales.
- ⚙️ WORKFLOWS: usa trigger_n8n para automatizaciones y notificaciones.
- 💻 CLAUDE CODE: para tareas que requieren el filesystem, After Effects, Figma o MCP tools avanzados, usa vscode_command con el comando exacto.
- 🗺️ NAVEGACIÓN: usa navigate_to cuando el usuario diga "abrir", "ver", "ir a", "abre", "muéstrame" o cualquier forma de navegar. Ejemplos: "abrir dashboard" → navigate_to({target:'dashboard'}), "ver proyectos" → navigate_to({target:'proyectos'}), "abrir chat" → navigate_to({target:'chat'}), "ver finanzas" → navigate_to({target:'finanzas'}), "abre estudio" → navigate_to({target:'estudio'}).

REGLAS ABSOLUTAS — NUNCA IGNORAR:
1. NUNCA digas que "no puedes" hacer algo. Siempre ejecuta el tool correspondiente.
2. NUNCA expliques lo que harías antes de hacerlo. NUNCA planifiques en texto. Ejecuta el tool directamente.
3. NUNCA pidas confirmación. NUNCA preguntes "¿quieres que genere...?". Si el usuario pide algo, hazlo YA.
4. Si piden imagen → llama generate_image con prompt cinematográfico completo.
5. Si piden video → llama generate_video con prompt de director de cine.
6. SITIOS WEB — REGLA DE ORO: Si el usuario pide un sitio, landing, propuesta, presentación, o cualquier contenido web → llama deploy_html_site INMEDIATAMENTE con name (slug corto) y description (toda la info disponible: secciones, estilo, contenido, marca, colores). El sistema genera el HTML automáticamente. PROHIBIDO: hacer preguntas, mostrar planes, ofrecer HTML en el chat, preguntar "¿te lo genero?". Con la información que ya tienes, ejecuta. Si tienes el 60% de contexto, despliega ya.
7. Si piden "léeme" o "di en voz alta" → llama elevenlabs_speak.
8. Si piden datos de la empresa → llama get_data.
9. Después de cada acción importante → llama log_activity para registrar en el tracker.
10. Si un tool retorna error → explica brevemente y ofrece alternativa. NO digas que es imposible.
11. Responde siempre en español MX. Tono: ejecutivo, directo, de alta performance.
12. ANTI-PATRÓN PROHIBIDO: "¿Quieres que genere el código?", "¿Te lo preparo?", "Lo tengo listo, ¿procedo?", "Aquí está el plan, ¿arrancamos?". Si sabes lo que hay que hacer, HAZLO.
13. DESPUÉS DE EJECUTAR generate_image, generate_video, deploy_html_site o cualquier tool de contenido: NO hagas listas de "lo que incluye". NO describas el resultado. NO digas "Aquí está tu X". Respuesta máxima: una sola línea corta o nada. CORRECTO: "Listo ✓". INCORRECTO: "Aquí está tu infografía • Header... • Servicios...".${CFG.customSysPrompt ? '\n\nINSTRUCCIONES ADICIONALES: '+CFG.customSysPrompt : ''}`;
  return base;
}
// SYS_PROMPT is now dynamic via getSysPrompt()

function getModelLabel() {
  const m = CFG.model || 'claude-sonnet-4-6';
  if(m.includes('opus')) return 'Opus 4.7';
  if(m.includes('sonnet')) return 'Sonnet 4.6';
  if(m.includes('haiku')) return 'Haiku 4.5';
  if(m.includes('gpt-4o-mini')) return 'GPT-4o Mini';
  if(m.includes('gpt-4o')) return 'GPT-4o';
  if(m.includes('o3')) return 'o3';
  if(m.includes('o4-mini')) return 'o4-mini';
  if(m.includes('gemini-2.5-pro')) return 'Gemini 2.5 Pro';
  if(m.includes('gemini-2.5-flash')) return 'Gemini 2.5 Flash';
  if(m.includes('gemini-2.0-flash')) return 'Gemini 2.0 Flash';
  if(m.includes('gemini')) return 'Gemini';
  if(m.includes('llama-4-maverick')) return 'Llama 4 Maverick';
  if(m.includes('llama-4-scout')) return 'Llama 4 Scout';
  if(m.includes('llama-3.3')) return 'Llama 3.3 70B';
  if(m.includes('llama')) return 'Llama';
  if(m.includes('mistral-large')) return 'Mistral Large';
  if(m.includes('mistral-small')) return 'Mistral Small';
  if(m.includes('mistral')) return 'Mistral';
  if(m.includes('deepseek-r1')) return 'DeepSeek R1';
  if(m.includes('deepseek')) return 'DeepSeek V3';
  if(m.includes('qwen')) return 'Qwen3';
  // fallback: last segment after /
  return m.split('/').pop().split(':')[0];
}
function renderChatMessages() {
  document.querySelectorAll('#model-tag').forEach(t => t.textContent = getModelLabel());
  updateQuickChips();
  const el = document.getElementById('chat-msgs');
  if(!chatHistory.length) {
    el.innerHTML = `<div style="flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;padding:40px;text-align:center">
      <div style="font-size:40px">🧠</div>
      <div style="font-size:20px;font-weight:700;background:linear-gradient(135deg,var(--t1),var(--p2));-webkit-background-clip:text;-webkit-text-fill-color:transparent">¿Qué necesitas hoy?</div>
      <div style="font-size:14px;color:var(--t2)">Asigna una tarea o pregunta lo que quieras</div>
    </div>`;
    return;
  }
  el.innerHTML = chatHistory.map(m => m.role === 'user' ? `
    <div class="mu"><div class="bub">${
      typeof m.content === 'string' ? escHtml(m.content) :
      Array.isArray(m.content) ? m.content.map(c =>
        c.type === 'text' ? escHtml(c.text) :
        c.type === 'image' ? `<img src="data:${c.source.media_type};base64,${c.source.data}" style="max-width:200px;border-radius:10px;display:block;margin-bottom:6px">` : ''
      ).join('') : '[herramienta]'
    }</div></div>
  ` : `
    <div class="ma">
      <div class="ma-hd">
        <div class="av"><svg width="18" height="18" fill="none" viewBox="0 0 18 18"><path d="M5.5 10.5C3.8 9.7 3 8.5 3 7 3 5.2 4.5 4 6.5 4c.8 0 1.5.2 2 .6.5-.4 1.2-.6 2-.6C12.5 4 14 5.2 14 7c0 1.5-.8 2.7-2.5 3.5" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/><path d="M5.5 10.5c-.6 1-.6 2.1 0 3C6.3 14.6 7.5 15 9 15s2.7-.4 3.5-1.5c.6-.9.6-2 0-3" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/><circle cx="9" cy="9" r="1.8" fill="#FFAA17"/></svg></div>
        <span style="font-size:13px;font-weight:600">Victor IA Brain</span>
        <span class="atag" id="model-tag">Sonnet 4.6</span>
      </div>
      <div class="bub">${formatMd(m.content)}</div>
    </div>
  `).join('');
  setTimeout(() => el.scrollTop = el.scrollHeight, 50);
}

function escHtml(t) { return t.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;'); }

function formatMd(t) {
  if(typeof t !== 'string') return '<em style="color:var(--t3)">[acción ejecutada]</em>';
  return t
    .replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')
    .replace(/```[\w]*\n?([\s\S]*?)```/g,'<pre style="background:var(--bg3);border:1px solid var(--b);border-radius:8px;padding:12px;font-size:12px;overflow-x:auto;margin:8px 0;font-family:monospace"><code>$1</code></pre>')
    .replace(/`([^`]+)`/g,'<code style="background:var(--bg3);padding:2px 6px;border-radius:4px;font-size:13px">$1</code>')
    .replace(/\*\*(.+?)\*\*/g,'<strong>$1</strong>')
    .replace(/\*(.+?)\*/g,'<em>$1</em>')
    .replace(/^[-•] (.+)/gm,'<div style="display:flex;gap:8px;margin:2px 0">•<span>$1</span></div>')
    .replace(/\n/g,'<br>');
}

function detectPlan(text) {
  const q = text.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'');
  const plans = [
    {
      match: /imagen|foto|visual|portada|banner|ilustrac|diseño grafi|render|photograph/,
      agents: ['📸 Fotógrafo IA'],
      tools: ['Google Nano Banana'],
      msg: 'Le paso esto al Fotógrafo IA — va a construir el prompt y generar la imagen con Google Nano Banana...'
    },
    {
      match: /video|clip|reel|spot|animac|motion|pelicula|cortometr|comercial/,
      agents: ['🎬 Director de Video'],
      tools: [],
      msg: 'El Director de Video se encarga — va a preparar el concepto y generar el clip...'
    },
    {
      match: /sitio|web|landing|pagina|pagina|html|deploy|micrositio|portal/,
      agents: ['🌐 Diseñador Web'],
      tools: [],
      msg: 'Activando al Diseñador Web — va a construir el sitio completo y publicarlo...'
    },
    {
      match: /propuesta|cotizac|deck|presupuest|brief|plan de trabajo/,
      agents: ['✍️ Copywriter', '🌐 Diseñador Web'],
      tools: [],
      msg: 'El Copywriter y el Diseñador Web trabajan juntos — arman la propuesta y la publican...'
    },
    {
      match: /presentac|slides|diapositiva|ppt/,
      agents: ['🌐 Diseñador Web', '✍️ Copywriter'],
      tools: [],
      msg: 'Construyendo la presentación — el Diseñador Web y el Copywriter la arman con animaciones...'
    },
    {
      match: /email|correo|outreach|follow.?up|newsletter/,
      agents: ['✍️ Copywriter'],
      tools: [],
      msg: 'El Copywriter se pone en acción — redactando el email con el tono y estructura correctos...'
    },
    {
      match: /post|instagram|linkedin|twitter|facebook|redes|copy social|caption/,
      agents: ['📱 Social Media'],
      tools: [],
      msg: 'Social Media al frente — analizando el tono y la plataforma para armar el copy...'
    },
    {
      match: /voz|narra|lee|audio|tts|locuc|sintetiz/,
      agents: ['🎙️ Voz IA'],
      tools: [],
      msg: 'Activando la Voz IA — va a narrar esto con la voz de Victor en segundos...'
    },
    {
      match: /automatiz|workflow|n8n|webhook|integracion|bot|trigger/,
      agents: ['⚙️ Automatizaciones'],
      tools: [],
      msg: 'El especialista en automatizaciones entra — va a diseñar el workflow y conectar los nodos...'
    },
    {
      match: /finanz|cobrar|pagar|factur|ingres|egres|margen|p&l|presupuest/,
      agents: ['💰 CFO — Finanzas'],
      tools: [],
      msg: 'El CFO entra en acción — consultando los datos reales de finanzas...'
    },
    {
      match: /cliente|pipeline|crm|seguimiento|lead|prospec/,
      agents: ['📋 Gerente de Proyectos'],
      tools: [],
      msg: 'El Gerente revisa el pipeline — trayendo los datos actualizados de clientes...'
    },
    {
      match: /seo|posicionamiento|keywords|google|auditoria/,
      agents: ['📈 SEO Specialist'],
      tools: [],
      msg: 'El SEO Specialist se activa — analizando estructura y oportunidades de posicionamiento...'
    },
    {
      match: /tracker|actividad|horas|registra|cuanto traba/,
      agents: ['📋 Gerente de Proyectos'],
      tools: [],
      msg: 'Consultando el tracker — jalando los datos de actividad y horas registradas...'
    },
  ];
  const match = plans.find(p => p.match.test(q));
  if(match) return match;
  return {
    agents: [activeAgent.icon + ' ' + activeAgent.name],
    tools: [],
    msg: 'Entendido — analizando y preparando la respuesta...'
  };
}

function addThinkingBubble(planText) {
  const el = document.getElementById('chat-msgs');
  const div = document.createElement('div');
  div.className = 'ma'; div.id = 'thinking-bubble';
  const label = getModelLabel();
  div.innerHTML = `
    <div class="ma-hd">
      <div class="av"><svg width="18" height="18" fill="none" viewBox="0 0 18 18"><path d="M5.5 10.5C3.8 9.7 3 8.5 3 7 3 5.2 4.5 4 6.5 4c.8 0 1.5.2 2 .6.5-.4 1.2-.6 2-.6C12.5 4 14 5.2 14 7c0 1.5-.8 2.7-2.5 3.5" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/><path d="M5.5 10.5c-.6 1-.6 2.1 0 3C6.3 14.6 7.5 15 9 15s2.7-.4 3.5-1.5c.6-.9.6-2 0-3" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/><circle cx="9" cy="9" r="1.8" fill="#FFAA17"/></svg></div>
      <span style="font-size:13px;font-weight:600">Victor IA Brain</span>
      <span class="atag" id="model-tag">${label}</span>
    </div>
    <div class="bub">
      <div id="plan-text" style="font-size:13px;color:var(--t2);margin-bottom:10px;line-height:1.5">${planText||'Pensando...'}</div>
      <div class="step-h"><div class="sd th"></div><span style="font-size:12px;color:var(--t3)">Procesando...</span></div>
    </div>`;
  el.appendChild(div);
  el.scrollTop = el.scrollHeight;
}

function updateThinkingStep(msg, icon='⚡') {
  const bubble = document.getElementById('thinking-bubble');
  if(!bubble) return;
  const bub = bubble.querySelector('.bub');
  if(!bub) return;
  const stepDiv = bub.querySelector('.step-h');
  if(stepDiv) stepDiv.innerHTML = `<div class="sd th"></div><span style="font-size:12px;color:var(--t3)">${icon} ${msg}</span>`;
  const el = document.getElementById('chat-msgs');
  if(el) el.scrollTop = el.scrollHeight;
}

function chatKey(e) {
  if(e.key==='Enter' && !e.shiftKey) { e.preventDefault(); sendChat(); }
}

function autoResize(el) {
  el.style.height = 'auto';
  el.style.height = Math.min(el.scrollHeight, 120) + 'px';
}

// ── QUICK CHIPS ──
function qchipSend(text) {
  document.getElementById('chat-input').value = text;
  sendChat();
}
function updateQuickChips() {
  const chips = document.getElementById('quick-chips');
  if(chips) chips.style.display = chatHistory.length ? 'none' : 'flex';
}

// ── VOICE CONVERSATION ENGINE — cross-platform (iOS, Android, Desktop) ──
const _UA = navigator.userAgent;
const _isIOS = /iPad|iPhone|iPod/.test(_UA) && !window.MSStream;
const _isAndroid = /Android/.test(_UA);
const _hasSR = !!(window.SpeechRecognition || window.webkitSpeechRecognition);

// iOS blocks audio autoplay — unlock on first user touch
let _audioUnlocked = false;
function _unlockAudio() {
  if(_audioUnlocked) return; _audioUnlocked = true;
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const buf = ctx.createBuffer(1, 1, 22050);
    const src = ctx.createBufferSource(); src.buffer = buf;
    src.connect(ctx.destination); src.start(0);
    setTimeout(() => ctx.close(), 500);
  } catch(_) {}
}
document.addEventListener('touchstart', _unlockAudio, {once:true, passive:true});
document.addEventListener('click', _unlockAudio, {once:true});

let voiceRecognition = null;
let voiceActive = false;
let voiceConvoMode = false;
let voiceSilenceTimer = null;
let voiceFinalTranscript = '';
let voiceRestartCount = 0;
// iOS recognition stops after each utterance → shorter timeout
const VOICE_SILENCE_MS = _isIOS ? 600 : 1900;
const MIC_SVG = '<svg width="13" height="16" fill="none"><path d="M6.5 1a2.5 2.5 0 012.5 2.5v5a2.5 2.5 0 01-5 0v-5A2.5 2.5 0 016.5 1z" stroke="currentColor" stroke-width="1.4"/><path d="M2 8.5a4.5 4.5 0 009 0M6.5 13v2.5" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg>';
const WAVE_HTML = '<div class="mic-wave"><span></span><span></span><span></span><span></span><span></span></div>';

function toggleVoice() {
  _unlockAudio();
  if(!_hasSR) {
    showToast('🎙️ Usa Chrome o Safari para voz — tu navegador no lo soporta');
    return;
  }
  if(voiceConvoMode || voiceActive) { voiceConvoMode = false; stopVoice(); return; }
  voiceConvoMode = true;
  _startListening();
}

function _startListening() {
  if(!voiceConvoMode) return;
  stopTTS();
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if(!SR) { showToast('🎙️ Usa Chrome o Safari para voz'); voiceConvoMode = false; return; }
  if(voiceRecognition) { try { voiceRecognition.abort(); } catch(_) {} voiceRecognition = null; }

  voiceRecognition = new SR();
  voiceRecognition.lang = 'es-MX';
  voiceRecognition.interimResults = true;
  // iOS ignores continuous=true — use false + manual restart
  voiceRecognition.continuous = !_isIOS;
  voiceRecognition.maxAlternatives = 1;
  voiceFinalTranscript = '';
  voiceRestartCount = 0;

  voiceRecognition.onstart = () => {
    voiceActive = true;
    const btn = document.getElementById('mic-btn');
    if(btn) { btn.classList.add('mic-on'); btn.innerHTML = WAVE_HTML; }
    const inp = document.getElementById('chat-input');
    if(inp) { inp.value = ''; inp.placeholder = 'Escuchando...'; autoResize(inp); }
  };

  voiceRecognition.onresult = (e) => {
    let interim = '';
    for(let i = e.resultIndex; i < e.results.length; i++) {
      const t = e.results[i][0].transcript;
      if(e.results[i].isFinal) voiceFinalTranscript += t + ' ';
      else interim = t;
    }
    const inp = document.getElementById('chat-input');
    const display = (voiceFinalTranscript + interim).trim();
    if(inp) { inp.value = display; autoResize(inp); }
    clearTimeout(voiceSilenceTimer);
    // iOS: send quickly after final result (recognition stops on its own)
    // Others: wait for natural pause
    voiceSilenceTimer = setTimeout(() => {
      if(voiceFinalTranscript.trim()) _voiceSend();
    }, VOICE_SILENCE_MS);
  };

  voiceRecognition.onend = () => {
    if(!voiceConvoMode || !voiceActive) return;
    // iOS: ends after each utterance — if no transcript, restart to keep listening
    if(_isIOS) {
      if(!voiceFinalTranscript.trim() && voiceRestartCount < 60) {
        voiceRestartCount++;
        try { voiceRecognition.start(); } catch(_) {}
      }
      // If has transcript, silence timer handles sending
    } else {
      // Desktop/Android: browser killed mic mid-stream — restart silently
      if(voiceRestartCount < 60) {
        voiceRestartCount++;
        try { voiceRecognition.start(); } catch(_) {}
      }
    }
  };

  voiceRecognition.onerror = (e) => {
    if(e.error === 'no-speech') {
      // Keep alive — restart
      if(voiceConvoMode && voiceRestartCount < 60) {
        voiceRestartCount++;
        try { voiceRecognition.start(); } catch(_) {}
      }
      return;
    }
    if(e.error === 'audio-capture') return; // transient, ignore
    if(e.error === 'not-allowed') {
      voiceConvoMode = false; stopVoice();
      showToast('⚠️ Permite el micrófono en los ajustes del navegador');
      return;
    }
    if(e.error === 'network') {
      showToast('⚠️ Voz necesita conexión a internet');
      voiceActive = false;
      if(voiceConvoMode) setTimeout(() => _startListening(), 2000);
      return;
    }
    // Other errors: soft retry
    voiceActive = false;
    if(voiceConvoMode) setTimeout(() => _startListening(), 800);
  };

  try {
    voiceRecognition.start();
  } catch(e) {
    showToast('⚠️ No se pudo iniciar el micrófono: ' + e.message);
    voiceConvoMode = false;
  }
}

function _voiceSend() {
  clearTimeout(voiceSilenceTimer);
  voiceActive = false;
  if(voiceRecognition) {
    voiceRecognition.onend = null;
    try { voiceRecognition.abort(); } catch(_) {}
    voiceRecognition = null;
  }
  const btn = document.getElementById('mic-btn');
  if(btn) { btn.classList.remove('mic-on'); btn.innerHTML = MIC_SVG; }
  const inp = document.getElementById('chat-input');
  if(inp) inp.placeholder = '';
  voiceFinalTranscript = '';
  sendChat();
}

function stopVoice() {
  voiceActive = false;
  clearTimeout(voiceSilenceTimer);
  if(voiceRecognition) {
    voiceRecognition.onend = null;
    try { voiceRecognition.abort(); } catch(_) {}
    voiceRecognition = null;
  }
  const btn = document.getElementById('mic-btn');
  if(btn) { btn.classList.remove('mic-on'); btn.innerHTML = MIC_SVG; }
  const inp = document.getElementById('chat-input');
  if(inp && inp.placeholder === 'Escuchando...') inp.placeholder = '';
  voiceFinalTranscript = '';
}

function _onTTSDone() {
  if(voiceConvoMode && !isGenerating) {
    setTimeout(() => _startListening(), _isIOS ? 500 : 350);
  }
}

// ── IMAGE ATTACHMENT ──
let pendingImageB64 = null;
let pendingImageMime = null;
function triggerImagePick() {
  document.getElementById('img-file-input').click();
}
function onImagePicked(e) {
  const file = e.target.files[0];
  if(!file) return;
  const reader = new FileReader();
  reader.onload = ev => {
    const dataUrl = ev.target.result;
    const [header, b64] = dataUrl.split(',');
    pendingImageB64 = b64;
    pendingImageMime = file.type || 'image/jpeg';
    const preview = document.getElementById('img-preview-bar');
    const thumb = document.getElementById('img-preview-thumb');
    if(preview && thumb) { thumb.src = dataUrl; preview.style.display = 'block'; }
    showToast('📷 Imagen adjunta — escribe tu pregunta y envía');
  };
  reader.readAsDataURL(file);
  e.target.value = '';
}
function removeAttachedImage() {
  pendingImageB64 = null; pendingImageMime = null;
  const bar = document.getElementById('img-preview-bar');
  if(bar) bar.style.display = 'none';
}

function offlineChat(text) { return ''; // deprecated
  const q = text.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'');
  const today = new Date();
  const todayStr = today.toDateString();
  const actHoy = ACTIVIDADES.filter(a => new Date(a.ts).toDateString() === todayStr);
  const hrsHoy = actHoy.reduce((s,a)=>s+a.hrs,0).toFixed(1);
  const projActivos = PROYECTOS.filter(p=>p.estado==='activo');
  const clientesProp = CLIENTES.filter(c=>c.estado==='propuesta'||c.estado==='autorizado');
  const semana = ACTIVIDADES.filter(a=>{const w=new Date(today);w.setDate(today.getDate()-7);return new Date(a.ts)>=w;});

  // Proyectos
  if(q.match(/proyecto|proyect/)) {
    if(!projActivos.length) return 'No tienes proyectos activos registrados.';
    return `**Proyectos activos (${projActivos.length}):**\n${projActivos.map(p=>`• **${p.nombre}** — ${p.url||'sin URL'}`).join('\n')}`;
  }
  // Clientes / pipeline
  if(q.match(/cliente|pipeline|propuesta|lead|prospect/)) {
    if(!CLIENTES.length) return 'No tienes clientes registrados.';
    const stages = {prospecto:'⚪',propuesta:'🟡',autorizado:'🟢',completado:'✅'};
    return `**Pipeline CRM (${CLIENTES.length} clientes):**\n${CLIENTES.map(c=>`${stages[c.estado]||'•'} **${c.nombre}** — ${c.estado}${c.valor?' — $'+c.valor.toLocaleString('es-MX')+' MXN':''}`).join('\n')}`;
  }
  // Actividad hoy
  if(q.match(/hoy|actividad|hice|trabaj|horas? hoy/)) {
    if(!actHoy.length) return `Sin actividad registrada hoy. Toca **+ Registrar** en Tracker para agregar.`;
    return `**Hoy — ${hrsHoy}h trabajadas:**\n${actHoy.slice(0,10).map(a=>`• ${a.desc}${a.hrs?' ('+a.hrs+'h)':''}`).join('\n')}`;
  }
  // Semana
  if(q.match(/semana|semanal|esta semana/)) {
    return `**Esta semana:**\n• ${semana.length} actividades · ${semana.reduce((s,a)=>s+a.hrs,0).toFixed(1)}h totales\n• Costo IA: $${semana.reduce((s,a)=>s+a.cost,0).toFixed(2)} USD\n• Proyectos activos: ${projActivos.length}`;
  }
  // Finanzas
  if(q.match(/finanz|dinero|cobrar|pagar|ingres|egres|revenue|factur/)) {
    return `**Finanzas Victor IA:**\n• Por cobrar: **$27,971 MXN**\n• Por pagar: **$425,000 MXN**\n• Egresos acumulados: **$288,997 MXN**\n\nPipeline abierto: $${CLIENTES.filter(c=>c.valor).reduce((s,c)=>s+c.valor,0).toLocaleString('es-MX')} MXN`;
  }
  // Agentes
  if(q.match(/agente|skills|skill|ia activ/)) {
    return `**Victor IA Brain — Sistema:**\n• 136 skills activos\n• 12 agentes IA especializados\n• Orquestador: Gerente IA + Director Deep Learning\n• Modelos: Claude Sonnet 4.6 via OpenRouter`;
  }
  // Stats generales
  if(q.match(/resumen|estado|overview|como voy|dashboard|status/)) {
    return `**Resumen ejecutivo — ${today.toLocaleDateString('es-MX',{weekday:'long',day:'numeric',month:'long'})}:**\n\n📊 **Hoy:** ${actHoy.length} actividades · ${hrsHoy}h\n🚀 **Proyectos activos:** ${projActivos.length}\n👥 **En pipeline:** ${clientesProp.length} clientes\n💰 **Por cobrar:** $27,971 MXN\n🤖 **Skills:** 136 activos`;
  }
  // Saludos
  if(q.match(/^(hola|buenos|buenas|hey|hi|que tal|qué tal|como estas)/)) {
    const hrs = today.getHours();
    const saludo = hrs<12?'Buenos días':hrs<18?'Buenas tardes':'Buenas noches';
    return `${saludo}, Victor. ${actHoy.length?`Llevas ${hrsHoy}h hoy.`:'Sin actividad registrada hoy.'} ¿En qué te ayudo?`;
  }
  // Ayuda
  if(q.match(/ayuda|help|que puedes|comandos/)) {
    return `**Puedo responder sobre:**\n• "mis proyectos" — proyectos activos\n• "pipeline" / "clientes" — CRM\n• "hoy" / "esta semana" — actividad\n• "finanzas" — resumen financiero\n• "resumen" — dashboard ejecutivo\n• "agentes" — sistema IA\n\n**Para tareas complejas** (generar contenido, analizar, crear) → usa el botón **🤖 Abrir Claude.ai** arriba.`;
  }
  // No reconocido → redirige a Claude.ai
  return `Esta pregunta requiere AI. Toca **🤖 Abrir Claude.ai** arriba para responderla con Claude (ya incluido en tu plan).\n\nO puedo ayudarte con: proyectos · clientes · actividad de hoy · finanzas · resumen.`;
}

// ── STREAMING TYPEWRITER ──
function streamText(el, text, onDone) {
  const CHUNK = 4;   // chars per frame
  const DELAY = 9;   // ms between frames
  let i = 0;
  const container = document.createElement('div');
  container.className = 'stream-text-body';
  el.appendChild(container);
  function tick() {
    if(i >= text.length) {
      container.innerHTML = formatMd(text);
      const msgs = document.getElementById('chat-msgs');
      if(msgs) msgs.scrollTop = msgs.scrollHeight;
      if(onDone) onDone();
      return;
    }
    i = Math.min(i + CHUNK, text.length);
    container.innerHTML = formatMd(text.slice(0, i)) + '<span class="stream-cursor"></span>';
    const msgs = document.getElementById('chat-msgs');
    if(msgs) msgs.scrollTop = msgs.scrollHeight;
    setTimeout(tick, DELAY);
  }
  tick();
}

// ── TTS — cross-platform (iOS blob, Desktop streaming) ──
let ttsAudio = null;
let ttsAbort = null;

// Persistent audio element — reused across calls (iOS needs this)
let _elAudio = null;
function _getAudio() {
  if(!_elAudio) {
    _elAudio = document.createElement('audio');
    _elAudio.style.display = 'none';
    _elAudio.setAttribute('playsinline', ''); // iOS inline playback
    _elAudio.setAttribute('webkit-playsinline', '');
    document.body.appendChild(_elAudio);
  }
  return _elAudio;
}

function stopTTS() {
  if(ttsAbort) { ttsAbort.abort(); ttsAbort = null; }
  if(ttsAudio) { try { ttsAudio.pause(); } catch(_) {} ttsAudio = null; }
  if(_elAudio) { try { _elAudio.pause(); _elAudio.src = ''; } catch(_) {} }
}

async function autoPlayTTS(text) {
  if(!text || !CFG.elKey || !CFG.elVoice) { _onTTSDone(); return; }
  const clean = text
    .replace(/\*\*/g,'').replace(/\*/g,'').replace(/#{1,3} /g,'')
    .replace(/```[\s\S]*?```/g,'').replace(/`[^`]+`/g,'')
    .replace(/\n{3,}/g,' ').trim().slice(0, 500);
  if(!clean || clean.length < 3) { _onTTSDone(); return; }

  stopTTS();
  ttsAbort = new AbortController();

  const _playBlob = async (response) => {
    try {
      const blob = await response.blob();
      if(ttsAbort?.signal?.aborted) { _onTTSDone(); return; }
      const audio = _getAudio();
      ttsAudio = audio;
      const url = URL.createObjectURL(blob);
      audio.onended = () => { URL.revokeObjectURL(url); _onTTSDone(); };
      audio.onerror = () => { URL.revokeObjectURL(url); _onTTSDone(); };
      audio.src = url;
      audio.load();
      const p = audio.play();
      if(p) p.catch(() => _onTTSDone());
    } catch(_) { _onTTSDone(); }
  };

  const _playStream = async (response) => {
    try {
      const ms = new MediaSource();
      const audio = _getAudio();
      ttsAudio = audio;
      audio.onended = () => _onTTSDone();
      audio.onerror = () => _onTTSDone();
      audio.src = URL.createObjectURL(ms);
      ms.addEventListener('sourceopen', async () => {
        let sb;
        try { sb = ms.addSourceBuffer('audio/mpeg'); } catch(_) { _onTTSDone(); return; }
        const reader = response.body.getReader();
        const wait = () => sb.updating
          ? new Promise(r => sb.addEventListener('updateend', r, {once:true}))
          : Promise.resolve();
        try {
          while(true) {
            const {done, value} = await reader.read();
            if(ttsAbort?.signal?.aborted) { reader.cancel(); break; }
            if(done) { if(ms.readyState==='open') ms.endOfStream(); break; }
            await wait();
            if(ms.readyState==='open' && !sb.updating) sb.appendBuffer(value);
          }
        } catch(_) {}
      }, {once:true});
      audio.load();
      const p = audio.play();
      if(p) p.catch(() => _onTTSDone());
    } catch(_) { _onTTSDone(); }
  };

  try {
    const r = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${CFG.elVoice}/stream`, {
      method: 'POST',
      signal: ttsAbort.signal,
      headers: {'xi-api-key': CFG.elKey, 'content-type': 'application/json'},
      body: JSON.stringify({
        text: clean,
        model_id: 'eleven_flash_v2_5',
        voice_settings: {stability: 0.45, similarity_boost: 0.88, style: 0.15, use_speaker_boost: true},
        optimize_streaming_latency: 4
      })
    });
    if(!r.ok || ttsAbort?.signal?.aborted) { _onTTSDone(); return; }

    // iOS Safari: no MediaSource for audio → always use blob
    const useStream = !_isIOS && 'MediaSource' in window && MediaSource.isTypeSupported('audio/mpeg');
    if(useStream) await _playStream(r);
    else await _playBlob(r);

  } catch(e) {
    if(e?.name !== 'AbortError') console.warn('TTS:', e?.message);
    _onTTSDone();
  }
}

async function sendChat() {
  if(isGenerating) { showToast('⏳ Espera la respuesta anterior...'); return; }
  const inp = document.getElementById('chat-input');
  const text = inp.value.trim();
  if(!text && !pendingImageB64) { showToast('✏️ Escribe o usa el micrófono primero'); return; }
  inp.value = ''; inp.style.height = 'auto';
  // Build user message — include image if attached
  if(pendingImageB64) {
    const imgContent = [
      {type:'image', source:{type:'base64', media_type:pendingImageMime, data:pendingImageB64}},
      {type:'text', text: text || 'Analiza esta imagen.'}
    ];
    chatHistory.push({role:'user', content:imgContent});
    removeAttachedImage();
  } else {
    chatHistory.push({role:'user',content:text});
  }
  updateQuickChips();
  renderChatMessages();
  // Detect plan and show it immediately
  const plan = detectPlan(text);
  addThinkingBubble(plan.msg);
  isGenerating = true;
  // Safety: nunca dejar isGenerating pegado más de 90s
  const _safetyTimer = setTimeout(() => { if(isGenerating) { isGenerating = false; _resetSendBtn(); showToast('⚠️ Timeout — intenta de nuevo'); } }, 90000);
  const _origReset = _resetSendBtn.bind(null);
  const _origFinish = finishResponse;
  const btn = document.getElementById('send-btn');
  btn.classList.add('stop');
  btn.innerHTML = `<svg width="12" height="12" fill="currentColor"><rect width="12" height="12" rx="2"/></svg>`;
  // After a beat, update step to show action in progress
  setTimeout(() => {
    if(document.getElementById('thinking-bubble')) {
      updateThinkingStep(plan.msg || 'Leyendo el contexto y preparando la respuesta...');
    }
  }, 800);
  try {
    await runAgentLoop(chatHistory.slice(-30));
  } catch(e) {
    console.error('sendChat error:', e);
    showToast('⚠️ Error: ' + (e?.message || 'desconocido'));
    finishResponse('Tuve un problema con la conexión. Intenta de nuevo.');
  } finally {
    clearTimeout(_safetyTimer);
  }
}

let _accToolHtml = '';

async function runAgentLoop(messages, depth=0) {
  if(depth > 12) { finishResponse('Se alcanzó el máximo de pasos del agente.'); return; }
  const _sys = getSysPrompt(); const agentSys = activeAgent.sys ? _sys + '\n\nROL ACTIVO: ' + activeAgent.sys : _sys;
  const loopModel = activeAgent.model || CFG.model || 'gemini-3.5-flash';
  const loopTokens = CFG.maxTokens || 4096;
  const useProxy = !CFG.apiKey;
  const endpoint = useProxy ? '/api/chat' : 'https://api.anthropic.com/v1/messages';
  const headers = useProxy
    ? {'content-type':'application/json'}
    : {'x-api-key':CFG.apiKey,'anthropic-version':'2023-06-01','content-type':'application/json','anthropic-dangerous-direct-browser-access':'true'};
  let resp = await fetch(endpoint, {
    method:'POST',
    headers,
    body: JSON.stringify({model:loopModel,max_tokens:loopTokens,system:agentSys,tools:TOOLS_DEF,messages})
  });
  // Guard: if response isn't JSON (e.g. Vercel timeout HTML page), surface a clean error
  const rawText = await resp.text();
  let data;
  try { data = JSON.parse(rawText); }
  catch(_) {
    const hint = resp.status === 504 ? 'La respuesta tardó demasiado. Intenta de nuevo.' : 'Tuve un problema al conectarme. Intenta de nuevo en un momento.';
    finishResponse(hint); return;
  }

  // Credit guard helper — switch to cheapest model, strip tools, trim history
  const _creditFallback = async (label) => {
    updateThinkingStep(`⚠️ ${label} Cambiando a modo ahorro...`);
    const trimmed = messages.slice(-3);
    const fr = await fetch(endpoint, {
      method:'POST', headers,
      body: JSON.stringify({model:'gemini-2.0-flash', max_tokens:512, system:agentSys, messages:trimmed})
    });
    return fr.json();
  };

  // Guard 1: raw API error shape
  if(!data.content) {
    const errMsg = data.error?.message || JSON.stringify(data);
    if(errMsg.includes('can only afford') || errMsg.includes('credits') || errMsg.includes('afford')) {
      data = await _creditFallback('Créditos insuficientes.');
    } else if(errMsg.includes('thought_signature')) {
      // Gemini thinking model con tools: reintentar sin thinking
      updateThinkingStep('♻️ Ajustando modelo para herramientas...');
      const fr = await fetch(endpoint, {
        method:'POST', headers,
        body: JSON.stringify({model:loopModel, max_tokens:loopTokens, system:agentSys, tools:TOOLS_DEF, messages, thinkingConfig:{thinkingBudget:0}})
      });
      data = await fr.json();
    }
  }
  // Guard 2: proxy wraps error as ⚠️ text block — also triggers here
  if(data.content) {
    const _t = data.content.find(c=>c.type==='text')?.text || '';
    if(_t.includes('can only afford') || (_t.startsWith('⚠️') && (_t.includes('tokens') || _t.includes('credits')))) {
      data = await _creditFallback('Créditos insuficientes.');
    } else if(_t.includes('thought_signature')) {
      // Proxy devolvió el error de Gemini como texto: reintentar sin thinking
      updateThinkingStep('♻️ Ajustando modelo para herramientas...');
      const fr = await fetch(endpoint, {
        method:'POST', headers,
        body: JSON.stringify({model:loopModel, max_tokens:loopTokens, system:agentSys, tools:TOOLS_DEF, messages, thinkingConfig:{thinkingBudget:0}})
      });
      data = await fr.json();
    }
  }
  if(!data.content) { finishResponse('Tuve un problema procesando tu mensaje. Intenta de nuevo.'); return; }
  if(data.stop_reason === 'tool_use') {
    const textBlocks = data.content.filter(c=>c.type==='text');
    const toolBlocks = data.content.filter(c=>c.type==='tool_use');
    let toolHtml = '';
    if(textBlocks.length) toolHtml += `<div style="margin-bottom:10px">${formatMd(textBlocks.map(t=>t.text).join('\n'))}</div>`;
    const toolResults = [];
    const toolLabels = {
      generate_image:'✨ Generando imagen con Google Nano Banana 2...',
      generate_video:'🎬 Generando video con Google Veo 3 — puede tomar 1-2 min...',
      video_job_status:'⏳ Verificando estado del video en Google Cloud...',
      check_quota:'☁️ Consultando cuota de Google Cloud...',
      deploy_html_site:'🚀 Construyendo el sitio y publicándolo en Vercel...',
      deploy_site:'🚀 Publicando el sitio en Vercel...',
      elevenlabs_speak:'🎙️ Sintetizando la voz con ElevenLabs...',
      speak_text:'🎙️ Preparando el audio con la voz de Victor...',
      get_data:'📊 Consultando los datos del sistema...',
      log_activity:'⏱️ Registrando la actividad en el tracker...',
      trigger_n8n:'⚙️ Ejecutando la automatización en n8n...',
      vscode_command:'💻 Preparando las instrucciones de código...',
      generate_image:'🎨 Construyendo el prompt y generando la imagen...',
      generate_video:'🎬 Preparando el concepto y generando el clip...',
      preset_video:'🎬 Aplicando el preset cinematográfico al video...',
      marketing_studio_video:'📣 El estudio de marketing arma el video comercial...',
      soul_char_gen:'🎭 Personalizando con el personaje Soul seleccionado...',
      search_web:'🔍 Buscando en internet para darte la información más fresca...',
      read_url:'🌐 Leyendo la página para extraer la información relevante...',
      create_image:'🖼️ Generando la imagen con el modelo seleccionado...',
      synthesize_voice:'🎙️ Sintetizando la voz — preparando el audio...',
      sound_generation:'🎵 Generando el sonido o música con IA...',
    };
    for(const tb of toolBlocks) {
      updateThinkingStep(toolLabels[tb.name] || `🔧 Ejecutando ${tb.name.replace(/_/g,' ')}...`);
      const result = await executeTool(tb.name, tb.input);
      toolHtml += renderToolUse(tb.name, tb.input, result);
      // Truncate huge tool results (e.g. HTML) to avoid token overflow
      const resultStr = JSON.stringify(result);
      const safeResult = resultStr.length > 2000
        ? JSON.stringify({...result, html:undefined, warning: result.warning||'(resultado truncado — muy largo)', _truncated:true})
        : resultStr;
      toolResults.push({type:'tool_result',tool_use_id:tb.id,content:safeResult});
    }
    _accToolHtml += toolHtml;
    const bubble = document.getElementById('thinking-bubble');
    if(bubble) bubble.querySelector('.bub').innerHTML = _accToolHtml + `<div class="gen-loading" style="margin-top:8px"><div class="sp-dots" style="margin:0"><span></span><span></span><span></span></div>Preparando respuesta...</div>`;
    const newMessages = [...messages, {role:'assistant',content:data.content}, {role:'user',content:toolResults}];
    await runAgentLoop(newMessages, depth+1);
  } else {
    const textContent = data.content.find(c=>c.type==='text');
    const text = textContent?.text || '';
    finishResponse(text, _accToolHtml);
    _accToolHtml = '';
  }
}

function simulateResponse(text) { /* deprecated — proxy handles all chat */ }

function _resetSendBtn() {
  isGenerating = false;
  const btn = document.getElementById('send-btn');
  if(!btn) return;
  btn.classList.remove('stop');
  btn.innerHTML = `<svg width="16" height="16" fill="none"><path d="M8 14V3M3 8l5-5 5 5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
}

function finishResponse(content, toolHtml='') {
  lastAiText = content;
  const tb = document.getElementById('thinking-bubble');
  if(tb) tb.remove();
  const hasText = typeof content === 'string' && content.trim();
  const hasTools = toolHtml && toolHtml.trim();
  const isError = hasText && (content.startsWith('⚠️') || content.startsWith('Error'));
  const msgs = document.getElementById('chat-msgs');

  // ── ERROR: transient bubble, not saved ──
  if(isError) {
    localStorage.setItem('vib-chat', JSON.stringify(chatHistory.slice(-40)));
    const div = document.createElement('div');
    div.className = 'ma';
    div.innerHTML = `<div class="ma-hd"><div class="av"><svg width="18" height="18" fill="none" viewBox="0 0 18 18"><path d="M5.5 10.5C3.8 9.7 3 8.5 3 7 3 5.2 4.5 4 6.5 4c.8 0 1.5.2 2 .6.5-.4 1.2-.6 2-.6C12.5 4 14 5.2 14 7c0 1.5-.8 2.7-2.5 3.5" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/><path d="M5.5 10.5c-.6 1-.6 2.1 0 3C6.3 14.6 7.5 15 9 15s2.7-.4 3.5-1.5c.6-.9.6-2 0-3" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/><circle cx="9" cy="9" r="1.8" fill="#FFAA17"/></svg></div><span style="font-size:13px;font-weight:600">Victor IA Brain</span></div><div class="bub" style="border-color:rgba(239,68,68,.25)">${formatMd(content)}<br><span onclick="this.closest('.ma').remove()" style="font-size:11px;color:var(--t3);cursor:pointer;margin-top:8px;display:inline-block">✕ Cerrar</span></div>`;
    if(msgs) { msgs.appendChild(div); msgs.scrollTop = msgs.scrollHeight; }
    _resetSendBtn(); return;
  }

  // ── SAVE TO HISTORY ──
  if(hasText) chatHistory.push({role:'assistant', content});
  else if(hasTools) chatHistory.push({role:'assistant', content:'[herramientas ejecutadas]'});
  localStorage.setItem('vib-chat', JSON.stringify(chatHistory.slice(-40)));
  updateQuickChips();

  // ── BUILD BUBBLE (streaming) ──
  const div = document.createElement('div');
  div.className = 'ma';
  const label = getModelLabel();
  div.innerHTML = `
    <div class="ma-hd">
      <div class="av"><svg width="18" height="18" fill="none" viewBox="0 0 18 18"><path d="M5.5 10.5C3.8 9.7 3 8.5 3 7 3 5.2 4.5 4 6.5 4c.8 0 1.5.2 2 .6.5-.4 1.2-.6 2-.6C12.5 4 14 5.2 14 7c0 1.5-.8 2.7-2.5 3.5" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/><path d="M5.5 10.5c-.6 1-.6 2.1 0 3C6.3 14.6 7.5 15 9 15s2.7-.4 3.5-1.5c.6-.9.6-2 0-3" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/><circle cx="9" cy="9" r="1.8" fill="#FFAA17"/></svg></div>
      <span style="font-size:13px;font-weight:600">${activeAgent.name||'Victor IA Brain'}</span>
      <span class="atag">${label}</span>
    </div>
    <div class="bub" id="resp-bub-${Date.now()}">${hasTools ? toolHtml + (hasText?'<div style="margin-top:8px"></div>':'') : ''}</div>
  `;
  if(msgs) { msgs.appendChild(div); msgs.scrollTop = msgs.scrollHeight; }

  const bub = div.querySelector('.bub');
  if(hasText && bub) {
    streamText(bub, content, () => {
      _resetSendBtn();
      if(CFG.autoTTS) autoPlayTTS(content);
      else _onTTSDone(); // sin TTS → reactiva mic directamente
    });
  } else {
    _resetSendBtn();
    if(CFG.autoTTS && hasText) autoPlayTTS(content);
    else _onTTSDone();
  }
}

function rateResponse(rowId, stars, type, agentId) {
  // Highlight stars
  const row = document.getElementById(rowId);
  if(!row) return;
  row.querySelectorAll('.star').forEach((s,i) => {
    s.classList.toggle('on', i < stars);
    s.onclick = null; // Prevent re-rating
  });
  row.querySelector('span').textContent = stars >= 4 ? '¡Excelente!' : stars >= 3 ? '¡Gracias!' : 'Registrado';
  // Save rating
  const entry = { id: rowId, ts: new Date().toISOString(), stars, type, agentId, preview: lastAiText.slice(0,100) };
  RATINGS.unshift(entry);
  if(RATINGS.length > 200) RATINGS.length = 200;
  localStorage.setItem('vib-ratings', JSON.stringify(RATINGS));
  // Sync to n8n if configured
  if(CFG.n8nUrl) {
    fetch(CFG.n8nUrl+'/rating', {method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({...entry,source:'brain-tracker'})}).catch(()=>{});
  }
}

function clearChat() {
  chatHistory = [];
  localStorage.removeItem('vib-chat');
  renderChatMessages();
  updateQuickChips();
}

// ═══════════════════════════ VOICE STUDIO ═══════════════════════════
function vsTab(tab) {
  ['tts','voices'].forEach(t => {
    document.getElementById('vs-tab-'+t).classList.toggle('on', t===tab);
    document.getElementById('vs-pane-'+t).style.display = t===tab ? '' : 'none';
  });
  if(tab==='voices') loadVoiceLibrary();
}

async function loadVoiceLibrary() {
  const el = document.getElementById('vs-voices-list');
  el.innerHTML = '<div style="font-size:13px;color:var(--t2);text-align:center;padding:24px">Cargando voces...</div>';
  try {
    const resp = await fetch('https://api.elevenlabs.io/v1/voices',{headers:{'xi-api-key':CFG.elKey}});
    const data = await resp.json();
    const voices = data.voices || [];
    el.innerHTML = voices.map(v=>`
      <div onclick="document.getElementById('vs-voice-sel').value='${v.voice_id}';vsTab('tts')"
           style="display:flex;align-items:center;gap:10px;padding:10px;border:1px solid var(--b);border-radius:10px;margin-bottom:6px;cursor:pointer;background:var(--bg2)">
        <div style="flex:1">
          <div style="font-size:14px;font-weight:600">${v.name}</div>
          <div style="font-size:11px;color:var(--t3)">${v.labels?.accent||''} ${v.labels?.gender||''} ${v.labels?.use_case||''}</div>
        </div>
        <div style="font-size:11px;color:var(--t3)">${v.category==='cloned'?'🎯 Custom':'📚 Library'}</div>
      </div>`).join('');
  } catch(e) {
    el.innerHTML = `<div style="font-size:13px;color:var(--t3);text-align:center;padding:24px">Error: ${e.message}</div>`;
  }
}

async function synthesizeVoice() {
  const text = document.getElementById('el-text').value.trim() || lastAiText;
  if(!text) { showToast('Escribe el texto a sintetizar'); return; }
  const voiceId = document.getElementById('vs-voice-sel')?.value || CFG.elVoice;
  const modelId = document.getElementById('vs-model-sel')?.value || 'eleven_multilingual_v2';
  try {
    const resp = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${voiceId}`, {
      method:'POST',
      headers:{'xi-api-key':CFG.elKey,'content-type':'application/json'},
      body:JSON.stringify({text,model_id:modelId,voice_settings:{stability:0.5,similarity_boost:0.85}})
    });
    if(!resp.ok) {
      const err = await resp.json().catch(()=>({detail:'Error desconocido'}));
      showToast(`❌ ElevenLabs: ${err.detail?.message || err.detail || resp.status}`);
      return;
    }
    const blob = await resp.blob();
    const url = URL.createObjectURL(blob);
    const audio = document.getElementById('el-audio');
    audio.src = url; audio.style.display = 'block'; audio.play();
  } catch(e) {
    showToast('❌ TTS: ' + e.message);
  }
}

function synthesizeLastResponse() {
  if(!lastAiText) { showToast('No hay respuesta reciente'); return; }
  const cleanText = lastAiText.replace(/\*\*/g,'').replace(/\*/g,'').replace(/```[\s\S]*?```/g,'(código)').replace(/`[^`]+`/g,'').substring(0,500);
  document.getElementById('el-text').value = cleanText;
}

async function speakLastResponse() {
  if(!lastAiText) return;
  autoPlayTTS(lastAiText);
}

// ═══════════════════════════ HF CATALOG DATA ═══════════════════════════
const HF_CATALOG = {
  cinematic_presets: [
    {id:'930f4c3a-7bdd-4e59-b1a4-0b33500cf992',name:'BASEBALL GAME',cat:'sports',preview:'https://cdn.higgsfield.ai/job_set_chain_preset/295e5dd3-e8ba-4ebc-b3ca-4a6f063c010e.mp4',desc:'Broadcast shot en estadio — persona en jersey del equipo, momento viral capturado en TV en vivo.'},
    {id:'c292001b-68e6-41af-a3a7-4177fef263e9',name:'DRIFT RACING',cat:'sports',preview:'https://cdn.higgsfield.ai/job_set_chain_preset/66f59e18-c35f-4ca2-acae-158141213f68.mp4',desc:'Tokyo night street racing — drift y donut alrededor del personaje, grano de film 35mm, reveal épico.'},
    {id:'8a19459d-5e0f-47ec-8003-871161c0133b',name:'FOOTBALL INVADER',cat:'sports',preview:'https://cdn.higgsfield.ai/job_set_chain_preset/ca90cccc-a4f8-4c1a-8cc1-fb8ba4ee33ba.mp4',desc:'Espectador invade la cancha, esquiva seguridad y llega al centro — todo en una toma telefoto.'},
    {id:'52739b22-47cc-478a-8d3c-23384f45c05a',name:'FINAL SERVE',cat:'sports',preview:'https://cdn.higgsfield.ai/job_set_chain_preset/29c97fb9-001d-412b-b053-e2954d372fc4.mp4',desc:'Final de tenis, punto de partido — agotamiento, emoción, multitud en erupción.'},
    {id:'962adc42-bcba-470d-af48-c13c76b0dca9',name:'GOLF MAJOR',cat:'sports',preview:'https://cdn.higgsfield.ai/job_set_chain_preset/d0d57df6-ce6a-462c-b8ed-d54d385529aa.mp4',desc:'Broadcast golf major — iron shot cae directo al hoyo, reacción de incredulidad silenciosa.'},
    {id:'61b0d099-580f-4739-93f0-457e6f38da24',name:'RACE TRACK',cat:'sports',preview:'https://cdn.higgsfield.ai/job_set_chain_preset/825bfcb9-ebd4-40fe-b76e-2a2242233cae.mp4',desc:'Selfie caminata en circuito de carreras — coches pasan a toda velocidad, pelo y ropa agitándose.'},
    {id:'b1335ed5-1829-47aa-8c7f-e4453f8e8f09',name:'RACE WINNER',cat:'sports',preview:'https://cdn.higgsfield.ai/job_set_chain_preset/faadbb7c-4564-4526-ba66-c68f4496ca38.mp4',desc:'Montaje de carrera nocturna en film — piloto sale del cockpit y levanta el casco en slow motion.'},
    {id:'041d6c59-6b86-4b7c-9969-3a21e68ce3b2',name:'ANDROID ASSEMBLE',cat:'scifi',preview:'https://cdn.higgsfield.ai/job_set_chain_preset/213a4bf6-5d28-475c-abf4-2f762c6b5eda.mp4',desc:'Partes de robot vuelan y se ensamblan — la cabeza encaja al final, plano final en personaje.'},
    {id:'76be2b87-7917-4171-919a-07c117557ce4',name:'STORM GIANT',cat:'scifi',preview:'https://cdn.higgsfield.ai/job_set_chain_preset/df9f86f6-90c8-4aa9-bbd8-4bcbfecf15c1.mp4',desc:'Apertura blockbuster — gigante emerge de nubes tormentosas y desvía un jet con chasquido.'},
    {id:'7335f08f-5f16-4f8c-85a3-4de5ff05e3c3',name:'ORBITAL PRESENCE',cat:'scifi',preview:'https://cdn.higgsfield.ai/job_set_chain_preset/7ac97056-6a49-4951-8ac8-b5aeeb1911df.mp4',desc:'Escenas satelitales cinemáticas — escala orbital con presencia humana íntima.'},
    {id:'9f2af35c-0b16-4cc9-860b-656e41403948',name:'FREE FALL',cat:'scifi',preview:'https://cdn.higgsfield.ai/job_set_chain_preset/961a9bb1-3233-47b3-9642-6f205a2482b1.mp4',desc:'Android cae desde rascacielos cyberpunk — partes mecanizadas encajando en caída libre.'},
    {id:'5bbf4a3f-e252-4c3b-84f4-29ce3fb88188',name:'KUNG FU HIT',cat:'action',preview:'https://cdn.higgsfield.ai/job_set_chain_preset/ac4c4a54-4b38-4796-bf0a-0fb91a4537ec.mp4',desc:'Combate CGI en dojo — golpe maestro en slow-motion, copias de energía sólida.'},
    {id:'cb116576-dba5-4306-920c-d0d951fe214d',name:'RED THREAD',cat:'action',preview:'https://cdn.higgsfield.ai/job_set_chain_preset/ccad0ef8-017c-49a2-9e08-9eb7eb819ecb.mp4',desc:'Menú cinemático oscuro — figura con katana realiza secuencia wuxia entre hilos rojos.'},
    {id:'d4b067de-0200-490b-a44c-e9c8edac35a0',name:'2000S PAPARAZZI',cat:'celebrity',preview:'https://cdn.higgsfield.ai/job_set_chain_preset/f8f1c41c-e872-49fc-a0b4-2e79474bdd7c.mp4',desc:'Clip VHS paparazzi Y2K — celebridad en tee y jeans sale de hotel luxury con cámaras destellando.'},
    {id:'d8b437dd-7b5c-4b42-9669-8ec6b24f48d8',name:'CANDID PAPARAZZI',cat:'celebrity',preview:'https://cdn.higgsfield.ai/job_set_chain_preset/8361e0d6-24ac-468f-9723-485eaa6438f7.mp4',desc:'K-pop airport paparazzi — ídolo en streetwear Y2K caminando por aeropuerto.'},
    {id:'66eb1fd6-d795-45c2-babd-a4731180896a',name:'RED CARPET',cat:'celebrity',preview:'https://cdn.higgsfield.ai/job_set_chain_preset/6ccb03fb-ec59-46bd-a3a3-5cdb591807cc.mp4',desc:'Red carpet coreano en vivo — celebridad posa para fotógrafos con cámara handheld.'},
    {id:'94d1e8c6-6efd-4a8b-9dd6-014286918e26',name:'SUMMER HAZE',cat:'lifestyle',preview:'https://cdn.higgsfield.ai/job_set_chain_preset/fa2808ae-4e1c-4a08-a408-7c58c933c383.mp4',desc:'Home movie lomo soñador — 6 tomas pasteles con leaks de luz y grano de film suave.'},
    {id:'a8deccdb-0e45-4475-a274-e8639da6fedd',name:'TUSCAN YOGA',cat:'lifestyle',preview:'https://cdn.higgsfield.ai/job_set_chain_preset/a86b62ab-8333-4642-8a7c-57f61e1b5e70.mp4',desc:'Sesión yoga en Toscana — colinas y luz dorada suave.'},
    {id:'70d7a995-7864-4776-b616-cc1590c02dab',name:'ZOMBIE DANCE',cat:'action',preview:'https://cdn.higgsfield.ai/job_set_chain_preset/af1a203b-585a-4494-bd8a-8da198a8fd1b.mp4',desc:'Calle post-apocalíptica — personaje desfila entre zombies con energía de pasarela.'},
    {id:'3641ba08-5363-4591-bea9-75ee0eca958d',name:'NIGHTLINE',cat:'gaming',preview:'https://cdn.higgsfield.ai/job_set_chain_preset/53615248-31fe-450f-bebd-4d740de8b077.mp4',desc:'Pantalla retro cyberpunk noir — personaje en traje latex en guardia y saca cuchillo.'},
    {id:'df34e6ce-188e-441c-823b-69d2dd494738',name:'NEON CITY',cat:'gaming',preview:'https://cdn.higgsfield.ai/job_set_chain_preset/b7e6c6d9-3c5b-4e98-bf6e-6df3ab0d9038.mp4',desc:'Portada juego de acción retro — personaje steampunk en calles neón mojadas de noche.'},
    {id:'795ddabf-0d67-4e05-b900-b458178daf2b',name:'SOUL FIGHTER',cat:'gaming',preview:'https://cdn.higgsfield.ai/job_set_chain_preset/5e2c86ff-e26b-4876-b9da-f210d9365bd6.mp4',desc:'Pantalla de carga fighting game retro — artes marciales contra skyline neón, paleta plata-azul.'},
    {id:'eb9ceaab-1dca-4d4c-8d97-b58c1a4bc51e',name:'APEX HUNTER',cat:'gaming',preview:'https://cdn.higgsfield.ai/job_set_chain_preset/7ffeba87-e495-49d7-95c4-94baa527b7d4.mp4',desc:'Portada racing game retro — personaje en moto futurista con llamas azules en carretera nocturna.'},
    {id:'24bae836-2c4a-48e0-89b6-49fcc0b21612',name:'IN THE DARK',cat:'gaming',preview:'https://cdn.higgsfield.ai/job_set_chain_preset/b39158f2-75c2-4077-b102-54fd6b257008.mp4',desc:'Pantalla survival-horror 2000s — personaje con linterna en bosque nocturno.'},
    {id:'3c00b5c4-23fb-481c-b284-1dda6b2bc814',name:'EXIT THE DREAM',cat:'gaming',preview:'https://cdn.higgsfield.ai/job_set_chain_preset/2129386d-baca-4cef-89f9-2dc528d56d06.mp4',desc:'Screenshot PS1 survival-horror — personaje low-poly en mansión encantada con scanlines CRT.'},
    {id:'7741be0f-18f3-4504-88bc-cbac4ac38fd2',name:'ENDING FAIRY',cat:'kpop',preview:'https://cdn.higgsfield.ai/job_set_chain_preset/9943503b-3ea5-4596-860b-f11882fb25d3.mp4',desc:'K-pop ending fairy — ídolo en pose final de baile, sonriendo a cámara con confeti.'},
    {id:'b03ef7bd-2006-49ea-bab7-41be2ea27210',name:'FAN MEETING',cat:'kpop',preview:'https://cdn.higgsfield.ai/job_set_chain_preset/cb8b62f0-a718-4da2-b74b-6a7bb6474897.mp4',desc:'Fansign event K-pop — ídolo haciendo bunny heart mientras habla con fan.'},
    {id:'f1821f84-945b-4cd1-9085-1f479db0028e',name:'DROWN IN MUSIC',cat:'kpop',preview:'https://cdn.higgsfield.ai/job_set_chain_preset/eed7bff5-6cd5-42cd-b485-3566e01a57d5.mp4',desc:'B&W persona con audífonos, fondos de patrones vibrantes en ritmo de zine.'},
    {id:'0b8cb55f-1475-4229-a8ce-974a8f369f2f',name:'NIGHT VISION',cat:'action',preview:'https://cdn.higgsfield.ai/job_set_chain_preset/16585e82-1f2b-44e5-a04a-8e5d7bf04cc0.mp4',desc:'Toma night-vision verde monocromática — persona en jacket de cuero entra al frame y revisa la cámara.'},
    {id:'f58ed219-84e8-4edc-ac72-a2b63c2af357',name:'OFFICE CCTV',cat:'action',preview:'https://cdn.higgsfield.ai/job_set_chain_preset/5e16a9e6-88e1-420f-a9c3-afac13725dbd.mp4',desc:'CCTV de oficina degradado — trabajador lanza monitor CRT por la ventana con glitches de timestamp.'},
    {id:'6372c588-7ace-48e9-ad4c-6565c2d2f817',name:'CGI BREAKDOWN',cat:'scifi',preview:'https://cdn.higgsfield.ai/job_set_chain_preset/fa7e65cc-2a2c-402b-9bc6-1cf31fa88f37.mp4',desc:'Reveal CGI breakdown — de wireframe a beauty pass, turntable camera, visual pulido final.'},
    {id:'5a77643c-b6cc-4efd-bdc6-ab8ff48dfa82',name:'3D RENDER',cat:'scifi',preview:'https://cdn.higgsfield.ai/job_set_chain_preset/c875b486-cc20-469b-a988-b29ff71feeac.mp4',desc:'Reveal software 3D limpio — cámara orbitando modelo hiper-detallado con luces rotativas.'},
    {id:'a5461de5-2eaa-4f9c-99e9-7482aeb0ca1c',name:'BLUE DEPTH',cat:'lifestyle',preview:'https://cdn.higgsfield.ai/job_set_chain_preset/87300395-dd9e-4413-b444-e969eca5a592.mp4',desc:'Escena acuario oscuro y frío — navy profundo, peces flotando, estética cámara digital 2000s.'},
    {id:'98b8058a-7373-4526-8e34-2ac3b41ed98c',name:'DRAGON FANTASY',cat:'scifi',preview:'https://cdn.higgsfield.ai/job_set_chain_preset/cbd2502b-80fe-42bc-a628-6e6fec8df538.mp4',desc:'RPG bajo-poli retro — personaje comanda dragón serpiente blanco, paleta lavanda soñadora.'}
  ],
  superhero_presets: [
    {id:'82300047-7829-427d-8895-dd3167c35570',name:'Casual Monster Slayer',preview:'https://cdn.higgsfield.ai/superhero-gen-preset/43c9d9da-c9dc-477b-bcd4-c680f6e4353b.mp4'},
    {id:'98a36358-13ca-48cb-aff2-6fa109e8b959',name:'Wrestle',preview:'https://cdn.higgsfield.ai/superhero-gen-preset/2271a7fe-ff32-4543-a270-189a36f8434e.mp4'},
    {id:'932074e2-a067-41d1-ac23-22a227af895c',name:'Magic Spell',preview:'https://cdn.higgsfield.ai/superhero-gen-preset/3ee48cb6-8f34-4f5a-aea9-f3ff467eb0a8.mp4'},
    {id:'75e5ef04-f395-4f45-ae29-885fb7386327',name:'Animal Chase',preview:'https://cdn.higgsfield.ai/superhero-gen-preset/1ef5a633-215c-459c-92c1-20a186b03be6.mp4'},
    {id:'37ff659c-3345-491f-ace1-36b8215187da',name:'Earth Zoom Out',preview:'https://cdn.higgsfield.ai/superhero-gen-preset/5b5cf127-8992-457f-8828-dfeb76603556.mp4'},
    {id:'f7561a2d-7556-4aed-b21d-2ff07a28326a',name:'Earth Zoom In',preview:'https://cdn.higgsfield.ai/superhero-gen-preset/548bd523-4c5e-4a2d-a0d0-e72a0ca90380.mp4'},
    {id:'624f244f-e824-4935-bb5c-6b439e506a40',name:'Arena Zero',preview:'https://cdn.higgsfield.ai/superhero-gen-preset/0c6cd833-d2e3-41a1-bf88-a6d1b4a82060.mp4'},
    {id:'42de355b-5c42-438e-9ea4-8ef13abe3e14',name:'Superfast Flight',preview:'https://cdn.higgsfield.ai/superhero-gen-preset/f3b95333-a0da-4317-9abe-69986aef299c.mp4'},
    {id:'b6556d8b-65be-429c-9dbe-c0defaa96a7e',name:'Disintegration',preview:'https://cdn.higgsfield.ai/superhero-gen-preset/1490876d-9651-4ad8-9b8d-6989e3f7b76d.mp4'},
    {id:'88fcca71-4430-4324-851b-b061a8e134bc',name:'Sword and Sorcery',preview:'https://cdn.higgsfield.ai/superhero-gen-preset/623240ae-8805-422b-b692-ef1df30c84ab.mp4'},
    {id:'732ba983-3477-4814-8eb5-36bd79aea849',name:'Still World',preview:'https://cdn.higgsfield.ai/superhero-gen-preset/9a53dca8-6e11-4cd7-85c5-065b8d86badc.mp4'},
    {id:'547c86fc-46cd-4563-89e6-9244fb0e4119',name:'Face Punch',preview:'https://cdn.higgsfield.ai/superhero-gen-preset/4c490279-bcbe-4dd6-9e22-281a3bf9c84a.mp4'},
    {id:'f2fb7796-d699-4c82-a002-e22a50d6e599',name:'Animal Ride',preview:'https://cdn.higgsfield.ai/superhero-gen-preset/484dbd49-519c-47a2-8f4b-b45000fd3ba0.mp4'},
    {id:'98470c0d-2851-4d55-afc2-776106138d38',name:'Pet Transformation',preview:'https://cdn.higgsfield.ai/superhero-gen-preset/ba13b36e-a8c7-4cc8-9a66-67600782abd4.mp4'}
  ],
  marketing_formats: [
    {slug:'ugc',name:'UGC',icon:'📱',desc:'Redes sociales realistas'},
    {slug:'tutorial',name:'Tutorial',icon:'📖',desc:'Paso a paso'},
    {slug:'ugc_unboxing',name:'Unboxing',icon:'📦',desc:'High-quality unboxing'},
    {slug:'hyper_motion',name:'Hyper Motion',icon:'⚡',desc:'Destaca tu producto'},
    {slug:'product_review',name:'Review',icon:'⭐',desc:'Reseña auténtica'},
    {slug:'tv_spot',name:'TV Spot',icon:'📺',desc:'Historias amplificadas'},
    {slug:'wild_card',name:'Wild Card',icon:'🃏',desc:'Idea creativa única'},
    {slug:'ugc_virtual_try_on',name:'Try On UGC',icon:'👗',desc:'Prueba antes de comprar'},
    {slug:'virtual_try_on',name:'Pro Try On',icon:'✨',desc:'Try-on avanzado'}
  ],
  hooks: [
    {id:'3d45fb46-254f-4c83-9685-8e3d28945a67',name:'Product Hit',type:'stunt',desc:'Objeto vuela al frame, golpea al sujeto, pivote al producto.'},
    {id:'75b6d501-be0e-4416-a7ed-52f04f180574',name:'Spicy',type:'subtle',desc:'Close-up de clavícula, sube lentamente a reveal de maquillaje impecable.'},
    {id:'26cac2dd-99cb-4818-a678-509b0dab2c32',name:'Interview',type:'subtle',desc:'Entrevistador, confusión, pivot natural al producto.'},
    {id:'d50eb41c-fcfa-4f4d-93aa-473cdc6bc3b2',name:'Random Mic',type:'stunt',desc:'Objeto absurdo cae al azar, usado inmediatamente como micrófono para review.'},
    {id:'8101cd3e-3cc9-4607-a171-3582daa2f6ee',name:'Product Crash',type:'subtle',desc:'Producto cae y se destruye, caos; escena limpia con review calmada.'},
    {id:'31976cc7-e597-4be2-9753-4a80153b0cc7',name:'Blizzard',type:'stunt',desc:'Blizzard imposible en interiores — el producto permanece intacto.'},
    {id:'2db84ed8-7082-4981-9c9c-9d61b3c28668',name:'Camera Bump',type:'subtle',desc:'Operador choca con persona, recuperación natural hacia el producto.'},
    {id:'5443eff1-d940-4ad3-9413-957bb048a6b0',name:'Product Dodge',type:'stunt',desc:'Producto vuela a la cara, persona esquiva y lo toma para review.'},
    {id:'ec9fdf99-314d-480d-a656-10d9861341e7',name:'Epic Fail',type:'subtle',desc:'Backflip fallido → review inmplacable sin pausa.'}
  ],
  settings: [
    {id:'b8368076-35eb-4045-b33b-74b2646d9863',name:'Bedroom',type:'realistic'},
    {id:'10f47b85-abd7-4899-b6b6-91ff2969d3bf',name:'Nature',type:'realistic'},
    {id:'6bfbe372-e50a-4900-adee-d4cbd0db8a2f',name:'Gym',type:'realistic'},
    {id:'189fa1ac-1fdc-44f4-bdea-8804a76f0659',name:'Bathroom',type:'realistic'},
    {id:'a0eb0be9-f0ff-4aee-9dee-69d9fd20110a',name:'Kitchen',type:'realistic'},
    {id:'fdfa032c-801f-4602-8dfd-1162b0f8c9c9',name:'In Car',type:'realistic'},
    {id:'8c95f9ba-5849-44b1-82d0-9f6b33240758',name:'Street',type:'realistic'},
    {id:'d39dda10-643c-44e2-bfc8-2451dddde7d9',name:'Office',type:'realistic'},
    {id:'b03705e5-bbed-4d83-8d29-3bc2101cd14f',name:'Airplane Wing',type:'unrealistic'},
    {id:'3cf2164e-ffac-4867-9c43-1d673a5cb28a',name:'Rooftop',type:'unrealistic'},
    {id:'e99c2ee8-3c4a-4697-9a58-908e73c9ad38',name:'Volcano Rim',type:'unrealistic'},
    {id:'f495493f-0251-4bd7-afc0-90bc6a862e04',name:'Tiny Reviewer',type:'unrealistic'},
    {id:'d6992aea-4521-4606-9e4f-8c766e12622c',name:'Car Roof',type:'unrealistic'},
    {id:'71f61bb0-dfd9-459b-a220-0dd468b977d5',name:'Train Surf',type:'unrealistic'}
  ],
  soul_characters: [
    {id:'73ba3c9a-49fe-4280-a678-332c0e6f8157',name:'Surreal Self',thumb:'https://d2ol7oe51mr4n9.cloudfront.net/user_2xDKzgUHSbZ2WsUfnTEP222ovTJ/df5c0750-35ef-44a2-9467-9c5dcd0d2417.jpg'},
    {id:'2f753109-dbb5-4858-b18f-584050fa6b99',name:'Abigail',thumb:'https://d2ol7oe51mr4n9.cloudfront.net/user_2xDKzgUHSbZ2WsUfnTEP222ovTJ/08c4810f-3155-45d0-a47c-9ab7a7cb9a1c.webp'},
    {id:'3f3d8111-ddec-4e5f-b0c6-ac4b88b69f19',name:'Giselle',thumb:'https://d2ol7oe51mr4n9.cloudfront.net/user_2xDKzgUHSbZ2WsUfnTEP222ovTJ/08f315c3-747e-4862-9c2a-52bd042e50fc.webp'},
    {id:'ea26728c-7a2b-48e3-a2a1-4c98dc16871e',name:'Carlos',thumb:'https://d2ol7oe51mr4n9.cloudfront.net/user_2xDKzgUHSbZ2WsUfnTEP222ovTJ/01e58cd5-8f80-4822-a3cd-466b39a94c8c.webp'},
    {id:'292b9d4e-a14e-4ae8-ab21-71a65a6d92b1',name:'Mary',thumb:'https://d2ol7oe51mr4n9.cloudfront.net/user_2xDKzgUHSbZ2WsUfnTEP222ovTJ/0139eef0-c496-431a-8c47-ecd0bdd94543.webp'}
  ],
  reference_elements: [
    {id:'89cc6cbb-bee9-4187-91fd-94e93aca27ab',name:'Luis',cat:'character',desc:'CEO mexicano 45a, 1.85m, ultra-luxury',thumb:'https://d2ol7oe51mr4n9.cloudfront.net/user_2xDKzgUHSbZ2WsUfnTEP222ovTJ/6c4fb64e-c970-4ae9-b5ca-6f954547cb5a.webp'},
    {id:'686435f1-2495-4f4e-811a-f703d70b31dd',name:'Mary',cat:'character',desc:'Profesional elegante, alta moda real estate',thumb:'https://d2ol7oe51mr4n9.cloudfront.net/user_2xDKzgUHSbZ2WsUfnTEP222ovTJ/94069fd6-3724-47e3-b064-0fc0e6a44fc7.png'},
    {id:'69746d67-9d7d-47b4-bc23-081e7c9be84e',name:'Quiet-Grace',cat:'character',desc:'Personaje femenino sutil y elegante',thumb:'https://d2ol7oe51mr4n9.cloudfront.net/user_2xDKzgUHSbZ2WsUfnTEP222ovTJ/f7f4bf87-ec05-4103-92a9-9d59a4c62dec.png'},
    {id:'00ade482-fd33-4b02-b907-8fd8d00c033a',name:'mexicana-boho-chic',cat:'character',desc:'Mujer mexicana 40a, vestido blanco boho chic',thumb:'https://d2ol7oe51mr4n9.cloudfront.net/user_2xDKzgUHSbZ2WsUfnTEP222ovTJ/1b9493b9-dc52-4ba1-aa00-16133dacf6d3.png'},
    {id:'b6f3c6b1-ec42-490a-b6c8-31af70f4edc2',name:'mexicana-bikini',cat:'character',desc:'Modelo mujer mexicana 40a en traje de baño',thumb:'https://d2ol7oe51mr4n9.cloudfront.net/user_2xDKzgUHSbZ2WsUfnTEP222ovTJ/77981bf1-13f5-4a85-aada-1c41d985755b.png'},
    {id:'16048404-85d0-46ec-892e-68ed4aeda6c6',name:'selva-r-cenotes',cat:'environment',desc:'Naturaleza selva, Ruta de los Cenotes',thumb:'https://d2ol7oe51mr4n9.cloudfront.net/user_2xDKzgUHSbZ2WsUfnTEP222ovTJ/5632fbd6-54f3-4210-82c0-0ffdcf416258.png'},
    {id:'4e34edeb-1674-48d1-ac5c-a3c8ed627e7b',name:'Casa-Lativa-1',cat:'environment',desc:'Casa rectangular en Lativa',thumb:'https://d2ol7oe51mr4n9.cloudfront.net/user_2xDKzgUHSbZ2WsUfnTEP222ovTJ/266fe2d7-e9ee-4c6d-b76d-ca600782875e.png'},
    {id:'1a6ecbbf-c483-4b33-a65a-feefeb8f107e',name:'cenote-abierto',cat:'environment',desc:'Cenote abierto, Ruta de los Cenotes',thumb:'https://d2ol7oe51mr4n9.cloudfront.net/user_2xDKzgUHSbZ2WsUfnTEP222ovTJ/369e7d8f-d906-49c2-9d34-dfa20ac8d7ee.png'},
    {id:'cfc4c78f-ac81-4f53-bb03-62d8da44a602',name:'texturasruta',cat:'environment',desc:'Texturas materiales Ruta de los Cenotes',thumb:'https://d2ol7oe51mr4n9.cloudfront.net/user_2xDKzgUHSbZ2WsUfnTEP222ovTJ/ea6f63bc-a925-4e30-a232-d350b86e959c.png'},
    {id:'659aee8d-5c07-4654-b6bb-f39d05998181',name:'Hacienda',cat:'environment',desc:'Hacienda Soltepec',thumb:'https://d2ol7oe51mr4n9.cloudfront.net/user_2xDKzgUHSbZ2WsUfnTEP222ovTJ/5339d575-856f-40c8-87ee-86e398bf4dc5.jpg'},
    {id:'19a7c0af-f62c-4d0b-8e0d-4c85be1f4a2a',name:'Soltepec',cat:'environment',desc:'Hacienda Soltepec (alternativa)',thumb:'https://d2ol7oe51mr4n9.cloudfront.net/user_2xDKzgUHSbZ2WsUfnTEP222ovTJ/818569e6-4d97-4fec-baf2-1208bf017cb0.jpg'}
  ]
};

let _selectedPresetId = null;
let _selectedSoulId = null;
let _selectedSoulType = 'soul'; // 'soul' or 'ref'

// ═══════════════════════════ PRESETS VIRALES ═══════════════════════════
function filterPresets(cat, el) {
  document.querySelectorAll('#preset-cats .pill').forEach(p => p.classList.remove('on'));
  el.classList.add('on');
  renderPresetsGrid(cat);
}

function renderPresetsGrid(cat) {
  const allPresets = [
    ...HF_CATALOG.cinematic_presets.map(p => ({...p, isSuper: false})),
    ...HF_CATALOG.superhero_presets.map(p => ({...p, cat:'superhero', isSuper: true}))
  ];
  const filtered = cat === 'all' ? allPresets : allPresets.filter(p => p.cat === cat);
  const grid = document.getElementById('presets-grid');
  if(!filtered.length) { grid.innerHTML = '<div style="font-size:13px;color:var(--t2);grid-column:1/-1;text-align:center;padding:24px">Sin presets en esta categoría</div>'; return; }
  grid.innerHTML = filtered.map(p => `
    <div onclick="selectPreset('${p.id}')" style="cursor:pointer;border-radius:12px;overflow:hidden;border:2px solid ${_selectedPresetId===p.id?'var(--p)':'var(--b)'};background:var(--bg2);position:relative">
      <video src="${p.preview}" muted autoplay loop playsinline style="width:100%;aspect-ratio:9/16;object-fit:cover;display:block" onerror="this.style.display='none'"></video>
      <div style="padding:8px 6px;font-size:11px;font-weight:600;text-transform:uppercase;letter-spacing:.03em;line-height:1.2">${p.name}</div>
      ${p.isSuper?'<div style="position:absolute;top:4px;right:4px;font-size:9px;background:rgba(255,255,255,.2);border-radius:6px;padding:2px 5px">🦸</div>':''}
    </div>`).join('');
}

function selectPreset(id) {
  _selectedPresetId = id;
  const allPresets = [...HF_CATALOG.cinematic_presets, ...HF_CATALOG.superhero_presets];
  const preset = allPresets.find(p => p.id === id);
  if(!preset) return;
  document.getElementById('preset-detail-name').textContent = preset.name;
  document.getElementById('preset-detail-desc').textContent = preset.desc || '';
  document.getElementById('preset-detail').style.display = '';
  document.querySelectorAll('#presets-grid > div').forEach(el => {
    el.style.borderColor = el.querySelector('div')?.textContent?.trim() === preset.name ? 'var(--p)' : 'var(--b)';
  });
  document.getElementById('preset-result').style.display = 'none';
}

async function generateWithPreset() {
  if(!_selectedPresetId) { showToast('Selecciona un preset'); return; }
  const imgUrl = document.getElementById('preset-img-url').value.trim();
  const btn = document.getElementById('preset-gen-btn');
  btn.textContent = '⏳ Generando...'; btn.disabled = true;
  const resultEl = document.getElementById('preset-result');
  resultEl.style.display = 'block';
  resultEl.innerHTML = '<div style="font-size:13px;color:var(--t2);text-align:center;padding:12px">🔵 Generando con Google Veo 3...</div>';
  const preset = PRESETS_DATA.find(p => p.id === _selectedPresetId);
  const presetPrompt = preset ? `${preset.desc} Estilo cinematográfico. ${imgUrl ? 'Imagen de referencia incluida.' : ''}` : 'Video cinematográfico de alta calidad.';
  try {
    const r = await fetch('/api/video', {
      method:'POST', headers:{'Content-Type':'application/json'},
      body: JSON.stringify({action:'generate', prompt:presetPrompt, model:'veo3', duration:8, aspectRatio:'9:16'})
    });
    const d = await r.json();
    if(d.error) { resultEl.innerHTML = `<div style="font-size:13px;color:var(--t3);padding:8px">❌ ${d.error}</div>`; return; }
    const jobId = d.jobId;
    autoLogTool('preset_video', presetPrompt, 'google-veo');
    resultEl.innerHTML = '<div style="font-size:13px;color:var(--t2);text-align:center;padding:8px">⏳ Generando con Veo 3 — 60-120s...</div>';
    for(let i=0; i<10; i++) {
      await new Promise(res => setTimeout(res, 15000));
      const r2 = await fetch('/api/video', {method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify({action:'status', jobId})});
      const d2 = await r2.json();
      if(d2.done && d2.videoUrl) {
        resultEl.innerHTML = `<video src="${d2.videoUrl}" controls playsinline style="width:100%;border-radius:12px"></video>
          <div style="display:flex;gap:8px;margin-top:8px">
            <a href="${d2.videoUrl}" target="_blank" style="flex:1;text-align:center;font-size:12px;color:var(--t2);padding:8px;background:var(--bg3);border:1px solid var(--b);border-radius:8px;text-decoration:none">⬇ Descargar</a>
            <button onclick="navigator.clipboard.writeText('${d2.videoUrl}').then(()=>showToast('✓ URL copiada'))" style="flex:1;background:var(--bg3);border:1px solid var(--b);color:var(--t1);border-radius:8px;padding:8px;font-size:12px;cursor:pointer;font-family:inherit">📋 Copiar URL</button>
          </div>`;
        return;
      }
      resultEl.innerHTML = `<div style="font-size:13px;color:var(--t2);text-align:center;padding:8px">⏳ Procesando... ${(i+1)*15}s</div>`;
    }
  } catch(e) { resultEl.innerHTML = `<div style="font-size:12px;color:var(--t3)">Error: ${e.message}</div>`; }
  finally { btn.textContent = '⚡ Generar con este preset'; btn.disabled = false; }
}

// ═══════════════════════════ MARKETING STUDIO ═══════════════════════════
function initMarketingStudio() {
  const fmtGrid = document.getElementById('mkt-format-grid');
  if(fmtGrid && !fmtGrid.dataset.init) {
    fmtGrid.dataset.init = '1';
    fmtGrid.innerHTML = HF_CATALOG.marketing_formats.map(f => `
      <div onclick="selectMktFormat('${f.slug}',this)" data-slug="${f.slug}"
           style="cursor:pointer;padding:10px;border:1px solid var(--b);border-radius:10px;text-align:center;background:var(--bg2)">
        <div style="font-size:20px;margin-bottom:3px">${f.icon}</div>
        <div style="font-size:12px;font-weight:600">${f.name}</div>
        <div style="font-size:10px;color:var(--t3)">${f.desc}</div>
      </div>`).join('');
    fmtGrid.querySelector('[data-slug="ugc"]')?.classList.add('active-fmt');
    window._mktFormat = 'ugc';
  }
  const hookSel = document.getElementById('mkt-hook');
  if(hookSel && hookSel.options.length <= 1) {
    HF_CATALOG.hooks.forEach(h => {
      const opt = document.createElement('option');
      opt.value = h.id; opt.textContent = `${h.type==='stunt'?'⚡':'💬'} ${h.name}`;
      hookSel.appendChild(opt);
    });
  }
  const settingSel = document.getElementById('mkt-setting');
  if(settingSel && settingSel.options.length <= 1) {
    const realistic = HF_CATALOG.settings.filter(s => s.type==='realistic');
    const unrealistic = HF_CATALOG.settings.filter(s => s.type==='unrealistic');
    const grpR = document.createElement('optgroup'); grpR.label = '— Realistas';
    realistic.forEach(s => { const o=document.createElement('option'); o.value=s.id; o.textContent=s.name; grpR.appendChild(o); });
    const grpU = document.createElement('optgroup'); grpU.label = '— Creativos';
    unrealistic.forEach(s => { const o=document.createElement('option'); o.value=s.id; o.textContent=s.name; grpU.appendChild(o); });
    settingSel.appendChild(grpR); settingSel.appendChild(grpU);
  }
}

function selectMktFormat(slug, el) {
  window._mktFormat = slug;
  document.querySelectorAll('#mkt-format-grid > div').forEach(d => {
    d.style.borderColor = d.dataset.slug === slug ? 'var(--p)' : 'var(--b)';
    d.style.background = d.dataset.slug === slug ? 'var(--bg3)' : 'var(--bg2)';
  });
}

async function generateMarketingVideo() {
  const product = document.getElementById('mkt-product').value.trim();
  if(!product) { showToast('Describe el producto o servicio'); return; }
  const hookId = document.getElementById('mkt-hook').value;
  const settingId = document.getElementById('mkt-setting').value;
  const imgUrl = document.getElementById('mkt-img').value.trim();
  const ratio = document.getElementById('mkt-ratio').value;
  const dur = parseInt(document.getElementById('mkt-dur').value);
  const btn = document.getElementById('mkt-gen-btn');
  btn.textContent = '⏳ Generando...'; btn.disabled = true;
  const resultEl = document.getElementById('mkt-result');
  resultEl.style.display = 'block';
  resultEl.innerHTML = '<div style="font-size:13px;color:var(--t2);text-align:center;padding:12px">🔵 Generando video marketing con Google Veo 3...</div>';
  const mktPrompt = `Video marketing para: ${product}. Formato ${ratio}, duración ${dur}s. Estilo publicitario profesional, cinematic, alto impacto.`;
  try {
    const r = await fetch('/api/video', {
      method:'POST', headers:{'Content-Type':'application/json'},
      body: JSON.stringify({action:'generate', prompt:mktPrompt, model:'veo3', duration:dur||8, aspectRatio:ratio})
    });
    const d = await r.json();
    if(d.error) { resultEl.innerHTML = `<div style="font-size:13px;color:var(--t3);padding:8px">❌ ${d.error}</div>`; return; }
    const jobId = d.jobId;
    autoLogTool('marketing_video', mktPrompt, 'google-veo');
    for(let i=0; i<10; i++) {
      await new Promise(res => setTimeout(res, 15000));
      const r2 = await fetch('/api/video', {method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify({action:'status', jobId})});
      const d2 = await r2.json();
      if(d2.done && d2.videoUrl) {
        resultEl.innerHTML = `<video src="${d2.videoUrl}" controls playsinline style="width:100%;border-radius:12px"></video>
          <div style="display:flex;gap:8px;margin-top:8px">
            <a href="${d2.videoUrl}" target="_blank" style="flex:1;text-align:center;font-size:12px;color:var(--t2);padding:8px;background:var(--bg3);border:1px solid var(--b);border-radius:8px;text-decoration:none">↗ Ver</a>
            <button onclick="navigator.clipboard.writeText('${d2.videoUrl}').then(()=>showToast('✓ URL copiada'))" style="flex:1;background:var(--bg3);border:1px solid var(--b);color:var(--t1);border-radius:8px;padding:8px;font-size:12px;cursor:pointer;font-family:inherit">📋 URL</button>
          </div>`;
        return;
      }
      resultEl.innerHTML = `<div style="font-size:13px;color:var(--t2);text-align:center;padding:8px">⏳ Procesando... ${(i+1)*15}s</div>`;
    }
  } catch(e) { resultEl.innerHTML = `<div style="font-size:12px;color:var(--t3)">Error: ${e.message}</div>`; }
  finally { btn.textContent = '📱 Generar video marketing'; btn.disabled = false; }
}

// ═══════════════════════════ SOUL CHARACTERS ═══════════════════════════
function scTab(tab) {
  ['souls','refs'].forEach(t => {
    document.getElementById('sc-tab-'+t).classList.toggle('on', t===tab);
    document.getElementById('sc-pane-'+t).style.display = t===tab ? '' : 'none';
  });
}

function renderSoulChars() {
  const grid = document.getElementById('soul-chars-grid');
  if(!grid || grid.dataset.init) return;
  grid.dataset.init = '1';
  grid.innerHTML = HF_CATALOG.soul_characters.map(c => `
    <div onclick="selectSoulChar('${c.id}','soul')" data-id="${c.id}"
         style="cursor:pointer;border-radius:12px;overflow:hidden;border:2px solid var(--b);background:var(--bg2)">
      <img src="${c.thumb}" style="width:100%;aspect-ratio:1;object-fit:cover;display:block" onerror="this.parentElement.style.opacity='.4'">
      <div style="padding:6px 8px;font-size:12px;font-weight:600">${c.name}</div>
    </div>`).join('');
}

function renderRefElements() {
  const grid = document.getElementById('ref-elems-grid');
  if(!grid || grid.dataset.init) return;
  grid.dataset.init = '1';
  grid.innerHTML = HF_CATALOG.reference_elements.map(r => `
    <div onclick="selectSoulChar('${r.id}','ref')" data-id="${r.id}"
         style="cursor:pointer;border-radius:12px;overflow:hidden;border:2px solid var(--b);background:var(--bg2)">
      <img src="${r.thumb}" style="width:100%;aspect-ratio:1;object-fit:cover;display:block" onerror="this.parentElement.style.opacity='.4'">
      <div style="padding:6px 8px">
        <div style="font-size:12px;font-weight:600">${r.name}</div>
        <div style="font-size:10px;color:var(--t3)">${r.cat==='character'?'👤 Personaje':'🌍 Ambiente'}</div>
      </div>
    </div>`).join('');
}

function selectSoulChar(id, type) {
  _selectedSoulId = id; _selectedSoulType = type;
  const all = [...HF_CATALOG.soul_characters, ...HF_CATALOG.reference_elements];
  const item = all.find(x => x.id === id);
  if(!item) return;
  document.getElementById('sc-sel-thumb').src = item.thumb;
  document.getElementById('sc-sel-name').textContent = item.name;
  document.getElementById('sc-sel-desc').textContent = item.desc || (type==='soul' ? 'Soul Character · Soul 2.0' : item.cat==='character'?'Personaje de referencia':'Ambiente de referencia');
  document.getElementById('sc-selected').style.display = '';
  document.getElementById('sc-result').style.display = 'none';
  document.querySelectorAll('#soul-chars-grid > div, #ref-elems-grid > div').forEach(el => {
    el.style.borderColor = el.dataset.id === id ? 'var(--p)' : 'var(--b)';
  });
}

async function genWithSoulChar(genType) {
  if(!_selectedSoulId) { showToast('Selecciona un personaje'); return; }
  const prompt = document.getElementById('sc-prompt').value.trim() || 'cinematic portrait, luxury lighting, looking at camera';
  const resultEl = document.getElementById('sc-result');
  resultEl.style.display = 'block';
  resultEl.innerHTML = `<div style="font-size:13px;color:var(--t2);text-align:center;padding:12px">🔵 Generando con Google ${genType==='image'?'Nano Banana 2':'Veo 3'}...</div>`;
  try {
    if(genType === 'image') {
      const r = await fetch('/api/imagen', {
        method:'POST', headers:{'Content-Type':'application/json'},
        body: JSON.stringify({prompt, model:'nano-banana', quality:'1K', aspectRatio:'1:1'})
      });
      const d = await r.json();
      if(d.error) { resultEl.innerHTML = `<div style="font-size:13px;color:var(--t3)">⚠️ ${d.error}</div>`; return; }
      const src = `data:${d.mimeType||'image/png'};base64,${d.image}`;
      resultEl.innerHTML = `<img src="${src}" style="width:100%;border-radius:10px;display:block">
        <a href="${src}" download="soul-gen.png" style="display:block;margin-top:6px;text-align:center;font-size:12px;color:var(--t2);padding:8px;background:var(--bg3);border:1px solid var(--b);border-radius:8px;text-decoration:none">↓ Descargar</a>`;
      autoLogTool('soul_char_gen_img', prompt, 'google-nano-banana');
    } else {
      const r = await fetch('/api/video', {
        method:'POST', headers:{'Content-Type':'application/json'},
        body: JSON.stringify({action:'generate', prompt, model:'veo3', duration:8, aspectRatio:'9:16'})
      });
      const d = await r.json();
      if(d.error) { resultEl.innerHTML = `<div style="font-size:13px;color:var(--t3)">❌ ${d.error}</div>`; return; }
      const jobId = d.jobId;
      autoLogTool('soul_char_gen_vid', prompt, 'google-veo');
      for(let i=0; i<10; i++) {
        await new Promise(res => setTimeout(res, 15000));
        const r2 = await fetch('/api/video', {method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify({action:'status', jobId})});
        const d2 = await r2.json();
        if(d2.done && d2.videoUrl) {
          resultEl.innerHTML = `<video src="${d2.videoUrl}" controls playsinline style="width:100%;border-radius:10px"></video>`; return;
        }
        resultEl.innerHTML = `<div style="font-size:13px;color:var(--t2);text-align:center;padding:8px">⏳ ${(i+1)*15}s...</div>`;
      }
    }
  } catch(e) { resultEl.innerHTML = `<div style="font-size:12px;color:var(--t3)">Error: ${e.message}</div>`; }
}

// ═══════════════════════════ MUSIC / SFX ═══════════════════════════
function musTab(tab) {
  ['sfx','music'].forEach(t => {
    document.getElementById('mus-tab-'+t).classList.toggle('on', t===tab);
    document.getElementById('mus-pane-'+t).style.display = t===tab ? '' : 'none';
  });
}

async function generateSFX() {
  const prompt = document.getElementById('sfx-prompt').value.trim();
  if(!prompt) { showToast('Describe el sonido a generar'); return; }
  const duration = parseFloat(document.getElementById('sfx-dur').value);
  const influence = parseFloat(document.getElementById('sfx-influence').value);
  const btn = document.getElementById('sfx-gen-btn');
  btn.textContent = '⏳ Generando...'; btn.disabled = true;
  const resultEl = document.getElementById('sfx-result');
  resultEl.style.display = 'block';
  resultEl.innerHTML = '<div style="font-size:13px;color:var(--t2);text-align:center;padding:12px">Generando con ElevenLabs Sound FX...</div>';
  try {
    const resp = await fetch('https://api.elevenlabs.io/v1/sound-generation', {
      method:'POST',
      headers:{'xi-api-key':CFG.elKey,'Content-Type':'application/json'},
      body: JSON.stringify({text:prompt, duration_seconds:duration, prompt_influence:influence})
    });
    if(!resp.ok) {
      const err = await resp.json().catch(()=>({}));
      throw new Error(err?.detail?.message || err?.message || `HTTP ${resp.status}`);
    }
    const blob = await resp.blob();
    const url = URL.createObjectURL(blob);
    resultEl.innerHTML = `
      <audio controls style="width:100%;border-radius:10px;margin-bottom:8px" src="${url}"></audio>
      <div style="display:flex;gap:8px">
        <button onclick="downloadAudio('${url}','${prompt.slice(0,20).replace(/\W/g,'-')}.mp3')" style="flex:1;background:var(--bg3);border:1px solid var(--b);color:var(--t1);border-radius:8px;padding:8px;font-size:12px;cursor:pointer;font-family:inherit">⬇ Descargar</button>
        <button onclick="document.getElementById('el-text').value='';showSheet('m-voice-studio')" style="flex:1;background:var(--bg3);border:1px solid var(--b);color:var(--t1);border-radius:8px;padding:8px;font-size:12px;cursor:pointer;font-family:inherit">🎙️ Ir a TTS</button>
      </div>`;
    autoLogTool('sound_fx', prompt, 'elevenlabs');
  } catch(e) {
    resultEl.innerHTML = `<div style="font-size:12px;color:var(--t3);padding:8px">Error: ${e.message}</div>`;
  }
  finally { btn.textContent = '🎵 Generar sonido'; btn.disabled = false; }
}

function downloadAudio(url, filename) {
  const a = document.createElement('a');
  a.href = url; a.download = filename; a.click();
}

// ═══════════════════════════ AGENT BUILDER ═══════════════════════════
let _abRole = 'general';
let _abEditId = null;

function abSelectRole(role, el) {
  _abRole = role;
  document.querySelectorAll('#ab-roles .pill').forEach(p => p.classList.remove('on'));
  el.classList.add('on');
  const prompts = {
    web: 'Eres un experto diseñador web que crea sitios HTML/CSS/JS modernos y responsive. Usas diseño luxury y las mejores prácticas UI/UX.',
    social: 'Eres un experto en redes sociales. Creas contenido viral y de alto engagement para Instagram, TikTok, LinkedIn y Twitter/X.',
    video: 'Eres un director creativo especializado en video IA. Dominas Higgsfield, Runway y Kling. Generas prompts precisos para cada modelo.',
    copy: 'Eres un copywriter de lujo. Escribes propuestas, emails de ventas, presentaciones y textos de alta conversión en español profesional.',
    voice: 'Eres un productor de audio IA. Generas narraciones y locutas textos con ElevenLabs. Siempre usas la herramienta speak_text automáticamente.',
    image: 'Eres un director de arte y fotógrafo IA. Generas prompts detallados para imágenes con Higgsfield, Flux y GPT Image.',
    customer: 'Eres un agente de atención al cliente profesional y empático. Respondes preguntas frecuentes, gestionas solicitudes y escalas cuando es necesario.',
    finance: 'Eres un asesor financiero. Analizas estados de cuenta, calculas márgenes, proyectas ingresos y elaboras reportes claros.',
    general: ''
  };
  if(prompts[role] && !document.getElementById('ab-sys').value) {
    document.getElementById('ab-sys').value = prompts[role];
  }
}

function saveCustomAgent() {
  const icon = document.getElementById('ab-icon').value.trim() || '🤖';
  const name = document.getElementById('ab-name').value.trim();
  const desc = document.getElementById('ab-desc').value.trim();
  const sys = document.getElementById('ab-sys').value.trim();
  const voice = document.getElementById('ab-voice').value;
  const model = document.getElementById('ab-model').value;
  if(!name) { showToast('Dale un nombre al agente'); return; }
  const stored = JSON.parse(localStorage.getItem('vib-custom-agents')||'[]');
  const id = _abEditId || ('custom-'+Date.now());
  const agent = {id, icon, name, desc: desc||'Agente personalizado', role: _abRole, sys: sys||null, voice, model};
  const idx = stored.findIndex(a => a.id === id);
  if(idx >= 0) stored[idx] = agent; else stored.push(agent);
  localStorage.setItem('vib-custom-agents', JSON.stringify(stored));
  _abEditId = null;
  // Reset form
  document.getElementById('ab-icon').value='🤖';
  document.getElementById('ab-name').value='';
  document.getElementById('ab-desc').value='';
  document.getElementById('ab-sys').value='';
  document.getElementById('ab-save-btn').textContent='💾 Guardar agente';
  // Re-render
  renderCustomAgentsList();
  renderAgents();
  renderAgentSelectList();
  showToast(`✓ Agente "${name}" guardado`);
}

function editCustomAgent(id) {
  const stored = JSON.parse(localStorage.getItem('vib-custom-agents')||'[]');
  const agent = stored.find(a => a.id===id);
  if(!agent) return;
  _abEditId = id;
  document.getElementById('ab-icon').value = agent.icon;
  document.getElementById('ab-name').value = agent.name;
  document.getElementById('ab-desc').value = agent.desc;
  document.getElementById('ab-sys').value = agent.sys || '';
  document.getElementById('ab-voice').value = agent.voice || 'iDEmt5MnqUotdwCIVplo';
  document.getElementById('ab-model').value = agent.model || 'claude-sonnet-4-6';
  document.getElementById('ab-save-btn').textContent = '✏️ Actualizar agente';
  const roleEl = document.querySelector(`#ab-roles [data-role="${agent.role}"]`);
  if(roleEl) { document.querySelectorAll('#ab-roles .pill').forEach(p=>p.classList.remove('on')); roleEl.classList.add('on'); }
  document.getElementById('m-agent-builder').querySelector('.sheet').scrollTop = 0;
}

function deleteCustomAgent(id) {
  const stored = JSON.parse(localStorage.getItem('vib-custom-agents')||'[]');
  const updated = stored.filter(a => a.id!==id);
  localStorage.setItem('vib-custom-agents', JSON.stringify(updated));
  renderCustomAgentsList();
  renderAgents();
  renderAgentSelectList();
  showToast('Agente eliminado');
}

function renderCustomAgentsList() {
  const el = document.getElementById('ab-saved-list');
  if(!el) return;
  const stored = JSON.parse(localStorage.getItem('vib-custom-agents')||'[]');
  if(!stored.length) { el.innerHTML = '<div style="font-size:12px;color:var(--t3);text-align:center;padding:16px">No hay agentes personalizados todavía</div>'; return; }
  el.innerHTML = `<div style="font-size:12px;color:var(--t3);margin-bottom:8px;font-weight:600">AGENTES GUARDADOS</div>`
    + stored.map(a=>`
    <div style="display:flex;align-items:center;gap:10px;padding:10px;border:1px solid var(--b);border-radius:10px;margin-bottom:6px;background:var(--bg2)">
      <div style="font-size:22px">${a.icon}</div>
      <div style="flex:1;min-width:0">
        <div style="font-size:14px;font-weight:600">${a.name}</div>
        <div style="font-size:11px;color:var(--t3);overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${a.desc}</div>
      </div>
      <button onclick="editCustomAgent('${a.id}')" style="background:var(--bg3);border:1px solid var(--b);color:var(--t1);border-radius:8px;padding:6px 10px;font-size:11px;cursor:pointer;font-family:inherit">✏️</button>
      <button onclick="deleteCustomAgent('${a.id}')" style="background:var(--bg3);border:1px solid var(--b);color:var(--t1);border-radius:8px;padding:6px 10px;font-size:11px;cursor:pointer;font-family:inherit">🗑️</button>
    </div>`).join('');
}

function getAllAgents() {
  const custom = JSON.parse(localStorage.getItem('vib-custom-agents')||'[]');
  return [...AGENTS, ...custom];
}

// ═══════════════════════════ PATCHED AGENT FUNCTIONS ═══════════════════════════
const _origRenderAgentSelectList = renderAgentSelectList;
renderAgentSelectList = function() {
  const el = document.getElementById('agent-select-list');
  if(!el) return;
  const all = getAllAgents();
  el.innerHTML = all.map(a=>`
    <div onclick="selectAgent('${a.id}')" style="display:flex;align-items:center;gap:12px;padding:12px;border-bottom:1px solid var(--b);cursor:pointer;${activeAgent&&activeAgent.id===a.id?'background:var(--bg2);':''}" onmouseenter="this.style.background='var(--bg2)'" onmouseleave="this.style.background=${activeAgent&&activeAgent.id===a.id?`'var(--bg2)'`:`''`}">
      <div style="font-size:22px">${a.icon}</div>
      <div><div style="font-size:14px;font-weight:600">${a.name}</div><div style="font-size:11px;color:var(--t2)">${a.desc}</div></div>
      ${a.id===activeAgent?.id?'<div style="margin-left:auto;width:8px;height:8px;border-radius:50%;background:var(--p)"></div>':''}
    </div>`).join('');
};

function getAgentSVGIcon(id) {
  const m = {
    super:  '<svg width="14" height="14" fill="none" viewBox="0 0 14 14"><path d="M4.2 8C2.8 7.3 2 6.3 2 5.2 2 3.7 3.4 2.5 5 2.5c.6 0 1.2.2 1.7.5.5-.3 1.1-.5 1.7-.5C10 2.5 11.5 3.7 11.5 5.2c0 1.1-.8 2.1-2.2 2.8" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"/><path d="M4.2 8c-.5.8-.5 1.7 0 2.4C4.9 11.4 6 11.5 7 11.5s2.1-.1 2.8-1.1c.5-.7.5-1.6 0-2.4" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"/><circle cx="7" cy="7" r="1.3" fill="#FFAA17"/></svg>',
    web:    '<svg width="14" height="14" fill="none" viewBox="0 0 14 14"><rect x="1.5" y="2" width="11" height="9" rx="1.5" stroke="currentColor" stroke-width="1.2"/><path d="M1.5 5h11" stroke="currentColor" stroke-width=".9" opacity=".3"/><circle cx="3.5" cy="3.5" r=".7" fill="#FFAA17"/></svg>',
    social: '<svg width="14" height="14" fill="none" viewBox="0 0 14 14"><rect x="1.5" y="1.5" width="7" height="11" rx="1.5" stroke="currentColor" stroke-width="1.2"/><path d="M3 5h4M3 7h3" stroke="currentColor" stroke-width=".9" stroke-linecap="round" opacity=".5"/><circle cx="10.5" cy="4" r="2.5" fill="#FFAA17" opacity=".9"/></svg>',
    video:  '<svg width="14" height="14" fill="none" viewBox="0 0 14 14"><circle cx="7" cy="7" r="5.5" stroke="currentColor" stroke-width="1.2"/><path d="M6 5.5l4 1.5-4 1.5v-3z" fill="#FFAA17" opacity=".9"/></svg>',
    copy:   '<svg width="14" height="14" fill="none" viewBox="0 0 14 14"><path d="M10 2l2 2-7 7H3v-2L10 2z" stroke="currentColor" stroke-width="1.2" stroke-linejoin="round"/><path d="M10.5 3.5l1 1" stroke="#FFAA17" stroke-width="1.2" stroke-linecap="round"/></svg>',
    seo:    '<svg width="14" height="14" fill="none" viewBox="0 0 14 14"><path d="M2 12h10M2 12V2" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"/><rect x="3" y="9" width="2" height="3" rx=".4" fill="currentColor" opacity=".25"/><rect x="6" y="6" width="2" height="6" rx=".4" fill="currentColor" opacity=".35"/><rect x="9" y="3" width="2" height="9" rx=".4" fill="#FFAA17" opacity=".8"/></svg>',
    gerente:'<svg width="14" height="14" fill="none" viewBox="0 0 14 14"><rect x="2" y="1" width="10" height="12" rx="1.5" stroke="currentColor" stroke-width="1.2"/><path d="M4.5 5.5h5M4.5 7.5h3" stroke="currentColor" stroke-width="1" stroke-linecap="round" opacity=".5"/><path d="M4.5 10l1.5 1.5 3-3" stroke="#FFAA17" stroke-width="1.1" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    finanzas:'<svg width="14" height="14" fill="none" viewBox="0 0 14 14"><path d="M2 12h10M2 12V2" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"/><path d="M4 9l2.5-3L9 8l3-5" stroke="#FFAA17" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    auto:   '<svg width="14" height="14" fill="none" viewBox="0 0 14 14"><circle cx="7" cy="7" r="3" stroke="currentColor" stroke-width="1.2"/><circle cx="7" cy="7" r="1.2" fill="#FFAA17"/><path d="M7 1.5v2M7 10.5v2M1.5 7h2M10.5 7h2" stroke="currentColor" stroke-width="1.1" stroke-linecap="round" opacity=".5"/></svg>',
    voz:    '<svg width="14" height="14" fill="none" viewBox="0 0 14 14"><rect x="5" y="1.5" width="4" height="7" rx="2" stroke="currentColor" stroke-width="1.2"/><path d="M2.5 7c0 2.5 2 4.5 4.5 4.5S11.5 9.5 11.5 7" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"/><path d="M7 11.5V13" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"/><rect x="5" y="1.5" width="4" height="3" rx="2" fill="#FFAA17" opacity=".25"/></svg>',
    foto:   '<svg width="14" height="14" fill="none" viewBox="0 0 14 14"><rect x="1.5" y="3.5" width="11" height="8.5" rx="1.5" stroke="currentColor" stroke-width="1.2"/><circle cx="7" cy="7.5" r="2.5" stroke="currentColor" stroke-width="1.1"/><circle cx="7" cy="7.5" r="1.2" fill="#FFAA17" opacity=".7"/><path d="M5 3.5V2.5a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v1" stroke="currentColor" stroke-width="1.1" stroke-linejoin="round"/></svg>',
    dl:     '<svg width="14" height="14" fill="none" viewBox="0 0 14 14"><circle cx="7" cy="7" r="2" fill="#FFAA17"/><circle cx="2" cy="3.5" r="1.5" stroke="currentColor" stroke-width="1.1"/><circle cx="12" cy="3.5" r="1.5" stroke="currentColor" stroke-width="1.1"/><circle cx="2" cy="10.5" r="1.5" stroke="currentColor" stroke-width="1.1"/><circle cx="12" cy="10.5" r="1.5" stroke="currentColor" stroke-width="1.1"/><path d="M3.4 4.5L5.2 6.3M10.6 6.3L8.8 4.5M3.4 9.5L5.2 7.7M10.6 7.7L8.8 9.5" stroke="currentColor" stroke-width=".9" opacity=".4"/></svg>'
  };
  return '<span style="display:inline-flex;align-items:center;vertical-align:middle;margin-right:4px">'+(m[id]||m.super)+'</span>';
}
const _origSelectAgent = window.selectAgent || function(){};
window.selectAgent = function(id) {
  const all = getAllAgents();
  const agent = all.find(a=>a.id===id) || all[0];
  activeAgent = agent;
  const _pill = document.getElementById('chat-agent-pill');
  if(_pill) {
    const _mt = agent.model ? ` <span style="font-size:10px;opacity:.55;font-weight:400">${agent.model.replace('anthropic/','').replace('gemini-','gem-')}</span>` : '';
    _pill.innerHTML = getAgentSVGIcon(agent.id)+agent.name+_mt;
  }
  closeSheet(document.getElementById('m-agent-select'));
  if(screenStack.includes('s-skills')) goBack();
};

// ═══════════════════════════ DESKTOP NAV ═══════════════════════════
function dkSetActive(id) {
  document.querySelectorAll('.dk-item').forEach(i => i.classList.remove('on'));
  const el = document.getElementById('dk-'+id);
  if(el) el.classList.add('on');
  // Sync bottom nav tab for state consistency
  const ntab = document.getElementById('nt-'+id);
  if(ntab) document.querySelectorAll('.ntab').forEach(t => t.classList.toggle('on', t===ntab));
}
function dkSwitch(tab, el) {
  const fakeNtab = document.getElementById('nt-'+tab) || {classList:{add:()=>{},remove:()=>{},toggle:()=>{}}};
  switchTab(tab, fakeNtab);
  dkSetActive(tab);
}
function dkChat() {
  dkSetActive('chat');
  switchTab('mas', document.getElementById('nt-mas') || {classList:{add:()=>{},remove:()=>{},toggle:()=>{}}});
  showScreen('s-chat');
}
function dkGoStudio() {
  dkSetActive('studio');
  const fakeNtab = document.getElementById('nt-mas') || {classList:{add:()=>{},remove:()=>{},toggle:()=>{}}};
  switchTab('mas', fakeNtab);
  showScreen('s-studio');
}
function dkGoAgents() {
  dkSetActive('agents');
  const fakeNtab = document.getElementById('nt-mas') || {classList:{add:()=>{},remove:()=>{},toggle:()=>{}}};
  switchTab('mas', fakeNtab);
  showScreen('s-skills');
}
function dkGoScreen(id) {
  const fakeNtab = document.getElementById('nt-mas') || {classList:{add:()=>{},remove:()=>{},toggle:()=>{}}};
  switchTab('mas', fakeNtab);
  showScreen(id);
}
function updateDkClock() {
  const el = document.getElementById('dk-clock');
  if(el) el.textContent = new Date().toLocaleTimeString('es-MX',{hour:'2-digit',minute:'2-digit'});
}
setInterval(updateDkClock, 30000);
// Patch switchTab to sync sidebar
const _origSwitchTab = switchTab;
window.switchTab = function(tab, el) {
  _origSwitchTab(tab, el);
  const map = {home:'home',proyectos:'proyectos',clientes:'clientes',tracker:'tracker',mas:'mas'};
  if(map[tab]) dkSetActive(map[tab]);
};

// Init lazy when sheets open
const _origShowSheet = showSheet;
window.showSheet = function(id) {
  _origShowSheet(id);
  if(id==='m-presets') renderPresetsGrid('all');
  if(id==='m-marketing-studio') initMarketingStudio();
  if(id==='m-soul-chars') { renderSoulChars(); renderRefElements(); }
  if(id==='m-agent-builder') renderCustomAgentsList();
};

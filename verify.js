const { chromium } = require('playwright');
const fs = require('fs');

const OUT = 'C:/Users/inbou/victor-ia-brain-tracker/screenshots';
if (!fs.existsSync(OUT)) fs.mkdirSync(OUT);

const snap = async (page, name) => {
  await page.screenshot({ path: `${OUT}/${name}.png`, fullPage: false });
  console.log(`📸 ${name}`);
};

const errors = [];
const log = (ok, msg, detail='') => {
  const sym = ok ? '✅' : '❌';
  console.log(`${sym} ${msg}${detail ? ' — ' + detail : ''}`);
  if (!ok) errors.push(msg);
};

(async () => {
  const browser = await chromium.launch({ headless: true });
  const ctx = await browser.newContext({
    viewport: { width: 390, height: 844 },
    userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1'
  });
  const page = await ctx.newPage();

  // Capture JS errors
  const jsErrors = [];
  page.on('pageerror', e => { jsErrors.push(e.message); console.log('🔴 JS ERROR:', e.message.slice(0, 120)); });
  page.on('console', m => { if (m.type() === 'error') console.log('🔴 CONSOLE ERR:', m.text().slice(0, 80)); });

  // ── LOAD ──
  console.log('\n=== LOADING APP ===');
  await page.goto('https://victor-ia-brain-tracker.vercel.app', { waitUntil: 'networkidle', timeout: 30000 });
  await page.waitForTimeout(1000);
  await snap(page, '01-load');

  // Splash visible?
  const splashVisible = await page.isVisible('#splash');
  log(splashVisible, 'Splash screen aparece al cargar');

  // Wait for splash to fade
  await page.waitForTimeout(2500);
  await snap(page, '02-after-splash');
  const splashGone = await page.evaluate(() => {
    const s = document.getElementById('splash');
    return s && (s.classList.contains('out') || getComputedStyle(s).opacity < 0.5);
  });
  log(splashGone, 'Splash desaparece después de 2.2s');

  // ── HOME TAB ──
  console.log('\n=== HOME TAB ===');
  const homeActive = await page.isVisible('#t-home.active');
  log(homeActive, 'Tab Home está activo al inicio');

  const greeting = await page.textContent('#h-greeting').catch(() => '');
  log(greeting.includes('Buenos') || greeting.includes('Buenas'), `Saludo aparece: "${greeting}"`);

  const homeList = await page.textContent('#home-list').catch(() => '');
  log(homeList.length > 50, 'Dashboard home tiene contenido renderizado');
  await snap(page, '03-home-dashboard');

  // Pills de Home
  console.log('\n  -- Home pills --');
  await page.click('#t-home .pills .pill:nth-child(2)'); // Actividad
  await page.waitForTimeout(400);
  await snap(page, '04-home-actividad');
  const actPillOn = await page.evaluate(() => document.querySelectorAll('#t-home .pills .pill')[1].classList.contains('on'));
  log(actPillOn, 'Pill "Actividad" se activa');

  await page.click('#t-home .pills .pill:nth-child(3)'); // CRM
  await page.waitForTimeout(400);
  await snap(page, '05-home-crm');
  const crmContent = await page.textContent('#home-list').catch(() => '');
  log(crmContent.includes('Pipeline') || crmContent.includes('cliente'), 'Vista CRM renderiza pipeline');

  await page.click('#t-home .pills .pill:nth-child(1)'); // Dashboard
  await page.waitForTimeout(300);

  // ── PROYECTOS TAB ──
  console.log('\n=== PROYECTOS TAB ===');
  await page.click('#nt-proyectos');
  await page.waitForTimeout(400);
  await snap(page, '06-proyectos');
  const projCount = await page.$$eval('#proj-list .proj-card', els => els.length);
  log(projCount > 0, `Tab Proyectos muestra ${projCount} proyectos`);

  // + button Proyectos
  await page.click('#t-proyectos .nb:last-child');
  await page.waitForTimeout(400);
  const projSheetOpen = await page.isVisible('#m-new-proj.open');
  log(projSheetOpen, 'Sheet "Nuevo proyecto" se abre con botón +');
  await snap(page, '07-new-proj-sheet');

  // Tocar dentro del sheet no lo cierra
  if (projSheetOpen) {
    await page.click('#m-new-proj .sheet');
    await page.waitForTimeout(200);
    const stillOpen = await page.isVisible('#m-new-proj.open');
    log(stillOpen, 'Tocar dentro del sheet NO lo cierra (stopPropagation fix)');
    await page.click('#m-new-proj .btn-ghost');
    await page.waitForTimeout(300);
    const closed = !(await page.isVisible('#m-new-proj.open'));
    log(closed, 'Botón Cancelar cierra el sheet');
  }

  // Open a project
  const firstProj = await page.$('#proj-list .proj-card');
  if (firstProj) {
    await firstProj.click();
    await page.waitForTimeout(400);
    const pdOpen = await page.isVisible('#s-proj-detail.active');
    log(pdOpen, 'Detalle de proyecto se abre al hacer click');
    await snap(page, '08-proj-detail');
    await page.click('#s-proj-detail .nb:first-child'); // goBack
    await page.waitForTimeout(400);
  }

  // ── CLIENTES TAB ──
  console.log('\n=== CLIENTES TAB ===');
  await page.click('#nt-clientes');
  await page.waitForTimeout(400);
  await snap(page, '09-clientes');
  const clientCount = await page.$$eval('#client-list .crow', els => els.length);
  log(clientCount > 0, `Tab Clientes muestra ${clientCount} clientes`);

  const pipelineBar = await page.textContent('#pipeline-bar').catch(() => '');
  log(pipelineBar.length > 5, 'Pipeline bar tiene contenido');

  // Open a client
  const firstClient = await page.$('#client-list .crow');
  if (firstClient) {
    await firstClient.click();
    await page.waitForTimeout(400);
    const cdOpen = await page.isVisible('#s-client-detail.active');
    log(cdOpen, 'Detalle de cliente se abre');
    await snap(page, '10-client-detail');
    await page.click('#s-client-detail .nb:first-child');
    await page.waitForTimeout(400);
  }

  // ── TRACKER TAB ──
  console.log('\n=== TRACKER TAB ===');
  await page.click('#nt-tracker');
  await page.waitForTimeout(400);
  await snap(page, '11-tracker');
  const trackerContent = await page.textContent('#tracker-body').catch(() => '');
  log(trackerContent.length > 50, 'Tab Tracker renderiza contenido');

  // Tracker pills
  const hoyPillOn = await page.evaluate(() => document.querySelectorAll('#t-tracker .pill')[0].classList.contains('on'));
  log(hoyPillOn, 'Pill "Hoy" está activa por defecto en Tracker');

  await page.click('#t-tracker .pill:nth-child(2)'); // Semana
  await page.waitForTimeout(300);
  await page.click('#t-tracker .pill:nth-child(4)'); // CRM
  await page.waitForTimeout(400);
  const crmTracker = await page.textContent('#tracker-body').catch(() => '');
  log(crmTracker.includes('Pipeline') || crmTracker.includes('cliente'), 'Tracker vista CRM funciona');

  // Log activity button
  await page.click('#t-tracker .nb:first-child');
  await page.waitForTimeout(400);
  const logSheetOpen = await page.isVisible('#m-log-activity.open');
  log(logSheetOpen, 'Sheet "Registrar actividad" se abre');
  await snap(page, '12-log-activity-sheet');
  if (logSheetOpen) {
    // Test stopPropagation fix
    await page.click('#m-log-activity .sheet');
    await page.waitForTimeout(200);
    const logStillOpen = await page.isVisible('#m-log-activity.open');
    log(logStillOpen, 'Log activity sheet NO se cierra al tocar dentro');
    await page.click('#m-log-activity .btn-ghost');
    await page.waitForTimeout(300);
  }

  // ── MÁS TAB ──
  console.log('\n=== MÁS TAB ===');
  await page.click('#nt-mas');
  await page.waitForTimeout(400);
  await snap(page, '13-mas');
  const masGrid = await page.$$eval('#t-mas .mtile', els => els.length);
  log(masGrid >= 8, `Más tab tiene ${masGrid} tiles`);
  const masStats = await page.textContent('#mas-stats').catch(() => '');
  log(masStats.includes('12') || masStats.length > 5, 'Mas stats se renderiza con datos');

  // ── AGENTES ──
  console.log('\n=== AGENTES SCREEN ===');
  await page.click('#t-mas .mtile:first-child'); // Agentes IA
  await page.waitForTimeout(400);
  const agentsOpen = await page.isVisible('#s-skills.active');
  log(agentsOpen, 'Pantalla Agentes se abre');
  await snap(page, '14-agents');
  const agentCards = await page.$$eval('#skills-body .ag-card', els => els.length);
  log(agentCards >= 10, `${agentCards} tarjetas de agentes visibles`);
  const superHero = await page.isVisible('#skills-body .ag-hero');
  log(superHero, 'Super Agente hero card visible');

  // Open agent chat
  await page.click('#skills-body .ag-hero');
  await page.waitForTimeout(400);
  const chatOpen = await page.isVisible('#s-chat.active');
  log(chatOpen, 'Click en Super Agente abre el chat');
  await snap(page, '15-chat-screen');

  // Chat input
  const chatInput = await page.isVisible('#chat-input');
  log(chatInput, 'Input del chat visible');
  const welcomeMsg = await page.textContent('#chat-msgs').catch(() => '');
  log(welcomeMsg.includes('necesitas') || welcomeMsg.includes('¿Qué'), 'Welcome screen del chat aparece');

  // Agent selector pill
  const agentPill = await page.textContent('#chat-agent-pill').catch(() => '');
  log(agentPill.includes('Super'), `Agent pill muestra: "${agentPill}"`);

  // Open agent selector sheet
  await page.click('#s-chat .model-pill');
  await page.waitForTimeout(400);
  const agentSelectOpen = await page.isVisible('#m-agent-select.open');
  log(agentSelectOpen, 'Sheet selector de agente se abre');
  await snap(page, '16-agent-select-sheet');
  if (agentSelectOpen) {
    // Click sheet title/handle (not agent rows) to test stopPropagation
    await page.click('#m-agent-select .sheet-title');
    await page.waitForTimeout(200);
    const agentSelectStillOpen = await page.isVisible('#m-agent-select.open');
    log(agentSelectStillOpen, 'Agent select sheet NO se cierra al tocar dentro (stopProp fix)');
    // Close via backdrop click (only if still open)
    if (agentSelectStillOpen) {
      await page.evaluate(() => closeSheet(document.getElementById('m-agent-select')));
      await page.waitForTimeout(300);
    }
  }

  // Go back from chat
  await page.click('#s-chat .nb:first-child');
  await page.waitForTimeout(400);

  // ── CONFIG SCREEN ──
  console.log('\n=== CONFIG SCREEN ===');
  await page.click('#nt-mas');
  await page.waitForTimeout(300);
  // Find config tile
  await page.click('#t-mas .mtile:nth-child(6)'); // Configuración
  await page.waitForTimeout(400);
  const configOpen = await page.isVisible('#s-config.active');
  log(configOpen, 'Pantalla Configuración se abre');
  await snap(page, '17-config');

  const configContent = await page.textContent('#config-body').catch(() => '');
  log(configContent.includes('Claude') || configContent.includes('API'), 'Config body tiene contenido');
  log(configContent.includes('Perfil') || configContent.includes('nombre'), 'Sección Perfil existe en config');
  log(configContent.includes('Backup') || configContent.includes('Exportar'), 'Sección Backup existe en config');

  // Test that API key input is present
  const apiKeyInput = await page.$('#cfg-apikey');
  log(!!apiKeyInput, 'Input de API key existe en config');

  // ── ElevenLabs SHEET ──
  console.log('\n=== ELEVENLABS SHEET ===');
  await page.click('#s-config .nb:first-child'); // goBack
  await page.waitForTimeout(400);
  await page.click('#nt-mas');
  await page.waitForTimeout(300);
  // Find Voz IA tile
  const voiceTile = await page.$('#t-mas .mtile:nth-child(9)');
  if (voiceTile) {
    await voiceTile.click();
    await page.waitForTimeout(400);
    const elSheet = await page.isVisible('#m-elevenlabs.open');
    log(elSheet, 'Sheet ElevenLabs Voz se abre');
    await snap(page, '18-elevenlabs-sheet');
    if (elSheet) {
      await page.click('#m-elevenlabs .btn-ghost');
      await page.waitForTimeout(300);
    }
  }

  // ── DEEP LEARNING ──
  console.log('\n=== DEEP LEARNING ===');
  const dlTile = await page.$('#t-mas .mtile:nth-child(8)');
  if (dlTile) {
    await dlTile.click();
    await page.waitForTimeout(400);
    const dlOpen = await page.isVisible('#s-deeplearn.active');
    log(dlOpen, 'Pantalla Deep Learning se abre');
    await snap(page, '19-deep-learning');
    const dlContent = await page.textContent('#dl-body').catch(() => '');
    log(dlContent.includes('Calificaciones') || dlContent.includes('rating'), 'Deep Learning muestra panel de ratings');
    await page.click('#s-deeplearn .nb:first-child');
    await page.waitForTimeout(300);
  }

  // ── FAB CHECK ──
  console.log('\n=== FAB CHECK ===');
  await page.click('#nt-home');
  await page.waitForTimeout(400);
  const fabDebug = await page.evaluate(() => {
    const f = document.querySelector('.fab');
    if (!f) return 'NOT FOUND';
    const s = window.getComputedStyle(f);
    const parent = f.parentElement;
    const ps = window.getComputedStyle(parent);
    return `display:${f.style.display}|computed:${s.display}|opacity:${s.opacity}|parent-opacity:${ps.opacity}|parent-class:${parent.className}|parent-active:${parent.classList.contains('active')}`;
  });
  console.log('  FAB debug:', fabDebug);
  const fabVisible = await page.isVisible('.fab');
  log(fabVisible, 'FAB visible en Home tab');
  await page.click('#nt-proyectos');
  await page.waitForTimeout(300);
  const fabOnProj = await page.isVisible('.fab');
  log(!fabOnProj, 'FAB NO visible en Proyectos tab');
  // Open chat then go back — FAB should not appear on proyectos
  const fabEl = await page.$('.fab');
  if (fabEl) {
    // FAB is hidden, try clicking it anyway (should not work)
  }

  // ── STUDIO SHEET ──
  console.log('\n=== STUDIO ===');
  await page.click('#nt-mas');
  await page.waitForTimeout(300);
  await page.click('#t-mas .mtile:nth-child(7)'); // Estudio
  await page.waitForTimeout(400);
  const studioOpen = await page.isVisible('#s-studio.active');
  log(studioOpen, 'Pantalla Estudio se abre');
  await snap(page, '20-studio');
  // Test Social Post sheet
  if (studioOpen) {
    await page.click('#s-studio .stile:first-child');
    await page.waitForTimeout(400);
    const socialOpen = await page.isVisible('#m-social.open');
    log(socialOpen, 'Sheet Social Post se abre');
    await snap(page, '21-social-sheet');
    if (socialOpen) {
      await page.click('#m-social .sheet');
      await page.waitForTimeout(200);
      const socialStillOpen = await page.isVisible('#m-social.open');
      log(socialStillOpen, 'Social sheet NO se cierra al tocar dentro');
      await page.click('#m-social', { position: { x: 10, y: 10 } });
      await page.waitForTimeout(300);
    }
  }

  // ── SWITCH BACK TO HOME — PILLS RESET ──
  console.log('\n=== PILLS RESET TEST ===');
  // Go back from Studio push-screen first
  const studioBack = await page.$('#s-studio .nb:first-child');
  if (studioBack) { await studioBack.click(); await page.waitForTimeout(400); }
  await page.click('#nt-home');
  await page.waitForTimeout(300);
  await page.click('#t-home .pill:nth-child(2)'); // Actividad
  await page.waitForTimeout(300);
  await page.click('#nt-proyectos');
  await page.waitForTimeout(200);
  await page.click('#nt-home');
  await page.waitForTimeout(400);
  const dashPillOn = await page.evaluate(() => document.querySelectorAll('#t-home .pills .pill')[0].classList.contains('on'));
  log(dashPillOn, 'Volver a Home resetea pill a "Dashboard"');

  // ── JS ERRORS SUMMARY ──
  console.log('\n=== JS ERRORS ===');
  if (jsErrors.length === 0) {
    console.log('✅ CERO errores de JavaScript detectados');
  } else {
    jsErrors.forEach(e => console.log('❌ JS Error:', e.slice(0, 150)));
  }

  await snap(page, '22-final-state');
  await browser.close();

  console.log('\n══════════════════════════════');
  console.log(`RESULTADO: ${errors.length === 0 ? '✅ PASS' : '❌ FAIL'}`);
  if (errors.length) {
    console.log(`\nFALLOS (${errors.length}):`);
    errors.forEach((e, i) => console.log(`  ${i+1}. ${e}`));
  }
  console.log(`JS Errors: ${jsErrors.length}`);
  console.log(`Screenshots: ${OUT}`);
})();

# coding: utf-8
import re
path = r'C:\Users\inbou\victor-ia-brain-tracker\index.html'

with open(path, 'r', encoding='utf-8') as f:
    content = f.read()

changes = 0

# ── CHANGE 1: Add id to vacante save btn + reset cancel ──
old1 = (
    '      <button class="btn-ghost" onclick="closeSheet(document.getElementById(\'m-rrhh-vacante\'))">Cancelar</button>\n'
    '      <button style="flex:1;background:linear-gradient(135deg,#f59e0b,#ef4444);color:#fff;border:none;border-radius:10px;padding:12px;font-size:14px;font-weight:700;cursor:pointer;font-family:inherit" onclick="rrhhAddVacante()">Agregar vacante</button>'
)
new1 = (
    '      <button class="btn-ghost" onclick="_editingVacanteId=null;'
    'const _vsh=document.getElementById(\'m-rrhh-vacante\');'
    'if(_vsh){_vsh.querySelector(\'.sheet-title\').textContent=\'Nueva vacante\';'
    'const _vsb=document.getElementById(\'rrhh-vac-save-btn\');if(_vsb)_vsb.textContent=\'Agregar vacante\';}'
    'document.getElementById(\'rrhh-vac-titulo\').value=\'\';'
    'closeSheet(document.getElementById(\'m-rrhh-vacante\'))">Cancelar</button>\n'
    '      <button id="rrhh-vac-save-btn" style="flex:1;background:linear-gradient(135deg,#f59e0b,#ef4444);color:#fff;border:none;border-radius:10px;padding:12px;font-size:14px;font-weight:700;cursor:pointer;font-family:inherit" onclick="rrhhAddVacante()">Agregar vacante</button>'
)
if old1 in content:
    content = content.replace(old1, new1, 1)
    print('Change 1 OK: vacante sheet ids + cancel reset')
    changes += 1
else:
    print('FAIL Change 1')

# ── CHANGE 2: Add edit button to vacante cards in renderRrhh ──
old2 = '<span style="font-size:10px;color:#f59e0b">${escHtml(v.tipo)}</span><button onclick="rrhhDeleteVacante(\'${v.id}\')" style="background:none;border:none;color:var(--t3);cursor:pointer;font-size:12px;padding:2px 4px;font-family:inherit;opacity:.6" title="Eliminar">✕</button>'
new2 = '<span style="font-size:10px;color:#f59e0b">${escHtml(v.tipo)}</span><button onclick="openEditVacante(\'${v.id}\')" style="background:none;border:none;color:var(--t3);cursor:pointer;font-size:12px;padding:2px 4px;font-family:inherit;opacity:.6" title="Editar">✏</button><button onclick="rrhhDeleteVacante(\'${v.id}\')" style="background:none;border:none;color:var(--t3);cursor:pointer;font-size:12px;padding:2px 4px;font-family:inherit;opacity:.6" title="Eliminar">✕</button>'
if old2 in content:
    content = content.replace(old2, new2, 1)
    print('Change 2 OK: edit button added to vacante cards')
    changes += 1
else:
    print('FAIL Change 2')

# ── CHANGE 3: Add _editingVacanteId + openEditVacante + modify rrhhAddVacante ──
old3_pattern = r'function rrhhAddVacante\(\)\{[^\n]*\}'
new3 = (
    "let _editingVacanteId=null;\n"
    "function openEditVacante(id){const data=rrhhLoad();const v=data.vacantes.find(x=>x.id==id);if(!v)return;"
    "_editingVacanteId=id;const sh=document.getElementById('m-rrhh-vacante');if(!sh)return;"
    "sh.querySelector('.sheet-title').textContent='Editar vacante';"
    "const sb=document.getElementById('rrhh-vac-save-btn');if(sb)sb.textContent='Guardar cambios';"
    "const t=document.getElementById('rrhh-vac-titulo');if(t)t.value=v.titulo||'';"
    "const tp=document.getElementById('rrhh-vac-tipo');if(tp)tp.value=v.tipo||'Freelance';"
    "const sk=document.getElementById('rrhh-vac-skills');if(sk)sk.value=v.skills||'';"
    "showSheet(sh);}\n"
    "function rrhhAddVacante(){const t=document.getElementById('rrhh-vac-titulo')?.value?.trim();"
    "if(!t){showToast('Escribe el puesto');return;}const data=rrhhLoad();"
    "if(_editingVacanteId!==null){const v=data.vacantes.find(x=>x.id==_editingVacanteId);"
    "if(v){v.titulo=t;v.tipo=document.getElementById('rrhh-vac-tipo')?.value||v.tipo;"
    "v.skills=document.getElementById('rrhh-vac-skills')?.value?.trim()||v.skills;"
    "rrhhSave(data);closeSheet(document.getElementById('m-rrhh-vacante'));"
    "_editingVacanteId=null;renderRrhh();showToast('Vacante actualizada');return;}}"
    "data.vacantes.push({id:'v'+Date.now(),titulo:t,tipo:document.getElementById('rrhh-vac-tipo')?.value||'Freelance',"
    "skills:document.getElementById('rrhh-vac-skills')?.value?.trim()||''});"
    "rrhhSave(data);closeSheet(document.getElementById('m-rrhh-vacante'));"
    "document.getElementById('rrhh-vac-titulo').value='';"
    "renderRrhh();showToast('✓ Vacante añadida');}"
)
new_content = re.sub(old3_pattern, new3, content, count=1)
if new_content != content:
    content = new_content
    print('Change 3 OK: _editingVacanteId + openEditVacante + rrhhAddVacante updated')
    changes += 1
else:
    print('FAIL Change 3')

# ── CHANGE 4: Add "+" new activity button to s-actividad-detalle header ──
old4 = '      <div class="nb" id="act-search-toggle" onclick="actToggleSearch()"><svg width="18" height="18" fill="none" viewBox="0 0 18 18"><circle cx="8" cy="8" r="5" stroke="currentColor" stroke-width="1.6"/><path d="M12 12l3.5 3.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg></div>'
new4 = (
    '      <div class="nb" onclick="openNewActLog()" title="Nueva entrada">'
    '<svg width="16" height="16" fill="none" viewBox="0 0 16 16">'
    '<path d="M8 3v10M3 8h10" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>'
    '</svg></div>\n'
    '      <div class="nb" id="act-search-toggle" onclick="actToggleSearch()"><svg width="18" height="18" fill="none" viewBox="0 0 18 18"><circle cx="8" cy="8" r="5" stroke="currentColor" stroke-width="1.6"/><path d="M12 12l3.5 3.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg></div>'
)
if old4 in content:
    content = content.replace(old4, new4, 1)
    print('Change 4 OK: + button added to activity header')
    changes += 1
else:
    print('FAIL Change 4')

# ── CHANGE 5: Add m-nueva-actividad sheet before Voice Studio ──
old5 = '\n<!-- VOICE STUDIO (legacy trigger → redirect) -->'
new5 = (
    '\n<!-- ACTIVIDAD IA — Nueva entrada manual -->\n'
    '<div class="overlay" id="m-nueva-actividad" onclick="closeSheet(this)">\n'
    '  <div class="sheet" onclick="event.stopPropagation()">\n'
    '    <div class="sheet-handle"></div>\n'
    '    <div class="sheet-title" id="act-log-sheet-title">Nueva actividad IA</div>\n'
    '    <label style="font-size:13px;color:var(--t2);display:block;margin-bottom:6px">Descripción *</label>\n'
    '    <input class="tinput" id="alog-desc" placeholder="¿Qué hizo el agente?">\n'
    '    <label style="font-size:13px;color:var(--t2);display:block;margin:12px 0 6px">Tipo</label>\n'
    '    <select class="tinput" id="alog-tipo">\n'
    '      <option>código</option><option>diseño</option><option>video</option>'
    '<option>audio</option><option>seo</option><option>estrategia</option>'
    '<option>automatización</option><option>ia</option>\n'
    '    </select>\n'
    '    <label style="font-size:13px;color:var(--t2);display:block;margin:12px 0 6px">Agente IA</label>\n'
    '    <input class="tinput" id="alog-agente" placeholder="Ej. Claude Opus 4.7">\n'
    '    <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">\n'
    '      <div><label style="font-size:13px;color:var(--t2);display:block;margin:12px 0 6px">Duración (min)</label>'
    '<input class="tinput" id="alog-dur" type="number" min="0" placeholder="30"></div>\n'
    '      <div><label style="font-size:13px;color:var(--t2);display:block;margin:12px 0 6px">Costo USD</label>'
    '<input class="tinput" id="alog-costo" type="number" min="0" step="0.01" placeholder="0.00"></div>\n'
    '    </div>\n'
    '    <label style="font-size:13px;color:var(--t2);display:block;margin:12px 0 6px">Proyecto</label>\n'
    '    <input class="tinput" id="alog-proj" placeholder="Nombre del proyecto">\n'
    '    <label style="font-size:13px;color:var(--t2);display:block;margin:12px 0 6px">Resultado</label>\n'
    '    <select class="tinput" id="alog-resultado">\n'
    '      <option value="en-progreso">En progreso</option>'
    '<option value="completado">Completado</option>'
    '<option value="revisión">En revisión</option>\n'
    '    </select>\n'
    '    <div style="display:flex;gap:8px;margin-top:16px">\n'
    '      <button class="btn-ghost" onclick="_actLogEditId=null;closeSheet(document.getElementById(\'m-nueva-actividad\'))">Cancelar</button>\n'
    '      <button id="alog-save-btn" class="btn-full" onclick="saveActLog()">Guardar actividad</button>\n'
    '    </div>\n'
    '  </div>\n'
    '</div>\n'
    '\n<!-- VOICE STUDIO (legacy trigger → redirect) -->'
)
if old5 in content:
    content = content.replace(old5, new5, 1)
    print('Change 5 OK: m-nueva-actividad sheet added')
    changes += 1
else:
    print('FAIL Change 5')

# ── CHANGE 6: Add openNewActLog / openEditActLog / saveActLog before openActividadItem ──
old6 = 'function openActividadItem(id){'
new6 = (
    "let _actLogEditId=null;\n"
    "function openNewActLog(){"
    "_actLogEditId=null;"
    "const sh=document.getElementById('m-nueva-actividad');if(!sh)return;"
    "document.getElementById('act-log-sheet-title').textContent='Nueva actividad IA';"
    "const sb=document.getElementById('alog-save-btn');if(sb)sb.textContent='Guardar actividad';"
    "['alog-desc','alog-agente','alog-proj'].forEach(id=>{const el=document.getElementById(id);if(el)el.value='';});"
    "const dt=document.getElementById('alog-dur');if(dt)dt.value='';"
    "const co=document.getElementById('alog-costo');if(co)co.value='';"
    "const tp=document.getElementById('alog-tipo');if(tp)tp.value='código';"
    "const rs=document.getElementById('alog-resultado');if(rs)rs.value='en-progreso';"
    "showSheet(sh);}\n"
    "function openEditActLog(id){"
    "if(!id)return;"
    "const data=actLogLoad();const e=data.entries.find(x=>x.id===id);if(!e)return;"
    "_actLogEditId=id;"
    "const sh=document.getElementById('m-nueva-actividad');if(!sh)return;"
    "document.getElementById('act-log-sheet-title').textContent='Editar actividad';"
    "const sb=document.getElementById('alog-save-btn');if(sb)sb.textContent='Guardar cambios';"
    "const d=document.getElementById('alog-desc');if(d)d.value=e.desc||'';"
    "const t=document.getElementById('alog-tipo');if(t)t.value=e.tipo||'código';"
    "const ag=document.getElementById('alog-agente');if(ag)ag.value=e.agente||'';"
    "const du=document.getElementById('alog-dur');if(du)du.value=String(e.durMin||'');"
    "const co=document.getElementById('alog-costo');if(co)co.value=String(e.costo||'');"
    "const pr=document.getElementById('alog-proj');if(pr)pr.value=e.proj||'';"
    "const rs=document.getElementById('alog-resultado');if(rs)rs.value=e.resultado||'en-progreso';"
    "showSheet(sh);}\n"
    "function saveActLog(){"
    "const desc=document.getElementById('alog-desc')?.value?.trim();"
    "if(!desc){showToast('Escribe la descripción');return;}"
    "const data=actLogLoad();"
    "const isEdit=_actLogEditId!==null;"
    "const entry={id:isEdit?_actLogEditId:'al'+Date.now(),"
    "ts:isEdit?(data.entries.find(x=>x.id===_actLogEditId)?.ts||Date.now()):Date.now(),"
    "quien:'Victor',"
    "agente:document.getElementById('alog-agente')?.value?.trim()||'Manual',"
    "tipo:document.getElementById('alog-tipo')?.value||'ia',"
    "desc,"
    "proj:document.getElementById('alog-proj')?.value?.trim()||'',"
    "durMin:parseInt(document.getElementById('alog-dur')?.value)||0,"
    "costo:parseFloat(document.getElementById('alog-costo')?.value)||0,"
    "tokens:0,"
    "resultado:document.getElementById('alog-resultado')?.value||'completado',"
    "progreso:document.getElementById('alog-resultado')?.value==='completado'?100:50,"
    "tags:[]};"
    "if(isEdit){const idx=data.entries.findIndex(x=>x.id===_actLogEditId);if(idx>-1)data.entries[idx]=entry;}"
    "else data.entries.unshift(entry);"
    "actLogSave(data);"
    "closeSheet(document.getElementById('m-nueva-actividad'));"
    "const wasEdit=isEdit;_actLogEditId=null;"
    "renderActividadDetalle();"
    "showToast(wasEdit?'Actividad actualizada':'✓ Actividad guardada');}\n"
    "function openActividadItem(id){"
)
if old6 in content:
    content = content.replace(old6, new6, 1)
    print('Change 6 OK: openNewActLog / openEditActLog / saveActLog added')
    changes += 1
else:
    print('FAIL Change 6')

# ── CHANGE 7: Add edit button to s-actividad-item header ──
old7 = '      <div class="nb" onclick="deleteActLogEntry(_actCurrentId)" style="opacity:.6" title="Eliminar"><svg width="14" height="14" fill="none" viewBox="0 0 24 24"><polyline points="3 6 5 6 21 6" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/><path d="M19 6l-1 14H6L5 6" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/><path d="M10 11v6M14 11v6" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg></div>'
new7 = (
    '      <div class="nb" onclick="openEditActLog(_actCurrentId)" title="Editar" style="opacity:.6;font-size:15px">✏</div>\n'
    '      <div class="nb" onclick="deleteActLogEntry(_actCurrentId)" style="opacity:.6" title="Eliminar"><svg width="14" height="14" fill="none" viewBox="0 0 24 24"><polyline points="3 6 5 6 21 6" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/><path d="M19 6l-1 14H6L5 6" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/><path d="M10 11v6M14 11v6" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg></div>'
)
if old7 in content:
    content = content.replace(old7, new7, 1)
    print('Change 7 OK: edit button added to activity item header')
    changes += 1
else:
    print('FAIL Change 7')

with open(path, 'w', encoding='utf-8') as f:
    f.write(content)

print(f'\nDone -- {changes}/7 changes applied')

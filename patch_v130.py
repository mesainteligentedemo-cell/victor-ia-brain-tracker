# coding: utf-8
path = r'C:\Users\inbou\victor-ia-brain-tracker\index.html'

with open(path, 'r', encoding='utf-8') as f:
    content = f.read()

changes = 0

# ── CHANGE 1: Add nt-vence + nt-prioridad fields to task sheet HTML ──
old1 = (
    '    <div style="display:flex;gap:8px">\n'
    '      <div style="flex:1">\n'
    '        <label style="font-size:13px;color:var(--t2);display:block;margin:10px 0 6px">Frecuencia</label>\n'
    '        <select class="tinput" id="nt-freq"><option>Una vez</option><option>Diario</option><option>Semanal</option><option>Mensual</option></select>\n'
    '      </div>\n'
    '      <div style="flex:1">\n'
    '        <label style="font-size:13px;color:var(--t2);display:block;margin:10px 0 6px">Progreso inicial</label>\n'
    '        <select class="tinput" id="nt-progreso"><option value="0">0% — Sin iniciar</option><option value="25">25% — Iniciando</option><option value="50">50% — En progreso</option><option value="75">75% — Casi listo</option><option value="100">100% — Completado</option></select>\n'
    '      </div>\n'
    '    </div>\n'
    '    <button class="btn-full" style="margin-top:16px" onclick="addTask()">+ Crear tarea</button>'
)
new1 = (
    '    <div style="display:flex;gap:8px">\n'
    '      <div style="flex:1">\n'
    '        <label style="font-size:13px;color:var(--t2);display:block;margin:10px 0 6px">Fecha límite</label>\n'
    '        <input class="tinput" id="nt-vence" type="date">\n'
    '      </div>\n'
    '      <div style="flex:1">\n'
    '        <label style="font-size:13px;color:var(--t2);display:block;margin:10px 0 6px">Prioridad</label>\n'
    '        <select class="tinput" id="nt-prioridad"><option value="baja">\U0001f7e2 Baja</option><option value="media">\U0001f7e1 Media</option><option value="alta">\U0001f534 Alta</option></select>\n'
    '      </div>\n'
    '    </div>\n'
    '    <div style="display:flex;gap:8px">\n'
    '      <div style="flex:1">\n'
    '        <label style="font-size:13px;color:var(--t2);display:block;margin:10px 0 6px">Frecuencia</label>\n'
    '        <select class="tinput" id="nt-freq"><option>Una vez</option><option>Diario</option><option>Semanal</option><option>Mensual</option></select>\n'
    '      </div>\n'
    '      <div style="flex:1">\n'
    '        <label style="font-size:13px;color:var(--t2);display:block;margin:10px 0 6px">Progreso inicial</label>\n'
    '        <select class="tinput" id="nt-progreso"><option value="0">0% — Sin iniciar</option><option value="25">25% — Iniciando</option><option value="50">50% — En progreso</option><option value="75">75% — Casi listo</option><option value="100">100% — Completado</option></select>\n'
    '      </div>\n'
    '    </div>\n'
    '    <button class="btn-full" style="margin-top:16px" onclick="addTask()">+ Crear tarea</button>'
)
if old1 in content:
    content = content.replace(old1, new1, 1)
    print('Change 1 OK: due date + priority fields added to task sheet')
    changes += 1
else:
    print('FAIL Change 1')

# ── CHANGE 2: Update addTask to save vence + prioridad ──
old2 = (
    "  const progreso = parseInt(document.getElementById('nt-progreso')?.value || '0');\n"
    "  if(!titulo) { showToast('Escribe el título de la tarea'); return; }\n"
    "  if(_editingTaskIdx!==null && TAREAS[_editingTaskIdx]){\n"
    "    const t=TAREAS[_editingTaskIdx];\n"
    "    t.titulo=titulo;t.asignado=asignado;t.prompt=prompt;t.freq=freq;t.proj=proj;t.progreso=progreso;\n"
    "    t.estado=progreso>=100?'completado':progreso>0?'activo':'pendiente';\n"
    "    _editingTaskIdx=null;\n"
    "    const sh=document.getElementById('m-new-task');if(sh){sh.querySelector('.sheet-title').textContent='Nueva tarea';sh.querySelector('.btn-full').textContent='+ Crear tarea';}\n"
    "    localStorage.setItem('vib-tareas',JSON.stringify(TAREAS));renderTareas();closeSheet(document.getElementById('m-new-task'));showToast('Tarea actualizada');\n"
    "  } else {\n"
    "    TAREAS.push({titulo, prompt, freq, asignado, proj, progreso, estado: progreso>=100?'completado':progreso>0?'activo':'pendiente', creado: new Date().toLocaleDateString('es-MX')});\n"
    "    localStorage.setItem('vib-tareas', JSON.stringify(TAREAS));\n"
    "    renderTareas();\n"
    "    closeSheet(document.getElementById('m-new-task'));\n"
    "    showToast('✓ Tarea creada');\n"
    "  }"
)
new2 = (
    "  const progreso = parseInt(document.getElementById('nt-progreso')?.value || '0');\n"
    "  const vence = document.getElementById('nt-vence')?.value||'';\n"
    "  const prioridad = document.getElementById('nt-prioridad')?.value||'baja';\n"
    "  if(!titulo) { showToast('Escribe el título de la tarea'); return; }\n"
    "  if(_editingTaskIdx!==null && TAREAS[_editingTaskIdx]){\n"
    "    const t=TAREAS[_editingTaskIdx];\n"
    "    t.titulo=titulo;t.asignado=asignado;t.prompt=prompt;t.freq=freq;t.proj=proj;t.progreso=progreso;t.vence=vence;t.prioridad=prioridad;\n"
    "    t.estado=progreso>=100?'completado':progreso>0?'activo':'pendiente';\n"
    "    _editingTaskIdx=null;\n"
    "    const sh=document.getElementById('m-new-task');if(sh){sh.querySelector('.sheet-title').textContent='Nueva tarea';sh.querySelector('.btn-full').textContent='+ Crear tarea';}\n"
    "    localStorage.setItem('vib-tareas',JSON.stringify(TAREAS));renderTareas();closeSheet(document.getElementById('m-new-task'));showToast('Tarea actualizada');\n"
    "  } else {\n"
    "    TAREAS.push({titulo, prompt, freq, asignado, proj, progreso, vence, prioridad, estado: progreso>=100?'completado':progreso>0?'activo':'pendiente', creado: new Date().toLocaleDateString('es-MX')});\n"
    "    localStorage.setItem('vib-tareas', JSON.stringify(TAREAS));\n"
    "    renderTareas();\n"
    "    closeSheet(document.getElementById('m-new-task'));\n"
    "    showToast('✓ Tarea creada');\n"
    "  }"
)
if old2 in content:
    content = content.replace(old2, new2, 1)
    print('Change 2 OK: addTask saves vence + prioridad')
    changes += 1
else:
    print('FAIL Change 2')

# ── CHANGE 3: Update openEditTask to pre-fill vence + prioridad ──
old3 = (
    "function openEditTask(i){const t=TAREAS[i];if(!t)return;_editingTaskIdx=i;const sh=document.getElementById('m-new-task');if(!sh)return;"
    "sh.querySelector('.sheet-title').textContent='Editar tarea';sh.querySelector('.btn-full').textContent='Guardar cambios';"
    "document.getElementById('nt-titulo').value=t.titulo||'';"
    "document.getElementById('nt-asignado').value=t.asignado||'';"
    "document.getElementById('nt-prompt').value=t.prompt||'';"
    "const fr=document.getElementById('nt-freq');if(fr)fr.value=t.freq||'Una vez';"
    "const pg=document.getElementById('nt-progreso');if(pg)pg.value=String(t.progreso||0);"
    "const pr=document.getElementById('nt-proj');if(pr)pr.value=t.proj||'';"
    "showSheet(sh);}"
)
new3 = (
    "function openEditTask(i){const t=TAREAS[i];if(!t)return;_editingTaskIdx=i;const sh=document.getElementById('m-new-task');if(!sh)return;"
    "sh.querySelector('.sheet-title').textContent='Editar tarea';sh.querySelector('.btn-full').textContent='Guardar cambios';"
    "document.getElementById('nt-titulo').value=t.titulo||'';"
    "document.getElementById('nt-asignado').value=t.asignado||'';"
    "document.getElementById('nt-prompt').value=t.prompt||'';"
    "const fr=document.getElementById('nt-freq');if(fr)fr.value=t.freq||'Una vez';"
    "const pg=document.getElementById('nt-progreso');if(pg)pg.value=String(t.progreso||0);"
    "const pr=document.getElementById('nt-proj');if(pr)pr.value=t.proj||'';"
    "const vn=document.getElementById('nt-vence');if(vn)vn.value=t.vence||'';"
    "const prd=document.getElementById('nt-prioridad');if(prd)prd.value=t.prioridad||'baja';"
    "showSheet(sh);}"
)
if old3 in content:
    content = content.replace(old3, new3, 1)
    print('Change 3 OK: openEditTask pre-fills vence + prioridad')
    changes += 1
else:
    print('FAIL Change 3')

# ── CHANGE 4: Update newTaskOpen to reset vence + prioridad ──
old4 = (
    "function newTaskOpen(){_editingTaskIdx=null;const sh=document.getElementById('m-new-task');if(!sh)return;"
    "sh.querySelector('.sheet-title').textContent='Nueva tarea';sh.querySelector('.btn-full').textContent='+ Crear tarea';"
    "['nt-titulo','nt-asignado','nt-prompt'].forEach(fid=>{const el=document.getElementById(fid);if(el)el.value='';});"
    "const fr=document.getElementById('nt-freq');if(fr)fr.value='Una vez';"
    "const pg=document.getElementById('nt-progreso');if(pg)pg.value='0';"
    "const pr=document.getElementById('nt-proj');if(pr)pr.value='';showSheet(sh);}"
)
new4 = (
    "function newTaskOpen(){_editingTaskIdx=null;const sh=document.getElementById('m-new-task');if(!sh)return;"
    "sh.querySelector('.sheet-title').textContent='Nueva tarea';sh.querySelector('.btn-full').textContent='+ Crear tarea';"
    "['nt-titulo','nt-asignado','nt-prompt'].forEach(fid=>{const el=document.getElementById(fid);if(el)el.value='';});"
    "const fr=document.getElementById('nt-freq');if(fr)fr.value='Una vez';"
    "const pg=document.getElementById('nt-progreso');if(pg)pg.value='0';"
    "const pr=document.getElementById('nt-proj');if(pr)pr.value='';"
    "const vn=document.getElementById('nt-vence');if(vn)vn.value='';"
    "const prd=document.getElementById('nt-prioridad');if(prd)prd.value='baja';"
    "showSheet(sh);}"
)
if old4 in content:
    content = content.replace(old4, new4, 1)
    print('Change 4 OK: newTaskOpen resets vence + prioridad')
    changes += 1
else:
    print('FAIL Change 4')

# ── CHANGE 5: Add _taskDueInfo helper + due date in task cards ──
old5 = (
    "    const badgeClass = pct>=100 ? 'b-done' : pct>0 ? 'b-prog' : 'b-pend';\n"
    "    const initials = (t.asignado||'?').split(' ').map(w=>w[0]).join('').slice(0,2).toUpperCase();\n"
    "    const proj = PROYECTOS.find(p=>p.id===t.proj);"
)
new5 = (
    "    const badgeClass = pct>=100 ? 'b-done' : pct>0 ? 'b-prog' : 'b-pend';\n"
    "    const initials = (t.asignado||'?').split(' ').map(w=>w[0]).join('').slice(0,2).toUpperCase();\n"
    "    const proj = PROYECTOS.find(p=>p.id===t.proj);\n"
    "    const _di=(v=>{if(!v)return null;const d=new Date(v+'T12:00:00'),n=new Date();n.setHours(12,0,0,0);"
    "      if(d<n)return{c:'#ef4444',ic:'⚠️',lb:'Vencida '+v.slice(5).replace('-','/')};"
    "      if(d.toDateString()===n.toDateString())return{c:'#f59e0b',ic:'\U0001f514',lb:'Hoy'};"
    "      return{c:'var(--t2)',ic:'\U0001f4c5',lb:v.slice(5).replace('-','/')};});"
    "    const dInfo=_di(t.vence);"
)
if old5 in content:
    content = content.replace(old5, new5, 1)
    print('Change 5 OK: _taskDueInfo helper added')
    changes += 1
else:
    print('FAIL Change 5')

# ── CHANGE 6: Show due date and priority in task card meta ──
old6 = (
    "      <div class=\"task-meta\">\n"
    "        ${t.asignado?`<span class=\"task-tag\">\U0001f464 ${t.asignado}</span>`:''}\n"
    "        ${proj?`<span class=\"task-tag\">${proj.icon} ${proj.nombre}</span>`:''}\n"
    "        ${t.freq?`<span class=\"task-tag\">\U0001f501 ${t.freq}</span>`:''}\n"
    "      </div>"
)
new6 = (
    "      <div class=\"task-header\" style=\"margin-top:2px\">\n"
    "        ${t.prioridad&&t.prioridad!=='baja'?`<span class=\"task-badge\" style=\"background:${t.prioridad==='alta'?'rgba(239,68,68,.15)':'rgba(251,191,36,.15)'};color:${t.prioridad==='alta'?'#ef4444':'#f59e0b'};font-size:10px\">${t.prioridad==='alta'?'\U0001f534':'\U0001f7e1'} ${t.prioridad}</span>`:''}\n"
    "        ${dInfo?`<span class=\"task-tag\" style=\"color:${dInfo.c}\">${dInfo.ic} ${dInfo.lb}</span>`:''}\n"
    "      </div>\n"
    "      <div class=\"task-meta\">\n"
    "        ${t.asignado?`<span class=\"task-tag\">\U0001f464 ${t.asignado}</span>`:''}\n"
    "        ${proj?`<span class=\"task-tag\">${proj.icon} ${proj.nombre}</span>`:''}\n"
    "        ${t.freq&&t.freq!=='Una vez'?`<span class=\"task-tag\">\U0001f501 ${t.freq}</span>`:''}\n"
    "      </div>"
)
if old6 in content:
    content = content.replace(old6, new6, 1)
    print('Change 6 OK: task card shows due date and priority')
    changes += 1
else:
    print('FAIL Change 6')
    import re
    m = re.search(r'class="task-meta".*?asignado.*?</div>', content, re.DOTALL)
    if m:
        print(repr(content[m.start():m.start()+400]))

with open(path, 'w', encoding='utf-8') as f:
    f.write(content)

print(f'\nDone -- {changes}/6 changes applied')
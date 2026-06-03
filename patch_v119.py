# coding: utf-8
path = r'C:\Users\inbou\victor-ia-brain-tracker\index.html'

with open(path, 'r', encoding='utf-8') as f:
    content = f.read()

changes = 0

# ── CHANGE 1: RRHH header add button → newRrhhOpen() ──
old1 = "onclick=\"showSheet('m-rrhh-new')\" title=\"Agregar persona\""
new1 = "onclick=\"newRrhhOpen()\" title=\"Agregar persona\""
if old1 in content:
    content = content.replace(old1, new1, 1)
    print('Change 1 OK: RRHH header -> newRrhhOpen()')
    changes += 1
else:
    print('FAIL Change 1')

# ── CHANGE 2: Capacitación header add button → newCursoOpen() ──
old2 = "onclick=\"showSheet('m-cap-new')\" title=\"Nuevo recurso\""
new2 = "onclick=\"newCursoOpen()\" title=\"Nuevo curso\""
if old2 in content:
    content = content.replace(old2, new2, 1)
    print('Change 2 OK: Cap header -> newCursoOpen()')
    changes += 1
else:
    print('FAIL Change 2')

# ── CHANGE 3: Fix cap sheet "Nombre del deal" label bug ──
old3 = '<label style="font-size:13px;color:var(--t2);display:block;margin-bottom:6px">Nombre del deal</label>'
new3 = '<label style="font-size:13px;color:var(--t2);display:block;margin-bottom:6px">Nombre del curso</label>'
if old3 in content:
    content = content.replace(old3, new3, 1)
    print('Change 3 OK: Fixed "Nombre del deal" label')
    changes += 1
else:
    print('FAIL Change 3 (may already be fixed)')

# ── CHANGE 4: RRHH sheet — add id to save button, fix cancel ──
old4 = (
    '      <button class="btn-ghost" onclick="closeSheet(document.getElementById(\'m-rrhh-new\'))">Cancelar</button>\n'
    '      <button style="flex:1;background:linear-gradient(135deg,#3B82F6,#8B5CF6);color:#fff;border:none;border-radius:10px;padding:12px;font-size:14px;font-weight:700;cursor:pointer;font-family:inherit" onclick="rrhhAddPersona()">Agregar</button>'
)
new4 = (
    '      <button class="btn-ghost" onclick="_editingRrhhId=null;const _sh=document.getElementById(\'m-rrhh-new\');if(_sh){_sh.querySelector(\'.sheet-title\').textContent=\'\\u00bfQui\\u00e9n se une al equipo?\';const _sb=document.getElementById(\'rrhh-save-btn\');if(_sb)_sb.textContent=\'Agregar\';}closeSheet(_sh)">Cancelar</button>\n'
    '      <button id="rrhh-save-btn" style="flex:1;background:linear-gradient(135deg,#3B82F6,#8B5CF6);color:#fff;border:none;border-radius:10px;padding:12px;font-size:14px;font-weight:700;cursor:pointer;font-family:inherit" onclick="rrhhAddPersona()">Agregar</button>'
)
if old4 in content:
    content = content.replace(old4, new4, 1)
    print('Change 4 OK: RRHH sheet buttons updated')
    changes += 1
else:
    print('FAIL Change 4')

# ── CHANGE 5: Cap sheet — add id to save button, fix cancel ──
old5 = (
    '      <button class="btn-ghost" onclick="closeSheet(document.getElementById(\'m-cap-new\'))">Cancelar</button>\n'
    '      <button style="flex:1;background:linear-gradient(135deg,#3B82F6,#8B5CF6);color:#fff;border:none;border-radius:10px;padding:12px;font-size:14px;font-weight:700;cursor:pointer;font-family:inherit" onclick="capAddCurso()">Agregar curso</button>'
)
new5 = (
    '      <button class="btn-ghost" onclick="_editingCursoId=null;const _sh=document.getElementById(\'m-cap-new\');if(_sh){_sh.querySelector(\'.sheet-title\').textContent=\'Nuevo curso\';const _sb=document.getElementById(\'cap-save-btn\');if(_sb)_sb.textContent=\'Agregar curso\';}closeSheet(_sh)">Cancelar</button>\n'
    '      <button id="cap-save-btn" style="flex:1;background:linear-gradient(135deg,#3B82F6,#8B5CF6);color:#fff;border:none;border-radius:10px;padding:12px;font-size:14px;font-weight:700;cursor:pointer;font-family:inherit" onclick="capAddCurso()">Agregar curso</button>'
)
if old5 in content:
    content = content.replace(old5, new5, 1)
    print('Change 5 OK: Cap sheet buttons updated')
    changes += 1
else:
    print('FAIL Change 5')

# ── CHANGE 6: Add RRHH edit/vacante functions + modify rrhhAddPersona ──
old6 = (
    "function rrhhAddPersona(){"
    "const n=document.getElementById('rrhh-new-nombre')?.value?.trim();"
    "if(!n)return;"
    "const data=rrhhLoad();"
    "const emojis={'Activo':'\U0001f464','Freelance':'\U0001f9d1‍\U0001f4bb','Inactivo':'\U0001f465'};"
    "const estado=document.getElementById('rrhh-new-estado')?.value||'Activo';"
    "data.equipo.push({id:'r'+Date.now(),nombre:n,rol:document.getElementById('rrhh-new-rol')?.value?.trim()||'Colaborador',dept:document.getElementById('rrhh-new-dept')?.value?.trim()||'General',estado,emoji:emojis[estado]||'\U0001f464',grad:'135deg,#3B82F6,#8b5cf6'});"
    "rrhhSave(data);"
    "closeSheet(document.getElementById('m-rrhh-new'));"
    "document.getElementById('rrhh-new-nombre').value='';"
    "renderRrhh();"
    "showToast('✓ Persona añadida al equipo');}"
)
new6 = (
    "let _editingRrhhId=null;\n"
    "function newRrhhOpen(){"
    "_editingRrhhId=null;"
    "const sh=document.getElementById('m-rrhh-new');if(!sh)return;"
    "sh.querySelector('.sheet-title').textContent='¿Quién se une al equipo?';"
    "const sb=document.getElementById('rrhh-save-btn');if(sb)sb.textContent='Agregar';"
    "['rrhh-new-nombre','rrhh-new-rol','rrhh-new-dept'].forEach(fid=>{const el=document.getElementById(fid);if(el)el.value='';});"
    "const st=document.getElementById('rrhh-new-estado');if(st)st.value='Activo';"
    "showSheet(sh);}\n"
    "function openEditMember(id){"
    "const data=rrhhLoad();const m=data.equipo.find(x=>x.id===id);if(!m)return;"
    "_editingRrhhId=id;"
    "const sh=document.getElementById('m-rrhh-new');if(!sh)return;"
    "sh.querySelector('.sheet-title').textContent='Editar persona';"
    "const sb=document.getElementById('rrhh-save-btn');if(sb)sb.textContent='Guardar cambios';"
    "document.getElementById('rrhh-new-nombre').value=m.nombre||'';"
    "document.getElementById('rrhh-new-rol').value=m.rol||'';"
    "document.getElementById('rrhh-new-dept').value=m.dept||'';"
    "const st=document.getElementById('rrhh-new-estado');if(st)st.value=m.estado||'Activo';"
    "showSheet(sh);}\n"
    "let _pendingDeleteVacante=null;\n"
    "function rrhhDeleteVacante(id){"
    "if(_pendingDeleteVacante===id){"
    "const data=rrhhLoad();data.vacantes=data.vacantes.filter(v=>v.id!==id);"
    "rrhhSave(data);renderRrhh();showToast('Vacante eliminada');_pendingDeleteVacante=null;"
    "}else{"
    "_pendingDeleteVacante=id;showToast('Toca de nuevo para eliminar');"
    "setTimeout(()=>{if(_pendingDeleteVacante===id)_pendingDeleteVacante=null;},3000);}}\n"
    "function rrhhAddPersona(){"
    "const n=document.getElementById('rrhh-new-nombre')?.value?.trim();"
    "if(!n){showToast('Escribe el nombre');return;}"
    "const data=rrhhLoad();"
    "const emojis={'Activo':'\U0001f464','Freelance':'\U0001f9d1‍\U0001f4bb','Inactivo':'\U0001f465'};"
    "const estado=document.getElementById('rrhh-new-estado')?.value||'Activo';"
    "if(_editingRrhhId!==null){"
    "const m=data.equipo.find(x=>x.id===_editingRrhhId);"
    "if(m){"
    "m.nombre=n;"
    "m.rol=document.getElementById('rrhh-new-rol')?.value?.trim()||m.rol;"
    "m.dept=document.getElementById('rrhh-new-dept')?.value?.trim()||m.dept;"
    "m.estado=estado;m.emoji=emojis[estado]||'\U0001f464';"
    "rrhhSave(data);closeSheet(document.getElementById('m-rrhh-new'));"
    "_editingRrhhId=null;renderRrhh();showToast('Persona actualizada');return;}}\n"
    "data.equipo.push({id:'r'+Date.now(),nombre:n,rol:document.getElementById('rrhh-new-rol')?.value?.trim()||'Colaborador',dept:document.getElementById('rrhh-new-dept')?.value?.trim()||'General',estado,emoji:emojis[estado]||'\U0001f464',grad:'135deg,#3B82F6,#8b5cf6'});"
    "rrhhSave(data);"
    "closeSheet(document.getElementById('m-rrhh-new'));"
    "document.getElementById('rrhh-new-nombre').value='';"
    "renderRrhh();"
    "showToast('✓ Persona añadida al equipo');}"
)
if old6 in content:
    content = content.replace(old6, new6, 1)
    print('Change 6 OK: RRHH edit/vacante functions + rrhhAddPersona updated')
    changes += 1
else:
    print('FAIL Change 6')

# ── CHANGE 7: Add ✏ edit button to RRHH team member cards ──
old7 = '<button onclick="event.stopPropagation();rrhhDeleteMember(\'${m.id}\')" style="background:none;border:none;color:var(--t3);cursor:pointer;padding:4px 6px;font-size:13px;font-family:inherit;flex-shrink:0;opacity:.6" title="Eliminar">✕</button></div>`).join(\'\')'
new7 = '<button onclick="event.stopPropagation();openEditMember(\'${m.id}\')" style="background:none;border:none;color:var(--t3);cursor:pointer;padding:4px 6px;font-size:12px;font-family:inherit;flex-shrink:0;opacity:.6" title="Editar">✏</button><button onclick="event.stopPropagation();rrhhDeleteMember(\'${m.id}\')" style="background:none;border:none;color:var(--t3);cursor:pointer;padding:4px 6px;font-size:13px;font-family:inherit;flex-shrink:0;opacity:.6" title="Eliminar">✕</button></div>`).join(\'\')'
if old7 in content:
    content = content.replace(old7, new7, 1)
    print('Change 7 OK: Edit button added to RRHH team cards')
    changes += 1
else:
    print('FAIL Change 7')

# ── CHANGE 8: Add ✕ delete button to vacante cards in renderRrhh ──
old8 = '<span style="font-size:10px;color:#f59e0b">${escHtml(v.tipo)}</span></div><div style="font-size:11px;color:var(--t3)">${escHtml(v.skills)}</div></div>`).join(\'\')'
new8 = '<div style="display:flex;align-items:center;gap:6px"><span style="font-size:10px;color:#f59e0b">${escHtml(v.tipo)}</span><button onclick="rrhhDeleteVacante(\'${v.id}\')" style="background:none;border:none;color:var(--t3);cursor:pointer;font-size:12px;padding:2px 4px;font-family:inherit;opacity:.6" title="Eliminar">✕</button></div></div><div style="font-size:11px;color:var(--t3)">${escHtml(v.skills)}</div></div>`).join(\'\')'
if old8 in content:
    content = content.replace(old8, new8, 1)
    print('Change 8 OK: Delete button added to vacante cards')
    changes += 1
else:
    print('FAIL Change 8')

# ── CHANGE 9: Add Capacitación edit functions + modify capAddCurso ──
old9 = (
    "function capAddCurso(){"
    "const t=document.getElementById('cap-new-titulo')?.value?.trim();"
    "if(!t)return;"
    "const data=capLoad();"
    "data.cursos.push({id:'cr'+Date.now(),titulo:t,area:document.getElementById('cap-new-area')?.value?.trim()||'General',modulos:parseInt(document.getElementById('cap-new-modulos')?.value)||6,progreso:0,estado:document.getElementById('cap-new-estado')?.value||'Pendiente'});"
    "capSave(data);"
    "closeSheet(document.getElementById('m-cap-new'));"
    "document.getElementById('cap-new-titulo').value='';"
    "renderCapacitacion();"
    "showToast('✓ Curso añadido');}"
)
new9 = (
    "let _editingCursoId=null;\n"
    "function newCursoOpen(){"
    "_editingCursoId=null;"
    "const sh=document.getElementById('m-cap-new');if(!sh)return;"
    "sh.querySelector('.sheet-title').textContent='Nuevo curso';"
    "const sb=document.getElementById('cap-save-btn');if(sb)sb.textContent='Agregar curso';"
    "['cap-new-titulo','cap-new-area'].forEach(fid=>{const el=document.getElementById(fid);if(el)el.value='';});"
    "const mn=document.getElementById('cap-new-modulos');if(mn)mn.value='6';"
    "const st=document.getElementById('cap-new-estado');if(st)st.value='Pendiente';"
    "showSheet(sh);}\n"
    "function openEditCurso(id){"
    "const data=capLoad();const c=data.cursos.find(x=>x.id===id);if(!c)return;"
    "_editingCursoId=id;"
    "const sh=document.getElementById('m-cap-new');if(!sh)return;"
    "sh.querySelector('.sheet-title').textContent='Editar curso';"
    "const sb=document.getElementById('cap-save-btn');if(sb)sb.textContent='Guardar cambios';"
    "document.getElementById('cap-new-titulo').value=c.titulo||'';"
    "document.getElementById('cap-new-area').value=c.area||'';"
    "const mn=document.getElementById('cap-new-modulos');if(mn)mn.value=String(c.modulos||6);"
    "const st=document.getElementById('cap-new-estado');if(st)st.value=c.estado||'Pendiente';"
    "showSheet(sh);}\n"
    "function capAddCurso(){"
    "const t=document.getElementById('cap-new-titulo')?.value?.trim();"
    "if(!t){showToast('Escribe el nombre del curso');return;}"
    "const data=capLoad();"
    "if(_editingCursoId!==null){"
    "const c=data.cursos.find(x=>x.id===_editingCursoId);"
    "if(c){"
    "c.titulo=t;"
    "c.area=document.getElementById('cap-new-area')?.value?.trim()||c.area;"
    "c.modulos=parseInt(document.getElementById('cap-new-modulos')?.value)||c.modulos;"
    "c.estado=document.getElementById('cap-new-estado')?.value||c.estado;"
    "capSave(data);closeSheet(document.getElementById('m-cap-new'));"
    "_editingCursoId=null;renderCapacitacion();showToast('Curso actualizado');return;}}\n"
    "data.cursos.push({id:'cr'+Date.now(),titulo:t,area:document.getElementById('cap-new-area')?.value?.trim()||'General',modulos:parseInt(document.getElementById('cap-new-modulos')?.value)||6,progreso:0,estado:document.getElementById('cap-new-estado')?.value||'Pendiente'});"
    "capSave(data);"
    "closeSheet(document.getElementById('m-cap-new'));"
    "document.getElementById('cap-new-titulo').value='';"
    "renderCapacitacion();"
    "showToast('✓ Curso añadido');}"
)
if old9 in content:
    content = content.replace(old9, new9, 1)
    print('Change 9 OK: Cap edit functions + capAddCurso updated')
    changes += 1
else:
    print('FAIL Change 9')

# ── CHANGE 10: Add ✏ edit button to course cards in renderCapacitacion ──
old10 = '<button onclick="capDeleteCurso(\'${c.id}\')" style="width:30px;padding:6px;border-radius:8px;background:var(--bg3);border:1px solid var(--b);color:var(--t3);font-size:12px;cursor:pointer;font-family:inherit">✕</button></div></div>`'
new10 = '<button onclick="openEditCurso(\'${c.id}\')" style="width:30px;padding:6px;border-radius:8px;background:var(--bg3);border:1px solid var(--b);color:var(--t3);font-size:12px;cursor:pointer;font-family:inherit">✏</button><button onclick="capDeleteCurso(\'${c.id}\')" style="width:30px;padding:6px;border-radius:8px;background:var(--bg3);border:1px solid var(--b);color:var(--t3);font-size:12px;cursor:pointer;font-family:inherit">✕</button></div></div>`'
if old10 in content:
    content = content.replace(old10, new10, 1)
    print('Change 10 OK: Edit button added to course cards')
    changes += 1
else:
    print('FAIL Change 10')

with open(path, 'w', encoding='utf-8') as f:
    f.write(content)

print(f'\nDone — {changes}/10 changes applied')
# coding: utf-8
path = r'C:\Users\inbou\victor-ia-brain-tracker\index.html'

with open(path, 'r', encoding='utf-8') as f:
    content = f.read()

changes = 0

# ── CHANGE 1: Add id/title to nota sheet + fix cancel + fix save btn ──
old1 = (
    '    <div class="sheet-title">Agregar nota</div>\n'
    '    <textarea class="tinput" id="nota-text" rows="4" placeholder="Nota sobre este cliente..." style="resize:none;margin-bottom:12px"></textarea>\n'
    '    <button class="btn-full" onclick="saveNota()">Guardar nota</button>\n'
    '    <button class="btn-ghost" onclick="closeSheet(document.getElementById(\'m-add-nota\'))">Cancelar</button>'
)
new1 = (
    '    <div class="sheet-title" id="nota-sheet-title">Agregar nota</div>\n'
    '    <textarea class="tinput" id="nota-text" rows="4" placeholder="Nota sobre este cliente..." style="resize:none;margin-bottom:12px"></textarea>\n'
    '    <button class="btn-full" id="nota-save-btn" onclick="saveNota()">Guardar nota</button>\n'
    '    <button class="btn-ghost" onclick="_editingNotaId=null;_editingNotaIdx=null;'
    'const _nsh=document.getElementById(\'m-add-nota\');'
    'if(_nsh){_nsh.querySelector(\'.sheet-title\').textContent=\'Agregar nota\';'
    'const _nsb=document.getElementById(\'nota-save-btn\');if(_nsb)_nsb.textContent=\'Guardar nota\';}'
    'document.getElementById(\'nota-text\').value=\'\';'
    'closeSheet(document.getElementById(\'m-add-nota\'))">Cancelar</button>'
)
if old1 in content:
    content = content.replace(old1, new1, 1)
    print('Change 1 OK: nota sheet updated with ids + cancel reset')
    changes += 1
else:
    print('FAIL Change 1')

# ── CHANGE 2: Change "nota" chip in project detail to openNotaNew() ──
old2 = '<div class="chip" onclick="showSheet(\'m-add-nota\')">📝 Nota</div>\n      <div class="chip" onclick="deleteProject'
new2 = '<div class="chip" onclick="openNotaNew()">📝 Nota</div>\n      <div class="chip" onclick="deleteProject'
if old2 in content:
    content = content.replace(old2, new2, 1)
    print('Change 2 OK: project detail nota chip -> openNotaNew()')
    changes += 1
else:
    print('FAIL Change 2')

# ── CHANGE 3: Change "nota" chip in client detail to openNotaNew() ──
old3 = '<div class="chip" onclick="showSheet(\'m-add-nota\')">📝 Nota</div>\n      ${c.url'
new3 = '<div class="chip" onclick="openNotaNew()">📝 Nota</div>\n      ${c.url'
if old3 in content:
    content = content.replace(old3, new3, 1)
    print('Change 3 OK: client detail nota chip -> openNotaNew()')
    changes += 1
else:
    print('FAIL Change 3')

# ── CHANGE 4: Change client detail header + button -> openNotaNew() ──
old4 = 'onclick="showSheet(\'m-add-nota\')"><svg width="16" height="16" fill="none"><path d="M8 3v10M3 8h10" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg></div>\n    </div>\n    <div class="sb-body" id="cd-body">'
new4 = 'onclick="openNotaNew()"><svg width="16" height="16" fill="none"><path d="M8 3v10M3 8h10" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg></div>\n    </div>\n    <div class="sb-body" id="cd-body">'
if old4 in content:
    content = content.replace(old4, new4, 1)
    print('Change 4 OK: client detail header note btn -> openNotaNew()')
    changes += 1
else:
    print('FAIL Change 4')

# ── CHANGE 5: Add edit button to project notes ──
old5 = '<button onclick="deleteNota(\'${id}\',${ni})" style="background:none;border:none;color:var(--t3);cursor:pointer;font-size:13px;padding:2px 4px;font-family:inherit;opacity:.6" title="Eliminar nota">✕</button></div></div>`).join(\'\')}` : \'\'}'
new5 = '<button onclick="openEditNota(\'${id}\',${ni})" style="background:none;border:none;color:var(--t3);cursor:pointer;font-size:12px;padding:2px 4px;font-family:inherit;opacity:.6" title="Editar nota">✏</button><button onclick="deleteNota(\'${id}\',${ni})" style="background:none;border:none;color:var(--t3);cursor:pointer;font-size:13px;padding:2px 4px;font-family:inherit;opacity:.6" title="Eliminar nota">✕</button></div></div>`).join(\'\')}` : \'\'}'
if old5 in content:
    content = content.replace(old5, new5, 1)
    print('Change 5 OK: edit button added to project notes')
    changes += 1
else:
    print('FAIL Change 5')

# ── CHANGE 6: Add edit button to client notes ──
old6 = '<button onclick="deleteNota(\'${id}\',${ni})" style="background:none;border:none;color:var(--t3);cursor:pointer;font-size:13px;padding:2px 4px;font-family:inherit;opacity:.6" title="Eliminar nota">✕</button></div></div>`).join(\'\')'
new6 = '<button onclick="openEditNota(\'${id}\',${ni})" style="background:none;border:none;color:var(--t3);cursor:pointer;font-size:12px;padding:2px 4px;font-family:inherit;opacity:.6" title="Editar nota">✏</button><button onclick="deleteNota(\'${id}\',${ni})" style="background:none;border:none;color:var(--t3);cursor:pointer;font-size:13px;padding:2px 4px;font-family:inherit;opacity:.6" title="Eliminar nota">✕</button></div></div>`).join(\'\')'
if old6 in content:
    content = content.replace(old6, new6, 1)
    print('Change 6 OK: edit button added to client notes')
    changes += 1
else:
    print('FAIL Change 6')

# ── CHANGE 7: Add openNotaNew / openEditNota functions + modify saveNota ──
old7 = (
    "function saveNota() {\n"
    "  const texto = document.getElementById('nota-text').value.trim();\n"
    "  if(!texto) return;\n"
    "  const id = currentClientId || currentProjId;\n"
    "  if(!NOTAS[id]) NOTAS[id] = [];\n"
    "  NOTAS[id].push({texto, fecha: new Date().toLocaleDateString('es-MX')});\n"
    "  localStorage.setItem('vib-notas', JSON.stringify(NOTAS));\n"
    "  document.getElementById('nota-text').value = '';\n"
    "  closeSheet(document.getElementById('m-add-nota'));\n"
    "  showToast('\\u2713 Nota guardada');\n"
    "  if(currentClientId) openClient(currentClientId);\n"
    "  else if(currentProjId) openProject(currentProjId);\n"
    "}"
)
new7 = (
    "let _editingNotaId=null,_editingNotaIdx=null;\n"
    "function openNotaNew(){\n"
    "  _editingNotaId=null;_editingNotaIdx=null;\n"
    "  const sh=document.getElementById('m-add-nota');if(!sh)return;\n"
    "  sh.querySelector('.sheet-title').textContent='Agregar nota';\n"
    "  const sb=document.getElementById('nota-save-btn');if(sb)sb.textContent='Guardar nota';\n"
    "  document.getElementById('nota-text').value='';\n"
    "  showSheet(sh);\n"
    "}\n"
    "function openEditNota(id,idx){\n"
    "  if(!NOTAS[id]||!NOTAS[id][idx])return;\n"
    "  _editingNotaId=id;_editingNotaIdx=idx;\n"
    "  const sh=document.getElementById('m-add-nota');if(!sh)return;\n"
    "  sh.querySelector('.sheet-title').textContent='Editar nota';\n"
    "  const sb=document.getElementById('nota-save-btn');if(sb)sb.textContent='Guardar cambios';\n"
    "  document.getElementById('nota-text').value=NOTAS[id][idx].texto||'';\n"
    "  showSheet(sh);\n"
    "}\n"
    "function saveNota() {\n"
    "  const texto = document.getElementById('nota-text').value.trim();\n"
    "  if(!texto){showToast('Escribe algo para guardar');return;}\n"
    "  if(_editingNotaId!==null&&_editingNotaIdx!==null&&NOTAS[_editingNotaId]&&NOTAS[_editingNotaId][_editingNotaIdx]){\n"
    "    NOTAS[_editingNotaId][_editingNotaIdx].texto=texto;\n"
    "    NOTAS[_editingNotaId][_editingNotaIdx].fecha=new Date().toLocaleDateString('es-MX');\n"
    "    localStorage.setItem('vib-notas',JSON.stringify(NOTAS));\n"
    "    document.getElementById('nota-text').value='';\n"
    "    closeSheet(document.getElementById('m-add-nota'));\n"
    "    showToast('Nota actualizada');\n"
    "    const sid=_editingNotaId;\n"
    "    _editingNotaId=null;_editingNotaIdx=null;\n"
    "    if(currentClientId===sid)openClient(sid);\n"
    "    else if(currentProjId===sid)openProject(sid);\n"
    "    return;\n"
    "  }\n"
    "  const id = currentClientId || currentProjId;\n"
    "  if(!NOTAS[id]) NOTAS[id] = [];\n"
    "  NOTAS[id].push({texto, fecha: new Date().toLocaleDateString('es-MX')});\n"
    "  localStorage.setItem('vib-notas', JSON.stringify(NOTAS));\n"
    "  document.getElementById('nota-text').value = '';\n"
    "  closeSheet(document.getElementById('m-add-nota'));\n"
    "  showToast('\\u2713 Nota guardada');\n"
    "  if(currentClientId) openClient(currentClientId);\n"
    "  else if(currentProjId) openProject(currentProjId);\n"
    "}"
)
if old7 in content:
    content = content.replace(old7, new7, 1)
    print('Change 7 OK: openNotaNew/openEditNota/saveNota updated')
    changes += 1
else:
    print('FAIL Change 7')

with open(path, 'w', encoding='utf-8') as f:
    f.write(content)

print(f'\nDone -- {changes}/7 changes applied')

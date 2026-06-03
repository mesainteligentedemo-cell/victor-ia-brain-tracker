# coding: utf-8
path = r'C:\Users\inbou\victor-ia-brain-tracker\index.html'

with open(path, 'r', encoding='utf-8') as f:
    content = f.read()

changes = 0

# ── CHANGE 1: Add deleteNota function after saveNota ──
old1 = (
    "function saveNota() {\n"
    "  const texto = document.getElementById('nota-text').value.trim();\n"
    "  if(!texto) return;\n"
    "  const id = currentClientId || currentProjId;\n"
    "  if(!NOTAS[id]) NOTAS[id] = [];\n"
    "  NOTAS[id].push({texto, fecha: new Date().toLocaleDateString('es-MX')});\n"
    "  localStorage.setItem('vib-notas', JSON.stringify(NOTAS));\n"
    "  document.getElementById('nota-text').value = '';\n"
    "  closeSheet(document.getElementById('m-add-nota'));\n"
    "  showToast('✓ Nota guardada');\n"
    "  if(currentClientId) openClient(currentClientId);\n"
    "  else if(currentProjId) openProject(currentProjId);\n"
    "}"
)
new1 = (
    old1 +
    "\n\nfunction deleteNota(id,idx){\n"
    "  if(!NOTAS[id])return;\n"
    "  NOTAS[id].splice(idx,1);\n"
    "  localStorage.setItem('vib-notas',JSON.stringify(NOTAS));\n"
    "  showToast('Nota eliminada');\n"
    "  if(currentClientId===id)openClient(id);\n"
    "  else if(currentProjId===id)openProject(id);\n"
    "}"
)
if old1 in content:
    content = content.replace(old1, new1, 1)
    print('Change 1 OK: deleteNota function')
    changes += 1
else:
    print('FAIL Change 1')

# ── CHANGE 2: Note cards in openProject — add ✕ delete button ──
old2 = "${notas.length ? `<div class=\"sec\">Notas</div>${notas.map(n=>`<div class=\"card\"><div style=\"font-size:14px;line-height:1.6\">${n.texto}</div><div style=\"font-size:12px;color:var(--t3);margin-top:6px\">${n.fecha}</div></div>`).join('')}` : ''}"
new2 = "${notas.length ? `<div class=\"sec\">Notas</div>${notas.map((n,ni)=>`<div class=\"card\"><div style=\"font-size:14px;line-height:1.6\">${n.texto}</div><div style=\"display:flex;justify-content:space-between;align-items:center;margin-top:6px\"><span style=\"font-size:12px;color:var(--t3)\">${n.fecha}</span><button onclick=\"deleteNota('${id}',${ni})\" style=\"background:none;border:none;color:var(--t3);cursor:pointer;font-size:13px;padding:2px 4px;font-family:inherit;opacity:.6\" title=\"Eliminar nota\">✕</button></div></div>`).join('')}` : ''}"

if old2 in content:
    content = content.replace(old2, new2, 1)
    print('Change 2 OK: note delete button in openProject')
    changes += 1
else:
    print('FAIL Change 2')

# ── CHANGE 3: Note cards in openClient — add ✕ delete button ──
old3 = "${notas.map(n=>`<div class=\"card\"><div style=\"font-size:14px;line-height:1.6\">${n.texto}</div><div style=\"font-size:12px;color:var(--t3);margin-top:6px\">${n.fecha}</div></div>`).join('')}"
new3 = "${notas.map((n,ni)=>`<div class=\"card\"><div style=\"font-size:14px;line-height:1.6\">${n.texto}</div><div style=\"display:flex;justify-content:space-between;align-items:center;margin-top:6px\"><span style=\"font-size:12px;color:var(--t3)\">${n.fecha}</span><button onclick=\"deleteNota('${id}',${ni})\" style=\"background:none;border:none;color:var(--t3);cursor:pointer;font-size:13px;padding:2px 4px;font-family:inherit;opacity:.6\" title=\"Eliminar nota\">✕</button></div></div>`).join('')}"

if old3 in content:
    content = content.replace(old3, new3, 1)
    print('Change 3 OK: note delete button in openClient')
    changes += 1
else:
    print('FAIL Change 3')

# ── CHANGE 4: Add rrhhDeleteMember (double-tap) before renderRrhh ──
old4 = "function rrhhAddPersona(){"
new4 = (
    "let _pendingDeleteRrhh=null;\n"
    "function rrhhDeleteMember(id){\n"
    "  if(_pendingDeleteRrhh===id){\n"
    "    const data=rrhhLoad();data.equipo=data.equipo.filter(m=>m.id!==id);\n"
    "    rrhhSave(data);renderRrhh();showToast('Persona eliminada del equipo');\n"
    "    _pendingDeleteRrhh=null;\n"
    "  } else {\n"
    "    _pendingDeleteRrhh=id;\n"
    "    showToast('Toca de nuevo para eliminar');\n"
    "    setTimeout(()=>{if(_pendingDeleteRrhh===id)_pendingDeleteRrhh=null;},3000);\n"
    "  }\n"
    "}\n"
    "function rrhhAddPersona(){"
)
if old4 in content:
    content = content.replace(old4, new4, 1)
    print('Change 4 OK: rrhhDeleteMember function')
    changes += 1
else:
    print('FAIL Change 4')

# ── CHANGE 5: Add delete button to RRHH team member card ──
# The card ends with the estado span — add an ✕ button after it
old5 = '<span style="font-size:10px;color:${m.estado===\'Activo\'?\'#10b981\':\'#f59e0b\'};background:${m.estado===\'Activo\'?\'rgba(16,185,129,.1)\':\'rgba(245,158,11,.1)\'};padding:3px 8px;border-radius:20px;flex-shrink:0">${m.estado}</span></div>`)'
new5 = '<span style="font-size:10px;color:${m.estado===\'Activo\'?\'#10b981\':\'#f59e0b\'};background:${m.estado===\'Activo\'?\'rgba(16,185,129,.1)\':\'rgba(245,158,11,.1)\'};padding:3px 8px;border-radius:20px;flex-shrink:0">${m.estado}</span><button onclick="event.stopPropagation();rrhhDeleteMember(\'${m.id}\')" style="background:none;border:none;color:var(--t3);cursor:pointer;padding:4px 6px;font-size:13px;font-family:inherit;flex-shrink:0;opacity:.6" title="Eliminar">✕</button></div>`)'

if old5 in content:
    content = content.replace(old5, new5, 1)
    print('Change 5 OK: delete button in RRHH team card')
    changes += 1
else:
    print('FAIL Change 5')

# ── CHANGE 6: Add double-tap guard to deleteCustomAgent ──
old6 = (
    "function deleteCustomAgent(id) {\n"
    "  const stored = JSON.parse(localStorage.getItem('vib-custom-agents')||'[]');\n"
    "  const updated = stored.filter(a => a.id!==id);\n"
    "  localStorage.setItem('vib-custom-agents', JSON.stringify(updated));\n"
    "  renderCustomAgentsList();\n"
    "  renderAgents();\n"
    "  renderAgentSelectList();\n"
    "  showToast('Agente eliminado');\n"
    "}"
)
new6 = (
    "let _pendingDeleteAgent=null;\n"
    "function deleteCustomAgent(id) {\n"
    "  if(_pendingDeleteAgent===id){\n"
    "    const stored = JSON.parse(localStorage.getItem('vib-custom-agents')||'[]');\n"
    "    const updated = stored.filter(a => a.id!==id);\n"
    "    localStorage.setItem('vib-custom-agents', JSON.stringify(updated));\n"
    "    renderCustomAgentsList();\n"
    "    renderAgents();\n"
    "    renderAgentSelectList();\n"
    "    showToast('Agente eliminado');\n"
    "    _pendingDeleteAgent=null;\n"
    "  } else {\n"
    "    _pendingDeleteAgent=id;\n"
    "    showToast('Toca de nuevo para eliminar');\n"
    "    setTimeout(()=>{if(_pendingDeleteAgent===id)_pendingDeleteAgent=null;},3000);\n"
    "  }\n"
    "}"
)
if old6 in content:
    content = content.replace(old6, new6, 1)
    print('Change 6 OK: double-tap guard for deleteCustomAgent')
    changes += 1
else:
    print('FAIL Change 6')

with open(path, 'w', encoding='utf-8') as f:
    f.write(content)

print(f'\nDone — {changes}/6 changes applied')

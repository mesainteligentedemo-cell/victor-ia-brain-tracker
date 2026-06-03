# coding: utf-8
path = r'C:\Users\inbou\victor-ia-brain-tracker\index.html'

with open(path, 'r', encoding='utf-8') as f:
    content = f.read()

changes = 0

# ── CHANGE 1: Add deleteProject / deleteClient functions after openChatWithProject ──
old1 = "function openChatWithProject(id) {\n  const p = PROYECTOS.find(x => x.id === id);\n  goBack();\n  setTimeout(()=>{\n    document.getElementById('chat-input').value = `Quiero hacer una tarea para el proyecto ${p.nombre}. `;\n    showScreen('s-chat');\n    document.getElementById('chat-input').focus();\n  },300);\n}"

new1 = (
    old1 +
    "\n\nlet _pendingDeleteProj=null;\n"
    "function deleteProject(id){\n"
    "  if(_pendingDeleteProj===id){\n"
    "    const idx=PROYECTOS.findIndex(x=>x.id===id);\n"
    "    if(idx>-1)PROYECTOS.splice(idx,1);\n"
    "    saveProyectos();renderProjects(activeProjFilter);goBack();showToast('Proyecto eliminado');\n"
    "    _pendingDeleteProj=null;\n"
    "  } else {\n"
    "    _pendingDeleteProj=id;\n"
    "    showToast('Toca de nuevo para eliminar');\n"
    "    setTimeout(()=>{if(_pendingDeleteProj===id)_pendingDeleteProj=null;},3000);\n"
    "  }\n"
    "}\n"
    "\nlet _pendingDeleteClient=null;\n"
    "function deleteClient(id){\n"
    "  if(_pendingDeleteClient===id){\n"
    "    const idx=CLIENTES.findIndex(x=>x.id===id);\n"
    "    if(idx>-1)CLIENTES.splice(idx,1);\n"
    "    saveClientes();renderClients(activeClientFilter);goBack();showToast('Cliente eliminado');\n"
    "    _pendingDeleteClient=null;\n"
    "  } else {\n"
    "    _pendingDeleteClient=id;\n"
    "    showToast('Toca de nuevo para eliminar');\n"
    "    setTimeout(()=>{if(_pendingDeleteClient===id)_pendingDeleteClient=null;},3000);\n"
    "  }\n"
    "}"
)

if old1 in content:
    content = content.replace(old1, new1, 1)
    print('Change 1 OK: deleteProject / deleteClient functions')
    changes += 1
else:
    print('FAIL Change 1')

# ── CHANGE 2: Add ✕ Eliminar chip to openProject detail (after Nota chip) ──
old2 = "      <div class=\"chip\" onclick=\"openEditProj('${id}')\">✏ Editar</div>\n      <div class=\"chip\" onclick=\"showSheet('m-add-nota')\">📝 Nota</div>\n    </div>\n    <div class=\"sec\">Detalles</div>"
new2 = "      <div class=\"chip\" onclick=\"openEditProj('${id}')\">✏ Editar</div>\n      <div class=\"chip\" onclick=\"showSheet('m-add-nota')\">📝 Nota</div>\n      <div class=\"chip\" onclick=\"deleteProject('${id}')\" style=\"opacity:.55\">✕ Eliminar</div>\n    </div>\n    <div class=\"sec\">Detalles</div>"

if old2 in content:
    content = content.replace(old2, new2, 1)
    print('Change 2 OK: delete chip in project detail')
    changes += 1
else:
    print('FAIL Change 2')

# ── CHANGE 3: Add ✕ Eliminar chip to openClient detail (after url chip) ──
old3 = "      ${c.url?`<div class=\"chip\" onclick=\"window.open('https://${c.url}','_blank')\">🔗 Ver propuesta</div>`:''}\n    </div>\n  `;"
new3 = "      ${c.url?`<div class=\"chip\" onclick=\"window.open('https://${c.url}','_blank')\">🔗 Ver propuesta</div>`:''}\n      <div class=\"chip\" onclick=\"deleteClient('${id}')\" style=\"opacity:.55\">✕ Eliminar</div>\n    </div>\n  `;"

if old3 in content:
    content = content.replace(old3, new3, 1)
    print('Change 3 OK: delete chip in client detail')
    changes += 1
else:
    print('FAIL Change 3')

with open(path, 'w', encoding='utf-8') as f:
    f.write(content)

print(f'\nDone — {changes}/3 changes applied')

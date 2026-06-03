# coding: utf-8
path = r'C:\Users\inbou\victor-ia-brain-tracker\index.html'

with open(path, 'r', encoding='utf-8') as f:
    content = f.read()

changes = 0

# ── CHANGE 1: Modify addProject to handle edit mode, add helper fns before it ──
old1 = (
    "function addProject() {\n"
    "  const nombre = document.getElementById('np-nombre').value.trim();\n"
    "  if(!nombre) return;\n"
    "  const id = 'p-'+Date.now();\n"
    "  PROYECTOS.unshift({id,nombre,estado:document.getElementById('np-estado').value,url:document.getElementById('np-url').value.trim(),carpeta:'',icon:'\U0001f4c1',color:'#888888',desc:document.getElementById('np-desc').value.trim(),lastUpdate:new Date().toLocaleDateString('es-MX')});\n"
    "  saveProyectos();\n"
    "  renderProjects(activeProjFilter);\n"
    "  closeSheet(document.getElementById('m-new-proj'));\n"
    "  showToast('✓ Proyecto guardado');\n"
    "}"
)
new1 = (
    "let _editingProjId=null;\n"
    "function newProjOpen(){"
    "_editingProjId=null;"
    "const sh=document.getElementById('m-new-proj');if(!sh)return;"
    "sh.querySelector('.sheet-title').textContent='Nuevo proyecto';"
    "sh.querySelector('.btn-full').textContent='Crear proyecto';"
    "['np-nombre','np-desc','np-url'].forEach(fid=>{const el=document.getElementById(fid);if(el)el.value='';});"
    "const st=document.getElementById('np-estado');if(st)st.value='activo';"
    "showSheet(sh);}\n"
    "function cancelProjSheet(){"
    "_editingProjId=null;"
    "const sh=document.getElementById('m-new-proj');"
    "if(sh){sh.querySelector('.sheet-title').textContent='Nuevo proyecto';"
    "sh.querySelector('.btn-full').textContent='Crear proyecto';}"
    "closeSheet(sh);}\n"
    "function openEditProj(id){"
    "const p=PROYECTOS.find(x=>x.id===id);if(!p)return;"
    "_editingProjId=id;"
    "const sh=document.getElementById('m-new-proj');if(!sh)return;"
    "sh.querySelector('.sheet-title').textContent='Editar proyecto';"
    "sh.querySelector('.btn-full').textContent='Guardar cambios';"
    "document.getElementById('np-nombre').value=p.nombre||'';"
    "document.getElementById('np-desc').value=p.desc||'';"
    "document.getElementById('np-url').value=p.url||'';"
    "const st=document.getElementById('np-estado');if(st)st.value=p.estado||'activo';"
    "showSheet(sh);}\n"
    "function addProject() {\n"
    "  const nombre = document.getElementById('np-nombre').value.trim();\n"
    "  if(!nombre) return;\n"
    "  if(_editingProjId){\n"
    "    const p=PROYECTOS.find(x=>x.id===_editingProjId);\n"
    "    if(p){p.nombre=nombre;p.desc=document.getElementById('np-desc').value.trim();p.url=document.getElementById('np-url').value.trim();p.estado=document.getElementById('np-estado').value;p.lastUpdate=new Date().toLocaleDateString('es-MX');}\n"
    "    const eid=_editingProjId;_editingProjId=null;\n"
    "    const sh=document.getElementById('m-new-proj');if(sh){sh.querySelector('.sheet-title').textContent='Nuevo proyecto';sh.querySelector('.btn-full').textContent='Crear proyecto';}\n"
    "    saveProyectos();renderProjects(activeProjFilter);closeSheet(document.getElementById('m-new-proj'));openProject(eid);showToast('✓ Proyecto actualizado');\n"
    "  } else {\n"
    "    const id = 'p-'+Date.now();\n"
    "    PROYECTOS.unshift({id,nombre,estado:document.getElementById('np-estado').value,url:document.getElementById('np-url').value.trim(),carpeta:'',icon:'\U0001f4c1',color:'#888888',desc:document.getElementById('np-desc').value.trim(),lastUpdate:new Date().toLocaleDateString('es-MX')});\n"
    "    saveProyectos();\n"
    "    renderProjects(activeProjFilter);\n"
    "    closeSheet(document.getElementById('m-new-proj'));\n"
    "    showToast('✓ Proyecto guardado');\n"
    "  }\n"
    "}"
)
if old1 in content:
    content = content.replace(old1, new1, 1)
    print('Change 1 OK: addProject + edit helpers')
    changes += 1
else:
    print('FAIL Change 1')

# ── CHANGE 2: Modify addClient to handle edit mode, add helper fns before it ──
old2 = (
    "function addClient() {\n"
    "  const nombre = document.getElementById('nc-nombre').value.trim();\n"
    "  const empresa = document.getElementById('nc-empresa').value.trim();\n"
    "  const tipo = document.getElementById('nc-tipo').value.trim();\n"
    "  const estado = document.getElementById('nc-etapa').value;\n"
    "  if(!nombre) return;\n"
    "  CLIENTES.unshift({id:'c-'+Date.now(),nombre,empresa,estado,tipo,valor:0,moneda:'MXN',url:'',urgencia:'baja',nota:'Nuevo cliente'});\n"
    "  saveClientes();\n"
    "  renderClients(activeClientFilter);\n"
    "  renderHomeDashboard('dashboard');\n"
    "  closeSheet(document.getElementById('m-new-client'));\n"
    "  showToast('✓ Cliente creado');\n"
    "}"
)
new2 = (
    "let _editingClientId=null;\n"
    "function newClientOpen(){"
    "_editingClientId=null;"
    "const sh=document.getElementById('m-new-client');if(!sh)return;"
    "sh.querySelector('.sheet-title').textContent='Nuevo cliente';"
    "sh.querySelector('.btn-full').textContent='Crear cliente';"
    "['nc-nombre','nc-empresa','nc-tipo'].forEach(fid=>{const el=document.getElementById(fid);if(el)el.value='';});"
    "const st=document.getElementById('nc-etapa');if(st)st.value='prospecto';"
    "showSheet(sh);}\n"
    "function cancelClientSheet(){"
    "_editingClientId=null;"
    "const sh=document.getElementById('m-new-client');"
    "if(sh){sh.querySelector('.sheet-title').textContent='Nuevo cliente';"
    "sh.querySelector('.btn-full').textContent='Crear cliente';}"
    "closeSheet(sh);}\n"
    "function openEditClient(id){"
    "const c=CLIENTES.find(x=>x.id===id);if(!c)return;"
    "_editingClientId=id;"
    "const sh=document.getElementById('m-new-client');if(!sh)return;"
    "sh.querySelector('.sheet-title').textContent='Editar cliente';"
    "sh.querySelector('.btn-full').textContent='Guardar cambios';"
    "document.getElementById('nc-nombre').value=c.nombre||'';"
    "document.getElementById('nc-empresa').value=c.empresa||'';"
    "document.getElementById('nc-tipo').value=c.tipo||'';"
    "const st=document.getElementById('nc-etapa');if(st)st.value=c.estado||'prospecto';"
    "showSheet(sh);}\n"
    "function addClient() {\n"
    "  const nombre = document.getElementById('nc-nombre').value.trim();\n"
    "  const empresa = document.getElementById('nc-empresa').value.trim();\n"
    "  const tipo = document.getElementById('nc-tipo').value.trim();\n"
    "  const estado = document.getElementById('nc-etapa').value;\n"
    "  if(!nombre) return;\n"
    "  if(_editingClientId){\n"
    "    const c=CLIENTES.find(x=>x.id===_editingClientId);\n"
    "    if(c){c.nombre=nombre;c.empresa=empresa;c.tipo=tipo;c.estado=estado;}\n"
    "    const eid=_editingClientId;_editingClientId=null;\n"
    "    const sh=document.getElementById('m-new-client');if(sh){sh.querySelector('.sheet-title').textContent='Nuevo cliente';sh.querySelector('.btn-full').textContent='Crear cliente';}\n"
    "    saveClientes();renderClients(activeClientFilter);closeSheet(document.getElementById('m-new-client'));openClient(eid);showToast('✓ Cliente actualizado');\n"
    "  } else {\n"
    "    CLIENTES.unshift({id:'c-'+Date.now(),nombre,empresa,estado,tipo,valor:0,moneda:'MXN',url:'',urgencia:'baja',nota:'Nuevo cliente'});\n"
    "    saveClientes();\n"
    "    renderClients(activeClientFilter);\n"
    "    renderHomeDashboard('dashboard');\n"
    "    closeSheet(document.getElementById('m-new-client'));\n"
    "    showToast('✓ Cliente creado');\n"
    "  }\n"
    "}"
)
if old2 in content:
    content = content.replace(old2, new2, 1)
    print('Change 2 OK: addClient + edit helpers')
    changes += 1
else:
    print('FAIL Change 2')

# ── CHANGE 3: Add ✏ Editar chip to openProject detail ──
old3 = "      <div class=\"chip\" onclick=\"showSheet('m-add-nota')\">📝 Nota</div>\n    </div>\n    <div class=\"sec\">Detalles</div>"
new3 = "      <div class=\"chip\" onclick=\"openEditProj('${id}')\">✏ Editar</div>\n      <div class=\"chip\" onclick=\"showSheet('m-add-nota')\">📝 Nota</div>\n    </div>\n    <div class=\"sec\">Detalles</div>"
if old3 in content:
    content = content.replace(old3, new3, 1)
    print('Change 3 OK: Editar chip in project detail')
    changes += 1
else:
    print('FAIL Change 3 - trying alternate')
    # Try without newlines
    old3b = "      <div class=\"chip\" onclick=\"showSheet('m-add-nota')\">📝 Nota</div>"
    idx = content.find(old3b)
    if idx != -1:
        print(f'  Found at index {idx}, context: ...{content[idx-100:idx+50]}...')

# ── CHANGE 4: Add ✏ Editar chip to openClient detail ──
old4 = "      <div class=\"chip\" onclick=\"showSheet('m-add-nota')\">📝 Nota</div>\n      ${c.url?`<div class=\"chip\" onclick=\"window.open"
new4 = "      <div class=\"chip\" onclick=\"openEditClient('${id}')\">✏ Editar</div>\n      <div class=\"chip\" onclick=\"showSheet('m-add-nota')\">📝 Nota</div>\n      ${c.url?`<div class=\"chip\" onclick=\"window.open"
if old4 in content:
    content = content.replace(old4, new4, 1)
    print('Change 4 OK: Editar chip in client detail')
    changes += 1
else:
    print('FAIL Change 4')

# ── CHANGE 5: Header + button uses newProjOpen() ──
old5 = "onclick=\"showSheet('m-new-proj')\"><svg width=\"16\" height=\"16\""
new5 = "onclick=\"newProjOpen()\"><svg width=\"16\" height=\"16\""
if old5 in content:
    content = content.replace(old5, new5, 1)
    print('Change 5 OK: header + button uses newProjOpen()')
    changes += 1
else:
    print('FAIL Change 5')

# ── CHANGE 6: Header + button uses newClientOpen() ──
old6 = "onclick=\"showSheet('m-new-client')\"><svg width=\"16\" height=\"16\""
new6 = "onclick=\"newClientOpen()\"><svg width=\"16\" height=\"16\""
if old6 in content:
    content = content.replace(old6, new6, 1)
    print('Change 6 OK: header + button uses newClientOpen()')
    changes += 1
else:
    print('FAIL Change 6')

# ── CHANGE 7: Cancel button in m-new-proj sheet ──
old7 = "    <button class=\"btn-ghost\" onclick=\"closeSheet(document.getElementById('m-new-proj'))\">Cancelar</button>"
new7 = "    <button class=\"btn-ghost\" onclick=\"cancelProjSheet()\">Cancelar</button>"
if old7 in content:
    content = content.replace(old7, new7, 1)
    print('Change 7 OK: cancel button proj sheet')
    changes += 1
else:
    print('FAIL Change 7')

# ── CHANGE 8: Cancel button in m-new-client sheet ──
old8 = "    <button class=\"btn-ghost\" onclick=\"closeSheet(document.getElementById('m-new-client'))\">Cancelar</button>"
new8 = "    <button class=\"btn-ghost\" onclick=\"cancelClientSheet()\">Cancelar</button>"
if old8 in content:
    content = content.replace(old8, new8, 1)
    print('Change 8 OK: cancel button client sheet')
    changes += 1
else:
    print('FAIL Change 8')

with open(path, 'w', encoding='utf-8') as f:
    f.write(content)

print(f'\nDone — {changes}/8 changes applied')

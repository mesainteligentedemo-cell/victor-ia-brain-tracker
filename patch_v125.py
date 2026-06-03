# coding: utf-8
path = r'C:\Users\inbou\victor-ia-brain-tracker\index.html'

with open(path, 'r', encoding='utf-8') as f:
    content = f.read()

changes = 0

# ── CHANGE 1: Add valor + moneda + url fields to m-new-client sheet ──
old1 = (
    '    <label style="font-size:13px;color:var(--t2);display:block;margin:12px 0 6px">Etapa</label>\n'
    '    <select class="tinput" id="nc-etapa"><option value="prospecto">Prospecto</option><option value="propuesta">Propuesta</option><option value="autorizado">Autorizado</option></select>\n'
    '    <button class="btn-full" style="margin-top:16px" onclick="addClient()">Crear cliente</button>'
)
new1 = (
    '    <label style="font-size:13px;color:var(--t2);display:block;margin:12px 0 6px">Etapa</label>\n'
    '    <select class="tinput" id="nc-etapa"><option value="prospecto">Prospecto</option><option value="propuesta">Propuesta</option><option value="autorizado">Autorizado</option></select>\n'
    '    <div style="display:grid;grid-template-columns:2fr 1fr;gap:8px">\n'
    '      <div><label style="font-size:13px;color:var(--t2);display:block;margin:12px 0 6px">Valor del proyecto</label>'
    '<input class="tinput" id="nc-valor" type="number" min="0" placeholder="Ej. 35000"></div>\n'
    '      <div><label style="font-size:13px;color:var(--t2);display:block;margin:12px 0 6px">Moneda</label>'
    '<select class="tinput" id="nc-moneda"><option value="MXN">MXN</option><option value="USD">USD</option></select></div>\n'
    '    </div>\n'
    '    <label style="font-size:13px;color:var(--t2);display:block;margin:12px 0 6px">URL propuesta / sitio</label>\n'
    '    <input class="tinput" id="nc-url" placeholder="Ej. victor-ia.com.mx/propuesta-x">\n'
    '    <button class="btn-full" style="margin-top:16px" onclick="addClient()">Crear cliente</button>'
)
if old1 in content:
    content = content.replace(old1, new1, 1)
    print('Change 1 OK: valor + moneda + url added to client sheet')
    changes += 1
else:
    print('FAIL Change 1')

# ── CHANGE 2: Update openEditClient to pre-fill valor, moneda, url ──
old2 = (
    "function openEditClient(id){const c=CLIENTES.find(x=>x.id===id);if(!c)return;_editingClientId=id;"
    "const sh=document.getElementById('m-new-client');if(!sh)return;"
    "sh.querySelector('.sheet-title').textContent='Editar cliente';"
    "sh.querySelector('.btn-full').textContent='Guardar cambios';"
    "document.getElementById('nc-nombre').value=c.nombre||'';"
    "document.getElementById('nc-empresa').value=c.empresa||'';"
    "document.getElementById('nc-tipo').value=c.tipo||'';"
    "const st=document.getElementById('nc-etapa');if(st)st.value=c.estado||'prospecto';showSheet(sh);}"
)
new2 = (
    "function openEditClient(id){const c=CLIENTES.find(x=>x.id===id);if(!c)return;_editingClientId=id;"
    "const sh=document.getElementById('m-new-client');if(!sh)return;"
    "sh.querySelector('.sheet-title').textContent='Editar cliente';"
    "sh.querySelector('.btn-full').textContent='Guardar cambios';"
    "document.getElementById('nc-nombre').value=c.nombre||'';"
    "document.getElementById('nc-empresa').value=c.empresa||'';"
    "document.getElementById('nc-tipo').value=c.tipo||'';"
    "const st=document.getElementById('nc-etapa');if(st)st.value=c.estado||'prospecto';"
    "const vl=document.getElementById('nc-valor');if(vl)vl.value=c.valor||'';"
    "const mn=document.getElementById('nc-moneda');if(mn)mn.value=c.moneda||'MXN';"
    "const ul=document.getElementById('nc-url');if(ul)ul.value=c.url||'';"
    "showSheet(sh);}"
)
if old2 in content:
    content = content.replace(old2, new2, 1)
    print('Change 2 OK: openEditClient pre-fills valor/moneda/url')
    changes += 1
else:
    print('FAIL Change 2')

# ── CHANGE 3: Update addClient to save valor, moneda, url when editing ──
old3 = (
    "    if(c){c.nombre=nombre;c.empresa=empresa;c.tipo=tipo;c.estado=estado;}"
)
new3 = (
    "    if(c){c.nombre=nombre;c.empresa=empresa;c.tipo=tipo;c.estado=estado;"
    "const vv=parseFloat(document.getElementById('nc-valor')?.value)||0;if(vv)c.valor=vv;"
    "const mv=document.getElementById('nc-moneda')?.value;if(mv)c.moneda=mv;"
    "const uv=document.getElementById('nc-url')?.value?.trim();if(uv!==undefined)c.url=uv;}"
)
if old3 in content:
    content = content.replace(old3, new3, 1)
    print('Change 3 OK: addClient edit saves valor/moneda/url')
    changes += 1
else:
    print('FAIL Change 3')

# ── CHANGE 4: Update addClient (new) to also save valor, moneda, url ──
old4 = (
    "    CLIENTES.unshift({id:'c-'+Date.now(),nombre,empresa,estado,tipo,valor:0,moneda:'MXN',url:'',urgencia:'baja',nota:'Nuevo cliente'});"
)
new4 = (
    "    const _ncValor=parseFloat(document.getElementById('nc-valor')?.value)||0;"
    "const _ncMoneda=document.getElementById('nc-moneda')?.value||'MXN';"
    "const _ncUrl=document.getElementById('nc-url')?.value?.trim()||'';"
    "    CLIENTES.unshift({id:'c-'+Date.now(),nombre,empresa,estado,tipo,valor:_ncValor,moneda:_ncMoneda,url:_ncUrl,urgencia:'baja',nota:'Nuevo cliente'});"
)
if old4 in content:
    content = content.replace(old4, new4, 1)
    print('Change 4 OK: addClient new saves valor/moneda/url')
    changes += 1
else:
    print('FAIL Change 4')

# ── CHANGE 5: Clear new fields in newClientOpen ──
old5 = (
    "function newClientOpen(){_editingClientId=null;const sh=document.getElementById('m-new-client');if(!sh)return;"
    "sh.querySelector('.sheet-title').textContent='Nuevo cliente';"
    "sh.querySelector('.btn-full').textContent='Crear cliente';"
    "['nc-nombre','nc-empresa','nc-tipo'].forEach(fid=>{const el=document.getElementById(fid);if(el)el.value=''});"
    "const st=document.getElementById('nc-etapa');if(st)st.value='prospecto';showSheet(sh);}"
)
new5 = (
    "function newClientOpen(){_editingClientId=null;const sh=document.getElementById('m-new-client');if(!sh)return;"
    "sh.querySelector('.sheet-title').textContent='Nuevo cliente';"
    "sh.querySelector('.btn-full').textContent='Crear cliente';"
    "['nc-nombre','nc-empresa','nc-tipo','nc-url'].forEach(fid=>{const el=document.getElementById(fid);if(el)el.value=''});"
    "const st=document.getElementById('nc-etapa');if(st)st.value='prospecto';"
    "const vl=document.getElementById('nc-valor');if(vl)vl.value='';"
    "const mn=document.getElementById('nc-moneda');if(mn)mn.value='MXN';"
    "showSheet(sh);}"
)
if old5 in content:
    content = content.replace(old5, new5, 1)
    print('Change 5 OK: newClientOpen clears new fields')
    changes += 1
else:
    print('FAIL Change 5')

with open(path, 'w', encoding='utf-8') as f:
    f.write(content)

print(f'\nDone -- {changes}/5 changes applied')
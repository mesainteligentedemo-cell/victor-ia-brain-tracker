# coding: utf-8
path = r'C:\Users\inbou\victor-ia-brain-tracker\index.html'

with open(path, 'r', encoding='utf-8') as f:
    content = f.read()

changes = 0

# ── CHANGE 1: Add nc-urgencia select to client sheet (after etapa select, before valor grid) ──
old1 = (
    '    <div style="display:grid;grid-template-columns:2fr 1fr;gap:8px">\n'
    '      <div><label style="font-size:13px;color:var(--t2);display:block;margin:12px 0 6px">Valor del proyecto</label>'
)
new1 = (
    '    <label style="font-size:13px;color:var(--t2);display:block;margin:12px 0 6px">Urgencia</label>\n'
    '    <select class="tinput" id="nc-urgencia">'
    '<option value="baja">🟢 Baja — seguimiento normal</option>'
    '<option value="media">🟡 Media — atender pronto</option>'
    '<option value="alta">🔴 Alta — URGENTE</option>'
    '</select>\n'
    '    <div style="display:grid;grid-template-columns:2fr 1fr;gap:8px">\n'
    '      <div><label style="font-size:13px;color:var(--t2);display:block;margin:12px 0 6px">Valor del proyecto</label>'
)
if old1 in content:
    content = content.replace(old1, new1, 1)
    print('Change 1 OK: nc-urgencia select added to client sheet')
    changes += 1
else:
    print('FAIL Change 1')

# ── CHANGE 2: Update openEditClient to pre-fill urgencia ──
old2 = (
    "const vl=document.getElementById('nc-valor');if(vl)vl.value=c.valor||'';"
    "const mn=document.getElementById('nc-moneda');if(mn)mn.value=c.moneda||'MXN';"
    "const ul=document.getElementById('nc-url');if(ul)ul.value=c.url||'';"
    "showSheet(sh);}"
)
new2 = (
    "const vl=document.getElementById('nc-valor');if(vl)vl.value=c.valor||'';"
    "const mn=document.getElementById('nc-moneda');if(mn)mn.value=c.moneda||'MXN';"
    "const ul=document.getElementById('nc-url');if(ul)ul.value=c.url||'';"
    "const ug=document.getElementById('nc-urgencia');if(ug)ug.value=c.urgencia||'baja';"
    "showSheet(sh);}"
)
if old2 in content:
    content = content.replace(old2, new2, 1)
    print('Change 2 OK: openEditClient pre-fills urgencia')
    changes += 1
else:
    print('FAIL Change 2')

# ── CHANGE 3: Save urgencia when editing client ──
old3 = (
    "if(c){c.nombre=nombre;c.empresa=empresa;c.tipo=tipo;c.estado=estado;"
    "const vv=parseFloat(document.getElementById('nc-valor')?.value)||0;if(vv)c.valor=vv;"
    "const mv=document.getElementById('nc-moneda')?.value;if(mv)c.moneda=mv;"
    "const uv=document.getElementById('nc-url')?.value?.trim();if(uv!==undefined)c.url=uv;}"
)
new3 = (
    "if(c){c.nombre=nombre;c.empresa=empresa;c.tipo=tipo;c.estado=estado;"
    "const vv=parseFloat(document.getElementById('nc-valor')?.value)||0;if(vv)c.valor=vv;"
    "const mv=document.getElementById('nc-moneda')?.value;if(mv)c.moneda=mv;"
    "const uv=document.getElementById('nc-url')?.value?.trim();if(uv!==undefined)c.url=uv;"
    "const ugv=document.getElementById('nc-urgencia')?.value;if(ugv)c.urgencia=ugv;}"
)
if old3 in content:
    content = content.replace(old3, new3, 1)
    print('Change 3 OK: addClient edit saves urgencia')
    changes += 1
else:
    print('FAIL Change 3')

# ── CHANGE 4: Save urgencia when creating new client ──
old4 = (
    "const _ncValor=parseFloat(document.getElementById('nc-valor')?.value)||0;"
    "const _ncMoneda=document.getElementById('nc-moneda')?.value||'MXN';"
    "const _ncUrl=document.getElementById('nc-url')?.value?.trim()||'';"
    "    CLIENTES.unshift({id:'c-'+Date.now(),nombre,empresa,estado,tipo,valor:_ncValor,moneda:_ncMoneda,url:_ncUrl,urgencia:'baja',nota:'Nuevo cliente'});"
)
new4 = (
    "const _ncValor=parseFloat(document.getElementById('nc-valor')?.value)||0;"
    "const _ncMoneda=document.getElementById('nc-moneda')?.value||'MXN';"
    "const _ncUrl=document.getElementById('nc-url')?.value?.trim()||'';"
    "const _ncUrg=document.getElementById('nc-urgencia')?.value||'baja';"
    "    CLIENTES.unshift({id:'c-'+Date.now(),nombre,empresa,estado,tipo,valor:_ncValor,moneda:_ncMoneda,url:_ncUrl,urgencia:_ncUrg,nota:'Nuevo cliente'});"
)
if old4 in content:
    content = content.replace(old4, new4, 1)
    print('Change 4 OK: new client saves urgencia')
    changes += 1
else:
    print('FAIL Change 4')

# ── CHANGE 5: Reset urgencia in newClientOpen ──
old5 = (
    "['nc-nombre','nc-empresa','nc-tipo','nc-url'].forEach(fid=>{const el=document.getElementById(fid);if(el)el.value='';});"
    "const st=document.getElementById('nc-etapa');if(st)st.value='prospecto';"
    "const vl=document.getElementById('nc-valor');if(vl)vl.value='';"
    "const mn=document.getElementById('nc-moneda');if(mn)mn.value='MXN';"
    "showSheet(sh);}"
)
new5 = (
    "['nc-nombre','nc-empresa','nc-tipo','nc-url'].forEach(fid=>{const el=document.getElementById(fid);if(el)el.value='';});"
    "const st=document.getElementById('nc-etapa');if(st)st.value='prospecto';"
    "const vl=document.getElementById('nc-valor');if(vl)vl.value='';"
    "const mn=document.getElementById('nc-moneda');if(mn)mn.value='MXN';"
    "const ug=document.getElementById('nc-urgencia');if(ug)ug.value='baja';"
    "showSheet(sh);}"
)
if old5 in content:
    content = content.replace(old5, new5, 1)
    print('Change 5 OK: newClientOpen resets urgencia to baja')
    changes += 1
else:
    print('FAIL Change 5')

# ── CHANGE 6: Reset urgencia in cancelClientSheet ──
old6 = "function cancelClientSheet(){_editingClientId=null;const sh=document.getElementById('m-new-client');if(sh){sh.querySelector('.sheet-title').textContent='Nuevo cliente';sh.querySelector('.btn-full').textContent='Crear cliente';}closeSheet(sh);}"
new6 = "function cancelClientSheet(){_editingClientId=null;const sh=document.getElementById('m-new-client');if(sh){sh.querySelector('.sheet-title').textContent='Nuevo cliente';sh.querySelector('.btn-full').textContent='Crear cliente';}const ug=document.getElementById('nc-urgencia');if(ug)ug.value='baja';closeSheet(sh);}"
if old6 in content:
    content = content.replace(old6, new6, 1)
    print('Change 6 OK: cancelClientSheet resets urgencia')
    changes += 1
else:
    print('FAIL Change 6')

with open(path, 'w', encoding='utf-8') as f:
    f.write(content)

print(f'\nDone -- {changes}/6 changes applied')

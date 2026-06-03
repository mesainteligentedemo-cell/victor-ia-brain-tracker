# coding: utf-8
path = r'C:\Users\inbou\victor-ia-brain-tracker\index.html'

with open(path, 'r', encoding='utf-8') as f:
    content = f.read()

changes = 0

# ── CHANGE 1: Add id to recurrentes save button ──
old1 = 'onclick="_recurSaveNew()" style="background:#3B82F6;color:#fff;border:none;border-radius:12px;padding:13px;font-size:14px;font-weight:700;cursor:pointer;font-family:inherit;width:100%">Crear Recurrente</button>'
new1 = 'id="recur-save-btn" onclick="_recurSaveNew()" style="background:#3B82F6;color:#fff;border:none;border-radius:12px;padding:13px;font-size:14px;font-weight:700;cursor:pointer;font-family:inherit;width:100%">Crear Recurrente</button>'
if old1 in content:
    content = content.replace(old1, new1, 1)
    print('Change 1 OK: id added to recur save button')
    changes += 1
else:
    print('FAIL Change 1')

# ── CHANGE 2: Update _tSetTab → use _recurOpenNew() ──
old2 = "if(btn)btn.onclick=()=>showSheet('m-nueva-recurrente');"
new2 = "if(btn)btn.onclick=_recurOpenNew;"
if old2 in content:
    content = content.replace(old2, new2, 1)
    print('Change 2 OK: _tSetTab uses _recurOpenNew')
    changes += 1
else:
    print('FAIL Change 2')

# ── CHANGE 3: Add ✏ edit button to recur-actions ──
old3 = (
    '        <button onclick="_recurComplete(${r.id})" title="Completar">\n'
    '          <svg width="13" height="13" fill="none" viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12" stroke="#22C55E" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>\n'
    '        </button>\n'
    '        <button onclick="_recurDelete(${r.id})" title="Eliminar">\n'
    '          <svg width="13" height="13" fill="none" viewBox="0 0 24 24"><line x1="18" y1="6" x2="6" y2="18" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><line x1="6" y1="6" x2="18" y2="18" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>\n'
    '        </button>'
)
new3 = (
    '        <button onclick="_recurComplete(${r.id})" title="Completar">\n'
    '          <svg width="13" height="13" fill="none" viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12" stroke="#22C55E" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>\n'
    '        </button>\n'
    '        <button onclick="_recurOpenEdit(${r.id})" title="Editar" style="font-size:12px">✏</button>\n'
    '        <button onclick="_recurDelete(${r.id})" title="Eliminar">\n'
    '          <svg width="13" height="13" fill="none" viewBox="0 0 24 24"><line x1="18" y1="6" x2="6" y2="18" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><line x1="6" y1="6" x2="18" y2="18" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>\n'
    '        </button>'
)
if old3 in content:
    content = content.replace(old3, new3, 1)
    print('Change 3 OK: Edit button added to recur-actions')
    changes += 1
else:
    print('FAIL Change 3')

# ── CHANGE 4: Add double-tap to _recurDelete + add edit/openNew functions ──
old4 = (
    "function _recurDelete(id){\n"
    "  _recurSaveAll(_recurGetAll().filter(x=>x.id!=id));_recurRender();showToast('Tarea eliminada');\n"
    "}\n"
    "function _recurSaveNew(){"
)
new4 = (
    "let _pendingDeleteRecur=null;\n"
    "function _recurDelete(id){\n"
    "  if(_pendingDeleteRecur==id){\n"
    "    _recurSaveAll(_recurGetAll().filter(x=>x.id!=id));_recurRender();showToast('Tarea eliminada');_pendingDeleteRecur=null;\n"
    "  }else{\n"
    "    _pendingDeleteRecur=id;showToast('Toca de nuevo para eliminar');\n"
    "    setTimeout(()=>{if(_pendingDeleteRecur==id)_pendingDeleteRecur=null;},3000);\n"
    "  }\n"
    "}\n"
    "let _editingRecurId=null;\n"
    "function _recurOpenNew(){\n"
    "  _editingRecurId=null;\n"
    "  const sh=document.getElementById('m-nueva-recurrente');if(!sh)return;\n"
    "  sh.querySelector('.sheet-title').textContent='Nueva tarea recurrente';\n"
    "  const sb=document.getElementById('recur-save-btn');if(sb)sb.textContent='Crear Recurrente';\n"
    "  const n=document.getElementById('recur-name');if(n)n.value='';\n"
    "  const hp=document.getElementById('recur-hora');if(hp)hp.value='09:00';\n"
    "  const pp=document.getElementById('recur-proyecto');if(pp)pp.value='';\n"
    "  document.querySelectorAll('#recur-dias .on').forEach(b=>b.classList.remove('on'));\n"
    "  showSheet(sh);\n"
    "}\n"
    "function _recurOpenEdit(id){\n"
    "  const r=_recurGetAll().find(x=>x.id==id);if(!r)return;\n"
    "  _editingRecurId=id;\n"
    "  const sh=document.getElementById('m-nueva-recurrente');if(!sh)return;\n"
    "  sh.querySelector('.sheet-title').textContent='Editar recurrente';\n"
    "  const sb=document.getElementById('recur-save-btn');if(sb)sb.textContent='Guardar cambios';\n"
    "  const n=document.getElementById('recur-name');if(n)n.value=r.name||'';\n"
    "  const tp=document.getElementById('recur-tipo');if(tp)tp.value=r.tipo||'General';\n"
    "  const fp=document.getElementById('recur-freq');if(fp)fp.value=r.frecuencia||'diario';\n"
    "  const hp=document.getElementById('recur-hora');if(hp)hp.value=r.hora||'09:00';\n"
    "  const pp=document.getElementById('recur-proyecto');if(pp)pp.value=r.proyecto||'';\n"
    "  document.querySelectorAll('#recur-dias .on').forEach(b=>b.classList.remove('on'));\n"
    "  if(r.dias)r.dias.forEach(d=>{const b=document.querySelector('#recur-dias [data-dia=\"'+d+'\"]');if(b)b.classList.add('on');});\n"
    "  showSheet(sh);\n"
    "}\n"
    "function _recurSaveNew(){"
)
if old4 in content:
    content = content.replace(old4, new4, 1)
    print('Change 4 OK: double-tap + edit mode for recurrentes')
    changes += 1
else:
    print('FAIL Change 4')

# ── CHANGE 5: Modify _recurSaveNew to handle edit mode ──
old5 = (
    "  const entry={id:Date.now(),name,tipo,frecuencia:freq,hora,proyecto,dias,created:new Date().toISOString(),lastCompleted:null};\n"
    "  const arr=_recurGetAll();arr.unshift(entry);_recurSaveAll(arr);\n"
    "  closeSheet(document.getElementById('m-nueva-recurrente'));\n"
    "  const rtab=document.getElementById('ttab-recur');_tSetTab('recurrentes',rtab);\n"
    "  showToast('Tarea recurrente creada');\n"
    "}"
)
new5 = (
    "  if(_editingRecurId!==null){\n"
    "    const arr=_recurGetAll();const r=arr.find(x=>x.id==_editingRecurId);\n"
    "    if(r){r.name=name;r.tipo=tipo;r.frecuencia=freq;r.hora=hora;r.proyecto=proyecto;r.dias=dias;\n"
    "    _recurSaveAll(arr);closeSheet(document.getElementById('m-nueva-recurrente'));\n"
    "    _editingRecurId=null;_recurRender();showToast('Recurrente actualizada');return;}\n"
    "  }\n"
    "  const entry={id:Date.now(),name,tipo,frecuencia:freq,hora,proyecto,dias,created:new Date().toISOString(),lastCompleted:null};\n"
    "  const arr=_recurGetAll();arr.unshift(entry);_recurSaveAll(arr);\n"
    "  closeSheet(document.getElementById('m-nueva-recurrente'));\n"
    "  const rtab=document.getElementById('ttab-recur');_tSetTab('recurrentes',rtab);\n"
    "  showToast('Tarea recurrente creada');\n"
    "}"
)
if old5 in content:
    content = content.replace(old5, new5, 1)
    print('Change 5 OK: _recurSaveNew handles edit mode')
    changes += 1
else:
    print('FAIL Change 5')

with open(path, 'w', encoding='utf-8') as f:
    f.write(content)

print(f'\nDone -- {changes}/5 changes applied')

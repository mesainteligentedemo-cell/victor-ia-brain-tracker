# coding: utf-8
path = r'C:\Users\inbou\victor-ia-brain-tracker\index.html'

with open(path, 'r', encoding='utf-8') as f:
    content = f.read()

old = (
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

new = (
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
    "  showToast('✓ Nota guardada');\n"
    "  if(currentClientId) openClient(currentClientId);\n"
    "  else if(currentProjId) openProject(currentProjId);\n"
    "}"
)

if old in content:
    content = content.replace(old, new, 1)
    with open(path, 'w', encoding='utf-8') as f:
        f.write(content)
    print('OK: saveNota updated with edit mode + openNotaNew/openEditNota')
else:
    print('FAIL: string not found')
    # Debug: check what toast line looks like
    import re
    m = re.search(r"function saveNota.*?^}", content, re.DOTALL|re.MULTILINE)
    if m:
        print('Found saveNota at:', m.start())
        print(repr(m.group()[:200]))

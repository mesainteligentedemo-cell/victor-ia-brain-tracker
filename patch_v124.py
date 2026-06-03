# coding: utf-8
path = r'C:\Users\inbou\victor-ia-brain-tracker\index.html'

with open(path, 'r', encoding='utf-8') as f:
    content = f.read()

changes = 0

# ── CHANGE 1: Add double-tap to deleteNota ──
old1 = (
    "function deleteNota(id,idx){\n"
    "  if(!NOTAS[id])return;\n"
    "  NOTAS[id].splice(idx,1);\n"
    "  localStorage.setItem('vib-notas',JSON.stringify(NOTAS));\n"
    "  showToast('Nota eliminada');\n"
    "  if(currentClientId===id)openClient(id);\n"
    "  else if(currentProjId===id)openProject(id);\n"
    "}"
)
new1 = (
    "let _pendingDeleteNota=null;\n"
    "function deleteNota(id,idx){\n"
    "  if(!NOTAS[id])return;\n"
    "  const key=id+'_'+idx;\n"
    "  if(_pendingDeleteNota===key){\n"
    "    NOTAS[id].splice(idx,1);\n"
    "    localStorage.setItem('vib-notas',JSON.stringify(NOTAS));\n"
    "    showToast('Nota eliminada');\n"
    "    _pendingDeleteNota=null;\n"
    "    if(currentClientId===id)openClient(id);\n"
    "    else if(currentProjId===id)openProject(id);\n"
    "  } else {\n"
    "    _pendingDeleteNota=key;\n"
    "    showToast('Toca de nuevo para eliminar');\n"
    "    setTimeout(()=>{if(_pendingDeleteNota===key)_pendingDeleteNota=null;},3000);\n"
    "  }\n"
    "}"
)
if old1 in content:
    content = content.replace(old1, new1, 1)
    print('Change 1 OK: deleteNota now has double-tap protection')
    changes += 1
else:
    print('FAIL Change 1')
    import re
    m = re.search(r'function deleteNota.*?^}', content, re.DOTALL|re.MULTILINE)
    if m:
        print('Found deleteNota at:', m.start())
        print(repr(m.group()[:300]))

# ── CHANGE 2: Add double-tap to _libDeleteFicha ──
old2 = (
    "function _libDeleteFicha(){\n"
    "  if(!_libCurrentId)return;\n"
    "  _libSet(_libGet().filter(x=>x.id!=_libCurrentId));\n"
    "  _libCloseFicha();renderArchivos();showToast('Item eliminado');\n"
    "}"
)
new2 = (
    "let _libDeleteFichaPending=false;\n"
    "function _libDeleteFicha(){\n"
    "  if(!_libCurrentId)return;\n"
    "  if(_libDeleteFichaPending){\n"
    "    _libSet(_libGet().filter(x=>x.id!=_libCurrentId));\n"
    "    _libCloseFicha();renderArchivos();showToast('Item eliminado');\n"
    "    _libDeleteFichaPending=false;\n"
    "  } else {\n"
    "    _libDeleteFichaPending=true;\n"
    "    showToast('Toca de nuevo para eliminar');\n"
    "    setTimeout(()=>_libDeleteFichaPending=false,3000);\n"
    "  }\n"
    "}"
)
if old2 in content:
    content = content.replace(old2, new2, 1)
    print('Change 2 OK: _libDeleteFicha now has double-tap protection')
    changes += 1
else:
    print('FAIL Change 2')
    import re
    m = re.search(r'function _libDeleteFicha.*?^}', content, re.DOTALL|re.MULTILINE)
    if m:
        print('Found _libDeleteFicha at:', m.start())
        print(repr(m.group()[:300]))

with open(path, 'w', encoding='utf-8') as f:
    f.write(content)

print(f'\nDone -- {changes}/2 changes applied')

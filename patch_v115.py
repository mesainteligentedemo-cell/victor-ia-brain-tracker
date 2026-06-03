# coding: utf-8
path = r'C:\Users\inbou\victor-ia-brain-tracker\index.html'

with open(path, 'r', encoding='utf-8') as f:
    content = f.read()

changes = 0

# ── CHANGE 1: Replace empty right slot in s-actividad-item navbar with delete btn ──
old1 = "      <h1 id=\"act-item-title\" style=\"font-size:13px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:200px\">Detalle</h1>\n      <div style=\"width:36px\"></div>"
new1 = "      <h1 id=\"act-item-title\" style=\"font-size:13px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:200px\">Detalle</h1>\n      <div class=\"nb\" onclick=\"deleteActLogEntry(_actCurrentId)\" style=\"opacity:.6\" title=\"Eliminar\"><svg width=\"14\" height=\"14\" fill=\"none\" viewBox=\"0 0 24 24\"><polyline points=\"3 6 5 6 21 6\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><path d=\"M19 6l-1 14H6L5 6\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M10 11v6M14 11v6\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linecap=\"round\"/></svg></div>"

if old1 in content:
    content = content.replace(old1, new1, 1)
    print('Change 1 OK: delete button in act-item navbar')
    changes += 1
else:
    print('FAIL Change 1')

# ── CHANGE 2: Add deleteActLogEntry function after openActividadItem ──
old2 = "let _actCurrentId=null;\nfunction openActividadItem(id){"
new2 = (
    "let _actCurrentId=null;\n"
    "let _pendingDeleteActLog=null;\n"
    "function deleteActLogEntry(id){\n"
    "  if(!id)return;\n"
    "  if(_pendingDeleteActLog===id){\n"
    "    const data=actLogLoad();\n"
    "    data.entries=data.entries.filter(e=>e.id!==id);\n"
    "    actLogSave(data);goBack();showToast('Entrada eliminada');\n"
    "    _pendingDeleteActLog=null;\n"
    "  } else {\n"
    "    _pendingDeleteActLog=id;\n"
    "    showToast('Toca de nuevo para eliminar');\n"
    "    setTimeout(()=>{if(_pendingDeleteActLog===id)_pendingDeleteActLog=null;},3000);\n"
    "  }\n"
    "}\n"
    "function openActividadItem(id){"
)

if "let _actCurrentId=null;\nfunction openActividadItem(id){" in content:
    content = content.replace("let _actCurrentId=null;\nfunction openActividadItem(id){", new2, 1)
    print('Change 2 OK: deleteActLogEntry function')
    changes += 1
else:
    print('FAIL Change 2')

with open(path, 'w', encoding='utf-8') as f:
    f.write(content)

print(f'\nDone — {changes}/2 changes applied')
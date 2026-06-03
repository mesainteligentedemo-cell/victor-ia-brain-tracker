# coding: utf-8
path = r'C:\Users\inbou\victor-ia-brain-tracker\index.html'

with open(path, 'r', encoding='utf-8') as f:
    content = f.read()

changes = 0

# --- Change 1: deleteTask double-tap confirmation ---
old1 = (
    "function deleteTask(i) {\n"
    "  TAREAS.splice(i,1);\n"
    "  localStorage.setItem('vib-tareas', JSON.stringify(TAREAS));\n"
    "  renderTareas();\n"
    "  showToast('Tarea eliminada');\n"
    "}"
)
new1 = (
    "let _pendingDeleteTask=null;\n"
    "function deleteTask(i) {\n"
    "  if(_pendingDeleteTask===i){TAREAS.splice(i,1);localStorage.setItem('vib-tareas',JSON.stringify(TAREAS));renderTareas();showToast('Tarea eliminada');_pendingDeleteTask=null;}\n"
    "  else{_pendingDeleteTask=i;showToast('Toca de nuevo para eliminar');setTimeout(()=>{if(_pendingDeleteTask===i)_pendingDeleteTask=null;},3000);}\n"
    "}"
)
if old1 in content:
    content = content.replace(old1, new1, 1)
    print('Change 1 OK: deleteTask double-tap')
    changes += 1
else:
    print('FAIL Change 1: deleteTask not found')

# --- Change 2: Add capModulo / capDeleteCurso functions after capAddCurso ---
cap_marker = "renderCapacitacion();showToast('✓ Curso añadido');}"
cap_additions = (
    "\nlet _pendingDeleteCurso=null;\n"
    "function capModulo(id){"
    "const data=capLoad();"
    "const c=data.cursos.find(x=>x.id===id);"
    "if(!c)return;"
    "const done=Math.round((c.progreso/100)*c.modulos);"
    "const newPct=Math.min(100,Math.round((done+1)/c.modulos*100));"
    "c.progreso=newPct;"
    "c.estado=newPct>=100?'Completado':'En progreso';"
    "capSave(data);"
    "renderCapacitacion();"
    "if(newPct>=100)showToast('✓ ¡Curso completado!');"
    "else showToast('+1 módulo — '+newPct+'%');"
    "}\n"
    "function capDeleteCurso(id){"
    "if(_pendingDeleteCurso===id){"
    "const data=capLoad();"
    "data.cursos=data.cursos.filter(c=>c.id!==id);"
    "capSave(data);"
    "renderCapacitacion();"
    "showToast('Curso eliminado');"
    "_pendingDeleteCurso=null;"
    "}else{"
    "_pendingDeleteCurso=id;"
    "showToast('Toca de nuevo para eliminar');"
    "setTimeout(()=>{if(_pendingDeleteCurso===id)_pendingDeleteCurso=null;},3000);"
    "}}"
)
if cap_marker in content:
    content = content.replace(cap_marker, cap_marker + cap_additions, 1)
    print('Change 2 OK: capModulo/capDeleteCurso added')
    changes += 1
else:
    print('FAIL Change 2: capAddCurso marker not found')

# --- Change 3: Add action buttons to curso card render ---
# Target: the end of the curso card template before closing `};
old3 = '${c.progreso}% completo · ${done} de ${c.modulos} módulos</div></div>`;'
btn_html = (
    '<div style="display:flex;gap:6px;margin-top:10px">'
    '${c.estado!==\'Completado\'?`'
    '<button onclick="capModulo(\'${c.id}\')" '
    'style="flex:1;padding:6px 0;border-radius:8px;background:var(--bg3);'
    'border:1px solid var(--b);color:var(--t2);font-size:11px;font-weight:600;'
    'cursor:pointer;font-family:inherit">+1 módulo</button>'
    '`:\'\'}'
    '<button onclick="capDeleteCurso(\'${c.id}\')" '
    'style="width:30px;padding:6px;border-radius:8px;background:var(--bg3);'
    'border:1px solid var(--b);color:var(--t3);font-size:12px;cursor:pointer;font-family:inherit">'
    '✕</button>'
    '</div>'
)
new3 = '${c.progreso}% completo · ${done} de ${c.modulos} módulos</div>' + btn_html + '</div>`;'

if old3 in content:
    content = content.replace(old3, new3, 1)
    print('Change 3 OK: curso card action buttons')
    changes += 1
else:
    print('FAIL Change 3: curso card end pattern not found')

with open(path, 'w', encoding='utf-8') as f:
    f.write(content)

print(f'\nDone — {changes}/3 changes applied')

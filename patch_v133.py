# coding: utf-8
path = r'C:\Users\inbou\victor-ia-brain-tracker\index.html'

with open(path, 'r', encoding='utf-8') as f:
    content = f.read()

changes = 0

# ── CHANGE 1: Fix wrong goTab('tab-tasks') navigation in global search ──
old1 = "action:`closeSheet(document.getElementById('m-search'));goTab('tab-tasks')`"
new1 = "action:`closeSheet(document.getElementById('m-search'));showScreen('s-tareas')`"
if old1 in content:
    content = content.replace(old1, new1, 1)
    print('Change 1 OK: task navigation fixed to showScreen(s-tareas)')
    changes += 1
else:
    print('FAIL Change 1')

# ── CHANGE 2: Add priority + status filter pills to tasks screen ──
# Find the tab-row in s-tareas (has Programadas / Recurrentes)
old2 = (
    '    <div class="tab-row">\n'
    '      <button class="tab-btn on" onclick="_tSetTab(\'programadas\',this)" id="ttab-prog">Programadas</button>\n'
    '      <button class="tab-btn" onclick="_tSetTab(\'recurrentes\',this)" id="ttab-recur">Recurrentes</button>\n'
    '    </div>'
)
new2 = (
    '    <div class="tab-row">\n'
    '      <button class="tab-btn on" onclick="_tSetTab(\'programadas\',this)" id="ttab-prog">Programadas</button>\n'
    '      <button class="tab-btn" onclick="_tSetTab(\'recurrentes\',this)" id="ttab-recur">Recurrentes</button>\n'
    '    </div>\n'
    '    <div class="pills" id="tarea-filters" style="padding:8px 16px 0;display:flex;gap:6px;flex-wrap:wrap">\n'
    '      <div class="pill on" onclick="_tSetFilter(\'todos\',this)" id="tf-todos">Todas</div>\n'
    '      <div class="pill" onclick="_tSetFilter(\'alta\',this)" id="tf-alta">\U0001f534 Alta</div>\n'
    '      <div class="pill" onclick="_tSetFilter(\'pendiente\',this)" id="tf-pend">Pendientes</div>\n'
    '      <div class="pill" onclick="_tSetFilter(\'vence\',this)" id="tf-vence">\U0001f4c5 Con fecha</div>\n'
    '    </div>'
)
if old2 in content:
    content = content.replace(old2, new2, 1)
    print('Change 2 OK: task filter pills added')
    changes += 1
else:
    print('FAIL Change 2')

# ── CHANGE 3: Add _tTaskFilter var + _tSetFilter + update renderTareas to filter ──
old3 = "let _editingTaskIdx=null;"
new3 = (
    "let _tTaskFilter='todos';\n"
    "function _tSetFilter(f,el){\n"
    "  _tTaskFilter=f;\n"
    "  document.querySelectorAll('#tarea-filters .pill').forEach(p=>p.classList.remove('on'));\n"
    "  if(el)el.classList.add('on');\n"
    "  renderTareas();\n"
    "}\n"
    "let _editingTaskIdx=null;"
)
if old3 in content:
    content = content.replace(old3, new3, 1)
    print('Change 3 OK: _tTaskFilter + _tSetFilter added')
    changes += 1
else:
    print('FAIL Change 3')

# ── CHANGE 4: Apply filter in renderTareas before mapping ──
old4 = (
    "  // Summary header\n"
    "  const total = TAREAS.length;"
)
new4 = (
    "  // Apply filter\n"
    "  const today_f=new Date();today_f.setHours(0,0,0,0);\n"
    "  const filteredTareas = _tTaskFilter==='alta' ? TAREAS.filter(t=>t.prioridad==='alta') :\n"
    "    _tTaskFilter==='pendiente' ? TAREAS.filter(t=>(t.progreso||0)<100) :\n"
    "    _tTaskFilter==='vence' ? TAREAS.filter(t=>!!t.vence) :\n"
    "    TAREAS;\n"
    "  if(!filteredTareas.length && _tTaskFilter!=='todos'){\n"
    "    el.innerHTML='<div class=\"empty\" style=\"min-height:200px\"><p>Nada con este filtro.</p></div>';\n"
    "    return;\n"
    "  }\n"
    "  // Summary header\n"
    "  const total = TAREAS.length;"
)
if old4 in content:
    content = content.replace(old4, new4, 1)
    print('Change 4 OK: filter applied in renderTareas')
    changes += 1
else:
    print('FAIL Change 4')

# ── CHANGE 5: Use filteredTareas in the map instead of TAREAS ──
old5 = "  ${TAREAS.map((t,i) => {"
new5 = "  ${filteredTareas.map((t,i) => {"
# Note: need to update deleteTask(i) and setTaskProgress(i) calls which use index
# Since we filter, the index i in the displayed list no longer matches TAREAS[i]
# So we need to use the original TAREAS index
old5b = "  ${filteredTareas.map((t,i) => {"
new5b = "  ${filteredTareas.map((t) => { const i=TAREAS.indexOf(t);"
if old5 in content:
    content = content.replace(old5, new5b, 1)
    print('Change 5 OK: filteredTareas.map with TAREAS.indexOf(t)')
    changes += 1
else:
    print('FAIL Change 5')
    import re
    m = re.search(r'TAREAS\.map\(\(t,i\) =>', content)
    if m:
        print(repr(content[m.start():m.start()+200]))

with open(path, 'w', encoding='utf-8') as f:
    f.write(content)

print(f'\nDone -- {changes}/5 changes applied')
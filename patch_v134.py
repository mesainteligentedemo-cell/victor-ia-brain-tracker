# coding: utf-8
path = r'C:\Users\inbou\victor-ia-brain-tracker\index.html'

with open(path, 'r', encoding='utf-8') as f:
    content = f.read()

changes = 0

# ── CHANGE 1: Add Completado + Archivado filter pills to projects tab ──
old1 = (
    '    <div class="pills">\n'
    '      <div class="pill on" onclick="filterProj(\'todos\',this)">Todos</div>\n'
    '      <div class="pill" onclick="filterProj(\'activo\',this)">Activos</div>\n'
    '      <div class="pill" onclick="filterProj(\'pendiente\',this)">Pendientes</div>\n'
    '    </div>'
)
new1 = (
    '    <div class="pills">\n'
    '      <div class="pill on" onclick="filterProj(\'todos\',this)">Todos</div>\n'
    '      <div class="pill" onclick="filterProj(\'activo\',this)">Activos</div>\n'
    '      <div class="pill" onclick="filterProj(\'pendiente\',this)">Pendientes</div>\n'
    '      <div class="pill" onclick="filterProj(\'completado\',this)">Completados</div>\n'
    '      <div class="pill" onclick="filterProj(\'archivado\',this)">Archivados</div>\n'
    '    </div>'
)
if old1 in content:
    content = content.replace(old1, new1, 1)
    print('Change 1 OK: completado + archivado filter pills added')
    changes += 1
else:
    print('FAIL Change 1')

# ── CHANGE 2: Update project card badge to handle completado + archivado ──
old2 = "        <span class=\"badge ${p.estado==='activo'?'b-green':'b-gold'}\">${p.estado}</span>"
new2 = "        <span class=\"badge ${p.estado==='activo'?'b-green':p.estado==='completado'?'b-done':p.estado==='archivado'?'b-gray':'b-gold'}\">${p.estado}</span>"
if old2 in content:
    content = content.replace(old2, new2, 1)
    print('Change 2 OK: project badge handles completado + archivado')
    changes += 1
else:
    print('FAIL Change 2')

# ── CHANGE 3: Update renderProjects to handle 'archivado' filter (no change needed,
# the filter already works generically), but update the empty states to show "completado"
# properly in openProject view — add chip to re-activate archived projects ──
old3 = "      ${p.estado==='activo' ? `<div class=\"chip\" onclick=\"toggleProjEstado('${id}')\">✓ Completar</div>` : p.estado==='completado' ? `<div class=\"chip\" onclick=\"toggleProjEstado('${id}')\">↩ Reactivar</div>` : ''}"
new3 = "      ${p.estado==='activo' ? `<div class=\"chip\" onclick=\"toggleProjEstado('${id}')\">✓ Completar</div>` : (p.estado==='completado'||p.estado==='archivado') ? `<div class=\"chip\" onclick=\"toggleProjEstado('${id}')\">↩ Reactivar</div>` : ''}"
if old3 in content:
    content = content.replace(old3, new3, 1)
    print('Change 3 OK: archived projects can also be reactivated')
    changes += 1
else:
    print('FAIL Change 3')

# ── CHANGE 4: Update estadoBadgeClass to handle completado as completed (not active) ──
old4 = "  const map = {prospecto:'b-gray',propuesta:'b-gold',autorizado:'b-green',completado:'b-green',perdido:'b-red'};"
new4 = "  const map = {prospecto:'b-gray',propuesta:'b-gold',autorizado:'b-green',completado:'b-done',perdido:'b-red'};"
if old4 in content:
    content = content.replace(old4, new4, 1)
    print('Change 4 OK: estadoBadgeClass completado uses b-done')
    changes += 1
else:
    print('FAIL Change 4')

with open(path, 'w', encoding='utf-8') as f:
    f.write(content)

print(f'\nDone -- {changes}/4 changes applied')
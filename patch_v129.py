# coding: utf-8
path = r'C:\Users\inbou\victor-ia-brain-tracker\index.html'

with open(path, 'r', encoding='utf-8') as f:
    content = f.read()

changes = 0

# ── CHANGE 1: Sort clients — alta urgencia first, then by estado weight ──
old1 = "const items = filter==='todos' ? CLIENTES : CLIENTES.filter(c=>c.estado===filter);"
new1 = (
    "const _urgW={alta:0,media:1,baja:2};\n"
    "const _estW={autorizado:0,propuesta:1,prospecto:2,completado:3,perdido:4};\n"
    "const _raw = filter==='todos' ? CLIENTES : CLIENTES.filter(c=>c.estado===filter);\n"
    "const items = [..._raw].sort((a,b)=>{\n"
    "  const ua=_urgW[a.urgencia]??2, ub=_urgW[b.urgencia]??2;\n"
    "  if(ua!==ub)return ua-ub;\n"
    "  return (_estW[a.estado]??9)-(_estW[b.estado]??9);\n"
    "});"
)
if old1 in content:
    content = content.replace(old1, new1, 1)
    print('Change 1 OK: clients sorted by urgencia then estado')
    changes += 1
else:
    print('FAIL Change 1')

# ── CHANGE 2: Add completado + perdido options to nc-etapa select ──
old2 = '<select class="tinput" id="nc-etapa"><option value="prospecto">Prospecto</option><option value="propuesta">Propuesta</option><option value="autorizado">Autorizado</option></select>'
new2 = '<select class="tinput" id="nc-etapa"><option value="prospecto">Prospecto</option><option value="propuesta">Propuesta</option><option value="autorizado">Autorizado</option><option value="completado">Completado</option><option value="perdido">Perdido</option></select>'
if old2 in content:
    content = content.replace(old2, new2, 1)
    print('Change 2 OK: nc-etapa now includes completado + perdido')
    changes += 1
else:
    print('FAIL Change 2')

# ── CHANGE 3: Add completado + archivado options to np-estado select ──
old3 = '<select class="tinput" id="np-estado"><option value="activo">Activo</option><option value="pendiente">Pendiente</option></select>'
new3 = '<select class="tinput" id="np-estado"><option value="activo">Activo</option><option value="pendiente">Pendiente</option><option value="completado">Completado</option><option value="archivado">Archivado</option></select>'
if old3 in content:
    content = content.replace(old3, new3, 1)
    print('Change 3 OK: np-estado now includes completado + archivado')
    changes += 1
else:
    print('FAIL Change 3')

# ── CHANGE 4: Add urgencia sort indicator in client list header ──
# Add "⚠ Alta urgencia primero" subtle label to the pipeline bar area
# Actually, show urgencia color in client card row border instead
# Change: add left border accent to alta urgencia clients
old4 = (
    "    <div class=\"crow\" onclick=\"openClient('${c.id}')\">\n"
    "      <div class=\"ib\" style=\"background:${c.urgencia==='alta'?'rgba(239,68,68,.15)':'var(--gd)'}\">\n"
    "        ${c.urgencia==='alta'?'⚠️':'\U0001f464'}\n"
    "      </div>"
)
new4 = (
    "    <div class=\"crow\" onclick=\"openClient('${c.id}')\" style=\"${c.urgencia==='alta'?'border-left:2px solid rgba(239,68,68,.7);padding-left:12px':c.urgencia==='media'?'border-left:2px solid rgba(251,191,36,.6);padding-left:12px':''}\">\n"
    "      <div class=\"ib\" style=\"background:${c.urgencia==='alta'?'rgba(239,68,68,.15)':c.urgencia==='media'?'rgba(251,191,36,.1)':'var(--gd)'}\">\n"
    "        ${c.urgencia==='alta'?'⚠️':c.urgencia==='media'?'\U0001f7e1':'\U0001f464'}\n"
    "      </div>"
)
if old4 in content:
    content = content.replace(old4, new4, 1)
    print('Change 4 OK: client row urgencia border + media indicator')
    changes += 1
else:
    print('FAIL Change 4')
    import re
    m = re.search(r'class="crow" onclick="openClient.*?ib" style=', content, re.DOTALL)
    if m:
        print(repr(content[m.start():m.start()+400]))

with open(path, 'w', encoding='utf-8') as f:
    f.write(content)

print(f'\nDone -- {changes}/4 changes applied')
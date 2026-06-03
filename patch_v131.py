# coding: utf-8
path = r'C:\Users\inbou\victor-ia-brain-tracker\index.html'

with open(path, 'r', encoding='utf-8') as f:
    content = f.read()

changes = 0

# ── CHANGE 1: Remove duplicate edit button from project notes ──
old1 = (
    '<button onclick="openEditNota(\'${id}\',${ni})" style="background:none;border:none;color:var(--t3);cursor:pointer;font-size:12px;padding:2px 4px;font-family:inherit;opacity:.6" title="Editar nota">✏</button>'
    '<button onclick="openEditNota(\'${id}\',${ni})" style="background:none;border:none;color:var(--t3);cursor:pointer;font-size:12px;padding:2px 4px;font-family:inherit;opacity:.6" title="Editar nota">✏</button>'
    '<button onclick="deleteNota(\'${id}\',${ni})" style="background:none;border:non'
)
new1 = (
    '<button onclick="openEditNota(\'${id}\',${ni})" style="background:none;border:none;color:var(--t3);cursor:pointer;font-size:12px;padding:2px 4px;font-family:inherit;opacity:.6" title="Editar nota">✏</button>'
    '<button onclick="deleteNota(\'${id}\',${ni})" style="background:none;border:non'
)
if old1 in content:
    content = content.replace(old1, new1, 1)
    print('Change 1 OK: duplicate edit button removed from project notes')
    changes += 1
else:
    print('FAIL Change 1')

# ── CHANGE 2: Add edit button to client notes ──
old2 = (
    'n.fecha}</span><button onclick="deleteNota(\'${id}\',${ni})" style="background:none;border:none;color:var(--t3);cursor:pointer;font-size:13px;padding:2px 4px;font-family:inherit;opacity:.6" title="Eliminar nota">✕</button></div></div>'
)
new2 = (
    'n.fecha}</span>'
    '<button onclick="openEditNota(\'${id}\',${ni})" style="background:none;border:none;color:var(--t3);cursor:pointer;font-size:12px;padding:2px 4px;font-family:inherit;opacity:.6" title="Editar nota">✏</button>'
    '<button onclick="deleteNota(\'${id}\',${ni})" style="background:none;border:none;color:var(--t3);cursor:pointer;font-size:13px;padding:2px 4px;font-family:inherit;opacity:.6" title="Eliminar nota">✕</button></div></div>'
)
if old2 in content:
    content = content.replace(old2, new2, 1)
    print('Change 2 OK: edit button added to client notes')
    changes += 1
else:
    print('FAIL Change 2')

with open(path, 'w', encoding='utf-8') as f:
    f.write(content)

print(f'\nDone -- {changes}/2 changes applied')
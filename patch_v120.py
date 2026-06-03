# coding: utf-8
path = r'C:\Users\inbou\victor-ia-brain-tracker\index.html'

with open(path, 'r', encoding='utf-8') as f:
    content = f.read()

changes = 0

# ── CHANGE 1: Fix dashed "add persona" card in renderRrhh → newRrhhOpen() ──
old1 = 'onclick="showSheet(\'m-rrhh-new\')"><div style="width:40px;height:40px;border-radius:50%;background:var(--bg);border:1px dashed var(--b);display:flex;align-items:center;justify-content:center;font-size:18px;flex-shrink:0">+</div><div style="flex:1"><div style="font-size:13px;color:var(--t2)">Agregar persona al equipo</div><div style="font-size:11px;color:var(--t3)">Diseñador · Desarrollador · Freelancer</div></div></div>`);'
new1 = 'onclick="newRrhhOpen()"><div style="width:40px;height:40px;border-radius:50%;background:var(--bg);border:1px dashed var(--b);display:flex;align-items:center;justify-content:center;font-size:18px;flex-shrink:0">+</div><div style="flex:1"><div style="font-size:13px;color:var(--t2)">Agregar persona al equipo</div><div style="font-size:11px;color:var(--t3)">Diseñador · Desarrollador · Freelancer</div></div></div>`);'
if old1 in content:
    content = content.replace(old1, new1, 1)
    print('Change 1 OK: Fixed dashed add-persona card -> newRrhhOpen()')
    changes += 1
else:
    print('FAIL Change 1')

# ── CHANGE 2: Add "+ Agregar vacante" dashed card at end of vacantes list ──
old2 = "'<div style=\"padding:16px;text-align:center;color:var(--t3);font-size:12px\">Sin vacantes por ahora.</div>';}"
new2 = ("'<div style=\"padding:16px;text-align:center;color:var(--t3);font-size:12px\">Sin vacantes por ahora.</div>')+"
        "`<div style=\"background:rgba(245,158,11,.03);border:1px dashed rgba(245,158,11,.3);border-radius:14px;padding:12px 14px;margin-top:4px;display:flex;align-items:center;gap:10px;opacity:.7;cursor:pointer\" class=\"card-tap\" onclick=\"showSheet('m-rrhh-vacante')\"><div style=\"font-size:18px\">+</div><div style=\"font-size:12px;color:var(--t2)\">Agregar vacante</div></div>`;}")
if old2 in content:
    content = content.replace(old2, new2, 1)
    print('Change 2 OK: Add vacante button added to vacantes list')
    changes += 1
else:
    print('FAIL Change 2')

# ── CHANGE 3: Add rrhhAddVacante() function before renderRrhh ──
old3 = "function renderRrhh(){\n  const data=rrhhLoad();"
new3 = ("function rrhhAddVacante(){"
        "const t=document.getElementById('rrhh-vac-titulo')?.value?.trim();"
        "if(!t){showToast('Escribe el puesto');return;}"
        "const data=rrhhLoad();"
        "data.vacantes.push({id:'v'+Date.now(),titulo:t,tipo:document.getElementById('rrhh-vac-tipo')?.value||'Freelance',skills:document.getElementById('rrhh-vac-skills')?.value?.trim()||''});"
        "rrhhSave(data);"
        "closeSheet(document.getElementById('m-rrhh-vacante'));"
        "document.getElementById('rrhh-vac-titulo').value='';"
        "renderRrhh();"
        "showToast('\\u2713 Vacante a\\u00f1adida');}\n"
        "function renderRrhh(){\n  const data=rrhhLoad();")
if old3 in content:
    content = content.replace(old3, new3, 1)
    print('Change 3 OK: rrhhAddVacante() function added')
    changes += 1
else:
    print('FAIL Change 3')

# ── CHANGE 4: Add m-rrhh-vacante sheet HTML after m-rrhh-new ──
old4 = "</div>\n</div>\n\n<!-- VOICE STUDIO (legacy trigger"
new4 = ("</div>\n</div>\n\n"
        "<!-- RECURSOS HUMANOS — Nueva vacante -->\n"
        '<div class="overlay" id="m-rrhh-vacante" onclick="closeSheet(this)">\n'
        '  <div class="sheet" onclick="event.stopPropagation()">\n'
        '    <div class="sheet-handle"></div>\n'
        '    <div class="sheet-title">Nueva vacante</div>\n'
        '    <label style="font-size:13px;color:var(--t2);display:block;margin-bottom:6px">Puesto</label>\n'
        '    <input class="tinput" id="rrhh-vac-titulo" placeholder="Ej. Diseñador UI/UX">\n'
        '    <label style="font-size:13px;color:var(--t2);display:block;margin:12px 0 6px">Tipo</label>\n'
        '    <select class="tinput" id="rrhh-vac-tipo">\n'
        '      <option>Freelance</option>\n'
        '      <option>Part-time</option>\n'
        '      <option>Full-time</option>\n'
        '    </select>\n'
        '    <label style="font-size:13px;color:var(--t2);display:block;margin:12px 0 6px">Habilidades</label>\n'
        '    <input class="tinput" id="rrhh-vac-skills" placeholder="Ej. React · Figma · UI">\n'
        '    <div style="display:flex;gap:8px;margin-top:16px">\n'
        '      <button class="btn-ghost" onclick="closeSheet(document.getElementById(\'m-rrhh-vacante\'))">Cancelar</button>\n'
        '      <button style="flex:1;background:linear-gradient(135deg,#f59e0b,#ef4444);color:#fff;border:none;border-radius:10px;padding:12px;font-size:14px;font-weight:700;cursor:pointer;font-family:inherit" onclick="rrhhAddVacante()">Agregar vacante</button>\n'
        '    </div>\n'
        '  </div>\n'
        '</div>\n\n'
        '<!-- VOICE STUDIO (legacy trigger')
if old4 in content:
    content = content.replace(old4, new4, 1)
    print('Change 4 OK: m-rrhh-vacante sheet HTML added')
    changes += 1
else:
    print('FAIL Change 4')

with open(path, 'w', encoding='utf-8') as f:
    f.write(content)

print(f'\nDone -- {changes}/4 changes applied')

# coding: utf-8
path = r'C:\Users\inbou\victor-ia-brain-tracker\index.html'

with open(path, 'r', encoding='utf-8') as f:
    content = f.read()

changes = 0

# ── CHANGE 1: Add overdue tasks block after urgentHtml block, before actFeedHtml ──
old1 = (
    "  // ── Activity feed ──\n"
    "  const feedActs = todayActs.length ? todayActs.slice(0,isDK?8:6) : ACTIVIDADES.slice(0,5);"
)
new1 = (
    "  // ── Overdue tasks ──\n"
    "  const today0=new Date();today0.setHours(0,0,0,0);\n"
    "  const overdueTasks=TAREAS.filter(t=>t.vence&&new Date(t.vence+'T23:59:59')<today0&&(t.progreso||0)<100);\n"
    "  let overdueHtml='';\n"
    "  if(overdueTasks.length){\n"
    "    overdueHtml+=`<div class=\"sec\" style=\"margin:16px 0 8px;display:flex;align-items:center;gap:6px;color:#ef4444\">"
    "<svg width=\"8\" height=\"8\" viewBox=\"0 0 8 8\" fill=\"none\"><circle cx=\"4\" cy=\"4\" r=\"4\" fill=\"#ef4444\"/></svg>"
    "Tareas vencidas (${overdueTasks.length})</div>`;\n"
    "    overdueHtml+='<div style=\"background:rgba(239,68,68,.05);border:1px solid rgba(239,68,68,.2);border-radius:var(--r);padding:4px 14px\">';\n"
    "    overdueTasks.slice(0,5).forEach(t=>{\n"
    "      const dStr=t.vence.slice(5).replace('-','/');\n"
    "      overdueHtml+=`<div class=\"act-row\" onclick=\"switchTab('tasks',document.getElementById('nt-tasks'))\" style=\"cursor:pointer\">"
    "<div style=\"font-size:16px;width:26px;text-align:center\">⚠️</div>"
    "<div style=\"flex:1\"><div style=\"font-size:13px;font-weight:500\">${escHtml(t.titulo)}</div>"
    "<div style=\"font-size:11px;color:#ef4444;margin-top:1px\">Venció ${dStr}</div></div>"
    "<svg width=\"7\" height=\"12\" fill=\"none\" class=\"chev\"><path d=\"M1 1l5 5-5 5\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\"/></svg>"
    "</div>`;\n"
    "    });\n"
    "    overdueHtml+='</div>';\n"
    "  }\n\n"
    "  // ── Activity feed ──\n"
    "  const feedActs = todayActs.length ? todayActs.slice(0,isDK?8:6) : ACTIVIDADES.slice(0,5);"
)
if old1 in content:
    content = content.replace(old1, new1, 1)
    print('Change 1 OK: overdue tasks block added')
    changes += 1
else:
    print('FAIL Change 1')

# ── CHANGE 2: Add overdueHtml to mobile layout ──
old2 = "    html = heroCard + kpiRow + quickActs + urgentHtml + actFeedHtml;"
new2 = "    html = heroCard + kpiRow + quickActs + urgentHtml + overdueHtml + actFeedHtml;"
if old2 in content:
    content = content.replace(old2, new2, 1)
    print('Change 2 OK: overdueHtml added to mobile layout')
    changes += 1
else:
    print('FAIL Change 2')

# ── CHANGE 3: Add overdueHtml to desktop layout ──
old3 = (
    "        ${kpiRow}\n"
    "        ${quickActs}\n"
    "        ${urgentHtml}\n"
    "      </div>\n"
    "    </div>`;"
)
new3 = (
    "        ${kpiRow}\n"
    "        ${quickActs}\n"
    "        ${urgentHtml}\n"
    "        ${overdueHtml}\n"
    "      </div>\n"
    "    </div>`;"
)
if old3 in content:
    content = content.replace(old3, new3, 1)
    print('Change 3 OK: overdueHtml added to desktop layout')
    changes += 1
else:
    print('FAIL Change 3')

with open(path, 'w', encoding='utf-8') as f:
    f.write(content)

print(f'\nDone -- {changes}/3 changes applied')
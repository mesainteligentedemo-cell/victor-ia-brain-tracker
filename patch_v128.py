# coding: utf-8
path = r'C:\Users\inbou\victor-ia-brain-tracker\index.html'

with open(path, 'r', encoding='utf-8') as f:
    content = f.read()

changes = 0

# ── CHANGE 1: Add search button to home header (before theme-btn) ──
old1 = '<div class="nb" id="theme-btn" onclick="toggleTheme()" title="Cambiar tema">'
new1 = (
    '<div class="nb" onclick="openGlobalSearch()" title="Buscar" style="margin-right:2px">'
    '<svg width="15" height="15" fill="none" viewBox="0 0 15 15">'
    '<circle cx="6.5" cy="6.5" r="4" stroke="currentColor" stroke-width="1.5"/>'
    '<line x1="9.5" y1="9.5" x2="13.5" y2="13.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>'
    '</svg></div>'
    '<div class="nb" id="theme-btn" onclick="toggleTheme()" title="Cambiar tema">'
)
if old1 in content:
    content = content.replace(old1, new1, 1)
    print('Change 1 OK: search button added to home header')
    changes += 1
else:
    print('FAIL Change 1')

# ── CHANGE 2: Add globalSearch + openGlobalSearch functions ──
# Insert before renderDeepLearning (which already has _pendingDeleteRating before it)
old2 = "let _pendingDeleteRating=null;"
new2 = (
    "function openGlobalSearch(){\n"
    "  const sh=document.getElementById('m-search');if(!sh)return;\n"
    "  const qi=document.getElementById('search-q');if(qi)qi.value='';\n"
    "  const ri=document.getElementById('search-results');if(ri)ri.innerHTML='';\n"
    "  showSheet(sh);\n"
    "  setTimeout(()=>{if(qi)qi.focus();},180);\n"
    "}\n"
    "function globalSearch(q){\n"
    "  q=(q||'').trim().toLowerCase();\n"
    "  const el=document.getElementById('search-results');if(!el)return;\n"
    "  if(q.length<2){\n"
    "    el.innerHTML='<div style=\"color:var(--t3);font-size:13px;text-align:center;padding:16px\">Escribe al menos 2 letras</div>';\n"
    "    return;\n"
    "  }\n"
    "  const results=[];\n"
    "  CLIENTES.forEach(c=>{\n"
    "    if((c.nombre||'').toLowerCase().includes(q)||(c.empresa||'').toLowerCase().includes(q)){\n"
    "      results.push({icon:'\U0001f464',type:'Cliente',label:c.nombre,sub:c.empresa||c.tipo||'',\n"
    "        action:`closeSheet(document.getElementById('m-search'));openClient('${c.id}')`,urgencia:c.urgencia});\n"
    "    }\n"
    "  });\n"
    "  PROYECTOS.forEach(p=>{\n"
    "    if((p.nombre||'').toLowerCase().includes(q)||(p.desc||'').toLowerCase().includes(q)){\n"
    "      results.push({icon:'\U0001f4c1',type:'Proyecto',label:p.nombre,sub:p.desc||'',\n"
    "        action:`closeSheet(document.getElementById('m-search'));openProject('${p.id}')`,urgencia:null});\n"
    "    }\n"
    "  });\n"
    "  TAREAS.forEach(t=>{\n"
    "    if((t.texto||'').toLowerCase().includes(q)){\n"
    "      results.push({icon:'✓',type:'Tarea',label:(t.texto||'').slice(0,70),sub:t.estado||'',\n"
    "        action:`closeSheet(document.getElementById('m-search'));goTab('tab-tasks')`,urgencia:null});\n"
    "    }\n"
    "  });\n"
    "  try{\n"
    "    Object.entries(NOTAS).forEach(([id,arr])=>{\n"
    "      (arr||[]).forEach((n,i)=>{\n"
    "        const txt=(typeof n==='string'?n:n.texto||n.text||'');\n"
    "        if(txt.toLowerCase().includes(q)){\n"
    "          const owner=CLIENTES.find(x=>x.id===id)||PROYECTOS.find(x=>x.id===id);\n"
    "          results.push({icon:'\U0001f4dd',type:'Nota',label:txt.slice(0,70),\n"
    "            sub:owner?owner.nombre:'',\n"
    "            action:`closeSheet(document.getElementById('m-search'))`,urgencia:null});\n"
    "        }\n"
    "      });\n"
    "    });\n"
    "  }catch(e){}\n"
    "  if(!results.length){\n"
    "    el.innerHTML='<div style=\"color:var(--t3);font-size:13px;text-align:center;padding:20px\">Sin resultados para &ldquo;'+escHtml(q)+'&rdquo;</div>';\n"
    "    return;\n"
    "  }\n"
    "  el.innerHTML=results.slice(0,12).map(r=>`\n"
    "    <div class=\"act-row\" style=\"cursor:pointer;border-radius:10px;padding:10px 8px;transition:background .15s\" onmouseenter=\"this.style.background='var(--bg3)'\" onmouseleave=\"this.style.background=''\" onclick=\"${r.action}\">\n"
    "      <div style=\"font-size:18px;width:28px;text-align:center\">${r.icon}</div>\n"
    "      <div style=\"flex:1;min-width:0\">\n"
    "        <div style=\"font-size:13px;font-weight:500;white-space:nowrap;overflow:hidden;text-overflow:ellipsis\">${escHtml(r.label)}</div>\n"
    "        ${r.sub?`<div style=\"font-size:11px;color:var(--t3);margin-top:1px\">${escHtml(r.sub.slice(0,50))}</div>`:''}\n"
    "      </div>\n"
    "      <div style=\"font-size:10px;color:var(--t3);background:var(--bg3);padding:2px 7px;border-radius:6px;white-space:nowrap;margin-left:8px\">${r.type}</div>\n"
    "    </div>\n"
    "  `).join('');\n"
    "}\n"
    "let _pendingDeleteRating=null;"
)
if old2 in content:
    content = content.replace(old2, new2, 1)
    print('Change 2 OK: globalSearch + openGlobalSearch functions added')
    changes += 1
else:
    print('FAIL Change 2')

# ── CHANGE 3: Add m-search overlay HTML (before </div><!-- /app -->) ──
old3 = '</div><!-- /app -->'
new3 = (
    '  <div class="overlay" id="m-search" onclick="closeSheet(this)" style="align-items:flex-start;padding-top:0">\n'
    '    <div onclick="event.stopPropagation()" style="width:100%;background:var(--bg1);border-radius:0 0 24px 24px;padding:12px 16px 16px;box-shadow:0 24px 64px rgba(0,0,0,.7)">\n'
    '      <div style="display:flex;align-items:center;gap:10px;margin-bottom:10px">\n'
    '        <svg width="16" height="16" fill="none" viewBox="0 0 15 15" style="flex-shrink:0;opacity:.5"><circle cx="6.5" cy="6.5" r="4" stroke="currentColor" stroke-width="1.5"/><line x1="9.5" y1="9.5" x2="13.5" y2="13.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>\n'
    '        <input id="search-q" style="flex:1;background:none;border:none;outline:none;color:var(--t1);font-size:15px;font-family:inherit" placeholder="Buscar clientes, proyectos, tareas..." oninput="globalSearch(this.value)">\n'
    '        <button onclick="closeSheet(document.getElementById(\'m-search\'))" style="background:none;border:none;cursor:pointer;color:var(--t3);font-size:18px;padding:4px;line-height:1">✕</button>\n'
    '      </div>\n'
    '      <div style="height:1px;background:var(--b);margin-bottom:10px"></div>\n'
    '      <div id="search-results" style="max-height:55vh;overflow-y:auto"><div style="color:var(--t3);font-size:13px;text-align:center;padding:16px">Escribe para buscar</div></div>\n'
    '    </div>\n'
    '  </div>\n'
    '</div><!-- /app -->'
)
if old3 in content:
    content = content.replace(old3, new3, 1)
    print('Change 3 OK: m-search overlay added')
    changes += 1
else:
    print('FAIL Change 3')

with open(path, 'w', encoding='utf-8') as f:
    f.write(content)

print(f'\nDone -- {changes}/3 changes applied')

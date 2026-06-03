# coding: utf-8
path = r'C:\Users\inbou\victor-ia-brain-tracker\index.html'

with open(path, 'r', encoding='utf-8') as f:
    content = f.read()

changes = 0

# ── CHANGE 1: Add deleteRating function before renderDeepLearning ──
old1 = "function renderDeepLearning() {"
new1 = (
    "let _pendingDeleteRating=null;\n"
    "function deleteRating(idx){\n"
    "  if(_pendingDeleteRating===idx){\n"
    "    RATINGS.splice(idx,1);\n"
    "    localStorage.setItem('vib-ratings',JSON.stringify(RATINGS));\n"
    "    showToast('Calificación eliminada');\n"
    "    _pendingDeleteRating=null;\n"
    "    renderDeepLearning();\n"
    "  } else {\n"
    "    _pendingDeleteRating=idx;\n"
    "    showToast('Toca de nuevo para eliminar');\n"
    "    setTimeout(()=>{if(_pendingDeleteRating===idx)_pendingDeleteRating=null;},3000);\n"
    "  }\n"
    "}\n"
    "function renderDeepLearning() {"
)
if old1 in content:
    content = content.replace(old1, new1, 1)
    print('Change 1 OK: deleteRating function added')
    changes += 1
else:
    print('FAIL Change 1')

# ── CHANGE 2: Add index and delete button to ratings history rows ──
old2 = (
    "    ${RATINGS.slice(0,15).map(r=>{\n"
    "      const agent=AGENTS.find(a=>a.id===r.agentId)||{icon:'\U0001f916',name:r.agentId};\n"
    "      const stars='★'.repeat(r.stars)+'☆'.repeat(5-r.stars);\n"
    "      return `<div class=\"act-row\">\n"
    "        <div style=\"font-size:20px;width:28px;text-align:center\">${agent.icon}</div>\n"
    "        <div style=\"flex:1\">\n"
    "          <div style=\"font-size:13px;font-weight:500\">${stars} <span style=\"color:var(--t2);font-weight:400;font-size:12px\">${agent.name}</span></div>\n"
    "          <div style=\"font-size:11px;color:var(--t3);margin-top:1px\">${r.preview.slice(0,60)}${r.preview.length>60?'…':''}</div>\n"
    "        </div>\n"
    "        <div style=\"font-size:11px;color:var(--t3)\">${fmtTime(r.ts)}</div>\n"
    "      </div>`;\n"
    "    }).join('')}"
)
new2 = (
    "    ${RATINGS.slice(0,15).map((r,i)=>{\n"
    "      const agent=AGENTS.find(a=>a.id===r.agentId)||{icon:'\U0001f916',name:r.agentId};\n"
    "      const stars='★'.repeat(r.stars)+'☆'.repeat(5-r.stars);\n"
    "      return `<div class=\"act-row\">\n"
    "        <div style=\"font-size:20px;width:28px;text-align:center\">${agent.icon}</div>\n"
    "        <div style=\"flex:1\">\n"
    "          <div style=\"font-size:13px;font-weight:500\">${stars} <span style=\"color:var(--t2);font-weight:400;font-size:12px\">${agent.name}</span></div>\n"
    "          <div style=\"font-size:11px;color:var(--t3);margin-top:1px\">${r.preview.slice(0,60)}${r.preview.length>60?'…':''}</div>\n"
    "        </div>\n"
    "        <div style=\"display:flex;align-items:center;gap:6px\">\n"
    "          <div style=\"font-size:11px;color:var(--t3)\">${fmtTime(r.ts)}</div>\n"
    "          <button onclick=\"deleteRating(${i})\" style=\"background:none;border:none;cursor:pointer;color:var(--t3);padding:4px 2px;font-size:12px;line-height:1\">✕</button>\n"
    "        </div>\n"
    "      </div>`;\n"
    "    }).join('')}"
)
if old2 in content:
    content = content.replace(old2, new2, 1)
    print('Change 2 OK: per-rating delete button added')
    changes += 1
else:
    print('FAIL Change 2')
    # debug
    import re
    m = re.search(r'RATINGS\.slice\(0,15\)\.map\(r=>', content)
    if m:
        print('Found at', m.start())
        print(repr(content[m.start():m.start()+400]))

# ── CHANGE 3: Add + button and custom section to software screen HTML ──
old3 = (
    '    <div class="nh" style="border-bottom:1px solid var(--b)"><button class="back-btn" onclick="popScreen()"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"/></svg></button><h1>Software &amp; Licencias</h1></div>\n'
    '    <div style="flex:1;overflow-y:auto">\n'
    '      <div id="sw-grid-bt" class="sw-grid-bt"></div>\n'
    '      <div style="display:flex;align-items:center;justify-content:space-between;padding:12px 16px;border-top:1px solid var(--b)"><span style="font-size:11px;color:var(--t3)">Costo total mensual</span><span id="sw-total-bt" style="font-size:18px;font-weight:700;color:#3B82F6"></span></div>\n'
    '    </div>\n'
    '  </div>'
)
new3 = (
    '    <div class="nh" style="border-bottom:1px solid var(--b)"><button class="back-btn" onclick="popScreen()"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"/></svg></button><h1>Software &amp; Licencias</h1><div class="nb" onclick="openSwCustomSheet()" style="margin-left:auto">+</div></div>\n'
    '    <div style="flex:1;overflow-y:auto">\n'
    '      <div style="padding:10px 16px 2px"><span style="font-size:10px;color:var(--t3);text-transform:uppercase;letter-spacing:.8px">Licencias activas</span></div>\n'
    '      <div id="sw-grid-bt" class="sw-grid-bt"></div>\n'
    '      <div id="sw-custom-section"></div>\n'
    '      <div style="display:flex;align-items:center;justify-content:space-between;padding:12px 16px;border-top:1px solid var(--b)"><span style="font-size:11px;color:var(--t3)">Costo total mensual</span><span id="sw-total-bt" style="font-size:18px;font-weight:700;color:#3B82F6"></span></div>\n'
    '    </div>\n'
    '  </div>'
)

# Try with & first, then with &amp;
if old3 in content:
    content = content.replace(old3, new3, 1)
    print('Change 3 OK: software screen + button and custom section')
    changes += 1
else:
    # Try unescaped &
    old3b = old3.replace('&amp;', '&')
    new3b = new3.replace('&amp;', '&')
    if old3b in content:
        content = content.replace(old3b, new3b, 1)
        print('Change 3 OK (unescaped &): software screen + button and custom section')
        changes += 1
    else:
        print('FAIL Change 3')
        import re
        m = re.search(r'id="s-software".*?</div>\s*</div>', content, re.DOTALL)
        if m:
            print(repr(m.group()[:600]))

# ── CHANGE 4: Add SW custom functions + renderSoftwareBt update ──
old4 = "function renderSoftwareBt(){"
new4 = (
    "function _swCustomLoad(){return JSON.parse(localStorage.getItem('vib-sw-custom')||'[]');}\n"
    "function _swCustomSave(d){localStorage.setItem('vib-sw-custom',JSON.stringify(d));}\n"
    "let _swCustomEditId=null;\n"
    "function openSwCustomSheet(id){\n"
    "  _swCustomEditId=id||null;\n"
    "  const sh=document.getElementById('m-sw-custom');if(!sh)return;\n"
    "  if(id){\n"
    "    const item=_swCustomLoad().find(x=>x.id===id);if(!item)return;\n"
    "    sh.querySelector('.sheet-title').textContent='Editar herramienta';\n"
    "    const sb=document.getElementById('swc-save-btn');if(sb)sb.textContent='Guardar cambios';\n"
    "    document.getElementById('swc-name').value=item.name||'';\n"
    "    document.getElementById('swc-cat').value=item.cat||'';\n"
    "    document.getElementById('swc-cost').value=item.cost||'';\n"
    "    document.getElementById('swc-type').value=item.type||'SaaS';\n"
    "  } else {\n"
    "    sh.querySelector('.sheet-title').textContent='Agregar herramienta';\n"
    "    const sb=document.getElementById('swc-save-btn');if(sb)sb.textContent='Agregar';\n"
    "    ['swc-name','swc-cat'].forEach(fid=>{const el=document.getElementById(fid);if(el)el.value='';});\n"
    "    const cv=document.getElementById('swc-cost');if(cv)cv.value='';\n"
    "    const tv=document.getElementById('swc-type');if(tv)tv.value='SaaS';\n"
    "  }\n"
    "  showSheet(sh);\n"
    "}\n"
    "function saveSwCustom(){\n"
    "  const name=document.getElementById('swc-name')?.value?.trim();\n"
    "  if(!name){showToast('Escribe el nombre');return;}\n"
    "  const cat=document.getElementById('swc-cat')?.value?.trim()||'Otro';\n"
    "  const cost=parseFloat(document.getElementById('swc-cost')?.value)||0;\n"
    "  const type=document.getElementById('swc-type')?.value||'SaaS';\n"
    "  const data=_swCustomLoad();\n"
    "  if(_swCustomEditId){\n"
    "    const idx=data.findIndex(x=>x.id===_swCustomEditId);\n"
    "    if(idx!==-1){data[idx]={...data[idx],name,cat,cost,type};}\n"
    "    showToast('Herramienta actualizada');\n"
    "  } else {\n"
    "    data.push({id:'swc-'+Date.now(),name,cat,cost,type});\n"
    "    showToast('Herramienta agregada');\n"
    "  }\n"
    "  _swCustomSave(data);_swCustomEditId=null;\n"
    "  closeSheet(document.getElementById('m-sw-custom'));\n"
    "  renderSoftwareBt();\n"
    "}\n"
    "let _pendingDeleteSwc=null;\n"
    "function deleteSwCustom(id){\n"
    "  if(_pendingDeleteSwc===id){\n"
    "    _swCustomSave(_swCustomLoad().filter(x=>x.id!==id));\n"
    "    showToast('Herramienta eliminada');\n"
    "    _pendingDeleteSwc=null;\n"
    "    renderSoftwareBt();\n"
    "  } else {\n"
    "    _pendingDeleteSwc=id;\n"
    "    showToast('Toca de nuevo para eliminar');\n"
    "    setTimeout(()=>{if(_pendingDeleteSwc===id)_pendingDeleteSwc=null;},3000);\n"
    "  }\n"
    "}\n"
    "function renderSoftwareBt(){"
)
if old4 in content:
    content = content.replace(old4, new4, 1)
    print('Change 4 OK: SW custom CRUD functions added')
    changes += 1
else:
    print('FAIL Change 4')

# ── CHANGE 5: Update renderSoftwareBt to also render custom items and update total ──
old5 = (
    "  const total=SOFTWARE_BT.reduce((s,x)=>s+x.cost,0);\n"
    "  if(t)t.textContent='$'+total.toLocaleString()+' MXN/mes';\n"
    "}"
)
new5 = (
    "  const customItems=_swCustomLoad();\n"
    "  const sec=document.getElementById('sw-custom-section');\n"
    "  if(sec){\n"
    "    if(customItems.length){\n"
    "      const cc={IA:'#a78bfa',Video:'#f472b6',Audio:'#34d399',Diseño:'#60a5fa',CRM:'#fbbf24',Automatización:'#84cc16',DevOps:'#06b6d4',Social:'#ec4899',Ops:'#fb923c',Creatividad:'#f97316'};\n"
    "      sec.innerHTML='<div style=\"padding:10px 16px 2px\"><span style=\"font-size:10px;color:var(--t3);text-transform:uppercase;letter-spacing:.8px\">Mis herramientas</span></div>'\n"
    "        +'<div class=\"sw-grid-bt\">'+customItems.map(s=>`<div class=\"sw-card-bt\" style=\"position:relative\"><div class=\"sw-name-bt\">${s.name}</div><div class=\"sw-cat-bt\" style=\"color:${cc[s.cat]||'var(--t3)'}\">${s.cat}</div><div class=\"sw-cost-bt\">${s.cost>0?'$'+s.cost.toLocaleString():'Free'}</div><div class=\"sw-type-bt\">${s.type}</div><div style=\"display:flex;gap:4px;margin-top:6px\"><button onclick=\"openSwCustomSheet('${s.id}')\" style=\"flex:1;background:var(--bg3);border:none;border-radius:6px;color:var(--t2);cursor:pointer;font-size:11px;padding:4px\">✏</button><button onclick=\"deleteSwCustom('${s.id}')\" style=\"flex:1;background:var(--bg3);border:none;border-radius:6px;color:var(--t3);cursor:pointer;font-size:11px;padding:4px\">✕</button></div></div>`).join('')+'</div>';\n"
    "    } else { sec.innerHTML=''; }\n"
    "  }\n"
    "  const customTotal=customItems.reduce((s,x)=>s+x.cost,0);\n"
    "  const total=SOFTWARE_BT.reduce((s,x)=>s+x.cost,0)+customTotal;\n"
    "  if(t)t.textContent='$'+total.toLocaleString()+' MXN/mes';\n"
    "}"
)
if old5 in content:
    content = content.replace(old5, new5, 1)
    print('Change 5 OK: renderSoftwareBt now includes custom items in total')
    changes += 1
else:
    print('FAIL Change 5')
    import re
    m = re.search(r'const total=SOFTWARE_BT\.reduce.*?MXN/mes.*?;', content)
    if m:
        print(repr(m.group()))

# ── CHANGE 6: Add m-sw-custom sheet HTML (before closing </div><!-- /app --> ) ──
old6 = '</div><!-- /app -->'
new6 = (
    '  <div class="sheet" id="m-sw-custom">\n'
    '    <div class="sheet-handle"></div>\n'
    '    <div class="sheet-title">Agregar herramienta</div>\n'
    '    <label style="font-size:13px;color:var(--t2);display:block;margin:12px 0 6px">Nombre</label>\n'
    '    <input class="tinput" id="swc-name" placeholder="Ej. Notion, Loom, Zapier">\n'
    '    <label style="font-size:13px;color:var(--t2);display:block;margin:12px 0 6px">Categoría</label>\n'
    '    <input class="tinput" id="swc-cat" placeholder="Ej. Ops, Diseño, Video">\n'
    '    <div style="display:grid;grid-template-columns:2fr 1fr;gap:8px">\n'
    '      <div><label style="font-size:13px;color:var(--t2);display:block;margin:12px 0 6px">Costo mensual (MXN)</label>'
    '<input class="tinput" id="swc-cost" type="number" min="0" placeholder="0"></div>\n'
    '      <div><label style="font-size:13px;color:var(--t2);display:block;margin:12px 0 6px">Tipo</label>'
    '<select class="tinput" id="swc-type"><option value="SaaS">SaaS</option><option value="API">API</option><option value="Servicio">Servicio</option><option value="OSS">OSS</option></select></div>\n'
    '    </div>\n'
    '    <button class="btn-full" id="swc-save-btn" style="margin-top:16px" onclick="saveSwCustom()">Agregar</button>\n'
    '    <button class="btn-ghost" style="margin-top:8px" onclick="closeSheet(document.getElementById(\'m-sw-custom\'))">Cancelar</button>\n'
    '  </div>\n'
    '</div><!-- /app -->'
)
if old6 in content:
    content = content.replace(old6, new6, 1)
    print('Change 6 OK: m-sw-custom sheet added')
    changes += 1
else:
    print('FAIL Change 6')

with open(path, 'w', encoding='utf-8') as f:
    f.write(content)

print(f'\nDone -- {changes}/6 changes applied')